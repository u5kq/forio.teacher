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


const WORKSHEET_STORE="noa.next.v1.worksheets";
let worksheets=read(WORKSHEET_STORE,[]);if(!Array.isArray(worksheets))worksheets=[];
const worksheetItems=$("#worksheetItems");
function worksheetData(){return {id:String(Date.now())+"-"+Math.random().toString(36).slice(2,7),title:$("#worksheetTitle").value.trim(),subject:$("#worksheetSubject").value,grade:$("#worksheetGrade").value.trim(),instructions:$("#worksheetInstructions").value.trim(),items:$(".worksheet-question",worksheetItems).map(x=>x.value.trim()).filter(Boolean),updatedAt:new Date().toISOString()}}
function worksheetAsText(item){return [item.title,item.subject+(item.grade?" / "+item.grade:""),"","名前：________________　日付：____月____日","",item.instructions,...item.items.map((q,i)=>(i+1)+". "+q)].join("\n")}
function renderWorksheetPreview(){
 const data=worksheetData();$("#previewTitle").textContent=data.title||"プリント名";$("#previewSubject").textContent="教科："+data.subject;$("#previewGrade").textContent="学年："+(data.grade||"________");
 $("#previewInstructions").textContent=data.instructions||"ここに説明が表示されます。";
 const area=$("#previewQuestions");area.replaceChildren();
 const items=data.items.length?data.items:["問題・活動の内容がここに表示されます。"];
 items.forEach((q,i)=>{const row=document.createElement("div");row.className="worksheet-preview-question";const n=document.createElement("b");n.textContent=(i+1)+".";const body=document.createElement("span");body.textContent=q;row.append(n,body);area.append(row)});
 $(".worksheet-item",worksheetItems).forEach((row,i)=>{row.querySelector(".worksheet-item-number").textContent=String(i+1)});
}
function addWorksheetRow(value=""){const row=document.createElement("div");row.className="worksheet-item";const n=document.createElement("span");n.className="worksheet-item-number";n.textContent=String($(".worksheet-item",worksheetItems).length+1);const input=document.createElement("textarea");input.className="worksheet-question";input.rows=2;input.maxLength=600;input.placeholder="問題・活動の内容を入力";input.value=value;input.addEventListener("input",renderWorksheetPreview);const del=document.createElement("button");del.type="button";del.className="worksheet-remove";del.textContent="×";del.setAttribute("aria-label","この問題を削除");del.addEventListener("click",()=>{row.remove();if(!$(".worksheet-item",worksheetItems))addWorksheetRow();renderWorksheetPreview()});row.append(n,input,del);worksheetItems.append(row);return input}
function renderWorksheets(){const list=$("#worksheetList"),empty=$("#worksheetEmpty");list.replaceChildren();worksheets.slice().sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).forEach(item=>{const card=document.createElement("article");card.className="worksheet-saved";const mark=document.createElement("span");mark.className="worksheet-saved-mark";mark.textContent="▤";const main=document.createElement("div");main.className="worksheet-saved-main";const title=document.createElement("b");title.textContent=item.title;const meta=document.createElement("small");meta.textContent=[item.subject,item.grade,item.items.length+"問"].filter(Boolean).join(" ・ ");main.append(title,meta);const actions=document.createElement("div");actions.className="worksheet-saved-actions";const load=document.createElement("button");load.type="button";load.textContent="編集";load.addEventListener("click",()=>{ $("#worksheetTitle").value=item.title;$("#worksheetSubject").value=item.subject;$("#worksheetGrade").value=item.grade;$("#worksheetInstructions").value=item.instructions;worksheetItems.replaceChildren();(item.items.length?item.items:[""]).forEach(q=>addWorksheetRow(q));renderWorksheetPreview();$("#worksheetTitle").focus();$("#worksheetForm").scrollIntoView({behavior:"smooth",block:"center"})});const copy=document.createElement("button");copy.type="button";copy.textContent="コピー";copy.addEventListener("click",()=>{const value=worksheetAsText(item);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(value).then(()=>toast("プリント内容をコピーしました")).catch(()=>toast("コピーできませんでした"));else toast("このブラウザではコピーに対応していません")});const del=document.createElement("button");del.type="button";del.className="worksheet-delete";del.textContent="削除";del.addEventListener("click",()=>{if(!confirm("このプリントを削除しますか？"))return;worksheets=worksheets.filter(x=>x.id!==item.id);persistWorksheets()});actions.append(load,copy,del);card.append(mark,main,actions);list.append(card)});$("#worksheetCount").textContent=worksheets.length+"件";empty.hidden=worksheets.length>0}
function persistWorksheets(){if(!write(WORKSHEET_STORE,worksheets)){toast("保存できませんでした。端末の空き容量をご確認ください。");return}renderWorksheets()}
$("#worksheetForm")?.addEventListener("submit",e=>{e.preventDefault();const item=worksheetData();if(!item.title){$("#worksheetTitle").focus();return}if(!item.items.length){toast("問題・活動を1つ以上入力してください");$(".worksheet-question",worksheetItems)?.focus();return}worksheets.push(item);if(!write(WORKSHEET_STORE,worksheets)){worksheets.pop();toast("保存できませんでした");return}renderWorksheets();toast("プリントを保存しました")});
$("#addWorksheetItem")?.addEventListener("click",()=>addWorksheetRow().focus());
["worksheetTitle","worksheetSubject","worksheetGrade","worksheetInstructions"].forEach(id=>$("#"+id)?.addEventListener("input",renderWorksheetPreview));
$("#worksheetSubject")?.addEventListener("change",renderWorksheetPreview);
$("#copyWorksheet")?.addEventListener("click",()=>{const value=worksheetAsText(worksheetData());if(navigator.clipboard?.writeText)navigator.clipboard.writeText(value).then(()=>toast("プリント内容をコピーしました")).catch(()=>toast("コピーできませんでした"));else toast("このブラウザではコピーに対応していません")});
$("#printWorksheet")?.addEventListener("click",()=>window.print());
renderWorksheetPreview();renderWorksheets();


/* STEP 11 — event management */
const EVENT_STORE="noa.next.v1.events";let events=read(EVENT_STORE,[]);if(!Array.isArray(events))events=[];let activeEventId=null;
const eventTypes={chorus:"合唱コンクール",sports:"体育祭",trip:"校外学習・修学旅行",culture:"文化祭",other:"その他の行事"};const activeEvent=()=>events.find(e=>e.id===activeEventId);
function persistEvents(message){if(!write(EVENT_STORE,events)){toast("保存できませんでした。端末の空き容量をご確認ください。");return false}renderEvents();if(activeEvent())renderEventDetail();if(message)toast(message);return true}
function renderEvents(){const list=$("#eventList"),empty=$("#eventEmpty");if(!list)return;list.replaceChildren();events.slice().sort((a,b)=>(a.date||"").localeCompare(b.date||"")).forEach(item=>{const btn=document.createElement("button");btn.type="button";btn.className="event-list-item"+(item.id===activeEventId?" active":"");const name=document.createElement("b");name.textContent=item.name;const meta=document.createElement("small");meta.textContent=eventTypes[item.type]||eventTypes.other;if(item.date)meta.textContent+=" ・ "+item.date;btn.append(name,meta);btn.addEventListener("click",()=>{activeEventId=item.id;renderEvents();renderEventDetail()});list.append(btn)});$("#eventCount").textContent=events.length+"件";empty.hidden=events.length>0}
function setEventTab(tab){$("[data-event-tab]").forEach(b=>b.classList.toggle("active",b.dataset.eventTab===tab));["roster","chorus","blocks","diary"].forEach(name=>{const el=$("#eventTool-"+name);el.hidden=name!==tab})}
function renderEventDetail(){const item=activeEvent();$("#eventNoSelection").hidden=!!item;$("#eventDetail").hidden=!item;if(!item)return;$("#eventDetailTitle").textContent=item.name;$("#eventTypeLabel").textContent=eventTypes[item.type]||"EVENT";$("#eventDetailDate").textContent=item.date?"開催日："+item.date:"開催日未設定";$("[data-event-tab=chorus]").forEach(b=>b.hidden=item.type!=="chorus");$("[data-event-tab=blocks]").forEach(b=>b.hidden=item.type!=="sports");renderEventRoster();renderChorusOrder();renderEventBlocks();renderEventDiary();setEventTab("roster")}
function renderEventRoster(){const item=activeEvent();if(!item)return;const list=$("#eventRoster");list.replaceChildren();(item.roster||[]).forEach(person=>{const row=document.createElement("div");row.className="event-person-row";const name=document.createElement("span");name.textContent=person.name;const del=document.createElement("button");del.type="button";del.textContent="削除";del.addEventListener("click",()=>{item.roster=item.roster.filter(p=>p.id!==person.id);(item.blocks||[]).forEach(b=>b.memberIds=b.memberIds.filter(id=>id!==person.id));persistEvents("名簿を更新しました")});row.append(name,del);list.append(row)});$("#rosterEmpty").hidden=(item.roster||[]).length>0}
function renderChorusOrder(){const item=activeEvent();if(!item)return;const list=$("#chorusOrder");list.replaceChildren();const roster=item.roster||[];roster.forEach((person,index)=>{const row=document.createElement("div");row.className="event-order-row";const name=document.createElement("span");name.textContent=(index+1)+"番　"+person.name;const controls=document.createElement("div");controls.className="event-order-controls";[["↑",-1],["↓",1]].forEach(([label,delta])=>{const btn=document.createElement("button");btn.type="button";btn.textContent=label;btn.disabled=index+delta<0||index+delta>=roster.length;btn.addEventListener("click",()=>{const target=index+delta;[roster[index],roster[target]]=[roster[target],roster[index]];persistEvents("並び順を更新しました")});controls.append(btn)});row.append(name,controls);list.append(row)});$("#chorusEmpty").hidden=roster.length>0}
function renderEventBlocks(){const item=activeEvent();if(!item)return;const area=$("#eventBlocks");area.replaceChildren();(item.blocks||[]).forEach(block=>{const card=document.createElement("article");card.className="event-block-card";const title=document.createElement("h4");title.textContent=block.name;const select=document.createElement("select");select.setAttribute("aria-label",block.name+"に参加者を追加");const ph=document.createElement("option");ph.value="";ph.textContent="参加者を選択";select.append(ph);(item.roster||[]).filter(p=>!block.memberIds.includes(p.id)).forEach(person=>{const opt=document.createElement("option");opt.value=person.id;opt.textContent=person.name;select.append(opt)});select.addEventListener("change",()=>{if(!select.value)return;block.memberIds.push(select.value);persistEvents("ブロックに追加しました")});const members=document.createElement("div");members.className="event-block-members";block.memberIds.forEach(id=>{const person=(item.roster||[]).find(p=>p.id===id);if(!person)return;const tag=document.createElement("span");tag.textContent=person.name+" ×";tag.title="クリックでブロックから外す";tag.addEventListener("click",()=>{block.memberIds=block.memberIds.filter(x=>x!==id);persistEvents("ブロック編成を更新しました")});members.append(tag)});const del=document.createElement("button");del.type="button";del.textContent="このブロックを削除";del.addEventListener("click",()=>{if(!confirm("このブロックを削除しますか？"))return;item.blocks=item.blocks.filter(b=>b.id!==block.id);persistEvents("ブロックを削除しました")});card.append(title,select,members,del);area.append(card)});$("#blocksEmpty").hidden=(item.blocks||[]).length>0}
function renderEventDiary(){const item=activeEvent();if(!item)return;const list=$("#eventDiaryList");list.replaceChildren();(item.diary||[]).slice().sort((a,b)=>b.date.localeCompare(a.date)).forEach(entry=>{const card=document.createElement("article");card.className="event-diary-entry";const date=document.createElement("b");date.textContent=entry.date;const body=document.createElement("p");body.textContent=entry.text;const del=document.createElement("button");del.type="button";del.textContent="この記録を削除";del.addEventListener("click",()=>{item.diary=item.diary.filter(x=>x.id!==entry.id);persistEvents("日誌を更新しました")});card.append(date,body,del);list.append(card)});$("#diaryEmpty").hidden=(item.diary||[]).length>0}
function csvCell(value){return '"'+String(value??"").replace(/"/g,'""')+'"'}function downloadEventCsv(filename,headers,rows){const csv="\uFEFF"+[headers,...rows].map(row=>row.map(csvCell).join(",")).join("\r\n");const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=filename.replace(/[\\/:*?"<>|]/g,"_")+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Excelで開けるCSVを保存しました")}
$("#eventCreateForm")?.addEventListener("submit",e=>{e.preventDefault();const name=$("#eventName").value.trim();if(!name)return;const item={id:String(Date.now())+"-"+Math.random().toString(36).slice(2,7),name,type:$("#eventType").value,date:$("#eventDate").value,roster:[],blocks:[],diary:[]};events.push(item);activeEventId=item.id;$("#eventCreateForm").reset();persistEvents("行事を作成しました")});
$("#deleteEvent")?.addEventListener("click",()=>{const item=activeEvent();if(!item||!confirm("「"+item.name+"」と関連データをすべて削除しますか？"))return;events=events.filter(x=>x.id!==item.id);activeEventId=null;persistEvents("行事を削除しました")});
$("[data-event-tab]").forEach(btn=>btn.addEventListener("click",()=>setEventTab(btn.dataset.eventTab)));
$("#rosterAddForm")?.addEventListener("submit",e=>{e.preventDefault();const item=activeEvent(),name=$("#rosterName").value.trim();if(!item||!name)return;item.roster.push({id:String(Date.now())+"-"+Math.random().toString(36).slice(2,7),name});$("#rosterName").value="";persistEvents("名簿に追加しました")});
$("#importRoster")?.addEventListener("click",()=>{const item=activeEvent();if(!item)return;const names=$("#rosterBulk").value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!names.length){toast("名前を入力してください");return}names.forEach(name=>item.roster.push({id:String(Date.now())+"-"+Math.random().toString(36).slice(2,8),name}));$("#rosterBulk").value="";persistEvents(names.length+"名を追加しました")});
$("#blockAddForm")?.addEventListener("submit",e=>{e.preventDefault();const item=activeEvent(),name=$("#blockName").value.trim();if(!item||!name)return;item.blocks.push({id:String(Date.now())+"-"+Math.random().toString(36).slice(2,6),name,memberIds:[]});$("#blockName").value="";persistEvents("ブロックを追加しました")});
$("#eventDiaryForm")?.addEventListener("submit",e=>{e.preventDefault();const item=activeEvent(),date=$("#diaryDate").value,text=$("#diaryText").value.trim();if(!item||!date||!text)return;item.diary.push({id:String(Date.now())+"-"+Math.random().toString(36).slice(2,6),date,text});$("#diaryText").value="";persistEvents("日誌を保存しました")});
$("#downloadRoster")?.addEventListener("click",()=>{const e=activeEvent();if(e)downloadEventCsv("名簿_"+e.name,["行事名","氏名"],(e.roster||[]).map(p=>[e.name,p.name]))});
$("#downloadChorus")?.addEventListener("click",()=>{const e=activeEvent();if(e)downloadEventCsv("合唱並び順_"+e.name,["順番","氏名"],(e.roster||[]).map((p,i)=>[i+1,p.name]))});
$("#downloadBlocks")?.addEventListener("click",()=>{const e=activeEvent();if(e)downloadEventCsv("ブロック名簿_"+e.name,["ブロック","氏名"],(e.blocks||[]).flatMap(b=>b.memberIds.map(id=>[b.name,((e.roster||[]).find(p=>p.id===id)||{}).name||""])))});
$("#downloadDiary")?.addEventListener("click",()=>{const e=activeEvent();if(e)downloadEventCsv("行事日誌_"+e.name,["日付","記録"],(e.diary||[]).map(d=>[d.date,d.text]))});
const diaryDate=$("#diaryDate");if(diaryDate)diaryDate.value=dateKey();renderEvents();renderEventDetail();

const initial=location.hash.replace("#","");if(["home","teach","class","library","workspace"].includes(initial))go(initial);else go("home");renderTasks();
})();