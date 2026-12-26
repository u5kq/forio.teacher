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
    const routes = {h:"#home",s:"#schedule",c:"#class",t:"#tools"};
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
