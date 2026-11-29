// Server-side HTML helpers for TDShift pages rendered without React (e.g. the Account login pages).
// They output the same td-* classes as the React components, so every service looks the same.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { iconSvg } from '../icons.js';

export const UI_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Folders to serve as static files, e.g. app.use(m.route, express.static(m.dir, { immutable: true, maxAge: '1y' })). */
export const staticMounts = [
  { route: '/ui/dist', dir: path.join(UI_ROOT, 'dist') },
  { route: '/ui/fonts', dir: path.join(UI_ROOT, 'fonts') },
  { route: '/ui/assets', dir: path.join(UI_ROOT, 'assets') },
];

const assetVersions = new Map();
/** URL of a file in packages/ui/assets with a content version (safe to cache forever), e.g. assetHref('logo.webp'). */
export function assetHref(name) {
  if (!assetVersions.has(name)) {
    const data = fs.readFileSync(path.join(UI_ROOT, 'assets', name));
    assetVersions.set(name, crypto.createHash('sha256').update(data).digest('hex').slice(0, 10));
  }
  return `/ui/assets/${name}?v=${assetVersions.get(name)}`;
}

/** <link> tags for the TDShift favicon and home-screen icon. */
export function faviconLinks() {
  return `<link rel="icon" type="image/png" sizes="32x32" href="${assetHref('favicon-32.png')}"><link rel="icon" type="image/png" sizes="48x48" href="${assetHref('favicon-48.png')}"><link rel="apple-touch-icon" href="${assetHref('apple-touch-icon.png')}">`;
}

let href;
/** URL of the bundled stylesheet; the ?v= changes whenever the CSS changes (safe to cache forever). */
export function stylesheetHref() {
  if (!href) {
    const css = fs.readFileSync(path.join(UI_ROOT, 'dist', 'tdshift-ui.css'));
    href = `/ui/dist/tdshift-ui.css?v=${crypto.createHash('sha256').update(css).digest('hex').slice(0, 10)}`;
  }
  return href;
}

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
const e = escapeHtml;

export const icon = (name, className = '') => iconSvg(name, className);

export function logo({ product = 'Tài khoản', tagline = '', href: link = '/' } = {}) {
  return `<a class="td-logo" href="${e(link)}"><img class="td-logo__mark" src="${assetHref('logo.webp')}" alt="" width="38" height="38"><span class="td-logo__text"><span class="td-logo__name">TDShift <em>${e(product)}</em></span>${
    tagline ? `<span class="td-logo__tagline">${e(tagline)}</span>` : ''
  }</span></a>`;
}

export function button({ label, type = 'submit', variant = 'primary', size, block = false, pill = false, icon: ic, iconEnd, href: link, name, value }) {
  const cls = ['td-btn', `td-btn--${variant}`, size && `td-btn--${size}`, block && 'td-btn--block', pill && 'td-btn--pill'].filter(Boolean).join(' ');
  const inner = `${ic ? iconSvg(ic) : ''}<span>${e(label)}</span>${iconEnd ? iconSvg(iconEnd) : ''}`;
  if (link) return `<a class="${cls}" href="${e(link)}">${inner}</a>`;
  return `<button class="${cls}" type="${type}"${name ? ` name="${e(name)}"` : ''}${value !== undefined ? ` value="${e(value)}"` : ''}>${inner}</button>`;
}

let fieldSeq = 0;
export function field({ label, name, type = 'text', value = '', autocomplete, required = false, minlength, hint, autofocus = false, id }) {
  const fid = id || `f-${name}-${++fieldSeq}`;
  const attrs = [
    `id="${fid}"`, `name="${e(name)}"`, `type="${e(type)}"`, 'class="td-input"',
    type !== 'password' ? `value="${e(value)}"` : '',
    autocomplete ? `autocomplete="${e(autocomplete)}"` : '',
    required ? 'required' : '', minlength ? `minlength="${minlength}"` : '', autofocus ? 'autofocus' : '',
    hint ? `aria-describedby="${fid}-hint"` : '',
  ].filter(Boolean).join(' ');
  return `<div class="td-field"><label class="td-label" for="${fid}">${e(label)}</label><input ${attrs}>${
    hint ? `<span class="td-hint" id="${fid}-hint">${e(hint)}</span>` : ''
  }</div>`;
}

export const hidden = (name, value) => (value ? `<input type="hidden" name="${e(name)}" value="${e(value)}">` : '');

const ALERT_ICON = { info: 'info', success: 'check', error: 'alert', warning: 'alert' };
export function alert(kind, text) {
  if (!text) return '';
  return `<div class="td-alert td-alert--${kind}" role="${kind === 'error' ? 'alert' : 'status'}">${iconSvg(ALERT_ICON[kind])}<span>${e(text)}</span></div>`;
}

export function appGrid(apps) {
  return `<div class="td-apps">${apps
    .map((a) => `<a class="td-app-link" href="${e(a.href)}">${iconSvg(a.icon || 'apps')}<span>${e(a.name)}</span></a>`)
    .join('')}</div>`;
}

/** Complete HTML document: a centred card under the TDShift logo (login, register, account...). */
export function authPage({ title, heading, sub, body, product = 'Tài khoản', lang = 'vi' }) {
  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#ecefff">${faviconLinks()}<title>${e(title)} · TDShift</title><link rel="stylesheet" href="${stylesheetHref()}"></head>
<body><main class="td-auth"><div class="td-auth__brand">${logo({ product })}</div><section class="td-auth__card">
${heading ? `<h1 class="td-auth__title">${e(heading)}</h1>` : ''}${sub ? `<p class="td-auth__sub">${sub}</p>` : ''}
${body}</section><p class="td-auth__foot">Một tài khoản TDShift cho mọi dịch vụ</p></main></body></html>`;
}
