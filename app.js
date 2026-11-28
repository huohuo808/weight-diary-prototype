/* =========================================================
   体重日记 · AI 拍照识食迭代版 全链路无断点交互引擎 (PRD V1.1 终稿对齐)
   涵盖：M0新手5步建档 -> 主页记重草稿隔离/状态筛选/报告 -> AI识食免费不限次4步流+三端同步+二次改删 -> 目标三级滚轮日历 -> 分享日期/分割线 -> 我的14项分流
   ========================================================= */

const sv = (p, w = 19) =>
  `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

const I = {
  back: sv('<path d="M15 5l-7 7 7 7"/>'),
  chev: sv('<path d="M9 5l7 7-7 7"/>', 14),
  more: sv('<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>', 23),
  close: sv('<path d="M6 6l12 12M18 6L6 18"/>', 18),
  check: sv('<path d="M4 12.5l5 5L20 6.5"/>', 19),
  home: sv('<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z"/>', 21),
  camera: sv('<path d="M4 8.5h3l1.6-2.2h6.8L17 8.5h3A1.5 1.5 0 0 1 21.5 10v8A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18v-8A1.5 1.5 0 0 1 4 8.5Z"/><circle cx="12" cy="13.5" r="3.3"/>', 21),
  user: sv('<circle cx="12" cy="8.4" r="3.6"/><path d="M5 20c1.2-3.6 4-5.4 7-5.4s5.8 1.8 7 5.4"/>', 21),
  heart: sv('<path d="M12 20s-7-4.3-7-9a3.9 3.9 0 0 1 7-2.3A3.9 3.9 0 0 1 19 11c0 4.7-7 9-7 9Z"/>', 13),
  body: sv('<circle cx="12" cy="4.6" r="2.2"/><path d="M12 7v6m0 0-3 6m3-6 3 6M7 10l5-1 5 1"/>', 17),
  drop: sv('<path d="M12 3.5c3 3.6 5.5 6.3 5.5 9.2A5.5 5.5 0 0 1 12 18a5.5 5.5 0 0 1-5.5-5.3C6.5 9.8 9 7.1 12 3.5Z"/>', 17),
  scale: sv('<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M8 11a4 4 0 0 1 8 0"/><path d="M12 11V8.5"/>', 17),
  flame: sv('<path d="M12 3c3.2 3.4 4.8 6.2 4.8 8.6A4.8 4.8 0 0 1 12 16.4a4.8 4.8 0 0 1-4.8-4.8C7.2 9.2 8.8 6.4 12 3Z"/><path d="M9 20h6"/>', 17),
  target: sv('<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none"/>', 17),
  vs: sv('<path d="M4 8l3 6 3-6M4 8v8M20 8l-3 6-3-6M20 8v8"/>', 17),
  share: sv('<path d="M12 3.6v10"/><path d="M8.4 7.2 12 3.6l3.6 3.6"/><path d="M6.6 10.6h-1A1.6 1.6 0 0 0 4 12.2v6.6a1.6 1.6 0 0 0 1.6 1.6h12.8a1.6 1.6 0 0 0 1.6-1.6v-6.6a1.6 1.6 0 0 0-1.6-1.6h-1"/>', 18),
  filter: sv('<path d="M4 6h16M7 12h10M10 18h4"/>', 14),
  edit: sv('<path d="M4 20h4l10-10-4-4L4 16v4Z"/><path d="M14.5 5.5 18 9"/>', 14),
  trash: sv('<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>', 16),
  flash: sv('<path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" fill="currentColor"/>', 17),
  flip: sv('<path d="M4 9h13l-3-3M20 15H7l3 3"/>', 17),
  image: sv('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="M4.5 17.5 10 12.5l3 2.8 3-2.3 3.5 4"/>', 17),
  star: sv('<polygon points="12 3.5 14.7 9 20.8 9.9 16.4 14.1 17.4 20.2 12 17.3 6.6 20.2 7.6 14.1 3.2 9.9 9.3 9 12 3.5"/>', 17),
  help: sv('<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.4 2.4 0 1 1 3.5 2.1c-.7.4-1.1.9-1.1 1.7"/><circle cx="12" cy="16.6" r=".8" fill="currentColor" stroke="none"/>', 17),
  save: sv('<path d="M12 4v10"/><path d="M8.5 10.5 12 14l3.5-3.5"/><path d="M4.5 18.5h15"/>', 18),
  copy: sv('<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6.2a2 2 0 0 0-2-2H6.2a2 2 0 0 0-2 2V13.5a2 2 0 0 0 2 2h2.3"/>', 18),
  cal: sv('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>', 14),
  bell: sv('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>', 16),
  grid: sv('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>', 16),
  lock: sv('<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/>', 16),
  qr: sv('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h6v6h-6z"/>', 17),
};

const SKIN_SWATCHES = [
  { hex: "#243747", mid: "#284b5f", name: "经典黛蓝" },
  { hex: "#16979e", mid: "#1db0b8", name: "深海青瓷" },
  { hex: "#5eb7a6", mid: "#4aa392", name: "薄荷浅碧" },
  { hex: "#80b984", mid: "#6ba670", name: "森系鼠尾草" },
  { hex: "#477d9a", mid: "#3b6e8a", name: "雾霭钢蓝" },
  { hex: "#838cb1", mid: "#6f789e", name: "静谧蓝紫" },
  { hex: "#c78da3", mid: "#b57890", name: "烟粉玫瑰" },
  { hex: "#e09f80", mid: "#cf8c6c", name: "奶油蜜杏" },
  { hex: "#d9bc57", mid: "#c4a743", name: "暖阳琥珀" },
  { hex: "#9b84ba", mid: "#876fa8", name: "温柔芋泥" },
  { hex: "#6292c5", mid: "#4f80b5", name: "晴空矢车菊" },
  { hex: "#448d86", mid: "#357a73", name: "松石墨绿" },
];

const LINE_STYLES = [
  ["classic", "经典"],
  ["thin", "细线"],
  ["dash", "虚线"],
  ["pair", "成对短线"],
  ["dot", "点线"],
  ["min", "极简"],
];

const FOOD_PRESETS = [
  {
    key: "puff",
    name: "肉松泡芙",
    grams: 15,
    kcal: 67.2,
    carbs: 7.26,
    protein: 0.95,
    fat: 3.38,
    fiber: 0.3,
    sodium: 96,
    sugar: 3.8,
    mealType: "加餐",
    highOilSugar: true,
    svg: `<svg viewBox="0 0 160 160" width="110" height="110">
      <ellipse cx="80" cy="122" rx="52" ry="12" fill="rgba(0,0,0,0.12)"/>
      <path d="M36 96 C32 62, 56 42, 80 42 C104 42, 128 62, 124 96 C120 112, 102 120, 80 120 C58 120, 40 112, 36 96 Z" fill="#F3B861"/>
      <path d="M46 78 Q64 66 82 76 T116 74" stroke="#FFF4D8" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="68" cy="58" r="2.5" fill="#FFF8E7"/><circle cx="94" cy="56" r="2.2" fill="#FFF8E7"/>
    </svg>`,
  },
  {
    key: "poke",
    name: "香煎鸡胸藜麦碗",
    grams: 320,
    kcal: 386.0,
    carbs: 36.4,
    protein: 34.2,
    fat: 10.8,
    fiber: 6.8,
    sodium: 320,
    sugar: 3.5,
    mealType: "午餐",
    highOilSugar: false,
    svg: `<svg viewBox="0 0 160 160" width="110" height="110">
      <circle cx="80" cy="82" r="50" fill="#FFFFFF" stroke="#DCE5EE" stroke-width="4"/>
      <path d="M50 74 Q66 54 92 62 L96 86 Q68 92 50 74Z" fill="#F2B463"/>
      <circle cx="102" cy="78" r="14" fill="#52B788"/><circle cx="68" cy="100" r="12" fill="#FF758F"/>
    </svg>`,
  },
  {
    key: "toast",
    name: "牛油果滑蛋全麦吐司",
    grams: 180,
    kcal: 312.5,
    carbs: 28.6,
    protein: 15.8,
    fat: 14.5,
    fiber: 5.2,
    sodium: 270,
    sugar: 2.1,
    mealType: "早餐",
    highOilSugar: false,
    svg: `<svg viewBox="0 0 160 160" width="110" height="110">
      <rect x="40" y="42" width="80" height="74" rx="14" fill="#C98A55"/>
      <rect x="47" y="49" width="66" height="60" rx="10" fill="#74C69D"/>
      <circle cx="80" cy="79" r="19" fill="#FFFFFF"/><circle cx="80" cy="79" r="9" fill="#FFB703"/>
    </svg>`,
  },
];

function createDemoSeedProfile() {
  return {
    name: "主用户",
    birth: "1995年1月1日",
    age: 31,
    heightCm: 170,
    gender: "女",
    goal: {
      title: "阶段减脂计划",
      startWeight: 60.0,
      targetWeight: 52.5,
      startDate: "2026-11-12",
      endDate: "2026-11-28",
      daysTotal: 17,
    },
    records: [
      { id: 101, dayNum: 28, date: "11月28日", rawDate: "2026/11/28", time: "15:01", weight: 55.0, fat: 13.0, state: "起床后", note: "今天天气很好的" },
      { id: 102, dayNum: 27, date: "11月27日", rawDate: "2026/11/27", time: "08:15", weight: 57.0, fat: 17.0, state: "起床后", note: "" },
      { id: 103, dayNum: 26, date: "11月26日", rawDate: "2026/11/26", time: "08:05", weight: 58.0, fat: 19.0, state: "起床后", note: "" },
      { id: 104, dayNum: 24, date: "11月24日", rawDate: "2026/11/24", time: "08:20", weight: 60.0, fat: 26.6, state: "进餐前", note: "开启减脂打卡第一天" },
    ],
    foodLogs: [],
  };
}

function createInitialDB(onboarded = true) {
  return {
    onboarded,
    skinHex: "#243747",
    skinMid: "#284b5f",
    unit: "公斤",
    energyUnit: "千卡",
    decimals: 1,
    showBmiOnHome: true,
    vip: false,
    pinEnabled: false,
    pinCode: "",
    activeIconIdx: 0,
    iconFilter: "全部",
    widgetTab: "桌面",
    widgetSize: "2×2",
    activityFactor: 1.375,
    dietGoalOffset: -180, // 1297 * 1.375 - 180 = 1603 kcal!
    periodLen: 5,
    cycleLen: 28,
    periodTipOn: true,
    appleSync: true,
    galleryTab: "全部",
    customStates: [],
    reminders: [
      { id: 1, name: "称重提醒", time: "08:00", on: true },
      { id: 2, name: "午餐饮食记录", time: "12:00", on: true },
      { id: 3, name: "晚餐饮食记录", time: "19:30", on: false },
    ],
    share: {
      showSource: false,
      showDiet: true,
      lineStyle: "min",
      lineLen: "long",
      shareDay: 28,
    },
    activeRoleIdx: 0,
    profiles: [createDemoSeedProfile()],
  };
}

function loadDB() {
  try {
    const s = localStorage.getItem("wd_prd_v4");
    if (s) return JSON.parse(s);
  } catch (e) {}
  return createInitialDB(true);
}

function saveDB() {
  try {
    localStorage.setItem("wd_prd_v4", JSON.stringify(DB));
  } catch (e) {}
}

let DB = loadDB();
const P = () => DB.profiles[DB.activeRoleIdx] || DB.profiles[0];

/* 运行时会话与严格隔离的草稿态 */
const UI = {
  // M0 新手 5 步建档草稿
  obAgree: true,
  obGender: "女",
  obYear: 1995,
  obMonth: 1,
  obHeightInt: 170,
  obHeightDec: 0,
  obShowDec: false,
  obStartWInt: 60,
  obStartWDec: 0,
  obTargetWInt: 52,
  obTargetWDec: 5,
  obDays: 30,

  // 主页列表按状态筛选（独立于记重键盘状态！）
  homeFilterState: "全部",

  // 记体重键盘独立草稿态（关闭不污染旧记录！）
  recDraft: {
    editingId: null,
    dayNum: 28,
    buf: "55.0",
    dirty: false,
    state: "无",
    note: "",
  },
  stateModalContext: "draft", // draft | homeFilter

  // 备注编辑器上下文（draft | existing）
  noteContext: "draft",
  noteTargetId: null,
  noteText: "",
  noteHistory: [],

  // 报告页状态
  activeReportId: 101,
  exp: { weight: true, fat: true, bmi: true },

  // 目标管理三级选择器草稿态
  goalSwiped: false,
  goalDraft: {
    title: "阶段减脂计划",
    startWeight: 60.0,
    targetWeight: 52.5,
    startDay: 12,
    endDay: 28,
  },
  wheelTarget: "goalTarget", // goalTarget | goalStart
  wInt: 52,
  wDec: 5,
  calTarget: "recDay", // recDay | goalStart | goalEnd | foodDay | shareDay

  // 体重对比自由选日期索引
  cmpIdxA: -1, // -1 表示最早一条
  cmpIdxB: 0,  // 0 表示最新一条

  // AI 拍照识别食物（免费不限次 + 新增/回看编辑双模式）
  camMode: "拍照",
  flashOn: true,
  presetIdx: 0,
  uploadedImg: "",
  useKj: false,
  favFood: false,
  foodDayNum: 28,
  foodTimeStr: "15:39",
  foodMealType: "加餐",
  foodPortion: 1.0,
  foodOverride: null,
  editingFoodId: null, // 非 null 时为回看编辑/删除态！
  timers: [],

  // 密码锁
  pinBuf: "",
};

function clearTimers() {
  UI.timers.forEach((t) => clearTimeout(t));
  UI.timers = [];
}

function toast(msg) {
  const el = document.getElementById("wdToast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

function applyThemeVars() {
  const r = document.documentElement.style;
  r.setProperty("--primary", DB.skinHex || "#243747");
  r.setProperty("--primary-mid", DB.skinMid || "#284b5f");
  r.setProperty("--primary-grad", `linear-gradient(155deg, ${DB.skinHex || "#243747"} 0%, ${DB.skinMid || "#284b5f"} 100%)`);
}

function fmtW(kg) {
  const v = DB.unit === "斤" ? kg * 2 : kg;
  return v.toFixed(DB.decimals);
}

function calcBmi(kg, heightCm = P().heightCm) {
  const hm = heightCm / 100;
  return +(kg / (hm * hm)).toFixed(1);
}

function calcBmr(kg, prof = P()) {
  return Math.round(10 * kg + 6.25 * prof.heightCm - 5 * prof.age - (prof.gender === "女" ? 161 : -5));
}

function calcDailyKcal(prof = P()) {
  const w = prof.records[0] ? prof.records[0].weight : prof.goal.startWeight;
  return Math.round(calcBmr(w, prof) * DB.activityFactor + DB.dietGoalOffset);
}

function getDynamicFoodAdvice(food) {
  const goalMode = DB.dietGoalOffset < 0 ? "减脂" : DB.dietGoalOffset === 0 ? "维持体重" : "增肌";
  if (food.highOilSugar) {
    return goalMode === "减脂"
      ? "目标为减脂，该食物高油高糖高碳水，不建议食用，可换低卡高蛋白食物。"
      : `当前目标为${goalMode}，该食物精细碳水与油脂偏高，建议适量品尝并搭配绿叶蔬菜。`;
  }
  return `目标为${goalMode}，该餐食蛋白质与复合碳水配比优质，饱腹感强，推荐安心享用（每日推荐总摄入 ${calcDailyKcal()} kcal）。`;
}

function curFood() {
  const b = FOOD_PRESETS[UI.presetIdx % FOOD_PRESETS.length];
  const merged = UI.foodOverride ? { ...b, ...UI.foodOverride } : { ...b };
  merged.analysis = getDynamicFoodAdvice(merged);
  return merged;
}

function foodThumbHTML(sz = 110, customImg = null) {
  const imgSrc = customImg !== null ? customImg : UI.uploadedImg;
  if (imgSrc) {
    return `<img src="${imgSrc}" alt="food" style="width:100%;height:100%;object-fit:cover;border-radius:10px" />`;
  }
  return curFood().svg.replace(/width="110" height="110"/, `width="${sz}" height="${sz}"`);
}

const sbar = (light = false) => `
  <div class="sbar ${light ? "light" : ""}">
    <span>15:38</span>
    <span class="sbar-r">
      <svg width="16" height="10" viewBox="0 0 17 11" fill="currentColor"><rect y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" width="3" height="11" rx="1"/></svg>
      <svg width="15" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 4.2a10 10 0 0 1 14 0"/><path d="M4.2 7a5.5 5.5 0 0 1 7.6 0"/><circle cx="8" cy="10.3" r="1" fill="currentColor" stroke="none"/></svg>
      <span class="bat"><i></i></span>
    </span>
  </div>`;

const tabbar = (active) => `
  <div class="tabbar">
    <div class="tab ${active === "home" ? "on" : ""}" data-tab="home">${I.home}<span>主页</span></div>
    <div class="tab ${active === "camera" ? "on" : ""}" data-tab="cam-01">${I.camera}<span>拍照</span></div>
    <div class="tab ${active === "profile" ? "on" : ""}" data-tab="profile">${I.user}<span>我的</span></div>
  </div>`;

const nav = (title, opts = {}) => {
  const left = opts.noBack ? '<span class="ic"></span>' : `<span class="ic" data-back>${I.back}</span>`;
  return `<div class="nav">${left}<div class="ttl">${title}</div><div class="nav-r">${opts.right || ""}</div></div>`;
};

function obProgressHTML(step) {
  return `<div class="ob-prog-bar">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= step ? "done" : ""}"></i>`).join("")}</div>`;
}

function rngBar(nums, labels, pos) {
  return `
    <div class="rng-track">
      ${nums.map((n, i) => `<span class="rng-num" style="left:${(i + 1) * 25}%">${n}</span>`).join("")}
      <div class="rng-bar"><i></i><i></i><i></i><i></i><b style="left:${pos}%"></b></div>
      <div class="rng-lbls">${labels.map((l) => `<span>${l}</span>`).join("")}</div>
    </div>`;
}

/* =========================================================
   全模块屏幕定义 S[...]
   ========================================================= */
const S = {};

/* ---------- M0: 新用户首次启动登录与 5 步建档引导 ---------- */
S["ob-welcome"] = function () {
  return `
    <div class="ob-welcome">
      ${sbar(true)}
      <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">
        <div class="ob-logo-orb">⚖️</div>
        <h1 style="margin:0;font-size:26px;font-weight:700;letter-spacing:0.5px">体重日记</h1>
        <p style="margin:10px 0 0;font-size:13px;opacity:0.82;line-height:1.6">
          轻盈记录每一天 · AI 免费不限次拍照识食<br>让饮食（因）与体重（果）温和闭环
        </p>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px">
        <div class="btn-block" style="background:#ffffff;color:var(--primary)" data-ob-start="wechat">微信一键登录并建档</div>
        <div class="btn-line" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.28);color:#fff" data-ob-start="local">免注册本地直接开始</div>
        <div style="display:flex;align-items:center;justify-content:center;gap:6px;font-size:11px;opacity:0.8;margin-top:6px;cursor:pointer" data-tog-ob-agree>
          <span>${UI.obAgree ? "☑" : "☐"}</span>
          <span>已阅读并同意《用户协议》与《隐私保护政策》</span>
        </div>
      </div>
    </div>`;
};

S["ob-gender"] = function () {
  return `
    <div class="ob-step-wrap">
      ${sbar()}
      ${obProgressHTML(1)}
      <div class="ob-head">
        <h2>1/5 · 你的生理性别</h2>
        <p>性别用于精准匹配基础代谢率（BMR）与体脂健康区间</p>
      </div>
      <div class="ob-gender-row">
        <div class="gender-orb ${UI.obGender === "女" ? "on" : ""}" data-ob-gender="女"><span style="font-size:28px">👩</span><span>女生</span></div>
        <div class="gender-orb ${UI.obGender === "男" ? "on" : ""}" data-ob-gender="男"><span style="font-size:28px">👨</span><span>男生</span></div>
      </div>
      <div class="ob-foot">
        <div class="btn-line" style="flex:0.6" data-back>返回</div>
        <div class="btn-block" style="flex:1.4" data-go="ob-birth">下一步</div>
      </div>
    </div>`;
};

S["ob-birth"] = function () {
  const yrs = [1990, 1993, 1995, 1998, 2000, 2002, 2004];
  const mos = [1, 3, 6, 9, 12];
  return `
    <div class="ob-step-wrap">
      ${sbar()}
      ${obProgressHTML(2)}
      <div class="ob-head">
        <h2>2/5 · 你的出生年月</h2>
        <p>当前自动换算年龄：<strong>${2026 - UI.obYear} 岁</strong></p>
      </div>
      <div style="flex:1;display:flex;align-items:center">
        <div class="wheel-box" style="width:100%">
          <div class="wheel-band"></div>
          <div class="wheel-col">
            ${yrs.map((y) => `<div class="w-item ${UI.obYear === y ? "on" : ""}" data-ob-year="${y}">${y}年</div>`).join("")}
          </div>
          <div class="wheel-col">
            ${mos.map((m) => `<div class="w-item ${UI.obMonth === m ? "on" : ""}" data-ob-month="${m}">${m}月</div>`).join("")}
          </div>
        </div>
      </div>
      <div class="ob-foot">
        <div class="btn-line" style="flex:0.6" data-back>上一步</div>
        <div class="btn-block" style="flex:1.4" data-go="ob-height">下一步</div>
      </div>
    </div>`;
};

S["ob-height"] = function () {
  const hs = [158, 162, 165, 168, 170, 173, 176, 180];
  return `
    <div class="ob-step-wrap">
      ${sbar()}
      ${obProgressHTML(3)}
      <div class="ob-head">
        <h2>3/5 · 你的身高</h2>
        <p>用于计算身体质量指数 BMI（体重 / 身高²）</p>
      </div>
      <div style="flex:1;display:flex;align-items:center">
        <div class="wheel-box" style="width:100%">
          <div class="wheel-band"></div>
          <div class="wheel-col">
            ${hs.map((h) => `<div class="w-item ${UI.obHeightInt === h ? "on" : ""}" data-ob-h="${h}">${h} 厘米</div>`).join("")}
          </div>
        </div>
      </div>
      <div class="ob-foot">
        <div class="btn-line" style="flex:0.6" data-back>上一步</div>
        <div class="btn-block" style="flex:1.4" data-go="ob-weight">下一步</div>
      </div>
    </div>`;
};

S["ob-weight"] = function () {
  const ws = [48, 52, 55, 58, 60, 65, 70, 75];
  const decs = [0, 3, 5, 8];
  const curW = +(UI.obStartWInt + UI.obStartWDec / 10).toFixed(1);
  const bmi = calcBmi(curW, UI.obHeightInt);
  const bmiTag = bmi < 18.5 ? "偏瘦" : bmi < 24 ? "标准健康" : "偏高";
  return `
    <div class="ob-step-wrap">
      ${sbar()}
      ${obProgressHTML(4)}
      <div class="ob-head">
        <h2>4/5 · 当前初始体重</h2>
        <p>实时测算：<strong>BMI ${bmi}（${bmiTag}）</strong></p>
      </div>
      <div style="flex:1;display:flex;align-items:center">
        <div class="wheel-box" style="width:100%">
          <div class="wheel-band"></div>
          <div class="wheel-col">
            ${ws.map((w) => `<div class="w-item ${UI.obStartWInt === w ? "on" : ""}" data-ob-sw-i="${w}">${w}</div>`).join("")}
          </div>
          <div class="wheel-col">
            ${decs.map((d) => `<div class="w-item ${UI.obStartWDec === d ? "on" : ""}" data-ob-sw-d="${d}">.${d} 公斤</div>`).join("")}
          </div>
        </div>
      </div>
      <div class="ob-foot">
        <div class="btn-line" style="flex:0.6" data-back>上一步</div>
        <div class="btn-block" style="flex:1.4" data-go="ob-goal">下一步</div>
      </div>
    </div>`;
};

S["ob-goal"] = function () {
  const tws = [45, 48, 50, 52, 55, 58, 62];
  const decs = [0, 5];
  const startW = +(UI.obStartWInt + UI.obStartWDec / 10).toFixed(1);
  const targetW = +(UI.obTargetWInt + UI.obTargetWDec / 10).toFixed(1);
  const fakeProf = { heightCm: UI.obHeightInt, age: 2026 - UI.obYear, gender: UI.obGender };
  const bmr = calcBmr(startW, fakeProf);
  const recKcal = Math.round(bmr * 1.375 + (targetW < startW ? -180 : 0));

  return `
    <div class="ob-step-wrap">
      ${sbar()}
      ${obProgressHTML(5)}
      <div class="ob-head">
        <h2>5/5 · 设定目标体重</h2>
        <p>预计基础代谢 <strong>${bmr} kcal</strong> · 每日推荐摄入 <strong>${recKcal} kcal</strong></p>
      </div>
      <div style="flex:1;display:flex;flex-direction:column;justify-content:center">
        <div class="wheel-box" style="width:100%">
          <div class="wheel-band"></div>
          <div class="wheel-col">
            ${tws.map((w) => `<div class="w-item ${UI.obTargetWInt === w ? "on" : ""}" data-ob-tw-i="${w}">${w}</div>`).join("")}
          </div>
          <div class="wheel-col">
            ${decs.map((d) => `<div class="w-item ${UI.obTargetWDec === d ? "on" : ""}" data-ob-tw-d="${d}">.${d} 公斤</div>`).join("")}
          </div>
        </div>
        <div style="display:flex;justify-content:center;gap:8px;margin-top:12px">
          ${[14, 30, 60].map((dy) => `<span class="chip ${UI.obDays === dy ? "on" : ""}" data-ob-days="${dy}">周期 ${dy} 天</span>`).join("")}
        </div>
      </div>
      <div class="ob-foot">
        <div class="btn-line" style="flex:0.5" data-back>上一步</div>
        <div class="btn-block" style="flex:1.5" data-ob-finish>开启我的体重日记 ✨</div>
      </div>
    </div>`;
};

/* ---------- M2: 主页、状态筛选、记重草稿抽屉、健康报告与备注 ---------- */
function renderHomeBase(forcePreviewFood = false) {
  const prof = P();
  const allRecs = prof.records;
  const cur = allRecs[0];
  const bmi = calcBmi(cur.weight);
  const lost = +(prof.goal.startWeight - cur.weight).toFixed(1);
  const toGoal = +Math.max(0, cur.weight - prof.goal.targetWeight).toFixed(1);
  const [wi, wd] = fmtW(cur.weight).split(".");

  const filteredRecs =
    UI.homeFilterState === "全部"
      ? allRecs
      : allRecs.filter((r) => (r.state || "无") === UI.homeFilterState);

  const foods =
    forcePreviewFood && !prof.foodLogs.length
      ? [{ id: 999, dayNum: 28, date: "11月28日", name: "肉松泡芙", grams: 15, kcal: 67.2, mealType: "加餐", carbs: 7.26, protein: 0.95, fat: 3.38 }]
      : prof.foodLogs;

  // 聚合所有有记录的日期（兼容某天只拍了饮食或只记了体重）
  const daySet = new Set();
  filteredRecs.forEach((r) => daySet.add(r.dayNum));
  if (UI.homeFilterState === "全部") foods.forEach((f) => daySet.add(f.dayNum || 28));
  const sortedDays = Array.from(daySet).sort((a, b) => b - a);

  const groupsHTML = sortedDays
    .map((dayNum) => {
      const dayRecs = filteredRecs.filter((r) => r.dayNum === dayNum);
      const dayFoods = UI.homeFilterState === "全部" ? foods.filter((f) => (f.dayNum || 28) === dayNum) : [];

      const recCards = dayRecs
        .map((r) => {
          const idxInAll = allRecs.findIndex((x) => x.id === r.id);
          const prev = allRecs[idxInAll + 1];
          const chg = prev ? +(r.weight - prev.weight).toFixed(1) : 0;
          const chgStr = chg > 0 ? `+${fmtW(chg)}` : fmtW(chg);
          return `
          <div class="rec" data-open-report="${r.id}">
            <div class="rec-main">
              <div class="rec-id"><span class="ico">${I.heart}</span><span class="t">${r.time}</span></div>
              <div class="rec-c">
                <div class="l">体重 ${r.state && r.state !== "无" ? `<span class="tag">${r.state}</span>` : ""}</div>
                <div class="n">${fmtW(r.weight)}<em>${DB.unit}</em></div>
              </div>
              <div class="rec-c">
                <div class="l">体重变化</div>
                <div class="n">${chgStr}<em>${DB.unit}</em></div>
              </div>
              <span class="chev">›</span>
            </div>
            ${r.note ? `<div class="rec-note" data-edit-exist-note="${r.id}">备注：${r.note}</div>` : ""}
          </div>`;
        })
        .join("");

      const foodCards = dayFoods
        .map(
          (f) => `
          <div class="pink-food-bar" data-reopen-food="${f.id}">
            <div>
              <div class="pf-tag">🍽️ 饮食 · ${f.mealType}</div>
              <div class="pf-name">${f.name} ${f.grams}g</div>
            </div>
            <div class="pf-kcal">${f.kcal} kcal <span>›</span></div>
          </div>`
        )
        .join("");

      return `<div class="daygroup">11月${dayNum}日</div>${recCards}${foodCards}`;
    })
    .join("");

  return `
    <div class="home-top-immersive">
      ${sbar(true)}
      <div class="home-nav-bar">
        <div class="home-role-switch" data-go="roles">— ${prof.name} ▾ —</div>
        <span class="ic" style="color:#fff" data-go="home-menu">${I.more}</span>
      </div>
      <div class="hero-metrics-row">
        <div class="hm-side" data-go="fat">
          <div class="l">体脂 ${I.chev}</div>
          <div class="n">${DB.showBmiOnHome ? `${cur.fat.toFixed(1)}%` : "--"}</div>
        </div>
        <div class="hm-center" data-open-record>
          <span class="big">${wi}</span><span class="u">${wd ? `.${wd}` : ""} ${DB.unit}</span>
        </div>
        <div class="hm-side r" data-open-report="${cur.id}">
          <div class="l">BMI</div>
          <div class="n">${DB.showBmiOnHome ? bmi.toFixed(1) : "--"}</div>
        </div>
      </div>
      <div class="hero-plan-bar" data-go="goal">
        在计划中，总共减重${fmtW(lost)}${DB.unit}，距目标${fmtW(toGoal)}${DB.unit}
      </div>
    </div>

    <div class="scroll" style="padding-bottom:92px">
      <div class="home-filter-strip">
        <span>${UI.homeFilterState === "全部" ? `共 ${allRecs.length} 笔体重 · ${prof.foodLogs.length} 笔饮食` : `筛选状态：${UI.homeFilterState}`}</span>
        <span class="chip sm ${UI.homeFilterState !== "全部" ? "on" : ""}" data-open-home-filter>${I.filter} ${UI.homeFilterState === "全部" ? "按状态筛选" : UI.homeFilterState}</span>
      </div>
      ${groupsHTML || `<div style="text-align:center;padding:36px 20px;color:var(--ink-3);font-size:12.5px">该筛选条件下暂无记录</div>`}
    </div>
    <div class="fab" data-open-record>${I.plus}</div>
    ${tabbar("home")}`;
}

S.home = () => renderHomeBase(false);
S["home-food"] = () => renderHomeBase(true);

/* 状态选择弹窗（兼容：主页筛选模式 vs 记体重草稿模式） */
S.filter = function () {
  const isHome = UI.stateModalContext === "homeFilter";
  const baseStates = ["进餐前", "进餐后", "运动前", "运动后", "睡觉前", "起床后", "如厕前", "如厕后", ...DB.customStates];
  const curVal = isHome ? UI.homeFilterState : UI.recDraft.state;
  const bgHTML = isHome ? S.home() : S.record();

  return (
    bgHTML +
    `<div class="scrim z30" data-back></div>
     <div class="modal">
       <div class="mt">${isHome ? "按状态筛选列表" : "选择本次测量状态"}</div>
       <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
         ${isHome ? `<span class="chip ${curVal === "全部" ? "on" : ""}" style="justify-content:center;padding:9px 4px" data-pick-state="全部">全部记录</span>` : ""}
         ${baseStates.map((s) => `<span class="chip ${curVal === s ? "on" : ""}" style="justify-content:center;padding:9px 4px" data-pick-state="${s}">${s}</span>`).join("")}
         <span class="chip ${curVal === "无" ? "on" : ""}" style="justify-content:center;padding:9px 4px" data-pick-state="无">无状态</span>
         <span class="chip ghost" style="justify-content:center;padding:9px 4px" data-add-custom-state>+ 自定义</span>
       </div>
     </div>`
  );
};

/* 记录体重半屏数字键盘（独立草稿态） */
S.record = function () {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"];
  const d = UI.recDraft;
  return (
    S.home() +
    `<div class="scrim" data-back></div>
     <div class="sheet">
       <div style="display:flex;align-items:center;gap:6px;padding:14px 14px 6px">
         <span style="font-size:13.5px;font-weight:700;cursor:pointer" data-open-cal="recDay">11月${d.dayNum}日 ▾</span>
         <span style="flex:1"></span>
         <span class="chip sm ${d.state !== "无" ? "on" : ""}" data-open-draft-state>${I.filter} ${d.state === "无" ? "添加状态" : d.state}</span>
         <span class="chip sm ${d.note ? "on" : ""}" data-open-draft-note>${d.note ? "备注 ✓" : "备注"}</span>
         <span class="ic" data-back style="width:28px;height:28px">${I.close}</span>
       </div>
       <div class="rec-val">
         <span class="big">${d.buf || "0"}</span>
         <span style="font-size:12px;color:var(--ink-2);padding-bottom:6px;cursor:pointer" data-toggle-unit>${DB.unit} ›</span>
       </div>
       <div class="keypad">
         ${keys.map((k) => `<div class="key" data-key="${k}">${k}</div>`).join("")}
       </div>
       <div class="sheet-ft"><div class="btn-block" data-save-weight>${d.editingId ? "保存修改" : "记录"}</div></div>
     </div>`
  );
};

/* 通用高保真月历日期选择弹窗（服务于：记重补记 / 目标起止日 / 饮食日期 / 分享日期） */
S["cal-modal"] = function () {
  const parentId = stack.length >= 2 ? stack[stack.length - 2] : "home";
  const bgFn = S[parentId] || S.home;
  let selDay = 28;
  if (UI.calTarget === "recDay") selDay = UI.recDraft.dayNum;
  else if (UI.calTarget === "goalStart") selDay = UI.goalDraft.startDay;
  else if (UI.calTarget === "goalEnd") selDay = UI.goalDraft.endDay;
  else if (UI.calTarget === "foodDay") selDay = UI.foodDayNum;
  else if (UI.calTarget === "shareDay") selDay = DB.share.shareDay;

  const wds = "一二三四五六日".split("").map((w) => `<div class="chd">${w}</div>`).join("");
  let cells = "";
  for (let i = 0; i < 6; i++) cells += `<div></div>`;
  for (let d = 1; d <= 30; d++) {
    cells += `<div class="cd ${selDay === d ? "sel" : ""}" data-pick-cal-day="${d}">${d}</div>`;
  }

  return (
    bgFn() +
    `<div class="scrim z30" data-back></div>
     <div class="modal" style="padding:16px">
       <div style="font-size:11px;color:var(--ink-3)">选择日期 · 2026年11月</div>
       <div style="font-size:20px;font-weight:700;margin:4px 0 12px">11月${selDay}日</div>
       <div class="cal-picker-grid">${wds}${cells}</div>
       <div style="display:flex;justify-content:flex-end;gap:18px;margin-top:14px;font-size:13px">
         <span style="color:var(--ink-3);cursor:pointer" data-back>取消</span>
         <span style="color:var(--primary);font-weight:700;cursor:pointer" data-back>确定</span>
       </div>
     </div>`
  );
};

/* 报告详情页（严格无底部灰字 + 右上角操作抽屉） */
S.report = function () {
  const recs = P().records;
  const r = recs.find((x) => x.id === UI.activeReportId) || recs[0];
  const idx = recs.indexOf(r);
  const prev = recs[idx + 1];
  const wDiff = prev ? +(r.weight - prev.weight).toFixed(1) : 0;
  const fDiff = prev ? +(r.fat - prev.fat).toFixed(1) : 0;
  const bmi = calcBmi(r.weight);
  const bmr = calcBmr(r.weight);

  return (
    sbar() +
    nav("报告", { right: `<span class="ic" data-go="report-acts">${I.more}</span>` }) +
    `<div class="scroll" style="padding-bottom:24px">
       <div class="dateline">${r.date} ${r.time} ${r.state && r.state !== "无" ? `· ${r.state}` : ""}</div>
       <div class="card">
         <div style="font-size:20px;font-weight:700;display:flex;align-items:center;gap:8px">
           体重：${fmtW(r.weight)}<span style="font-size:12px;font-weight:400;color:var(--ink-2)">${DB.unit}</span>
           <span class="tag">${bmi < 18.5 ? "偏瘦" : bmi < 24 ? "正常" : "偏高"}</span>
         </div>
         <div style="font-size:12px;color:var(--ink-2);margin-top:8px">
           ${prev ? `相比上次，体重 ${wDiff <= 0 ? `下降 ${fmtW(Math.abs(wDiff))}` : `上升 ${fmtW(wDiff)}`} ${DB.unit}，体脂 ${fDiff <= 0 ? `下降 ${Math.abs(fDiff).toFixed(1)}` : `上升 ${fDiff.toFixed(1)}`} %` : "首条基准体重记录"}
         </div>
       </div>

       <div class="card p0">
         <div class="mrow">
           <span>${I.flame}</span><span style="min-width:68px">基础代谢</span>
           <span style="flex:1;text-align:right;font-weight:700">${bmr} <small style="font-weight:400;color:var(--ink-3)">kcal</small></span>
         </div>

         <div class="mrow" data-exp="weight">
           <span>${I.scale}</span><span style="min-width:68px">体重</span>
           <span style="flex:1;text-align:right;font-weight:700">${fmtW(r.weight)} <small style="font-weight:400;color:var(--ink-3)">${DB.unit}</small></span>
           <span class="tag">正常</span><span class="chev">${UI.exp.weight ? "⌃" : "⌄"}</span>
         </div>
         ${UI.exp.weight ? `<div class="mexp">${rngBar(["53.5公斤", "69.4公斤", "80.9公斤"], ["偏瘦", "正常", "超重", "肥胖"], 40)}<div class="ref">依据 <u>World Health Organization (WHO)</u><br>体重 (kg) / 身高² (m²)</div></div>` : ""}

         <div class="mrow" data-exp="fat">
           <span>${I.drop}</span><span style="min-width:68px">体脂</span>
           <span style="flex:1;text-align:right;font-weight:700">${r.fat.toFixed(1)} <small style="font-weight:400;color:var(--ink-3)">%</small></span>
           <span class="tag">${r.fat < 18 ? "偏低" : "正常"}</span><span class="chev">${UI.exp.fat ? "⌃" : "⌄"}</span>
         </div>
         ${UI.exp.fat ? `<div class="mexp">${rngBar(["20.0%", "30.0%", "35.0%"], ["偏低", "正常", "偏高", "超高"], 24)}<div class="ref">依据 <u>Omron Healthcare</u><br>如果您自行填写了体脂率，我们将优先使用您填写的体脂率。</div></div>` : ""}

         <div class="mrow" data-exp="bmi">
           <span>${I.body}</span><span style="min-width:68px">BMI</span>
           <span style="flex:1;text-align:right;font-weight:700">${bmi.toFixed(1)}</span>
           <span class="tag">${bmi < 18.5 ? "偏瘦" : bmi < 24 ? "正常" : "偏高"}</span><span class="chev">${UI.exp.bmi ? "⌃" : "⌄"}</span>
         </div>
         ${UI.exp.bmi ? `<div class="mexp">${rngBar(["18.5", "24.0", "28.0"], ["偏低", "正常", "偏高", "超高"], 34)}<div class="ref">依据 <u>World Health Organization (WHO)</u><br>体重 (kg) / 身高² (m²)</div></div>` : ""}
       </div>

       <div class="card" data-edit-exist-note="${r.id}" style="cursor:pointer">
         <div style="font-size:11.5px;color:var(--ink-3);display:flex;align-items:center;gap:5px">${I.edit} 备注</div>
         <div style="font-size:13px;color:var(--ink-1);margin-top:8px">${r.note || "点击添加备注..."}</div>
       </div>
     </div>`
  );
};

S["report-acts"] = function () {
  const r = P().records.find((x) => x.id === UI.activeReportId) || P().records[0];
  return (
    S.report() +
    `<div class="scrim" data-back></div>
     <div class="sheet">
       <div class="sheet-hd"><div class="st">${r.date} 记录操作</div><span class="ic" data-back>${I.close}</span></div>
       <div class="sheet-bd" style="padding-bottom:24px">
         <div class="row" data-edit-rec="${r.id}"><span class="rk-ic">${I.edit}</span><span class="k">修改本次体重数值</span><span class="chev">›</span></div>
         <div class="row" data-go="share-classic"><span class="rk-ic">${I.share}</span><span class="k">生成当日打卡分享海报</span><span class="chev">›</span></div>
         <div class="row" data-del-rec="${r.id}"><span class="rk-ic" style="color:#d94848;background:#fff0f0">${I.trash}</span><span class="k" style="color:#d94848">删除该笔体重记录</span></div>
       </div>
     </div>`
  );
};

/* 备注编辑页（严格区分草稿态 vs 修改已有记录态） */
S.note = function () {
  const txt = UI.noteText || "";
  return (
    sbar() +
    nav(UI.noteContext === "draft" ? "添加新记录备注" : "编辑备注", { right: `<span class="ic" data-save-note>${I.check}</span>` }) +
    `<div style="flex:1;background:#fff;padding:10px 16px;display:flex;flex-direction:column">
       <div style="font-size:11px;color:var(--ink-3);margin-bottom:8px">${txt.length}/500字</div>
       <textarea id="noteInputArea" maxlength="500" style="flex:1;border:none;outline:none;resize:none;font-size:14px;line-height:1.7" placeholder="写下今天的心情、饮食或运动状态...">${txt}</textarea>
     </div>
     <div style="background:#fff;padding:8px 12px;display:flex;gap:6px;align-items:center;overflow-x:auto;border-top:1px solid var(--divider)">
       <span style="font-size:11px;color:var(--ink-3);flex:0 0 auto">快捷标签：</span>
       ${["#欺骗餐", "#聚餐", "#节食", "#运动"].map((t) => `<span class="chip sm" data-add-tag="${t}">${t}</span>`).join("")}
     </div>
     <div class="fmt-bar">
       <span data-ins-fmt="【重点】">A</span><span data-ins-fmt="• ">≡</span><span style="font-weight:700" data-ins-fmt="**">B</span><span style="font-style:italic" data-ins-fmt="*">I</span>
       <span style="flex:1"></span><span data-undo-note title="清空">↺</span>
     </div>
     <div class="fmt-bar" style="padding-bottom:16px;gap:14px;font-size:12px">
       <span style="width:auto" data-ins-fmt="【小标题】">小标题</span>
       <span style="width:auto" data-ins-fmt="🔥 饮食：">🔥 饮食</span>
       <span style="width:auto" data-ins-fmt="🎯 运动：">🎯 运动</span>
     </div>`
  );
};

/* ---------- M3: 更多菜单 · 身体档案与多角色 · 体脂 · 目标三级选择器 · 自由对比 ---------- */
S["home-menu"] = function () {
  const items = [
    ["body", "身体档案", I.body],
    ["fat", "体脂记录", I.drop],
    ["goal", "目标管理", I.target],
    ["compare", "体重对比", I.vs],
    ["share-classic", "分享", I.share],
  ];
  return S.home() + `<div class="scrim" data-back></div><div class="menu">${items.map((x) => `<div class="mi" data-go="${x[0]}">${x[2]}<span>${x[1]}</span></div>`).join("")}</div>`;
};

S.body = function () {
  const prof = P();
  return (
    sbar() +
    nav("身体档案") +
    `<div class="scroll" style="padding-top:10px">
       <div class="card">
         <div style="display:flex;align-items:center;gap:12px;padding-bottom:12px;border-bottom:1px solid var(--divider)">
           <div class="rk-ic" style="width:42px;height:42px;border-radius:50%">${I.user}</div>
           <div style="flex:1"><div style="font-weight:700;font-size:14px">${prof.name}</div><span class="tag" style="margin-top:3px;display:inline-block">${DB.activeRoleIdx === 0 ? "主用户" : "副角色"}</span></div>
           <span style="font-size:12px;color:var(--ink-2);cursor:pointer" data-go="roles">管理角色 ›</span>
         </div>
         <div>
           <div class="row" data-go="pick-birth"><span class="k">生日</span><span class="v">${prof.birth}</span><span class="chev">›</span></div>
           <div class="row"><span class="k">年龄</span><span class="v">${prof.age} 岁</span></div>
           <div class="row" data-go="pick-height"><span class="k">身高</span><span class="v">${prof.heightCm} 厘米</span><span class="chev">›</span></div>
           <div class="row" data-go="pick-gender"><span class="k">性别</span><span class="v">${prof.gender}</span><span class="chev">›</span></div>
         </div>
       </div>
       <div class="dateline">修改档案后将实时重算 BMI、基础代谢与每日推荐摄入热量</div>
     </div>`
  );
};

S.roles = function () {
  return (
    sbar() +
    nav("管理角色") +
    `<div class="scroll">
       <div class="dateline">最多可创建 2 个副角色，每个角色拥有独立体重与饮食账本</div>
       ${DB.profiles
         .map(
           (pr, idx) => `
         <div class="card" style="display:flex;align-items:center;gap:12px;cursor:pointer" data-switch-role="${idx}">
           <div class="rk-ic" style="width:40px;height:40px;border-radius:50%">${I.user}</div>
           <div style="flex:1"><div style="font-weight:700">${pr.name}</div><span class="tag">${idx === 0 ? "主用户" : `副角色 ${idx}`} · ${pr.records.length}笔记录</span></div>
           ${DB.activeRoleIdx === idx ? '<span class="tag">当前使用</span>' : ""}
         </div>`
         )
         .join("")}
       ${DB.profiles.length < 3 ? `<div class="card" style="border-style:dashed;color:var(--ink-3);text-align:center;cursor:pointer" data-go="role-modal">＋ 添加角色</div>` : ""}
     </div>`
  );
};

S["role-modal"] = function () {
  return (
    S.roles() +
    `<div class="scrim z30" data-back></div>
     <div class="modal">
       <div class="mt">添加独立角色</div>
       <input id="newRoleInp" maxlength="8" placeholder="输入角色昵称 (如：妈妈 / 对象)" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--app-bg);margin-bottom:14px" />
       <div style="display:flex;gap:10px">
         <div class="btn-line" style="flex:1" data-back>取消</div>
         <div class="btn-block" style="flex:1" data-add-role>创建并切换</div>
       </div>
     </div>`
  );
};

S["pick-height"] = function () {
  const list = [158, 162, 165, 168, 170, 172, 175, 178];
  return (
    S.body() +
    `<div class="scrim" data-back></div>
     <div class="sheet">
       <div class="sheet-hd"><div class="st">你的身高</div></div>
       <div class="wheel-box"><div class="wheel-band"></div><div class="wheel-col">
         ${list.map((h) => `<div class="w-item ${P().heightCm === h ? "on" : ""}" data-set-h="${h}">${h} 厘米</div>`).join("")}
       </div></div>
       <div class="sheet-ft" style="display:flex;gap:10px"><div class="btn-line" style="flex:1" data-back>取消</div><div class="btn-block" style="flex:1" data-back>确定</div></div>
     </div>`
  );
};

S["pick-birth"] = function () {
  const yrs = [1990, 1993, 1995, 1998, 2000, 2002];
  return (
    S.body() +
    `<div class="scrim" data-back></div>
     <div class="sheet">
       <div class="sheet-hd"><div class="st">你的生日</div></div>
       <div class="wheel-box"><div class="wheel-band"></div><div class="wheel-col">
         ${yrs.map((y) => `<div class="w-item ${P().birth.startsWith(String(y)) ? "on" : ""}" data-set-y="${y}">${y}年 1月 1日</div>`).join("")}
       </div></div>
       <div class="sheet-ft" style="display:flex;gap:10px"><div class="btn-line" style="flex:1" data-back>取消</div><div class="btn-block" style="flex:1" data-back>确定</div></div>
     </div>`
  );
};

S["pick-gender"] = function () {
  return (
    S.body() +
    `<div class="scrim" data-back></div>
     <div class="sheet">
       <div class="sheet-hd"><div class="st">你的性别</div></div>
       <div class="wheel-box"><div class="wheel-band"></div><div class="wheel-col">
         ${["女", "男"].map((g) => `<div class="w-item ${P().gender === g ? "on" : ""}" data-set-g="${g}">${g}</div>`).join("")}
       </div></div>
       <div class="sheet-ft" style="display:flex;gap:10px"><div class="btn-line" style="flex:1" data-back>取消</div><div class="btn-block" style="flex:1" data-back>确定</div></div>
     </div>`
  );
};

S.fat = function () {
  const recs = P().records;
  return (
    sbar() +
    nav("体脂率") +
    `<div class="scroll" style="padding-bottom:90px">
       <div class="dateline">温馨提示：记录体脂率后，之后的体重会沿用该体脂率</div>
       ${recs
         .map((r, i) => {
           const prev = recs[i + 1];
           const d = prev ? +(r.fat - prev.fat).toFixed(1) : null;
           return `<div class="card" style="display:flex;align-items:center;justify-content:space-between;cursor:pointer" data-go="fat-input">
             <div><div style="font-size:18px;font-weight:700">${r.fat.toFixed(1)} %</div><div style="font-size:11px;color:var(--ink-3);margin-top:3px">${r.date} ${r.time}</div></div>
             <div style="color:var(--ink-2);font-weight:600">${d === null ? "--" : d <= 0 ? `${d}%` : `+${d}%`}</div>
           </div>`;
         })
         .join("")}
     </div>
     <div class="fab" data-go="fat-input">${I.plus}</div>`
  );
};

S["fat-input"] = function () {
  const ints = [11, 13, 15, 17, 19, 22, 25];
  const decs = [0, 5];
  const cur = P().records[0].fat;
  return (
    S.fat() +
    `<div class="scrim" data-back></div>
     <div class="sheet">
       <div class="sheet-hd"><div class="st">录入体脂率 (双列滚轮)</div></div>
       <div class="wheel-box">
         <div class="wheel-band"></div>
         <div class="wheel-col">${ints.map((v) => `<div class="w-item ${Math.floor(cur) === v ? "on" : ""}" data-fat-i="${v}">${v}</div>`).join("")}</div>
         <div class="wheel-col">${decs.map((d) => `<div class="w-item ${Math.round((cur % 1) * 10) === d ? "on" : ""}" data-fat-d="${d}">.${d} %</div>`).join("")}</div>
       </div>
       <div class="sheet-ft" style="display:flex;gap:10px"><div class="btn-line" style="flex:1" data-back>取消</div><div class="btn-block" style="flex:1" data-back>确定</div></div>
     </div>`
  );
};

/* 目标管理与三级选择器抽屉 */
S.goal = function () {
  const prof = P();
  const curW = prof.records[0].weight;
  const g = prof.goal;
  const lost = +(g.startWeight - curW).toFixed(1);
  const rem = +Math.max(0, curW - g.targetWeight).toFixed(1);
  const pct = Math.min(100, Math.max(0, Math.round((lost / Math.max(0.5, g.startWeight - g.targetWeight)) * 100)));

  return (
    sbar() +
    nav("目标管理") +
    `<div class="scroll" style="padding-top:10px;padding-bottom:90px">
       <div class="card" style="background:var(--primary-grad);color:#fff;border:none;cursor:pointer" data-go="goal-progress">
         <div style="display:flex;justify-content:space-between;font-size:12px">
           <span>目标进度 ›</span><span style="opacity:0.8">共 ${g.daysTotal} 天</span>
         </div>
         <div style="position:relative;height:6px;background:rgba(255,255,255,0.22);border-radius:4px;margin:16px 0 10px">
           <i style="position:absolute;left:0;top:0;bottom:0;width:${pct}%;background:#fff;border-radius:4px"></i>
           <b style="position:absolute;left:${pct}%;top:-7px;transform:translateX(-50%);background:#fff;color:var(--primary);font-size:9px;padding:1px 6px;border-radius:99px">${pct}%</b>
         </div>
         <div style="display:flex;text-align:center;margin-top:12px">
           <div style="flex:1"><div style="font-size:10px;opacity:0.8">初始体重</div><div style="font-size:14px;font-weight:700;margin-top:4px">${fmtW(g.startWeight)} <small>${DB.unit}</small></div></div>
           <div style="flex:1"><div style="font-size:10px;opacity:0.8">目标体重</div><div style="font-size:14px;font-weight:700;margin-top:4px">${fmtW(g.targetWeight)} <small>${DB.unit}</small></div></div>
           <div style="flex:1"><div style="font-size:10px;opacity:0.8">体重变化</div><div style="font-size:14px;font-weight:700;margin-top:4px">-${fmtW(lost)} <small>${DB.unit}</small></div></div>
         </div>
       </div>

       <div style="display:flex;justify-content:space-between;padding:4px 16px 8px;font-size:12px">
         <strong style="display:flex;align-items:center;gap:6px"><i style="width:3px;height:12px;background:var(--primary);display:inline-block;border-radius:2px"></i>进行中</strong>
         <span style="color:var(--primary-mid);cursor:pointer;font-weight:600" data-toggle-swipe>${UI.goalSwiped ? "收起操作" : "左滑编辑"}</span>
       </div>

       <div style="position:relative;margin:0 12px;overflow:hidden;border-radius:14px">
         <div style="position:absolute;right:0;top:0;bottom:0;display:flex">
           <div style="width:60px;background:var(--slate-tint-2);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:10.5px;cursor:pointer" data-open-goal-sheet>${I.edit}编辑</div>
           <div style="width:60px;background:#ee6b6b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:10.5px;cursor:pointer" data-toast="主目标进行中不可删除">${I.trash}删除</div>
         </div>
         <div class="card" style="margin:0;position:relative;z-index:2;transform:translateX(${UI.goalSwiped ? "-120px" : "0"});transition:transform .2s;cursor:pointer" data-go="goal-progress">
           <div style="display:flex;align-items:center;gap:8px;font-size:12px">
             <span>${g.startDate.slice(5)} 至 ${g.endDate.slice(5)}</span><span class="tag">主要</span>
           </div>
           <div style="display:flex;justify-content:space-between;margin-top:9px;font-size:12px;color:var(--ink-2)">
             <span>${fmtW(g.startWeight)} → ${fmtW(g.targetWeight)} ${DB.unit}</span><span>距目标 ${fmtW(rem)} ${DB.unit}</span>
           </div>
           <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:11.5px;color:var(--ink-3)">
             <span>${g.title} · 已减 ${fmtW(lost)} ${DB.unit}</span><span>详情 ›</span>
           </div>
         </div>
       </div>
     </div>
     <div class="fab" data-open-goal-sheet>${I.plus}</div>`
  );
};

/* 创建/编辑目标抽屉（点击项唤起三级滚轮与日历弹窗！） */
S["goal-create"] = function () {
  const gd = UI.goalDraft;
  return (
    S.goal() +
    `<div class="scrim" data-back></div>
     <div class="sheet" style="background:var(--app-bg)">
       <div class="sheet-hd"><div class="st">编辑阶段目标</div><span class="ic" data-back>${I.close}</span></div>
       <div class="sheet-bd" style="display:flex;flex-direction:column;gap:10px">
         <div class="card" style="margin:0;cursor:pointer" data-open-w-wheel="goalTarget">
           <div style="font-size:11px;color:var(--ink-3)">目标体重 *（点击滚轮选择）</div>
           <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:4px">
             <strong style="font-size:24px">${fmtW(gd.targetWeight)}</strong>
             <span style="font-size:12px;color:var(--ink-3)">${DB.unit} ›</span>
           </div>
         </div>
         <div style="display:flex;gap:10px">
           <div class="card" style="margin:0;flex:1;cursor:pointer" data-open-cal="goalStart">
             <div style="font-size:11px;color:var(--ink-3)">开始日期</div>
             <div style="font-size:13px;font-weight:600;margin-top:6px;display:flex;justify-content:space-between"><span>2026-11-${String(gd.startDay).padStart(2, "0")}</span>${I.cal}</div>
           </div>
           <div class="card" style="margin:0;flex:1;cursor:pointer" data-open-cal="goalEnd">
             <div style="font-size:11px;color:var(--ink-3)">结束日期</div>
             <div style="font-size:13px;font-weight:600;margin-top:6px;display:flex;justify-content:space-between"><span>2026-11-${String(gd.endDay).padStart(2, "0")}</span>${I.cal}</div>
           </div>
         </div>
         <div class="card" style="margin:0;display:flex;justify-content:space-between;align-items:center;cursor:pointer" data-open-w-wheel="goalStart">
           <span style="font-size:12.5px;color:var(--ink-2)">起始体重 *</span>
           <span style="font-size:17px;font-weight:700">${fmtW(gd.startWeight)} <small style="font-size:11.5px;color:var(--ink-3);font-weight:400">${DB.unit} ›</small></span>
         </div>
         <div class="card" style="margin:0">
           <input id="goalTitleInp" placeholder="给目标起个名字（选填）" value="${gd.title}" style="width:100%;border:none;outline:none;font-size:13px" />
         </div>
       </div>
       <div class="sheet-ft"><div class="btn-block" data-save-goal>保存目标</div></div>
     </div>`
  );
};

/* 目标双列体重滚轮三级抽屉 */
S["weight-wheel"] = function () {
  const ints = [45, 48, 50, 52, 55, 58, 60, 62, 65];
  const decs = [0, 5];
  return (
    S["goal-create"]() +
    `<div class="scrim z30" data-back></div>
     <div class="sheet z35">
       <div class="sheet-hd"><div class="st">${UI.wheelTarget === "goalTarget" ? "选择目标体重" : "选择起始体重"}</div></div>
       <div class="wheel-box">
         <div class="wheel-band"></div>
         <div class="wheel-col">${ints.map((v) => `<div class="w-item ${UI.wInt === v ? "on" : ""}" data-ww-i="${v}">${v}</div>`).join("")}</div>
         <div class="wheel-col">${decs.map((d) => `<div class="w-item ${UI.wDec === d ? "on" : ""}" data-ww-d="${d}">.${d} 公斤</div>`).join("")}</div>
       </div>
       <div class="sheet-ft" style="display:flex;gap:10px"><div class="btn-line" style="flex:1" data-back>取消</div><div class="btn-block" style="flex:1" data-confirm-ww>确定</div></div>
     </div>`
  );
};

S["goal-progress"] = function () {
  const prof = P();
  const curW = prof.records[0].weight;
  const g = prof.goal;
  const lost = +(g.startWeight - curW).toFixed(1);
  const rem = +Math.max(0, curW - g.targetWeight).toFixed(1);
  const pct = Math.min(100, Math.max(0, Math.round((lost / Math.max(0.5, g.startWeight - g.targetWeight)) * 100)));

  return (
    sbar() +
    nav("目标进度", { right: `<span class="ic" data-go="share-trend">${I.share}</span>` }) +
    `<div class="scroll" style="padding-top:10px;padding-bottom:20px">
       <div class="card">
         <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-3)"><span>本阶段 · 共 ${g.daysTotal} 天</span><span class="tag">进行中</span></div>
         <div style="font-size:18px;font-weight:700;margin-top:10px">已减 ${fmtW(lost)} <span style="font-size:12px;font-weight:400;color:var(--ink-2)">${DB.unit}，距目标 ${fmtW(rem)} ${DB.unit}</span></div>
         <div style="position:relative;height:6px;background:var(--slate-tint);border-radius:4px;margin:15px 0 10px">
           <i style="position:absolute;left:0;top:0;bottom:0;width:${pct}%;background:var(--primary);border-radius:4px"></i>
           <b style="position:absolute;left:${pct}%;top:-7px;transform:translateX(-50%);background:var(--primary);color:#fff;font-size:9px;padding:1px 6px;border-radius:99px">${pct}%</b>
         </div>
         <div style="display:flex;text-align:center;margin-top:8px">
           <div style="flex:1"><div style="font-size:10px;color:var(--ink-3)">起始体重</div><div style="font-weight:700;margin-top:3px">${fmtW(g.startWeight)}</div></div>
           <div style="flex:1"><div style="font-size:10px;color:var(--ink-3)">当前体重</div><div style="font-weight:700;margin-top:3px">${fmtW(curW)}</div></div>
           <div style="flex:1"><div style="font-size:10px;color:var(--ink-3)">目标体重</div><div style="font-weight:700;margin-top:3px">${fmtW(g.targetWeight)}</div></div>
         </div>
       </div>

       <div class="card">
         <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700"><span>本阶段趋势</span><span style="font-size:10.5px;color:var(--ink-3);font-weight:400">${g.startDate.slice(5)} ~ ${g.endDate.slice(5)}</span></div>
         <svg viewBox="0 0 320 120" style="width:100%;margin-top:6px">
           <g stroke="#eff2f6" stroke-dasharray="3 3"><line x1="14" y1="22" x2="306" y2="22"/><line x1="14" y1="60" x2="306" y2="60"/><line x1="14" y1="98" x2="306" y2="98"/></g>
           <path d="M22 26 L112 52 L202 68 L298 96" fill="none" stroke="var(--pink-line)" stroke-width="2.4" stroke-linecap="round"/>
           <circle cx="22" cy="26" r="3.5" fill="#fff" stroke="var(--pink-line)" stroke-width="2"/><circle cx="112" cy="52" r="3.5" fill="#fff" stroke="var(--pink-line)" stroke-width="2"/>
           <circle cx="202" cy="68" r="3.5" fill="#fff" stroke="var(--pink-line)" stroke-width="2"/><circle cx="298" cy="96" r="3.5" fill="#fff" stroke="var(--pink-line)" stroke-width="2"/>
         </svg>
       </div>

       <div class="card">
         <div style="font-size:12.5px;font-weight:700;margin-bottom:6px">身体变化</div>
         <div style="display:flex;font-size:10.5px;color:var(--ink-3);padding:5px 0"><span style="flex:1">指标</span><span style="width:52px;text-align:right">起始</span><span style="width:52px;text-align:right">当前</span><span style="width:60px;text-align:right">变化</span></div>
         <div style="display:flex;font-size:12px;padding:8px 0;border-top:1px solid var(--divider)"><span style="flex:1">体重（${DB.unit}）</span><span style="width:52px;text-align:right">${fmtW(g.startWeight)}</span><span style="width:52px;text-align:right">${fmtW(curW)}</span><span style="width:60px;text-align:right;font-weight:700">-${fmtW(g.startWeight - curW)} ↓</span></div>
         <div style="display:flex;font-size:12px;padding:8px 0;border-top:1px solid var(--divider)"><span style="flex:1">BMI</span><span style="width:52px;text-align:right">${calcBmi(g.startWeight)}</span><span style="width:52px;text-align:right">${calcBmi(curW)}</span><span style="width:60px;text-align:right;font-weight:700">${(calcBmi(curW) - calcBmi(g.startWeight)).toFixed(1)}</span></div>
       </div>
     </div>`
  );
};

/* 体重对比（点击底部之前/现在可轮换任意历史记录对比） */
S.compare = function () {
  const recs = P().records;
  const idxA = UI.cmpIdxA < 0 || UI.cmpIdxA >= recs.length ? recs.length - 1 : UI.cmpIdxA;
  const idxB = UI.cmpIdxB < 0 || UI.cmpIdxB >= recs.length ? 0 : UI.cmpIdxB;
  const rA = recs[idxA];
  const rB = recs[idxB];
  const diff = +(rA.weight - rB.weight).toFixed(1);

  return (
    sbar() +
    nav("体重对比", { right: `<span class="ic" data-toast="已生成对比分享海报">${I.share}</span>` }) +
    `<div class="scroll" style="padding-top:10px">
       <div class="card slate" style="text-align:center">
         <div style="font-size:11.5px;color:var(--ink-2)">${diff >= 0 ? "已减" : "变化"}</div>
         <div style="font-size:32px;font-weight:300;margin:4px 0 10px">${fmtW(Math.abs(diff))} <small style="font-size:12px">${DB.unit}</small></div>
         <div style="display:flex;align-items:center;justify-content:space-between;font-size:10.5px;color:var(--ink-2)">
           <span>之前 · ${rA.rawDate}</span>
           <span class="tag" style="background:#fff">对比结果</span>
           <span>现在 · ${rB.rawDate}</span>
         </div>
       </div>
       <div class="card p0">
         <div class="row"><strong style="width:70px">${fmtW(rA.weight)}</strong><span class="k" style="text-align:center">体重 ${diff >= 0 ? `↓ ${fmtW(diff)}` : `↑ ${fmtW(Math.abs(diff))}`}</span><strong style="width:70px;text-align:right">${fmtW(rB.weight)}</strong></div>
         <div class="row"><strong style="width:70px">${calcBmi(rA.weight)}</strong><span class="k" style="text-align:center">BMI 差值 ${(calcBmi(rB.weight) - calcBmi(rA.weight)).toFixed(1)}</span><strong style="width:70px;text-align:right">${calcBmi(rB.weight)}</strong></div>
         <div class="row"><strong style="width:70px">${rA.fat}%</strong><span class="k" style="text-align:center">体脂差值 ${(rB.fat - rA.fat).toFixed(1)}%</span><strong style="width:70px;text-align:right">${rB.fat}%</strong></div>
       </div>
       <div style="display:flex;gap:8px;margin:0 12px">
         <div class="card" style="margin:0;flex:1;cursor:pointer" data-cycle-cmp="A"><div style="font-size:10px;color:var(--ink-3)">点击切换「之前」</div><div style="font-size:12px;font-weight:700;margin-top:3px">${rA.date} ▾</div></div>
         <div class="card" style="margin:0;flex:1;cursor:pointer" data-cycle-cmp="B"><div style="font-size:10px;color:var(--ink-3)">点击切换「现在」</div><div style="font-size:12px;font-weight:700;margin-top:3px">${rB.date} ▾</div></div>
       </div>
     </div>
     <div style="padding:10px 14px 20px;background:#fff;border-top:1px solid var(--border);display:flex;gap:10px">
       <div class="btn-line" style="flex:1" data-toast="已保存对比图">保存图片</div>
       <div class="btn-block" style="flex:1" data-toast="已调起分享">分享图片</div>
     </div>`
  );
};

/* ---------- M5: 分享（无综合/对比照 + 补齐日期弹窗与6种分割线抽屉） ---------- */
function shareTop(active, isText = false) {
  const chips = [
    ["经典", "share-classic"],
    ["趋势", "share-trend"],
    ["日历", "share-cal"],
  ];
  return (
    sbar() +
    `<div class="nav">
       <span class="ic" data-back>${I.back}</span>
       <div style="flex:1;text-align:center"><div class="seg">
         <span class="${!isText ? "on" : ""}" data-go="share-classic">图片</span>
         <span class="${isText ? "on" : ""}" data-go="share-text">文字</span>
       </div></div>
       <div class="nav-r"></div>
     </div>` +
    (isText
      ? ""
      : `<div style="display:flex;gap:8px;padding:8px 14px">${chips.map((c) => `<span class="chip ${c[1] === active ? "on" : ""}" data-go="${c[1]}">${c[0]}</span>`).join("")}</div>`)
  );
}

const shareBtm = `
  <div style="padding:10px 14px 22px;background:#fff;border-top:1px solid var(--border);display:flex;gap:10px">
    <div class="btn-line" style="flex:1" data-toast="已保存高清图片到相册">保存图片</div>
    <div class="btn-block" style="flex:1" data-toast="已打开系统分享面板">分享图片</div>
  </div>`;

S["share-classic"] = function () {
  const prof = P();
  const cur = prof.records[0];
  const lost = +(prof.goal.startWeight - cur.weight).toFixed(1);
  const rem = +Math.max(0, cur.weight - prof.goal.targetWeight).toFixed(1);
  return (
    shareTop("share-classic") +
    `<div class="scroll">
       <div class="card slate" style="padding:22px 18px;text-align:center">
         <div style="font-size:11px;color:var(--ink-2)">2026.11.${cur.dayNum}</div>
         <div style="margin:14px 0 8px;color:var(--primary-mid)">${I.scale}</div>
         <div style="font-size:34px;font-weight:700;color:var(--ink-1)">${fmtW(cur.weight)} <small style="font-size:13px;font-weight:500">${DB.unit}</small></div>
         <div style="font-size:11.5px;color:var(--ink-2);margin-top:12px">总共减重 ${fmtW(lost)} ${DB.unit}，距目标 ${fmtW(rem)} ${DB.unit}</div>
         ${DB.share.showSource ? `<div style="font-size:10px;color:var(--ink-3);margin-top:10px">来自 体重日记 App</div>` : ""}
       </div>
       <div class="card" style="display:flex;justify-content:space-between;align-items:center">
         <span>显示分享来源</span><span class="sw ${DB.share.showSource ? "on" : ""}" data-tog-src><i></i></span>
       </div>
     </div>` + shareBtm
  );
};

S["share-trend"] = function () {
  return (
    shareTop("share-trend") +
    `<div class="scroll">
       <div class="card" style="padding:18px">
         <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-3)"><span>2026.11 阶段趋势</span><span>单位：${DB.unit}</span></div>
         <svg viewBox="0 0 320 120" style="width:100%;margin-top:10px">
           <path d="M22 24 L112 50 L204 66 L296 96" fill="none" stroke="var(--pink-line)" stroke-width="2.5" stroke-linecap="round"/>
           <circle cx="22" cy="24" r="3.5" fill="#fff" stroke="var(--pink-line)" stroke-width="2"/><circle cx="112" cy="50" r="3.5" fill="#fff" stroke="var(--pink-line)" stroke-width="2"/>
           <circle cx="204" cy="66" r="3.5" fill="#fff" stroke="var(--pink-line)" stroke-width="2"/><circle cx="296" cy="96" r="3.5" fill="#fff" stroke="var(--pink-line)" stroke-width="2"/>
         </svg>
       </div>
       <div class="card" style="display:flex;justify-content:space-between;align-items:center">
         <span>显示分享来源</span><span class="sw ${DB.share.showSource ? "on" : ""}" data-tog-src><i></i></span>
       </div>
     </div>` + shareBtm
  );
};

S["share-cal"] = function () {
  const checked = new Set(P().records.map((r) => r.dayNum));
  let cells = "";
  for (let i = 0; i < 6; i++) cells += `<div></div>`;
  for (let d = 1; d <= 30; d++) {
    const on = checked.has(d);
    cells += `<div style="height:34px;display:flex;align-items:center;justify-content:center">
      <span style="width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11.5px;${on ? "background:var(--pink-bg);color:var(--pink-ink);font-weight:700" : "color:var(--ink-2)"}">${d}</span>
    </div>`;
  }
  return (
    shareTop("share-cal") +
    `<div class="scroll">
       <div class="card" style="padding:16px">
         <div style="font-weight:700;font-size:13px;margin-bottom:8px">2026.11 打卡日历（已打卡 ${checked.size} 天）</div>
         <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:10px;color:var(--ink-3);margin-bottom:4px"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>
         <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">${cells}</div>
       </div>
       <div class="card" style="display:flex;justify-content:space-between;align-items:center">
         <span>显示分享来源</span><span class="sw ${DB.share.showSource ? "on" : ""}" data-tog-src><i></i></span>
       </div>
     </div>` + shareBtm
  );
};

S["share-text"] = function () {
  const prof = P();
  const sDay = DB.share.shareDay;
  const rec = prof.records.find((r) => r.dayNum === sDay) || prof.records[0];
  const dayFoods = prof.foodLogs.filter((f) => (f.dayNum || 28) === sDay);
  const foodSum = dayFoods.reduce((a, b) => a + b.kcal, 0);
  const wMap = { short: 88, mid: 128, long: 176 };
  const sep = `<div style="margin:9px 0"><span class="sline ${DB.share.lineStyle}" style="width:${wMap[DB.share.lineLen] || 176}px"></span></div>`;
  const lineName = (LINE_STYLES.find((x) => x[0] === DB.share.lineStyle) || ["", "极简"])[1];

  return (
    shareTop("share-text", true) +
    `<div class="scroll" style="padding-top:10px">
       <div class="card" style="line-height:1.9;font-size:12.5px">
         <div style="font-weight:700">📅 2026.11.${String(sDay).padStart(2, "0")}</div>
         <div style="color:var(--ink-3);font-size:11.5px">已记录 ${prof.records.length} 天 ✅</div>
         ${sep}
         <div>初始体重：${fmtW(prof.goal.startWeight)} ${DB.unit}</div>
         <div>目标体重：${fmtW(prof.goal.targetWeight)} ${DB.unit}</div>
         <div>累计变化：-${fmtW(prof.goal.startWeight - rec.weight)} ${DB.unit}</div>
         ${sep}
         <div>✨ 当日体重：<strong>${fmtW(rec.weight)} ${DB.unit}</strong></div>
         ${DB.share.showDiet ? `<div>🍽️ 当日饮食：${dayFoods.length ? `${dayFoods.map((x) => x.name).join("、")} (${foodSum.toFixed(1)} kcal)` : "暂未记录餐食"}</div>` : ""}
         <div style="color:var(--primary-mid);margin-top:6px">#体重日记 #健康记录</div>
       </div>
       <div class="card p0">
         <div class="row" data-tog-diet><span class="k">显示饮食/运动/喝水</span><span class="sw ${DB.share.showDiet ? "on" : ""}"><i></i></span></div>
         <div class="row" data-open-cal="shareDay"><span class="k">日期选择</span><span class="v">2026.11.${String(sDay).padStart(2, "0")} ▾</span></div>
         <div class="row" data-go="share-line"><span class="k">分割线样式</span><span class="v">${lineName} ▾</span></div>
         <div class="row"><span class="k">分割线长度</span>
           <div style="display:flex;gap:6px">
             ${[["short", "短"], ["mid", "中"], ["long", "长"]].map((it) => `<span class="chip sm ${DB.share.lineLen === it[0] ? "on" : ""}" data-pick-len="${it[0]}">${it[1]}</span>`).join("")}
           </div>
         </div>
         <div class="row" data-tog-src><span class="k">显示分享来源</span><span class="sw ${DB.share.showSource ? "on" : ""}"><i></i></span></div>
       </div>
     </div>
     <div style="padding:10px 10px 22px;background:#fff;border-top:1px solid var(--border);display:flex;gap:8px">
       <div class="btn-line" style="flex:1;padding:10px 4px;font-size:12px" data-copy-txt>复制文本</div>
       <div class="btn-block" style="flex:1.2;padding:10px 4px;font-size:12px" data-go="share-text-img">生成饮食体重长图</div>
     </div>`
  );
};

S["share-line"] = function () {
  return (
    S["share-text"]() +
    `<div class="scrim" data-back></div>
     <div class="sheet">
       <div class="sheet-hd"><div class="st">选择分割线样式</div><span class="ic" data-back>${I.close}</span></div>
       <div class="sheet-bd" style="padding-bottom:24px">
         ${LINE_STYLES.map((ls) => `<div class="row" data-pick-line="${ls[0]}"><span class="k" style="font-weight:${DB.share.lineStyle === ls[0] ? "700" : "400"}">${ls[1]}</span><span class="sline ${ls[0]}" style="width:110px"></span><span style="width:20px;text-align:right;color:var(--primary)">${DB.share.lineStyle === ls[0] ? "✓" : ""}</span></div>`).join("")}
       </div>
     </div>`
  );
};

S["share-text-img"] = function () {
  const prof = P();
  const sDay = DB.share.shareDay;
  const cur = prof.records.find((r) => r.dayNum === sDay) || prof.records[0];
  const dayFoods = prof.foodLogs.filter((f) => (f.dayNum || 28) === sDay);
  const kcalSum = dayFoods.reduce((a, b) => a + b.kcal, 0);
  const cSum = dayFoods.reduce((a, b) => a + b.carbs, 0);
  const pSum = dayFoods.reduce((a, b) => a + b.protein, 0);
  const fSum = dayFoods.reduce((a, b) => a + b.fat, 0);

  return (
    sbar() +
    nav("分享长图预览") +
    `<div class="scroll" style="padding:14px">
       <div class="card" style="margin:0;padding:18px">
         <div style="display:flex;justify-content:space-between;align-items:center"><span class="tag">体重日记</span><span style="font-size:11px;color:var(--ink-3)">2026.11.${String(sDay).padStart(2, "0")}</span></div>
         <div style="border-top:1px solid var(--divider);margin:14px 0"></div>
         <div style="display:flex;text-align:center">
           <div style="flex:1"><div style="font-size:17px;font-weight:700">${fmtW(cur.weight)}</div><div style="font-size:10px;color:var(--ink-3);margin-top:3px">当日(${DB.unit})</div></div>
           <div style="flex:1"><div style="font-size:17px;font-weight:700">-${fmtW(prof.goal.startWeight - cur.weight)}</div><div style="font-size:10px;color:var(--ink-3);margin-top:3px">累计已减</div></div>
           <div style="flex:1"><div style="font-size:17px;font-weight:700">${prof.records.length}</div><div style="font-size:10px;color:var(--ink-3);margin-top:3px">打卡天数</div></div>
         </div>
         <div style="border-top:1px solid var(--divider);margin:14px 0"></div>
         <div style="display:flex;align-items:center;gap:16px">
           <div style="width:88px;height:88px;border-radius:50%;border:5px solid var(--pink-bg);display:flex;flex-direction:column;align-items:center;justify-content:center">
             <span style="font-size:9.5px;color:var(--ink-3)">本日摄入</span>
             <strong style="font-size:18px;color:var(--pink-ink)">${kcalSum.toFixed(0)}</strong>
             <span style="font-size:9px;color:var(--ink-3)">kcal</span>
           </div>
           <div style="flex:1;font-size:11.5px;display:flex;flex-direction:column;gap:6px">
             <div style="display:flex;justify-content:space-between"><span>碳水</span><b>${cSum.toFixed(1)}g</b></div>
             <div style="display:flex;justify-content:space-between"><span>蛋白质</span><b>${pSum.toFixed(1)}g</b></div>
             <div style="display:flex;justify-content:space-between"><span>脂肪</span><b>${fSum.toFixed(1)}g</b></div>
           </div>
         </div>
       </div>
     </div>` + shareBtm
  );
};

/* ---------- M4: 拍照识别食物（免费不限次 · 四屏流转 + 新增/回看改删双态闭环） ---------- */
S["cam-01"] = function () {
  const f = curFood();
  return (
    sbar() +
    nav("拍照识别", {
      right: `<span class="ic" style="color:${UI.flashOn ? "#f59e0b" : "var(--ink-2)"}" data-tog-flash>${I.flash}</span>`,
    }) +
    `<div style="flex:1;display:flex;flex-direction:column;background:#fff">
       <div class="cam-dark-vf" data-shutter title="点击快门免费不限次识别">
         <span class="vf-b tl"></span><span class="vf-b tr"></span><span class="vf-b bl"></span><span class="vf-b br"></span>
         <div class="vf-reticle">
           ${foodThumbHTML(76)}
           <span style="font-size:10px;opacity:0.85">${UI.uploadedImg ? "已选相册图片" : f.name}</span>
         </div>
       </div>
       <div class="cam-ctrl-area">
         <div class="cam-hint">将食物对准取景框，轻触快门（免费不限次识别）</div>
         <div class="cam-modes">
           ${["拍照", "扫码", "识图"].map((m) => `<span class="cam-m ${UI.camMode === m ? "on" : ""}" data-cam-mode="${m}">${m}</span>`).join("")}
         </div>
         <div class="cam-shutter-row">
           <div class="ic" style="width:42px;height:42px;border:1px solid var(--border);border-radius:10px" data-pick-photo title="从相册选图">${I.image}</div>
           <div class="shutter-btn" data-shutter><i></i></div>
           <div class="ic" style="width:42px;height:42px;border:1px solid var(--border);border-radius:50%" data-next-food title="切换取景食材">${I.flip}</div>
         </div>
       </div>
     </div>
     ${tabbar("camera")}`
  );
};

S["cam-02"] = function () {
  return (
    S["cam-01"]() +
    `<div class="scrim" style="display:flex;flex-direction:column">
       <div style="padding:52px 18px 0"><span class="ic" style="color:#fff;background:rgba(255,255,255,0.16);border-radius:50%" data-cancel-cam>${I.close}</span></div>
       <div style="margin:auto;width:276px;background:#fff;border-radius:20px;padding:18px;text-align:center;box-shadow:0 20px 46px rgba(0,0,0,0.3)">
         <div style="height:210px;background:var(--app-bg);border-radius:12px;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center">
           ${foodThumbHTML(130)}
           <div class="scan-beam"></div>
         </div>
         <div style="height:5px;background:var(--slate-tint);border-radius:99px;margin-top:16px;overflow:hidden"><div style="height:100%;width:78%;background:var(--primary);border-radius:99px"></div></div>
         <div style="font-size:13px;font-weight:700;margin-top:11px">正在扫描食材</div>
       </div>
     </div>`
  );
};

S["cam-03"] = function () {
  return (
    sbar() +
    nav("AI 识别中") +
    `<div style="flex:1;display:flex;flex-direction:column">
       <div class="ai-grid-canvas">
         ${foodThumbHTML(145)}
         <span class="ai-dot" style="left:38%;top:58%"></span>
         <span class="ai-dot" style="left:62%;top:45%;animation-delay:.35s"></span>
       </div>
       <div class="card" style="margin-top:auto;margin-bottom:22px;display:flex;align-items:center;gap:12px">
         <div style="width:42px;height:42px;border-radius:10px;background:var(--slate-tint);display:flex;align-items:center;justify-content:center;font-size:20px">🤖</div>
         <div style="font-size:12.5px;color:var(--ink-1);font-weight:600">扫描食材特征，匹配营养参数数据..</div>
       </div>
     </div>`
  );
};

S["cam-04"] = function () {
  const f = curFood();
  const m = UI.foodPortion;
  const g = Math.round(f.grams * m);
  const kcal = +(f.kcal * m).toFixed(1);
  const dispE = UI.useKj ? +(kcal * 4.184).toFixed(1) : kcal;
  const pTxt = m === 1 ? "全部" : m === 0.5 ? "半份" : `${m}份`;
  const isEdit = UI.editingFoodId !== null;

  return (
    sbar() +
    nav("食物信息", {
      right: `<span class="ic" style="color:${UI.favFood ? "#f59e0b" : "var(--ink-2)"}" data-tog-fav>${I.star}</span><span class="ic" data-toast="AI免费不限次识别 · 1 kcal = 4.184 kJ">${I.help}</span>`,
    }) +
    `<div class="scroll" style="padding-top:10px;padding-bottom:14px">
       <div class="card" style="display:flex;align-items:center;gap:12px">
         <div style="width:52px;height:52px;border-radius:10px;background:var(--app-bg);display:flex;align-items:center;justify-content:center;overflow:hidden">${foodThumbHTML(48, f.img || null)}</div>
         <div style="flex:1">
           <div style="font-size:15.5px;font-weight:700;display:flex;align-items:center;gap:6px;cursor:pointer" data-go="food-fix">
             <span>${f.name}</span><span style="color:var(--ink-3)">${I.edit}</span>
           </div>
           <div style="font-size:12px;color:var(--ink-3);margin-top:3px">${g}g</div>
         </div>
       </div>

       <div class="card">
         <div style="display:flex;align-items:center;gap:16px">
           <div style="width:90px;height:90px;border-radius:50%;border:6px solid var(--slate-tint);border-top-color:var(--primary);border-right-color:var(--pink-line);display:flex;flex-direction:column;align-items:center;justify-content:center;flex:0 0 auto">
             <strong style="font-size:18px">${dispE}</strong>
             <span style="font-size:10px;color:var(--ink-3)">${UI.useKj ? "kJ" : "kcal"}</span>
           </div>
           <div style="flex:1;display:flex;flex-direction:column;gap:7px;font-size:12.5px">
             <div style="display:flex;justify-content:space-between"><span style="color:var(--ink-2)">▢ 碳水</span><strong>${(f.carbs * m).toFixed(2)}g</strong></div>
             <div style="display:flex;justify-content:space-between"><span style="color:var(--ink-2)">▢ 蛋白质</span><strong>${(f.protein * m).toFixed(2)}g</strong></div>
             <div style="display:flex;justify-content:space-between"><span style="color:var(--ink-2)">▢ 脂肪</span><strong>${(f.fat * m).toFixed(2)}g</strong></div>
           </div>
         </div>
         <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:10px;border-top:1px dashed var(--border)">
           <span style="font-size:11.5px;color:var(--ink-2);text-decoration:underline;cursor:pointer" data-tog-kj>${UI.useKj ? "切换千卡 ⇄" : "切换千焦 ⇄"}</span>
           <span class="chip sm" data-go="food-elem">元素分析 ›</span>
         </div>
       </div>

       <div class="card slate">
         <div style="font-weight:700;font-size:13px;margin-bottom:6px">分析</div>
         <div style="font-size:12px;color:var(--ink-2);line-height:1.65">${f.analysis}</div>
       </div>
     </div>

     <div style="background:#fff;border-top:1px solid var(--border);border-radius:18px 18px 0 0;padding:12px 12px 22px">
       <div style="display:flex;gap:6px;margin-bottom:10px">
         <div class="chip" style="flex:1.5;justify-content:center;border-radius:9px" data-open-cal="foodDay">${I.cal} 11月${UI.foodDayNum}日 ${UI.foodTimeStr} ▾</div>
         <div class="chip" style="flex:0.9;justify-content:center;border-radius:9px" data-cycle-fmeal>${UI.foodMealType} ▾</div>
         <div class="chip" style="flex:0.9;justify-content:center;border-radius:9px" data-cycle-fport>${pTxt} ▾</div>
       </div>
       <div style="display:flex;gap:10px">
         ${
           isEdit
             ? `<div class="btn-danger-line" style="flex:0.85" data-del-food="${UI.editingFoodId}">删除该餐</div>
                <div class="btn-block" style="flex:1.25" data-record-food>保存修改</div>`
             : `<div class="btn-line" style="flex:0.85" data-go="food-fix">✎ 修正食物</div>
                <div class="btn-block" style="flex:1.25" data-record-food>记录食物</div>`
         }
       </div>
     </div>`
  );
};

S["food-elem"] = function () {
  const f = curFood();
  const m = UI.foodPortion;
  return (
    S["cam-04"]() +
    `<div class="scrim" data-back></div>
     <div class="sheet">
       <div class="sheet-hd"><div class="st">${f.name} · 元素分析明细</div><span class="ic" data-back>${I.close}</span></div>
       <div class="sheet-bd" style="padding-bottom:24px">
         <div class="row"><span class="k">能量</span><span class="v">${(f.kcal * m).toFixed(1)} kcal (${(f.kcal * m * 4.184).toFixed(1)} kJ)</span></div>
         <div class="row"><span class="k">碳水化合物</span><span class="v">${(f.carbs * m).toFixed(2)} g</span></div>
         <div class="row"><span class="k">蛋白质</span><span class="v">${(f.protein * m).toFixed(2)} g</span></div>
         <div class="row"><span class="k">脂肪</span><span class="v">${(f.fat * m).toFixed(2)} g</span></div>
         <div class="row"><span class="k">膳食纤维</span><span class="v">${((f.fiber || 1.2) * m).toFixed(1)} g</span></div>
         <div class="row"><span class="k">钠</span><span class="v">${Math.round((f.sodium || 110) * m)} mg</span></div>
       </div>
     </div>`
  );
};

S["food-fix"] = function () {
  const f = curFood();
  return (
    S["cam-04"]() +
    `<div class="scrim z30" data-back></div>
     <div class="modal">
       <div class="mt">修正食物信息</div>
       <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px">
         <input id="fixFoodName" value="${f.name}" style="padding:9px 11px;border:1px solid var(--border);border-radius:9px" />
         <div style="display:flex;gap:8px">
           <input id="fixFoodGrams" type="number" value="${f.grams}" placeholder="克重g" style="flex:1;padding:9px;border:1px solid var(--border);border-radius:9px" />
           <input id="fixFoodKcal" type="number" step="0.1" value="${f.kcal}" placeholder="kcal" style="flex:1;padding:9px;border:1px solid var(--border);border-radius:9px" />
         </div>
       </div>
       <div style="display:flex;gap:10px"><div class="btn-line" style="flex:1" data-back>取消</div><div class="btn-block" style="flex:1" data-save-food-fix>确定</div></div>
     </div>`
  );
};

/* ---------- M6: 「我的」主界面 + 二级分流理顺的 14 项子能力 ---------- */
S.profile = function () {
  const prof = P();
  const lost = +(prof.goal.startWeight - prof.records[0].weight).toFixed(1);
  const menuRows = [
    ["my-gallery", "图片库", I.image, prof.foodLogs.length ? `${prof.foodLogs.length}张` : ""],
    ["my-sec-hub", "密码与桌面图标", I.lock, DB.pinEnabled ? "已设锁" : ""],
    ["my-skins", "皮肤与配色", I.grid, "12色"],
    ["my-export", "导出与导入", I.save, ""],
    ["my-remind", "提醒设置", I.bell, ""],
    ["my-scale-set", "称重设置", I.scale, DB.unit],
    ["my-period", "生理期管理", I.heart, "开启"],
    ["my-calorie", "热量工具", I.flame, `${calcDailyKcal()}千卡`],
    ["my-widgets", "小组件", I.grid, ""],
    ["", "联系客服", I.user, "在线"],
    ["share-classic", "推荐给好友", I.share, ""],
    ["my-feedback", "意见反馈", I.edit, ""],
    ["", "苹果同步", I.heart, DB.appleSync ? "已开启" : "关闭"],
    ["my-more", "更多设置", I.more, "V1.0"],
  ];

  return `
    <div class="my-dark-header">
      ${sbar(true)}
      <div class="my-top-bar"><h2>我的</h2><span class="ic" style="color:#fff" data-go="my-edit">${I.qr}</span></div>
      <div class="my-user-row" data-go="my-edit">
        <div class="my-avatar">${I.user}</div>
        <div style="flex:1">
          <div style="font-size:16px;font-weight:700">${prof.name}</div>
          <div style="font-size:11.5px;opacity:0.78;margin-top:3px">已记录 ${prof.records.length} 笔体重 · AI 识食免费不限次</div>
        </div>
        <span style="opacity:0.7">›</span>
      </div>
      <div class="my-quick-3">
        <div data-go="body">${I.body}<span>身体档案</span></div>
        <div data-go="goal">${I.target}<span>目标管理</span></div>
        <div data-go="compare">${I.vs}<span>体重对比</span></div>
      </div>
    </div>

    <div class="scroll" style="padding-bottom:80px">
      <div class="vip-pink-banner" data-tog-vip>
        <div>
          <div style="font-size:13.5px;font-weight:700;color:var(--pink-ink)">${DB.vip ? "👑 体重日记会员已开通" : "体重日记会员"}</div>
          <div style="font-size:11px;color:var(--pink-ink);opacity:0.8;margin-top:2px">解锁多端云备份、个性主题皮肤与小组件特权</div>
        </div>
        <span class="vip-btn">${DB.vip ? "使用中" : "立即开通"}</span>
      </div>
      <div class="card p0">
        ${menuRows
          .map(
            (m) => `
          <div class="row" ${m[0] ? `data-go="${m[0]}"` : m[1] === "苹果同步" ? "data-tog-apple" : `data-toast="客服在线时间 09:00-21:00"`}>
            <span class="rk-ic">${m[2]}</span><span class="k">${m[1]}</span><span class="v">${m[3]}</span><span class="chev">›</span>
          </div>`
          )
          .join("")}
      </div>
    </div>
    ${tabbar("profile")}`;
};

S["my-edit"] = function () {
  const prof = P();
  return (
    sbar() +
    nav("编辑个人资料") +
    `<div class="scroll" style="padding-top:14px">
       <div style="display:flex;justify-content:center;margin-bottom:14px"><div style="width:68px;height:68px;border-radius:50%;background:var(--slate-tint);display:flex;align-items:center;justify-content:center">${I.user}</div></div>
       <div class="card p0">
         <div class="row" data-go="roles"><span class="k">当前角色</span><span class="v">${prof.name}</span><span class="chev">›</span></div>
         <div class="row" data-go="pick-gender"><span class="k">性别</span><span class="v">${prof.gender}</span><span class="chev">›</span></div>
         <div class="row" data-go="pick-birth"><span class="k">生日</span><span class="v">${prof.birth}</span><span class="chev">›</span></div>
         <div class="row" data-go="pick-height"><span class="k">身高</span><span class="v">${prof.heightCm} cm</span><span class="chev">›</span></div>
         <div class="row" data-toast="微信账号已绑定"><span class="k">账号绑定</span><span class="v">已绑定微信</span><span class="chev">›</span></div>
       </div>
     </div>`
  );
};

/* 图片库（与拍照识食归档打通，点饮食照片可回看 04 食物详情！） */
S["my-gallery"] = function () {
  const tabs = ["全部", "身材", "饮食"];
  const foods = DB.galleryTab === "身材" ? [] : P().foodLogs;
  return (
    sbar() +
    nav("图片库") +
    `<div style="display:flex;gap:8px;padding:10px 14px">
       ${tabs.map((t) => `<span class="chip ${DB.galleryTab === t ? "on" : ""}" data-gal-tab="${t}">${t}</span>`).join("")}
     </div>
     <div class="scroll" style="padding:10px 12px">
       ${
         foods.length
           ? `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
                ${foods
                  .map(
                    (f) => `
                  <div class="card" data-reopen-food="${f.id}" style="margin:0;padding:8px;text-align:center;cursor:pointer">
                    <div style="height:68px;background:var(--app-bg);border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden">
                      ${f.img ? `<img src="${f.img}" style="width:100%;height:100%;object-fit:cover"/>` : "🥐"}
                    </div>
                    <div style="font-size:11px;font-weight:600;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.name}</div>
                    <div style="font-size:10px;color:var(--pink-ink)">${f.kcal} kcal</div>
                  </div>`
                  )
                  .join("")}
              </div>`
           : `<div style="height:320px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--ink-3)">
                <div style="width:72px;height:72px;border-radius:20px;background:var(--slate-tint);display:flex;align-items:center;justify-content:center">${I.image}</div>
                <div style="font-size:12.5px;margin-top:10px">暂无图片，去「拍照」识别餐食会自动归档到这里</div>
              </div>`
       }
     </div>
     <div style="padding:12px 14px 24px;background:#fff;border-top:1px solid var(--border)">
       <div class="btn-block" data-tab="cam-01">去拍照识食</div>
     </div>`
  );
};

/* 密码与桌面图标 —— 理顺后的二级分流页（不再把换图标塞进锁屏键盘！） */
S["my-sec-hub"] = function () {
  return (
    sbar() +
    nav("密码与桌面图标") +
    `<div class="scroll" style="padding-top:10px">
       <div class="card p0">
         <div class="row" data-go="my-pin">
           <span class="rk-ic">${I.lock}</span>
           <span class="k">启动 4 位 PIN 密码锁</span>
           <span class="v">${DB.pinEnabled ? "已开启" : "去设置"}</span>
           <span class="chev">›</span>
         </div>
         <div class="row" data-go="my-icons">
           <span class="rk-ic">${I.grid}</span>
           <span class="k">更换桌面图标（6 款）</span>
           <span class="v">切换样式</span>
           <span class="chev">›</span>
         </div>
       </div>
     </div>`
  );
};

/* 纯净版全屏深黛蓝密码锁 */
S["my-pin"] = function () {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];
  return `
    <div class="pin-screen">
      <div style="width:100%;display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
        <span style="cursor:pointer;font-size:13px;opacity:0.85" data-back>‹ 返回</span>
        ${DB.pinEnabled ? `<span style="font-size:12px;opacity:0.8;cursor:pointer" data-disable-pin>关闭密码锁</span>` : ""}
      </div>
      <div style="font-size:20px;font-weight:700;margin-top:8px">${DB.pinEnabled ? "请输入密码验证" : "请设置 4 位数字密码"}</div>
      <div style="font-size:12px;opacity:0.75;margin-top:6px">保护你的体重与饮食隐私数据</div>
      <div class="pin-dots">${[0, 1, 2, 3].map((i) => `<i class="${UI.pinBuf.length > i ? "filled" : ""}"></i>`).join("")}</div>
      <div class="pin-pad">
        ${keys.map((k) => (k === "" ? `<div></div>` : `<div class="pin-key" data-pin-key="${k}">${k}</div>`)).join("")}
      </div>
      <div style="margin-top:auto;display:flex;gap:40px;font-size:12.5px;opacity:0.8">
        <span style="cursor:pointer" data-back>取消</span>
        <span style="cursor:pointer" data-toast="输入任意 4 位数字即可完成设置">密码说明</span>
      </div>
    </div>`;
};

S["my-icons"] = function () {
  const allIcons = [
    ["经典深蓝", "#243747", "⚖️", "简约"],
    ["极简纯白", "#ffffff", "55.0", "简约"],
    ["静谧夜空", "#324960", "🌙", "简约"],
    ["柔雾樱粉", "#f8e5eb", "🌸", "可爱"],
    ["薄荷青芽", "#5eb7a6", "🌱", "可爱"],
    ["治愈小熊", "#fff3e6", "🧸", "可爱"],
  ];
  const list = DB.iconFilter === "全部" ? allIcons : allIcons.filter((x) => x[3] === DB.iconFilter);

  return (
    sbar() +
    nav("更换桌面图标") +
    `<div style="display:flex;gap:8px;padding:10px 14px">
       ${["全部", "简约", "可爱"].map((f) => `<span class="chip ${DB.iconFilter === f ? "on" : ""}" data-icon-flt="${f}">${f}</span>`).join("")}
     </div>
     <div class="scroll" style="padding:4px 12px 20px">
       <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
         ${list
           .map((ic, idx) => {
             const on = DB.activeIconIdx === idx;
             const darkTxt = ic[1] === "#ffffff" || ic[1] === "#f8e5eb" || ic[1] === "#fff3e6";
             return `<div class="card" data-pick-icon="${idx}" style="margin:0;text-align:center;cursor:pointer;border-width:2px;border-color:${on ? "var(--pink-line)" : "var(--border)"}">
               <div style="width:58px;height:58px;border-radius:15px;margin:6px auto 10px;background:${ic[1]};color:${darkTxt ? "var(--ink-1)" : "#fff"};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;border:1px solid var(--border)">${ic[2]}</div>
               <div style="font-size:12px;font-weight:600">${ic[0]}</div>
             </div>`;
           })
           .join("")}
       </div>
     </div>`
  );
};

S["my-skins"] = function () {
  return (
    sbar() +
    nav("皮肤与配色") +
    `<div style="text-align:center;padding:10px 0 6px"><div class="seg"><span class="on">纯色</span><span data-toast="全部12款高保真配色均可点击实时切换">主题</span></div></div>
     <div class="scroll" style="padding-top:6px">
       <div class="card">
         <div style="border-radius:14px;padding:18px;background:var(--primary-grad);color:#fff;text-align:center">
           <div style="font-size:11px;opacity:0.8">实时配色预览</div>
           <div style="font-size:32px;font-weight:300;margin-top:4px">${fmtW(P().records[0].weight)} <small style="font-size:12px">${DB.unit}</small></div>
         </div>
         <div class="swatch-grid-12">
           ${SKIN_SWATCHES.map((s) => `<div class="sw-cell" style="background:${s.hex}" data-set-skin="${s.hex}|${s.mid}" title="${s.name}">${DB.skinHex === s.hex ? "✓" : ""}</div>`).join("")}
         </div>
       </div>
     </div>
     <div style="padding:10px 14px 24px;background:#fff;border-top:1px solid var(--border);display:flex;gap:10px">
       <div class="btn-line" style="flex:0.7" data-set-skin="#243747|#284b5f">恢复默认</div>
       <div class="btn-block" style="flex:1.3" data-back>保存配色</div>
     </div>`
  );
};

function exportImportBase(isImport = false) {
  return (
    sbar() +
    nav("导出与导入") +
    `<div style="text-align:center;padding:10px 0"><div class="seg">
       <span class="${!isImport ? "on" : ""}" data-go="my-export">导出</span>
       <span class="${isImport ? "on" : ""}" data-go="my-import">导入</span>
     </div></div>` +
    (!isImport
      ? `<div class="scroll">
           <div class="card"><div style="font-size:12px;color:var(--ink-3);margin-bottom:8px">时间范围</div><div style="display:flex;gap:8px"><span class="chip">近一月</span><span class="chip">近三月</span><span class="chip on">全部</span></div></div>
           <div class="card p0">
             <div class="row"><span class="k">体重与体脂记录 (${P().records.length}条)</span><span class="tag">已选</span></div>
             <div class="row"><span class="k">AI 拍照饮食记录 (${P().foodLogs.length}条)</span><span class="tag">已选</span></div>
           </div>
         </div>
         <div style="padding:10px 14px 24px;background:#fff;border-top:1px solid var(--border)"><div class="btn-block" data-do-export>立即导出 CSV</div></div>`
      : `<div class="scroll">
           <div class="card" style="text-align:center;padding:28px 16px;border-style:dashed;cursor:pointer" data-do-import>
             <div style="font-size:28px;margin-bottom:8px">📂</div>
             <div style="font-weight:700">点击选择备份文件 (.csv)</div>
             <div style="font-size:11.5px;color:var(--ink-3);margin-top:5px">支持导入历史体重与饮食备份文件</div>
           </div>
         </div>
         <div style="padding:10px 14px 24px;background:#fff;border-top:1px solid var(--border)"><div class="btn-block" data-do-import>选择文件导入</div></div>`)
  );
}
S["my-export"] = () => exportImportBase(false);
S["my-import"] = () => exportImportBase(true);

S["my-remind"] = function () {
  return (
    sbar() +
    nav("提醒管理") +
    `<div class="scroll" style="padding-top:10px">
       ${DB.reminders.map((r) => `<div class="card" style="display:flex;justify-content:space-between;align-items:center"><div><div style="font-size:18px;font-weight:700">${r.time}</div><div style="font-size:12px;color:var(--ink-2);margin-top:2px">${r.name} · 每天</div></div><span class="sw ${r.on ? "on" : ""}" data-tog-rem="${r.id}"><i></i></span></div>`).join("")}
     </div>
     <div style="padding:10px 14px 24px;background:#fff;border-top:1px solid var(--border)"><div class="btn-block" data-toast="提醒设置已保存">保存</div></div>`
  );
};

S["my-scale-set"] = function () {
  return (
    sbar() +
    nav("称重设置") +
    `<div class="scroll" style="padding-top:10px">
       <div class="card p0">
         <div class="row" data-toggle-unit><span class="k">体重单位</span><span class="v">${DB.unit} ›</span></div>
         <div class="row" data-tog-eunit><span class="k">热量单位</span><span class="v">${DB.energyUnit} ›</span></div>
         <div class="row" data-tog-homebmi><span class="k">首页显示 BMI 与体脂</span><span class="sw ${DB.showBmiOnHome ? "on" : ""}"><i></i></span></div>
         <div class="row" data-tog-dec><span class="k">小数点位数</span><span class="v">${DB.decimals} 位小数 ›</span></div>
       </div>
     </div>`
  );
};

S["my-period"] = function () {
  return (
    sbar() +
    nav("生理期管理") +
    `<div class="scroll" style="padding-top:10px">
       <div class="card pink">
         <div style="display:flex;justify-content:space-between;align-items:center"><strong style="color:var(--pink-ink);font-size:14.5px">🌸 生理期记录已开启</strong><span class="tag" style="background:#fff;color:var(--pink-ink)">安全期</span></div>
         <div style="font-size:11.5px;color:var(--pink-ink);opacity:0.85;margin-top:6px">距离下次预计经期还有 11 天</div>
         <div style="height:6px;background:#fff;border-radius:99px;margin-top:12px;overflow:hidden"><div style="height:100%;width:62%;background:var(--pink-line);border-radius:99px"></div></div>
       </div>
       <div class="card p0">
         <div class="row"><span class="k">经期长度</span><span class="v">${DB.periodLen} 天 ›</span></div>
         <div class="row"><span class="k">周期长度</span><span class="v">${DB.cycleLen} 天 ›</span></div>
         <div class="row" data-tog-ptip><span class="k">经期水肿体重波动温和提示</span><span class="sw ${DB.periodTipOn ? "on" : ""}"><i></i></span></div>
       </div>
     </div>`
  );
};

S["my-calorie"] = function () {
  const curW = P().records[0].weight;
  const bmr = calcBmr(curW);
  const recKcal = calcDailyKcal();
  const actName = DB.activityFactor <= 1.25 ? "久坐办公" : DB.activityFactor <= 1.4 ? "轻度活动" : "中度运动";
  const goalName = DB.dietGoalOffset < 0 ? "减脂" : DB.dietGoalOffset === 0 ? "维持体重" : "增肌";

  return (
    sbar() +
    nav("热量工具") +
    `<div class="scroll" style="padding-top:10px">
       <div class="card p0">
         <div class="row"><span class="k">当前 BMI</span><span class="v">${calcBmi(curW)}</span></div>
         <div class="row"><span class="k">基础代谢 (BMR)</span><span class="v">${bmr} 千卡</span></div>
         <div class="row" data-cycle-act><span class="k">日常活动水平</span><span class="v">${actName} ›</span></div>
         <div class="row" data-cycle-dgoal><span class="k">饮食目标（联动拍照识食分析）</span><span class="v">${goalName} ›</span></div>
       </div>
       <div class="card slate" style="text-align:center;padding:20px">
         <div style="font-size:12px;color:var(--ink-2)">每日推荐热量摄入</div>
         <div style="font-size:32px;font-weight:800;color:var(--primary);margin-top:6px">${recKcal} <small style="font-size:13px;font-weight:500">千卡</small></div>
       </div>
     </div>`
  );
};

S["my-widgets"] = function () {
  const curW = fmtW(P().records[0].weight);
  return (
    sbar() +
    nav("小组件") +
    `<div style="text-align:center;padding:10px 0"><div class="seg">
       <span class="${DB.widgetTab === "桌面" ? "on" : ""}" data-wtab="桌面">桌面</span>
       <span class="${DB.widgetTab === "锁屏" ? "on" : ""}" data-wtab="锁屏">锁屏</span>
     </div></div>
     <div class="scroll">
       <div class="card" style="background:var(--primary-grad);color:#fff;padding:18px">
         <div style="font-size:11px;opacity:0.8">今日体重 · ${DB.widgetSize}</div>
         <div style="font-size:30px;font-weight:700;margin-top:6px">${curW} <small style="font-size:12px;font-weight:400">${DB.unit}</small></div>
       </div>
       <div class="card slate" style="padding:16px">
         <div style="font-size:11px;color:var(--ink-2)">清爽浅色组件 · ${DB.widgetSize}</div>
         <div style="font-size:26px;font-weight:700;color:var(--ink-1);margin-top:4px">${curW} ${DB.unit}</div>
       </div>
       <div class="card">
         <div style="font-size:12px;color:var(--ink-3);margin-bottom:8px">组件尺寸</div>
         <div style="display:flex;gap:8px">${["2×2", "2×4", "4×2", "4×4"].map((sz) => `<span class="chip ${DB.widgetSize === sz ? "on" : ""}" data-wsize="${sz}">${sz}</span>`).join("")}</div>
       </div>
     </div>`
  );
};

S["my-feedback"] = function () {
  return (
    sbar() +
    nav("意见反馈") +
    `<div class="scroll" style="padding-top:12px">
       <div class="card"><textarea rows="5" placeholder="告诉我们你的体验建议或遇到的问题..." style="width:100%;border:none;outline:none;resize:none;font-size:13px"></textarea></div>
       <div style="padding:0 12px"><div class="btn-block" data-submit-fb>提交反馈</div></div>
     </div>`
  );
};

S["my-more"] = function () {
  return (
    sbar() +
    nav("更多设置") +
    `<div class="scroll" style="padding-top:10px">
       <div class="card p0">
         <div class="row" data-toast="已打开《用户服务协议》"><span class="k">用户协议</span><span class="chev">›</span></div>
         <div class="row" data-toast="已打开《隐私保护政策》"><span class="k">隐私政策</span><span class="chev">›</span></div>
         <div class="row"><span class="k">当前版本</span><span class="v">V1.1.0</span></div>
         <div class="row" data-trigger-new-user><span class="k" style="color:#d94848">清空数据并重走新用户建档引导</span><span class="chev">›</span></div>
       </div>
     </div>`
  );
};

/* =========================================================
   全流程分组画布配置（与泳道图 & PRD V1.1 对齐）
   ========================================================= */
const SECTIONS = [
  {
    title: "M0、新用户首次登录与 5 步身体建档引导",
    note: "新用户初次安装打开必经链路：一键登录 → 性别 → 生日 → 身高 → 当前体重 → 目标体重",
    screens: [
      ["ob-welcome", "欢迎与登录", "一键登录/免登直接开始", true],
      ["ob-gender", "1/5 选择性别", "男/女匹配代谢基准"],
      ["ob-birth", "2/5 选择生日", "自动换算周岁年龄"],
      ["ob-height", "3/5 选择身高", "用于测算 BMI"],
      ["ob-weight", "4/5 初始体重", "实时预览当前 BMI"],
      ["ob-goal", "5/5 目标体重", "生成 BMR 与推荐千卡"],
    ],
  },
  {
    title: "一、主页 · 记录草稿 · 筛选与报告",
    note: "草稿态严格隔离 · 独立列表状态筛选 · 四段彩色区间展开报告（无底灰字）",
    screens: [
      ["home", "主页", "深色数据大卡 · 记录流"],
      ["filter", "按状态筛选", "过滤主页或标记新记录"],
      ["record", "记录体重抽屉", "补记日期+状态+备注草稿"],
      ["report", "报告详情", "四色区间展开 · 无底灰字"],
      ["note", "富文本备注", "快捷标签 · 格式工具栏"],
    ],
  },
  {
    title: "二、更多菜单 · 身体档案 · 多角色与体脂",
    note: "右上角 5 项菜单 · 最多 3 个独立角色账本 · 底部统一滚轮抽屉",
    screens: [
      ["home-menu", "右上更多菜单", "5项快捷功能入口"],
      ["body", "身体档案", "角色与身高生日性别"],
      ["roles", "管理角色", "多角色账本隔离切换"],
      ["pick-height", "底部身高滚轮", "统一高保真底部抽屉"],
      ["fat-input", "双列体脂滚轮", "整数+小数精准录入"],
    ],
  },
  {
    title: "三、目标管理（三级滚轮日历）与自由体重对比",
    note: "目标体重双列滚轮 + 起止日历弹窗 · 玫瑰粉阶段趋势 · 自由选择两日对比",
    screens: [
      ["goal", "目标管理", "67%进度 · 左滑编辑"],
      ["goal-create", "编辑阶段目标", "三级滚轮+日历联动"],
      ["goal-progress", "目标进度趋势", "玫瑰粉折线 · 身体变化"],
      ["compare", "体重对比", "自由切换之前/现在日期"],
    ],
  },
  {
    title: "四、分享（精简版 3 款海报 + 文字饮食长图）",
    note: "剔除综合与对比照；文字分享支持月历选日期、6 种分割线抽屉与饮食营养长图",
    screens: [
      ["share-classic", "分享 · 经典", "浅蓝灰极简体重卡"],
      ["share-trend", "分享 · 趋势", "玫瑰粉阶段折线卡"],
      ["share-cal", "分享 · 日历", "柔粉打卡日历卡"],
      ["share-text", "文字分享", "日期弹窗+6款分割线"],
      ["share-text-img", "饮食体重长图", "同步展示本日摄入圆环"],
    ],
  },
  {
    title: "五、AI 拍照识食（免费不限次 · 四步流 + 三端联动闭环）",
    note: "轻触快门自动走完四步 → 联动主页粉底饮食条（点开可改/删）、我的图片库与分享长图",
    screens: [
      ["cam-01", "01 拍照取景", "免费不限次识别入口", true],
      ["cam-02", "02 正在扫描食材", "白卡进度 · 可✕中止", true],
      ["cam-03", "03 AI 识别中", "网格特征脉冲定位", true],
      ["cam-04", "04 食物信息", "kcal/kJ切换 · 动态分析", true],
      ["home-food", "05 返回主页闭环", "新增粉底饮食条可回看", true],
    ],
  },
  {
    title: "六、我的 · 个人中心与 14 项子页面",
    note: "理顺密码锁与桌面图标二级分流 · 12色全局换肤 · 热量工具(1603千卡)反向驱动识食建议",
    screens: [
      ["profile", "我的主界面", "深色头卡 + 粉底会员条"],
      ["my-edit", "账户与资料", "个人档案与微信绑定"],
      ["my-gallery", "图片库", "自动归档拍照饮食图"],
      ["my-sec-hub", "密码与图标分流", "安全与桌面图标二级页"],
      ["my-pin", "4位PIN密码锁", "纯净深黛蓝锁屏键盘"],
      ["my-icons", "更换桌面图标", "全部/简约/可爱 6款"],
      ["my-skins", "12色皮肤配色", "实时替换全局主题色", true],
      ["my-export", "数据导出/导入", "CSV备份与恢复"],
      ["my-remind", "提醒管理", "早晚打卡闹钟开关"],
      ["my-scale-set", "称重设置", "公斤/斤与小数精度"],
      ["my-period", "生理期管理", "柔粉周期与水肿提示"],
      ["my-calorie", "热量工具", "1603千卡联动识食建议"],
      ["my-widgets", "桌面小组件", "深浅双色多尺寸预览"],
      ["my-more", "更多设置", "协议版本与重走新手引导"],
    ],
  },
];

const ALL_LABELS = {
  "cal-modal": "选择日期",
  "weight-wheel": "选择体重",
  "report-acts": "记录操作",
  "role-modal": "添加角色",
  "share-line": "分割线样式",
  "food-elem": "元素分析",
  "food-fix": "修正食物",
  "my-import": "数据导入",
  "my-feedback": "意见反馈",
};
SECTIONS.forEach((sec) => sec.screens.forEach((s) => (ALL_LABELS[s[0]] = s[1])));

let stack = [DB.onboarded ? "home" : "ob-welcome"];
let mode = "demo";
const canvas = document.getElementById("canvas");
const crumb = document.getElementById("crumb");

function render() {
  applyThemeVars();
  const curId = stack[stack.length - 1];

  if (mode === "demo") {
    canvas.className = "canvas";
    const fn = S[curId] || S.home;
    canvas.innerHTML = `<div class="pw"><div class="phone"><div class="screen">${fn()}</div></div></div>`;
    crumb.textContent = stack.map((id) => ALL_LABELS[id] || id).join("  /  ");
    document.getElementById("btnDemo").classList.add("on");
    document.getElementById("btnBoard").classList.remove("on");
  } else {
    canvas.className = "canvas board";
    canvas.innerHTML = `
      <div class="board-wrap">
        <div class="board-banner">
          <div>
            <h2>体重日记 · 全流程高保真交互画布（PRD V1.1 终稿）</h2>
            <p>涵盖 M0 新手建档 → 主页记重/报告 → AI 免费不限次拍照识食 → 目标对比 → 分享 → 我的 14 项能力（点击任意屏幕直接交互）</p>
          </div>
          <span class="board-badge">全链路无断点闭环</span>
        </div>
        ${SECTIONS.map(
          (sec) => `
          <section class="board-section">
            <div class="board-sec-hd"><h3>${sec.title}</h3><span>${sec.note}</span></div>
            <div class="board-row">
              ${sec.screens
                .map(
                  (sc) => `
                <div class="mini" data-jump="${sc[0]}">
                  <div class="mini-box"><div class="mini-ph"><div class="screen">${S[sc[0]]()}</div></div></div>
                  <div class="mini-lb">${sc[1]}</div>
                  <div class="mini-sub">${sc[2]}</div>
                </div>`
                )
                .join("")}
            </div>
          </section>`
        ).join("")}
      </div>`;
    crumb.textContent = "全流程画布总览";
    document.getElementById("btnBoard").classList.add("on");
    document.getElementById("btnDemo").classList.remove("on");
  }

  document.querySelectorAll(".si").forEach((el) => {
    el.classList.toggle("on", mode === "demo" && el.dataset.go === curId);
  });
}

function go(id) {
  if (!S[id]) return;
  clearTimers();
  stack.push(id);
  render();
}

function back() {
  clearTimers();
  if (stack.length > 1) {
    stack.pop();
    render();
  }
}

function switchTab(id) {
  clearTimers();
  if (id === "cam-01") {
    UI.editingFoodId = null;
    UI.foodOverride = null;
  }
  stack = [id];
  render();
}

function playCameraFlow() {
  clearTimers();
  UI.editingFoodId = null;
  UI.foodMealType = curFood().mealType || "加餐";
  UI.foodPortion = 1.0;
  stack = ["cam-01", "cam-02"];
  render();
  UI.timers.push(
    setTimeout(() => {
      stack = ["cam-01", "cam-03"];
      render();
    }, 850)
  );
  UI.timers.push(
    setTimeout(() => {
      stack = ["cam-01", "cam-04"];
      render();
    }, 1850)
  );
}

function startNewUserExperience() {
  clearTimers();
  UI.obAgree = true;
  UI.obGender = "女";
  UI.obYear = 1995;
  UI.obMonth = 1;
  UI.obHeightInt = 170;
  UI.obStartWInt = 60;
  UI.obStartWDec = 0;
  UI.obTargetWInt = 52;
  UI.obTargetWDec = 5;
  UI.obDays = 30;
  mode = "demo";
  stack = ["ob-welcome"];
  render();
  toast("🌱 已进入新用户首次安装打开引导流程");
}

/* 构建左侧导航 */
(function buildSidebar() {
  const box = document.getElementById("sideList");
  box.innerHTML = SECTIONS.map(
    (sec) =>
      `<div class="sg">${sec.title}</div>` +
      sec.screens.map((sc) => `<div class="si" data-go="${sc[0]}"><span>${sc[1]}</span>${sc[3] ? '<span class="tag-pink">核心</span>' : ""}</div>`).join("")
  ).join("");

  box.addEventListener("click", (e) => {
    const it = e.target.closest(".si");
    if (!it) return;
    clearTimers();
    mode = "demo";
    stack = [it.dataset.go];
    render();
  });
})();

document.getElementById("realFoodInput").addEventListener("change", (e) => {
  const f = e.target.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = (ev) => {
    UI.uploadedImg = ev.target.result;
    playCameraFlow();
  };
  rd.readAsDataURL(f);
  e.target.value = "";
});

document.getElementById("csvImportInput").addEventListener("change", (e) => {
  if (e.target.files[0]) {
    toast(`✓ 已成功解析并导入：${e.target.files[0].name}`);
    e.target.value = "";
  }
});

/* 全局点击事件委托 */
canvas.addEventListener("click", (e) => {
  if (mode === "board") {
    const m = e.target.closest(".mini");
    if (m) {
      mode = "demo";
      stack = [m.dataset.jump];
      render();
    }
    return;
  }

  const noteTa = document.getElementById("noteInputArea");
  if (noteTa) UI.noteText = noteTa.value;

  // ---------- M0 新手 5 步建档事件 ----------
  if (e.target.closest("[data-tog-ob-agree]")) {
    UI.obAgree = !UI.obAgree;
    render();
    return;
  }
  if (e.target.closest("[data-ob-start]")) {
    if (!UI.obAgree) return toast("请先勾选同意用户协议与隐私政策");
    go("ob-gender");
    return;
  }
  if (e.target.closest("[data-ob-gender]")) {
    UI.obGender = e.target.closest("[data-ob-gender]").dataset.obGender;
    render();
    return;
  }
  if (e.target.closest("[data-ob-year]")) {
    UI.obYear = Number(e.target.closest("[data-ob-year]").dataset.obYear);
    render();
    return;
  }
  if (e.target.closest("[data-ob-month]")) {
    UI.obMonth = Number(e.target.closest("[data-ob-month]").dataset.obMonth);
    render();
    return;
  }
  if (e.target.closest("[data-ob-h]")) {
    UI.obHeightInt = Number(e.target.closest("[data-ob-h]").dataset.obH);
    render();
    return;
  }
  if (e.target.closest("[data-ob-sw-i]")) {
    UI.obStartWInt = Number(e.target.closest("[data-ob-sw-i]").dataset.obSwI);
    render();
    return;
  }
  if (e.target.closest("[data-ob-sw-d]")) {
    UI.obStartWDec = Number(e.target.closest("[data-ob-sw-d]").dataset.obSwD);
    render();
    return;
  }
  if (e.target.closest("[data-ob-tw-i]")) {
    UI.obTargetWInt = Number(e.target.closest("[data-ob-tw-i]").dataset.obTwI);
    render();
    return;
  }
  if (e.target.closest("[data-ob-tw-d]")) {
    UI.obTargetWDec = Number(e.target.closest("[data-ob-tw-d]").dataset.obTwD);
    render();
    return;
  }
  if (e.target.closest("[data-ob-days]")) {
    UI.obDays = Number(e.target.closest("[data-ob-days]").dataset.obDays);
    render();
    return;
  }
  if (e.target.closest("[data-ob-finish]")) {
    const startW = +(UI.obStartWInt + UI.obStartWDec / 10).toFixed(1);
    const targetW = +(UI.obTargetWInt + UI.obTargetWDec / 10).toFixed(1);
    DB = createInitialDB(true);
    DB.dietGoalOffset = targetW < startW ? -180 : targetW > startW ? 250 : 0;
    DB.profiles = [
      {
        name: "主用户",
        birth: `${UI.obYear}年${UI.obMonth}月1日`,
        age: 2026 - UI.obYear,
        heightCm: UI.obHeightInt,
        gender: UI.obGender,
        goal: {
          title: "我的专属计划",
          startWeight: startW,
          targetWeight: targetW,
          startDate: "2026-11-28",
          endDate: "2026-12-28",
          daysTotal: UI.obDays,
        },
        records: [
          {
            id: Date.now(),
            dayNum: 28,
            date: "11月28日",
            rawDate: "2026/11/28",
            time: "08:00",
            weight: startW,
            fat: UI.obGender === "女" ? 22.0 : 17.0,
            state: "起床后",
            note: "完成新手建档，开启第一天打卡！",
          },
        ],
        foodLogs: [],
      },
    ];
    saveDB();
    toast("🎉 建档完成！已为你生成专属代谢与减重目标");
    switchTab("home");
    return;
  }

  // ---------- 底部三栏切换 ----------
  const tabEl = e.target.closest("[data-tab]");
  if (tabEl) {
    switchTab(tabEl.dataset.tab);
    return;
  }

  // ---------- 通用日历选择弹窗 ----------
  const openCal = e.target.closest("[data-open-cal]");
  if (openCal) {
    UI.calTarget = openCal.dataset.openCal;
    go("cal-modal");
    return;
  }
  const pickDay = e.target.closest("[data-pick-cal-day]");
  if (pickDay) {
    const d = Number(pickDay.dataset.pickCalDay);
    if (UI.calTarget === "recDay") UI.recDraft.dayNum = d;
    else if (UI.calTarget === "goalStart") UI.goalDraft.startDay = d;
    else if (UI.calTarget === "goalEnd") UI.goalDraft.endDay = d;
    else if (UI.calTarget === "foodDay") UI.foodDayNum = d;
    else if (UI.calTarget === "shareDay") {
      DB.share.shareDay = d;
      saveDB();
    }
    back();
    return;
  }

  // ---------- M2 主页筛选 & 记体重独立草稿 ----------
  if (e.target.closest("[data-open-home-filter]")) {
    UI.stateModalContext = "homeFilter";
    go("filter");
    return;
  }
  if (e.target.closest("[data-open-record]")) {
    UI.recDraft = {
      editingId: null,
      dayNum: 28,
      buf: fmtW(P().records[0].weight),
      dirty: false,
      state: "无",
      note: "",
    };
    go("record");
    return;
  }
  const editRecBtn = e.target.closest("[data-edit-rec]");
  if (editRecBtn) {
    const rec = P().records.find((x) => x.id === Number(editRecBtn.dataset.editRec));
    if (rec) {
      UI.recDraft = {
        editingId: rec.id,
        dayNum: rec.dayNum || 28,
        buf: fmtW(rec.weight),
        dirty: false,
        state: rec.state || "无",
        note: rec.note || "",
      };
      stack = ["home", "record"];
      render();
    }
    return;
  }
  if (e.target.closest("[data-open-draft-state]")) {
    UI.stateModalContext = "draft";
    go("filter");
    return;
  }
  const pickSt = e.target.closest("[data-pick-state]");
  if (pickSt) {
    const val = pickSt.dataset.pickState;
    if (UI.stateModalContext === "homeFilter") UI.homeFilterState = val;
    else UI.recDraft.state = val;
    back();
    return;
  }
  if (e.target.closest("[data-add-custom-state]")) {
    const custom = "生理期";
    if (!DB.customStates.includes(custom)) DB.customStates.push(custom);
    if (UI.stateModalContext === "draft") UI.recDraft.state = custom;
    saveDB();
    toast("已添加并选中「生理期」状态标签");
    back();
    return;
  }

  // 备注：草稿态 vs 已有记录态严格隔离
  if (e.target.closest("[data-open-draft-note]")) {
    UI.noteContext = "draft";
    UI.noteText = UI.recDraft.note || "";
    go("note");
    return;
  }
  const editExistN = e.target.closest("[data-edit-exist-note]");
  if (editExistN) {
    e.stopPropagation();
    const id = Number(editExistN.dataset.editExistNote);
    const rec = P().records.find((x) => x.id === id);
    UI.noteContext = "existing";
    UI.noteTargetId = id;
    UI.noteText = rec ? rec.note : "";
    go("note");
    return;
  }
  const addTag = e.target.closest("[data-add-tag]");
  if (addTag) {
    UI.noteText = ((UI.noteText || "") + " " + addTag.dataset.addTag).trim();
    render();
    return;
  }
  const insFmt = e.target.closest("[data-ins-fmt]");
  if (insFmt) {
    UI.noteText = ((UI.noteText || "") + " " + insFmt.dataset.insFmt).trim();
    render();
    return;
  }
  if (e.target.closest("[data-undo-note]")) {
    UI.noteText = "";
    render();
    return;
  }
  if (e.target.closest("[data-save-note]")) {
    const finalTxt = (UI.noteText || "").trim();
    if (UI.noteContext === "draft") {
      UI.recDraft.note = finalTxt;
      toast("备注已回填至待提交记录");
    } else {
      const rec = P().records.find((x) => x.id === UI.noteTargetId);
      if (rec) {
        rec.note = finalTxt;
        saveDB();
        toast("备注已更新");
      }
    }
    back();
    return;
  }

  // 键盘输入与正式保存体重
  const keyEl = e.target.closest("[data-key]");
  if (keyEl) {
    const k = keyEl.dataset.key;
    if (k === "⌫") {
      UI.recDraft.buf = UI.recDraft.buf.slice(0, -1) || "0";
      UI.recDraft.dirty = true;
    } else {
      if (!UI.recDraft.dirty) {
        UI.recDraft.buf = k === "." ? "0." : k;
        UI.recDraft.dirty = true;
      } else {
        if (k === "." && UI.recDraft.buf.includes(".")) return;
        if (UI.recDraft.buf.length < 5) {
          UI.recDraft.buf = UI.recDraft.buf === "0" && k !== "." ? k : UI.recDraft.buf + k;
        }
      }
    }
    render();
    return;
  }
  if (e.target.closest("[data-save-weight]")) {
    const v = parseFloat(UI.recDraft.buf);
    if (!v || v <= 0) return toast("请输入有效体重");
    const kg = DB.unit === "斤" ? +(v / 2).toFixed(1) : +v.toFixed(1);
    if (kg < 25 || kg > 220) return toast("合法体重范围为 25 ~ 220 公斤");
    const d = UI.recDraft;
    const dayStr = String(d.dayNum).padStart(2, "0");

    if (d.editingId) {
      const target = P().records.find((x) => x.id === d.editingId);
      if (target) {
        target.weight = kg;
        target.dayNum = d.dayNum;
        target.date = `11月${d.dayNum}日`;
        target.rawDate = `2026/11/${dayStr}`;
        target.state = d.state;
        target.note = d.note;
      }
    } else {
      const now = new Date();
      const hm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      P().records.push({
        id: Date.now(),
        dayNum: d.dayNum,
        date: `11月${d.dayNum}日`,
        rawDate: `2026/11/${dayStr}`,
        time: hm,
        weight: kg,
        fat: P().records[0].fat,
        state: d.state,
        note: d.note,
      });
    }
    P().records.sort((a, b) => b.dayNum - a.dayNum || b.id - a.id);
    UI.homeFilterState = "全部";
    saveDB();
    toast(`✓ 已保存 11月${d.dayNum}日 体重 ${fmtW(kg)} ${DB.unit}`);
    switchTab("home");
    return;
  }

  // 报告展开与删除
  const repEl = e.target.closest("[data-open-report]");
  if (repEl) {
    UI.activeReportId = Number(repEl.dataset.openReport);
    go("report");
    return;
  }
  const expEl = e.target.closest("[data-exp]");
  if (expEl) {
    UI.exp[expEl.dataset.exp] = !UI.exp[expEl.dataset.exp];
    render();
    return;
  }
  const delRec = e.target.closest("[data-del-rec]");
  if (delRec) {
    if (P().records.length <= 1) return toast("至少保留一条基准记录");
    P().records = P().records.filter((x) => x.id !== Number(delRec.dataset.delRec));
    saveDB();
    toast("已删除该笔记录");
    switchTab("home");
    return;
  }

  // ---------- M3 多角色 / 体脂 / 目标三级选择器 / 自由对比 ----------
  if (e.target.closest("[data-add-role]")) {
    const inp = document.getElementById("newRoleInp");
    const nm = inp && inp.value.trim();
    if (!nm) return toast("请输入角色名称");
    const cloned = createDemoSeedProfile();
    cloned.name = nm;
    cloned.records = [
      { id: Date.now(), dayNum: 28, date: "11月28日", rawDate: "2026/11/28", time: "09:00", weight: 58.0, fat: 21.0, state: "起床后", note: `${nm}的首条体重打卡` },
    ];
    DB.profiles.push(cloned);
    DB.activeRoleIdx = DB.profiles.length - 1;
    saveDB();
    toast(`已创建并切换至独立角色：${nm}`);
    switchTab("home");
    return;
  }
  const swRole = e.target.closest("[data-switch-role]");
  if (swRole) {
    DB.activeRoleIdx = Number(swRole.dataset.switchRole);
    saveDB();
    toast(`已切换至「${P().name}」独立账本`);
    render();
    return;
  }
  if (e.target.closest("[data-set-h]")) {
    P().heightCm = Number(e.target.closest("[data-set-h]").dataset.setH);
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-set-y]")) {
    const y = Number(e.target.closest("[data-set-y]").dataset.setY);
    P().birth = `${y}年1月1日`;
    P().age = 2026 - y;
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-set-g]")) {
    P().gender = e.target.closest("[data-set-g]").dataset.setG;
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-fat-i]")) {
    const curDec = Math.round((P().records[0].fat % 1) * 10) / 10;
    P().records[0].fat = +(Number(e.target.closest("[data-fat-i]").dataset.fatI) + curDec).toFixed(1);
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-fat-d]")) {
    const curInt = Math.floor(P().records[0].fat);
    P().records[0].fat = +(curInt + Number(e.target.closest("[data-fat-d]").dataset.fatD) / 10).toFixed(1);
    saveDB();
    render();
    return;
  }

  // 目标三级联动
  if (e.target.closest("[data-toggle-swipe]")) {
    UI.goalSwiped = !UI.goalSwiped;
    render();
    return;
  }
  if (e.target.closest("[data-open-goal-sheet]")) {
    const g = P().goal;
    UI.goalDraft = {
      title: g.title,
      startWeight: g.startWeight,
      targetWeight: g.targetWeight,
      startDay: Number(g.startDate.slice(-2)) || 12,
      endDay: Number(g.endDate.slice(-2)) || 28,
    };
    go("goal-create");
    return;
  }
  const openWW = e.target.closest("[data-open-w-wheel]");
  if (openWW) {
    UI.wheelTarget = openWW.dataset.openWWheel;
    const baseVal = UI.wheelTarget === "goalTarget" ? UI.goalDraft.targetWeight : UI.goalDraft.startWeight;
    UI.wInt = Math.floor(baseVal);
    UI.wDec = Math.round((baseVal - UI.wInt) * 10);
    go("weight-wheel");
    return;
  }
  if (e.target.closest("[data-ww-i]")) {
    UI.wInt = Number(e.target.closest("[data-ww-i]").dataset.wwI);
    render();
    return;
  }
  if (e.target.closest("[data-ww-d]")) {
    UI.wDec = Number(e.target.closest("[data-ww-d]").dataset.wwD);
    render();
    return;
  }
  if (e.target.closest("[data-confirm-ww]")) {
    const val = +(UI.wInt + UI.wDec / 10).toFixed(1);
    if (UI.wheelTarget === "goalTarget") UI.goalDraft.targetWeight = val;
    else UI.goalDraft.startWeight = val;
    back();
    return;
  }
  if (e.target.closest("[data-save-goal]")) {
    const ttlInp = document.getElementById("goalTitleInp");
    const gd = UI.goalDraft;
    P().goal = {
      title: (ttlInp && ttlInp.value.trim()) || "阶段计划",
      startWeight: gd.startWeight,
      targetWeight: gd.targetWeight,
      startDate: `2026-11-${String(gd.startDay).padStart(2, "0")}`,
      endDate: `2026-11-${String(gd.endDay).padStart(2, "0")}`,
      daysTotal: Math.max(1, Math.abs(gd.endDay - gd.startDay) + 1),
    };
    UI.goalSwiped = false;
    saveDB();
    toast("✓ 阶段目标已更新");
    back();
    return;
  }

  const cycCmp = e.target.closest("[data-cycle-cmp]");
  if (cycCmp) {
    const len = P().records.length;
    if (cycCmp.dataset.cycleCmp === "A") {
      const cur = UI.cmpIdxA < 0 ? len - 1 : UI.cmpIdxA;
      UI.cmpIdxA = (cur + 1) % len;
    } else {
      UI.cmpIdxB = (UI.cmpIdxB + 1) % len;
    }
    render();
    return;
  }

  // ---------- M4 拍照识别（免费不限次 + 三端联动 + 二次改删） ----------
  if (e.target.closest("[data-tog-flash]")) {
    UI.flashOn = !UI.flashOn;
    render();
    return;
  }
  const cm = e.target.closest("[data-cam-mode]");
  if (cm) {
    UI.camMode = cm.dataset.camMode;
    if (UI.camMode === "识图") document.getElementById("realFoodInput").click();
    else render();
    return;
  }
  if (e.target.closest("[data-pick-photo]")) {
    document.getElementById("realFoodInput").click();
    return;
  }
  if (e.target.closest("[data-next-food]")) {
    UI.uploadedImg = "";
    UI.foodOverride = null;
    UI.presetIdx = (UI.presetIdx + 1) % FOOD_PRESETS.length;
    toast(`已切换取景食材：${curFood().name}`);
    render();
    return;
  }
  if (e.target.closest("[data-shutter]")) {
    UI.foodOverride = null;
    playCameraFlow();
    return;
  }
  if (e.target.closest("[data-cancel-cam]")) {
    clearTimers();
    stack = ["cam-01"];
    render();
    return;
  }
  if (e.target.closest("[data-tog-kj]")) {
    UI.useKj = !UI.useKj;
    render();
    return;
  }
  if (e.target.closest("[data-tog-fav]")) {
    UI.favFood = !UI.favFood;
    toast(UI.favFood ? "已加入常用食物收藏 ★" : "已取消收藏");
    render();
    return;
  }
  if (e.target.closest("[data-cycle-fmeal]")) {
    const arr = ["早餐", "午餐", "晚餐", "加餐"];
    UI.foodMealType = arr[(arr.indexOf(UI.foodMealType) + 1) % arr.length];
    render();
    return;
  }
  if (e.target.closest("[data-cycle-fport]")) {
    const arr = [1.0, 0.5, 1.5, 2.0];
    UI.foodPortion = arr[(arr.indexOf(UI.foodPortion) + 1) % arr.length];
    render();
    return;
  }
  if (e.target.closest("[data-save-food-fix]")) {
    const n = document.getElementById("fixFoodName").value.trim() || curFood().name;
    const g = Math.max(1, parseFloat(document.getElementById("fixFoodGrams").value) || curFood().grams);
    const k = Math.max(1, parseFloat(document.getElementById("fixFoodKcal").value) || curFood().kcal);
    const ratio = k / Math.max(1, curFood().kcal);
    UI.foodOverride = {
      ...curFood(),
      name: n,
      grams: g,
      kcal: +k.toFixed(1),
      carbs: +(curFood().carbs * ratio).toFixed(2),
      protein: +(curFood().protein * ratio).toFixed(2),
      fat: +(curFood().fat * ratio).toFixed(2),
    };
    toast("已修正食物营养数据");
    back();
    return;
  }
  if (e.target.closest("[data-record-food]")) {
    const f = curFood();
    const m = UI.foodPortion;
    const entry = {
      id: UI.editingFoodId || Date.now(),
      dayNum: UI.foodDayNum,
      date: `11月${UI.foodDayNum}日`,
      name: f.name,
      grams: Math.round(f.grams * m),
      kcal: +(f.kcal * m).toFixed(1),
      carbs: +(f.carbs * m).toFixed(2),
      protein: +(f.protein * m).toFixed(2),
      fat: +(f.fat * m).toFixed(2),
      mealType: UI.foodMealType,
      highOilSugar: !!f.highOilSugar,
      img: UI.uploadedImg || f.img || "",
    };
    if (UI.editingFoodId) {
      const idx = P().foodLogs.findIndex((x) => x.id === UI.editingFoodId);
      if (idx !== -1) P().foodLogs[idx] = entry;
      toast(`✓ 已更新「${entry.name}」记录`);
    } else {
      P().foodLogs.unshift(entry);
      toast(`✓ 已记入 11月${entry.dayNum}日 饮食并归档图片库`);
    }
    UI.editingFoodId = null;
    saveDB();
    switchTab("home");
    return;
  }
  const reopenFood = e.target.closest("[data-reopen-food]");
  if (reopenFood) {
    const fid = Number(reopenFood.dataset.reopenFood);
    const hit = P().foodLogs.find((x) => x.id === fid);
    if (hit) {
      UI.editingFoodId = hit.id;
      UI.foodOverride = { ...hit };
      UI.foodDayNum = hit.dayNum || 28;
      UI.foodMealType = hit.mealType || "加餐";
      UI.foodPortion = 1.0;
    } else {
      UI.editingFoodId = null;
      UI.foodOverride = null;
    }
    go("cam-04");
    return;
  }
  const delFood = e.target.closest("[data-del-food]");
  if (delFood) {
    const fid = Number(delFood.dataset.delFood);
    P().foodLogs = P().foodLogs.filter((x) => x.id !== fid);
    UI.editingFoodId = null;
    saveDB();
    toast("已删除该餐饮食记录");
    switchTab("home");
    return;
  }

  // ---------- M5 分享交互 ----------
  if (e.target.closest("[data-tog-src]")) {
    DB.share.showSource = !DB.share.showSource;
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-tog-diet]")) {
    DB.share.showDiet = !DB.share.showDiet;
    saveDB();
    render();
    return;
  }
  const pickLen = e.target.closest("[data-pick-len]");
  if (pickLen) {
    DB.share.lineLen = pickLen.dataset.pickLen;
    saveDB();
    render();
    return;
  }
  const pickLine = e.target.closest("[data-pick-line]");
  if (pickLine) {
    DB.share.lineStyle = pickLine.dataset.pickLine;
    saveDB();
    back();
    return;
  }
  if (e.target.closest("[data-copy-txt]")) {
    if (navigator.clipboard) navigator.clipboard.writeText("体重日记打卡").catch(() => {});
    toast("✓ 打卡文案已复制到剪贴板");
    return;
  }

  // ---------- M6 我的 14 项子页面交互 ----------
  if (e.target.closest("[data-tog-vip]")) {
    DB.vip = !DB.vip;
    saveDB();
    toast(DB.vip ? "👑 会员增值权益已激活（AI识食对全员永久免费）" : "已切换普通状态");
    render();
    return;
  }
  if (e.target.closest("[data-tog-apple]")) {
    DB.appleSync = !DB.appleSync;
    saveDB();
    toast(DB.appleSync ? "Apple 健康同步已开启" : "Apple 健康同步已关闭");
    render();
    return;
  }
  const galT = e.target.closest("[data-gal-tab]");
  if (galT) {
    DB.galleryTab = galT.dataset.galTab;
    render();
    return;
  }
  const pinK = e.target.closest("[data-pin-key]");
  if (pinK) {
    const k = pinK.dataset.pinKey;
    if (k === "⌫") UI.pinBuf = UI.pinBuf.slice(0, -1);
    else if (UI.pinBuf.length < 4) UI.pinBuf += k;
    render();
    if (UI.pinBuf.length === 4) {
      setTimeout(() => {
        DB.pinEnabled = true;
        DB.pinCode = UI.pinBuf;
        UI.pinBuf = "";
        saveDB();
        toast("🔒 4 位 PIN 密码锁已生效");
        back();
      }, 200);
    }
    return;
  }
  if (e.target.closest("[data-disable-pin]")) {
    DB.pinEnabled = false;
    UI.pinBuf = "";
    saveDB();
    toast("密码锁已关闭");
    back();
    return;
  }
  const icFlt = e.target.closest("[data-icon-flt]");
  if (icFlt) {
    DB.iconFilter = icFlt.dataset.iconFlt;
    render();
    return;
  }
  const pickIc = e.target.closest("[data-pick-icon]");
  if (pickIc) {
    DB.activeIconIdx = Number(pickIc.dataset.pickIcon);
    saveDB();
    toast("桌面图标样式已切换");
    render();
    return;
  }
  const setSkin = e.target.closest("[data-set-skin]");
  if (setSkin) {
    const [hx, md] = setSkin.dataset.setSkin.split("|");
    DB.skinHex = hx;
    DB.skinMid = md;
    saveDB();
    render();
    toast("全局配色已实时更新 🎨");
    return;
  }
  if (e.target.closest("[data-do-export]")) {
    const lines = ["日期,时间,体重(kg),体脂率(%),状态,备注"];
    P().records.forEach((r) => lines.push(`${r.rawDate},${r.time},${r.weight},${r.fat},${r.state},${r.note}`));
    const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "体重日记导出.csv";
    a.click();
    toast("已导出 CSV 数据文件");
    return;
  }
  if (e.target.closest("[data-do-import]")) {
    document.getElementById("csvImportInput").click();
    return;
  }
  const togRem = e.target.closest("[data-tog-rem]");
  if (togRem) {
    const it = DB.reminders.find((x) => x.id === Number(togRem.dataset.togRem));
    if (it) it.on = !it.on;
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-toggle-unit]")) {
    DB.unit = DB.unit === "公斤" ? "斤" : "公斤";
    saveDB();
    toast(`体重单位已切换为：${DB.unit}`);
    render();
    return;
  }
  if (e.target.closest("[data-tog-eunit]")) {
    DB.energyUnit = DB.energyUnit === "千卡" ? "千焦" : "千卡";
    UI.useKj = DB.energyUnit === "千焦";
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-tog-homebmi]")) {
    DB.showBmiOnHome = !DB.showBmiOnHome;
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-tog-dec]")) {
    DB.decimals = DB.decimals === 1 ? 2 : 1;
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-tog-ptip]")) {
    DB.periodTipOn = !DB.periodTipOn;
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-cycle-act]")) {
    const arr = [1.2, 1.375, 1.55];
    DB.activityFactor = arr[(arr.indexOf(DB.activityFactor) + 1) % arr.length];
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-cycle-dgoal]")) {
    const arr = [-180, 0, 250];
    DB.dietGoalOffset = arr[(arr.indexOf(DB.dietGoalOffset) + 1) % arr.length];
    saveDB();
    toast("饮食目标已更新，拍照识食分析建议已同步联动");
    render();
    return;
  }
  const wt = e.target.closest("[data-wtab]");
  if (wt) {
    DB.widgetTab = wt.dataset.wtab;
    saveDB();
    render();
    return;
  }
  const ws = e.target.closest("[data-wsize]");
  if (ws) {
    DB.widgetSize = ws.dataset.wsize;
    saveDB();
    render();
    return;
  }
  if (e.target.closest("[data-submit-fb]")) {
    toast("感谢反馈！我们已收到你的建议");
    back();
    return;
  }
  if (e.target.closest("[data-trigger-new-user]")) {
    startNewUserExperience();
    return;
  }

  const tEl = e.target.closest("[data-toast]");
  if (tEl) {
    toast(tEl.dataset.toast);
    return;
  }
  const gEl = e.target.closest("[data-go]");
  if (gEl) {
    go(gEl.dataset.go);
    return;
  }
  if (e.target.closest("[data-back]") || e.target.closest(".scrim")) {
    back();
  }
});

/* 顶栏演播台按钮 */
document.getElementById("btnDemo").onclick = () => {
  mode = "demo";
  render();
};
document.getElementById("btnBoard").onclick = () => {
  clearTimers();
  mode = "board";
  render();
};
document.getElementById("btnBack").onclick = back;
document.getElementById("btnNewUser").onclick = startNewUserExperience;
document.getElementById("btnSeedDemo").onclick = () => {
  localStorage.removeItem("wd_prd_v4");
  DB = createInitialDB(true);
  saveDB();
  mode = "demo";
  stack = ["home"];
  render();
  toast("📊 已载入 4 天打卡演示数据");
};
document.getElementById("btnPure").onclick = () => document.getElementById("studioRoot").classList.add("pure");
document.getElementById("exitPureBtn").onclick = () => document.getElementById("studioRoot").classList.remove("pure");

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") back();
});

render();
