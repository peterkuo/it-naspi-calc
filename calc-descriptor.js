'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "it-naspi-calc",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "C",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "IT",
    "jurisdiction": "IT-INPS",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-02-01",
    "authority": "INPS — Istituto Nazionale della Previdenza Sociale",
    "officialUrl": "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.naspi-indennita-mensile-di-disoccupazione-50593.naspi-indennita-mensile-di-disoccupazione.html",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Rome",
    "sources": [
      "Circolare INPS n. 4 del 28/01/2026 (soglia 2026 €1.456,72, massimale mensile €1.584,70)",
      "Circolare INPS n. 25 del 29/01/2025 (soglia 2025 €1.436,61, massimale mensile €1.562,82)",
      "Decreto Legislativo 4 marzo 2015, n. 22 (Art. 4 Calcolo e misura NASpI & Art. 5 Durata max 24 mesi)"
    ],
    "exclusions": [
      "Gross monthly benefit before IRPEF income tax withholding and regional/municipal surcharges",
      "From 2025, claims following prior voluntary resignation within 12 months may require 13 extra contributed weeks"
    ],
    "assumptions": [
      "4-year average reference monthly taxable wage in EUR; half-up rounding to EUR cents",
      "Compounded -3%/month décalage from month 6 (under 55) or month 8 (55+), 52/12 weeks per month"
    ]
  },
  "ruleSets": [
    {
      "id": "it-naspi-2025",
      "from": "2025-01-01",
      "toExclusive": "2026-01-01",
      "paramsRef": "it2025"
    },
    {
      "id": "it-naspi-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "it2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "avgGrossMonthly",
      "type": "money",
      "min": "0",
      "max": "1000000",
      "default": "2000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "contributedWeeks",
      "type": "integer",
      "min": "0",
      "max": "208",
      "default": "208",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "ageGroup",
      "type": "enum",
      "options": [
        "under55",
        "55plus"
      ],
      "default": "under55",
      "privacy": "public",
      "required": true
    },
    {
      "id": "inspectMonth",
      "type": "integer",
      "min": "1",
      "max": "24",
      "default": "6",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "wage-1200-base75",
      "kind": "synthetic",
      "values": {
        "avgGrossMonthly": "1200",
        "contributedWeeks": "104",
        "ageGroup": "under55",
        "inspectMonth": "6"
      }
    },
    {
      "id": "wage-2000-default",
      "kind": "synthetic",
      "values": {
        "avgGrossMonthly": "2000",
        "contributedWeeks": "208",
        "ageGroup": "under55",
        "inspectMonth": "6"
      }
    },
    {
      "id": "wage-3200-excess25",
      "kind": "synthetic",
      "values": {
        "avgGrossMonthly": "3200",
        "contributedWeeks": "208",
        "ageGroup": "under55",
        "inspectMonth": "6"
      }
    }
  ],
  "params": {
    "it2025": {
      "yearCode": "2025",
      "thresholdCents": "143661",
      "capCents": "156282",
      "minContributedWeeks": "13",
      "maxContributedWeeks": "208",
      "maxBenefitWeeks": "104",
      "maxWageCents": "1000000",
      "benefitTiers": [
        {
          "upTo": "143661",
          "rateNum": "75"
        },
        {
          "upTo": null,
          "rateNum": "25"
        }
      ],
      "decalageFactors": {
        "0": {
          "num": "1",
          "den": "1",
          "redPctCent": "0"
        },
        "1": {
          "num": "97",
          "den": "100",
          "redPctCent": "300"
        },
        "2": {
          "num": "9409",
          "den": "10000",
          "redPctCent": "591"
        },
        "3": {
          "num": "912673",
          "den": "1000000",
          "redPctCent": "873"
        },
        "4": {
          "num": "88529281",
          "den": "100000000",
          "redPctCent": "1147"
        },
        "5": {
          "num": "8587340257",
          "den": "10000000000",
          "redPctCent": "1413"
        },
        "6": {
          "num": "832972004929",
          "den": "1000000000000",
          "redPctCent": "1670"
        },
        "7": {
          "num": "80798284478113",
          "den": "100000000000000",
          "redPctCent": "1920"
        },
        "8": {
          "num": "7837433594376961",
          "den": "10000000000000000",
          "redPctCent": "2163"
        },
        "9": {
          "num": "760231058654565217",
          "den": "1000000000000000000",
          "redPctCent": "2398"
        },
        "10": {
          "num": "73742412689492826049",
          "den": "100000000000000000000",
          "redPctCent": "2626"
        },
        "11": {
          "num": "7153014030880804126753",
          "den": "10000000000000000000000",
          "redPctCent": "2847"
        },
        "12": {
          "num": "693842360995438000295041",
          "den": "1000000000000000000000000",
          "redPctCent": "3062"
        },
        "13": {
          "num": "67302709016557486028618977",
          "den": "100000000000000000000000000",
          "redPctCent": "3270"
        },
        "14": {
          "num": "6528362774606076144776040769",
          "den": "10000000000000000000000000000",
          "redPctCent": "3472"
        },
        "15": {
          "num": "633251189136789386043275954593",
          "den": "1000000000000000000000000000000",
          "redPctCent": "3667"
        },
        "16": {
          "num": "61425365346268570446197767595521",
          "den": "100000000000000000000000000000000",
          "redPctCent": "3857"
        },
        "17": {
          "num": "5958260438588051333281183456765537",
          "den": "10000000000000000000000000000000000",
          "redPctCent": "4042"
        },
        "18": {
          "num": "577951262543040979328274795306257089",
          "den": "1000000000000000000000000000000000000",
          "redPctCent": "4220"
        },
        "19": {
          "num": "56061272466674974994842655144706937633",
          "den": "100000000000000000000000000000000000000",
          "redPctCent": "4394"
        }
      }
    },
    "it2026": {
      "yearCode": "2026",
      "thresholdCents": "145672",
      "capCents": "158470",
      "minContributedWeeks": "13",
      "maxContributedWeeks": "208",
      "maxBenefitWeeks": "104",
      "maxWageCents": "1000000",
      "benefitTiers": [
        {
          "upTo": "145672",
          "rateNum": "75"
        },
        {
          "upTo": null,
          "rateNum": "25"
        }
      ],
      "decalageFactors": {
        "0": {
          "num": "1",
          "den": "1",
          "redPctCent": "0"
        },
        "1": {
          "num": "97",
          "den": "100",
          "redPctCent": "300"
        },
        "2": {
          "num": "9409",
          "den": "10000",
          "redPctCent": "591"
        },
        "3": {
          "num": "912673",
          "den": "1000000",
          "redPctCent": "873"
        },
        "4": {
          "num": "88529281",
          "den": "100000000",
          "redPctCent": "1147"
        },
        "5": {
          "num": "8587340257",
          "den": "10000000000",
          "redPctCent": "1413"
        },
        "6": {
          "num": "832972004929",
          "den": "1000000000000",
          "redPctCent": "1670"
        },
        "7": {
          "num": "80798284478113",
          "den": "100000000000000",
          "redPctCent": "1920"
        },
        "8": {
          "num": "7837433594376961",
          "den": "10000000000000000",
          "redPctCent": "2163"
        },
        "9": {
          "num": "760231058654565217",
          "den": "1000000000000000000",
          "redPctCent": "2398"
        },
        "10": {
          "num": "73742412689492826049",
          "den": "100000000000000000000",
          "redPctCent": "2626"
        },
        "11": {
          "num": "7153014030880804126753",
          "den": "10000000000000000000000",
          "redPctCent": "2847"
        },
        "12": {
          "num": "693842360995438000295041",
          "den": "1000000000000000000000000",
          "redPctCent": "3062"
        },
        "13": {
          "num": "67302709016557486028618977",
          "den": "100000000000000000000000000",
          "redPctCent": "3270"
        },
        "14": {
          "num": "6528362774606076144776040769",
          "den": "10000000000000000000000000000",
          "redPctCent": "3472"
        },
        "15": {
          "num": "633251189136789386043275954593",
          "den": "1000000000000000000000000000000",
          "redPctCent": "3667"
        },
        "16": {
          "num": "61425365346268570446197767595521",
          "den": "100000000000000000000000000000000",
          "redPctCent": "3857"
        },
        "17": {
          "num": "5958260438588051333281183456765537",
          "den": "10000000000000000000000000000000000",
          "redPctCent": "4042"
        },
        "18": {
          "num": "577951262543040979328274795306257089",
          "den": "1000000000000000000000000000000000000",
          "redPctCent": "4220"
        },
        "19": {
          "num": "56061272466674974994842655144706937633",
          "den": "100000000000000000000000000000000000000",
          "redPctCent": "4394"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedWage",
      "op": "round.clamp",
      "args": [
        "$in.avgGrossMonthly"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxWageCents",
      "errorField": "avgGrossMonthly"
    },
    {
      "id": "checkedWeeks",
      "op": "round.clamp",
      "args": [
        "$in.contributedWeeks"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxContributedWeeks",
      "errorField": "contributedWeeks"
    },
    {
      "id": "checkedInspect",
      "op": "round.clamp",
      "args": [
        "$in.inspectMonth"
      ],
      "hardMin": {
        "int": "1"
      },
      "hardMax": {
        "int": "24"
      },
      "errorField": "inspectMonth"
    },
    {
      "id": "isWagePositive",
      "op": "logic.gt",
      "args": [
        "$n.checkedWage",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rawTierBenefit",
      "op": "tier.progressive",
      "args": [
        "$n.checkedWage",
        "$p.benefitTiers"
      ],
      "rateDenominator": 100,
      "roundAt": "total",
      "rounding": "HALF_UP",
      "errorField": "avgGrossMonthly"
    },
    {
      "id": "rawMonthlyCents",
      "op": "logic.if",
      "args": [
        "$n.isWagePositive",
        "$n.rawTierBenefit",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isCappedRaw",
      "op": "logic.gt",
      "args": [
        "$n.rawMonthlyCents",
        "$p.capCents"
      ]
    },
    {
      "id": "capped",
      "op": "logic.and",
      "args": [
        "$n.isWagePositive",
        "$n.isCappedRaw"
      ]
    },
    {
      "id": "isAboveThreshold",
      "op": "logic.gt",
      "args": [
        "$n.checkedWage",
        "$p.thresholdCents"
      ]
    },
    {
      "id": "clampedBenefit",
      "op": "math.min",
      "args": [
        "$n.rawMonthlyCents",
        "$p.capCents"
      ]
    },
    {
      "id": "initialMonthlyCents",
      "op": "logic.if",
      "args": [
        "$n.isWagePositive",
        "$n.clampedBenefit",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "tierBaseOrExcess",
      "op": "logic.if",
      "args": [
        "$n.isAboveThreshold",
        {
          "literal": "excess25"
        },
        {
          "literal": "base75"
        }
      ]
    },
    {
      "id": "tierNonZero",
      "op": "logic.if",
      "args": [
        "$n.capped",
        {
          "literal": "capped"
        },
        "$n.tierBaseOrExcess"
      ]
    },
    {
      "id": "tierCode",
      "op": "logic.if",
      "args": [
        "$n.isWagePositive",
        "$n.tierNonZero",
        {
          "literal": "zero"
        }
      ]
    },
    {
      "id": "eligible",
      "op": "logic.gte",
      "args": [
        "$n.checkedWeeks",
        "$p.minContributedWeeks"
      ]
    },
    {
      "id": "statusCode",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.tierCode",
        {
          "literal": "ineligible"
        }
      ]
    },
    {
      "id": "is55Plus",
      "op": "logic.eq",
      "args": [
        "$in.ageGroup",
        {
          "literal": "55plus"
        }
      ]
    },
    {
      "id": "decalageStartMonth",
      "op": "logic.if",
      "args": [
        "$n.is55Plus",
        {
          "int": "8"
        },
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "halfWeeksTenths",
      "op": "math.mul",
      "args": [
        "$n.checkedWeeks",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "cappedDurWksTenths",
      "op": "math.min",
      "args": [
        "$n.halfWeeksTenths",
        {
          "int": "1040"
        }
      ]
    },
    {
      "id": "durationWeeksTenths",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.cappedDurWksTenths",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "weeksTimes300",
      "op": "math.mul",
      "args": [
        "$n.checkedWeeks",
        {
          "int": "300"
        }
      ]
    },
    {
      "id": "durMoRawCent",
      "op": "math.divRound",
      "args": [
        "$n.weeksTimes300",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "durMoCappedCent",
      "op": "math.min",
      "args": [
        "$n.durMoRawCent",
        {
          "int": "2400"
        }
      ]
    },
    {
      "id": "durationMonthsExactCent",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.durMoCappedCent",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "weeksTimes3",
      "op": "math.mul",
      "args": [
        "$n.checkedWeeks",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "slotsRaw",
      "op": "math.divRound",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "26"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "slotsCapped",
      "op": "math.min",
      "args": [
        "$n.slotsRaw",
        {
          "int": "24"
        }
      ]
    },
    {
      "id": "totalSlots",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.slotsCapped",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "slotsReachDec",
      "op": "logic.gte",
      "args": [
        "$n.totalSlots",
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "decalageApplied",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.slotsReachDec"
      ]
    },
    {
      "id": "maxInspectSlot",
      "op": "math.max",
      "args": [
        {
          "int": "1"
        },
        "$n.totalSlots"
      ]
    },
    {
      "id": "effectiveInspectMonth",
      "op": "math.min",
      "args": [
        "$n.checkedInspect",
        "$n.maxInspectSlot"
      ]
    },
    {
      "id": "m1FullRate",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.initialMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m1Payout",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.initialMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m1FracCent",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        {
          "int": "100"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m1IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "m1FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m1IsFinal",
        "$n.m1FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m1IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "m1SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m1IsSel",
        "$n.m1Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m2RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m2Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m2RemPos"
      ]
    },
    {
      "id": "m2RemCap",
      "op": "math.min",
      "args": [
        "$n.m2Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m2FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m2RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2FracCent",
      "op": "logic.if",
      "args": [
        "$n.m2Active",
        "$n.m2FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2FullRate",
      "op": "logic.if",
      "args": [
        "$n.m2Active",
        "$n.initialMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m2RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2Payout",
      "op": "logic.if",
      "args": [
        "$n.m2Active",
        "$n.m2PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "m2FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m2IsFinal",
        "$n.m2FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "m2SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m2IsSel",
        "$n.m2Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "52"
        }
      ]
    },
    {
      "id": "m3RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m3Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m3RemPos"
      ]
    },
    {
      "id": "m3RemCap",
      "op": "math.min",
      "args": [
        "$n.m3Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m3FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m3RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3FracCent",
      "op": "logic.if",
      "args": [
        "$n.m3Active",
        "$n.m3FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3FullRate",
      "op": "logic.if",
      "args": [
        "$n.m3Active",
        "$n.initialMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m3RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3Payout",
      "op": "logic.if",
      "args": [
        "$n.m3Active",
        "$n.m3PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "m3FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m3IsFinal",
        "$n.m3FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "m3SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m3IsSel",
        "$n.m3Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "78"
        }
      ]
    },
    {
      "id": "m4RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m4Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m4RemPos"
      ]
    },
    {
      "id": "m4RemCap",
      "op": "math.min",
      "args": [
        "$n.m4Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m4FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m4RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4FracCent",
      "op": "logic.if",
      "args": [
        "$n.m4Active",
        "$n.m4FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4FullRate",
      "op": "logic.if",
      "args": [
        "$n.m4Active",
        "$n.initialMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m4RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4Payout",
      "op": "logic.if",
      "args": [
        "$n.m4Active",
        "$n.m4PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "m4FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m4IsFinal",
        "$n.m4FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "m4SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m4IsSel",
        "$n.m4Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "104"
        }
      ]
    },
    {
      "id": "m5RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m5Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m5RemPos"
      ]
    },
    {
      "id": "m5RemCap",
      "op": "math.min",
      "args": [
        "$n.m5Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m5FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5FracCent",
      "op": "logic.if",
      "args": [
        "$n.m5Active",
        "$n.m5FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5FullRate",
      "op": "logic.if",
      "args": [
        "$n.m5Active",
        "$n.initialMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m5RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5Payout",
      "op": "logic.if",
      "args": [
        "$n.m5Active",
        "$n.m5PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "m5FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m5IsFinal",
        "$n.m5FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "m5SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m5IsSel",
        "$n.m5Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "130"
        }
      ]
    },
    {
      "id": "m6RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m6Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m6RemPos"
      ]
    },
    {
      "id": "m6RemCap",
      "op": "math.min",
      "args": [
        "$n.m6Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m6FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6FracCent",
      "op": "logic.if",
      "args": [
        "$n.m6Active",
        "$n.m6FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "7"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m6Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m6StepsRaw"
      ]
    },
    {
      "id": "m6FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m6Steps"
      ],
      "field": "num"
    },
    {
      "id": "m6FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m6Steps"
      ],
      "field": "den"
    },
    {
      "id": "m6FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m6FNum",
        "$n.m6FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6FullRate",
      "op": "logic.if",
      "args": [
        "$n.m6Active",
        "$n.m6FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6FullRaw",
        "$n.m6RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6Payout",
      "op": "logic.if",
      "args": [
        "$n.m6Active",
        "$n.m6PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m6Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m6RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m6Active",
        "$n.m6RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "m6FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m6IsFinal",
        "$n.m6FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "m6SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m6IsSel",
        "$n.m6Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "156"
        }
      ]
    },
    {
      "id": "m7RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m7Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m7RemPos"
      ]
    },
    {
      "id": "m7RemCap",
      "op": "math.min",
      "args": [
        "$n.m7Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m7FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7FracCent",
      "op": "logic.if",
      "args": [
        "$n.m7Active",
        "$n.m7FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "8"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m7Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m7StepsRaw"
      ]
    },
    {
      "id": "m7FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m7Steps"
      ],
      "field": "num"
    },
    {
      "id": "m7FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m7Steps"
      ],
      "field": "den"
    },
    {
      "id": "m7FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m7FNum",
        "$n.m7FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7FullRate",
      "op": "logic.if",
      "args": [
        "$n.m7Active",
        "$n.m7FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7FullRaw",
        "$n.m7RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7Payout",
      "op": "logic.if",
      "args": [
        "$n.m7Active",
        "$n.m7PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m7Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m7RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m7Active",
        "$n.m7RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "m7FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m7IsFinal",
        "$n.m7FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "m7SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m7IsSel",
        "$n.m7Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "182"
        }
      ]
    },
    {
      "id": "m8RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m8Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m8RemPos"
      ]
    },
    {
      "id": "m8RemCap",
      "op": "math.min",
      "args": [
        "$n.m8Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m8FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8FracCent",
      "op": "logic.if",
      "args": [
        "$n.m8Active",
        "$n.m8FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "9"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m8Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m8StepsRaw"
      ]
    },
    {
      "id": "m8FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m8Steps"
      ],
      "field": "num"
    },
    {
      "id": "m8FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m8Steps"
      ],
      "field": "den"
    },
    {
      "id": "m8FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m8FNum",
        "$n.m8FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8FullRate",
      "op": "logic.if",
      "args": [
        "$n.m8Active",
        "$n.m8FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8FullRaw",
        "$n.m8RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8Payout",
      "op": "logic.if",
      "args": [
        "$n.m8Active",
        "$n.m8PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m8Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m8RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m8Active",
        "$n.m8RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "m8FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m8IsFinal",
        "$n.m8FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "m8SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m8IsSel",
        "$n.m8Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "208"
        }
      ]
    },
    {
      "id": "m9RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m9Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m9RemPos"
      ]
    },
    {
      "id": "m9RemCap",
      "op": "math.min",
      "args": [
        "$n.m9Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m9FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9FracCent",
      "op": "logic.if",
      "args": [
        "$n.m9Active",
        "$n.m9FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "10"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m9Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m9StepsRaw"
      ]
    },
    {
      "id": "m9FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m9Steps"
      ],
      "field": "num"
    },
    {
      "id": "m9FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m9Steps"
      ],
      "field": "den"
    },
    {
      "id": "m9FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m9FNum",
        "$n.m9FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9FullRate",
      "op": "logic.if",
      "args": [
        "$n.m9Active",
        "$n.m9FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9FullRaw",
        "$n.m9RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9Payout",
      "op": "logic.if",
      "args": [
        "$n.m9Active",
        "$n.m9PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m9Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m9RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m9Active",
        "$n.m9RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "m9FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m9IsFinal",
        "$n.m9FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "m9SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m9IsSel",
        "$n.m9Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "234"
        }
      ]
    },
    {
      "id": "m10RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m10Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m10RemPos"
      ]
    },
    {
      "id": "m10RemCap",
      "op": "math.min",
      "args": [
        "$n.m10Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m10FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10FracCent",
      "op": "logic.if",
      "args": [
        "$n.m10Active",
        "$n.m10FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "11"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m10Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m10StepsRaw"
      ]
    },
    {
      "id": "m10FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m10Steps"
      ],
      "field": "num"
    },
    {
      "id": "m10FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m10Steps"
      ],
      "field": "den"
    },
    {
      "id": "m10FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m10FNum",
        "$n.m10FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10FullRate",
      "op": "logic.if",
      "args": [
        "$n.m10Active",
        "$n.m10FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10FullRaw",
        "$n.m10RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10Payout",
      "op": "logic.if",
      "args": [
        "$n.m10Active",
        "$n.m10PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m10Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m10RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m10Active",
        "$n.m10RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "m10FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m10IsFinal",
        "$n.m10FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "m10SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m10IsSel",
        "$n.m10Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "260"
        }
      ]
    },
    {
      "id": "m11RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m11Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m11RemPos"
      ]
    },
    {
      "id": "m11RemCap",
      "op": "math.min",
      "args": [
        "$n.m11Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m11FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11FracCent",
      "op": "logic.if",
      "args": [
        "$n.m11Active",
        "$n.m11FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "12"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m11Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m11StepsRaw"
      ]
    },
    {
      "id": "m11FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m11Steps"
      ],
      "field": "num"
    },
    {
      "id": "m11FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m11Steps"
      ],
      "field": "den"
    },
    {
      "id": "m11FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m11FNum",
        "$n.m11FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11FullRate",
      "op": "logic.if",
      "args": [
        "$n.m11Active",
        "$n.m11FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11FullRaw",
        "$n.m11RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11Payout",
      "op": "logic.if",
      "args": [
        "$n.m11Active",
        "$n.m11PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m11Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m11RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m11Active",
        "$n.m11RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "m11FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m11IsFinal",
        "$n.m11FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "m11SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m11IsSel",
        "$n.m11Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "286"
        }
      ]
    },
    {
      "id": "m12RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m12Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m12RemPos"
      ]
    },
    {
      "id": "m12RemCap",
      "op": "math.min",
      "args": [
        "$n.m12Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m12FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12FracCent",
      "op": "logic.if",
      "args": [
        "$n.m12Active",
        "$n.m12FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "13"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m12Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m12StepsRaw"
      ]
    },
    {
      "id": "m12FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m12Steps"
      ],
      "field": "num"
    },
    {
      "id": "m12FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m12Steps"
      ],
      "field": "den"
    },
    {
      "id": "m12FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m12FNum",
        "$n.m12FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12FullRate",
      "op": "logic.if",
      "args": [
        "$n.m12Active",
        "$n.m12FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12FullRaw",
        "$n.m12RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12Payout",
      "op": "logic.if",
      "args": [
        "$n.m12Active",
        "$n.m12PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m12Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m12RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m12Active",
        "$n.m12RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "m12FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m12IsFinal",
        "$n.m12FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "m12SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m12IsSel",
        "$n.m12Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m13Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "312"
        }
      ]
    },
    {
      "id": "m13RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m13Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m13Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m13RemPos"
      ]
    },
    {
      "id": "m13RemCap",
      "op": "math.min",
      "args": [
        "$n.m13Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m13FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m13RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m13FracCent",
      "op": "logic.if",
      "args": [
        "$n.m13Active",
        "$n.m13FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m13StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "14"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m13Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m13StepsRaw"
      ]
    },
    {
      "id": "m13FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m13Steps"
      ],
      "field": "num"
    },
    {
      "id": "m13FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m13Steps"
      ],
      "field": "den"
    },
    {
      "id": "m13FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m13FNum",
        "$n.m13FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m13FullRate",
      "op": "logic.if",
      "args": [
        "$n.m13Active",
        "$n.m13FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m13PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m13FullRaw",
        "$n.m13RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m13Payout",
      "op": "logic.if",
      "args": [
        "$n.m13Active",
        "$n.m13PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m13RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m13Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m13RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m13Active",
        "$n.m13RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m13IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "13"
        }
      ]
    },
    {
      "id": "m13FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m13IsFinal",
        "$n.m13FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m13IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "13"
        }
      ]
    },
    {
      "id": "m13SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m13IsSel",
        "$n.m13Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m14Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "338"
        }
      ]
    },
    {
      "id": "m14RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m14Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m14Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m14RemPos"
      ]
    },
    {
      "id": "m14RemCap",
      "op": "math.min",
      "args": [
        "$n.m14Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m14FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m14RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m14FracCent",
      "op": "logic.if",
      "args": [
        "$n.m14Active",
        "$n.m14FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m14StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "15"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m14Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m14StepsRaw"
      ]
    },
    {
      "id": "m14FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m14Steps"
      ],
      "field": "num"
    },
    {
      "id": "m14FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m14Steps"
      ],
      "field": "den"
    },
    {
      "id": "m14FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m14FNum",
        "$n.m14FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m14FullRate",
      "op": "logic.if",
      "args": [
        "$n.m14Active",
        "$n.m14FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m14PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m14FullRaw",
        "$n.m14RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m14Payout",
      "op": "logic.if",
      "args": [
        "$n.m14Active",
        "$n.m14PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m14RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m14Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m14RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m14Active",
        "$n.m14RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m14IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "14"
        }
      ]
    },
    {
      "id": "m14FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m14IsFinal",
        "$n.m14FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m14IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "14"
        }
      ]
    },
    {
      "id": "m14SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m14IsSel",
        "$n.m14Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m15Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "364"
        }
      ]
    },
    {
      "id": "m15RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m15Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m15Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m15RemPos"
      ]
    },
    {
      "id": "m15RemCap",
      "op": "math.min",
      "args": [
        "$n.m15Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m15FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m15RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m15FracCent",
      "op": "logic.if",
      "args": [
        "$n.m15Active",
        "$n.m15FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m15StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "16"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m15Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m15StepsRaw"
      ]
    },
    {
      "id": "m15FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m15Steps"
      ],
      "field": "num"
    },
    {
      "id": "m15FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m15Steps"
      ],
      "field": "den"
    },
    {
      "id": "m15FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m15FNum",
        "$n.m15FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m15FullRate",
      "op": "logic.if",
      "args": [
        "$n.m15Active",
        "$n.m15FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m15PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m15FullRaw",
        "$n.m15RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m15Payout",
      "op": "logic.if",
      "args": [
        "$n.m15Active",
        "$n.m15PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m15RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m15Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m15RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m15Active",
        "$n.m15RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m15IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "15"
        }
      ]
    },
    {
      "id": "m15FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m15IsFinal",
        "$n.m15FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m15IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "15"
        }
      ]
    },
    {
      "id": "m15SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m15IsSel",
        "$n.m15Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m16Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "390"
        }
      ]
    },
    {
      "id": "m16RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m16Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m16Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m16RemPos"
      ]
    },
    {
      "id": "m16RemCap",
      "op": "math.min",
      "args": [
        "$n.m16Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m16FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m16RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m16FracCent",
      "op": "logic.if",
      "args": [
        "$n.m16Active",
        "$n.m16FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m16StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "17"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m16Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m16StepsRaw"
      ]
    },
    {
      "id": "m16FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m16Steps"
      ],
      "field": "num"
    },
    {
      "id": "m16FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m16Steps"
      ],
      "field": "den"
    },
    {
      "id": "m16FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m16FNum",
        "$n.m16FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m16FullRate",
      "op": "logic.if",
      "args": [
        "$n.m16Active",
        "$n.m16FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m16PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m16FullRaw",
        "$n.m16RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m16Payout",
      "op": "logic.if",
      "args": [
        "$n.m16Active",
        "$n.m16PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m16RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m16Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m16RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m16Active",
        "$n.m16RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m16IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "16"
        }
      ]
    },
    {
      "id": "m16FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m16IsFinal",
        "$n.m16FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m16IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "16"
        }
      ]
    },
    {
      "id": "m16SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m16IsSel",
        "$n.m16Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m17Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "416"
        }
      ]
    },
    {
      "id": "m17RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m17Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m17Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m17RemPos"
      ]
    },
    {
      "id": "m17RemCap",
      "op": "math.min",
      "args": [
        "$n.m17Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m17FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m17RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m17FracCent",
      "op": "logic.if",
      "args": [
        "$n.m17Active",
        "$n.m17FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m17StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "18"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m17Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m17StepsRaw"
      ]
    },
    {
      "id": "m17FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m17Steps"
      ],
      "field": "num"
    },
    {
      "id": "m17FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m17Steps"
      ],
      "field": "den"
    },
    {
      "id": "m17FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m17FNum",
        "$n.m17FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m17FullRate",
      "op": "logic.if",
      "args": [
        "$n.m17Active",
        "$n.m17FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m17PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m17FullRaw",
        "$n.m17RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m17Payout",
      "op": "logic.if",
      "args": [
        "$n.m17Active",
        "$n.m17PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m17RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m17Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m17RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m17Active",
        "$n.m17RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m17IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "17"
        }
      ]
    },
    {
      "id": "m17FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m17IsFinal",
        "$n.m17FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m17IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "17"
        }
      ]
    },
    {
      "id": "m17SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m17IsSel",
        "$n.m17Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m18Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "442"
        }
      ]
    },
    {
      "id": "m18RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m18Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m18Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m18RemPos"
      ]
    },
    {
      "id": "m18RemCap",
      "op": "math.min",
      "args": [
        "$n.m18Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m18FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m18RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m18FracCent",
      "op": "logic.if",
      "args": [
        "$n.m18Active",
        "$n.m18FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m18StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "19"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m18Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m18StepsRaw"
      ]
    },
    {
      "id": "m18FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m18Steps"
      ],
      "field": "num"
    },
    {
      "id": "m18FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m18Steps"
      ],
      "field": "den"
    },
    {
      "id": "m18FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m18FNum",
        "$n.m18FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m18FullRate",
      "op": "logic.if",
      "args": [
        "$n.m18Active",
        "$n.m18FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m18PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m18FullRaw",
        "$n.m18RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m18Payout",
      "op": "logic.if",
      "args": [
        "$n.m18Active",
        "$n.m18PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m18RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m18Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m18RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m18Active",
        "$n.m18RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m18IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "18"
        }
      ]
    },
    {
      "id": "m18FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m18IsFinal",
        "$n.m18FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m18IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "18"
        }
      ]
    },
    {
      "id": "m18SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m18IsSel",
        "$n.m18Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m19Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "468"
        }
      ]
    },
    {
      "id": "m19RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m19Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m19Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m19RemPos"
      ]
    },
    {
      "id": "m19RemCap",
      "op": "math.min",
      "args": [
        "$n.m19Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m19FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m19RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m19FracCent",
      "op": "logic.if",
      "args": [
        "$n.m19Active",
        "$n.m19FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m19StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "20"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m19Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m19StepsRaw"
      ]
    },
    {
      "id": "m19FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m19Steps"
      ],
      "field": "num"
    },
    {
      "id": "m19FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m19Steps"
      ],
      "field": "den"
    },
    {
      "id": "m19FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m19FNum",
        "$n.m19FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m19FullRate",
      "op": "logic.if",
      "args": [
        "$n.m19Active",
        "$n.m19FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m19PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m19FullRaw",
        "$n.m19RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m19Payout",
      "op": "logic.if",
      "args": [
        "$n.m19Active",
        "$n.m19PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m19RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m19Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m19RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m19Active",
        "$n.m19RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m19IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "19"
        }
      ]
    },
    {
      "id": "m19FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m19IsFinal",
        "$n.m19FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m19IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "19"
        }
      ]
    },
    {
      "id": "m19SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m19IsSel",
        "$n.m19Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m20Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "494"
        }
      ]
    },
    {
      "id": "m20RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m20Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m20Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m20RemPos"
      ]
    },
    {
      "id": "m20RemCap",
      "op": "math.min",
      "args": [
        "$n.m20Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m20FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m20RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m20FracCent",
      "op": "logic.if",
      "args": [
        "$n.m20Active",
        "$n.m20FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m20StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "21"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m20Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m20StepsRaw"
      ]
    },
    {
      "id": "m20FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m20Steps"
      ],
      "field": "num"
    },
    {
      "id": "m20FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m20Steps"
      ],
      "field": "den"
    },
    {
      "id": "m20FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m20FNum",
        "$n.m20FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m20FullRate",
      "op": "logic.if",
      "args": [
        "$n.m20Active",
        "$n.m20FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m20PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m20FullRaw",
        "$n.m20RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m20Payout",
      "op": "logic.if",
      "args": [
        "$n.m20Active",
        "$n.m20PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m20RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m20Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m20RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m20Active",
        "$n.m20RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m20IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "20"
        }
      ]
    },
    {
      "id": "m20FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m20IsFinal",
        "$n.m20FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m20IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "20"
        }
      ]
    },
    {
      "id": "m20SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m20IsSel",
        "$n.m20Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m21Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "520"
        }
      ]
    },
    {
      "id": "m21RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m21Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m21Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m21RemPos"
      ]
    },
    {
      "id": "m21RemCap",
      "op": "math.min",
      "args": [
        "$n.m21Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m21FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m21RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m21FracCent",
      "op": "logic.if",
      "args": [
        "$n.m21Active",
        "$n.m21FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m21StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "22"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m21Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m21StepsRaw"
      ]
    },
    {
      "id": "m21FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m21Steps"
      ],
      "field": "num"
    },
    {
      "id": "m21FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m21Steps"
      ],
      "field": "den"
    },
    {
      "id": "m21FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m21FNum",
        "$n.m21FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m21FullRate",
      "op": "logic.if",
      "args": [
        "$n.m21Active",
        "$n.m21FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m21PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m21FullRaw",
        "$n.m21RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m21Payout",
      "op": "logic.if",
      "args": [
        "$n.m21Active",
        "$n.m21PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m21RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m21Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m21RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m21Active",
        "$n.m21RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m21IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "21"
        }
      ]
    },
    {
      "id": "m21FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m21IsFinal",
        "$n.m21FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m21IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "21"
        }
      ]
    },
    {
      "id": "m21SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m21IsSel",
        "$n.m21Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m22Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "546"
        }
      ]
    },
    {
      "id": "m22RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m22Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m22Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m22RemPos"
      ]
    },
    {
      "id": "m22RemCap",
      "op": "math.min",
      "args": [
        "$n.m22Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m22FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m22RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m22FracCent",
      "op": "logic.if",
      "args": [
        "$n.m22Active",
        "$n.m22FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m22StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "23"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m22Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m22StepsRaw"
      ]
    },
    {
      "id": "m22FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m22Steps"
      ],
      "field": "num"
    },
    {
      "id": "m22FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m22Steps"
      ],
      "field": "den"
    },
    {
      "id": "m22FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m22FNum",
        "$n.m22FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m22FullRate",
      "op": "logic.if",
      "args": [
        "$n.m22Active",
        "$n.m22FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m22PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m22FullRaw",
        "$n.m22RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m22Payout",
      "op": "logic.if",
      "args": [
        "$n.m22Active",
        "$n.m22PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m22RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m22Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m22RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m22Active",
        "$n.m22RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m22IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "22"
        }
      ]
    },
    {
      "id": "m22FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m22IsFinal",
        "$n.m22FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m22IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "22"
        }
      ]
    },
    {
      "id": "m22SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m22IsSel",
        "$n.m22Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m23Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "572"
        }
      ]
    },
    {
      "id": "m23RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m23Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m23Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m23RemPos"
      ]
    },
    {
      "id": "m23RemCap",
      "op": "math.min",
      "args": [
        "$n.m23Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m23FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m23RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m23FracCent",
      "op": "logic.if",
      "args": [
        "$n.m23Active",
        "$n.m23FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m23StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "24"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m23Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m23StepsRaw"
      ]
    },
    {
      "id": "m23FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m23Steps"
      ],
      "field": "num"
    },
    {
      "id": "m23FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m23Steps"
      ],
      "field": "den"
    },
    {
      "id": "m23FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m23FNum",
        "$n.m23FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m23FullRate",
      "op": "logic.if",
      "args": [
        "$n.m23Active",
        "$n.m23FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m23PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m23FullRaw",
        "$n.m23RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m23Payout",
      "op": "logic.if",
      "args": [
        "$n.m23Active",
        "$n.m23PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m23RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m23Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m23RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m23Active",
        "$n.m23RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m23IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "23"
        }
      ]
    },
    {
      "id": "m23FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m23IsFinal",
        "$n.m23FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m23IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "23"
        }
      ]
    },
    {
      "id": "m23SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m23IsSel",
        "$n.m23Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m24Rem",
      "op": "math.sub",
      "args": [
        "$n.weeksTimes3",
        {
          "int": "598"
        }
      ]
    },
    {
      "id": "m24RemPos",
      "op": "logic.gt",
      "args": [
        "$n.m24Rem",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m24Active",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.m24RemPos"
      ]
    },
    {
      "id": "m24RemCap",
      "op": "math.min",
      "args": [
        "$n.m24Rem",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "m24FracRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m24RemCap",
        {
          "int": "100"
        },
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m24FracCent",
      "op": "logic.if",
      "args": [
        "$n.m24Active",
        "$n.m24FracRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m24StepsRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "25"
        },
        "$n.decalageStartMonth"
      ]
    },
    {
      "id": "m24Steps",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m24StepsRaw"
      ]
    },
    {
      "id": "m24FNum",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m24Steps"
      ],
      "field": "num"
    },
    {
      "id": "m24FDen",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m24Steps"
      ],
      "field": "den"
    },
    {
      "id": "m24FullRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.initialMonthlyCents",
        "$n.m24FNum",
        "$n.m24FDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m24FullRate",
      "op": "logic.if",
      "args": [
        "$n.m24Active",
        "$n.m24FullRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m24PayRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.m24FullRaw",
        "$n.m24RemCap",
        {
          "int": "26"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m24Payout",
      "op": "logic.if",
      "args": [
        "$n.m24Active",
        "$n.m24PayRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m24RedLookup",
      "op": "lookup.exact",
      "args": [
        "$p.decalageFactors",
        "$n.m24Steps"
      ],
      "field": "redPctCent"
    },
    {
      "id": "m24RedPctCent",
      "op": "logic.if",
      "args": [
        "$n.m24Active",
        "$n.m24RedLookup",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m24IsFinal",
      "op": "logic.eq",
      "args": [
        "$n.totalSlots",
        {
          "int": "24"
        }
      ]
    },
    {
      "id": "m24FinTerm",
      "op": "logic.if",
      "args": [
        "$n.m24IsFinal",
        "$n.m24FullRate",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m24IsSel",
      "op": "logic.eq",
      "args": [
        "$n.effectiveInspectMonth",
        {
          "int": "24"
        }
      ]
    },
    {
      "id": "m24SelTerm",
      "op": "logic.if",
      "args": [
        "$n.m24IsSel",
        "$n.m24Payout",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "zeroRedPct",
      "op": "const",
      "value": {
        "int": "0"
      }
    },
    {
      "id": "totalGrossCents",
      "op": "agg.sum",
      "args": [
        "$n.m1Payout",
        "$n.m2Payout",
        "$n.m3Payout",
        "$n.m4Payout",
        "$n.m5Payout",
        "$n.m6Payout",
        "$n.m7Payout",
        "$n.m8Payout",
        "$n.m9Payout",
        "$n.m10Payout",
        "$n.m11Payout",
        "$n.m12Payout",
        "$n.m13Payout",
        "$n.m14Payout",
        "$n.m15Payout",
        "$n.m16Payout",
        "$n.m17Payout",
        "$n.m18Payout",
        "$n.m19Payout",
        "$n.m20Payout",
        "$n.m21Payout",
        "$n.m22Payout",
        "$n.m23Payout",
        "$n.m24Payout"
      ],
      "emptyPolicy": "zero"
    },
    {
      "id": "finalFullRateCents",
      "op": "agg.sum",
      "args": [
        "$n.m1FinTerm",
        "$n.m2FinTerm",
        "$n.m3FinTerm",
        "$n.m4FinTerm",
        "$n.m5FinTerm",
        "$n.m6FinTerm",
        "$n.m7FinTerm",
        "$n.m8FinTerm",
        "$n.m9FinTerm",
        "$n.m10FinTerm",
        "$n.m11FinTerm",
        "$n.m12FinTerm",
        "$n.m13FinTerm",
        "$n.m14FinTerm",
        "$n.m15FinTerm",
        "$n.m16FinTerm",
        "$n.m17FinTerm",
        "$n.m18FinTerm",
        "$n.m19FinTerm",
        "$n.m20FinTerm",
        "$n.m21FinTerm",
        "$n.m22FinTerm",
        "$n.m23FinTerm",
        "$n.m24FinTerm"
      ],
      "emptyPolicy": "zero"
    },
    {
      "id": "selectedPayoutCents",
      "op": "agg.sum",
      "args": [
        "$n.m1SelTerm",
        "$n.m2SelTerm",
        "$n.m3SelTerm",
        "$n.m4SelTerm",
        "$n.m5SelTerm",
        "$n.m6SelTerm",
        "$n.m7SelTerm",
        "$n.m8SelTerm",
        "$n.m9SelTerm",
        "$n.m10SelTerm",
        "$n.m11SelTerm",
        "$n.m12SelTerm",
        "$n.m13SelTerm",
        "$n.m14SelTerm",
        "$n.m15SelTerm",
        "$n.m16SelTerm",
        "$n.m17SelTerm",
        "$n.m18SelTerm",
        "$n.m19SelTerm",
        "$n.m20SelTerm",
        "$n.m21SelTerm",
        "$n.m22SelTerm",
        "$n.m23SelTerm",
        "$n.m24SelTerm"
      ],
      "emptyPolicy": "zero"
    }
  ],
  "outputs": [
    {
      "id": "rawMonthlyCents",
      "ref": "$n.rawMonthlyCents",
      "type": "money"
    },
    {
      "id": "initialMonthlyCents",
      "ref": "$n.initialMonthlyCents",
      "type": "money"
    },
    {
      "id": "capped",
      "ref": "$n.capped",
      "type": "boolean"
    },
    {
      "id": "tierCode",
      "ref": "$n.tierCode",
      "type": "text"
    },
    {
      "id": "eligible",
      "ref": "$n.eligible",
      "type": "boolean"
    },
    {
      "id": "statusCode",
      "ref": "$n.statusCode",
      "type": "text"
    },
    {
      "id": "decalageStartMonth",
      "ref": "$n.decalageStartMonth",
      "type": "integer",
      "unit": "month"
    },
    {
      "id": "decalageApplied",
      "ref": "$n.decalageApplied",
      "type": "boolean"
    },
    {
      "id": "durationWeeksTenths",
      "ref": "$n.durationWeeksTenths",
      "type": "decimal",
      "scale": 1,
      "unit": "weeks"
    },
    {
      "id": "durationMonthsExactCent",
      "ref": "$n.durationMonthsExactCent",
      "type": "decimal",
      "scale": 2,
      "unit": "months"
    },
    {
      "id": "totalSlots",
      "ref": "$n.totalSlots",
      "type": "integer",
      "unit": "months"
    },
    {
      "id": "effectiveInspectMonth",
      "ref": "$n.effectiveInspectMonth",
      "type": "integer",
      "unit": "month"
    },
    {
      "id": "finalFullRateCents",
      "ref": "$n.finalFullRateCents",
      "type": "money"
    },
    {
      "id": "selectedPayoutCents",
      "ref": "$n.selectedPayoutCents",
      "type": "money"
    },
    {
      "id": "totalGrossCents",
      "ref": "$n.totalGrossCents",
      "type": "money"
    },
    {
      "id": "m1FullRateCents",
      "ref": "$n.m1FullRate",
      "type": "money"
    },
    {
      "id": "m1PayoutCents",
      "ref": "$n.m1Payout",
      "type": "money"
    },
    {
      "id": "m1FracCent",
      "ref": "$n.m1FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m1RedPctCent",
      "ref": "$n.zeroRedPct",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m2FullRateCents",
      "ref": "$n.m2FullRate",
      "type": "money"
    },
    {
      "id": "m2PayoutCents",
      "ref": "$n.m2Payout",
      "type": "money"
    },
    {
      "id": "m2FracCent",
      "ref": "$n.m2FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m2RedPctCent",
      "ref": "$n.zeroRedPct",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m3FullRateCents",
      "ref": "$n.m3FullRate",
      "type": "money"
    },
    {
      "id": "m3PayoutCents",
      "ref": "$n.m3Payout",
      "type": "money"
    },
    {
      "id": "m3FracCent",
      "ref": "$n.m3FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m3RedPctCent",
      "ref": "$n.zeroRedPct",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m4FullRateCents",
      "ref": "$n.m4FullRate",
      "type": "money"
    },
    {
      "id": "m4PayoutCents",
      "ref": "$n.m4Payout",
      "type": "money"
    },
    {
      "id": "m4FracCent",
      "ref": "$n.m4FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m4RedPctCent",
      "ref": "$n.zeroRedPct",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m5FullRateCents",
      "ref": "$n.m5FullRate",
      "type": "money"
    },
    {
      "id": "m5PayoutCents",
      "ref": "$n.m5Payout",
      "type": "money"
    },
    {
      "id": "m5FracCent",
      "ref": "$n.m5FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m5RedPctCent",
      "ref": "$n.zeroRedPct",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m6FullRateCents",
      "ref": "$n.m6FullRate",
      "type": "money"
    },
    {
      "id": "m6PayoutCents",
      "ref": "$n.m6Payout",
      "type": "money"
    },
    {
      "id": "m6FracCent",
      "ref": "$n.m6FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m6RedPctCent",
      "ref": "$n.m6RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m7FullRateCents",
      "ref": "$n.m7FullRate",
      "type": "money"
    },
    {
      "id": "m7PayoutCents",
      "ref": "$n.m7Payout",
      "type": "money"
    },
    {
      "id": "m7FracCent",
      "ref": "$n.m7FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m7RedPctCent",
      "ref": "$n.m7RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m8FullRateCents",
      "ref": "$n.m8FullRate",
      "type": "money"
    },
    {
      "id": "m8PayoutCents",
      "ref": "$n.m8Payout",
      "type": "money"
    },
    {
      "id": "m8FracCent",
      "ref": "$n.m8FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m8RedPctCent",
      "ref": "$n.m8RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m9FullRateCents",
      "ref": "$n.m9FullRate",
      "type": "money"
    },
    {
      "id": "m9PayoutCents",
      "ref": "$n.m9Payout",
      "type": "money"
    },
    {
      "id": "m9FracCent",
      "ref": "$n.m9FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m9RedPctCent",
      "ref": "$n.m9RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m10FullRateCents",
      "ref": "$n.m10FullRate",
      "type": "money"
    },
    {
      "id": "m10PayoutCents",
      "ref": "$n.m10Payout",
      "type": "money"
    },
    {
      "id": "m10FracCent",
      "ref": "$n.m10FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m10RedPctCent",
      "ref": "$n.m10RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m11FullRateCents",
      "ref": "$n.m11FullRate",
      "type": "money"
    },
    {
      "id": "m11PayoutCents",
      "ref": "$n.m11Payout",
      "type": "money"
    },
    {
      "id": "m11FracCent",
      "ref": "$n.m11FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m11RedPctCent",
      "ref": "$n.m11RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m12FullRateCents",
      "ref": "$n.m12FullRate",
      "type": "money"
    },
    {
      "id": "m12PayoutCents",
      "ref": "$n.m12Payout",
      "type": "money"
    },
    {
      "id": "m12FracCent",
      "ref": "$n.m12FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m12RedPctCent",
      "ref": "$n.m12RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m13FullRateCents",
      "ref": "$n.m13FullRate",
      "type": "money"
    },
    {
      "id": "m13PayoutCents",
      "ref": "$n.m13Payout",
      "type": "money"
    },
    {
      "id": "m13FracCent",
      "ref": "$n.m13FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m13RedPctCent",
      "ref": "$n.m13RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m14FullRateCents",
      "ref": "$n.m14FullRate",
      "type": "money"
    },
    {
      "id": "m14PayoutCents",
      "ref": "$n.m14Payout",
      "type": "money"
    },
    {
      "id": "m14FracCent",
      "ref": "$n.m14FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m14RedPctCent",
      "ref": "$n.m14RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m15FullRateCents",
      "ref": "$n.m15FullRate",
      "type": "money"
    },
    {
      "id": "m15PayoutCents",
      "ref": "$n.m15Payout",
      "type": "money"
    },
    {
      "id": "m15FracCent",
      "ref": "$n.m15FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m15RedPctCent",
      "ref": "$n.m15RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m16FullRateCents",
      "ref": "$n.m16FullRate",
      "type": "money"
    },
    {
      "id": "m16PayoutCents",
      "ref": "$n.m16Payout",
      "type": "money"
    },
    {
      "id": "m16FracCent",
      "ref": "$n.m16FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m16RedPctCent",
      "ref": "$n.m16RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m17FullRateCents",
      "ref": "$n.m17FullRate",
      "type": "money"
    },
    {
      "id": "m17PayoutCents",
      "ref": "$n.m17Payout",
      "type": "money"
    },
    {
      "id": "m17FracCent",
      "ref": "$n.m17FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m17RedPctCent",
      "ref": "$n.m17RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m18FullRateCents",
      "ref": "$n.m18FullRate",
      "type": "money"
    },
    {
      "id": "m18PayoutCents",
      "ref": "$n.m18Payout",
      "type": "money"
    },
    {
      "id": "m18FracCent",
      "ref": "$n.m18FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m18RedPctCent",
      "ref": "$n.m18RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m19FullRateCents",
      "ref": "$n.m19FullRate",
      "type": "money"
    },
    {
      "id": "m19PayoutCents",
      "ref": "$n.m19Payout",
      "type": "money"
    },
    {
      "id": "m19FracCent",
      "ref": "$n.m19FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m19RedPctCent",
      "ref": "$n.m19RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m20FullRateCents",
      "ref": "$n.m20FullRate",
      "type": "money"
    },
    {
      "id": "m20PayoutCents",
      "ref": "$n.m20Payout",
      "type": "money"
    },
    {
      "id": "m20FracCent",
      "ref": "$n.m20FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m20RedPctCent",
      "ref": "$n.m20RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m21FullRateCents",
      "ref": "$n.m21FullRate",
      "type": "money"
    },
    {
      "id": "m21PayoutCents",
      "ref": "$n.m21Payout",
      "type": "money"
    },
    {
      "id": "m21FracCent",
      "ref": "$n.m21FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m21RedPctCent",
      "ref": "$n.m21RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m22FullRateCents",
      "ref": "$n.m22FullRate",
      "type": "money"
    },
    {
      "id": "m22PayoutCents",
      "ref": "$n.m22Payout",
      "type": "money"
    },
    {
      "id": "m22FracCent",
      "ref": "$n.m22FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m22RedPctCent",
      "ref": "$n.m22RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m23FullRateCents",
      "ref": "$n.m23FullRate",
      "type": "money"
    },
    {
      "id": "m23PayoutCents",
      "ref": "$n.m23Payout",
      "type": "money"
    },
    {
      "id": "m23FracCent",
      "ref": "$n.m23FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m23RedPctCent",
      "ref": "$n.m23RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "m24FullRateCents",
      "ref": "$n.m24FullRate",
      "type": "money"
    },
    {
      "id": "m24PayoutCents",
      "ref": "$n.m24Payout",
      "type": "money"
    },
    {
      "id": "m24FracCent",
      "ref": "$n.m24FracCent",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "m24RedPctCent",
      "ref": "$n.m24RedPctCent",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "initialMonthlyCents",
          "durationMonthsExactCent",
          "selectedPayoutCents",
          "totalGrossCents"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "chart"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "IT-NASPI-2026-SPOT1-WAGE-1200",
      "IT-NASPI-2026-SPOT2-THRESHOLD-1456-72",
      "IT-NASPI-2026-SPOT3-WAGE-2000",
      "IT-NASPI-2026-SPOT4-CAP-4000",
      "IT-NASPI-2026-SPOT5-DECALAGE-1000-24M",
      "IT-NASPI-2026-ELIG-12W-INELIGIBLE",
      "IT-NASPI-2026-ELIG-13W-MINIMUM",
      "IT-NASPI-2026-55PLUS-MONTH8-DECALAGE",
      "IT-NASPI-2025-THRESHOLD-1436-61",
      "IT-NASPI-2025-CAP-4000",
      "IT-NASPI-FLOAT-BUG-2-90-HALF-UP",
      "IT-NASPI-FLOAT-BUG-2-50-DECALAGE"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
