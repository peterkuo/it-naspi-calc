'use strict';

// Single-engine adapter for Italian INPS NASpI unemployment benefit (2025 & 2026 circulars).
// Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
// All monetary calculations execute in exact BigInt EUR cents with statutory HALF_UP rounding.
(function (root) {
  const isNode = typeof module !== 'undefined' && module.exports;
  const CK = isNode ? require('./calc-kit.js') : root.CalculatorKit;
  const DESC = isNode ? require('./calc-descriptor.js') : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('it-naspi-calc: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    region: DESC.LAW_META.region,
    jurisdiction: DESC.LAW_META.jurisdiction,
    taxYear: DESC.LAW_META.taxYear,
    effectiveFrom: DESC.LAW_META.effectiveFrom,
    effectiveTo: DESC.LAW_META.effectiveTo,
    reviewDue: DESC.LAW_META.reviewDue,
    authority: DESC.LAW_META.authority,
    officialUrl: DESC.LAW_META.officialUrl,
    timeZone: DESC.LAW_META.timeZone
  });

  const STORAGE_KEYS = Object.freeze({
    language: 'it-naspi-calc.language',
    stateV1: 'it-naspi-calc.state.v1',
    stateV2: 'it-naspi-calc.state.v2'
  });

  const EVAL_DATE_BY_YEAR = Object.freeze({
    '2025': '2025-06-01',
    '2026': '2026-06-01'
  });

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
    const n = Number(value);
    if (!Number.isFinite(n)) return 0;
    return Number(CK.roundMajorNumberToMinorBigInt(n, 2, 'HALF_UP')) / 100;
  }

  function clampNumber(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function toMinorNum(val) {
    if (typeof val === 'bigint') return Number(val);
    return Number(val || 0);
  }

  function toEurFromCents(val) {
    return toMinorNum(val) / 100;
  }

  function toTenths(val) {
    return toMinorNum(val) / 10;
  }

  function formatWageForEngine(eurValue) {
    const cents = CK.roundMajorNumberToMinorBigInt(eurValue, 2, 'HALF_UP');
    return CK.formatMinorToDecimalString(cents, 2, '.');
  }

  function normalizeConfig(input = {}) {
    const year = input.year === '2025' ? '2025' : '2026';
    const avgGrossMonthly = roundCents(clampNumber(input.avgGrossMonthly, 0, 10000, 2000));
    const contributedWeeks = Math.round(clampNumber(input.contributedWeeks, 0, MAX_CONTRIBUTED_WEEKS, 208));
    const ageGroup = input.ageGroup === '55plus' ? '55plus' : 'under55';
    const maxMonths = contributedWeeks >= MIN_CONTRIBUTED_WEEKS
      ? Math.max(1, Math.ceil((Math.min(MAX_BENEFIT_WEEKS, contributedWeeks / 2) * 12) / 52 - 1e-9))
      : 1;
    const inspectMonth = Math.round(clampNumber(input.inspectMonth, 1, maxMonths, Math.min(6, maxMonths)));
    return { year, avgGrossMonthly, contributedWeeks, ageGroup, inspectMonth };
  }

  function evaluate(rawInput = {}, options = {}) {
    const year = rawInput.year === '2025' ? '2025' : '2026';
    const evalDate = options.evaluationDate !== undefined
      ? options.evaluationDate
      : (EVAL_DATE_BY_YEAR[year] || EVAL_DATE_BY_YEAR['2026']);
    const wageRaw = typeof rawInput.avgGrossMonthly === 'number'
      ? formatWageForEngine(rawInput.avgGrossMonthly)
      : String(rawInput.avgGrossMonthly ?? '');
    const res = engine.evaluate(
      {
        avgGrossMonthly: wageRaw,
        contributedWeeks: String(rawInput.contributedWeeks ?? ''),
        ageGroup: rawInput.ageGroup ?? 'under55',
        inspectMonth: String(rawInput.inspectMonth ?? '1')
      },
      { evaluationDate: evalDate }
    );
    return res;
  }

  function computeInitialMonthly(avgGrossMonthly, year = '2026') {
    const safeYear = year === '2025' ? '2025' : '2026';
    const cfgYear = NASPI_CONSTANTS[safeYear];
    const wage = roundCents(Math.max(0, Number(avgGrossMonthly) || 0));
    const evalRes = evaluate({
      year: safeYear,
      avgGrossMonthly: Math.min(10000, wage),
      contributedWeeks: 208,
      ageGroup: 'under55',
      inspectMonth: 1
    });
    const out = evalRes.snapshot.outputs;
    return {
      rawMonthly: toEurFromCents(out.rawMonthlyCents),
      initialMonthly: toEurFromCents(out.initialMonthlyCents),
      tier: String(out.tierCode),
      capped: Boolean(out.capped),
      constants: cfgYear
    };
  }

  function computeNaspiSchedule(input = {}) {
    const config = normalizeConfig(input);
    const { year, avgGrossMonthly, contributedWeeks, ageGroup } = config;
    const cfgYear = NASPI_CONSTANTS[year];
    const evalRes = evaluate(config);
    const out = evalRes.snapshot.outputs;

    const eligible = Boolean(out.eligible);
    const decalageStartMonth = Number(out.decalageStartMonth);
    const totalSlots = Number(out.totalSlots);
    const constants = cfgYear;

    if (!eligible) {
      return {
        config,
        eligible: false,
        status: 'ineligible',
        constants,
        tier: String(out.tierCode),
        capped: Boolean(out.capped),
        rawMonthly: toEurFromCents(out.rawMonthlyCents),
        initialMonthly: toEurFromCents(out.initialMonthlyCents),
        durationWeeks: 0,
        durationMonthsExact: 0,
        decalageStartMonth,
        decalageApplied: false,
        schedule: [],
        selectedEntry: null,
        finalFullRate: 0,
        totalGross: 0,
        ruleSetId: evalRes.ruleSetId
      };
    }

    const paramsSet = DESC.params[year === '2025' ? 'it2025' : 'it2026'];
    const schedule = [];
    for (let m = 1; m <= totalSlots; m++) {
      const inDecalage = m >= decalageStartMonth;
      const steps = inDecalage ? (m - decalageStartMonth + 1) : 0;
      const factorRow = paramsSet.decalageFactors[String(steps)];
      const factor = factorRow ? (Number(factorRow.num) / Number(factorRow.den)) : 1;
      schedule.push({
        month: m,
        fullRate: toEurFromCents(out['m' + m + 'FullRateCents']),
        payout: toEurFromCents(out['m' + m + 'PayoutCents']),
        factor,
        fraction: toEurFromCents(out['m' + m + 'FracCent']),
        reductionPct: toEurFromCents(out['m' + m + 'RedPctCent']),
        inDecalage
      });
    }

    const effectiveMonth = Number(out.effectiveInspectMonth);
    const selectedEntry = schedule[effectiveMonth - 1] || schedule[0];

    return {
      config: { ...config, inspectMonth: selectedEntry.month },
      eligible: true,
      status: String(out.statusCode),
      constants,
      tier: String(out.tierCode),
      capped: Boolean(out.capped),
      rawMonthly: toEurFromCents(out.rawMonthlyCents),
      initialMonthly: toEurFromCents(out.initialMonthlyCents),
      durationWeeks: toTenths(out.durationWeeksTenths),
      durationMonthsExact: toEurFromCents(out.durationMonthsExactCent),
      decalageStartMonth,
      decalageApplied: Boolean(out.decalageApplied),
      schedule,
      selectedEntry,
      finalFullRate: toEurFromCents(out.finalFullRateCents),
      totalGross: toEurFromCents(out.totalGrossCents),
      ruleSetId: evalRes.ruleSetId
    };
  }

  function checkReviewDue(now = new Date()) {
    return CK.checkLawReviewDue(LAW_META, now);
  }

  function isValidStateV2(candidate) {
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return false;
    if (candidate.schemaVersion !== 2) return false;
    if (candidate.year !== '2025' && candidate.year !== '2026') return false;
    if (candidate.ageGroup !== 'under55' && candidate.ageGroup !== '55plus') return false;
    const wage = Number(candidate.avgGrossMonthly);
    const weeks = Number(candidate.contributedWeeks);
    const month = Number(candidate.inspectMonth);
    if (!Number.isFinite(wage) || wage < 0 || wage > 10000) return false;
    if (!Number.isInteger(weeks) || weeks < 0 || weeks > MAX_CONTRIBUTED_WEEKS) return false;
    if (!Number.isInteger(month) || month < 1 || month > 24) return false;
    return true;
  }

  function transformV1ToV2(v1) {
    if (!v1 || typeof v1 !== 'object' || Array.isArray(v1)) {
      throw new TypeError('Invalid v1 state');
    }
    const norm = normalizeConfig(v1);
    return {
      schemaVersion: 2,
      year: norm.year,
      avgGrossMonthly: norm.avgGrossMonthly,
      contributedWeeks: norm.contributedWeeks,
      ageGroup: norm.ageGroup,
      inspectMonth: norm.inspectMonth
    };
  }

  function projectV2ToV1(v2) {
    if (!isValidStateV2(v2)) return { lossless: false, v1State: null };
    return {
      lossless: true,
      v1State: {
        schemaVersion: 1,
        year: v2.year,
        avgGrossMonthly: v2.avgGrossMonthly,
        contributedWeeks: v2.contributedWeeks,
        ageGroup: v2.ageGroup,
        inspectMonth: v2.inspectMonth
      }
    };
  }

  const exportsObj = {
    LAW_META,
    STORAGE_KEYS,
    NASPI_CONSTANTS,
    MIN_CONTRIBUTED_WEEKS,
    MAX_CONTRIBUTED_WEEKS,
    MAX_BENEFIT_WEEKS,
    WEEKS_PER_MONTH,
    DECALAGE_RATE,
    roundCents,
    normalizeConfig,
    evaluate,
    computeInitialMonthly,
    computeNaspiSchedule,
    checkReviewDue,
    isValidStateV2,
    transformV1ToV2,
    projectV2ToV1
  };

  if (isNode) {
    module.exports = exportsObj;
  } else {
    Object.assign(root, exportsObj);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
