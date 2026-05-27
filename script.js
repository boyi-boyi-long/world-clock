/**
 * 世界時鐘 — 主邏輯
 * 使用 Intl.DateTimeFormat 處理各城市時區（含夏令時間自動校正）
 */

// ─── 設定：各城市資料 ─────────────────────────────────
const CITIES = [
  { tz: 'Asia/Taipei',      zhName: '台北',  enName: 'Taipei'   },
  { tz: 'Asia/Tokyo',       zhName: '東京',  enName: 'Tokyo'    },
  { tz: 'America/New_York', zhName: '紐約',  enName: 'New York' },
  { tz: 'Europe/London',    zhName: '倫敦',  enName: 'London'   },
  { tz: 'Europe/Paris',     zhName: '巴黎',  enName: 'Paris'    },
];

// 星期中文對應
const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

// ─── 快取 DOM 節點 ────────────────────────────────────
/**
 * @typedef {{ hh: Element, mm: Element, ss: Element, ampm: Element, date: Element }} CardNodes
 */

/** @type {Map<string, CardNodes>} */
const cardNodes = new Map();

function cacheNodes() {
  const cards = document.querySelectorAll('.card[data-tz]');
  cards.forEach(card => {
    const tz = card.dataset.tz;
    cardNodes.set(tz, {
      hh:   card.querySelector('.hh'),
      mm:   card.querySelector('.mm'),
      ss:   card.querySelector('.ss'),
      ampm: card.querySelector('.ampm'),
      date: card.querySelector('.date-row'),
    });
  });
}

// ─── 時間格式化工具 ───────────────────────────────────

/**
 * 將數字補零成兩位字串
 * @param {number} n
 * @returns {string}
 */
const pad2 = n => String(n).padStart(2, '0');

/**
 * 取得指定時區的當前時間各欄位
 * @param {string} tz  - IANA 時區字串
 * @param {Date}   now - 當前 Date 物件
 */
function getLocalTime(tz, now) {
  // 用 Intl 取各欄位，確保夏令時間正確
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour:     'numeric',
    minute:   '2-digit',
    second:   '2-digit',
    hour12:   true,
  });

  const parts = fmt.formatToParts(now);
  const get = type => parts.find(p => p.type === type)?.value ?? '';

  const hour12Raw = parseInt(get('hour'), 10);   // 1–12
  const minute    = get('minute');
  const second    = get('second');
  const ampm      = get('dayPeriod');             // 'AM' | 'PM'

  // 24 小時制換算
  let hour24 = hour12Raw;
  if (ampm === 'AM' && hour12Raw === 12) hour24 = 0;
  if (ampm === 'PM' && hour12Raw !== 12) hour24 = hour12Raw + 12;

  return {
    hh:   pad2(hour24),
    mm:   minute,
    ss:   second,
    ampm: ampm,
  };
}

/**
 * 取得指定時區的日期字串（中文）
 * @param {string} tz
 * @param {Date}   now
 * @returns {string}
 */
function getLocalDate(tz, now) {
  const dateFmt = new Intl.DateTimeFormat('zh-TW', {
    timeZone: tz,
    year:     'numeric',
    month:    '2-digit',
    day:      '2-digit',
    weekday:  'long',
  });

  const parts   = dateFmt.formatToParts(now);
  const get     = type => parts.find(p => p.type === type)?.value ?? '';
  const year    = get('year');
  const month   = get('month');
  const day     = get('day');
  const weekday = get('weekday');

  return `${year}年${month}月${day}日　${weekday}`;
}

// ─── 本地時間（頁首）─────────────────────────────────
const localTimeEl = document.getElementById('local-time');

function updateLocalTime(now) {
  const localFmt = new Intl.DateTimeFormat('zh-TW', {
    hour:   '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  localTimeEl.textContent = `你的當地時間：${localFmt.format(now)}　(${tz})`;
}

// ─── 主要更新函式 ─────────────────────────────────────
function updateAllClocks() {
  const now = new Date();

  // 更新每個城市卡片
  CITIES.forEach(({ tz }) => {
    const nodes = cardNodes.get(tz);
    if (!nodes) return;

    const { hh, mm, ss, ampm } = getLocalTime(tz, now);
    const dateStr = getLocalDate(tz, now);

    // 只在值改變時才更新 DOM（減少重繪）
    if (nodes.hh.textContent   !== hh)     nodes.hh.textContent   = hh;
    if (nodes.mm.textContent   !== mm)     nodes.mm.textContent   = mm;
    if (nodes.ss.textContent   !== ss)     nodes.ss.textContent   = ss;
    if (nodes.ampm.textContent !== ampm)   nodes.ampm.textContent = ampm;
    if (nodes.date.textContent !== dateStr) nodes.date.textContent = dateStr;
  });

  // 更新本地時間
  updateLocalTime(now);
}

// ─── 啟動 ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  cacheNodes();
  updateAllClocks();           // 立即執行一次，避免空白閃爍
  setInterval(updateAllClocks, 1000);  // 每秒更新
});
