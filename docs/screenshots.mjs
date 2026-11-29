// Takes the component pictures shown in README.md:  npm run screenshots   (in packages/ui)
// It bundles docs/gallery.tsx with esbuild, opens it in Chrome (headless) and writes docs/images/*.png.
// Chrome: the installed Google Chrome, or the browser at CHROME_PATH.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';
import { chromium } from 'playwright-core';

const docs = path.dirname(fileURLToPath(import.meta.url));
const build = path.join(docs, '.build');
const images = path.join(docs, 'images');

// 1. the gallery page
fs.rmSync(build, { recursive: true, force: true });
await esbuild.build({
  entryPoints: [path.join(docs, 'gallery.tsx')],
  outdir: build,
  bundle: true,
  format: 'iife', // a classic script: Chrome refuses module scripts from file:// pages
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'file', '.webp': 'dataurl', '.png': 'file' },
  logLevel: 'warning',
});
fs.writeFileSync(path.join(build, 'index.html'), `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="gallery.css">
<style>
  body { margin: 0; }
  .shots { display: grid; gap: 0; width: 760px; }
  [data-shot] { padding: 16px; background: var(--td-bg, #f6f7fb); }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-items: start; }
  .tiles { display: grid; grid-template-columns: repeat(4, minmax(0, 120px)); gap: 8px; }
  .icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 10px; }
  .icons span { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 4px; border-radius: 10px;
    background: var(--td-primary-50); font-size: 11px; color: var(--td-muted); }
  .icons .td-icon { color: var(--td-primary-700); }
</style></head>
<body><div id="root"></div><script src="gallery.js"></script></body></html>
`);
const url = pathToFileURL(path.join(build, 'index.html')).href;

// 2. the pictures
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
fs.mkdirSync(images, { recursive: true });
const written = [];
async function open(hash, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  page.on('pageerror', (err) => console.error(`gallery #${hash}: ${err.message}`));
  await page.goto(`${url}#${hash}`);
  await page.waitForSelector('#root > *');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400); // spinners and toasts settle
  return page;
}
async function save(target, name) {
  await target.screenshot({ path: path.join(images, `${name}.png`), animations: 'disabled' });
  written.push(name);
}

let page = await open('', { width: 800, height: 900 });
for (const el of await page.$$('[data-shot]')) await save(el, await el.getAttribute('data-shot'));
await page.close();

page = await open('shell', { width: 1100, height: 640 });
await page.click('.td-menu button');
await save(page, 'app-shell-desktop');
await page.close();

page = await open('shell', { width: 390, height: 760 });
await save(page, 'app-shell-mobile');
await page.close();

page = await open('sheet', { width: 900, height: 520 });
await page.evaluate(() => document.activeElement?.blur()); // no focus ring around the dialog in the picture
await save(page, 'sheet');
await page.close();

await browser.close();
fs.rmSync(build, { recursive: true, force: true });
console.log(`docs/images: ${written.map((n) => `${n}.png`).join(', ')}`);
