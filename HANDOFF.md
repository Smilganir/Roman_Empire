# Handoff

This note is for the next developer taking over the repository. The dashboard itself is described in `README.md`. Historical corrections are listed in `CORRECTIONS.md` and `docs/factcheck.csv`.

## Purpose

The project is a faithful React replica of Nir Smilga’s Tableau Public visualization [Roman Empire Establishment 79BC-117AD](https://public.tableau.com/app/profile/nir.smilga/viz/RomanEmpireEstablishment79BC-117AD/RomanEmpire), plus later extras: historical corrections, timeline layout fixes, unified emperor busts, and an in-dashboard 3D city view.

The original workbook is not committed. Extracted tables live under `public/data/`.

## Stack

- React 19 and TypeScript, built with Vite 7
- MapLibre GL JS for the dashboard map and the 3D city panel
- Static JSON and GeoJSON under `public/data/`
- Python scripts for data prep (`tableauhyperapi`, Shapely, Pillow, NumPy)

There is no separate test runner. `npm run build` runs `tsc --noEmit` and then the Vite production build.

## Run, build, and check

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

The Vite base is `./`, so the same build works at the GitHub Pages root and under `/preview/<PR#>/`.

To rebuild the 3D city files:

```bash
python3 -m pip install shapely numpy
python3 scripts/city3d/fetch_osm.py
python3 scripts/city3d/build_rome.py
python3 scripts/city3d/build_pompeii.py
python3 scripts/city3d/build_extra.py
python3 scripts/build_city3d.py
python3 scripts/city3d/thin_rome.py
```

`fetch_osm.py` writes raw OpenStreetMap extracts to `CITY3D_RAW` (default `/tmp/city3d/raw`). Those downloads are not committed. The build scripts write intermediate GeoJSON to `CITY3D_OUT` (default `/tmp/city3d/out`). `scripts/build_city3d.py` writes the committed city files under `public/data/cities3d/`. `thin_rome.py` keeps `roma.json` at or under 1.5 MB.

To rebuild the timeline busts, point `BUST_SRC` at the workbook shapes (`Roman Emperors/*.png`, each 146×300) and run `python3 scripts/unify_busts.py`. The exported busts are already in `public/images/busts/`.

## Folder structure and data

| Path | What it holds |
|---|---|
| `src/` | Dashboard UI: map, timeline, charts, city panel |
| `src/data/corrections.json` | Field-level historical corrections applied at load time |
| `public/data/` | Provinces, roads, cities, emperors, events, timeline, stats |
| `public/data/cities3d/` | One 3D scene file per city, plus `index.json` |
| `public/images/` | Dashboard images and normalized busts |
| `scripts/` | Hyper extract, bust rebuild, city 3D build, Pages publish |
| `docs/factcheck.csv` | Fact-check table used for the corrections (202 rows) |
| `prototypes/city-3d-map/` | Standalone Rome and Pompeii 3D map prototype |
| `prototypes/landmarks-demo/` | Standalone Sketchfab landmark demo |
| `.github/workflows/pages.yml` | Production and preview deploy |

The standalone 3D prototype expects MapLibre under `vendor/` and generated `rome_*.geojson` / `pompeii_*.geojson` files beside `index.html`. Those generated files and the raw OSM downloads are not in git. The dashboard does not use the prototype at runtime; it uses `public/data/cities3d/`.

## Deploy

Production is the root of the `gh-pages` branch, served at https://smilganir.github.io/Roman_Empire/.

Pull request previews publish to `https://smilganir.github.io/Roman_Empire/preview/<PR#>/` through `.github/workflows/pages.yml`. Closing a pull request removes that preview folder.

A push to `main` replaces the production root and leaves existing preview folders in place. Nothing goes to production without Nir’s OK. Do not merge these pull requests, and do not publish to the `gh-pages` root, unless Nir asks for that.

GitHub Pages must serve `gh-pages` from `/ (root)`. Paths are case-sensitive, and the repository name is `Roman_Empire`.

## Open pull requests and merge order

Merge only in this order, and only after Nir approves:

1. **#2** — Fix the Pages base path and publish pull request previews. Base: `main`. Branch: `cursor/fix-pages-base-path-4154`.
2. **#3** — Match the Tableau canvas, map, timeline busts, reign colors, and dynasty markers. Base: PR #2’s branch. Branch: `cursor/timeline-busts-preview-4154`.
3. **#4** — Apply the fact-check corrections, keep the timeline readable, and normalize the emperor busts. Base: PR #3’s branch. Branch: `cursor/factcheck-corrections-4154`.
4. **#5** — Add the in-dashboard 3D city view. Base: PR #4’s branch. Branch: `cursor/city-3d-view-4154`.

Each pull request is stacked on the previous one’s head branch. Preview for #5: https://smilganir.github.io/Roman_Empire/preview/5/.

## Key decisions

- Historical corrections from the fact-check are applied over the workbook data. Galba, Otho, and Vitellius appear as thin named bars for the Year of the Four Emperors. City areas are shown in km². Road totals use the Itiner-e figures. The app is React only; it does not load a Tableau CSV at runtime.
- The reign bars are drawn above the busts. Gaps in that band are filled with the opaque page background `#f4f4f4`, so the busts do not show through.
- Every emperor bust is normalized to the same crown-to-chin height and the same chin line. No bust is enlarged past its source pixels.
- The 3D panel uses OpenStreetMap outlines for Rome, Pompeii, Ostia, Ephesus, Athens, Lepcis Magna, Jerusalem, and Carthage. Other cities, including Alexandria, use seeded simulated buildings labeled as illustrative. The basemap is OpenFreeMap Positron. Attribution on the panel reads: `Ancient outlines © OpenStreetMap contributors (ODbL)`, plus OpenFreeMap and OpenMapTiles credit.

## Known open issues

- At high zoom, landmark labels in the Roman Forum still collide and overlap.
- Landmark extrusion heights are historical estimates, not measured surveys.
- Simulated buildings are illustrative. They are not excavated footprints.
- Alexandria has no usable ancient building outlines in OpenStreetMap, so it uses the generic simulated city.
