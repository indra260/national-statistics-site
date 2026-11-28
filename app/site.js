// Japan in Numbers — page renderer.
// Finds the chart slots each page declares and fills them from data.js using
// the builders in charts.js. Pages carry their figures in text as well, so
// the site reads completely even before this runs.

import {
  CENSUS_POPULATION, AGE_STRUCTURE, LIFE_EXPECTANCY, PREFECTURES,
  ECONOMY, ENERGY_MIX, WORKING_HOURS, CLIMATE_NORMALS,
} from './data.js';
import { barChart, lineChart, donutChart, legend } from './charts.js';

const fmt = (n) => n.toLocaleString('en-US');

function fill(slot, svg) {
  const el = document.querySelector(`[data-chart="${slot}"]`);
  if (el) el.innerHTML = svg;
}

function fillLegend(kind, parts, format) {
  const el = document.querySelector(`[data-legend="${kind}"]`);
  if (el) el.innerHTML = legend(parts, format);
}

// Population history — shared by the overview and the People page.
fill('census-line', lineChart(
  CENSUS_POPULATION.points.map((p) => ({ x: p.year, y: p.millions, yLabel: `${p.millions.toFixed(1)}M` })),
  { title: 'Japan census population, 1920 to 2020, in millions' },
));

// Age structure donut.
fill('age-donut', donutChart(AGE_STRUCTURE.parts, {
  title: 'Japan population by age group, 2020',
  centre: '126.1M', centreSub: 'people, 2020',
}));
fillLegend('age', AGE_STRUCTURE.parts, (p) => `${p.pct}%`);

// Largest prefectures.
fill('prefecture-bars', barChart(
  PREFECTURES.top.map((p) => ({
    label: p.name, value: p.people, display: `${(p.people / 1e6).toFixed(1)}M`, color: '#0072B2',
  })),
  { title: 'Population of the ten largest prefectures, 2020' },
));

// Prefecture table (People page).
const tbody = document.querySelector('[data-table="prefectures"]');
if (tbody) {
  const total = 126146099;
  tbody.innerHTML = PREFECTURES.top.map((p) =>
    `<tr><td>${p.name}</td><td class="n">${fmt(p.people)}</td><td class="n">${(p.people / total * 100).toFixed(1)}%</td></tr>`,
  ).join('');
}

// Life expectancy.
fill('life-bars', barChart(
  LIFE_EXPECTANCY.rows.map((r) => ({
    label: r.label, value: r.years, display: `${r.years.toFixed(1)} years`, color: r.label === 'Women' ? '#D55E00' : '#0072B2',
  })),
  { title: 'Life expectancy at birth, 2023' },
));

// GDP sectors.
fill('sector-donut', donutChart(ECONOMY.sectors.parts, {
  title: 'Japan GDP by sector, 2023', centre: 'US$4.21T', centreSub: 'GDP, 2023',
}));
fillLegend('sectors', ECONOMY.sectors.parts, (p) => `${p.pct}%`);

// Trade.
fill('trade-bars', barChart(
  ECONOMY.trade.rows.map((r) => ({
    label: r.label, value: r.yen, display: `¥${r.yen.toFixed(1)}T`, color: r.label === 'Exports' ? '#009E73' : '#D55E00',
  })),
  { title: 'Japan exports and imports, 2023, trillion yen' },
));

// Energy mix.
fill('energy-bars', barChart(
  ENERGY_MIX.rows.map((r) => ({ label: r.label, value: r.pct, display: `${r.pct}%`, color: r.color })),
  { title: 'Japan electricity generation by source, FY2022' },
));

// Working hours.
fill('hours-bars', barChart(
  [...WORKING_HOURS.rows].sort((a, b) => b.hours - a.hours).map((r) => ({
    label: r.label, value: r.hours, display: fmt(r.hours), color: r.label === 'Japan' ? '#D55E00' : '#56B4E9',
  })),
  { title: 'Average annual hours actually worked, 2023' },
));

// Climate normals.
fill('climate-bars', barChart(
  CLIMATE_NORMALS.rows.map((r) => ({
    label: r.city, value: r.celsius, display: `${r.celsius.toFixed(1)} °C`, color: '#E69F00',
  })),
  { title: 'Annual mean temperature, JMA 1991–2020 normals' },
));
