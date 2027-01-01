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

/**
 * The app's own Jerusalem geometry, hidden while the model stands in for it.
 * Labels and gate labels stay: they are the reading aid on top of the model.
 */
const HIDDEN_BASES = [
  "city3d-simulated", "city3d-ruin-footprints", "city3d-buried-site", "city3d-ruins",
  "city3d-landmarks", "city3d-open", "city3d-track", "city3d-outline-fill", "city3d-outline",
  "city3d-trees",
];

const layerId = (base: string) => `${base}:${NAME}`;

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

/**
 * Pull the model's colours toward the map's stone palette without flattening its
 * shading: hue and saturation move, lightness stays. Metal (the temple's gold
 * trim) is left alone, it is an accent the map also uses.
 */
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
    }
    const geometry = mesh.geometry as THREE.BufferGeometry | undefined;
    const attribute = geometry?.getAttribute?.("color") as THREE.BufferAttribute | undefined;
    if (attribute && !retintedAttributes.has(attribute)) {
      const color = new THREE.Color();
      for (let i = 0; i < attribute.count; i++) {
        color.fromBufferAttribute(attribute as THREE.BufferAttribute, i);
        retint(color, STONE_HUE);
        attribute.setXYZ(i, color.r, color.g, color.b);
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
    // The sun never moves inside the map, so the shadow map is only drawn for the
    // first frames after the layer appears or the year changes, then frozen.
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    this.shadowFrames = 3;
    this.model = model;
    const origin = MercatorCoordinate.fromLngLat(ORIGIN, 0);
    const scale = origin.meterInMercatorCoordinateUnits();
    // Metres (x east, y up, z south) to Mercator (x east, y north, z up).
    this.transform
      .makeTranslation(origin.x, origin.y, origin.z)
      .multiply(new THREE.Matrix4().makeScale(scale, scale, scale))
      .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    this.startedAt = performance.now() / 1000;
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
      // Visible to the preview checks: what the model actually costs per frame.
      const lights: Record<string, unknown>[] = [];
      model.scene.traverse((object: THREE.Object3D) => {
        const light = object as THREE.Light;
        if (!light.isLight) return;
        lights.push({ type: light.type, intensity: (light as THREE.DirectionalLight).intensity, color: light.color?.getHexString(), at: light.position.toArray().map(value => Math.round(value)) });
      });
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
    const model = this.model;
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
    this.model = null;
    this.renderer = null;
  }
}

const state = new WeakMap<MapLibreMap, { year: number; layer: JerusalemModelLayer }>();

function setAppGeometryHidden(map: MapLibreMap, hidden: boolean) {
  for (const base of HIDDEN_BASES) {
    const id = layerId(base);
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", hidden ? "none" : "visible");
  }
}

/**
 * Mount, update or drop the model for the current year. Called from the city
 * scene's year handler, which owns the rest of Jerusalem's layers.
 */
export function syncJerusalemModel(map: MapLibreMap, year: number) {
  const current = state.get(map);
  if (year >= MODEL_UNTIL) {
    clearJerusalemModel(map);
    return;
  }
  if (current) {
    current.year = year;
    current.layer.setYear(year);
    setAppGeometryHidden(map, true);
    return;
  }
  if (!supportsWebGL2()) return;
  const layer = new JerusalemModelLayer(map, year);
  const before = ["city3d-labels", "city3d-labels-clamped", "city3d-gate-labels", "city3d-landmark-points"]
    .map(layerId)
    .find(id => map.getLayer(id));
  state.set(map, { year, layer });
  try {
    map.addLayer(layer, before);
  } catch (error) {
    // No model, no change to the map: the app's own Jerusalem view stays as it is.
    state.delete(map);
    console.error("Jerusalem model layer could not start", error);
    return;
  }
  setAppGeometryHidden(map, true);
  map.triggerRepaint();
}

export function clearJerusalemModel(map: MapLibreMap) {
  const current = state.get(map);
  if (!current) return;
  state.delete(map);
  if (map.getLayer(JERUSALEM_MODEL_LAYER)) map.removeLayer(JERUSALEM_MODEL_LAYER);
  setAppGeometryHidden(map, false);
}
