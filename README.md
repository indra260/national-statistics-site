# Japan in Numbers — 日本を数字で読む

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/indra260/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/indra260/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Japan in Numbers** is a statistical portrait of Japan built only from official figures.
Four short, linked reads — an overview, **People**, **Economy**, and **Land & Climate** —
answer the questions a visitor actually brings to a country's statistics, and every figure
on the site names its source and its year so it can be checked.

Built as an entry for the make.fun bounty
["Make the best national statistics site"](https://make.fun/c/best-national-statistics-site-20261126-0539).

## What's inside

- **Overview** — the headline figures (2020 census count of 126,146,099; 28.6% aged 65+;
  US$4.21 trillion GDP; 29,751 km of coastline), a century of census population as a line
  chart, the age-structure donut, and the ten largest prefectures.
- **People** — census history, ageing, life expectancy (87.1 years for women, 81.1 for men,
  MHLW 2023), households, and the full top-ten prefecture table with population shares.
- **Economy** — GDP and its sectors, trade in yen (exports ¥100.9 trillion in 2023), the
  FY2022 electricity mix, and working hours compared across the OECD (Japan 1,611 hours,
  OECD 2023).
- **Land & Climate** — 14,125 islands, the corrected 29,751 km coastline, forest cover,
  the main islands by area, and JMA 1991–2020 temperature normals (Tokyo 15.8 °C,
  Nagoya 16.2 °C, Osaka 17.1 °C — the corrected values).

## How it is built

- Plain static files under `app/` — no build step, no framework, no network requests.
  Open `app/index.html` through any static server and everything works, on desktop and phone.
- Charts are hand-rolled SVG generated in the browser from `app/data.js` by
  `app/charts.js` (bar, line and donut builders that follow the Cleveland–McGill
  hierarchy: position and length first, angle last), rendered by `app/site.js`.
  Each source file has one clear job.
- Palette: Okabe–Ito colour-blind-safe accents on warm paper and ink.

## Handing it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the
output directory and writes `dossier.json` with the kit's `buildDossier`
(`vendor/makefun-frontend.ts`, the kit's copy unchanged). Run it with:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`serve.ts` previews the site locally: `node serve.ts --port 8080`.

## Sources

Statistics Bureau of Japan (Population Census 1920–2020, Labour Force Survey),
Ministry of Health, Labour and Welfare (life tables 2023), Cabinet Office (national
accounts), Ministry of Finance (trade statistics 2023), METI/ANRE (energy, FY2022),
Japan Meteorological Agency (1991–2020 normals), Geospatial Information Authority of
Japan, Forestry Agency, OECD.Stat (2023), World Bank (2023), CIA World Factbook.
