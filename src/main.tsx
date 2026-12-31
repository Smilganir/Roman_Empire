import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "maplibre-gl/dist/maplibre-gl.css";
import "./index.css";
import { ATLAS_LOOK } from "./atlasLook";

if (ATLAS_LOOK) document.documentElement.classList.add("atlas-look");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
