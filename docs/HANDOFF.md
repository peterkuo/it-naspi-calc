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
