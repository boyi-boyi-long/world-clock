# CLAUDE.md — 專案開發規範

## 語言規範

- **所有回應、說明、注解、文件一律使用繁體中文**
- 程式碼內的變數名稱、函式名稱保持英文（符合業界慣例）
- commit message 用繁體中文撰寫

## 專案背景

本專案是一個**世界時鐘靜態網站**，顯示台北、東京、紐約、倫敦、巴黎的即時時間，詳見 `doc/README.md`。

## 技術規範

- 純 HTML5 / CSS3 / Vanilla JavaScript，不引入框架
- 時區處理使用 `Intl.DateTimeFormat` 瀏覽器原生 API
- 支援響應式設計（手機優先）

## 檔案結構慣例

```
world-clock/
├── index.html
├── style.css
├── script.js
├── doc/
│   └── README.md
└── CLAUDE.md       ← 本文件
```
