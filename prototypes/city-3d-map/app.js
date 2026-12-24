/* Ancient Roman cities 3D map prototype. MapLibre GL JS + OpenFreeMap basemap. */
const CITIES = {
  rome: {
    title: "Rome", era: "c. 117 AD (Trajan)",
    center: [12.4855, 41.8905], zoom: 14.3, pitch: 60, bearing: -25,
    mobile: { zoom: 13.5 },
    info: "<b>Rome, c. 117 AD.</b> Landmarks stand on their real OpenStreetMap outlines where OSM has them. The city extent used for the simulated buildings follows the later <b>Aurelian Walls</b> (built 271–275 AD) as a rough boundary; in 117 AD the built-up area was broadly similar in size but not identical. The Aurelian Walls are drawn only as a reference line.",
    wallLabel: "Aurelian Walls (built after 117)",
    hasOsmBuildings: false, hasLater: true,
  },
  pompeii: {
    title: "Pompeii", era: "79 AD",
    center: [14.4890, 40.7508], zoom: 16.15, pitch: 58, bearing: -15,
    mobile: { zoom: 14.35, center: [14.4892, 40.7506] },
    info: "<b>Pompeii, 79 AD.</b> Landmarks and many ordinary buildings use real OpenStreetMap outlines of the excavated remains, extruded to estimated heights (ordinary buildings about 6–10 m). Where OSM has no building outline, including much of the unexcavated eastern part, rectangles are simulated.",
    wallLabel: "Walls of Pompeii",
    hasOsmBuildings: true, hasLater: false,
  },
};

const isMobile = () => window.innerWidth <= 600;
const params = new URLSearchParams(location.search);
const q = k => params.get(k) !== null ? Number(params.get(k)) : null;
let current = CITIES[params.get("city")] ? params.get("city") : (location.hash.replace("#", "") || "rome");
if (!CITIES[current]) current = "rome";

const dataCache = {};
async function loadCity(city) {
  if (dataCache[city]) return dataCache[city];
  const names = ["landmarks", "labels", "buildings", "walls", "boundary", "water"];
  if (city === "pompeii") names.push("osm_buildings");
  const out = {};
  await Promise.all(names.map(async n => {
    const r = await fetch(city + "_" + n + ".geojson");
    out[n] = await r.json();
  }));
  dataCache[city] = out;
  return out;
}

async function baseStyle() {
  try {
    const r = await fetch("https://tiles.openfreemap.org/styles/positron");
    if (!r.ok) throw new Error("style " + r.status);
    const s = await r.json();
    const hide = /^(building|highway|road_|tunnel_|bridge_|railway|aeroway|boundary|label_|airport|highway-|place_)/;
    s.layers = s.layers.filter(l => !hide.test(l.id) && l.type !== "symbol");
    for (const l of s.layers) {
      if (l.id === "background") l.paint["background-color"] = "#ece4d2";
      if (l.id === "park" || l.id.startsWith("landcover") || l.id.startsWith("landuse")) l.layout = Object.assign({}, l.layout, { visibility: "none" });
      if (l.id === "water") l.paint["fill-color"] = "#a9c3d1";
    }
    s.layers = s.layers.filter(l => !(l.layout && l.layout.visibility === "none"));
    return s;
  } catch (e) {
    console.warn("basemap unavailable, using plain background", e);
    return { version: 8, sources: {}, layers: [{ id: "background", type: "background", paint: { "background-color": "#ece4d2" } }] };
  }
}

const SRC = ["water", "boundary", "walls", "buildings", "osm_buildings", "landmarks", "labels"];

function addCityLayers(map, city, data) {
  for (const n of SRC) {
    if (data[n]) map.addSource(n, { type: "geojson", data: data[n] });
  }
  if (data.water) map.addLayer({ id: "anc-water", type: "fill", source: "water", paint: { "fill-color": "#9fbdcc" } });
  map.addLayer({ id: "anc-boundary", type: "line", source: "boundary", paint: { "line-color": "#8c3b2e", "line-width": 1.2, "line-dasharray": [3, 2], "line-opacity": 0.7 } });

  map.addLayer({
    id: "anc-simulated", type: "fill-extrusion", source: "buildings",
    paint: {
      "fill-extrusion-color": ["interpolate", ["linear"], ["get", "height"], 5, "#d2b08a", 12, "#c9a27a", 21, "#b98f66"],
      "fill-extrusion-height": ["get", "height"], "fill-extrusion-base": 0, "fill-extrusion-opacity": 0.95,
    },
  });
  if (data.osm_buildings) {
    map.addLayer({
      id: "anc-osm-buildings", type: "fill-extrusion", source: "osm_buildings",
      paint: { "fill-extrusion-color": "#dcc9a3", "fill-extrusion-height": ["get", "height"], "fill-extrusion-opacity": 0.97 },
    });
  }
  map.addLayer({
    id: "anc-open", type: "fill-extrusion", source: "landmarks", filter: ["in", ["get", "kind"], ["literal", ["open", "arena"]]],
    paint: { "fill-extrusion-color": "#e6dcc4", "fill-extrusion-height": ["get", "height"] },
  });
  map.addLayer({
    id: "anc-landmarks", type: "fill-extrusion", source: "landmarks", filter: ["==", ["get", "kind"], "landmark"],
    paint: {
      "fill-extrusion-color": ["case", ["get", "later"], "#d6d1c6", "#f1ebdd"],
      "fill-extrusion-base": ["get", "base"],
      "fill-extrusion-height": ["+", ["get", "base"], ["get", "height"]],
      "fill-extrusion-opacity": 1,
    },
  });
  map.addLayer({
    id: "anc-approx-outline", type: "line", source: "landmarks", filter: ["match", ["get", "source"], ["approximation (rectangle placed at the real position)", "approximation (semicircle at the real position)"], true, false],
    paint: { "line-color": "#8a6a3c", "line-width": 2, "line-dasharray": [2, 1.5] },
  });
  map.addLayer({ id: "anc-walls", type: "line", source: "walls", paint: { "line-color": ["case", ["==", ["get", "kind"], "servian"], "#5d4a7a", "#8c3b2e"], "line-width": ["interpolate", ["linear"], ["zoom"], 12, 1.5, 16, 4] } });

  map.addLayer({
    id: "anc-labels", type: "symbol", source: "labels",
    layout: {
      "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"],
      "text-size": ["interpolate", ["linear"], ["zoom"], 13, 10, 16, 13],
      "text-offset": [0, -0.6], "text-anchor": "bottom", "text-max-width": 9,
      "symbol-sort-key": ["-", 0, ["get", "h"]],
    },
    paint: { "text-color": ["case", ["get", "later"], "#5e5a52", "#3b2d1c"], "text-halo-color": "#fffaf0", "text-halo-width": 1.6 },
  });
}

function removeCityLayers(map) {
  for (const id of ["anc-water", "anc-boundary", "anc-simulated", "anc-osm-buildings", "anc-open", "anc-landmarks", "anc-approx-outline", "anc-walls", "anc-labels"]) {
    if (map.getLayer(id)) map.removeLayer(id);
  }
  for (const n of SRC) if (map.getSource(n)) map.removeSource(n);
}

function updateUi(city) {
  const c = CITIES[city];
  document.getElementById("cityTitle").textContent = c.title;
  document.getElementById("cityEra").textContent = c.era;
  document.getElementById("infoCity").innerHTML = c.info;
  document.getElementById("lgWall").textContent = c.wallLabel;
  document.getElementById("lgOsm").style.display = c.hasOsmBuildings ? "" : "none";
  document.getElementById("lgLater").style.display = c.hasLater ? "" : "none";
  document.querySelectorAll("#switcher button").forEach(b => b.classList.toggle("active", b.dataset.city === city));
  document.title = c.title + " " + c.era + " – 3D prototype";
}

function viewFor(city) {
  const c = CITIES[city];
  let zoom = isMobile() ? c.mobile.zoom : c.zoom;
  let center = (isMobile() && c.mobile.center) ? c.mobile.center : c.center, pitch = c.pitch, bearing = c.bearing;
  if (q("lng") !== null && q("lat") !== null) center = [q("lng"), q("lat")];
  if (q("zoom") !== null) zoom = q("zoom");
  if (q("pitch") !== null) pitch = q("pitch");
  if (q("bearing") !== null) bearing = q("bearing");
  return { center, zoom, pitch, bearing };
}

const popup = document.getElementById("popup");
function showPopup(html) {
  popup.innerHTML = '<button class="close" aria-label="Close">×</button>' + html;
  popup.classList.remove("hidden");
  popup.querySelector(".close").onclick = () => popup.classList.add("hidden");
}
function hidePopup() { popup.classList.add("hidden"); }

function describe(f, layerId) {
  const p = f.properties;
  if (layerId === "anc-simulated") {
    return '<h3>Simulated building (illustrative)</h3><span class="tag">not a real ancient building</span><div>Generated rectangle, about ' + Math.round(p.height) + ' m tall' + (p.storeys ? ' (' + p.storeys + ' storeys)' : '') + '.</div>';
  }
  if (layerId === "anc-osm-buildings") {
    return '<h3>' + (p.name || "Excavated building") + '</h3><span class="tag">OSM outline of excavated remains</span><div>Extruded to an estimated ' + Math.round(p.height) + ' m.</div>';
  }
  const later = p.later ? '<span class="tag">built after 117 AD</span>' : "";
  return '<h3>' + p.name + '</h3><span class="tag">' + p.source + '</span>' + later + '<div>Height shown: about ' + Math.round(p.height) + ' m' + (p.base ? ' on a ' + Math.round(p.base) + ' m podium' : '') + '.</div>' + (p.note ? '<div style="margin-top:4px">' + p.note + '</div>' : '');
}

(async function main() {
  const style = await baseStyle();
  const map = new maplibregl.Map({
    container: "map", style, ...viewFor(current), maxPitch: 75, antialias: true,
    attributionControl: { compact: true, customAttribution: "Ancient outlines: © OpenStreetMap contributors (ODbL)" },
  });
  window.__map = map;
  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-right");
  map.touchZoomRotate.enableRotation();

  async function setCity(city, fly) {
    current = city;
    updateUi(city);
    hidePopup();
    const data = await loadCity(city);
    removeCityLayers(map);
    addCityLayers(map, city, data);
    if (fly) map.jumpTo(viewFor(city));
    history.replaceState(null, "", "#" + city);
    window.__cityReady = city;
  }

  map.on("load", async () => {
    await setCity(current, false);
    document.getElementById("loading").classList.add("hidden");
    window.__ready = true;
  });

  document.querySelectorAll("#switcher button").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.city !== current) setCity(b.dataset.city, true);
  }));

  map.on("click", e => {
    const ids = ["anc-landmarks", "anc-open", "anc-osm-buildings", "anc-simulated"].filter(id => map.getLayer(id));
    const fs = map.queryRenderedFeatures(e.point, { layers: ids });
    if (!fs.length) { hidePopup(); return; }
    showPopup(describe(fs[0], fs[0].layer.id));
  });

  for (const [btn, body] of [["legendToggle", "legendBody"], ["infoToggle", "infoBody"]]) {
    const b = document.getElementById(btn), d = document.getElementById(body);
    if (isMobile() && btn === "legendToggle") { d.classList.add("hidden"); b.textContent = "Legend ▸"; }
    b.addEventListener("click", () => {
      const hidden = d.classList.toggle("hidden");
      b.textContent = b.textContent.replace(/[▾▸]/, hidden ? "▸" : "▾");
      b.setAttribute("aria-expanded", String(!hidden));
    });
  }
})();
