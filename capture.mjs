// Japan in Numbers — screenshot capture for the hand-in.
// Serves app/ locally, renders each page in headless Chromium over CDP and
// writes real JPEG renders into screenshots/, inside the gate's limits
// (<= 256 KiB each, long side <= 1280, short side >= 360).
import { spawn } from 'node:child_process';
import { writeFileSync, statSync } from 'node:fs';

const SHELL = `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell`;
const DEBUG_PORT = 9333;
const BASE = 'http://127.0.0.1:8139';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SHOTS = [
  { file: 'screenshots/1-cover.jpg', url: `${BASE}/index.html`, w: 1280, h: 800, mobile: false },
  { file: 'screenshots/2-people.jpg', url: `${BASE}/people.html`, w: 1280, h: 800, mobile: false },
  { file: 'screenshots/3-economy.jpg', url: `${BASE}/economy.html`, w: 1280, h: 800, mobile: false },
  { file: 'screenshots/4-phone.jpg', url: `${BASE}/index.html`, w: 390, h: 844, mobile: true },
];

const server = spawn('node', ['serve.ts', '--port', '8139'], { stdio: 'ignore' });
const browser = spawn(SHELL, [
  '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  `--remote-debugging-port=${DEBUG_PORT}`, 'about:blank',
], { stdio: ['ignore', 'pipe', 'pipe'] });
browser.stderr.on('data', () => {});

async function json(path, method = 'GET') {
  const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}${path}`, { method });
  return res.json();
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve: ok, reject: bad } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) bad(new Error(JSON.stringify(msg.error))); else ok(msg.result);
      }
    };
    ws.onopen = () => resolve({
      send: (method, params = {}) => new Promise((ok, bad) => {
        const mid = ++id;
        pending.set(mid, { resolve: ok, reject: bad });
        ws.send(JSON.stringify({ id: mid, method, params }));
      }),
      close: () => ws.close(),
    });
    ws.onerror = reject;
  });
}

try {
  for (let i = 0; i < 60; i++) {
    try { await json('/json/version'); break; } catch { await sleep(300); }
  }
  await sleep(700);

  for (const shot of SHOTS) {
    const target = await json(`/json/new?${encodeURIComponent(shot.url)}`, 'PUT');
    const cdp = await connect(target.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: shot.w, height: shot.h, deviceScaleFactor: 1, mobile: shot.mobile,
    });
    await cdp.send('Page.navigate', { url: shot.url });
    // Wait until the charts have rendered (site.js fills the slots).
    for (let i = 0; i < 40; i++) {
      const r = await cdp.send('Runtime.evaluate', {
        expression: `document.querySelectorAll('[data-chart] svg').length >= 2`,
        returnByValue: true,
      });
      if (r.result && r.result.value) break;
      await sleep(250);
    }
    await sleep(350);
    let quality = 82;
    for (;;) {
      const shotRes = await cdp.send('Page.captureScreenshot', {
        format: 'jpeg', quality, captureBeyondViewport: false,
      });
      const bytes = Buffer.from(shotRes.data, 'base64');
      writeFileSync(shot.file, bytes);
      if (bytes.length <= 256 * 1024 || quality <= 45) break;
      quality -= 12;
    }
    const size = statSync(shot.file).size;
    console.log(`${shot.file}: ${size} bytes (quality ${quality})`);
    cdp.close();
  }
} finally {
  browser.kill();
  server.kill();
}
