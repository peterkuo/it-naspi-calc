# it-naspi-calc 接手紀錄

## 專案定位與地區標記
- **產品名稱**：義大利 NASpI 失業補助試算（IT NASpI Unemployment / Calcolatore NASpI INPS）
- **Slug / Repo**：`it-naspi-calc` / `peterkuo/it-naspi-calc`（待 GH 發布員建倉）
- **地區分類**：**(A) 類硬地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`IT`**（公開清單 `webApps` 標記 `data-region="IT"`）。
- **語系政策**：依 `webapp-kit/languages.md` Beta 期規則，產品內文 UI 目前僅提供 `it` + `en`（其餘語系回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附義大利地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，保留 `#moreApps` 與 `#feedback` 白名單外部連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-naspi-calc --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-naspi-calc
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **GitHub 儲存庫**：尚未建倉（依產線 GH 單線解耦規則，**待 GH 發布員統一建倉、推送 `main`、啟用 Pages 與投遞 `directory-queue`**）。
- **目標正式網址**：`https://peterkuo.github.io/it-naspi-calc/`
- **Local 測試清單**：已透過 `catalog.mjs --add it-naspi-calc "IT NASpI Unemployment"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`app-192.png`、`app-512.png`）
- `node tools/prepare-preview.mjs`：PASS（確認 `v001` 並產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：PASS（19/19 PASS，含 `calc.js` 2025/2026 門檻上限／工期／13 週門檻／第 6 與第 8 個月 −3% décalage 單元測試、`(A)` 類 `it`+`en` 語系回退、18 語系 `directory-names.json`、雙導流與離線白名單、SW 快取一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-naspi-calc --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-naspi-calc`（經 `concurrency-gate.mjs` 槽位保護）：PASS（5/5 gates）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見（稅前毛額，未扣 IRPEF）」。
- 模型依據：
  - **2026**：Circolare INPS n. 4 del 28/01/2026（門檻 €1,456.72／月領毛額上限 €1,584.70）。
  - **2025**：Circolare INPS n. 25 del 29/01/2025（門檻 €1,436.61／月領毛額上限 €1,562.82）。
  - 工期：近 4 年貢獻週數折半（最低門檻 13 週、上限 104 週／24 個月）。
  - Décalage：未滿 55 歲自第 6 個月起每月複利遞減 3%；55 歲（含）以上自第 8 個月起每月複利遞減 3%。

## 已知限制與下一步
- 本試算為稅前毛額（IRPEF 預扣與地區附加稅依個人條件而異），且 2025 年後若前 12 個月曾自願離職需留意 INPS 額外 13 週規定。
- **下一步**：由常駐窗口「GH 發布員」依序執行 `gh repo create peterkuo/it-naspi-calc`、推送 `main`、啟用 Pages、並投遞 `directory-queue`（標註 `data-region="IT"` 與 `Beta` 標籤）。
- 待未來轉正式版（移除 `Beta`）前補齊全 18 語系 UI 與 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T23:19:14.323Z
- **GitHub 儲存庫**：https://github.com/peterkuo/it-naspi-calc（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/it-naspi-calc/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs it-naspi-calc --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 本機候選

phase6 wave3 IT-NASPI-CALC-P2-001 月薪微調一格從 7500 跳到 4450 local_candidate。Chrome 與離線版原例、邊界及恢復紀錄見 _codex-review/lifecycle-20261229/phase6/wave3/T4/it-naspi-calc.json。未提交、發布或獨立驗收。

## 本機交接

phase9 T4 v003 本機靜態增量。0 錯誤、9 警告 → 0 錯誤、2 警告。LAW_META、複核期限缺完整適用起訖、原始複核日及官方依據，兩項保留待查。 Chrome 桌機與手機尺寸、網頁與離線證據見 _codex-review/lifecycle-20261229/phase9/T4/it-naspi-calc.json。未提交、發布或獨立驗收。

## v003 A 軌 `calculator-kit` 同位取代完成（2027-01-01）

- **換代狀態**：`it-naspi-calc` 已由 `calculator-kit v1.1.0`（單引擎 `calc-kit.js`＋`calc-descriptor.js`＋薄轉接 `calc.js`）同位取代完成，身分、Pages 網址、PWA manifest（`scope: "./"`、`start_url: "./"`）、`data-region="IT"`、`it`+`en` UI、18 語 `tools/directory-names.json`、R110/R053 雙導流及既有 `v003` 未提交修法（`IT-NASPI-CALC-P2-001` `syncAmountRange`、`#language` 收進「？」頂端）全數保留承接。
- **Parity Matrix 摘要**：
  - `preserved`：2026/2025 INPS 通告切換、75%＋25% 級距與法定上限、13 週最低門檻、50% 貢獻週數工期（上限 104 週／24 個月）、55 歲分流第 6／第 8 個月複利 −3% décalage、24 格互動 SVG 柱狀圖、複製摘要／重設復原、離線單檔與雙快取 SW、GoatCounter 固定路徑、`IT-NASPI-CALC-P2-001`（`7500 → 7450 → 7500`）。
  - `improved`：新增宣告式 `tools/calculator-kit/descriptor.json`（雙 `ruleSets`：`it-naspi-2025`／`it-naspi-2026`、476 DAG 節點、111 輸出）與獨立 `tools/oracles/index.json`（17 筆含 R230 探針）；補齊標準 `LAW_META`（`reviewDue: 2027-02-01`）與 `#lawWarning` 跨期黃條＋「？」來源資訊；升級 `createRevisionSafeStorage`（`it-naspi-calc.state.v1` → `v2` 非破壞性遷移＋無損雙相回寫鏡像）；桌機 `≥960px` 改為雙欄一屏（`1280×800` `leftBottom=779px` 零捲動）；SVG 圖表於起始遞減月標示 `−3%`、`weeksHint` 同步顯示折算月數。
  - `corrected`：以 exact `BigInt` 有理數＋`HALF_UP` 取代舊版 IEEE-754 浮點 `Math.round((v + Number.EPSILON) * 100) / 100`，修正半歐分進位誤差（例：`€2.90 × 75%` 由 `€2.17` 修正為 `€2.18`；`€3.33` 首月 `€2.50` 第 6 月 `× 0.97` 由 `€2.42` 修正為 `€2.43`；`€1,436.62 × 75%` 由 `€1,077.46` 修正為 `€1,077.47`）。
- **驗收結果（全綠）**：
  - `node tools/check-law-spec.mjs it-naspi-calc --require-r0-verified`：PASS（`R0-VERIFIED`，2 來源／5 手算／1 verified log）
  - 三方對拍（舊版 `calc.js` × 新版 `calculator-kit` × 獨立 BigInt Oracle，1,600 組）：**1,600/1,600 Oracle 驗證通過**（1,457 完全一致、**143 筆 `legacyBugsFixed`**、0 退步、0 未決、0 bothWrong、4,800 次不變量 0 失敗、168 組變形測試通過、6/6 領域突變攔截、雙向遷移回退演練 PASS）
  - `node --test tools/verify.mjs`：**21/21 PASS**
  - `node tools/verify-calc-app.mjs it-naspi-calc --require-law-spec --smoke`：**PASS**（Oracle 17/17、R230 7/7、lint 0 error / 0 warn、smoke 8/8）
  - `node tools/stability-lint.mjs it-naspi-calc --strict`：**0 error, 0 warn, 1 info**
  - `node tools/stability-smoke.mjs it-naspi-calc`：**8/8 gates PASS**
  - `node tools/cdp-capture.mjs it-naspi-calc`：5 張截圖全零溢位（desktop `1280×800`、mobile `390×844`、landscape `844×390`、offline `1280×800`、print A4 `794×1123`）
  - Chrome 實機互動回歸：桌機 `docH=800` 一屏、手機 `hdrH=44px`、`tinyBtns=[]`、`v1 → v2` 遷移與 `v1` 回寫鏡像同步、`7500 → 7450 → 7500`、12w/13w 門檻、`it` 切換與 `LAW_META` 顯示、`file://offline.html` 皆通過
  - 評審團 2.1 自評：**94 / 100（0 P0 / 0 P1）**（含 R203 最短路徑）
- **發布狀態**：`v003` 已封存 `origin/main` 舊版 `v002` 至 `history/v002.html`（含 `history/index.json`），提交並推送 `origin/main`，透過 `publish-app.mjs it-naspi-calc --sync --queue` 投遞 `directory-queue` 待公關合批更新。
