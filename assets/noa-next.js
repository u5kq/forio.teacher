(()=>{
"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const STORE={tasks:"noa.next.v1.tasks",memo:"noa.next.v1.memo",schedule:"noa.next.v1.schedule"};
const LESSON_STORE="noa.next.v1.lessons";
const icons={
home:'<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/>',
teach:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 22h8M12 18v4M8 9h8M8 13h5"/>',
class:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
library:'<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 4.5v17M8 6h8M8 10h8"/>',
workspace:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',plan:'<path d="M4 4h16v16H4zM8 8h8M8 12h5M8 16h7"/>',file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h8"/>',check:'<path d="m5 12 4 4L19 6"/><circle cx="12" cy="12" r="10"/>',board:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',inbox:'<path d="M4 4h16l2 11v5H2v-5zM2 15h6l2 3h4l2-3h6"/>',chart:'<path d="M4 19V5M4 19h17M8 15l4-4 3 2 5-7"/>',message:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8z"/>',briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>'};
function svg(name){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[name]||icons.file)+'</svg>'}
$$("[data-icon]").forEach(el=>el.innerHTML=svg(el.dataset.icon));
const read=(key,fallback)=>{try{const value=localStorage.getItem(key);return value===null?fallback:JSON.parse(value)}catch{return fallback}};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}};
let tasks=read(STORE.tasks,[]);if(!Array.isArray(tasks))tasks=[];
let schedule=read(STORE.schedule,[]);if(!Array.isArray(schedule))schedule=[];
const dateKey=(date=new Date())=>{const y=date.getFullYear(),m=String(date.getMonth()+1).padStart(2,"0"),d=String(date.getDate()).padStart(2,"0");return y+"-"+m+"-"+d};
const todayKey=dateKey();
let scheduleMigrated=false;
schedule=schedule.map(item=>{if(!item.date){scheduleMigrated=true;return {...item,date:todayKey}}return item});
if(scheduleMigrated)write(STORE.schedule,schedule);
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2200)}
function go(view){const target=$("#view-"+view);if(!target)return;$$(".view").forEach(el=>el.classList.toggle("active",el===target));$$("[data-view]").forEach(el=>el.classList.toggle("active",el.dataset.view===view));$("#breadcrumbCurrent").textContent=target.dataset.title;$("#sidebar").classList.remove("open");$("#mobileOverlay").classList.remove("show");window.scrollTo({top:0,behavior:"smooth"});history.replaceState(null,"","#"+view)}
function renderTasks(){const list=$("#taskList"),empty=$("#taskEmpty");list.innerHTML="";tasks.forEach(task=>{const li=document.createElement("li");li.className="task-item"+(task.done?" done":"");const check=document.createElement("input");check.type="checkbox";check.className="task-check";check.checked=!!task.done;check.setAttribute("aria-label","タスクを完了");check.addEventListener("change",()=>{task.done=check.checked;persistTasks()});const text=document.createElement("span");text.className="task-text";text.textContent=task.text;const del=document.createElement("button");del.className="task-delete";del.type="button";del.textContent="×";del.setAttribute("aria-label","タスクを削除");del.addEventListener("click",()=>{tasks=tasks.filter(x=>x.id!==task.id);persistTasks()});li.append(check,text,del);list.append(li)});const done=tasks.filter(t=>t.done).length;$("#taskCount").textContent=done+" / "+tasks.length;empty.hidden=tasks.length>0}
function persistTasks(){if(!write(STORE.tasks,tasks)){toast("保存できませんでした。端末の空き容量をご確認ください。");return}renderTasks()}
$("#taskForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#taskInput"),text=input.value.trim();if(!text){input.focus();return}tasks.unshift({id:Date.now()+"-"+Math.random().toString(36).slice(2,7),text,done:false});input.value="";persistTasks();input.focus()});
const memo=$("#dailyMemo");memo.value=read(STORE.memo,"")||"";function updateMemo(){const ok=write(STORE.memo,memo.value);$("#memoLength").textContent=memo.value.length+" / 1200";$("#memoState").textContent=ok?"自動保存":"保存エラー"}memo.addEventListener("input",updateMemo);updateMemo();
$("#todayDate").textContent=new Intl.DateTimeFormat("ja-JP",{year:"numeric",month:"long",day:"numeric",weekday:"short"}).format(new Date());
$$("[data-view]").forEach(el=>el.addEventListener("click",()=>go(el.dataset.view)));
$$("[data-go]").forEach(el=>el.addEventListener("click",()=>go(el.dataset.go)));
function menuToggle(){const open=$("#sidebar").classList.toggle("open");$("#mobileOverlay").classList.toggle("show",open)}
$("#mobileMenu").addEventListener("click",menuToggle);$("#mobileOverlay").addEventListener("click",menuToggle);
$("#globalSearch").addEventListener("keydown",e=>{if(e.key!=="Enter")return;const q=e.currentTarget.value.trim().toLowerCase();if(!q)return;const map=[["home",["ホーム","home","タスク","メモ"]],["teach",["授業","教材","テスト","黒板","teach"]],["class",["クラス","名簿","出欠","提出","評価","class"]],["library",["ライブラリ","資料","library"]],["workspace",["ワークスペース","予定","校務","連絡","共有","workspace"]]];const hit=map.find(([,words])=>words.some(w=>w.toLowerCase().includes(q)||q.includes(w.toLowerCase())));if(hit){go(hit[0]);e.currentTarget.value=""}else toast("該当するエリアが見つかりません")});
document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("#globalSearch").focus()}if(e.key==="Escape"){$("#sidebar").classList.remove("open");$("#mobileOverlay").classList.remove("show")}});
function scheduleRow(item){
 const row=document.createElement("div");row.className="schedule-item";
 const time=document.createElement("span");time.className="schedule-time";time.textContent=item.time;
 const title=document.createElement("span");title.className="schedule-event";title.textContent=item.title;
 const del=document.createElement("button");del.className="schedule-delete";del.type="button";del.textContent="×";del.setAttribute("aria-label","予定を削除");
 del.addEventListener("click",()=>{schedule=schedule.filter(x=>x.id!==item.id);persistSchedule()});
 row.append(time,title,del);return row;
}
function renderSchedule(){
 const list=$("#scheduleList"),empty=$("#scheduleEmpty");if(!list||!empty)return;list.innerHTML="";
 const todays=schedule.filter(item=>(item.date||todayKey)===todayKey).sort((a,b)=>a.time.localeCompare(b.time));
 todays.forEach(item=>list.append(scheduleRow(item)));empty.hidden=todays.length>0;
}
function renderWorkspaceSchedule(){
 const dateInput=$("#workspaceDate"),list=$("#workspaceScheduleList"),empty=$("#workspaceScheduleEmpty");
 if(!dateInput||!list||!empty)return;
 const selected=dateInput.value||todayKey;list.innerHTML="";
 const items=schedule.filter(item=>(item.date||todayKey)===selected).sort((a,b)=>a.time.localeCompare(b.time));
 items.forEach(item=>{const row=scheduleRow(item);row.classList.add("workspace-agenda-item");list.append(row)});
 empty.hidden=items.length>0;
}
function persistSchedule(){if(!write(STORE.schedule,schedule)){toast("予定を保存できませんでした。");return}renderSchedule();renderWorkspaceSchedule()}
$("#scheduleForm").addEventListener("submit",e=>{e.preventDefault();const time=$("#scheduleTime").value,title=$("#scheduleTitle").value.trim();if(!time||!title)return;schedule.push({id:String(Date.now())+"-"+Math.random().toString(36).slice(2,7),date:todayKey,time,title});$("#scheduleTitle").value="";persistSchedule();$("#scheduleTitle").focus()});
const workspaceDate=$("#workspaceDate");
if(workspaceDate){workspaceDate.value=todayKey;workspaceDate.addEventListener("change",renderWorkspaceSchedule)}
$("#workspaceToday")?.addEventListener("click",()=>{workspaceDate.value=todayKey;renderWorkspaceSchedule()});
$("#workspaceScheduleForm")?.addEventListener("submit",e=>{e.preventDefault();const date=workspaceDate.value,time=$("#workspaceScheduleTime").value,title=$("#workspaceScheduleTitle").value.trim();if(!date||!time||!title)return;schedule.push({id:String(Date.now())+"-"+Math.random().toString(36).slice(2,7),date,time,title});$("#workspaceScheduleTitle").value="";persistSchedule();$("#workspaceScheduleTitle").focus()});
const today=new Date();$("#scheduleDateLabel").textContent=new Intl.DateTimeFormat("ja-JP",{month:"long",day:"numeric"}).format(today);
const greeting=$("#greetingTitle");if(greeting){const hour=today.getHours();greeting.innerHTML=(hour<11?"おはようございます。":hour<17?"こんにちは。":"おつかれさまです。") + '<span class="wave">✳</span>'}
renderSchedule();renderWorkspaceSchedule();
let lessons=read(LESSON_STORE,[]);if(!Array.isArray(lessons))lessons=[];
function lessonFormData(){
 const steps=$(".lesson-step").map(row=>({time:row.querySelector(".step-time").value.trim(),content:row.querySelector(".step-content").value.trim()})).filter(x=>x.time||x.content);
 return {id:String(Date.now())+"-"+Math.random().toString(36).slice(2,7),title:$("#lessonTitle").value.trim(),subject:$("#lessonSubject").value,grade:$("#lessonGrade").value.trim(),duration:$("#lessonDuration").value,goal:$("#lessonGoal").value.trim(),steps,memo:$("#lessonMemo").value.trim(),updatedAt:new Date().toISOString()};
}
function renderLessons(){
 const list=$("#lessonList"),empty=$("#lessonEmpty");if(!list||!empty)return;list.innerHTML="";
 lessons.slice().sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).forEach(item=>{
  const card=document.createElement("article");card.className="lesson-saved";
  const stripe=document.createElement("span");stripe.className="lesson-color";
  const main=document.createElement("div");main.className="lesson-saved-main";
  const title=document.createElement("b");title.textContent=item.title;
  const meta=document.createElement("small");meta.textContent=[item.subject,item.grade,item.duration==="その他"?"時間未設定":item.duration+"分"].filter(Boolean).join(" ・ ");
  main.append(title,meta);
  const actions=document.createElement("div");actions.className="lesson-saved-actions";
  const exportBtn=document.createElement("button");exportBtn.type="button";exportBtn.textContent="コピー";
  exportBtn.addEventListener("click",()=>{const text=lessonAsText(item);if(navigator.clipboard?.writeText){navigator.clipboard.writeText(text).then(()=>toast("授業計画をコピーしました")).catch(()=>toast("コピーできませんでした"))}else toast("このブラウザではコピーに対応していません")});
  const del=document.createElement("button");del.type="button";del.className="lesson-delete";del.textContent="削除";
  del.addEventListener("click",()=>{if(!confirm("この授業計画を削除しますか？"))return;lessons=lessons.filter(x=>x.id!==item.id);persistLessons()});
  actions.append(exportBtn,del);card.append(stripe,main,actions);list.append(card);
 });
 $("#lessonCount").textContent=lessons.length+"件";empty.hidden=lessons.length>0;
}
function lessonAsText(item){return [item.title,item.subject+(item.grade?" / "+item.grade:""),"授業時間："+item.duration+"分","目標："+(item.goal||"未入力"),"授業の流れ：",...item.steps.map((s,i)=>(i+1)+". "+s.time+" "+s.content),"準備物・メモ："+(item.memo||"なし")].join("\n")}
function persistLessons(){if(!write(LESSON_STORE,lessons)){toast("保存できませんでした。端末の空き容量をご確認ください。");return}renderLessons();$("#lessonSaveState").textContent="保存しました"}
$("#lessonForm")?.addEventListener("submit",e=>{e.preventDefault();const item=lessonFormData();if(!item.title){$("#lessonTitle").focus();return}lessons.push(item);if(!write(LESSON_STORE,lessons)){lessons.pop();toast("保存できませんでした");return}$("#lessonForm").reset();$("#lessonSteps").innerHTML='<div class="lesson-step"><input class="step-time" type="text" maxlength="15" placeholder="5分"><input class="step-content" type="text" maxlength="120" placeholder="導入・前回のふり返り"></div><div class="lesson-step"><input class="step-time" type="text" maxlength="15" placeholder="35分"><input class="step-content" type="text" maxlength="120" placeholder="展開・中心となる活動"></div><div class="lesson-step"><input class="step-time" type="text" maxlength="15" placeholder="10分"><input class="step-content" type="text" maxlength="120" placeholder="まとめ・ふり返り"></div>';$("#lessonDuration").value="50";$("#lessonSaveState").textContent="保存先：このブラウザ";renderLessons();toast("授業計画を保存しました")});
$("#addLessonStep")?.addEventListener("click",()=>{const row=document.createElement("div");row.className="lesson-step";const time=document.createElement("input");time.className="step-time";time.maxLength=15;time.placeholder="時間";time.setAttribute("aria-label","活動時間");const content=document.createElement("input");content.className="step-content";content.maxLength=120;content.placeholder="活動内容";content.setAttribute("aria-label","活動内容");row.append(time,content);$("#lessonSteps").append(row);content.focus()});
renderLessons();

const initial=location.hash.replace("#","");if(["home","teach","class","library","workspace"].includes(initial))go(initial);else go("home");renderTasks();
})();