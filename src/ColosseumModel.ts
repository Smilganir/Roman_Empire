import type { CustomLayerInterface, CustomRenderMethodInput, Map } from "maplibre-gl";

const MODEL = new URL("./colosseum-ad80.glb", import.meta.url).href;
const SITE: [number, number] = [12.49232, 41.89025];
const angle = -26 * Math.PI / 180;
const rotation = [Math.cos(angle), 0, -Math.sin(angle), 0, 0, 1, 0, 0, Math.sin(angle), 0, Math.cos(angle), 0, 0, 0, 0, 1];
const modelId = "city3d-colosseum-model";
const vertex = `#version 300 es
uniform mat4 u_mvp;
uniform float u_localDepthBias;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
out vec3 lit;
void main() {
  vec3 sun = normalize(vec3(-0.55, 0.85, -0.46));
  float shade = 0.60 + 0.42 * max(0.0, dot(normalize(normal), sun));
  lit = color * shade;
  gl_Position = u_mvp * vec4(position, 1.0);
  gl_Position.z -= gl_Position.w * u_localDepthBias;
}`;
const fragment = `#version 300 es
precision mediump float;
in vec3 lit;
out vec4 outColor;
void main() { outColor = vec4(lit, 1.0); }`;

type View = { byteOffset?: number; byteLength: number; byteStride?: number };
type Accessor = { bufferView: number; count: number; componentType: number };
type Manifest = { bufferViews: View[]; accessors: Accessor[]; meshes: { primitives: { attributes: Record<string, number>; indices: number }[] }[] };

function decode(bytes: ArrayBuffer) {
  const d = new DataView(bytes);
  if (d.getUint32(0, true) !== 0x46546c67 || d.getUint32(4, true) !== 2 || d.getUint32(8, true) !== bytes.byteLength) throw Error("Invalid Colosseum GLB");
  const n = d.getUint32(12, true);
  if (d.getUint32(16, true) !== 0x4e4f534a || d.getUint32(24 + n, true) !== 0x004e4942) throw Error("Invalid GLB chunks");
  const metadata = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 20, n))) as Manifest;
  const primitive = metadata.meshes[0].primitives[0];
  function data(i: number, type: number, stride: number) {
    const a = metadata.accessors[i], v = metadata.bufferViews[a.bufferView];
    if (a.componentType !== type || (v.byteStride ?? stride) !== stride || v.byteLength !== a.count * stride) throw Error("Unexpected Colosseum attribute layout");
    return { bytes: new Uint8Array(bytes, 28 + n + (v.byteOffset ?? 0), v.byteLength), count: a.count };
  }
  return [data(primitive.attributes.POSITION, 5126, 12), data(primitive.attributes.NORMAL, 5120, 4), data(primitive.attributes.COLOR_0, 5121, 4), data(primitive.indices, 5123, 2)];
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw Error("Could not allocate WebGL shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  throw Error("Could not compile Colosseum shader");
}

function useGPU(gl: WebGL2RenderingContext, mesh: ReturnType<typeof decode>) {
  const program = gl.createProgram();
  const vao = gl.createVertexArray();
  const buffers: WebGLBuffer[] = [];
  const shaders: WebGLShader[] = [];
  const free = () => {
    for (const buffer of buffers) gl.deleteBuffer(buffer);
    if (vao) gl.deleteVertexArray(vao);
    if (program) gl.deleteProgram(program);
  };
  try {
    if (!program || !vao) throw Error("Could not allocate Colosseum layer");
    shaders.push(compile(gl, gl.VERTEX_SHADER, vertex));
    shaders.push(compile(gl, gl.FRAGMENT_SHADER, fragment));
    for (const shader of shaders) gl.attachShader(program, shader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error("Could not link Colosseum layer");
    gl.bindVertexArray(vao);
    for (const [i, item] of mesh.entries()) {
      const buf = gl.createBuffer();
      if (!buf) throw Error("Could not allocate Colosseum buffer");
      buffers.push(buf);
      const target = i === 3 ? gl.ELEMENT_ARRAY_BUFFER : gl.ARRAY_BUFFER;
      gl.bindBuffer(target, buf);
      gl.bufferData(target, item.bytes, gl.STATIC_DRAW);
      if (i === 3) continue;
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 3, [gl.FLOAT, gl.BYTE, gl.UNSIGNED_BYTE][i], i !== 0, i === 0 ? 12 : 4, 0);
    }
    return { program, vao, count: mesh[3].count, mvp: gl.getUniformLocation(program, "u_mvp"), localDepthBias: gl.getUniformLocation(program, "u_localDepthBias"), free };
  } catch (error) {
    free();
    throw error;
  } finally {
    for (const shader of shaders) gl.deleteShader(shader);
    gl.bindVertexArray(null);
  }
}

function multiply(a: ArrayLike<number>, b: ArrayLike<number>, out: Float32Array | Float64Array) {
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    out[c * 4 + r] = a[r] * b[c * 4] + a[r + 4] * b[c * 4 + 1] + a[r + 8] * b[c * 4 + 2] + a[r + 12] * b[c * 4 + 3];
  }
}

export function colosseumLayer(map: Map, onReady: (ready: boolean) => void): CustomLayerInterface {
  let renderer: ReturnType<typeof useGPU> | undefined;
  let controller: AbortController | undefined;
  const local = new Float64Array(16), mvp = new Float32Array(16);
  let lastSurvey = -Infinity, crest = 0;
  // The current DEM includes modern ground within the ruined amphitheatre.
  // Only this mesh gets a common depth offset: screen position and self-occlusion
  // stay unchanged, and the arena does not disappear under that modern surface.
  const innerTerrainSamples: [number, number][] = [
    [-0.00038, 0.00023], [0, 0.00031], [0.00038, 0.00023],
    [-0.00045, 0], [0.00045, 0],
    [-0.00038, -0.00023], [0, -0.00031], [0.00038, -0.00023],
  ].map(([dx, dy]) => [SITE[0] + dx, SITE[1] + dy]);
  return {
    id: modelId, type: "custom", renderingMode: "3d",
    onAdd(_map, context) {
      controller = new AbortController();
      const signal = controller.signal;
      if (!(context instanceof WebGL2RenderingContext)) return;
      // Mesh and shader are lazy. No requests from the map overview or other cities.
      void fetch(MODEL, { signal }).then(async response => {
        if (!response.ok) throw Error("Colosseum model unavailable");
        return decode(await response.arrayBuffer());
      }).then(mesh => {
        if (signal.aborted || context.isContextLost()) return;
        renderer = useGPU(context, mesh);
        onReady(true);
        map.triggerRepaint();
      }).catch(() => { if (!signal.aborted) onReady(false); });
    },
    render(gl, args: CustomRenderMethodInput) {
      if (!renderer || !(gl instanceof WebGL2RenderingContext) || gl.isContextLost()) return;
      const elevation = map.queryTerrainElevation(SITE) ?? 0;
      const now = performance.now();
      if (now - lastSurvey >= 240) {
        crest = Math.max(elevation, ...innerTerrainSamples.map(site => map.queryTerrainElevation(site) ?? elevation));
        lastSurvey = now;
      }
      multiply(map.transform.getMatrixForModel(SITE, elevation + 1.4), rotation, local);
      multiply(args.defaultProjectionData.mainMatrix, local, mvp);
      gl.useProgram(renderer.program);
      gl.uniformMatrix4fv(renderer.mvp, false, mvp);
      const relief = Math.max(0, crest - elevation) + 3;
      const centerDepth = mvp[14] / mvp[15];
      const depthAboveModernFill = (mvp[14] + mvp[6] * relief) / (mvp[15] + mvp[7] * relief);
      gl.uniform1f(renderer.localDepthBias, Math.max(0, Math.min(0.0025, (centerDepth - depthAboveModernFill) * 1.35)) || 0);
      gl.bindVertexArray(renderer.vao);
      gl.drawElements(gl.TRIANGLES, renderer.count, gl.UNSIGNED_SHORT, 0);
      gl.bindVertexArray(null);
    },
    onRemove() { controller?.abort(); renderer?.free(); renderer = undefined; },
  };
}
