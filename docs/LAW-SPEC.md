# LAW-SPEC: Italy 2026 NASpI Unemployment Benefit (€1,456.72 Threshold, €1,584.70 Cap & 3% Décalage) (`it-naspi-calc`)

## 1. Metadata & Effective Window
- **App Slug**: `it-naspi-calc`
- **Jurisdiction**: Italy (IT — INPS)
- **Statute / Scheme**: D.Lgs. 22/2015 & INPS Circular 2026 — 75% of Reference Wage Up to €1,456.72/mo + 25% of Excess, Capped at 2026 Max €1,584.70/mo; Monthly -3% Décalage Starting From 6th Month (or 8th Month if Age >= 55; Earlier Law 4th Month); Max Duration = Half of Contributed Weeks in Last 4 Years (Up to 24 Months)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-02-01`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Istituto Nazionale della Previdenza Sociale (INPS.it) | NASpI — Indennità mensile di disoccupazione (75 % fino a soglia + 25 % eccedenza, massimale mensile 2026 €1.584,70, soglia €1.456,72, décalage -3 %/mese) | https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.naspi-indennita-mensile-di-disoccupazione-50593.naspi-indennita-mensile-di-disoccupazione.html |
| S2 | Normattiva | Decreto Legislativo 4 marzo 2015, n. 22 (Art. 4 Calcolo e misura NASpI & Art. 5 Durata max 24 mesi) | https://www.normattiva.it/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `monthlyRefWageEur` | number | `> 0` | `2000` | Average INPS reference monthly wage (`4yr_taxable_wages / contributed_weeks × 4.33`). |
| `contributedWeeksLast4Y` | integer | `0..208` | `104` | Contributed weeks in last 4 years (duration = `contributedWeeksLast4Y / 2` weeks, capped at `24 months`). |

### 3.2 Core Statutory Constants (2026 INPS, S1, S2)
1. **2026 Reference Threshold**: **`€1,456.72 / month`**.
2. **2026 Maximum Monthly Cap (*Massimale*)**: **`€1,584.70 / month`**.
3. **Initial Monthly Benefit Formula**:
   - If `monthlyRefWageEur <= 1,456.72`: `0.75 × monthlyRefWageEur`.
   - Else: `min(1,584.70, 0.75 × 1,456.72 + 0.25 × (monthlyRefWageEur - 1,456.72))` = `min(1,584.70, 1,092.54 + 0.25 × (W - 1,456.72))`.
4. **Décalage**: **`-3%`** per month compounded (`× 0.97` each month from the décalage start month).

### 3.3 Exact Calculation Algorithm
```text
if monthlyRefWageEur <= 1456.72:
  month1GrossEur = round2(monthlyRefWageEur * 0.75)
else:
  raw = 1456.72 * 0.75 + (monthlyRefWageEur - 1456.72) * 0.25
  month1GrossEur = round2(min(1584.70, raw))
durationMonths = min(24, round2((contributedWeeksLast4Y / 2) / 4.3333))
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Wage €1,200 <= €1,456.72 -> 75% = €900.00/mo initial gross)**: `monthlyRefWageEur=1200, month1GrossEur=900` (S1).
2. **Case 2 (Wage at exact 2026 threshold €1,456.72 -> 75% = €1,092.54/mo)**: `monthlyRefWageEur=1456.72, month1GrossEur=1092.54` (S1).
3. **Case 3 (Wage €2,000 -> €1,092.54 + 25% × €543.28 = €1,092.54 + €135.82 = €1,228.36/mo)**: `monthlyRefWageEur=2000, month1GrossEur=1228.36` (S1, S2).
4. **Case 4 (High wage €4,000 -> raw €1,728.36 capped at 2026 massimale €1,584.70/mo)**: `monthlyRefWageEur=4000, month1GrossEur=1584.7` (S1).
5. **Case 5 (1st month of -3% décalage on €1,000 initial benefit -> €970.00; 208 contributed weeks -> max 24 months)**: `month1GrossEur=1000, afterOneDecalageEur=970, contributedWeeksLast4Y=208, maxDurationMonths=24` (S1, S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Independent R0 audit confirmed `calc.js` (`NASPI_CONSTANTS['2026']`: €1,456.72 threshold, €1,584.70 cap) and `app.js` match all 5 spot checks exactly (€900.00, €1,092.54, €1,228.36, €1,584.70, and -3% décalage €970.00 with 24m max). | S1, S2 |
