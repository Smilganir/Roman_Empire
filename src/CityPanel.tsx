import type { CityScene } from "./city3d";

export default function CityPanel({ scenes, compact }: { scenes: CityScene[]; compact: boolean }) {
  const scene = scenes[0];
  const isRome = scene.name === "Roma";
  const hasRome = scenes.some((entry) => entry.name === "Roma");
  const hasLandmarks = scenes.some((entry) => entry.kind === "landmarks");
  const legend = <>
    {!isRome && hasRome && <p>Rome's reconstruction shows c. 117 AD.</p>}
    {hasLandmarks && <p>Gold: landmarks with OSM or approximate outlines. Heights estimated{hasRome ? ", except the Colosseum (about 48 m)" : ""}.</p>}
    {scenes.some((entry) => entry.hasOsmBuildings) && <p>Light tan: mapped ancient building outlines.</p>}
    <p>Brown: simulated building blocks.{scenes.some((entry) => entry.hasLater) ? " Gray: buildings after 117 AD." : ""}</p>
  </>;
  const credit = <p className="city3d-credit">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors (ODbL)</a> · OpenFreeMap · OpenMapTiles · <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen relief sources</a></p>;
  return (
    <aside className="city3d-key" aria-label="3D city view and sources">
      <div className="city3d-key-heading">
        <strong>{scene.title}{scenes.length > 1 ? " and nearby cities" : ""}</strong>
      </div>
      <p>{isRome ? "Illustrative reconstruction · c. 117 AD" : "Illustrative city view · fixed scenes"}</p>
      {!compact && legend}
      <details>
        <summary>{compact ? "Map key and sources" : "Sources and scene notes"}</summary>
        {compact && legend}
        {scene.note && <p>{scene.note}</p>}
        <p>Simulated blocks avoid water on the modern basemap. This does not reconstruct ancient waterways.</p>
        <p>The shaded relief uses modern elevation (Copernicus EU-DEM, USGS SRTM and other Mapzen sources). The hill shading does not raise the ground or buildings. Greens show modern parks and woodland. The trees and stone pattern are decorative, not mapped ancient trees or road surfaces.</p>
        {scenes.length > 1 && <p>Neighboring scenes are also illustrative and do not change with the timeline.</p>}
      </details>
      {credit}
    </aside>
  );
}
