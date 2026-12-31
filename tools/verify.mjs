import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { fixedHTML } from './history.mjs';
import { offlineHTML } from './offline.mjs';
import { isAllowedPreviewFile } from './preview.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const { messages, detectLanguage } = createRequire(import.meta.url)('../locales.js');
const calc = createRequire(import.meta.url)('../calc.js');
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('manual update instructions require a visible update control', () => {
  const page = read('index.html');
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p data-text="downloadHelp"/);
  assert.doesNotMatch(read('offline.html'), /data-text="(?:updates|browserUpdates|downloadHelp)"/);
});

test('(A)-class IT-only it + en languages, complete labels and primary language fallback', () => {
  assert.deepEqual(Object.keys(messages).sort(), ['en', 'it']);
  for (const [lang, t] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const field of Object.keys(messages.en)) assert.ok(t[field]?.trim(), lang + ' ' + field);
    for (const [, field] of read('index.html').matchAll(/data-text="([^"]+)"/g)) assert.ok(t[field], lang + ' ' + field);
  }
  assert.equal(detectLanguage(['it-IT', 'en-US']), 'it');
  assert.equal(detectLanguage(['en-GB', 'it']), 'en');
  assert.equal(detectLanguage(['pl-PL', 'it']), 'en');
  assert.equal(detectLanguage(['zh-TW', 'it']), 'en');
  assert.equal(detectLanguage([], 'it'), 'it');
});

test('NASpI calculation engine accuracy across 2025/2026 caps, duration, eligibility, and décalage', () => {
  // 1. Below 2026 threshold (1,200 EUR -> 75% = 900 EUR)
  const low2026 = calc.computeInitialMonthly(1200, '2026');
  assert.equal(low2026.tier, 'base75');
  assert.equal(low2026.capped, false);
  assert.equal(low2026.initialMonthly, 900);

  // 2. Above 2026 threshold (2,000 EUR -> 75% of 1456.72 + 25% of 543.28 = 1092.54 + 135.82 = 1228.36)
  const mid2026 = calc.computeInitialMonthly(2000, '2026');
  assert.equal(mid2026.tier, 'excess25');
  assert.equal(mid2026.capped, false);
  assert.equal(mid2026.initialMonthly, 1228.36);

  // 3. Statutory cap check for 2026 (1,584.70) and 2025 (1,562.82)
  const high2026 = calc.computeInitialMonthly(5000, '2026');
  assert.equal(high2026.tier, 'capped');
  assert.equal(high2026.capped, true);
  assert.equal(high2026.initialMonthly, 1584.70);

  const high2025 = calc.computeInitialMonthly(5000, '2025');
  assert.equal(high2025.tier, 'capped');
  assert.equal(high2025.capped, true);
  assert.equal(high2025.initialMonthly, 1562.82);

  // 4. Eligibility boundary: < 13 weeks ineligible, 13 weeks eligible
  const inel = calc.computeNaspiSchedule({ avgGrossMonthly: 2000, contributedWeeks: 12, year: '2026' });
  assert.equal(inel.eligible, false);
  assert.equal(inel.status, 'ineligible');
  assert.equal(inel.schedule.length, 0);

  const minElig = calc.computeNaspiSchedule({ avgGrossMonthly: 2000, contributedWeeks: 13, year: '2026' });
  assert.equal(minElig.eligible, true);
  assert.equal(minElig.durationWeeks, 6.5);
  assert.equal(minElig.decalageApplied, false);

  // 5. Duration cap & décalage under 55 (month 6) vs 55+ (month 8)
  const under55 = calc.computeNaspiSchedule({
    avgGrossMonthly: 2000,
    contributedWeeks: 208,
    ageGroup: 'under55',
    year: '2026'
  });
  assert.equal(under55.durationWeeks, 104);
  assert.equal(under55.durationMonthsExact, 24);
  assert.equal(under55.schedule.length, 24);
  assert.equal(under55.schedule[4].inDecalage, false); // Month 5 full 100%
  assert.equal(under55.schedule[4].fullRate, 1228.36);
  assert.equal(under55.schedule[5].inDecalage, true);  // Month 6 -3%
  assert.equal(under55.schedule[5].fullRate, 1191.51);
  assert.equal(under55.schedule[6].fullRate, 1155.76); // Month 7 compounded -3%

  const over55 = calc.computeNaspiSchedule({
    avgGrossMonthly: 2000,
    contributedWeeks: 208,
    ageGroup: '55plus',
    year: '2026'
  });
  assert.equal(over55.schedule[5].inDecalage, false); // Month 6 still full for 55+
  assert.equal(over55.schedule[6].inDecalage, false); // Month 7 still full for 55+
  assert.equal(over55.schedule[7].inDecalage, true);  // Month 8 starts -3%
  assert.equal(over55.schedule[7].fullRate, 1191.51);
  assert.ok(over55.totalGross > under55.totalGross);
});

test('one portable file with same version, dual referral whitelist, and full license', () => {
  const html = read('offline.html');
  assert.equal(html, offlineHTML(), 'Rebuild with node tools/offline.mjs');
  assert.ok(html.includes(read('LICENSE').trimEnd()));
  assert.match(read('version.js').trim(), /^const RELEASE = 'v(?:\d{3}|[1-9]\d{3,})';$/);
  assert.ok(html.includes(read('version.js').trim()));
  const stripped = html
    .replace(/<a id="moreApps" href="https:\/\/peterkuo\.github\.io\/webApps\/" target="_blank" rel="noopener noreferrer" data-text="moreApps">[^<]*<\/a>/g, '')
    .replace(/<a id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?[^"]*" target="_blank" rel="noopener noreferrer" data-text="feedback">[^<]*<\/a>/g, '');
  assert.doesNotMatch(stripped, /(?:href|src)\s*=|goatcounter|google-site-verification/i);
  assert.match(html, /id="moreApps" href="https:\/\/peterkuo\.github\.io\/webApps\/" target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?app=it-naspi-calc&amp;lang=en"/);
  assert.match(read('index.html'), /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="share"[\s\S]*?id="moreApps"[\s\S]*?<\/dialog>/);
  assert.doesNotMatch(read('index.html').replace(/<dialog\b[\s\S]*?<\/dialog>/, ''), /id="moreApps"|id="share"|https:\/\/peterkuo\.github\.io\/webApps\//);
  assert.doesNotMatch(read('style.css'), /@import\b|url\(/i);
  assert.match(read('index.html'), /href="\.\/offline\.html" download=/);
});

test('keyboard shortcuts trigger the download link', () => {
  let keydown, calls = 0;
  runInNewContext(read('download.js'), { document: {
    addEventListener(type, fn) { if (type === 'keydown') keydown = fn; },
    getElementById(id) { assert.equal(id, 'offline'); return { click() { calls++; } }; }
  } });
  for (const [ctrlKey, metaKey] of [[false, true], [true, false], [false, false]]) {
    keydown({ ctrlKey, metaKey, key: 's', cancelable: true, preventDefault() {} });
  }
  assert.equal(calls, 2);
});

test('cache and home screen assets are local', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/project/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'test' });
  for (const f of files) assert.ok(f.startsWith('./') && existsSync(f), f);
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) assert.ok(files.has(url), url);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.scope, './');
  assert.equal(manifest.start_url, './');
  for (const icon of manifest.icons) assert.ok(files.has(icon.src), icon.src);
});

test('Help distinguishes browser and installed updates from fixed offline files', () => {
  const page = read('index.html');
  const file = read('offline.html');
  assert.match(page, /id="update".*data-text="checkUpdate"/);
  assert.match(page, /id="update"[\s\S]*?data-text="browserUpdates"[\s\S]*?id="offline"[\s\S]*?data-text="downloadHelp"/);
  assert.match(file, /data-text="fixedVersion"/);
  assert.doesNotMatch(file, /data-text="updates"|serviceWorker|location\.reload|id="offline"|id="update"|\bfetch\(/);
  for (const t of Object.values(messages)) {
    for (const key of ['checking', 'latest', 'updated', 'updateFailed', 'checkUpdate']) assert.ok(t[key]?.trim());
    assert.ok(t.updates.includes(t.checkUpdate) && t.downloadHelp.includes('HTML'));
    assert.ok(t.updates && t.browserUpdates && t.updates !== t.browserUpdates && t.fixedVersion.includes('HTML'));
  }
  assert.match(page, /<dialog\b(?:(?!<\/dialog>)[\s\S])*id="update"/);
});

test('a download keeps the blank HTML for the displayed release', async () => {
  const file = read('offline.html');
  for (const match of [true, false]) {
    const link = { href: './offline.html' };
    const urls = [];
    runInNewContext(read('version.js') + '\n' + read('download.js'), {
      document: { getElementById: () => link, addEventListener() {} },
      installedMode: true, window: { caches: {} }, navigator: { serviceWorker: { ready: Promise.resolve({ scope: 'https://example.org/app/' }) } },
      caches: { match: async (url, options) => {
        assert.equal(options.cacheName, 'webapp:https://example.org/app/:manual');
        return new Response(match ? file : file.replace(read('version.js').trim(), "const RELEASE = 'other';"));
      } },
      URL: { createObjectURL(blob) { urls.push(blob); return 'blob:snapshot'; } }
    });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(link.href, match ? 'blob:snapshot' : './offline.html');
    if (match) assert.equal(await urls[0].text(), file);
  }
});

test('opening and worker replacement keep the installed release until a manual request', async () => {
  const events = {}, calls = [], replies = [];
  let online = 2, installed = 2;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const cache = {
    match: async () => version(installed),
    addAll: async requests => {
      calls.push('install');
      assert.ok(requests.length > 5);
      if (online === 4) throw Error('incomplete download');
      installed = online;
    }
  };
  const self = { registration: { scope: 'https://example.org/app/' },
    addEventListener(type, fn) { events[type] = fn; }, skipWaiting() {}, clients: { claim() {} } };
  runInNewContext(read('sw.js'), { self, Request: class {},
    caches: { open: async () => cache, keys: async () => ['webapp:https://example.org/other/:manual'] },
    fetch: async url => { calls.push(url); return version(online); } });
  let ready;
  const event = { waitUntil(p) { ready = p; }, ports: [{ postMessage: n => replies.push(n) }] };
  for (const stage of ['install', 'activate']) {
    events[stage](event);
    await ready;
  }
  assert.deepEqual(calls, []);
  for (online of [2, 3, 4]) {
    events.message({ ...event, data: 'check-and-update' });
    await ready;
  }
  assert.deepEqual(calls, ['./version.js', './version.js', 'install', './version.js', 'install']);
  assert.deepEqual(replies, [2, 3, null]);
  assert.equal(installed, 3);
});

test('only a click checks for updates and reloads only when dialog is open', async () => {
  for (const dialogOpen of [true, false]) {
    let checks = 0, reloads = 0;
    const hint = { dataset: { text: 'browserUpdates' } };
    const elements = { update: {}, updateStatus: { dataset: {} }, language: { addEventListener() {} } };
    const document = { documentElement: { lang: 'en' }, visibilityState: 'visible',
      getElementById: id => elements[id],
      querySelector: q => q === '[data-text="browserUpdates"]' ? hint : q === 'dialog' ? { open: dialogOpen } : null };
    const active = { postMessage(message, [port]) {
      assert.equal(message, 'check-and-update');
      checks++;
      port.postMessage(10);
    } };
    const navigator = { standalone: true, serviceWorker: { controller: active, register: async () => ({}), ready: Promise.resolve({ active }) } };
    runInNewContext(read('site.js'), { document, navigator, messages, RELEASE: 'v009',
      matchLanguage: () => null, URLSearchParams, MessageChannel, setTimeout, clearTimeout,
      location: { protocol: 'https:', search: '', reload: () => reloads++ } });
    assert.equal(hint.dataset.text, 'updates');
    assert.equal(hint.textContent, messages.en.updates);
    assert.equal(checks, 0);
    await elements.update.onclick();
    assert.equal(checks, 1);
    assert.equal(reloads, dialogOpen ? 1 : 0);
    assert.equal(elements.updateStatus.textContent, messages.en.updated);
  }
});

test('reserve extra space below the top inset', () => {
  assert.match(read('index.html'), /viewport-fit=cover/);
  const css = read('style.css');
  assert.match(css, /calc\(env\(safe-area-inset-top,\s*0px\) \+ var\(--top-gap\)\)/);
  assert.match(css, /--top-gap:\s*[1-9]\d*px/);
});

test('localized public directory names cover all 18 languages', () => {
  const names = JSON.parse(read('tools/directory-names.json'));
  assert.deepEqual(Object.keys(names).sort(),
    'en zh-TW zh-CN ja ko es pt fr de it ru tr ar hi bn id vi th'.split(' ').sort());
  validateDirectoryNames(names, 'it-naspi-calc');
});

test('browser launches advance independently from installed windows, including offline retries', async () => {
  const scope = 'https://example.org/app/';
  const events = {}, state = { manual: 1, browser: 1 };
  let online = 2, checks = 0, broken = false;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const mode = key => key.split(':').at(-1);
  const caches = {
    open: async key => ({
      match: async () => version(state[mode(key)]),
      addAll: async () => { if (broken) throw Error('offline'); state[mode(key)] = online; }
    }),
    match: async (file, { cacheName }) => new Response('<head></head><script src="./app.js"></script>' + state[mode(cacheName)])
  };
  const self = { registration: { scope }, addEventListener(k, fn) { events[k] = fn; } };
  runInNewContext(read('sw.js'), { self, caches, Request: class {}, Response, URL, setTimeout, clearTimeout,
    fetch: async () => { checks++; return version(online); } });
  async function open(search) {
    let result;
    events.fetch({ request: { url: scope + search, mode: 'navigate', method: 'GET' }, respondWith(p) { result = p; } });
    return (await result).text();
  }
  assert.match(await open('?lang=it'), /navigator.standalone/);
  assert.match(await open('?__launch=installed'), /__assets=installed.*1$/);
  assert.equal(checks, 0);
  assert.match(await open('?__launch=browser'), /__assets=browser.*2$/);
  assert.equal(checks, 1);
  online = 3; broken = true;
  assert.match(await open('?__launch=browser'), /__assets=browser.*2$/);
  assert.equal(checks, 2);
  broken = false;
  assert.match(await open('?__launch=installed'), /__assets=installed.*1$/);
  assert.equal(checks, 2);
  assert.match(await open('?__launch=browser'), /__assets=browser.*3$/);
  assert.deepEqual(state, { manual: 1, browser: 3 });
});

test('one public GoatCounter visit, isolated from private URLs and offline use', () => {
  const entry = 'https://peterkuo.github.io/it-naspi-calc/';
  const code = read('site.js').split('// Count public page visits only.')[1].split('// End page count.')[0];
  function simulate(url, online = true, frame = false) {
    const hits = [], handlers = new Set();
    const document = {
      visibilityState: 'hidden', title: 'private',
      addEventListener: (_, fn) => handlers.add(fn),
      removeEventListener: (_, fn) => handlers.delete(fn)
    };
    const self = {};
    runInNewContext(code.slice(code.indexOf('\n')), {
      location: new URL(url), navigator: { onLine: online }, window: { self, top: frame ? {} : self },
      document, fetch: (u, options) => { hits.push([new URL(u), options]); return Promise.reject(Error('blocked')); }
    });
    assert.equal(hits.length, 0);
    document.visibilityState = 'visible';
    for (let i = 0; i < 2; i++) for (const fn of handlers) fn();
    return hits;
  }
  for (const suffix of ['?lang=it&room=private#private', 'index.html']) {
    const hits = simulate(entry + suffix);
    assert.equal(hits.length, 1);
    const [[u, options]] = hits;
    assert.equal(u.origin + u.pathname, 'https://taione.goatcounter.com/count');
    assert.deepEqual([...u.searchParams.keys()], ['p', 't', 'rnd']);
    assert.equal(u.searchParams.get('p'), '/it-naspi-calc/');
    assert.equal(u.searchParams.get('t'), 'it-naspi-calc');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.referrerPolicy, 'origin');
  }
  for (const addr of ['file:///it-naspi-calc/index.html', 'http://localhost/it-naspi-calc/',
    'https://example.org/it-naspi-calc/', entry + 'other.html', entry + 'offline.html', entry + 'nested/']) {
    assert.equal(simulate(addr).length, 0);
  }
  assert.equal(simulate(entry, false).length, 0);
  assert.equal(simulate(entry, true, true).length, 0);
});

test('history stays on demand, separate from offline files and automatic upgrades', () => {
  const page = read('index.html'), worker = read('sw.js');
  assert.match(page, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="versions"[\s\S]*?<\/dialog>/);
  assert.match(page, /src="\.\/versions\.js"/);
  assert.ok(worker.includes("'./versions.js'"));
  assert.doesNotMatch(worker, /\.\/history\//);
  assert.doesNotMatch(read('offline.html'), /id="versions"|\.\/history\/|src="\.\/versions\.js"/);
  for (const t of Object.values(messages)) {
    for (const key of ['pastTitle', 'pastCurrent', 'pastHint', 'openPast', 'savePast', 'pastAll',
        'pastLoading', 'pastEmpty', 'pastUnavailable']) assert.ok(t[key]?.trim(), key);
  }
});

test('archive index is complete, newest first, with isolated, fixed, licensed copies', () => {
  const rows = JSON.parse(read('history/index.json'));
  const blocked = JSON.parse(read('tools/blocked-versions.json'));
  assert.ok(Array.isArray(rows) && Array.isArray(blocked));
  const files = ['index.json'];
  let previous = Infinity;
  for (const version of blocked) assert.match(version, /^v\d{3,}$/);
  for (const { version, date, commit } of rows) {
    assert.match(version, /^v\d{3,}$/);
    assert.ok(!blocked.includes(version), version + ' is blocked');
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(commit, /^[0-9a-f]{40}$/);
    const number = Number(version.slice(1));
    assert.ok(number > 0 && number < previous);
    previous = number;
    const file = version + '.html';
    files.push(file);
    const html = read('history/' + file);
    assert.ok(html.includes("const RELEASE = '" + version + "';"));
    assert.match(html, /Content-Security-Policy.*default-src 'none'/);
    assert.match(html, /MIT License/);
    assert.doesNotMatch(html, /serviceWorker|goatcounter|indexedDB|sessionStorage|\bfetch\s*\(/i);
    for (const call of html.matchAll(/localStorage\.\w+\((.*)/g)) {
      assert.ok(call[1].startsWith("'archive:it-naspi-calc:" + version + ":' + "), file);
    }
  }
  assert.deepEqual(readdirSync('history').sort(), files.sort());
});

test('archive builder refuses networked, unlicensed or unsupported storage copies', () => {
  const html = read('offline.html'), license = read('LICENSE');
  const version = html.match(/const RELEASE = '(v\d+)';/)[1];
  assert.match(fixedHTML(html, version, license), /Content-Security-Policy/);
  assert.throws(() => fixedHTML(html + 'fetch(url)', version, license));
  assert.throws(() => fixedHTML(html, version, ''));
  assert.throws(() => fixedHTML(html + 'localStorage.clear()', version, license));
});

test('preview server allows every local asset referenced by index.html and sw.js', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/project/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'test' });
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) files.add(url);
  for (const f of files) {
    if (f === './') continue;
    const rel = f.replace(/^\.\//, '');
    assert.ok(isAllowedPreviewFile(rel), 'preview.mjs must allow ' + rel);
  }
});

test('interactive controls with ids in index.html are wired in scripts', () => {
  const html = read('index.html');
  const scripts = readdirSync('.').filter(f => f.endsWith('.js') && f !== 'sw.js').map(read).join('\n');
  const dialogFormCloseIds = new Set(
    [...html.matchAll(/<form[^>]*method="dialog"[^>]*>[\s\S]*?<\/form>/gi)]
      .flatMap(m => [...m[0].matchAll(/<button\b[^>]*\bid="([^"]+)"/gi)].map(b => b[1]))
  );
  for (const [, tag, id] of html.matchAll(/<(button|select|input)\b[^>]*\bid="([^"]+)"/gi)) {
    if (dialogFormCloseIds.has(id)) continue;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wired = new RegExp(`(['"\`#])${escaped}\\b`).test(scripts);
    assert.ok(wired, `Orphan <${tag} id="${id}"> in index.html is never referenced by any script`);
  }
});

test('calculator-kit LAW_META, reviewDue banner check, and exact Oracle parity', () => {
  for (const key of ['region', 'taxYear', 'effectiveFrom', 'effectiveTo', 'reviewDue', 'authority', 'officialUrl', 'timeZone']) {
    assert.ok(calc.LAW_META[key], 'Missing LAW_META.' + key);
  }
  assert.equal(calc.LAW_META.region, 'IT');
  assert.equal(calc.checkReviewDue(new Date('2027-01-15T12:00:00Z')).due, false);
  assert.equal(calc.checkReviewDue(new Date('2027-02-02T12:00:00Z')).due, true);
  assert.match(read('index.html'), /id="lawWarning"[^>]*hidden/);
  assert.match(read('app.js'), /checkReviewDue/);

  const oracleDoc = JSON.parse(read('tools/oracles/index.json'));
  assert.ok(oracleDoc.cases.length >= 12);
  for (const oc of oracleDoc.cases) {
    const res = calc.evaluate(
      {
        year: oc.ruleVersion === 'it-naspi-2025' ? '2025' : '2026',
        ...oc.input
      },
      { evaluationDate: oc.evaluationDate }
    );
    assert.equal(res.actionsAllowed, true, `Oracle ${oc.id} rejected: ${res.reason}`);
    for (const [k, want] of Object.entries(oc.expected)) {
      const rawGot = res.snapshot.outputs[k];
      const got = typeof rawGot === 'bigint' ? rawGot.toString() : rawGot;
      assert.deepEqual(got, want, `Oracle ${oc.id} mismatch on ${k}`);
    }
  }

  // Exact HALF_UP fixes over legacy IEEE-754 floating point rounding bugs
  assert.equal(calc.computeInitialMonthly(2.90, '2026').initialMonthly, 2.18);
  const floatFix = calc.computeNaspiSchedule({ avgGrossMonthly: 3.33, contributedWeeks: 208, ageGroup: 'under55', year: '2026' });
  assert.equal(floatFix.initialMonthly, 2.50);
  assert.equal(floatFix.schedule[5].fullRate, 2.43);

  // Conservation invariant: sum of monthly payouts equals totalGross
  const full = calc.computeNaspiSchedule({ avgGrossMonthly: 2000, contributedWeeks: 208, ageGroup: 'under55', year: '2026' });
  const sumCents = full.schedule.reduce((acc, row) => acc + Math.round(row.payout * 100), 0);
  assert.equal(sumCents, Math.round(full.totalGross * 100));
});

test('non-destructive v1 -> v2 storage migration, corrupt preservation, and rollback mirroring', () => {
  const CK = createRequire(import.meta.url)('../calc-kit.js');
  const map = new Map();
  const adapter = {
    get: k => (map.has(k) ? map.get(k) : null),
    set: (k, v) => { map.set(k, String(v)); return true; },
    remove: k => { map.delete(k); return true; }
  };
  const v1Initial = { schemaVersion: 1, year: '2025', avgGrossMonthly: 1850, contributedWeeks: 156, ageGroup: '55plus', inspectMonth: 9 };
  map.set(calc.STORAGE_KEYS.stateV1, JSON.stringify(v1Initial));

  const store = CK.createRevisionSafeStorage({
    appId: 'it-naspi-calc',
    legacyKey: calc.STORAGE_KEYS.stateV1,
    v2Key: calc.STORAGE_KEYS.stateV2,
    targetSchemaVersion: 2,
    defaultState: { schemaVersion: 2, year: '2026', avgGrossMonthly: 2000, contributedWeeks: 208, ageGroup: 'under55', inspectMonth: 6 },
    validateV2: calc.isValidStateV2,
    transformV1ToV2: calc.transformV1ToV2,
    projectV2ToV1: calc.projectV2ToV1,
    adapter
  });

  // Step 1: Migrate v1 -> v2 non-destructively
  const loaded1 = store.load();
  assert.equal(loaded1.status, 'migrated-v1-to-v2');
  assert.equal(loaded1.state.avgGrossMonthly, 1850);
  assert.equal(loaded1.state.year, '2025');
  assert.equal(loaded1.state.ageGroup, '55plus');

  // Step 2: Edit on v2 and verify lossless v1 mirror sync
  const editedV2 = { ...loaded1.state, avgGrossMonthly: 7500, year: '2026', inspectMonth: 6 };
  const saveRes = store.save(editedV2);
  assert.equal(saveRes.saved, true);
  assert.equal(saveRes.mirrorSaved, true);
  const mirroredV1 = JSON.parse(map.get(calc.STORAGE_KEYS.stateV1));
  assert.equal(mirroredV1.avgGrossMonthly, 7500);
  assert.equal(mirroredV1.year, '2026');

  // Step 3: Simulate rollback to v1, edit on v1, then re-upgrade to v2
  map.delete(calc.STORAGE_KEYS.stateV2);
  map.set(calc.STORAGE_KEYS.stateV1, JSON.stringify({ ...mirroredV1, contributedWeeks: 104 }));
  const reloaded = store.load();
  assert.equal(reloaded.status, 'migrated-v1-to-v2');
  assert.equal(reloaded.state.avgGrossMonthly, 7500);
  assert.equal(reloaded.state.contributedWeeks, 104);

  // Step 4: Corrupt v2 must be preserved untouched and never blank out defaults
  map.set(calc.STORAGE_KEYS.stateV2, '{corrupt');
  const corruptRes = store.load();
  assert.equal(corruptRes.status, 'corrupt-v2-preserved');
  assert.equal(map.get(calc.STORAGE_KEYS.stateV2), '{corrupt');
  assert.equal(corruptRes.state.avgGrossMonthly, 2000);
});
