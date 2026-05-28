## Context

世界時鐘網站目前僅有固定的淺色外觀。專案採純 HTML/CSS/JS 架構，無框架依賴，因此主題切換須完全以原生 CSS 變數與 Vanilla JS 實作。現有 `style.css` 已有部分顏色硬編碼，需重構為 CSS 自訂屬性。

## Goals / Non-Goals

**Goals:**
- 提供深色/淺色模式手動切換按鈕
- 初次造訪時自動套用系統 `prefers-color-scheme` 偏好
- 使用 `localStorage` 記住使用者選擇，跨造訪保持一致

**Non-Goals:**
- 不支援第三種「系統自動」選項（保持 UI 簡單）
- 不提供自訂顏色主題設定
- 不涉及後端或 cookie 儲存

## Decisions

### 決策 1：CSS 自訂屬性（變數）作為主題系統
使用 `:root` 定義淺色主題變數，`.dark-mode` class 覆蓋同名變數為深色值。

**選用理由**：無需重複撰寫樣式規則，切換只需對 `<body>` 加減一個 class，瀏覽器原生支援效能最佳。

**替代方案**：獨立 CSS 檔案動態切換 `<link>` → 會造成樣式閃爍（FOUC），捨棄。

### 決策 2：切換狀態掛在 `<body>` 的 `dark-mode` class
將主題 class 套用於 `<body>`，讓所有子元素透過 CSS 繼承受影響。

**替代方案**：套用於 `<html>` 根元素 → 同樣可行，但 `<body>` 更符合現有 CSS 結構習慣，且 JS 操作 `document.body.classList` 語意更清晰。

### 決策 3：初始化順序防止閃爍
在 `<head>` 中以 inline `<script>` 最優先讀取 `localStorage` 並設定 class，避免頁面先以淺色渲染後再切換的視覺跳動（FOUC）。主要邏輯仍置於 `script.js`。

### 決策 4：按鈕圖示使用 Unicode emoji（☀️ / 🌙）
無需引入圖示庫，保持零外部依賴的技術規範。按鈕僅提供視覺識別，搭配 `aria-label` 確保無障礙支援。

## Risks / Trade-offs

- **FOUC 風險**：若 inline script 執行前 CSS 已渲染 → 已由決策 3 的 `<head>` inline script 緩解
- **localStorage 不可用**（無痕模式、嚴格隱私設定）→ 降級為偵測 `prefers-color-scheme`，再降級為預設淺色模式；以 `try/catch` 包覆存取
- **CSS 變數瀏覽器支援**：IE 不支援，但本專案定位為現代瀏覽器，可接受
