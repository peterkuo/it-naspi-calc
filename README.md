# IT NASpI Unemployment (`it-naspi-calc`)

**Live App**: https://peterkuo.github.io/it-naspi-calc/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable calculator for Italy's **INPS NASpI** unemployment benefit (`IT` region only). Computes initial gross monthly benefit (`75%` up to the statutory threshold + `25%` excess, capped at the INPS monthly maximum), eligible duration (`half` of contributed weeks over the last 4 years, min 13 weeks, max 104 weeks / 24 months), and the compounded **`−3%/month` décalage** starting from month 6 (under 55) or month 8 (55+).

> **Disclaimer**: For local gross estimation reference only (before IRPEF tax withholding) — not official legal, tax, or Patronato advice. Statutory constants follow **Circolare INPS n. 4/2026** (threshold €1,456.72, cap €1,584.70) and **Circolare INPS n. 25/2025** (threshold €1,436.61, cap €1,562.82).

## Features

- **Initial Gross Monthly NASpI & Cap Detection**: Automatically applies the 75% base tier, 75% + 25% excess tier, or INPS statutory ceiling, with instant preset chips (`€1,200` / `€1,600` / `€2,000` / `€3,200`), fine steppers, and slider.
- **Eligible Duration & 13-Week Gate**: Converts contributed weeks over the last 4 years (`0–208 wks`) into benefit weeks (`half`, max `104 wks` / `24.0 mo`) and clearly flags claims under 13 weeks.
- **Interactive Monthly Décalage Schedule**: Pure inline SVG bar chart across all 24 monthly slots showing full-rate months vs. the `−3%/month` compounded reduction starting from Month 6 (`< 55`) or Month 8 (`55+`). Tap any bar or scrub the slider to inspect any month.
- **100% Local & Offline**: All preferences and inputs stay in browser `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.
- **Languages**: Supports Italian (`it`) and English (`en`) UI per `(A)`-class region-specific Beta rules (`IT`), falling back to `en` for unsupported primary languages.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/it-naspi-calc/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
