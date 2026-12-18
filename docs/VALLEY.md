# The valley: data and how to rebuild it

The home page model covers longitude 83.42 to 83.78 and latitude 24.855 to 25.18 (Bhabua, Bhagwanpur and the edge of the Kaimur hills). Every file is stored in this repo. Visitors' browsers contact no outside service.

| File | Source |
| --- | --- |
| `src/assets/valley/kaimur-elevation.bin` (256 x 256, 16-bit, centimetres) | Copernicus DEM GLO-30 |
| `src/assets/valley/kaimur-{feb,may,oct,dec}.webp` and `-1024` for phones | Copernicus Sentinel-2, passes of 18 Feb, 14 May, 26 Oct and 15 Dec 2026 |
| `src/assets/valley/{kamta,betari}-oct.webp` and `-800`, close-ups of two farms (`scripts/valley/farm-view.sh`) | Copernicus Sentinel-2, pass of 26 Oct 2026 |
| `src/data/kaimurMap.json` (water, roads, railway, places) | OpenStreetMap, ODbL |
| rain and temperature in `src/data/valley.js` | NASA POWER climatology, 2001 to 2025 |

Licence wording shown to visitors is `dataCredits` in `src/data/valley.js`, on `/credits`. Keep it whenever the data is used.

## What is real and what is not
- Ground, pictures, rivers, roads and place positions are real. Height is exaggerated, and the page says so.
- The arcs in the Run step are illustrative, and the page says so. They are not customers or sites.
- The farm pins (Madurna, Dhangarha, Kamta, Betari) are `farms` in `src/data/valley.js`, from the positions KVI supplied on 16 December 2026. Never move or add one by guess.
- Each month shows the nearest clear satellite picture, with its true date.

## Rebuild
`scripts/valley/geo.sh` fetches elevation and satellite pictures (run in `ghcr.io/osgeo/gdal:ubuntu-small-latest` with a work folder at `/w`). `scripts/valley/prep.py` turns those and an Overpass export saved as `osm.json` into the files above. Convert the PNGs to WebP at 1536 and 1024 px.

## Hero stills
`public/valley/hero-wide.webp` (1600 x 1000) and `hero-tall.webp` (824 x 1784) are screenshots of the live scene at stage 0, taken at noon IST with reduced motion and the page text, header and place labels hidden. They show until the visitor first interacts with the page, and stay on low-end devices (`src/lib/deviceTier.js`). Retake them whenever the scene's look or the stage 0 camera changes.
