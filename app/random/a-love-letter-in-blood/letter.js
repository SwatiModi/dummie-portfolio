import { openWindow } from './assets/ui-web/window.js';
import { renderer } from './assets/ui-web/render.js';
import { EV } from './assets/ui-web/abi.js';

const output = document.querySelector('#output');
const status = document.querySelector('#status');
const replay = document.querySelector('#replay');
let canvas = document.querySelector('#letter-canvas');
const errorBox = document.querySelector('#letter-error');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let bytes;
let ui;
let draw;
let destroyRenderer;
let backend;
let runCount = 0;
let raf = 0;
let started = 0;
let pendingResize = true;
let disposed = false;
let generation = 0;
const duration = 37 * 140;

function fail(error) {
  cancelAnimationFrame(raf);
  status.textContent = 'drawing failed';
  status.dataset.state = 'error';
  errorBox.hidden = false;
  errorBox.textContent = `Could not draw the letter: ${error.message}`;
  output.setAttribute('aria-busy', 'false');
  replay.disabled = false;
  console.error(error);
}

function dimensions() {
  return { width: Math.max(1, output.clientWidth), height: Math.max(1, output.clientHeight) };
}

function paint(now) {
  if (disposed || !ui) return;
  try {
    const { width, height } = dimensions();
    const scale = Math.min(devicePixelRatio || 1, 3);
    const pixelWidth = Math.round(width * scale);
    const pixelHeight = Math.round(height * scale);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      pendingResize = true;
    }
    // ui.web passes the browser clock to Blood; all pen progress is calculated there.
    const frame = pendingResize
      ? ui.step(now, EV.resize, 0, Math.round(width * 16), Math.round(height * 16))
      : ui.step(now);
    pendingResize = false;
    draw(frame, width, height, scale);
    if (!motion.matches && now - started < duration + 80) {
      raf = requestAnimationFrame(paint);
    } else {
      status.textContent = `run ${String(runCount).padStart(2, '0')} / ${backend} / sealed in blood`;
      status.dataset.state = 'ok';
      output.setAttribute('aria-busy', 'false');
      replay.disabled = false;
    }
  } catch (error) { fail(error); }
}

async function run() {
  const token = ++generation;
  replay.disabled = true;
  cancelAnimationFrame(raf);
  errorBox.hidden = true;
  status.dataset.state = '';
  status.textContent = 'opening the ink…';
  output.setAttribute('aria-busy', 'true');
  try {
    if (!bytes) {
      const response = await fetch('./surface.wasm');
      if (!response.ok) throw new Error(`surface.wasm: HTTP ${response.status}`);
      bytes = await response.arrayBuffer();
    }
    if (!draw) {
      [backend, draw, destroyRenderer] = await renderer(canvas, fail);
      // The v0.0.30 adapter replaces the canvas when falling back to Canvas 2D.
      canvas = document.querySelector('#letter-canvas');
    }
    if (disposed || token !== generation) return;
    ui?.close();
    const { width, height } = dimensions();
    ui = await openWindow(bytes, width, height, motion.matches);
    if (disposed || token !== generation) { ui.close(); return; }
    runCount += 1;
    pendingResize = true;
    started = performance.now();
    status.textContent = `run ${String(runCount).padStart(2, '0')} / writing in Blood…`;
    paint(started);
  } catch (error) { if (!disposed && token === generation) fail(error); }
}

replay.addEventListener('click', run);
const observer = new ResizeObserver(() => {
  pendingResize = true;
  if (ui && !replay.disabled) {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(paint);
  }
});
observer.observe(output);
motion.addEventListener('change', run);
addEventListener('pagehide', () => {
  disposed = true;
  generation += 1;
  cancelAnimationFrame(raf);
  observer.disconnect();
  motion.removeEventListener('change', run);
  ui?.close();
  destroyRenderer?.();
});
run();
