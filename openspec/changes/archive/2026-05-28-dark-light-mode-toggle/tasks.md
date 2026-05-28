## 1. CSS 主題變數重構

- [x] 1.1 在 `style.css` 的 `:root` 中以 CSS 自訂屬性定義淺色主題顏色（背景、卡片、文字、邊框、accent 色）
- [x] 1.2 新增 `body.dark-mode` 選擇器，覆蓋所有主題變數為深色值
- [x] 1.3 將現有硬編碼顏色值替換為對應的 CSS 變數（`var(--variable-name)`）

## 2. 切換按鈕 UI

- [x] 2.1 在 `index.html` 的 `<header>` 或頁面右上角新增 `<button id="theme-toggle">` 元素，預設顯示 🌙，並設定 `aria-label`
- [x] 2.2 在 `style.css` 新增按鈕定位樣式（fixed 右上角）、外觀樣式，以及 hover/focus 互動效果
- [x] 2.3 確認按鈕在深色與淺色模式下均有足夠對比度

## 3. JavaScript 主題邏輯

- [x] 3.1 在 `script.js` 實作 `initTheme()` 函式：以 `try/catch` 讀取 `localStorage` 的 `theme` 值，若無則偵測 `prefers-color-scheme`，套用對應 class 至 `document.body`
- [x] 3.2 實作 `toggleTheme()` 函式：切換 `body.dark-mode` class、更新按鈕圖示，並將新主題值寫入 `localStorage`
- [x] 3.3 為切換按鈕綁定 `click` 事件監聽器

## 4. 防止 FOUC

- [x] 4.1 在 `index.html` 的 `<head>` 末尾新增 inline `<script>`，提前讀取 `localStorage` 主題值並立即套用 `dark-mode` class，確保頁面渲染前主題已生效

## 5. 驗證

- [x] 5.1 測試手動切換深色/淺色模式正常運作，圖示同步更新
- [x] 5.2 測試重新整理後主題偏好持久化正確
- [x] 5.3 測試系統深色模式首次造訪自動套用
- [x] 5.4 確認無 FOUC（頁面載入不閃爍）
- [x] 5.5 確認手機響應式佈局下按鈕位置正確
