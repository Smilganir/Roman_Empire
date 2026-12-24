# Roman Empire Establishment 79BC–117AD

A static React reproduction of Nir Smilga’s Tableau Public dashboard
[Roman Empire Establishment 79BC-117AD](https://public.tableau.com/app/profile/nir.smilga/viz/RomanEmpireEstablishment79BC-117AD/RomanEmpire).

The app is published at [https://smilganir.github.io/Roman_Empire/](https://smilganir.github.io/Roman_Empire/). GitHub Pages paths are case-sensitive, and the repository name is `Roman_Empire`.

## Source

The original workbook is `Roman Empire Establishment 79BC-117AD.twbx` (Tableau 2023.3). It contains:

- worksheets: Map, Timeline, Title, Year param Display, Emperors Area, Area Pie, Roads Pie, Events Images
- one dashboard, `Roman Empire` (fixed 1400×1300)
- a Hyper extract of provinces, cities, emperors, roads, and events
- dashboard images (title frame, info/close/mobile buttons, social icons)

This repository does **not** commit the `.twbx`. The extracted tables live in `public/data/`.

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

GitHub Actions builds the Vite app with a relative base (`./`) and deploys `dist/` to GitHub Pages. Relative asset URLs keep the site working at `https://smilganir.github.io/Roman_Empire/` regardless of how the repository name is capitalized in other links.

In the repository settings, Pages must use **Source: GitHub Actions**. After that, a push to `main` publishes the site.
