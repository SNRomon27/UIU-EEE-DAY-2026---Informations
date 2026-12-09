'use strict';
// Checks js/config.js before it is published: run with `npm test`.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/config.js'), 'utf8'), sandbox);
const CFG = sandbox.window.SITE_CONFIG;

const TITLES = [
  'Rob Kicks',
  'Line Follower Robot',
  'Nano Bot Warzone',
  'VLSI Champs',
  'MATLAB: Simulate & Innovate',
  'Circuit Master',
  'Frame & Focus'
];

// '' (shows "Coming soon") or a well-formed https:// URL.
function checkLink(value, where) {
  assert.equal(typeof value, 'string', `${where} must be a string ('' if not ready)`);
  if (value === '') return;
  assert.equal(value, value.trim(), `${where} has spaces around the link`);
  let url;
  assert.doesNotThrow(() => { url = new URL(value); }, `${where} is not a valid link: ${value}`);
  assert.equal(url.protocol, 'https:', `${where} must start with https:// (got ${value})`);
  // The form *editor* link only works for organisers; visitors need the "Send" link
  // (forms.gle/... or .../viewform).
  assert.ok(!/docs\.google\.com\/forms\/.*\/edit/.test(value),
    `${where} is a Google Form editor link. Use the form's Send → link (forms.gle/… or …/viewform) instead.`);
  // Never link the responses spreadsheet: it holds participants' personal data.
  assert.ok(!/docs\.google\.com\/spreadsheets\//.test(value),
    `${where} points to a Google Sheet. Do not publish the responses sheet.`);
}

test('config loads', () => {
  assert.ok(CFG && typeof CFG === 'object', 'window.SITE_CONFIG is missing; check js/config.js for a typo');
});

test('on-day form and dashboard links are empty or valid https links', () => {
  checkLink(CFG.ON_DAY_FORM, 'ON_DAY_FORM');
  checkLink(CFG.DASHBOARD_URL, 'DASHBOARD_URL');
});

test('all seven competitions are listed in poster order', () => {
  assert.ok(Array.isArray(CFG.SEGMENTS), 'SEGMENTS must be a list');
  assert.deepEqual(Array.from(CFG.SEGMENTS, (s) => s.title), TITLES);
  for (const s of CFG.SEGMENTS) {
    assert.ok(typeof s.name === 'string' && s.name.trim(), `${s.title}: name is empty`);
  }
});

test('every competition has a logo file that exists', () => {
  for (const s of CFG.SEGMENTS) {
    assert.match(s.logo, /^assets\/logos\/[\w.-]+\.(png|webp|svg|jpe?g)$/, `${s.title}: logo path`);
    assert.ok(fs.existsSync(path.join(ROOT, s.logo)), `${s.title}: ${s.logo} not found`);
  }
});

test('rule book and registration links are empty or valid https links', () => {
  for (const s of CFG.SEGMENTS) {
    checkLink(s.rulebook, `${s.title} → rulebook`);
    checkLink(s.form, `${s.title} → form`);
  }
});

test('page loads nothing from third-party sites', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  const external = /(?:src|href)\s*=\s*["']\s*(?:https?:)?\/\/|@import|url\(\s*["']?(?:https?:)?\/\//i;
  assert.ok(!external.test(html), 'index.html loads an external resource');
  assert.ok(!external.test(css), 'styles.css loads an external resource');
});
