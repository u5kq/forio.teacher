/**
 * NOA v2 — desktop-first shell interactions
 * Lightweight native JavaScript; no dependencies.
 */
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const commandOverlay = document.querySelector("#command-overlay");
const shortcutsOverlay = document.querySelector("#shortcuts-overlay");
const commandInput = document.querySelector("#command-input");
const commandItems = [...document.querySelectorAll(".command-item")];
let commandIndex = 0;
let pendingG = false;
let gTimer;

function closeOverlays() {
  commandOverlay.hidden = true;
  shortcutsOverlay.hidden = true;
}
function openCommand() {
  closeOverlays();
  commandOverlay.hidden = false;
  commandInput.value = "";
  filterCommands("");
  commandInput.focus();
}
function openShortcuts() {
  closeOverlays();
  shortcutsOverlay.hidden = false;
}
function filterCommands(value) {
  const q = value.trim().toLocaleLowerCase("ja");
  commandItems.forEach(item => {
    item.hidden = !item.textContent.toLocaleLowerCase("ja").includes(q);
  });
  commandIndex = 0;
  markCommand();
}
function markCommand() {
  const visible = commandItems.filter(item => !item.hidden);
  visible.forEach((item, index) => item.classList.toggle("is-selected", index === commandIndex));
}
function moveCommand(direction) {
  const visible = commandItems.filter(item => !item.hidden);
  if (!visible.length) return;
  commandIndex = (commandIndex + direction + visible.length) % visible.length;
  markCommand();
  visible[commandIndex].scrollIntoView({block:"nearest"});
}
function goTo(hash) {
  const link = document.querySelector('.nav-link[href="' + hash + '"]');
  if (hash === "./schedule.html") { location.href = hash; return; }
  if (link) link.click();
  else location.hash = hash;
  closeOverlays();
}

document.querySelectorAll("[data-open-command]").forEach(button => button.addEventListener("click", openCommand));
document.querySelectorAll("[data-open-shortcuts]").forEach(button => button.addEventListener("click", openShortcuts));
document.querySelectorAll("[data-close-overlays]").forEach(button => button.addEventListener("click", closeOverlays));
[commandOverlay, shortcutsOverlay].forEach(overlay => overlay.addEventListener("click", event => {
  if (event.target === overlay) closeOverlays();
}));
commandInput.addEventListener("input", () => filterCommands(commandInput.value));
commandInput.addEventListener("keydown", event => {
  if (event.key === "ArrowDown") { event.preventDefault(); moveCommand(1); }
  if (event.key === "ArrowUp") { event.preventDefault(); moveCommand(-1); }
  if (event.key === "Enter") {
    const visible = commandItems.filter(item => !item.hidden);
    if (visible[commandIndex]) visible[commandIndex].click();
  }
});
commandItems.forEach(item => item.addEventListener("click", () => closeOverlays()));

document.addEventListener("keydown", event => {
  const target = event.target;
  const typing = target instanceof HTMLElement && (target.isContentEditable || ["INPUT","TEXTAREA","SELECT"].includes(target.tagName));
  if (event.key === "Escape") { closeOverlays(); pendingG = false; return; }
  if (typing || event.altKey || event.ctrlKey && event.key.toLowerCase() !== "k" || event.metaKey && event.key.toLowerCase() !== "k") return;
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openCommand(); return; }
  if (commandOverlay.hidden === false || shortcutsOverlay.hidden === false) return;
  if (event.key === "?") { event.preventDefault(); openShortcuts(); return; }
  if (pendingG) {
    clearTimeout(gTimer); pendingG = false;
    const routes = {h:"#home",s:"./schedule.html",e:"./timetable.html",c:"#class",t:"#tools"};
    if (routes[event.key.toLowerCase()]) { event.preventDefault(); goTo(routes[event.key.toLowerCase()]); }
    return;
  }
  if (event.key.toLowerCase() === "g") {
    pendingG = true;
    gTimer = setTimeout(() => { pendingG = false; }, 900);
  }
});

document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const target = link.getAttribute("href");
    if (!target || !target.startsWith("#")) return;
    document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(item => {
      item.classList.toggle("is-active", item.getAttribute("href") === target);
    });
  });
});


// STEP 03 — reusable component demonstrations and accessible feedback.
const toastRegion = document.querySelector("#noa-toast-region");
let toastTimer;
function showToast(message) {
  if (!toastRegion) return;
  toastRegion.replaceChildren();
  const toast = document.createElement("div");
  toast.className = "noa-toast";
  const mark = document.createElement("span");
  mark.className = "noa-toast-mark";
  mark.textContent = "✓";
  const text = document.createElement("span");
  text.textContent = message;
  toast.append(mark, text);
  toastRegion.append(toast);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.remove(), 3200);
}
document.querySelectorAll("[data-demo-toast]").forEach(button => {
  button.addEventListener("click", () => showToast(button.dataset.demoToast || "操作が完了しました。"));
});
const demoConfirm = document.querySelector("#demo-confirm-overlay");
document.querySelectorAll("[data-open-demo-confirm]").forEach(button => button.addEventListener("click", () => { demoConfirm.hidden = false; }));
document.querySelectorAll("[data-close-demo-confirm]").forEach(button => button.addEventListener("click", () => { demoConfirm.hidden = true; }));
document.querySelectorAll("[data-accept-demo-confirm]").forEach(button => button.addEventListener("click", () => {
  demoConfirm.hidden = true;
  showToast("確認しました。サンプルのためデータ変更はありません。");
}));
if (demoConfirm) demoConfirm.addEventListener("click", event => { if (event.target === demoConfirm) demoConfirm.hidden = true; });
const demoFilter = document.querySelector("#demo-filter");
if (demoFilter) demoFilter.addEventListener("input", () => {
  const query = demoFilter.value.trim().toLocaleLowerCase("ja");
  const rows = [...document.querySelectorAll("#demo-table-body tr")];
  let visible = 0;
  rows.forEach(row => {
    const match = row.dataset.search.toLocaleLowerCase("ja").includes(query);
    row.hidden = !match;
    if (match) visible++;
  });
  const empty = document.querySelector("#demo-empty");
  if (empty) empty.hidden = visible !== 0;
});


// STEP 05 — personal home dashboard (local demo data only).
const todayDate = document.querySelector("#today-date");
if (todayDate) {
  const now = new Date();
  todayDate.textContent = new Intl.DateTimeFormat("ja-JP", {year:"numeric",month:"long",day:"numeric",weekday:"long"}).format(now);
}
const taskList = document.querySelector("#task-list");
const taskForm = document.querySelector("#task-add-form");
const taskInput = document.querySelector("#task-input");
const taskProgress = document.querySelector("#task-progress");
const taskSummary = document.querySelector("#summary-tasks");
const taskStorageKey = "noa.home.tasks.v1";
const starterTasks = [
  {id:"prep",text:"明日の授業準備",done:false},
  {id:"print",text:"配布プリントの確認",done:false}
];
let tasks = starterTasks;
try {
  const saved = localStorage.getItem(taskStorageKey);
  if (saved) {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) tasks = parsed.filter(item => item && typeof item.id === "string" && typeof item.text === "string").slice(0,100);
  }
} catch { /* Private browsing or blocked storage: keep the in-memory list usable. */ }
function saveTasks() {
  try { localStorage.setItem(taskStorageKey, JSON.stringify(tasks)); } catch { /* Keep current session usable without storage. */ }
}
function renderTasks() {
  if (!taskList) return;
  taskList.replaceChildren();
  let done = 0;
  tasks.forEach(task => {
    if (task.done) done++;
    const li = document.createElement("li");
    li.className = "task-item" + (task.done ? " is-done" : "");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(task.done);
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });
    const span = document.createElement("span");
    span.textContent = task.text;
    label.append(checkbox, span);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.setAttribute("aria-label", task.text + "を削除");
    remove.textContent = "×";
    remove.addEventListener("click", () => {
      tasks = tasks.filter(item => item.id !== task.id);
      saveTasks();
      renderTasks();
    });
    li.append(label, remove);
    taskList.append(li);
  });
  if (taskProgress) taskProgress.textContent = done + " / " + tasks.length + " 完了";
  if (taskSummary) taskSummary.textContent = String(tasks.length - done);
}
if (taskForm && taskInput) taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const value = taskInput.value.trim();
  if (!value) { taskInput.focus(); return; }
  if (tasks.length >= 100) { showToast("タスクは100件まで登録できます。"); return; }
  tasks.unshift({id: "task-" + Date.now() + "-" + Math.random().toString(36).slice(2,7),text:value,done:false});
  saveTasks();
  renderTasks();
  taskInput.value = "";
  taskInput.focus();
});
const clearDoneTasks = document.querySelector("#clear-done-tasks");
if (clearDoneTasks) clearDoneTasks.addEventListener("click", () => {
  const before = tasks.length;
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  renderTasks();
  showToast(before === tasks.length ? "完了済みのタスクはありません。" : "完了済みのタスクを整理しました。");
});
renderTasks();


// STEP 07 — show the teacher's real saved timetable on the home dashboard.
const homeScheduleList = document.querySelector("#home-day-schedule");
if (homeScheduleList) {
  const now = new Date();
  const dayIndex = (now.getDay() + 6) % 7;
  const savedTimetable = (() => { try { return JSON.parse(localStorage.getItem("noa.timetable.v1") || "null"); } catch { return null; } })();
  const savedEvents = (() => { try { const value = JSON.parse(localStorage.getItem("noa.schedule.events.v1") || "[]"); return Array.isArray(value) ? value : []; } catch { return []; } })();
  const todayKey = [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");
  const specialDays = (() => { try { return JSON.parse(localStorage.getItem("noa.timetable.exceptions.v1") || "{}"); } catch { return {}; } })();
  const specialToday = specialDays && specialDays[todayKey];
  const lessonPeriods = specialToday && Array.isArray(specialToday.periods)
    ? specialToday.periods.map((entry,i) => ({...entry, order:i}))
    : savedTimetable && Array.isArray(savedTimetable.days) && Array.isArray(savedTimetable.periods)
      ? (savedTimetable.days[dayIndex] || []).map((entry,i) => ({...entry, ...(savedTimetable.periods[i] || {}), order:i, status:"normal"}))
      : [];
  const lessons = lessonPeriods.filter(entry => entry.subject || entry.status === "cancelled");
  const extras = savedEvents.filter(event => event.date === todayKey);
  const rows = [
    ...lessons.map(item => ({start:item.start || "00:00", end:item.end || "", title:(item.status==="cancelled"?"休講 · ":item.status==="makeup"?"振替 · ":item.status==="changed"?"変更 · ":"")+(item.name || (item.order+1)+"時間目")+" · "+(item.subject || "授業"), detail:[item.className,item.room,item.sourceDate?"振替元 "+item.sourceDate:"",item.note||""].filter(Boolean).join(" · ")})),
    ...extras.map(item => ({start:item.start,end:item.end,title:item.title,detail:item.location || "予定"}))
  ].sort((a,b) => a.start.localeCompare(b.start));
  homeScheduleList.replaceChildren();
  rows.forEach((item,i) => {
    const li=document.createElement("li"),time=document.createElement("time"),dot=document.createElement("span"),copy=document.createElement("div"),strong=document.createElement("strong"),small=document.createElement("small"),duration=document.createElement("span");
    time.textContent=item.start;dot.className="schedule-dot "+["dot-blue","dot-mint","dot-yellow"][i%3];strong.textContent=item.title;small.textContent=item.detail || "詳細未設定";duration.className="schedule-period";duration.textContent=item.end ? item.end : "";
    copy.append(strong,small);li.append(time,dot,copy,duration);homeScheduleList.append(li);
  });
  if (!rows.length) { const li=document.createElement("li");li.className="home-schedule-empty";li.textContent="今日の予定はまだ登録されていません。時間割エディターから登録できます。";homeScheduleList.append(li); }
  const count=document.querySelector("#summary-classes");if(count)count.textContent=String(lessons.filter(item=>item.status!=="cancelled").length);
}
