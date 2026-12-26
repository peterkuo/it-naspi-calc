'use strict';

// Italian INPS NASpI unemployment benefit calculation engine (2025 & 2026 circulars).
// All monetary values are in EUR (gross, before IRPEF withholding).
const NASPI_CONSTANTS = Object.freeze({
  '2026': Object.freeze({
    year: '2026',
    threshold: 1456.72,
    cap: 1584.70,
    circular: 'Circolare INPS n. 4 del 28/01/2026'
  }),
  '2025': Object.freeze({
    year: '2025',
    threshold: 1436.61,
    cap: 1562.82,
    circular: 'Circolare INPS n. 25 del 29/01/2025'
  })
});

const MIN_CONTRIBUTED_WEEKS = 13;
const MAX_CONTRIBUTED_WEEKS = 208; // 4 years
const MAX_BENEFIT_WEEKS = 104;     // 24 months
const WEEKS_PER_MONTH = 52 / 12;   // 4.3333... weeks/month -> 104 wks = 24.0 mo
const DECALAGE_RATE = 0.03;        // -3% per month

function roundCents(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const year = input.year === '2025' ? '2025' : '2026';
  const avgGrossMonthly = roundCents(clampNumber(input.avgGrossMonthly, 0, 10000, 2000));
  const contributedWeeks = Math.round(clampNumber(input.contributedWeeks, 0, MAX_CONTRIBUTED_WEEKS, 208));
  const ageGroup = input.ageGroup === '55plus' ? '55plus' : 'under55';
  const maxMonths = contributedWeeks >= MIN_CONTRIBUTED_WEEKS
    ? Math.max(1, Math.ceil(Math.min(MAX_BENEFIT_WEEKS, contributedWeeks / 2) / WEEKS_PER_MONTH - 1e-9))
    : 1;
  const inspectMonth = Math.round(clampNumber(input.inspectMonth, 1, maxMonths, Math.min(6, maxMonths)));
  return { year, avgGrossMonthly, contributedWeeks, ageGroup, inspectMonth };
}

function computeInitialMonthly(avgGrossMonthly, year = '2026') {
  const cfgYear = NASPI_CONSTANTS[year] || NASPI_CONSTANTS['2026'];
  const wage = Math.max(0, Number(avgGrossMonthly) || 0);
  if (wage <= 0) {
    return {
      rawMonthly: 0,
      initialMonthly: 0,
      tier: 'zero',
      capped: false,
      constants: cfgYear
    };
  }
  let rawMonthly;
  let tier;
  if (wage <= cfgYear.threshold) {
    rawMonthly = wage * 0.75;
    tier = 'base75';
  } else {
    rawMonthly = cfgYear.threshold * 0.75 + (wage - cfgYear.threshold) * 0.25;
    tier = 'excess25';
  }
  const capped = rawMonthly > cfgYear.cap;
  const initialMonthly = roundCents(Math.min(rawMonthly, cfgYear.cap));
  if (capped) tier = 'capped';
  return {
    rawMonthly: roundCents(rawMonthly),
    initialMonthly,
    tier,
    capped,
    constants: cfgYear
  };
}

function computeNaspiSchedule(input = {}) {
  const config = normalizeConfig(input);
  const { year, avgGrossMonthly, contributedWeeks, ageGroup } = config;
  const base = computeInitialMonthly(avgGrossMonthly, year);
  const eligible = contributedWeeks >= MIN_CONTRIBUTED_WEEKS;
  const decalageStartMonth = ageGroup === '55plus' ? 8 : 6;

  if (!eligible) {
    return {
      config,
      eligible: false,
      status: 'ineligible',
      constants: base.constants,
      tier: base.tier,
      capped: base.capped,
      rawMonthly: base.rawMonthly,
      initialMonthly: base.initialMonthly,
      durationWeeks: 0,
      durationMonthsExact: 0,
      decalageStartMonth,
      decalageApplied: false,
      schedule: [],
      selectedEntry: null,
      finalFullRate: 0,
      totalGross: 0
    };
  }

  const durationWeeks = Math.min(MAX_BENEFIT_WEEKS, contributedWeeks / 2);
  const durationMonthsExact = durationWeeks / WEEKS_PER_MONTH;
  const totalSlots = Math.min(24, Math.max(1, Math.ceil(durationMonthsExact - 1e-9)));

  const schedule = [];
  for (let m = 1; m <= totalSlots; m++) {
    const inDecalage = m >= decalageStartMonth;
    const steps = inDecalage ? (m - decalageStartMonth + 1) : 0;
    const factor = steps > 0 ? Math.pow(1 - DECALAGE_RATE, steps) : 1;
    const fullRate = roundCents(base.initialMonthly * factor);
    const rem = durationMonthsExact - (m - 1);
    const fraction = rem >= 0.9999 ? 1 : Math.max(0, rem);
    const payout = roundCents(fullRate * fraction);
    const reductionPct = roundCents((1 - factor) * 100);
    schedule.push({
      month: m,
      fullRate,
      payout,
      factor,
      fraction: roundCents(fraction),
      reductionPct,
      inDecalage
    });
  }

  const totalGross = roundCents(schedule.reduce((sum, item) => sum + item.payout, 0));
  const decalageApplied = schedule.some(item => item.inDecalage);
  const finalEntry = schedule[schedule.length - 1];
  const inspectIdx = Math.min(schedule.length - 1, Math.max(0, config.inspectMonth - 1));
  const selectedEntry = schedule[inspectIdx];

  let status = base.tier; // 'capped' | 'excess25' | 'base75' | 'zero'
  if (avgGrossMonthly <= 0) status = 'zero';

  return {
    config: { ...config, inspectMonth: selectedEntry.month },
    eligible: true,
    status,
    constants: base.constants,
    tier: base.tier,
    capped: base.capped,
    rawMonthly: base.rawMonthly,
    initialMonthly: base.initialMonthly,
    durationWeeks,
    durationMonthsExact: roundCents(durationMonthsExact),
    decalageStartMonth,
    decalageApplied,
    schedule,
    selectedEntry,
    finalFullRate: finalEntry.fullRate,
    totalGross
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    NASPI_CONSTANTS,
    MIN_CONTRIBUTED_WEEKS,
    MAX_CONTRIBUTED_WEEKS,
    MAX_BENEFIT_WEEKS,
    DECALAGE_RATE,
    roundCents,
    normalizeConfig,
    computeInitialMonthly,
    computeNaspiSchedule
  };
}
