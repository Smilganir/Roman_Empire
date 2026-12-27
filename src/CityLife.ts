import type { CustomLayerInterface, CustomRenderMethodInput, Map } from "maplibre-gl";

/**
 * Deep-zoom life for the Rome scene: a crowd on the Colosseum's upper seating and a
 * posed pair of gladiators on the arena floor.
 *
 * The layer is deliberately cheap and gated: it draws nothing below zoom 16, it is a
 * single instanced draw call, and its animation advances at 8 steps a second rather
 * than every frame, so the map only repaints at that rate while the layer is on.
 */
const SITE: [number, number] = [12.49232, 41.89025];
const angle = -26 * Math.PI / 180;
const rotation = [Math.cos(angle), 0, -Math.sin(angle), 0, 0, 1, 0, 0, Math.sin(angle), 0, Math.cos(angle), 0, 0, 0, 0, 1];
const RX = 94.5, RZ = 78;          // the model's semi-axes, metres
const A_IN = 0.47, B_IN = 0.365;   // arena edge
const A_OUT = 0.90, B_OUT = 0.90;  // top seating row
const Y_BOTTOM = 6.2, Y_TOP = 37;
const MIN_ZOOM = 16.8;
const STEP_MS = 250;               // 4 animation steps a second

const vertex = `#version 300 es
uniform mat4 u_mvp;
uniform float u_time;
uniform float u_px;
uniform float u_bias;
layout(location=0) in vec2 a_corner;
layout(location=1) in vec3 a_pos;
layout(location=2) in vec3 a_col;
layout(location=3) in float a_phase;
out vec3 v_col;
void main() {
  float sway = sin(u_time * 1.6 + a_phase) * 0.06;
  vec4 clip = u_mvp * vec4(a_pos.x + sway, a_pos.y, a_pos.z, 1.0);
  // Figures are tall and thin: full u_px of height, a third of it across.
  clip.xy += vec2((a_corner.x - 0.5) * 0.34, a_corner.y) * u_px * clip.w;
  // The Colosseum mesh pushes itself toward the camera to clear the modern ground;
  // match and slightly exceed it, or the figures sink behind the seat surface.
  gl_Position = clip;
  gl_Position.z -= gl_Position.w * u_bias;
  v_col = a_col;
}`;
const fragment = `#version 300 es
precision mediump float;
in vec3 v_col;
out vec4 outColor;
void main() { outColor = vec4(v_col, 1.0); }`;

type Buffers = {
  program: WebGLProgram; vao: WebGLVertexArrayObject; buffers: WebGLBuffer[];
  shaders: WebGLShader[]; mvp: WebGLUniformLocation | null;
  time: WebGLUniformLocation | null; px: WebGLUniformLocation | null;
  bias: WebGLUniformLocation | null; count: number;
};

const TUNICS: [number, number, number][] = [
  [0.72, 0.31, 0.22], [0.80, 0.72, 0.55], [0.55, 0.42, 0.30],
  [0.68, 0.60, 0.45], [0.62, 0.28, 0.24], [0.75, 0.66, 0.52],
];
const BRONZE: [number, number, number] = [0.78, 0.62, 0.28];

function crowd() {
  const out: { x: number; y: number; z: number; col: [number, number, number]; phase: number }[] = [];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Lower and middle rows: the band the eye reaches through the arcades from outside.
  for (let i = 0; i < 300; i++) {
    const t = 0.15 + rnd() * 0.30;
    const a = A_IN + t * (A_OUT - A_IN), b = B_IN + t * (B_OUT - B_IN);
    const th = rnd() * Math.PI * 2;
    out.push({
      x: a * RX * Math.cos(th), z: b * RZ * Math.sin(th),
      y: Y_BOTTOM + t * (Y_TOP - Y_BOTTOM) + 0.9,
      col: TUNICS[Math.floor(rnd() * TUNICS.length)], phase: rnd() * 6.28,
    });
  }
  // The pair on the arena floor, close enough to read as figures.
  for (let i = 0; i < 2; i++) {
    // The arena floor sits at ground level, not at the seating base.
    out.push({ x: -6 + i * 12, z: 4 - i * 8, y: 0.3, col: BRONZE, phase: i * 2.1 });
  }
  return out;
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw Error("Could not allocate life shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  throw Error("Could not compile life shader");
}

function build(gl: WebGL2RenderingContext): Buffers {
  const people = crowd();
  const program = gl.createProgram();
  const vao = gl.createVertexArray();
  const buffers: WebGLBuffer[] = [];
  const shaders: WebGLShader[] = [];
  if (!program || !vao) throw Error("Could not allocate life layer");
  shaders.push(compile(gl, gl.VERTEX_SHADER, vertex), compile(gl, gl.FRAGMENT_SHADER, fragment));
  for (const shader of shaders) gl.attachShader(program, shader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error("Could not link life layer");
  gl.bindVertexArray(vao);

  const corner = new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]);
  const cornerBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuf!);
  gl.bufferData(gl.ARRAY_BUFFER, corner, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  buffers.push(cornerBuf!);

  const pos = new Float32Array(people.length * 3);
  const col = new Float32Array(people.length * 3);
  const phase = new Float32Array(people.length);
  people.forEach((p, i) => {
    pos.set([p.x, p.y, p.z], i * 3);
    col.set(p.col, i * 3);
    phase[i] = p.phase;
  });
  for (const [loc, data, size] of [[1, pos, 3], [2, col, 3], [3, phase, 1]] as const) {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf!);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(loc, 1);
    buffers.push(buf!);
  }
  gl.bindVertexArray(null);
  return {
    program, vao, buffers, shaders, count: people.length,
    mvp: gl.getUniformLocation(program, "u_mvp"),
    time: gl.getUniformLocation(program, "u_time"),
    px: gl.getUniformLocation(program, "u_px"),
    bias: gl.getUniformLocation(program, "u_bias"),
  };
}

function multiply(a: ArrayLike<number>, b: ArrayLike<number>, out: Float32Array) {
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] = a[0 * 4 + r] * b[c * 4 + 0] + a[1 * 4 + r] * b[c * 4 + 1] + a[2 * 4 + r] * b[c * 4 + 2] + a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return out;
}

export function lifeLayer(map: Map): CustomLayerInterface {
  let gpu: Buffers | undefined;
  const local = new Float64Array(16), mvp = new Float32Array(16);
  let pending = false;
  return {
    id: "city3d-life", type: "custom", renderingMode: "3d",
    onAdd(_map, context) {
      if (!(context instanceof WebGL2RenderingContext)) return;
      try { gpu = build(context); } catch { gpu = undefined; }
    },
    render(gl, args: CustomRenderMethodInput) {
      if (!gpu || !(gl instanceof WebGL2RenderingContext) || gl.isContextLost()) return;
      if (map.getZoom() < MIN_ZOOM) return;
      const elevation = map.queryTerrainElevation(SITE) ?? 0;
      multiply(map.transform.getMatrixForModel(SITE, elevation + 1.4), rotation, local as unknown as Float32Array);
      multiply(args.defaultProjectionData.mainMatrix, local as unknown as Float32Array, mvp);
      const step = Math.floor(performance.now() / STEP_MS) * (STEP_MS / 1000);
      gl.useProgram(gpu.program);
      gl.uniformMatrix4fv(gpu.mvp, false, mvp);
      gl.uniform1f(gpu.time, step);
      // Screen-size scale: about 3 px per figure at the gate zoom, growing gently.
      gl.uniform1f(gpu.bias, 0.0032);
      gl.uniform1f(gpu.px, Math.min(0.014, 0.0053 * Math.pow(2, map.getZoom() - MIN_ZOOM)));
      gl.bindVertexArray(gpu.vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, gpu.count);
      gl.bindVertexArray(null);
      // Keep the animation at its low rate without repainting the map every frame.
      if (!pending && !map.isMoving()) {
        pending = true;
        setTimeout(() => { pending = false; if (!map.isMoving()) map.triggerRepaint(); }, STEP_MS);
      }
    },
    onRemove() {
      gpu = undefined;
    },
  };
}
