## Why

使用者在夜間或低光環境下瀏覽世界時鐘時，純白背景造成視覺疲勞。加入深色/淺色模式切換功能，能提升使用者體驗，並尊重系統層級的外觀偏好設定。

## What Changes

- 新增深色主題的 CSS 變數與樣式規則
- 新增模式切換按鈕（圖示式 toggle），置於頁面右上角
- 初始化時自動偵測系統偏好（`prefers-color-scheme`）
- 將使用者手動選擇的模式儲存至 `localStorage`，下次造訪自動套用

## Capabilities

### New Capabilities

- `theme-toggle`: 深色/淺色主題切換功能，包含按鈕 UI、CSS 變數主題定義，以及系統偏好偵測與 localStorage 持久化邏輯

### Modified Capabilities

（無現有規格需變更）

## Impact

- **index.html**：新增切換按鈕的 HTML 元素
- **style.css**：新增 CSS 自訂屬性（變數）定義兩套主題色彩，以及 `.dark-mode` class 覆蓋規則
- **script.js**：新增主題初始化、切換邏輯與 localStorage 讀寫
- 無外部依賴變更，無 API 異動
