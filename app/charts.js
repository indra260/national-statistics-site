// Japan in Numbers — tiny hand-rolled SVG charts, no library.
// Each builder returns an SVG string; site.js drops it into the page.
// Design follows the Cleveland–McGill hierarchy: position and length on a
// common scale first (bars, dots on a line), angle and area last (one donut).

const NS = 'http://www.w3.org/2000/svg';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}" xmlns="${NS}">` +
    `<title>${esc(label)}</title>`;
}

/** Horizontal bars: the workhorse. rows = [{label, value, display, color}] */
export function barChart(rows, opts = {}) {
  const w = 640, rowH = 34, top = 8, labelW = 118, valueW = 86;
  const h = top * 2 + rows.length * rowH;
  const max = Math.max(...rows.map((r) => r.value)) * 1.04;
  const barW = w - labelW - valueW;
  let out = svgOpen(w, h, opts.title || 'Bar chart');
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    const bw = Math.max(2, (r.value / max) * barW);
    out += `<text x="${labelW - 10}" y="${y + 21}" text-anchor="end" class="ch-label">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y + 5}" width="${bw.toFixed(1)}" height="20" rx="3" fill="${r.color || '#0072B2'}"></rect>`;
    out += `<text x="${labelW + bw + 8}" y="${y + 21}" class="ch-value">${esc(r.display)}</text>`;
  });
  return out + '</svg>';
}

/** Line chart for a time series. points = [{x, y, xLabel, yLabel}] */
export function lineChart(points, opts = {}) {
  const w = 640, h = 300, padL = 46, padR = 14, padT = 14, padB = 30;
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const y0 = 0, y1 = Math.max(...ys) * 1.12;
  const px = (x) => padL + ((x - x0) / (x1 - x0)) * (w - padL - padR);
  const py = (y) => h - padB - ((y - y0) / (y1 - y0)) * (h - padT - padB);
  let out = svgOpen(w, h, opts.title || 'Line chart');
  for (let g = 0; g <= 3; g++) {
    const val = (y1 / 3) * g, y = py(val);
    out += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" class="ch-grid"/>`;
    out += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" class="ch-axis">${Math.round(val)}</text>`;
  }
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${px(p.x).toFixed(1)},${py(p.y).toFixed(1)}`).join(' ');
  const area = `${path} L${px(x1).toFixed(1)},${py(0)} L${px(x0).toFixed(1)},${py(0)} Z`;
  out += `<path d="${area}" fill="#56B4E9" opacity="0.25"></path>`;
  out += `<path d="${path}" fill="none" stroke="#0072B2" stroke-width="2.5"></path>`;
  points.forEach((p) => {
    out += `<circle cx="${px(p.x).toFixed(1)}" cy="${py(p.y).toFixed(1)}" r="3.2" fill="#0072B2"></circle>`;
  });
  const first = points[0], last = points[points.length - 1];
  const peak = points.reduce((a, b) => (b.y > a.y ? b : a));
  out += `<text x="${px(first.x)}" y="${h - 8}" text-anchor="middle" class="ch-axis">${first.x}</text>`;
  out += `<text x="${px(last.x)}" y="${h - 8}" text-anchor="middle" class="ch-axis">${last.x}</text>`;
  out += `<text x="${px(peak.x)}" y="${py(peak.y) - 10}" text-anchor="middle" class="ch-value">peak ${peak.yLabel}</text>`;
  // The last point usually sits just right of the peak; label it below its dot
  // so the two value labels never collide.
  out += `<text x="${px(last.x)}" y="${py(last.y) + 20}" text-anchor="end" class="ch-value">${last.yLabel}</text>`;
  return out + '</svg>';
}

/** Donut for a whole split into parts. parts = [{label, pct, color}] */
export function donutChart(parts, opts = {}) {
  const size = 260, cx = size / 2, cy = size / 2, r = 96, hole = 58;
  let out = svgOpen(size, size, opts.title || 'Donut chart');
  let acc = -Math.PI / 2;
  for (const p of parts) {
    const sweep = (p.pct / 100) * Math.PI * 2;
    const a0 = acc, a1 = acc + sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + hole * Math.cos(a1), yi1 = cy + hole * Math.sin(a1);
    const xi0 = cx + hole * Math.cos(a0), yi0 = cy + hole * Math.sin(a0);
    out += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} ` +
      `L${xi1.toFixed(1)},${yi1.toFixed(1)} A${hole},${hole} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${p.color}"></path>`;
    acc = a1;
  }
  out += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" class="ch-centre">${esc(opts.centre || '')}</text>`;
  out += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" class="ch-axis">${esc(opts.centreSub || '')}</text>`;
  return out + '</svg>';
}

/** Legend row matching chart colours to labels with values. */
export function legend(parts, format) {
  return parts.map((p) =>
    `<li><span class="swatch" style="background:${p.color}"></span>${esc(p.label)} — <strong>${esc(format(p))}</strong></li>`
  ).join('');
}
