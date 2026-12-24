# Roman Empire Establishment 79BC–117AD

A static React reproduction of Nir Smilga’s Tableau Public dashboard
[Roman Empire Establishment 79BC-117AD](https://public.tableau.com/app/profile/nir.smilga/viz/RomanEmpireEstablishment79BC-117AD/RomanEmpire).

Start with `HANDOFF.md` for the stack, data locations, deploy rules, and the open pull request stack.

The app is published at [https://smilganir.github.io/Roman_Empire/](https://smilganir.github.io/Roman_Empire/). GitHub Pages paths are case-sensitive, and the repository name is `Roman_Empire`.

## Source

The original workbook is `Roman Empire Establishment 79BC-117AD.twbx` (Tableau 2023.3). It contains:

- worksheets: Map, Timeline, Title, Year param Display, Emperors Area, Area Pie, Roads Pie, Events Images
- one dashboard, `Roman Empire` (fixed 1400×1300)
- a Hyper extract of provinces, cities, emperors, roads, and events
- dashboard images (title frame, info/close/mobile buttons, social icons)

This repository does **not** commit the `.twbx`. The extracted tables live in `public/data/`.

Timeline busts in `public/images/busts/` are rebuilt by `scripts/unify_busts.py` from the workbook shapes (`Roman Emperors/*.png`, each 146×300). Each head is measured from the crown to the chin, then scaled so that height matches. The shared height is the shortest native head, because the median would enlarge the smaller busts. Every bust shares one 158×152 canvas, chin line, neck length, and grayscale tone. The dashboard footer keeps the source credit: Images: Wikimedia Commons.

Clicking a city opens a 3D view. `scripts/city3d/fetch_osm.py` downloads OpenStreetMap extracts, and `scripts/build_city3d.py` writes one file per city under `public/data/cities3d/`. Rome, Pompeii, Ostia, Ephesus, Athens, Lepcis Magna, Jerusalem, and Carthage use mapped monument outlines. Other cities get seeded simulated buildings sized from the dashboard area.

## Data extraction

`scripts/extract_hyper.py` reads the Hyper extract with `tableauhyperapi` and writes:

- `public/data/provinces.geojson`
- `public/data/roads.geojson`
- `public/data/cities.json`
- `public/data/emperors.json`
- `public/data/events.json`
- `public/data/timeline.json`
- `public/data/stats.json`

```bash
python3 -m pip install tableauhyperapi shapely pyproj
python3 scripts/extract_hyper.py /path/to/federated_1r793t00yvgvnk11ep33u0.hyper
```

Province areas and road lengths are computed from the extract geometries. Road pie totals follow the workbook LOD
`{ FIXED [name],[CLASS]: sum({ FIXED [OBJECTID]: avg(LENGTH(...)) }) }`, which counts a road once per joined province name.

## Development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Deploy

Production is [https://smilganir.github.io/Roman_Empire/](https://smilganir.github.io/Roman_Empire/). Each pull request is published to a preview URL before it can reach production:

`https://smilganir.github.io/Roman_Empire/preview/<pr-number>/`

GitHub Actions builds the Vite app with a relative base (`./`) and commits the result to the `gh-pages` branch:

- a push to `main` replaces the site root and leaves existing `preview/` folders in place
- a pull request build is written to `preview/<pr-number>/`
- closing a pull request removes that preview folder

Relative asset URLs keep both the root site and the nested preview paths working. GitHub Pages paths are case-sensitive, so the repository name must stay `Roman_Empire`.

### One-time Pages setting

GitHub Pages must serve the `gh-pages` branch, not GitHub Actions:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set **Branch** to `gh-pages` and the folder to `/ (root)`.
4. Click **Save**.

Until that change is saved, preview URLs will not be served. After it is saved, a push to `main` publishes production and each pull request publishes its own preview.
