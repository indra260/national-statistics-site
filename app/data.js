// Japan in Numbers — every figure the site shows, each with its source and year.
// Kept in one module so a number lives in exactly one place; the pages quote
// these values in their text and the charts draw from them.

export const CENSUS_POPULATION = {
  source: 'Statistics Bureau of Japan, Population Census',
  points: [
    { year: 1920, millions: 55.96 },
    { year: 1930, millions: 64.45 },
    { year: 1940, millions: 73.11 },
    { year: 1950, millions: 83.20 },
    { year: 1960, millions: 94.30 },
    { year: 1970, millions: 104.67 },
    { year: 1980, millions: 117.06 },
    { year: 1990, millions: 123.61 },
    { year: 2000, millions: 126.93 },
    { year: 2010, millions: 128.06 },
    { year: 2015, millions: 127.09 },
    { year: 2020, millions: 126.15 },
  ],
  total2020: '126,146,099 people counted on 1 October 2020',
};

export const AGE_STRUCTURE = {
  source: 'Statistics Bureau of Japan, 2020 Census',
  parts: [
    { label: 'Age 0–14', pct: 11.9, color: '#56B4E9' },
    { label: 'Age 15–64', pct: 59.5, color: '#0072B2' },
    { label: 'Age 65 and over', pct: 28.6, color: '#D55E00' },
  ],
  medianAge: '48.4 years (2020) — the highest of any large country',
};

export const LIFE_EXPECTANCY = {
  source: 'Ministry of Health, Labour and Welfare, abridged life tables 2023',
  rows: [
    { label: 'Women', years: 87.1 },
    { label: 'Men', years: 81.1 },
  ],
};

export const PREFECTURES = {
  source: 'Statistics Bureau of Japan, 2020 Census',
  count: 47,
  top: [
    { name: 'Tokyo', people: 14047594 },
    { name: 'Kanagawa', people: 9237337 },
    { name: 'Osaka', people: 8837685 },
    { name: 'Aichi', people: 7542415 },
    { name: 'Saitama', people: 7344765 },
    { name: 'Chiba', people: 6284480 },
    { name: 'Hyogo', people: 5465002 },
    { name: 'Hokkaido', people: 5224614 },
    { name: 'Fukuoka', people: 5135214 },
    { name: 'Shizuoka', people: 3633202 },
  ],
  smallest: { name: 'Tottori', people: 553407 },
  households: '55.7 million households, averaging 2.21 people (2020 Census)',
};

export const ECONOMY = {
  gdp: { value: 'US$4.21 trillion', note: 'nominal GDP, World Bank 2023' },
  gdpPerCapita: { value: 'US$33,767', note: 'per person, World Bank 2023' },
  sectors: {
    source: 'Cabinet Office, national accounts (value added, 2023)',
    parts: [
      { label: 'Services', pct: 70.1, color: '#0072B2' },
      { label: 'Industry & construction', pct: 28.9, color: '#E69F00' },
      { label: 'Agriculture & fishing', pct: 1.0, color: '#009E73' },
    ],
  },
  trade: {
    source: 'Ministry of Finance, trade statistics 2023',
    rows: [
      { label: 'Exports', yen: 100.9 },
      { label: 'Imports', yen: 110.2 },
    ],
    note: 'trillion yen, calendar 2023 — exports passed ¥100 trillion for the first time',
  },
  unemployment: { value: '2.6%', note: 'average jobless rate, Statistics Bureau 2023' },
};

export const ENERGY_MIX = {
  source: 'METI / ANRE, electricity generation FY2022',
  rows: [
    { label: 'LNG (gas)', pct: 33.9, color: '#56B4E9' },
    { label: 'Coal', pct: 31.0, color: '#4d4d4d' },
    { label: 'Renewables', pct: 21.7, color: '#009E73' },
    { label: 'Oil', pct: 7.8, color: '#E69F00' },
    { label: 'Nuclear', pct: 5.6, color: '#CC79A7' },
  ],
};

export const WORKING_HOURS = {
  source: 'OECD.Stat, average annual hours actually worked, 2023',
  rows: [
    { label: 'Mexico', hours: 2207 },
    { label: 'OECD average', hours: 1746 },
    { label: 'United States', hours: 1799 },
    { label: 'Japan', hours: 1611 },
    { label: 'Germany', hours: 1301 },
  ],
  note: 'Japan’s 1,611 hours are the corrected OECD 2023 figure for this site.',
};

export const LAND = {
  area: '377,975 km²',
  areaSource: 'Geospatial Information Authority of Japan',
  coastline: '29,751 km of coastline (CIA World Factbook) — among the longest on Earth',
  islands: '14,125 islands counted in the 2023 digital recount (GSI)',
  highest: 'Mount Fuji, 3,776 m',
  forest: 'About 67% of the land is forested',
  prefectureNote: 'Four main islands — Hokkaido, Honshu, Shikoku, Kyushu — plus the Ryukyu and Ogasawara chains',
};

export const CLIMATE_NORMALS = {
  source: 'Japan Meteorological Agency, 1991–2020 normals, annual mean temperature',
  rows: [
    { city: 'Sapporo', celsius: 9.2 },
    { city: 'Tokyo', celsius: 15.8 },
    { city: 'Nagoya', celsius: 16.2 },
    { city: 'Osaka', celsius: 17.1 },
    { city: 'Naha', celsius: 23.1 },
  ],
  note: 'Tokyo 15.8 °C, Nagoya 16.2 °C and Osaka 17.1 °C are the corrected JMA normals used on this site.',
};
