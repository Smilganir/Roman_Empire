// Drop the pre-built block features from the city scene files at build time.
//
// A city scene ships a `buildings` FeatureCollection, but for every city whose
// scene carries a boundary polygon and an area, buildIllustrativeBlocks replaces
// it with a runtime-generated set before anything renders: the file's blocks are
// downloaded, parsed and thrown away. For Rome that is 1.4 MB of a 1.44 MB file.
//
// The guard mirrors buildIllustrativeBlocks: a city with no boundary polygon, no
// usable area, or no ring keeps its blocks, because the builder returns the
// file's own set for it.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const DIR = "public/data/cities3d";

const buildsAtRuntime = (scene) => {
  const source = scene.boundaryPre117 ?? scene.boundary;
  const outlines = (source?.features ?? []).filter((f) => f?.geometry?.type === "Polygon");
  const area = scene.areaKm2;
  const ring = outlines.some((f) => (f.geometry.coordinates?.[0] ?? []).length > 0);
  return outlines.length > 0 && ring && Number.isFinite(area) && area > 0;
};

let stripped = 0, kept = 0, saved = 0;
for (const file of await readdir(DIR)) {
  if (!file.endsWith(".json") || file === "index.json") continue;
  const path = join(DIR, file);
  const text = await readFile(path, "utf8");
  const scene = JSON.parse(text);
  if (!scene?.buildings?.features?.length) continue;
  if (!buildsAtRuntime(scene)) { kept++; continue; }
  scene.buildings = { type: "FeatureCollection", features: [] };
  const next = JSON.stringify(scene);
  saved += text.length - next.length;
  await writeFile(path, next);
  stripped++;
}
console.log(`strip-city-buildings: ${stripped} scenes trimmed, ${kept} kept their blocks, ${(saved / 1048576).toFixed(1)} MB off the payload`);
