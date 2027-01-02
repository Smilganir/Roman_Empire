import { MercatorCoordinate } from "maplibre-gl";
import type { CustomLayerInterface, CustomRenderMethodInput, Map as MapLibreMap } from "maplibre-gl";
import * as THREE from "three";
import { buildJerusalemModel, type JerusalemModel } from "./jerusalemModel";

/**
 * Experiment: the Second Temple Jerusalem model Nir supplied (built by Grok)
 * drawn inside MapLibre as a custom layer, on its own coordinates.
 *
 * The model is georeferenced in metres from 35.2354 E, 31.7781 N, y up, z south,
 * so the layer only has to turn that frame into Mercator and let MapLibre's own
 * projection matrix do the rest.
 */
export const JERUSALEM_MODEL_LAYER = "city3d-jerusalem-model";
const NAME = "Hierosolyma";
const ORIGIN: [number, number] = [35.2354, 31.7781];
/** The model ends at AD 70; from then on the app's own ruins view is the fallback. */
const MODEL_UNTIL = 70;
/** Below this zoom the model is a speck, and MapLibre may be in globe projection. */
const MODEL_MIN_ZOOM = 13;
/** Where the model is worth opening on: the Temple Mount, not the city centre. */
const TEMPLE_MOUNT: [number, number] = [35.2355, 31.7765];

/**
 * Where the camera lands, which is not the same point. At 52 degrees of pitch
 * the near half of the frame runs off the bottom edge, so centring on the
 * mount cut its southern wall and the Royal Stoa off the screen. The camera
 * centre sits this far south of it, about 110 m.
 */
const FRAMING_SOUTH = 0.001;

/**
 * The app's own Jerusalem geometry, hidden while the model stands in for it.
 * Labels and gate labels stay: they are the reading aid on top of the model.
 */
const MODEL_ONLY_BASES = [
  "city3d-landmarks", "city3d-open", "city3d-track", "city3d-outline-fill", "city3d-outline",
  "city3d-trees",
];
/**
 * Layers the city scene also drives per year. They are hidden with the model but
 * never restored blindly: on the way out they are put back to what the scene wants
 * for the current year, so a missed restore cannot leave Jerusalem empty.
 */
const SCENE_DRIVEN_BASES = ["city3d-simulated", "city3d-ruin-footprints", "city3d-buried-site", "city3d-ruins"];

const layerId = (base: string) => `${base}:${NAME}`;

/**
 * The model's chunk is 570 KB and only arrives when Jerusalem opens, so the map
 * shows the app's own view for a few seconds first. This tells the UI what is
 * happening so it can say "loading" instead of looking broken.
 */
export function announceModelStatus(status: "loading" | "ready" | "failed") {
  window.dispatchEvent(new CustomEvent("jerusalem-model-status", { detail: status }));
}

/** MapLibre 5 needs WebGL2 itself, so this only fails on a browser without it. */
export function supportsWebGL2(): boolean {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/** The map's palette, as used by the app's own city massing. */
const STONE_HUE = 0.088;
const retintedAttributes = new WeakSet<object>();
const ROOF_HUE = 0.055;

function retint(color: THREE.Color, hue: number) {
  const hsl = { h: 0, s: 0, l: 0 };
  color.getHSL(hsl);
  let delta = hue - hsl.h;
  if (delta > 0.5) delta -= 1;
  if (delta < -0.5) delta += 1;
  color.setHSL((hsl.h + delta * 0.7 + 1) % 1, hsl.s * 0.72, hsl.l);
}

const retintedTextures = new WeakSet<object>();

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? ((g - b) / d + (g < b ? 6 : 0)) / 6 : max === g ? ((b - r) / d + 2) / 6 : ((r - g) / d + 4) / 6;
  return [h, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) { const v = Math.round(l * 255); return [v, v, v]; }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const channel = (t: number) => {
    let u = t; if (u < 0) u += 1; if (u > 1) u -= 1;
    if (u < 1 / 6) return p + (q - p) * 6 * u;
    if (u < 1 / 2) return q;
    if (u < 2 / 3) return p + (q - p) * (2 / 3 - u) * 6;
    return p;
  };
  return [Math.round(channel(h + 1 / 3) * 255), Math.round(channel(h) * 255), Math.round(channel(h - 1 / 3) * 255)];
}

/** Move one colour toward the map's stone or roof hue, keeping its lightness. */
function paletteShift(h: number, s: number): [number, number] {
  const target = h < 0.045 || h > 0.965 ? ROOF_HUE : STONE_HUE;
  let delta = target - h;
  if (delta > 0.5) delta -= 1;
  if (delta < -0.5) delta += 1;
  return [(h + delta * 0.7 + 1) % 1, Math.min(s * 0.75, 0.5)];
}

/**
 * The model's stone lives in canvas textures, so the palette pass has to move
 * their pixels too, not just the material colours. Lightness is kept, so walls
 * keep their coursing and roofs their shading.
 */
function tintTexture(texture: THREE.Texture) {
  if (retintedTextures.has(texture)) return;
  retintedTextures.add(texture);
  const image = texture.image as (HTMLCanvasElement | HTMLImageElement | undefined);
  const width = image && "width" in image ? Number(image.width) : 0;
  const height = image && "height" in image ? Number(image.height) : 0;
  if (!width || !height) return;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return;
  context.drawImage(image as CanvasImageSource, 0, 0);
  let data: ImageData;
  try { data = context.getImageData(0, 0, width, height); } catch { return; }
  const pixels = data.data;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] === 0) continue;
    const [h, s, l] = rgbToHsl(pixels[i] / 255, pixels[i + 1] / 255, pixels[i + 2] / 255);
    if (s < 0.02) continue;
    const [hue, saturation] = paletteShift(h, s);
    const [r, g, b] = hslToRgb(hue, saturation, l);
    pixels[i] = r; pixels[i + 1] = g; pixels[i + 2] = b;
  }
  context.putImageData(data, 0, 0);
  texture.image = canvas;
  texture.needsUpdate = true;
}

/**
 * The model's frame is (x east, y up, z south), which is left-handed, so placing
 * it in Mercator is a mirror and every triangle's winding comes out reversed.
 * Left alone, front faces get culled and we see the inside of each wall; drawn
 * double-sided, three flips the normals instead and the walls are lit by the
 * ground half of the sky light. Reversing the winding once puts the outward
 * faces and their normals back, so the model lights exactly as it does on its own.
 */
const rewound = new WeakSet<object>();

function reverseWinding(geometry: THREE.BufferGeometry) {
  if (rewound.has(geometry)) return;
  rewound.add(geometry);
  const index = geometry.getIndex();
  if (index) {
    const array = index.array as ArrayLike<number> & { [n: number]: number };
    for (let i = 0; i + 2 < array.length; i += 3) {
      const swap = array[i + 1];
      array[i + 1] = array[i + 2];
      array[i + 2] = swap;
    }
    index.needsUpdate = true;
    return;
  }
  for (const name of Object.keys(geometry.attributes)) {
    const attribute = geometry.attributes[name] as THREE.BufferAttribute;
    const size = attribute.itemSize;
    const array = attribute.array as ArrayLike<number> & { [n: number]: number };
    for (let i = 0; i + 2 < attribute.count; i += 3) {
      for (let c = 0; c < size; c++) {
        const a = (i + 1) * size + c, b = (i + 2) * size + c;
        const swap = array[a];
        array[a] = array[b];
        array[b] = swap;
      }
    }
    attribute.needsUpdate = true;
  }
}

function showBothFaces(scene: THREE.Scene) {
  scene.traverse((object: THREE.Object3D) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    reverseWinding(mesh.geometry as THREE.BufferGeometry);
  });
}

/**
 * The model's terrain is a finite 2.2 km patch: on its own it ends in a hard
 * straight edge across the map. Fade its outer ring to nothing so the sand gives
 * way to the map instead of stopping at a line.
 */
const FADE_METRES = 240;
/** Terrain mesh name, and the map's own ground colour sampled under the city. */
const TERRAIN_NAME = "Terrain";
const MAP_GROUND = new THREE.Color(0xb8c2ac);

function fadeTerrainEdge(scene: THREE.Scene) {
  scene.traverse((object: THREE.Object3D) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh) return;
    const material = mesh.material as THREE.MeshStandardMaterial;
    if (!material || !material.vertexColors) return;
    const geometry = mesh.geometry as THREE.BufferGeometry;
    const position = geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
    const color = geometry.getAttribute("color") as THREE.BufferAttribute | undefined;
    if (!position || !color || color.itemSize === 4) return;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), z = position.getZ(i);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    const rgba = new Float32Array(position.count * 4);
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), z = position.getZ(i);
      const edge = Math.min(x - minX, maxX - x, z - minZ, maxZ - z);
      const fade = Math.max(0, Math.min(1, edge / FADE_METRES));
      rgba[i * 4] = color.getX(i);
      rgba[i * 4 + 1] = color.getY(i);
      rgba[i * 4 + 2] = color.getZ(i);
      rgba[i * 4 + 3] = fade * fade * (3 - 2 * fade);
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(rgba, 4));
    material.transparent = true;
    material.depthWrite = true;
    material.needsUpdate = true;
  });
}

/**
 * Pull the model's colours toward the map's stone palette without flattening its
 * shading: hue and saturation move, lightness stays. Metal (the temple's gold
 * trim) is left alone, it is an accent the map also uses.
 */
/**
 * Fine ground grain for the terrain. The 2D map under the patch is hillshaded,
 * so a flat vertex-coloured plateau reads as a cut-out however well its colour
 * matches; this gives the ground the same kind of speckle and green drift.
 */
function groundGrain(): THREE.Texture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d") as CanvasRenderingContext2D;
  context.fillStyle = "#eef2e6";
  context.fillRect(0, 0, size, size);
  let seed = 1301;
  const random = () => ((seed = seed * 16807 % 2147483647), (seed - 1) / 2147483646);
  for (let i = 0; i < 9000; i++) {
    const x = random() * size, y = random() * size, radius = 0.7 + random() * 1.8;
    context.fillStyle = random() > 0.5
      ? `rgba(255,252,244,${(0.04 + random() * 0.08).toFixed(3)})`
      : `rgba(92,96,78,${(0.04 + random() * 0.09).toFixed(3)})`;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }
  for (let i = 0; i < 40; i++) {
    const x = random() * size, y = random() * size, radius = 8 + random() * 26;
    context.fillStyle = `rgba(150,168,140,${(0.04 + random() * 0.06).toFixed(3)})`;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(30, 30);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function tintToPalette(scene: THREE.Scene) {
  scene.traverse((object: THREE.Object3D) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh && !(object as THREE.Sprite).isSprite) return;
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const material of materials) {
      const standard = material as THREE.MeshStandardMaterial;
      if (!standard || !standard.color) continue;
      if ((standard.metalness ?? 0) > 0.3) continue;
      retint(standard.color, standard.color.getHSL({ h: 0, s: 0, l: 0 }).h < 0.035 ? ROOF_HUE : STONE_HUE);
      if (standard.map) tintTexture(standard.map);
    }
    const geometry = mesh.geometry as THREE.BufferGeometry | undefined;
    const attribute = geometry?.getAttribute?.("color") as THREE.BufferAttribute | undefined;
    if (attribute && !retintedAttributes.has(attribute)) {
      const color = new THREE.Color();
      const terrain = mesh.name === TERRAIN_NAME;
      for (let i = 0; i < attribute.count; i++) {
        color.fromBufferAttribute(attribute as THREE.BufferAttribute, i);
        if (terrain) {
          // The stone retint washed the ground pale, which is what made the patch
          // read as a lighter plateau inside the map. Keep the model's own ground
          // variation, bring it down onto the map's colour and off the stone hue.
          color.lerp(MAP_GROUND, 0.72);
          color.multiplyScalar(0.95);
        } else retint(color, STONE_HUE);
        attribute.setXYZ(i, color.r, color.g, color.b);
      }
      if (terrain && !(mesh.material as THREE.MeshStandardMaterial).map) {
        (mesh.material as THREE.MeshStandardMaterial).map = groundGrain();
        (mesh.material as THREE.MeshStandardMaterial).needsUpdate = true;
      }
      attribute.needsUpdate = true;
      retintedAttributes.add(attribute);
    }
  });
}

class JerusalemModelLayer implements CustomLayerInterface {
  readonly id = JERUSALEM_MODEL_LAYER;
  readonly type = "custom" as const;
  readonly renderingMode = "3d" as const;
  private renderer: THREE.WebGLRenderer | null = null;
  private model: JerusalemModel | null = null;
  private readonly camera = new THREE.Camera();
  private readonly transform = new THREE.Matrix4();
  private year: number;
  private startedAt = 0;
  private broken = false;
  private shadowFrames = 3;
  private announced = false;
  private overlay: HTMLDivElement | null = null;
  private labelNodes: { el: HTMLSpanElement; position: THREE.Vector3; from: number; until: number }[] = [];

  constructor(private readonly map: MapLibreMap, year: number) {
    this.year = year;
  }

  onAdd(map: MapLibreMap, gl: WebGLRenderingContext | WebGL2RenderingContext) {
    const renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl as WebGL2RenderingContext, antialias: true });
    // MapLibre owns the frame: three must not clear it.
    renderer.autoClear = false;
    this.renderer = renderer;
    const model = buildJerusalemModel(renderer);
    model.setYear(this.year);
    // The file's own default sun (28 degrees, north-west) leaves the faces a
    // viewer looking north actually sees in shade. A high south-eastern sun with
    // a little more ambient reads like the rest of the map's 3D.
    model.setSun(32);
    renderer.toneMappingExposure = 1.12;
    model.scene.traverse((object: THREE.Object3D) => {
      const light = object as THREE.HemisphereLight;
      if (light.isHemisphereLight) light.intensity = 0.62;
    });
    showBothFaces(model.scene);
    fadeTerrainEdge(model.scene);
    const params = new URLSearchParams(location.search);
    if (params.get("jpalette") !== "0") tintToPalette(model.scene);
    if (params.get("jshadow") === "0") renderer.shadowMap.enabled = false;
    if (params.get("jenv") === "0") {
      // MapLibre's state is live during onAdd, so the PMREM environment built
      // there comes out wrong; drop it and lean on the scene's own lights.
      model.scene.environment = null;
      model.scene.traverse((object: THREE.Object3D) => {
        const light = object as THREE.HemisphereLight;
        if (light.isHemisphereLight) light.intensity = 0.9;
      });
    }
    // No cast shadows inside the map: with both faces drawn the shadow pass puts
    // large parts of the terrain in shade, and the map's own 3D has none either.
    renderer.shadowMap.enabled = false;
    this.model = model;
    const origin = MercatorCoordinate.fromLngLat(ORIGIN, 0);
    const scale = origin.meterInMercatorCoordinateUnits();
    // Metres (x east, y up, z south) to Mercator (x east, y north, z up).
    this.transform
      .makeTranslation(origin.x, origin.y, origin.z)
      .multiply(new THREE.Matrix4().makeScale(scale, scale, scale))
      .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    this.startedAt = performance.now() / 1000;
    this.buildLabels();
  }

  /**
   * One element per label, positioned every frame from the model's camera. A
   * label is placed at its structure's own ground point, lifted by the height of
   * the thing it names, so it stays on the building through pitch and zoom.
   */
  private buildLabels() {
    const model = this.model;
    const parent = this.map.getCanvas().parentElement;
    if (!model || !parent) return;
    const overlay = document.createElement("div");
    overlay.className = "jerusalem-model-labels";
    overlay.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";
    parent.appendChild(overlay);
    this.overlay = overlay;
    for (const label of modelLabels.get(this.map) ?? []) {
      // toMeters works in the map's own frame, north positive; the model's z
      // runs south, so the label has to cross over with it.
      const [x, north] = model.toMeters(label.lng, label.lat);
      const z = -north;
      const y = model.heightAt(x, z) + (label.h ?? 0);
      const el = document.createElement("span");
      el.textContent = label.name;
      el.style.cssText = "position:absolute;left:0;top:0;display:none;white-space:nowrap;"
        + "font:600 11px/1.25 'Source Sans 3',system-ui,sans-serif;color:#2b2118;"
        + "text-shadow:0 0 3px rgba(255,255,255,.9),0 1px 2px rgba(255,255,255,.75);padding:0 2px";
      overlay.appendChild(el);
      this.labelNodes.push({ el, position: new THREE.Vector3(x, y, z), from: label.from ?? -Infinity, until: label.until ?? Infinity });
    }
  }

  private placeLabels() {
    const overlay = this.overlay;
    if (!overlay) return;
    const canvas = this.map.getCanvas();
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const point = new THREE.Vector3();
    // Taller structures first: when two labels land on the same few pixels the
    // one naming the bigger thing keeps the space, as a map would do.
    const order = [...this.labelNodes].sort((a, b) => b.position.y - a.position.y);
    const taken: { x0: number; y0: number; x1: number; y1: number }[] = [];
    for (const node of order) {
      if (this.year < node.from || this.year > node.until) {
        node.el.style.display = "none";
        continue;
      }
      point.copy(node.position).project(this.camera);
      if (point.z > 1 || point.x < -1.1 || point.x > 1.1 || point.y < -1.1 || point.y > 1.1) {
        node.el.style.display = "none";
        continue;
      }
      const x = (point.x * 0.5 + 0.5) * width;
      const y = (-point.y * 0.5 + 0.5) * height;
      const halfWidth = (node.el.textContent ?? "").length * 3.1 + 3;
      // A label half off the canvas reads as a cut word; drop it instead.
      if (x < halfWidth || x > width - halfWidth || y < 14 || y > height - 2) {
        node.el.style.display = "none";
        continue;
      }
      const box = { x0: x - halfWidth, x1: x + halfWidth, y0: y - 13, y1: y + 1 };
      const clash = taken.some(other => box.x0 < other.x1 && box.x1 > other.x0 && box.y0 < other.y1 && box.y1 > other.y0);
      if (clash) {
        node.el.style.display = "none";
        continue;
      }
      taken.push(box);
      node.el.style.display = "block";
      node.el.style.transform = `translate(-50%,-100%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    }
  }

  render(_gl: WebGLRenderingContext | WebGL2RenderingContext, args: CustomRenderMethodInput) {
    const renderer = this.renderer;
    const model = this.model;
    if (!renderer || !model || this.broken) return;
    if (this.map.getZoom() < MODEL_MIN_ZOOM) return;
    // Globe projection uses different matrices; the model is a city view only.
    const projection = (this.map as unknown as { transform?: { projection?: { name?: string } } }).transform?.projection?.name;
    if (projection && projection !== "mercator") return;
    const main = (args.defaultProjectionData as unknown as { mainMatrix?: number[] } | undefined)?.mainMatrix;
    if (!main) return;
    const seconds = performance.now() / 1000 - this.startedAt;
    if (this.shadowFrames > 0) {
      renderer.shadowMap.autoUpdate = true;
      this.shadowFrames -= 1;
      if (this.shadowFrames === 0) renderer.shadowMap.autoUpdate = false;
    }
    try {
      model.tick(seconds);
      const matrix = new THREE.Matrix4().fromArray(main);
      this.camera.projectionMatrix.copy(matrix.multiply(this.transform));
      this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
      renderer.resetState();
      renderer.render(model.scene, this.camera);
      this.placeLabels();
      // Visible to the preview checks: what the model actually costs per frame.
      const lights: Record<string, unknown>[] = [];
      model.scene.traverse((object: THREE.Object3D) => {
        const light = object as THREE.Light;
        if (!light.isLight) return;
        lights.push({ type: light.type, intensity: (light as THREE.DirectionalLight).intensity, color: light.color?.getHexString(), at: light.position.toArray().map(value => Math.round(value)) });
      });
      if (!this.announced) { this.announced = true; announceModelStatus("ready"); }
      (window as unknown as Record<string, unknown>).__JERUSALEM_MODEL__ = {
        triangles: renderer.info.render.triangles, calls: renderer.info.render.calls, year: this.year,
        toneMapping: renderer.toneMapping, exposure: renderer.toneMappingExposure, output: renderer.outputColorSpace,
        shadows: renderer.shadowMap.enabled, env: model.scene.environmentIntensity, lights,
        proj: Array.from(this.camera.projectionMatrix.elements).map(value => Number(value.toFixed(4))),
      };
    } catch (error) {
      this.broken = true;
      console.error("Jerusalem model layer stopped", error);
      return;
    }
    // The smoke over the temple animates, so the map has to keep painting.
    this.map.triggerRepaint();
  }

  setYear(year: number) {
    this.year = year;
    this.model?.setYear(year);
    if (this.renderer) { this.renderer.shadowMap.needsUpdate = true; this.shadowFrames = 3; }
    this.map.triggerRepaint();
  }

  onRemove() {
    this.overlay?.remove();
    this.overlay = null;
    this.labelNodes = [];
    const model = this.model;
    try {
      this.dispose(model);
    } catch (error) {
      console.error("Jerusalem model layer did not dispose cleanly", error);
    }
    this.model = null;
    this.renderer = null;
  }

  private dispose(model: JerusalemModel | null) {
    if (model) {
      model.scene.traverse((object: THREE.Object3D) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose?.();
        const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
        for (const material of materials) {
          const standard = material as THREE.MeshStandardMaterial;
          standard.map?.dispose?.();
          standard.dispose?.();
        }
      });
    }
    // The renderer shares MapLibre's context, so only three's own bookkeeping is
    // released; the context itself stays with the map.
    this.renderer?.renderLists?.dispose?.();
  }
}

const state = new WeakMap<MapLibreMap, { year: number; layer: JerusalemModelLayer }>();

/** Label layers whose type the model needs out of the way, and how much smaller. */
const LABEL_BASES = ["city3d-labels", "city3d-labels-clamped", "city3d-gate-labels"];

/**
 * The city's labels, handed over by the scene that owns them. Over the model a
 * label has to sit on the thing it names, not on the flat map under it, so each
 * one is projected from the model's own camera at the height of its structure.
 */
export interface ModelLabel {
  name: string;
  lng: number;
  lat: number;
  /** The height the label names, in metres above the ground under it. */
  h: number;
  from?: number;
  until?: number;
}

const modelLabels = new WeakMap<MapLibreMap, ModelLabel[]>();

export function setModelLabels(map: MapLibreMap, labels: ModelLabel[]) {
  modelLabels.set(map, labels);
}
const LABEL_SCALE = 0.62;
const labelSizes = new WeakMap<MapLibreMap, globalThis.Map<string, unknown>>();

/**
 * The app's city labels are sized for the flat map; over the model they cover it.
 * Wrap the existing text-size in a scale rather than rewriting the expression, so
 * its zoom stops stay where the app put them.
 */
function scaleAppLabels(map: MapLibreMap, smaller: boolean) {
  let saved = labelSizes.get(map);
  if (!saved) labelSizes.set(map, saved = new globalThis.Map());
  for (const base of LABEL_BASES) {
    const id = layerId(base);
    const layer = map.getLayer(id) as { layout?: Record<string, unknown> } | undefined;
    if (!layer) continue;
    if (smaller) {
      const current = layer.layout?.["text-size"];
      if (saved.has(id)) continue;
      saved.set(id, current ?? 12);
      map.setLayoutProperty(id, "text-size", ["*", LABEL_SCALE, saved.get(id)] as never);
    } else if (saved.has(id)) {
      map.setLayoutProperty(id, "text-size", saved.get(id) as never);
      saved.delete(id);
    }
    map.setLayoutProperty(id, "visibility", smaller ? "none" : "visible");
  }
}

function setAppGeometryHidden(map: MapLibreMap, hidden: boolean, year = MODEL_UNTIL) {
  for (const base of MODEL_ONLY_BASES) {
    const id = layerId(base);
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", hidden ? "none" : "visible");
  }
  // The city fell in AD 70: before it the blocks stand, after it the ruins do.
  const ruined = year >= MODEL_UNTIL;
  const sceneVisibility: Record<string, boolean> = {
    "city3d-simulated": !ruined,
    "city3d-ruin-footprints": ruined,
    "city3d-buried-site": ruined,
    "city3d-ruins": ruined,
  };
  for (const base of SCENE_DRIVEN_BASES) {
    const id = layerId(base);
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", hidden ? "none" : sceneVisibility[base] ? "visible" : "none");
  }
  scaleAppLabels(map, hidden);
}

/**
 * Mount, update or drop the model for the current year. Called from the city
 * scene's year handler, which owns the rest of Jerusalem's layers.
 */
export function syncJerusalemModel(map: MapLibreMap, year: number) {
  const current = state.get(map);
  if (year >= MODEL_UNTIL) {
    // Run even when nothing is mounted: this is the repair path if a restore was
    // ever missed, and it is cheap.
    clearJerusalemModel(map, year);
    return;
  }
  if (current) {
    // A layer that is gone from the map is not mounted, whatever the record
    // says: mount it again instead of trusting a stale entry.
    if (!map.getLayer(JERUSALEM_MODEL_LAYER)) {
      // Left in place for the reopen check: the record and the map disagreeing
      // is exactly what used to swallow the second open.
      console.info("[jerusalem-model] stale state, remounting", year);
      state.delete(map);
    }
    else {
      current.year = year;
      current.layer.setYear(year);
      setAppGeometryHidden(map, true, year);
      return;
    }
  }
  if (!supportsWebGL2()) return;
  const layer = new JerusalemModelLayer(map, year);
  const before = ["city3d-labels", "city3d-labels-clamped", "city3d-gate-labels", "city3d-landmark-points"]
    .map(layerId)
    .find(id => map.getLayer(id));
  state.set(map, { year, layer });
  announceModelStatus("loading");
  try {
    map.addLayer(layer, before);
  } catch (error) {
    // No model, no change to the map: the app's own Jerusalem view stays as it is.
    state.delete(map);
    console.error("Jerusalem model layer could not start", error);
    announceModelStatus("failed");
    return;
  }
  setAppGeometryHidden(map, true, year);
  console.info("[jerusalem-model] mounted", year);
  map.triggerRepaint();
  frameTempleMount(map);
}

/**
 * The app's own Jerusalem framing sits on the city centre and shows the model
 * edge-on. Land on the Temple Mount once, after the city flight has finished, so
 * the model opens on its subject.
 */
function frameTempleMount(map: MapLibreMap) {
  const narrow = map.getCanvas().clientWidth < 700;
  window.setTimeout(() => {
    if (!map.getLayer(JERUSALEM_MODEL_LAYER)) return;
    map.easeTo({
      center: [TEMPLE_MOUNT[0], TEMPLE_MOUNT[1] - FRAMING_SOUTH],
      zoom: narrow ? 14.45 : 15.5,
      pitch: 52,
      bearing: 0,
      duration: 900,
    });
  }, 950);
}

export function clearJerusalemModel(map: MapLibreMap, year = MODEL_UNTIL) {
  const mounted = !!map.getLayer(JERUSALEM_MODEL_LAYER);
  console.info("[jerusalem-model] cleared", year, mounted ? "layer removed" : "nothing mounted");
  state.delete(map);
  if (mounted) {
    try {
      map.removeLayer(JERUSALEM_MODEL_LAYER);
    } catch (error) {
      // A layer that will not go must not leave the city hidden behind it.
      console.error("Jerusalem model layer could not be removed", error);
    }
  }
  setAppGeometryHidden(map, false, year);
}
