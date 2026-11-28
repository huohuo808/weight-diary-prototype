const STORAGE_KEY = "wd_proto_state_v1";

const THEME_COLORS = [
  "#243747", "#3B82C4", "#36A884", "#58A866", "#4768B8", "#8C74C4",
  "#D97092", "#E0864B", "#D4A843", "#735DA8", "#2E5FA8", "#2A9292",
];

const FOOD_PRESETS = {
  salad: {
    name: "香煎鸡胸肉藜麦碗",
    emoji: "🥗",
    grams: 380,
    calories: 450,
    carbs: 42.5,
    protein: 37.8,
    fat: 12.4,
    advice1: "蛋白质比例优秀，饱腹感强且不易引起血糖大幅波动。",
    advice2: "酱汁建议蘸食，可减少约 20~35 千卡隐形油脂摄入。",
  },
  yuxiang: {
    name: "鱼香肉丝时蔬盖饭",
    emoji: "🍛",
    grams: 480,
    calories: 685,
    carbs: 78.0,
    protein: 23.5,
    fat: 29.4,
    advice1: "勾芡汤汁含糖油偏高，拌饭吃容易导致热量超标。",
    advice2: "米饭留四分之一、避开盘底汤汁，可省下约 160 千卡。",
  },
  noodle: {
    name: "红烧牛肉面 + 卤蛋",
    emoji: "🍜",
    grams: 510,
    calories: 640,
    carbs: 74.0,
    protein: 31.0,
    fat: 23.5,
    advice1: "卤蛋与牛肉提供不错蛋白，面汤钠含量和浮油较高。",
    advice2: "吃面肉少喝汤，明早空腹称重不容易出现水分滞留。",
  },
  salmon: {
    name: "香烤三文鱼杂粮便当",
    emoji: "🍱",
    grams: 390,
    calories: 475,
    carbs: 44.0,
    protein: 29.5,
    fat: 19.2,
    advice1: "富含优质蛋白与 Omega-3 脂肪酸，营养均衡度高。",
    advice2: "适合作为减脂期午餐，搭配一杯无糖茶更清爽。",
  },
};

const TAG_GROUPS = [
  { title: "称重时段", icons: "🌅 🍽️ 🏃 🌙" },
  { title: "日常心情", icons: "😊 🌿 💪 😮‍💨" },
  { title: "饮食记录", icons: "🥗 🍛 🍜 ☕" },
  { title: "运动打卡", icons: "🏃 🧘 🚴 🏊" },
  { title: "饮水情况", icons: "💧 🥤 🍵 🥛" },
  { title: "睡眠质量", icons: "😴 🌙 ⭐ ⏰" },
  { title: "生理周期", icons: "🌸 💗 🩸 📅" },
  { title: "身体信号", icons: "✨ 💨 🔥 ⚖️" },
];

function formatDateOffset(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function defaultState() {
  return {
    activeUserId: "u1",
    unit: "公斤",
    themeColor: "#243747",
    shareMode: "image",
    shareTpl: "day",
    shareHideNum: false,
    statsRange: "7",
    activityFactor: 1.375,
    activityLabel: "轻度活动",
    reminderOn: true,
    reminderTime: "08:00",
    selectedTagCard: 0,
    periodDots: [true, true, true, true, true, false, false],
    users: [
      {
        id: "u1",
        name: "主用户",
        gender: "女",
        age: 26,
        heightCm: 165,
        initKg: 58.0,
        targetKg: 52.0,
        dailyCalTarget: 1500,
        weights: [
          { id: 108, date: formatDateOffset(0), time: "07:45", kg: 55.0, fat: 24.2, period: "晨起空腹", mood: "😊 开心", note: "睡眠不错，轻了 0.2 公斤" },
          { id: 107, date: formatDateOffset(-1), time: "07:50", kg: 55.2, fat: 24.4, period: "晨起空腹", mood: "🌿 平静", note: "晚餐七分饱" },
          { id: 106, date: formatDateOffset(-2), time: "08:02", kg: 55.5, fat: 24.6, period: "晨起空腹", mood: "💪 充满干劲", note: "跑步 30 分钟" },
          { id: 105, date: formatDateOffset(-3), time: "07:40", kg: 55.9, fat: 24.8, period: "晨起空腹", mood: "😊 开心", note: "" },
          { id: 104, date: formatDateOffset(-4), time: "08:10", kg: 56.2, fat: 25.0, period: "晨起空腹", mood: "😮‍💨 疲惫", note: "吃得有点咸，稍微浮肿" },
          { id: 103, date: formatDateOffset(-5), time: "07:55", kg: 56.8, fat: 25.4, period: "晨起空腹", mood: "🌿 平静", note: "" },
          { id: 102, date: formatDateOffset(-6), time: "08:05", kg: 57.3, fat: 25.7, period: "晨起空腹", mood: "😊 开心", note: "" },
          { id: 101, date: formatDateOffset(-7), time: "07:48", kg: 58.0, fat: 26.1, period: "晨起空腹", mood: "💪 充满干劲", note: "开始使用体重日记" },
        ],
        meals: [
          {
            id: 201,
            date: formatDateOffset(0),
            time: "12:15",
            mealType: "午餐",
            name: "香煎鸡胸肉藜麦碗",
            calories: 450,
            carbs: 42.5,
            protein: 37.8,
            fat: 12.4,
            emoji: "🥗",
            thumb: "",
          },
        ],
      },
      {
        id: "u2",
        name: "家人成员",
        gender: "男",
        age: 30,
        heightCm: 176,
        initKg: 74.0,
        targetKg: 68.0,
        dailyCalTarget: 1900,
        weights: [
          { id: 302, date: formatDateOffset(0), time: "08:00", kg: 71.5, fat: 21.0, period: "晨起空腹", mood: "💪 充满干劲", note: "稳步下降" },
          { id: 301, date: formatDateOffset(-3), time: "08:10", kg: 74.0, fat: 22.4, period: "晨起空腹", mood: "🌿 平静", note: "初始记录" },
        ],
        meals: [],
      },
    ],
  };
}

let state = loadState();
let navStack = ["view-home"];
let editingRecordId = null;
let keypadBuffer = "55.0";
let keypadPeriod = "晨起空腹";
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth();
let calSelectedDate = formatDateOffset(0);
let currentScanPresetKey = "salad";
let currentScanThumb = "";
let currentScanDraft = { ...FOOD_PRESETS.salad };
let currentScanScale = 1;
let currentScanMealType = "午餐";
let pickerCallback = null;
let pickerCurrentValue = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore storage errors
  }
  return defaultState();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // ignore quota errors
  }
}

function activeUser() {
  return state.users.find((u) => u.id === state.activeUserId) || state.users[0];
}

function convertFromKg(kg) {
  if (state.unit === "斤") return +(kg * 2).toFixed(1);
  if (state.unit === "磅") return +(kg * 2.20462).toFixed(1);
  return +Number(kg).toFixed(1);
}

function convertToKg(val) {
  if (state.unit === "斤") return +(val / 2).toFixed(2);
  if (state.unit === "磅") return +(val / 2.20462).toFixed(2);
  return +Number(val).toFixed(2);
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ==================== 主题色实时切换 ==================== */
function applyThemeColor(hex) {
  state.themeColor = hex;
  const root = document.documentElement.style;
  root.setProperty("--header-bg", hex);
  root.setProperty("--header-bg-2", hex);
  root.setProperty("--primary", hex);
  saveState();
}

/* ==================== 页面路由与底部 3-Tab 控制 ==================== */
const ROOT_TABS = new Set(["view-home", "view-camera", "view-mine"]);

function navigateTo(viewId, push = true) {
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === viewId));
  const bar = document.getElementById("bottomTabBar");
  const isRoot = ROOT_TABS.has(viewId);
  bar.classList.toggle("hidden-bar", !isRoot);

  if (isRoot) {
    navStack = [viewId];
    document.querySelectorAll(".bottom-tab-bar .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === viewId);
    });
  } else if (push && navStack[navStack.length - 1] !== viewId) {
    navStack.push(viewId);
  }

  renderCurrentView(viewId);
  window.scrollTo({ top: 0, behavior: "instant" });
}

function goBack(fallback = "view-home") {
  if (navStack.length > 1) {
    navStack.pop();
    const target = navStack[navStack.length - 1];
    navigateTo(target, false);
  } else {
    navigateTo(fallback, false);
  }
}

function renderCurrentView(viewId) {
  if (viewId === "view-home") renderHome();
  if (viewId === "view-mine") renderMine();
  if (viewId === "view-share") renderShareView();
  if (viewId === "view-goals") renderGoalsView();
  if (viewId === "view-stats") renderStatsView();
  if (viewId === "view-compare") renderCompareView();
  if (viewId === "view-user-manage") renderUserManage();
  if (viewId === "view-profile") renderProfileView();
  if (viewId === "view-unit") renderUnitView();
  if (viewId === "view-tags") renderTagsView();
  if (viewId === "view-theme") renderThemeView();
  if (viewId === "view-period") renderPeriodView();
  if (viewId === "view-bmr") renderBmrView();
  if (viewId === "view-bodyfat") renderBodyfatView();
}

function openMask(id) {
  document.getElementById(id).classList.add("open");
}

function closeMask(id) {
  document.getElementById(id).classList.remove("open");
}

/* ==================== 1. 主页渲染 ==================== */
function renderHome() {
  const u = activeUser();
  const sorted = [...u.weights].sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  const latestKg = sorted.length ? sorted[0].kg : u.initKg;
  const bmi = +(latestKg / Math.pow(u.heightCm / 100, 2)).toFixed(1);
  const bmiTag = bmi < 18.5 ? "偏瘦" : bmi < 24 ? "正常" : bmi < 28 ? "偏胖" : "超重";
  const lostVal = convertFromKg(u.initKg - latestKg);
  const remainVal = convertFromKg(Math.max(0, latestKg - u.targetKg));

  document.getElementById("homeCurrentUserName").textContent = u.name;
  document.getElementById("homeLatestWeight").textContent = convertFromKg(latestKg).toFixed(1);
  document.getElementById("homeWeightUnit").textContent = state.unit;
  document.getElementById("homeInitWeightVal").textContent = convertFromKg(u.initKg).toFixed(1);
  document.getElementById("homeTargetWeightVal").textContent = convertFromKg(u.targetKg).toFixed(1);
  document.getElementById("homeProgressLine").textContent =
    `${lostVal >= 0 ? "已减" : "增重"} ${Math.abs(lostVal).toFixed(1)} ${state.unit} · 距目标还差 ${remainVal.toFixed(1)} ${state.unit} · BMI ${bmi} ${bmiTag}`;

  // 合并体重记录与 AI 识图饮食记录，按日期倒序分组
  const dates = Array.from(new Set([...sorted.map((w) => w.date), ...u.meals.map((m) => m.date)])).sort((a, b) =>
    b.localeCompare(a)
  );
  const today = formatDateOffset(0);
  const yesterday = formatDateOffset(-1);

  const listEl = document.getElementById("homeTimelineList");
  if (!dates.length) {
    listEl.innerHTML = `<div style="text-align:center;color:#7c8b96;padding:36px 0;font-size:13px;">点击右下角 + 记录第一笔体重吧</div>`;
    return;
  }

  listEl.innerHTML = dates
    .map((dateStr) => {
      const label = dateStr === today ? "今天" : dateStr === yesterday ? "昨天" : dateStr;
      const dayWeights = sorted.filter((w) => w.date === dateStr);
      const dayMeals = u.meals.filter((m) => m.date === dateStr);

      const weightCards = dayWeights
        .map((w) => {
          const idx = sorted.findIndex((x) => x.id === w.id);
          const older = sorted[idx + 1];
          let deltaHtml = "";
          if (older) {
            const diff = +(convertFromKg(w.kg) - convertFromKg(older.kg)).toFixed(1);
            if (diff < 0) deltaHtml = `<span class="record-delta-tag">↓ ${Math.abs(diff)}</span>`;
            else if (diff > 0) deltaHtml = `<span class="record-delta-tag up">↑ +${diff}</span>`;
          }
          return `
            <div class="record-card" onclick="openRecordDetail(${w.id})">
              <div class="record-circle-icon">⚖️</div>
              <div class="record-mid">
                <div class="record-top-line">
                  <span class="record-weight-num">${convertFromKg(w.kg).toFixed(1)} ${state.unit}</span>
                  ${deltaHtml}
                </div>
                <div class="record-sub-line">${w.time} · ${w.period} · ${w.mood}${w.note ? " · " + w.note : ""}</div>
              </div>
              <span class="record-right-arrow">›</span>
            </div>
          `;
        })
        .join("");

      // Row 5 屏 5：浅粉色高亮 AI 饮食条目
      const mealCards = dayMeals
        .map(
          (m) => `
          <div class="ai-diet-pink-card" onclick="removeMeal(${m.id})">
            <div class="ai-pink-icon">${m.thumb ? `<img src="${m.thumb}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;"/>` : m.emoji || "🍱"}</div>
            <div class="ai-pink-mid">
              <div class="ai-pink-title">${m.mealType} · ${m.name}</div>
              <div class="ai-pink-sub">AI 识图记录 · 碳${m.carbs}g 蛋${m.protein}g 脂${m.fat}g</div>
            </div>
            <div class="ai-pink-kcal">${m.calories} 千卡</div>
          </div>
        `
        )
        .join("");

      return `<div class="date-group-label">${label}</div>${mealCards}${weightCards}`;
    })
    .join("");
}

window.removeMeal = function (mealId) {
  const u = activeUser();
  const meal = u.meals.find((m) => m.id === mealId);
  if (!meal) return;
  if (confirm(`删除 AI 识图饮食「${meal.name}」吗？`)) {
    u.meals = u.meals.filter((m) => m.id !== mealId);
    saveState();
    renderHome();
    showToast("已删除饮食记录");
  }
};

/* ==================== 2. 体重录入 3×4 键盘弹窗 & 记录详情 ==================== */
function openWeightKeypad(presetKg = null, period = "晨起空腹") {
  const u = activeUser();
  const latestKg = u.weights.length ? u.weights[0].kg : u.initKg;
  const startVal = presetKg !== null ? presetKg : latestKg;
  keypadBuffer = convertFromKg(startVal).toFixed(1);
  keypadPeriod = period;
  document.getElementById("kpDisplayValue").textContent = keypadBuffer;
  document.getElementById("kpDisplayUnit").textContent = state.unit;
  document.getElementById("kpDateLabel").textContent = `今天 · ${keypadPeriod}`;
  document.querySelectorAll("#kpPeriodRow .kp-tag").forEach((b) => {
    b.classList.toggle("active", b.dataset.period === keypadPeriod);
  });
  openMask("sheetWeightInput");
}

function handleKeypadInput(key) {
  if (key === "del") {
    keypadBuffer = keypadBuffer.length > 1 ? keypadBuffer.slice(0, -1) : "0";
  } else if (key === ".") {
    if (!keypadBuffer.includes(".")) keypadBuffer += ".";
  } else {
    if (keypadBuffer === "0") keypadBuffer = key;
    else if (keypadBuffer.length < 6) {
      const dotIdx = keypadBuffer.indexOf(".");
      if (dotIdx === -1 || keypadBuffer.length - dotIdx <= 1) {
        keypadBuffer += key;
      }
    }
  }
  document.getElementById("kpDisplayValue").textContent = keypadBuffer;
}

function saveWeightFromKeypad() {
  const num = parseFloat(keypadBuffer);
  const kg = convertToKg(num);
  if (isNaN(kg) || kg < 25 || kg > 250) {
    showToast("请输入合理体重数值");
    return;
  }
  const u = activeUser();
  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  u.weights.unshift({
    id: Date.now(),
    date: calSelectedDate || formatDateOffset(0),
    time: hhmm,
    kg,
    fat: 24.0,
    period: keypadPeriod,
    mood: "😊 开心",
    note: "",
  });
  calSelectedDate = formatDateOffset(0);
  saveState();
  closeMask("sheetWeightInput");
  renderHome();
  showToast("体重已记录");
}

window.openRecordDetail = function (recordId) {
  const u = activeUser();
  const rec = u.weights.find((w) => w.id === recordId);
  if (!rec) return;
  editingRecordId = recordId;
  renderRecordDetail(rec);
  navigateTo("view-record-detail");
};

function renderRecordDetail(rec) {
  document.getElementById("detailWeightDisplay").textContent = `${convertFromKg(rec.kg).toFixed(1)} ${state.unit}`;
  document.getElementById("detailDateTimeDisplay").textContent = `${rec.date} ${rec.time}`;
  document.getElementById("detailRowWeight").textContent = `${convertFromKg(rec.kg).toFixed(1)} ${state.unit}`;
  document.getElementById("detailRowFat").textContent = `${rec.fat || 24.0} %`;
  document.getElementById("detailRowPeriod").textContent = rec.period || "晨起空腹";
  document.getElementById("detailRowMood").textContent = rec.mood || "😊 开心";
  document.getElementById("detailRowNote").textContent = rec.note || "点击添加备注";
}

/* ==================== 3. 日历视图卡片（Row 1 屏 2） ==================== */
function renderCalendarModal() {
  const u = activeUser();
  const prefix = `${calYear}-${String(calMonth + 1).padStart(2, "0")}`;
  document.getElementById("calMonthTitle").textContent = `${calYear}年 ${calMonth + 1}月`;

  const byDate = {};
  u.weights.forEach((w) => {
    if (!byDate[w.date]) byDate[w.date] = w;
  });

  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
  let html = "";
  for (let i = 0; i < firstDay; i++) html += `<div></div>`;

  for (let d = 1; d <= totalDays; d++) {
    const ds = `${prefix}-${String(d).padStart(2, "0")}`;
    const log = byDate[ds];
    const cls = ["cal-day-cell", log ? "has-log" : "", ds === calSelectedDate ? "selected" : ""].join(" ");
    html += `
      <div class="${cls}" onclick="pickCalendarDate('${ds}')">
        <span>${d}</span>
        ${log ? `<span class="cal-day-w">${convertFromKg(log.kg).toFixed(1)}</span>` : ""}
      </div>
    `;
  }
  document.getElementById("calDaysGrid").innerHTML = html;
}

window.pickCalendarDate = function (ds) {
  calSelectedDate = ds;
  renderCalendarModal();
  const u = activeUser();
  const rec = u.weights.find((w) => w.date === ds);
  if (rec) {
    closeMask("sheetCalendar");
    openRecordDetail(rec.id);
  } else {
    showToast(`${ds} 暂无记录，可直接 + 补记`);
  }
};

/* ==================== 4. 多用户菜单 & Picker ==================== */
function renderUserPopover() {
  const u = activeUser();
  document.getElementById("popoverUserList").innerHTML = state.users
    .map(
      (user) => `
      <button class="pop-item ${user.id === u.id ? "active" : ""}" onclick="switchActiveUser('${user.id}')">
        <span>👤 ${user.name}</span>
        <span>${user.id === u.id ? "✓" : ""}</span>
      </button>
    `
    )
    .join("");
}

window.switchActiveUser = function (uid) {
  state.activeUserId = uid;
  saveState();
  closeMask("popoverUsers");
  renderHome();
  showToast(`已切换为「${activeUser().name}」`);
};

function openWheelPicker(title, options, current, onConfirm) {
  document.getElementById("pickerTitle").textContent = title;
  pickerCurrentValue = current;
  pickerCallback = onConfirm;

  const box = document.getElementById("pickerWheelBox");
  box.innerHTML = options
    .map(
      (opt) => `
      <button class="picker-opt ${opt.value === current ? "active" : ""}" data-val="${opt.value}">
        ${opt.label}
      </button>
    `
    )
    .join("");

  box.querySelectorAll(".picker-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      box.querySelectorAll(".picker-opt").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      pickerCurrentValue = btn.dataset.val;
    });
  });
  openMask("sheetPicker");
}

/* ==================== 5. 拍照 AI 识图闭环（Row 5） ==================== */
function selectCameraPreset(key) {
  currentScanPresetKey = key;
  currentScanThumb = "";
  document.getElementById("camLivePreviewImg").classList.add("hidden");
  document.querySelectorAll("#camPresetChips .mini-chip").forEach((b) => {
    b.classList.toggle("active", b.dataset.preset === key);
  });
  const p = FOOD_PRESETS[key];
  document.querySelector(".vf-reticle-inner").textContent = p.emoji + " " + p.name.slice(0, 4);
}

function triggerAiLoadingAndCrop() {
  const p = FOOD_PRESETS[currentScanPresetKey] || FOOD_PRESETS.salad;
  currentScanDraft = { ...p };
  currentScanScale = 1;

  const loadImg = document.getElementById("aiLoadPreviewImg");
  const loadFallback = document.getElementById("aiLoadFallback");
  if (currentScanThumb) {
    loadImg.src = currentScanThumb;
    loadImg.classList.remove("hidden");
    loadFallback.classList.add("hidden");
  } else {
    loadImg.classList.add("hidden");
    loadFallback.classList.remove("hidden");
    loadFallback.textContent = p.emoji;
  }

  const bar = document.getElementById("aiLoadBar");
  bar.style.width = "10%";
  openMask("modalAiLoading");

  let pct = 15;
  clearInterval(triggerAiLoadingAndCrop._timer);
  triggerAiLoadingAndCrop._timer = setInterval(() => {
    pct += 22;
    bar.style.width = Math.min(100, pct) + "%";
    if (pct >= 100) {
      clearInterval(triggerAiLoadingAndCrop._timer);
      closeMask("modalAiLoading");
      prepareCropPage();
      navigateTo("view-ai-crop");
    }
  }, 150);
}

function prepareCropPage() {
  const p = currentScanDraft;
  const imgEl = document.getElementById("cropPreviewImg");
  const emojiEl = document.getElementById("cropEmojiFallback");
  const miniEl = document.getElementById("cropMiniThumb");

  if (currentScanThumb) {
    imgEl.src = currentScanThumb;
    imgEl.classList.remove("hidden");
    emojiEl.classList.add("hidden");
    miniEl.innerHTML = `<img src="${currentScanThumb}" alt="thumb" />`;
  } else {
    imgEl.classList.add("hidden");
    emojiEl.classList.remove("hidden");
    emojiEl.textContent = p.emoji;
    miniEl.textContent = p.emoji;
  }
  document.getElementById("cropDetectedName").textContent = p.name;
}

function renderAiResultPage() {
  const p = currentScanDraft;
  const s = currentScanScale;
  const u = activeUser();

  const thumbBox = document.getElementById("aiResThumbBox");
  thumbBox.innerHTML = currentScanThumb ? `<img src="${currentScanThumb}" alt="food" />` : p.emoji;

  document.getElementById("aiResNameInput").value = p.name;
  document.getElementById("aiResPortionSub").textContent = `估算总重 ${Math.round(p.grams * s)}g · 置信度 97%`;

  const kcal = Math.round(p.calories * s);
  document.getElementById("aiResKcalVal").textContent = kcal;
  document.getElementById("aiResCarbsVal").textContent = `${(p.carbs * s).toFixed(1)} g`;
  document.getElementById("aiResProteinVal").textContent = `${(p.protein * s).toFixed(1)} g`;
  document.getElementById("aiResFatVal").textContent = `${(p.fat * s).toFixed(1)} g`;

  const budgetPct = Math.min(100, Math.round((kcal / Math.max(800, u.dailyCalTarget)) * 100));
  document.getElementById("aiResBudgetPct").textContent = `${budgetPct}%`;

  const circ = 276.5;
  document.getElementById("aiResultRing").style.strokeDashoffset = (circ * (1 - budgetPct / 100)).toFixed(1);
  document.getElementById("aiResAdvice1").textContent = p.advice1;
  document.getElementById("aiResAdvice2").textContent = p.advice2;
}

/* ==================== 6. 分享界面（仅 单日/趋势/日历 + 文字） ==================== */
function renderShareView() {
  const u = activeUser();
  const sorted = [...u.weights].sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  const latestKg = sorted.length ? sorted[0].kg : u.initKg;
  const lost = convertFromKg(u.initKg - latestKg).toFixed(1);
  const hide = state.shareHideNum;

  document.querySelectorAll("#sharePrimaryTabs .seg-main-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.shareMode === state.shareMode);
  });
  document.getElementById("shareSubTabs").classList.toggle("hidden", state.shareMode !== "image");
  document.querySelectorAll("#shareSubTabs .share-sub-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tpl === state.shareTpl);
  });

  const stage = document.getElementById("sharePreviewStage");
  if (state.shareMode === "text") {
    stage.innerHTML = `
      <div class="share-text-box">【体重日记 · 打卡第 ${u.weights.length} 次】
📅 日期：${formatDateOffset(0)}
⚖️ 当前体重：${hide ? "**.* " + state.unit : convertFromKg(latestKg).toFixed(1) + " " + state.unit}
📉 累计变化：已减 ${lost} ${state.unit}
✨ 继续保持稳稳的节奏！</div>
    `;
    return;
  }

  if (state.shareTpl === "day") {
    stage.innerHTML = `
      <div class="share-poster-ice">
        <span style="font-size:12px;color:#7c8b96;">体重日记 · 今日打卡</span>
        <div class="ice-avatar mid" style="background:#fff;">👤</div>
        <div style="font-size:36px;font-weight:800;color:var(--primary);margin:6px 0;">
          ${hide ? "**.*" : convertFromKg(latestKg).toFixed(1)} <small style="font-size:14px;">${state.unit}</small>
        </div>
        <div style="font-size:13px;color:#526270;">较初始已减 ${lost} ${state.unit} · 状态很好 🌱</div>
      </div>
    `;
  } else if (state.shareTpl === "trend") {
    const asc = [...sorted].reverse().slice(-7);
    const svgHtml = buildPinkTrendSvg(asc, 290, 120);
    stage.innerHTML = `
      <div class="share-poster-white">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;">
          <strong>体重趋势</strong>
          <span style="color:#7c8b96;">近 ${asc.length} 次记录</span>
        </div>
        <svg viewBox="0 0 290 120" style="width:100%;height:125px;overflow:visible;">${svgHtml}</svg>
        <div style="display:flex;justify-content:space-between;margin-top:10px;font-size:12px;color:#526270;">
          <span>累计变化：<b>-${lost} ${state.unit}</b></span>
          <span>当前：<b>${hide ? "**.*" : convertFromKg(latestKg).toFixed(1)} ${state.unit}</b></span>
        </div>
      </div>
    `;
  } else {
    const checkedDays = new Set(u.weights.map((w) => Number(w.date.split("-")[2])));
    let cells = "";
    for (let d = 1; d <= 30; d++) {
      cells += `<div class="share-cal-day ${checkedDays.has(d) ? "checked" : ""}">${d}</div>`;
    }
    stage.innerHTML = `
      <div class="share-poster-white">
        <div style="display:flex;justify-content:space-between;font-size:13px;">
          <strong>11 月打卡日历</strong>
          <span style="color:var(--pink-accent);font-weight:700;">已记录 ${checkedDays.size} 天</span>
        </div>
        <div class="share-cal-grid">${cells}</div>
      </div>
    `;
  }
}

/* ==================== 7. 统计、目标、我的二级页 ==================== */
function buildPinkTrendSvg(ascList, W = 330, H = 140) {
  if (!ascList.length) return `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#7c8b96" font-size="12">暂无趋势数据</text>`;
  const vals = ascList.map((w) => convertFromKg(w.kg));
  const minV = Math.min(...vals) - 0.5;
  const maxV = Math.max(...vals) + 0.5;
  const span = Math.max(1, maxV - minV);
  const padX = 20, padT = 18, padB = 22;

  const pts = ascList.map((w, i) => {
    const x = ascList.length === 1 ? W / 2 : padX + (i * (W - padX * 2)) / (ascList.length - 1);
    const y = padT + ((maxV - convertFromKg(w.kg)) / span) * (H - padT - padB);
    return { x, y, val: convertFromKg(w.kg).toFixed(1), label: w.date.slice(5) };
  });

  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const grid = [0.25, 0.55, 0.85]
    .map((r) => `<line x1="${padX}" y1="${(H * r).toFixed(0)}" x2="${W - padX}" y2="${(H * r).toFixed(0)}" stroke="#eceef2" stroke-dasharray="3 3" />`)
    .join("");
  const dots = pts
    .map(
      (p) => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.6" fill="#ffffff" stroke="#D97092" stroke-width="2.2"></circle>
      <text x="${p.x.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#526270">${p.val}</text>
      <text x="${p.x.toFixed(1)}" y="${H - 4}" text-anchor="middle" font-size="9" fill="#9aa6b0">${p.label}</text>
    `
    )
    .join("");
  return `${grid}<path d="${path}" fill="none" stroke="#D97092" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>${dots}`;
}

function renderStatsView() {
  const u = activeUser();
  let asc = [...u.weights].sort((a, b) => a.date.localeCompare(b.date));
  if (state.statsRange === "7") asc = asc.slice(-7);
  else if (state.statsRange === "30") asc = asc.slice(-30);

  const vals = asc.map((w) => convertFromKg(w.kg));
  if (vals.length) {
    const maxV = Math.max(...vals).toFixed(1);
    const minV = Math.min(...vals).toFixed(1);
    const avgV = (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
    const delta = (vals[vals.length - 1] - vals[0]).toFixed(1);
    document.getElementById("statsHeroDelta").textContent = `${delta > 0 ? "+" : ""}${delta} ${state.unit}`;
    document.getElementById("statsMaxVal").textContent = maxV;
    document.getElementById("statsMinVal").textContent = minV;
    document.getElementById("statsAvgVal").textContent = avgV;
  }

  document.getElementById("statsTrendSvg").innerHTML = buildPinkTrendSvg(asc, 330, 140);
  const latestKg = u.weights.length ? u.weights[0].kg : u.initKg;
  const bmi = +(latestKg / Math.pow(u.heightCm / 100, 2)).toFixed(1);
  document.getElementById("statsTotalDays").textContent = `${new Set(u.weights.map((w) => w.date)).size} 天`;
  document.getElementById("statsBmiVal").textContent = `${bmi} ${bmi < 24 ? "正常" : "偏高"}`;
}

function renderCompareView() {
  const u = activeUser();
  const latestKg = u.weights.length ? u.weights[0].kg : u.initKg;
  const delta = (convertFromKg(latestKg) - convertFromKg(u.initKg)).toFixed(1);
  const bmi0 = +(u.initKg / Math.pow(u.heightCm / 100, 2)).toFixed(1);
  const bmi1 = +(latestKg / Math.pow(u.heightCm / 100, 2)).toFixed(1);
  const todayKcal = u.meals.filter((m) => m.date === formatDateOffset(0)).reduce((s, m) => s + m.calories, 0);
  const pct = Math.min(100, Math.max(0, Math.round(((u.initKg - latestKg) / Math.max(0.5, u.initKg - u.targetKg)) * 100)));

  document.getElementById("compareHeroDiff").textContent = `${delta > 0 ? "+" : ""}${delta} ${state.unit}`;
  document.getElementById("compareInitVal").textContent = `${convertFromKg(u.initKg).toFixed(1)} ${state.unit}`;
  document.getElementById("compareNowVal").textContent = `${convertFromKg(latestKg).toFixed(1)} ${state.unit}`;
  document.getElementById("compareBmiDelta").textContent = `${bmi0} → ${bmi1}`;
  document.getElementById("compareTodayKcal").textContent = `${todayKcal} 千卡`;
  document.getElementById("compareGoalPct").textContent = `${pct}%`;
}

function renderGoalsView() {
  const u = activeUser();
  const latestKg = u.weights.length ? u.weights[0].kg : u.initKg;
  const pct = Math.min(100, Math.max(0, Math.round(((u.initKg - latestKg) / Math.max(0.5, u.initKg - u.targetKg)) * 100)));
  const lost = convertFromKg(u.initKg - latestKg).toFixed(1);
  const remain = convertFromKg(Math.max(0, latestKg - u.targetKg)).toFixed(1);

  document.getElementById("goalPctText").textContent = `${pct}%`;
  document.getElementById("goalProgressBar").style.width = `${pct}%`;
  document.getElementById("goalSummaryNote").textContent =
    `已减 ${lost} ${state.unit}，距离目标 ${convertFromKg(u.targetKg).toFixed(1)} ${state.unit} 还有 ${remain} ${state.unit}`;
  document.getElementById("goalCardInit").textContent = `${convertFromKg(u.initKg).toFixed(1)} ${state.unit}`;
  document.getElementById("goalCardTarget").textContent = `${convertFromKg(u.targetKg).toFixed(1)} ${state.unit}`;
  document.getElementById("editGoalInitInput").value = u.initKg;
  document.getElementById("editGoalTargetInput").value = u.targetKg;
  document.getElementById("editGoalCalInput").value = u.dailyCalTarget;
}

function renderMine() {
  const u = activeUser();
  const latestKg = u.weights.length ? u.weights[0].kg : u.initKg;
  const lost = convertFromKg(u.initKg - latestKg).toFixed(1);
  document.getElementById("mineUserName").textContent = u.name;
  document.getElementById("mineUserSub").textContent = `已坚持记录 ${u.weights.length} 次 · 累计减重 ${lost} ${state.unit}`;
  document.getElementById("menuProfileVal").textContent = `${u.heightCm}cm`;
  document.getElementById("menuUsersCount").textContent = `${state.users.length} 位成员`;
  document.getElementById("menuUnitVal").textContent = state.unit;
  document.getElementById("menuReminderVal").textContent = state.reminderTime;
}

function renderUserManage() {
  const active = activeUser();
  document.getElementById("umActiveName").textContent = active.name;
  document.getElementById("umActiveMeta").textContent = `${active.heightCm}cm · 目标 ${convertFromKg(active.targetKg).toFixed(1)} ${state.unit}`;
  document.getElementById("userManageList").innerHTML = state.users
    .map(
      (u) => `
      <button class="form-row-btn" onclick="switchActiveUser('${u.id}');navigateTo('view-home');">
        <span>👤 ${u.name} (${u.gender} · ${u.heightCm}cm)</span>
        <span class="row-right">${u.id === active.id ? "当前使用" : "切换"} ›</span>
      </button>
    `
    )
    .join("");
}

function renderProfileView() {
  const u = activeUser();
  document.getElementById("profNameHeading").textContent = u.name;
  document.getElementById("profGenderVal").textContent = u.gender;
  document.getElementById("profAgeVal").textContent = `${u.age} 岁`;
  document.getElementById("profHeightVal").textContent = `${u.heightCm} cm`;
  document.getElementById("profInitVal").textContent = `${convertFromKg(u.initKg).toFixed(1)} ${state.unit}`;
}

function renderUnitView() {
  document.querySelectorAll("#unitPickerList .dark-unit-opt").forEach((b) => {
    b.classList.toggle("active", b.dataset.unit === state.unit);
  });
}

function renderTagsView() {
  document.getElementById("tagsGrid").innerHTML = TAG_GROUPS.map(
    (g, idx) => `
    <div class="tag-grid-card ${state.selectedTagCard === idx ? "active" : ""}" onclick="selectTagCard(${idx})">
      <strong>${g.title}</strong>
      <span>${g.icons}</span>
    </div>
  `
  ).join("");
}

window.selectTagCard = function (idx) {
  state.selectedTagCard = idx;
  saveState();
  renderTagsView();
};

function renderThemeView() {
  const u = activeUser();
  const latestKg = u.weights.length ? u.weights[0].kg : u.initKg;
  document.getElementById("themePreviewWeight").textContent = `${convertFromKg(latestKg).toFixed(1)} ${state.unit}`;
  document.getElementById("themeColorGrid").innerHTML = THEME_COLORS.map(
    (hex) => `
    <button class="swatch-btn ${state.themeColor === hex ? "active" : ""}" style="background:${hex}" onclick="pickThemeColor('${hex}')">
      ${state.themeColor === hex ? "✓" : ""}
    </button>
  `
  ).join("");
}

window.pickThemeColor = function (hex) {
  applyThemeColor(hex);
  renderThemeView();
  showToast("已预览新主题配色");
};

function renderPeriodView() {
  const labels = ["一", "二", "三", "四", "五", "六", "日"];
  document.getElementById("periodDotsRow").innerHTML = labels
    .map(
      (lb, i) => `
      <button class="p-dot-btn ${state.periodDots[i] ? "active" : ""}" onclick="togglePeriodDot(${i})">${lb}</button>
    `
    )
    .join("");
}

window.togglePeriodDot = function (i) {
  state.periodDots[i] = !state.periodDots[i];
  saveState();
  renderPeriodView();
};

function renderBmrView() {
  const u = activeUser();
  const latestKg = u.weights.length ? u.weights[0].kg : u.initKg;
  const bmr = Math.round(10 * latestKg + 6.25 * u.heightCm - 5 * u.age + (u.gender === "男" ? 5 : -161));
  const tdee = Math.round(bmr * state.activityFactor);
  const suggest = Math.max(1200, tdee - 300);

  document.getElementById("bmrWeightVal").textContent = `${convertFromKg(latestKg).toFixed(1)} ${state.unit}`;
  document.getElementById("bmrHeightVal").textContent = `${u.heightCm} cm`;
  document.getElementById("bmrAgeVal").textContent = `${u.age} 岁`;
  document.getElementById("bmrActivityVal").textContent = state.activityLabel;
  document.getElementById("bmrResultKcal").textContent = `${suggest} 千卡`;
  document.getElementById("bmrBaseMeta").textContent = `基础代谢 BMR：${bmr} 千卡 · 总消耗：${tdee} 千卡`;
}

function renderBodyfatView() {
  const u = activeUser();
  const latestKg = u.weights.length ? u.weights[0].kg : u.initKg;
  const bmi = +(latestKg / Math.pow(u.heightCm / 100, 2)).toFixed(1);
  document.getElementById("bfWeightVal").textContent = `${convertFromKg(latestKg).toFixed(1)} ${state.unit}`;
  document.getElementById("bfLatestVal").textContent = `BMI ${bmi} · ${bmi < 24 ? "正常区间" : "建议关注"}`;
}

/* ==================== 8. 全局事件绑定 ==================== */
function bindAllEvents() {
  // 底部 3 栏切换
  document.querySelectorAll(".bottom-tab-bar .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.tab));
  });

  // 通用返回与跳转属性
  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => goBack(btn.dataset.back));
  });
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.nav));
  });
  document.querySelectorAll("[data-close-mask]").forEach((btn) => {
    btn.addEventListener("click", () => closeMask(btn.dataset.closeMask));
  });
  document.querySelectorAll(".sheet-mask").forEach((mask) => {
    mask.addEventListener("click", (e) => {
      if (e.target === mask && mask.id !== "modalAiLoading") mask.classList.remove("open");
    });
  });

  // 首页顶部与 FAB（严禁出现记体型、数据同步、AI 小记）
  document.getElementById("openCalBtn").addEventListener("click", () => {
    renderCalendarModal();
    openMask("sheetCalendar");
  });
  document.getElementById("openStatsFromHomeBtn").addEventListener("click", () => navigateTo("view-stats"));
  document.getElementById("openShareFromHomeBtn").addEventListener("click", () => navigateTo("view-share"));
  document.getElementById("openUserMenuBtn").addEventListener("click", () => {
    renderUserPopover();
    openMask("popoverUsers");
  });
  document.getElementById("homeFabAddBtn").addEventListener("click", () => openWeightKeypad());

  // 3×4 数字键盘
  document.querySelectorAll("#weightKeypad button").forEach((btn) => {
    btn.addEventListener("click", () => handleKeypadInput(btn.dataset.key));
  });
  document.querySelectorAll("#kpPeriodRow .kp-tag").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#kpPeriodRow .kp-tag").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      keypadPeriod = btn.dataset.period;
      document.getElementById("kpDateLabel").textContent = `今天 · ${keypadPeriod}`;
    });
  });
  document.getElementById("kpSaveBtn").addEventListener("click", saveWeightFromKeypad);
  document.getElementById("kpFullEditBtn").addEventListener("click", () => {
    saveWeightFromKeypad();
    const u = activeUser();
    if (u.weights.length) openRecordDetail(u.weights[0].id);
  });

  // 记录详情与备注编辑
  document.getElementById("detailEditWeightRow").addEventListener("click", () => {
    const rec = activeUser().weights.find((w) => w.id === editingRecordId);
    if (!rec) return;
    const opts = [];
    for (let k = 40; k <= 95; k += 0.5) {
      opts.push({ value: k.toFixed(1), label: `${convertFromKg(k).toFixed(1)} ${state.unit}` });
    }
    openWheelPicker("修改体重", opts, rec.kg.toFixed(1), (val) => {
      rec.kg = parseFloat(val);
      saveState();
      renderRecordDetail(rec);
    });
  });

  document.getElementById("detailEditFatRow").addEventListener("click", () => {
    const rec = activeUser().weights.find((w) => w.id === editingRecordId);
    if (!rec) return;
    const opts = [];
    for (let f = 14; f <= 38; f += 0.5) opts.push({ value: f.toFixed(1), label: `${f.toFixed(1)} %` });
    openWheelPicker("修改体脂率", opts, (rec.fat || 24.0).toFixed(1), (val) => {
      rec.fat = parseFloat(val);
      saveState();
      renderRecordDetail(rec);
    });
  });

  document.getElementById("detailEditPeriodRow").addEventListener("click", () => {
    const rec = activeUser().weights.find((w) => w.id === editingRecordId);
    if (!rec) return;
    const opts = ["晨起空腹", "餐后", "运动后", "睡前"].map((p) => ({ value: p, label: p }));
    openWheelPicker("选择测量时段", opts, rec.period, (val) => {
      rec.period = val;
      saveState();
      renderRecordDetail(rec);
    });
  });

  document.getElementById("detailEditMoodRow").addEventListener("click", () => {
    const rec = activeUser().weights.find((w) => w.id === editingRecordId);
    if (!rec) return;
    const opts = ["😊 开心", "🌿 平静", "💪 充满干劲", "😮‍💨 疲惫", "🍰 嘴馋"].map((m) => ({ value: m, label: m }));
    openWheelPicker("选择心情状态", opts, rec.mood, (val) => {
      rec.mood = val;
      saveState();
      renderRecordDetail(rec);
    });
  });

  document.getElementById("detailGoNoteRow").addEventListener("click", () => {
    const rec = activeUser().weights.find((w) => w.id === editingRecordId);
    document.getElementById("noteTextarea").value = rec ? rec.note || "" : "";
    navigateTo("view-note-editor");
  });

  document.querySelectorAll("#noteQuickTags .note-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const ta = document.getElementById("noteTextarea");
      ta.value += chip.dataset.text;
    });
  });

  document.getElementById("saveNoteBtn").addEventListener("click", () => {
    const rec = activeUser().weights.find((w) => w.id === editingRecordId);
    if (rec) {
      rec.note = document.getElementById("noteTextarea").value.trim();
      saveState();
      renderRecordDetail(rec);
    }
    goBack("view-record-detail");
    showToast("备注已保存");
  });

  document.getElementById("detailSaveBtn").addEventListener("click", () => {
    saveState();
    goBack("view-home");
    showToast("记录已更新");
  });

  document.getElementById("detailDeleteBtn").addEventListener("click", () => {
    const u = activeUser();
    u.weights = u.weights.filter((w) => w.id !== editingRecordId);
    saveState();
    goBack("view-home");
    showToast("已删除该记录");
  });

  // 日历控制
  document.getElementById("calPrevBtn").addEventListener("click", () => {
    calMonth -= 1;
    if (calMonth < 0) { calMonth = 11; calYear -= 1; }
    renderCalendarModal();
  });
  document.getElementById("calNextBtn").addEventListener("click", () => {
    calMonth += 1;
    if (calMonth > 11) { calMonth = 0; calYear += 1; }
    renderCalendarModal();
  });
  document.getElementById("calBackTodayBtn").addEventListener("click", () => {
    const d = new Date();
    calYear = d.getFullYear();
    calMonth = d.getMonth();
    calSelectedDate = formatDateOffset(0);
    renderCalendarModal();
  });

  // 多用户气泡菜单按钮
  document.getElementById("popAddUserBtn").addEventListener("click", () => {
    closeMask("popoverUsers");
    openMask("modalNewUser");
  });
  document.getElementById("popManageUsersBtn").addEventListener("click", () => {
    closeMask("popoverUsers");
    navigateTo("view-user-manage");
  });
  document.getElementById("popGoalBtn").addEventListener("click", () => {
    closeMask("popoverUsers");
    navigateTo("view-goals");
  });
  document.getElementById("popStatsBtn").addEventListener("click", () => {
    closeMask("popoverUsers");
    navigateTo("view-stats");
  });
  document.getElementById("openNewUserModalBtn").addEventListener("click", () => openMask("modalNewUser"));

  document.getElementById("confirmNewUserBtn").addEventListener("click", () => {
    const name = document.getElementById("newUserNameInput").value.trim();
    if (!name) {
      showToast("请输入成员名称");
      return;
    }
    const newId = "u" + Date.now();
    state.users.push({
      id: newId,
      name,
      gender: "女",
      age: 25,
      heightCm: 165,
      initKg: 58.0,
      targetKg: 53.0,
      dailyCalTarget: 1500,
      weights: [{ id: Date.now(), date: formatDateOffset(0), time: "08:00", kg: 58.0, fat: 25.0, period: "晨起空腹", mood: "😊 开心", note: "新建账号初始记录" }],
      meals: [],
    });
    state.activeUserId = newId;
    document.getElementById("newUserNameInput").value = "";
    saveState();
    closeMask("modalNewUser");
    renderHome();
    if (document.getElementById("view-user-manage").classList.contains("active")) renderUserManage();
    showToast(`已创建并切换到「${name}」`);
  });

  document.getElementById("pickerConfirmBtn").addEventListener("click", () => {
    if (pickerCallback) pickerCallback(pickerCurrentValue);
    closeMask("sheetPicker");
  });

  // 拍照页与 AI 识图流转
  document.querySelectorAll("#camPresetChips .mini-chip").forEach((btn) => {
    btn.addEventListener("click", () => selectCameraPreset(btn.dataset.preset));
  });
  document.querySelectorAll(".cam-mode-switch .mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cam-mode-switch .mode-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (btn.dataset.mode === "album") document.getElementById("camAlbumInput").click();
    });
  });

  const cycleSample = () => {
    const keys = Object.keys(FOOD_PRESETS);
    const next = keys[(keys.indexOf(currentScanPresetKey) + 1) % keys.length];
    selectCameraPreset(next);
    showToast(`已切换示例：${FOOD_PRESETS[next].name}`);
  };
  document.getElementById("camQuickSwitchBtn").addEventListener("click", cycleSample);
  document.getElementById("camNextSampleBtn").addEventListener("click", cycleSample);

  document.getElementById("camAlbumInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      currentScanThumb = ev.target.result;
      const preview = document.getElementById("camLivePreviewImg");
      preview.src = currentScanThumb;
      preview.classList.remove("hidden");
      triggerAiLoadingAndCrop();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("camShutterBtn").addEventListener("click", triggerAiLoadingAndCrop);
  document.getElementById("cropRetakeBtn").addEventListener("click", () => navigateTo("view-camera"));
  document.getElementById("cropConfirmAnalyzeBtn").addEventListener("click", () => {
    renderAiResultPage();
    navigateTo("view-ai-result");
  });

  document.querySelectorAll("#aiMealTypeRow .seg-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#aiMealTypeRow .seg-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentScanMealType = btn.dataset.meal;
    });
  });
  document.querySelectorAll("#aiScaleRow .seg-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#aiScaleRow .seg-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentScanScale = parseFloat(btn.dataset.scale);
      renderAiResultPage();
    });
  });

  document.getElementById("aiResRetakeBtn").addEventListener("click", () => navigateTo("view-camera"));
  document.getElementById("aiResSaveBtn").addEventListener("click", () => {
    const u = activeUser();
    const p = currentScanDraft;
    const s = currentScanScale;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const customName = document.getElementById("aiResNameInput").value.trim() || p.name;

    u.meals.unshift({
      id: Date.now(),
      date: formatDateOffset(0),
      time: hhmm,
      mealType: currentScanMealType,
      name: customName,
      calories: Math.round(p.calories * s),
      carbs: +(p.carbs * s).toFixed(1),
      protein: +(p.protein * s).toFixed(1),
      fat: +(p.fat * s).toFixed(1),
      emoji: p.emoji,
      thumb: currentScanThumb,
    });
    saveState();
    navigateTo("view-home");
    showToast("AI 识图饮食已记入主页 ✨");
  });

  // 分享页事件（仅 单日 / 趋势 / 日历 + 文字）
  document.querySelectorAll("#sharePrimaryTabs .seg-main-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.shareMode = btn.dataset.shareMode;
      renderShareView();
    });
  });
  document.querySelectorAll("#shareSubTabs .share-sub-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.shareTpl = btn.dataset.tpl;
      renderShareView();
    });
  });
  document.getElementById("shareHideNumToggle").addEventListener("change", (e) => {
    state.shareHideNum = e.target.checked;
    renderShareView();
  });
  document.getElementById("shareSaveBtn").addEventListener("click", () => showToast("已保存到本地相册 / 剪贴板"));
  document.getElementById("shareSendBtn").addEventListener("click", () => showToast("分享面板已就绪"));

  // 目标编辑与统计范围
  document.getElementById("openGoalEditSheetBtn").addEventListener("click", () => openMask("sheetGoalEdit"));
  document.getElementById("goalFabBtn").addEventListener("click", () => openMask("sheetGoalEdit"));
  document.getElementById("saveGoalEditBtn").addEventListener("click", () => {
    const u = activeUser();
    u.initKg = parseFloat(document.getElementById("editGoalInitInput").value) || u.initKg;
    u.targetKg = parseFloat(document.getElementById("editGoalTargetInput").value) || u.targetKg;
    u.dailyCalTarget = parseInt(document.getElementById("editGoalCalInput").value, 10) || u.dailyCalTarget;
    saveState();
    closeMask("sheetGoalEdit");
    renderGoalsView();
    showToast("目标已更新");
  });

  document.querySelectorAll("#statsRangeBtns .mini-range").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#statsRangeBtns .mini-range").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.statsRange = btn.dataset.range;
      renderStatsView();
    });
  });

  // 我的 & 二级页事件
  document.getElementById("mineOpenProfileGearBtn").addEventListener("click", () => navigateTo("view-profile"));

  document.getElementById("pickGenderBtn").addEventListener("click", () => {
    const u = activeUser();
    openWheelPicker("选择性别", [{ value: "女", label: "女" }, { value: "男", label: "男" }], u.gender, (val) => {
      u.gender = val;
      saveState();
      renderProfileView();
    });
  });
  document.getElementById("pickAgeBtn").addEventListener("click", () => {
    const u = activeUser();
    const opts = [];
    for (let a = 16; a <= 65; a++) opts.push({ value: String(a), label: `${a} 岁` });
    openWheelPicker("选择年龄", opts, String(u.age), (val) => {
      u.age = parseInt(val, 10);
      saveState();
      renderProfileView();
    });
  });
  document.getElementById("pickHeightBtn").addEventListener("click", () => {
    const u = activeUser();
    const opts = [];
    for (let h = 145; h <= 195; h++) opts.push({ value: String(h), label: `${h} cm` });
    openWheelPicker("选择身高", opts, String(u.heightCm), (val) => {
      u.heightCm = parseInt(val, 10);
      saveState();
      renderProfileView();
    });
  });
  document.getElementById("pickInitWeightBtn").addEventListener("click", () => {
    const u = activeUser();
    const opts = [];
    for (let k = 42; k <= 95; k += 0.5) opts.push({ value: k.toFixed(1), label: `${convertFromKg(k).toFixed(1)} ${state.unit}` });
    openWheelPicker("修改初始体重", opts, u.initKg.toFixed(1), (val) => {
      u.initKg = parseFloat(val);
      saveState();
      renderProfileView();
    });
  });

  // 全屏体重单位切换
  let pendingUnit = state.unit;
  document.querySelectorAll("#unitPickerList .dark-unit-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#unitPickerList .dark-unit-opt").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      pendingUnit = btn.dataset.unit;
    });
  });
  document.getElementById("confirmUnitBtn").addEventListener("click", () => {
    state.unit = pendingUnit;
    saveState();
    goBack("view-mine");
    showToast(`已切换体重单位为：${state.unit}`);
  });

  document.getElementById("saveThemeBtn").addEventListener("click", () => {
    goBack("view-mine");
    showToast("主题皮肤已应用");
  });

  document.getElementById("pickRemTimeBtn").addEventListener("click", () => {
    const opts = ["07:00", "07:30", "08:00", "08:30", "09:00", "21:30", "22:00"].map((t) => ({ value: t, label: t }));
    openWheelPicker("提醒时间", opts, state.reminderTime, (val) => {
      state.reminderTime = val;
      document.getElementById("remTimeVal").textContent = val;
      saveState();
    });
  });
  document.querySelectorAll("#remWeekDays .wk-pill").forEach((btn) => {
    btn.addEventListener("click", () => btn.classList.toggle("active"));
  });
  document.getElementById("saveReminderBtn").addEventListener("click", () => {
    state.reminderOn = document.getElementById("remSwitch").checked;
    saveState();
    goBack("view-mine");
    showToast("提醒设置已保存");
  });

  document.getElementById("submitFeedbackBtn").addEventListener("click", () => {
    document.getElementById("feedbackInput").value = "";
    goBack("view-mine");
    showToast("感谢您的宝贵反馈！");
  });

  document.querySelectorAll("#vipPlanGrid .vip-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#vipPlanGrid .vip-card").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
  document.getElementById("vipActionBtn").addEventListener("click", () => {
    showToast("原型演示：已为您临时激活会员权益预览 ✨");
    goBack("view-mine");
  });

  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    const u = activeUser();
    const rows = ["日期,时间,时段,体重(kg),体脂(%),心情,备注"];
    u.weights.forEach((w) => {
      rows.push(`${w.date},${w.time},${w.period},${w.kg},${w.fat || ""},${w.mood},${(w.note || "").replace(/,/g, "，")}`);
    });
    const blob = new Blob(["\ufeff" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${u.name}_体重日记.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出 CSV 表格");
  });

  document.getElementById("pickActivityBtn").addEventListener("click", () => {
    const opts = [
      { value: "1.2|久坐少动", label: "久坐少动 (×1.2)" },
      { value: "1.375|轻度活动", label: "轻度活动 (×1.375)" },
      { value: "1.55|中度运动", label: "中度运动 (×1.55)" },
      { value: "1.725|高强度训练", label: "高强度训练 (×1.725)" },
    ];
    openWheelPicker("选择活动强度", opts, `${state.activityFactor}|${state.activityLabel}`, (val) => {
      const [factor, label] = val.split("|");
      state.activityFactor = parseFloat(factor);
      state.activityLabel = label;
      saveState();
      renderBmrView();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyThemeColor(state.themeColor || "#243747");
  bindAllEvents();
  selectCameraPreset("salad");
  renderHome();
});
