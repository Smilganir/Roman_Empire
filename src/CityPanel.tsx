import type { CityScene } from "./city3d";

interface Props {
  scene: CityScene;
  onOverview: () => void;
}

export default function CityPanel({ scene, onOverview }: Props) {
  const isRome = scene.name === "Roma";
  return (
    <aside className="city3d-key" aria-label="3D city view and sources">
      <div className="city3d-key-heading">
        <strong>{scene.title}</strong>
        <button type="button" onClick={onOverview}>Overview</button>
      </div>
      <p>{isRome ? "Illustrative reconstruction · c. 117 AD" : "Illustrative city view · fixed scene"}</p>
      {scene.kind === "landmarks" && <p>Landmark outlines from OSM or approximated. Heights estimated{isRome ? ", except the Colosseum (about 48 m)" : ""}.</p>}
      {scene.hasOsmBuildings && <p>Light tan: mapped ancient building outlines.</p>}
      <p>Brown: simulated buildings.{scene.hasLater ? " Gray: buildings after 117 AD." : ""}</p>
      <details>
        <summary>Sources and scene notes</summary>
        {scene.note && <p>{scene.note}</p>}
      </details>
      <p className="city3d-credit">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors (ODbL)</a> · OpenFreeMap · OpenMapTiles</p>
    </aside>
  );
}
