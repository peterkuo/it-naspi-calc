'use strict';

const el = id => document.getElementById(id);
const storageKey = STORAGE_KEYS.language;
const stateKey = STORAGE_KEYS.stateV1;
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 2,
  year: '2026',
  avgGrossMonthly: 2000,
  contributedWeeks: 208,
  ageGroup: 'under55',
  inspectMonth: 6
});

const stateStore = CalculatorKit.createRevisionSafeStorage({
  appId: 'it-naspi-calc',
  legacyKey: STORAGE_KEYS.stateV1,
  v2Key: STORAGE_KEYS.stateV2,
  targetSchemaVersion: 2,
  defaultState: DEFAULT_STATE,
  validateV2: isValidStateV2,
  transformV1ToV2,
  projectV2ToV1
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const loaded = stateStore.load();
    return normalizeConfig(loaded.state || DEFAULT_STATE);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    const nextV2 = { ...state, schemaVersion: 2 };
    const res = stateStore.save(nextV2);
    if (res && !res.saved && res.conflict && res.externalState) {
      state = normalizeConfig(res.externalState);
    }
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

function renderLawNotice() {
  const code = currentLang();
  const t = messages[code];
  const warning = el('lawWarning');
  if (warning) {
    const status = checkReviewDue(new Date());
    warning.hidden = !status.due;
    if (status.due) {
      warning.textContent = t.lawWarningText
        .replace('{due}', LAW_META.reviewDue)
        .replace('{year}', String(LAW_META.taxYear));
    }
  }
  const sourceMeta = el('lawSourceMeta');
  if (sourceMeta) {
    sourceMeta.textContent = t.lawSourceMeta
      .replace('{authority}', LAW_META.authority)
      .replace('{from}', LAW_META.effectiveFrom)
      .replace('{to}', LAW_META.effectiveTo)
      .replace('{due}', LAW_META.reviewDue);
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEur(amount) {
  const code = currentLang();
  const locale = code === 'it' ? 'it-IT' : 'en-IE';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

function formatNumber(amount, decimals = 1) {
  const code = currentLang();
  const locale = code === 'it' ? 'it-IT' : 'en-US';
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(amount);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'it-naspi-calc', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  renderLawNotice();
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const code = currentLang();
    const t = messages[code];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = t.appTitle;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(result) {
  const svg = el('naspiSvg');
  if (!svg) return;
  const W = 640;
  const H = 236;
  const pad = { top: 24, right: 18, bottom: 28, left: 56 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const cap = result.constants.cap;
  const maxVal = Math.max(1650, cap * 1.08);
  const yOf = val => pad.top + (1 - Math.min(maxVal, Math.max(0, val)) / maxVal) * plotH;

  const nodes = [];

  // Horizontal gridlines (0, 400, 800, 1200, 1600 EUR)
  for (let v = 0; v <= 1600; v += 400) {
    const y = yOf(v);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: y, x2: W - pad.right, y2: y,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x: pad.left - 8, y: y + 4,
      'text-anchor': 'end', fill: '#5b665e', 'font-size': 11
    }, '€' + v));
  }

  // Statutory monthly cap dashed line
  const capY = yOf(cap);
  nodes.push(svgEl('line', {
    x1: pad.left, y1: capY, x2: W - pad.right, y2: capY,
    stroke: '#a63429', 'stroke-width': 1.2, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.7
  }));
  nodes.push(svgEl('text', {
    x: W - pad.right, y: capY - 5,
    'text-anchor': 'end', fill: '#a63429', 'font-size': 10.5, 'font-weight': 600
  }, 'MAX ' + formatEur(cap)));

  if (!result.eligible || !result.schedule.length) {
    nodes.push(svgEl('text', {
      x: pad.left + plotW / 2, y: pad.top + plotH / 2,
      'text-anchor': 'middle', fill: '#a63429', 'font-size': 13, 'font-weight': 600
    }, messages[currentLang()].statusIneligible));
    svg.replaceChildren(...nodes);
    return;
  }

  const slots = 24;
  const gap = 4;
  const barW = (plotW - gap * (slots - 1)) / slots;
  const selectedMonth = result.selectedEntry?.month ?? 1;

  for (let m = 1; m <= slots; m++) {
    const x = pad.left + (m - 1) * (barW + gap);
    const entry = result.schedule[m - 1];
    if (entry) {
      const topY = yOf(entry.fullRate);
      const baseY = yOf(0);
      const barH = Math.max(2, baseY - topY);
      const isSelected = entry.month === selectedMonth;
      const fill = entry.inDecalage ? '#9a5b13' : '#2f5746';
      nodes.push(svgEl('rect', {
        x: x.toFixed(1),
        y: topY.toFixed(1),
        width: barW.toFixed(1),
        height: barH.toFixed(1),
        rx: 3,
        fill,
        'fill-opacity': isSelected ? 1 : 0.78,
        stroke: isSelected ? '#252f28' : 'none',
        'stroke-width': isSelected ? 2 : 0
      }));
    } else {
      // Inactive month slot placeholder
      nodes.push(svgEl('rect', {
        x: x.toFixed(1),
        y: (yOf(0) - 3).toFixed(1),
        width: barW.toFixed(1),
        height: 3,
        rx: 1.5,
        fill: '#e2e0d5'
      }));
    }

    if (m === 1 || m === 6 || m === 8 || m === 12 || m === 18 || m === 24) {
      nodes.push(svgEl('text', {
        x: (x + barW / 2).toFixed(1),
        y: H - 8,
        'text-anchor': 'middle',
        fill: m === selectedMonth ? '#252f28' : '#5b665e',
        'font-size': 10.5,
        'font-weight': m === selectedMonth ? 700 : 500
      }, 'M' + m));
    }

    if (entry && result.decalageApplied && m === result.decalageStartMonth) {
      const markerX = x + barW / 2;
      const markerY = Math.max(pad.top + 10, yOf(entry.fullRate) - 6);
      nodes.push(svgEl('text', {
        x: markerX.toFixed(1),
        y: markerY.toFixed(1),
        'text-anchor': 'middle',
        fill: '#9a5b13',
        'font-size': 9.5,
        'font-weight': 700
      }, '−3%'));
    }
  }

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const result = computeNaspiSchedule(state);
  state = result.config;

  // Hero card
  const pill = el('statusPill');
  const statusMap = {
    ineligible: ['ineligible', t.statusIneligible],
    zero: ['zero', t.statusZero],
    capped: ['capped', t.statusCapped],
    excess25: ['ok', t.statusExcess25],
    base75: ['ok', t.statusBase75]
  };
  const [statusAttr, statusText] = statusMap[result.status] || ['ok', t.statusExcess25];
  pill.dataset.status = statusAttr;
  pill.textContent = statusText;

  el('initialBenefitValue').textContent = result.eligible ? formatEur(result.initialMonthly) : formatEur(0);
  el('perMonthUnit').hidden = !result.eligible;

  if (!result.eligible) {
    el('totalApprox').textContent = t.ineligibleNote;
    el('durationValue').textContent = t.durationIneligible;
  } else {
    el('totalApprox').textContent = t.totalApprox
      .replace('{total}', formatEur(result.totalGross))
      .replace('{months}', formatNumber(result.durationMonthsExact, 1));
    el('durationValue').textContent = t.durationValue
      .replace('{months}', formatNumber(result.durationMonthsExact, 1))
      .replace('{weeks}', formatNumber(result.durationWeeks, result.durationWeeks % 1 ? 1 : 0));
  }

  // Preset & toggle active states
  for (const btn of document.querySelectorAll('[data-wage]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.wage) === Math.round(state.avgGrossMonthly)));
  }
  for (const btn of document.querySelectorAll('[data-weeks]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.weeks) === state.contributedWeeks));
  }
  for (const btn of document.querySelectorAll('[data-age]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.age === state.ageGroup));
  }
  for (const btn of document.querySelectorAll('[data-year]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.year === state.year));
  }

  // Inputs sync
  const wageInput = el('wage');
  if (document.activeElement !== wageInput) wageInput.value = String(state.avgGrossMonthly);
  syncAmountRange(el('wageRange'), state.avgGrossMonthly, 0, Math.min(10000, Math.max(4500, state.avgGrossMonthly + 50)), 50);

  const weeksInput = el('weeks');
  if (document.activeElement !== weeksInput) weeksInput.value = String(state.contributedWeeks);
  el('weeksRange').value = String(state.contributedWeeks);
  const benefitWks = result.eligible ? formatNumber(result.durationWeeks, result.durationWeeks % 1 ? 1 : 0) : '0';
  const benefitMos = result.eligible ? formatNumber(result.durationMonthsExact, 1) : '0.0';
  el('weeksHint').textContent = t.weeksHint
    .replace('{wks}', benefitWks)
    .replace('{months}', benefitMos);

  // Month inspector & breakdown
  const maxSlot = Math.max(1, result.schedule.length || 1);
  const inspRange = el('inspectMonthRange');
  inspRange.max = String(maxSlot);
  inspRange.disabled = !result.eligible;
  inspRange.value = String(state.inspectMonth);

  if (result.eligible && result.selectedEntry) {
    const sel = result.selectedEntry;
    const pctText = sel.inDecalage
      ? t.inspectMonthReduced.replace('{pct}', formatNumber(sel.reductionPct, 1))
      : t.inspectMonthFull;
    const partialNote = sel.fraction < 0.9999
      ? t.inspectPartial.replace('{frac}', formatNumber(sel.fraction, 2))
      : '';
    el('inspectMonthVal').textContent = t.inspectMonthMeta
      .replace('{m}', String(sel.month))
      .replace('{pct}', pctText + partialNote);

    el('bdSelectedLabel').textContent = t.bdSelected.replace('{m}', String(sel.month));
    el('bdSelected').textContent = formatEur(sel.payout);
    el('bdDecalageStart').textContent = result.decalageApplied
      ? t.bdDecalageMonth.replace('{m}', String(result.decalageStartMonth))
      : t.bdDecalageNone;
    el('bdFinal').textContent = formatEur(result.finalFullRate);
    el('bdTotal').textContent = formatEur(result.totalGross);
  } else {
    el('inspectMonthVal').textContent = '—';
    el('bdSelectedLabel').textContent = t.bdSelected.replace('{m}', '1');
    el('bdSelected').textContent = formatEur(0);
    el('bdDecalageStart').textContent = t.bdDecalageNone;
    el('bdFinal').textContent = formatEur(0);
    el('bdTotal').textContent = formatEur(0);
  }

  renderChart(result);
}

// Event wiring
for (const btn of document.querySelectorAll('[data-wage]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, avgGrossMonthly: Number(btn.dataset.wage) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-weeks]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, contributedWeeks: Number(btn.dataset.weeks) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-age]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, ageGroup: btn.dataset.age });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-year]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, year: btn.dataset.year });
    saveState();
    render();
  };
}

function updateWage(next) {
  state = normalizeConfig({ ...state, avgGrossMonthly: next });
  saveState();
  render();
}

el('wageDown').onclick = () => updateWage(state.avgGrossMonthly - 100);
el('wageUp').onclick = () => updateWage(state.avgGrossMonthly + 100);
el('wage').oninput = () => {
  const v = Number(el('wage').value);
  if (Number.isFinite(v) && v >= 0) updateWage(v);
};
el('wage').onblur = () => { el('wage').value = String(state.avgGrossMonthly); };
el('wageRange').oninput = () => updateWage(Number(el('wageRange').value));

function updateWeeks(next) {
  state = normalizeConfig({ ...state, contributedWeeks: next });
  saveState();
  render();
}

el('weeksDown').onclick = () => updateWeeks(state.contributedWeeks - 4);
el('weeksUp').onclick = () => updateWeeks(state.contributedWeeks + 4);
el('weeks').oninput = () => {
  const v = Number(el('weeks').value);
  if (Number.isFinite(v) && v >= 0) updateWeeks(v);
};
el('weeks').onblur = () => { el('weeks').value = String(state.contributedWeeks); };
el('weeksRange').oninput = () => updateWeeks(Number(el('weeksRange').value));

el('inspectMonthRange').oninput = () => {
  state = normalizeConfig({ ...state, inspectMonth: Number(el('inspectMonthRange').value) });
  saveState();
  render();
};

// Direct click/tap scrubbing on the SVG bar chart
function scrubSvg(clientX) {
  const svg = el('naspiSvg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  if (!rect.width) return;
  const svgX = ((clientX - rect.left) / rect.width) * 640;
  const t = Math.max(0, Math.min(1, (svgX - 56) / (640 - 56 - 18)));
  const month = Math.min(24, Math.max(1, Math.floor(t * 24) + 1));
  state = normalizeConfig({ ...state, inspectMonth: month });
  saveState();
  render();
}

el('naspiSvg').addEventListener('pointerdown', e => {
  scrubSvg(e.clientX);
});

el('copySummary').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = computeNaspiSchedule(state);
  const sel = res.selectedEntry;
  const text = t.summaryTemplate
    .replace('{year}', res.constants.year)
    .replace('{wage}', formatEur(state.avgGrossMonthly))
    .replace('{weeks}', String(state.contributedWeeks))
    .replace('{age}', state.ageGroup === '55plus' ? t.age55Plus : t.ageUnder55)
    .replace('{initial}', res.eligible ? formatEur(res.initialMonthly) : formatEur(0))
    .replace('{months}', res.eligible ? formatNumber(res.durationMonthsExact, 1) : '0')
    .replace('{benefitWeeks}', res.eligible ? formatNumber(res.durationWeeks, res.durationWeeks % 1 ? 1 : 0) : '0')
    .replace('{selMonth}', sel ? String(sel.month) : '1')
    .replace('{selAmount}', sel ? formatEur(sel.payout) : formatEur(0))
    .replace('{total}', formatEur(res.totalGross));
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copied : t.copyFallback);
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

// Anchor the original step at the accepted amount. Keep the window while
// dragging so the opposite arrow can return to the starting amount.
function syncAmountRange(range, value, low, high, step) {
  const ticks = n => Math.floor(n / step + 1e-8);
  const offset = (value - Number(range.min)) / step;
  if (Number(range.step) !== step || value < Number(range.min) ||
      value > Number(range.max) || Math.abs(offset - Math.round(offset)) > 1e-8) {
    range.step = String(step);
    range.min = String(+(value - Math.max(0, ticks(value - low)) * step).toFixed(8));
    range.max = String(+(value + Math.max(0, ticks(high - value)) * step).toFixed(8));
  }
  range.value = String(value);
}
