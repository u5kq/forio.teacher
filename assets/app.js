(()=>{
"use strict";
const $=s=>document.querySelector(s);
const KEYS={desk:"forio.teacher.staffdesk.v1",tasks:"forio.teacher.tasks.v1",memo:"forio.teacher.memo.v1",periods:"forio.teacher.schedule.v1",library:"forio.teacher.library.v1",recent:"forio.teacher.recent.v1",events:"forio.teacher.events.v1",notices:"forio.teacher.notices.v1",prefs:"forio.teacher.preferences.v1"};
const safe=(raw,fallback)=>{try{return JSON.parse(raw)}catch{return fallback}};
const read=(key,fallback)=>{try{return safe(localStorage.getItem(key)||"",fallback)}catch(e){return fallback}};
const list=key=>{const v=read(key,[]);return Array.isArray(v)?v:[]};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){return false}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const modules={
staffdesk:["職員室デスク","職員室デスク","依頼・書類・確認事項を受け取り、優先順位と対応状況を整理"],
materials:["授業をつくる","教材・プリント制作","プリント、ワークシート、図表、資料を制作"],
tests:["授業をつくる","テスト制作","大問・小問、問題用紙、配点を設計"],
answers:["授業をつくる","解答・解説制作","模範解答、採点基準、解説を作成"],
lessonplan:["授業をつくる","授業計画","単元計画、授業案、準備物を整理"],
library:["共通ワークスペース","マイライブラリ","作成した教材・テスト・授業案・文書を保存して再利用"],
lessonrun:["授業を進める","授業を進める","授業の流れ、進行、活動をサポート"],
board:["授業を進める","DIGITAL BOARD","教室の大型画面に板書を表示"],
shareboard:["授業を進める","板書・資料共有","授業資料や板書を先生・生徒へ共有"],
timer:["授業を進める","タイマー","授業・活動・発表の時間を管理"],
qr:["授業を進める","QRコード配布","資料・課題・案内へのアクセスを配布"],
roster:["クラスを管理する","クラス名簿","クラス情報と名簿を整理"],
attendance:["クラスを管理する","出欠管理","出席・遅刻・早退・欠席を記録"],
submissions:["クラスを管理する","提出物管理","課題、提出状況、未提出を確認"],
grading:["クラスを管理する","採点・集計補助","採点基準、得点入力、集計を補助"],
announcements:["学校内で共有する","校内お知らせ","校内連絡、確認事項、重要なお知らせ"],
teacherfiles:["学校内で共有する","先生同士の資料共有","教材・書式・授業案を共有"],
schedule:["学校内で共有する","スケジュール","会議、行事、締切、共有予定"],
sharedboard:["学校内で共有する","共有ボード","連絡事項、アイデア、進捗を共同整理"],
network:["共通ワークスペース","ネットワーク共有","複数の先生・端末・教室を安全につなぐための接続ハブ"],
documents:["日常業務を効率化する","書類・文書制作","通知文、報告書、会議資料などを作成"],
data:["日常業務を効率化する","データ整理","表データ、CSV、資料を整理・変換"],
routine:["日常業務を効率化する","定型業務補助","チェックリスト、定型処理、繰り返し業務"],
ai:["日常業務を効率化する","AIによる文章作成支援","文書の下書き、要約、言い換えを補助"],
settings:["システム","設定・アカウント","表示、保存、バックアップなどを管理"],
help:["システム","ヘルプ・使い方","機能の使い方、データの扱い、トラブル対応"]
};
const UI_ICONS={
home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
materials:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v5h5M9 12h7M9 16h7"/>',
tests:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
answers:'<path d="m5 12 4 4L19 6"/><path d="M20 12v7H4V5h11"/>',
lessonplan:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>',
library:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 6h16M8 3v17"/>',
lessonrun:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
board:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
shareboard:'<rect x="3" y="4" width="18" height="15" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/>',
timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6M12 2v3"/>',
qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM19 14v2M17 19h4v2h-4z"/>',
roster:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M17 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5"/>',
attendance:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 9h18M7 14l2 2 4-4"/>',
submissions:'<path d="M7 3h10l3 3v15H4V3z"/><path d="M14 3v4h6M8 12h8M8 16h8"/>',
grading:'<path d="M4 19V5M4 19h17"/><path d="M8 15v-4M13 15V7M18 15V3"/>',
announcements:'<path d="M3 11v2a2 2 0 0 0 2 2h2l10 5V4L7 9H5a2 2 0 0 0-2 2z"/><path d="m7 15 2 6h4"/>',
teacherfiles:'<path d="M4 4h6l2 2h8v14H4z"/><path d="M8 11h8M8 15h6"/>',
schedule:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h6"/>',
sharedboard:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h4v4H7zM14 8h3M14 12h3M7 16h10"/>',
network:'<circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="m7 11 10-5M7 13l10 5"/>',
documents:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v5h5M9 12h7M9 16h7"/>',
data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
routine:'<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4M16 2v4M8 11l2 2 4-4M8 17h8"/>',
ai:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
settings:'<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 1.8z"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.3 1.8c-1.2 1.1-1.9 1.4-1.9 3M12 17h.01"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
download:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
theme:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z"/>',
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
};
function uiIcon(name){return '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+(UI_ICONS[name]||UI_ICONS.documents)+'</svg>'}
function applyInterfaceIcons(){document.querySelectorAll("#nav [data-view]").forEach(b=>{const key=b.dataset.view,slot=b.querySelector(".nav-symbol");if(slot){slot.innerHTML=uiIcon(key);slot.setAttribute("aria-hidden","true")};b.setAttribute("aria-current",b.classList.contains("active")?"page":"false")});const top=[["menu","menu"],["backupExport","download"],["themeToggle","theme"]];top.forEach(([id,name])=>{const b=$("#"+id);if(b){b.innerHTML=uiIcon(name);b.classList.add("icon-only");b.setAttribute("aria-label",b.getAttribute("aria-label")||b.title||name)}});document.querySelectorAll(".cards [data-go]").forEach(b=>{const i=b.querySelector("i");if(i){i.innerHTML=uiIcon(b.dataset.go);i.setAttribute("aria-hidden","true")}});document.querySelectorAll(".catalog-item[data-go] .catalog-icon").forEach(i=>{const b=i.closest("[data-go]");i.innerHTML=uiIcon(b?.dataset.go||"documents");i.setAttribute("aria-hidden","true")})}
const kindLabels={worksheet:"教材・プリント",test:"テスト",lesson:"授業計画",answer:"解答・解説",document:"文書・お知らせ",other:"その他"};
let timerHandle=null,timerRemaining=600,timerRunning=false,timerConfigured=false,editingId=null,deskEditingId=null;
const home=$("#home"),detail=$("#detail"),panel=$("#panel");
function recent(key){let a=list(KEYS.recent);a=[{key:key,title:key==="home"?"ホーム":(modules[key]||[])[1]||key,at:Date.now()},...a.filter(x=>x.key!==key)].slice(0,5);write(KEYS.recent,a);renderRecent()}
function show(key,options={}){
 if(key!=="home"&&!modules[key])return;
 if(options.history!==false){const state={forioView:key};if(history.state?.forioView!==key)history.pushState(state,"","#"+key)}
 document.querySelectorAll("#nav [data-view]").forEach(b=>{const active=b.dataset.view===key;b.classList.toggle("active",active);b.setAttribute("aria-current",active?"page":"false")});
 $("#crumb").textContent=key==="home"?"ホーム":modules[key][1];
 if(key==="home"){$("#sidebar").classList.remove("open");$("#menu").setAttribute("aria-expanded","false");syncSidebarButton();home.classList.remove("hidden");detail.classList.add("hidden");recent("home");window.scrollTo({top:0,behavior:"auto"});return}
 const m=modules[key];$("#eyebrow").textContent=m[0].toUpperCase();$("#title").textContent=m[1];$("#lead").textContent=m[2];
 home.classList.add("hidden");detail.classList.remove("hidden");$("#sidebar").classList.remove("open");$("#menu").setAttribute("aria-expanded","false");syncSidebarButton();
 recent(key);
 try{
  if(key==="staffdesk")panel.innerHTML=staffDeskMarkup();
  else if(key==="library")panel.innerHTML=libraryMarkup();
  else if(key==="timer")panel.innerHTML=timerMarkup();
  else if(key==="schedule")panel.innerHTML=scheduleMarkup();
  else if(key==="announcements")panel.innerHTML=noticeMarkup();
  else if(key==="data")panel.innerHTML=dataMarkup();
  else if(key==="settings")panel.innerHTML=settingsMarkup();
  else if(key==="help")panel.innerHTML=helpMarkup();
  else if(key==="board")panel.innerHTML=boardMarkup();
  else if(key==="network")panel.innerHTML=networkMarkup();
  else if(WORKBENCH[key])panel.innerHTML=workbenchMarkup(key);
  else panel.innerHTML=genericMarkup(key,m);
  if(key==="staffdesk")bindStaffDesk();
  if(key==="network")bindNetworkStatus();
  if(key==="library")renderLibrary();
  if(key==="schedule")renderEvents();
  if(key==="announcements")renderNotices();
  if(key==="settings")bindSettings();
  if(key==="timer")renderTimer();
  if(WORKBENCH[key])bindWorkbench(key);
 }catch(error){
  console.error("NOA module render error:",key,error);
  panel.innerHTML='<section class="module-render-error" role="alert"><b>この機能を表示できませんでした。</b><p>表示処理でエラーが発生しました。ページを再読み込みしてください。入力中の内容は保存されていない可能性があります。</p><button type="button" onclick="location.reload()">再読み込み</button></section>';
 }
 window.scrollTo({top:0,behavior:"auto"});
}
function staffDeskMarkup(){
 const date=new Intl.DateTimeFormat("ja-JP",{month:"long",day:"numeric",weekday:"short"}).format(new Date());
 return '<div class="staffdesk-shell"><section class="staffdesk-welcome"><div><small>NOA / MY DESK</small><h2>受け取った仕事を、次の一歩へ。</h2><p>口頭依頼、回覧、授業準備、会議後の確認事項。まず記録し、期限と優先度をつけて、今日やることを見失わないためのデスクです。</p></div><div class="staffdesk-date">'+date+'</div></section>'+
 '<section class="staffdesk-stats" aria-label="仕事の状況"><article><small>未対応</small><b id="deskOpenCount">0</b><span>これから着手</span></article><article><small>対応中</small><b id="deskDoingCount">0</b><span>進行している仕事</span></article><article><small>返答待ち</small><b id="deskWaitingCount">0</b><span>相手の確認・返答待ち</span></article><article><small>期限超過</small><b id="deskLateCount">0</b><span>期限の見直しが必要</span></article><article><small>完了</small><b id="deskDoneCount">0</b><span>処理済み</span></article></section>'+
 '<div class="staffdesk-layout"><section class="staffdesk-compose"><div class="staffdesk-section-head"><div><small>01 / CAPTURE</small><h3 id="deskFormTitle">仕事を受け取ったら、すぐ記録</h3><p>あとで思い出す負担を減らすため、まずは件名だけでも保存できます。</p></div></div>'+
 '<label>件名 <input id="deskItemTitle" maxlength="100" placeholder="例：学年会資料の確認"></label>'+
 '<div class="staffdesk-fields"><label>種類<select id="deskItemType"><option value="依頼">依頼</option><option value="書類">書類・回覧</option><option value="確認">確認事項</option><option value="授業">授業準備</option><option value="会議">会議・打合せ</option><option value="保護者対応">保護者対応</option><option value="校務">校務・事務</option><option value="その他">その他</option></select></label><label>期限<input id="deskItemDue" type="date"></label></div>'+
 '<div class="staffdesk-fields"><label>優先度<select id="deskItemPriority"><option value="normal">通常</option><option value="high">高い</option><option value="urgent">最優先</option></select></label><label>状態<select id="deskItemStatus"><option value="open">未対応</option><option value="planned">予定に入れた</option><option value="doing">対応中</option><option value="waiting">返答待ち</option><option value="done">完了</option></select></label></div>'+
 '<label>次にすること<input id="deskItemNext" maxlength="160" placeholder="例：資料の数字を確認して学年主任へ返す"></label>'+
 '<label>依頼元・関連先<input id="deskItemSource" maxlength="100" placeholder="例：学年会 / 教科会 / 自分用メモ"></label>'+
 '<label>メモ<textarea id="deskItemNote" rows="4" maxlength="1200" placeholder="必要な情報、確認事項、引き継ぎメモなど"></textarea></label>'+
 '<div class="workbench-actions"><button id="deskItemAdd" class="primary-action">＋ デスクに追加</button><button id="deskItemCancel" class="quiet-action" hidden>編集をやめる</button></div><p id="deskFormState" class="staffdesk-local-note" role="status">この端末のブラウザ内に保存されます。校内共有・同期は行いません。</p></section>'+
 '<section class="staffdesk-queue"><div class="staffdesk-section-head"><div><small>02 / WORK QUEUE</small><h3>対応する仕事</h3><p>期限・優先度・次の行動を見ながら、仕事を整理します。</p></div><button id="deskExport" class="quiet-action">書き出す ↓</button></div>'+
 '<div class="staffdesk-tools"><input id="deskSearch" type="search" placeholder="件名・メモ・依頼元を検索" aria-label="デスク内を検索"><select id="deskFilter" aria-label="仕事の状態で絞り込み"><option value="active">未完了すべて</option><option value="all">すべて（完了を含む）</option><option value="open">未対応</option><option value="planned">予定に入れた</option><option value="doing">対応中</option><option value="waiting">返答待ち</option><option value="overdue">期限超過</option><option value="done">完了</option><option value="archived">アーカイブ</option></select></div><div id="deskItems" class="staffdesk-items" aria-live="polite"></div></section></div>'+
 '<section class="staffdesk-rules"><div><small>03 / A TEACHER-FRIENDLY ROUTINE</small><h3>忙しい日でも、仕事を抱え込まない。</h3></div><ol><li><b>受け取った瞬間に記録</b><span>口頭依頼や紙の回覧は、件名と期限だけでも先に残す。</span></li><li><b>「次にすること」を一つ決める</b><span>大きな仕事も、最初の一歩が決まると着手しやすくなる。</span></li><li><b>待ち・完了を分ける</b><span>自分が止めている仕事と、相手の返答を待つ仕事を混ぜない。</span></li><li><b>退勤前に明日へ渡す</b><span>未完了の仕事と期限を見直し、翌日の準備につなげる。</span></li></ol></section>'+
 '<div class="notice"><b>プレビュー版のデータ管理について</b><p>このデスクは個人用のローカル試作です。実在する児童生徒・教職員の氏名、成績、連絡先、機密文書は入力しないでください。複数の先生との共有や学校での実運用には、認証・権限設定・暗号化・監査・保存期間の設計が必要です。</p></div></div>';
}
function renderStaffDesk(){
 const root=$("#deskItems");if(!root)return;
 const data=list(KEYS.desk),q=$("#deskSearch").value.trim().toLowerCase(),filter=$("#deskFilter").value;
 const now=new Date(),today=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
 const active=data.filter(x=>!x.archived),isLate=x=>x.status!=="done"&&!x.archived&&x.due&&x.due<today;
 const shown=data.filter(x=>{
  if(filter==="active"&&(x.archived||x.status==="done"))return false;
  if(filter==="archived"&&!x.archived)return false;
  if(filter!=="active"&&filter!=="all"&&filter!=="archived"&&filter!=="overdue"&&x.status!==filter)return false;
  if(filter==="overdue"&&!isLate(x))return false;
  if(filter!=="archived"&&filter!=="all"&&x.archived)return false;
  return [x.title,x.note,x.type,x.source,x.nextAction].some(v=>String(v||"").toLowerCase().includes(q));
 }).sort((a,b)=>(Number(b.pinned)-Number(a.pinned))||((a.priority==="urgent"?0:a.priority==="high"?1:2)-(b.priority==="urgent"?0:b.priority==="high"?1:2))||((a.due||"9999").localeCompare(b.due||"9999"))||((b.updated||0)-(a.updated||0)));
 $("#deskOpenCount").textContent=active.filter(x=>!x.status||x.status==="open").length;
 $("#deskDoingCount").textContent=active.filter(x=>x.status==="doing").length;
 $("#deskWaitingCount").textContent=active.filter(x=>x.status==="waiting").length;
 $("#deskDoneCount").textContent=data.filter(x=>!x.archived&&x.status==="done").length;
 $("#deskLateCount").textContent=active.filter(isLate).length;
 const statusLabel={open:"未対応",planned:"予定に入れた",doing:"対応中",waiting:"返答待ち",done:"完了"};
 const priorityLabel={normal:"通常",high:"優先度：高",urgent:"最優先"};
 root.innerHTML=shown.length?shown.map(x=>{
  const late=isLate(x),status=x.status||"open";
  return '<article class="staffdesk-item '+(status==="done"?"is-done ":"")+(late?"is-overdue ":"")+(x.archived?"is-archived":"")+'"><div class="staffdesk-item-top"><span class="staffdesk-type">'+esc(x.type||"その他")+'</span><span class="staffdesk-priority priority-'+esc(x.priority||"normal")+'">'+esc(priorityLabel[x.priority]||"通常")+'</span>'+(x.pinned?'<span class="staffdesk-pinned">固定</span>':"")+'<time>'+(x.due?(late?"期限超過：":"期限：")+esc(x.due):"期限未設定")+'</time></div><h4>'+esc(x.title)+'</h4>'+(x.nextAction?'<p class="desk-next-action"><b>次にすること：</b>'+esc(x.nextAction)+'</p>':"")+(x.note?'<p>'+esc(x.note)+'</p>':"")+(x.source?'<small class="desk-source">関連先：'+esc(x.source)+'</small>':"")+'<div class="staffdesk-item-actions"><select data-desk-status="'+esc(x.id)+'" aria-label="'+esc(x.title)+'の状態">'+Object.entries(statusLabel).map(([v,l])=>'<option value="'+v+'" '+(status===v?"selected":"")+'>'+l+'</option>').join("")+'</select><button data-desk-edit="'+esc(x.id)+'">編集</button><button data-desk-pin="'+esc(x.id)+'">'+(x.pinned?"固定解除":"固定")+'</button><button data-desk-archive="'+esc(x.id)+'">'+(x.archived?"復元":"アーカイブ")+'</button><button data-desk-delete="'+esc(x.id)+'">削除</button></div></article>';
 }).join(""):'<div class="staffdesk-empty"><b>'+(filter==="archived"?"アーカイブは空です":"表示する仕事はありません")+'</b><p>'+(q?"検索語や絞り込み条件を変えてみてください。":"新しい仕事を追加するか、絞り込みを変更してください。")+'</p></div>';
}
function resetStaffDeskForm(){
 deskEditingId=null;
 $("#deskItemTitle").value="";$("#deskItemType").value="依頼";$("#deskItemDue").value="";
 $("#deskItemPriority").value="normal";$("#deskItemStatus").value="open";
 $("#deskItemNext").value="";$("#deskItemSource").value="";$("#deskItemNote").value="";
 $("#deskItemAdd").textContent="＋ デスクに追加";$("#deskItemCancel").hidden=true;
 $("#deskFormTitle").textContent="仕事を受け取ったら、すぐ記録";
 $("#deskFormState").textContent="この端末のブラウザ内に保存されます。校内共有・同期は行いません。";
}
function bindStaffDesk(){
 deskEditingId=null;renderStaffDesk();
 $("#deskItemAdd").onclick=()=>{
  const title=$("#deskItemTitle").value.trim();if(!title){$("#deskItemTitle").focus();return}
  const a=list(KEYS.desk),now=Date.now(),idx=a.findIndex(x=>x.id===deskEditingId);
  const previous=idx>=0?a[idx]:{};
  const entry={...previous,id:deskEditingId||("desk-"+now+"-"+Math.random().toString(36).slice(2,7)),title,type:$("#deskItemType").value,due:$("#deskItemDue").value,priority:$("#deskItemPriority").value,status:$("#deskItemStatus").value,nextAction:$("#deskItemNext").value.trim(),source:$("#deskItemSource").value.trim(),note:$("#deskItemNote").value.trim(),archived:false,pinned:!!previous.pinned,created:previous.created||now,updated:now};
  if(idx>=0)a[idx]=entry;else a.unshift(entry);
  if(!write(KEYS.desk,a)){$("#deskFormState").textContent="保存できません。端末の空き容量を確認してください。";return}
  resetStaffDeskForm();renderStaffDesk();
 };
 $("#deskItemCancel").onclick=resetStaffDeskForm;
 $("#deskItemTitle").addEventListener("keydown",e=>{if(e.key==="Enter")$("#deskItemAdd").click()});
 $("#deskSearch").oninput=renderStaffDesk;$("#deskFilter").onchange=renderStaffDesk;
 $("#deskItems").addEventListener("change",e=>{
  const id=e.target.dataset.deskStatus;if(!id)return;
  const a=list(KEYS.desk),x=a.find(y=>y.id===id);if(x){x.status=e.target.value;x.archived=false;x.updated=Date.now();if(write(KEYS.desk,a))renderStaffDesk()}
 });
 $("#deskItems").addEventListener("click",e=>{
  const edit=e.target.closest("[data-desk-edit]"),pin=e.target.closest("[data-desk-pin]"),archive=e.target.closest("[data-desk-archive]"),del=e.target.closest("[data-desk-delete]"),a=list(KEYS.desk);
  if(edit){const x=a.find(y=>y.id===edit.dataset.deskEdit);if(!x)return;deskEditingId=x.id;$("#deskItemTitle").value=x.title||"";$("#deskItemType").value=x.type||"その他";$("#deskItemDue").value=x.due||"";$("#deskItemPriority").value=x.priority||"normal";$("#deskItemStatus").value=x.status||"open";$("#deskItemNext").value=x.nextAction||"";$("#deskItemSource").value=x.source||"";$("#deskItemNote").value=x.note||"";$("#deskItemAdd").textContent="変更を保存";$("#deskItemCancel").hidden=false;$("#deskFormTitle").textContent="仕事の内容を編集";$("#deskFormState").textContent="編集内容は保存するまで反映されません。";$("#deskItemTitle").focus();$("#deskItemTitle").scrollIntoView({behavior:"smooth",block:"center"});return}
  if(pin){const x=a.find(y=>y.id===pin.dataset.deskPin);if(x){x.pinned=!x.pinned;x.updated=Date.now();if(write(KEYS.desk,a))renderStaffDesk()}return}
  if(archive){const x=a.find(y=>y.id===archive.dataset.deskArchive);if(x){x.archived=!x.archived;x.updated=Date.now();if(write(KEYS.desk,a))renderStaffDesk()}return}
  if(del&&confirm("この仕事を完全に削除しますか？\n迷った場合はアーカイブを利用できます。")){if(write(KEYS.desk,a.filter(x=>x.id!==del.dataset.deskDelete))){if(deskEditingId===del.dataset.deskDelete)resetStaffDeskForm();renderStaffDesk()}}
 });
 $("#deskExport").onclick=()=>downloadJSON("noa-staffdesk-"+new Date().toISOString().slice(0,10)+".json",{product:"NOA",schema:"noa.staffdesk.v2",items:list(KEYS.desk)});
}
function genericMarkup(key,m){
 const typeMap={materials:"worksheet",tests:"test",answers:"answer",lessonplan:"lesson",documents:"document",teacherfiles:"document",announcements:"document"};
 const type=typeMap[key]||"other";
 const canCreate=Object.prototype.hasOwnProperty.call(typeMap,key);
 const saved=list(KEYS.library).filter(x=>x.type===type).slice(0,3);
 let extra=saved.length?'<div class="related-saved"><h3>関連する保存資料</h3>'+saved.map(x=>'<div class="related-saved-item"><b>'+esc(x.title)+'</b><button data-open-item="'+esc(x.id)+'">開く</button></div>').join("")+'</div>':'';
 let privacy=(["roster","attendance","submissions","grading"].includes(key))?'<div class="notice"><b>プレビュー利用上の注意</b><p>この公開版はサンプル用です。実在する生徒名・成績・出欠などの個人情報は入力しないでください。実運用には認証、権限管理、学校の承認が必要です。</p></div>':"";
 return '<div class="module-intro"><h2>'+esc(m[1])+'を、実際の作業につなげる。</h2><p>'+esc(m[2])+'。作成した資料はマイライブラリに保存し、後から編集・印刷できます。</p></div><div class="feature-grid"><article><b>作成・登録</b><p>目的に合わせた下書きを作成し、必要な情報を整理。</p></article><article><b>検索・再利用</b><p>保存した資料を検索し、複製して次の授業に活用。</p></article><article><b>印刷・出力</b><p>資料の本文を印刷画面からPDFとして保存。</p></article><article><b>安全な試作</b><p>現段階は端末内保存。個人情報を使わずに操作を確認。</p></article></div>'+privacy+extra+(canCreate?'<div class="module-actions"><button class="primary-action" data-create-type="'+type+'">＋ 新しく作成する</button><button class="quiet-action" data-open-module="library">マイライブラリを見る →</button></div>':'<div class="notice"><b>開発状況</b><p>この領域の専用データ管理・共有機能は順次実装します。現在使える作成・保存機能はマイライブラリをご利用ください。</p></div>');
}
const WORKBENCH={
materials:["プリントのタイトル","教科・学年・単元","問題文・設問・資料・図表の構成","教材・プリント"],tests:["テストのタイトル","教科・学年・試験範囲","大問・小問・配点・試験時間・注意事項","テスト"],answers:["解答集のタイトル","対応するテスト・教科","模範解答・解説・採点基準","解答・解説"],lessonplan:["授業計画のタイトル","教科・学年・単元・授業時間","ねらい・導入・展開・まとめ・評価・準備物","授業計画"],
lessonrun:["授業タイトル","教科・クラス","授業の流れ・板書メモ","授業メモ"],shareboard:["共有タイトル","共有先・分類","共有する内容・資料リンク","共有メモ"],qr:["配布タイトル","資料URL","配布案内・補足","配布メモ"],roster:["サンプル識別名","グループ","備考","名簿メモ"],attendance:["記録タイトル","日付・時間帯","出欠状況・集計メモ","出欠記録"],submissions:["課題名","提出期限","提出状況・確認メモ","提出物"],grading:["集計タイトル","教科・評価項目","配点・集計メモ","採点補助"],teacherfiles:["資料タイトル","教科・共有先","資料の概要・リンク","共有資料"],sharedboard:["カードのタイトル","分類・担当","アイデア・進捗・内容","共有ボード"],documents:["文書タイトル","文書の種類","本文・下書き","文書"],routine:["タスク名","業務分類","手順・確認事項","定型業務"],ai:["依頼タイトル","文章の用途","入力メモ・作成条件","文章支援"],
};
const WORKBENCH_GUIDES={
materials:["WORKSHEET STUDIO","教科・学年・単元を決め、問題文や資料をまとめます。","例：中学2年・理科・電流","問題文、設問、図表、資料の配置メモを入力"],
tests:["TEST BUILDER","試験範囲・大問構成・配点を整理し、テスト原稿を準備します。","例：中学3年・数学・二次関数","試験時間、注意事項、大問・小問・配点を入力"],
answers:["ANSWER & RUBRIC","対応するテストに沿って、解答・解説・採点基準をまとめます。","対応するテスト名・教科","模範解答、考え方、部分点、採点基準を入力"],
lessonplan:["LESSON DESIGN","授業のねらいから評価まで、授業の流れを組み立てます。","教科・学年・単元・授業時間","本時の目標、導入、展開、まとめ、評価、準備物を入力"],
lessonrun:["CLASS IN SESSION","授業中に確認する流れ、時間配分、板書メモを記録します。","教科・クラス・何時間目","授業の手順、時間配分、声かけ、板書メモを入力"],
shareboard:["LESSON MATERIALS","板書案や資料リンクを整理し、共有する内容をまとめます。","クラス・教科・共有先","資料の説明、閲覧時の注意、関連リンクを入力"],
qr:["QUICK DISTRIBUTION","配布する資料のURLと案内文をまとめます。","配布先・授業・課題名","配布方法、アクセス案内、提出期限などを入力"],
roster:["CLASS DIRECTORY","個人情報を使わず、クラス構成やグループの試作情報を整理します。","クラス・グループ","サンプル識別情報や運用メモを入力"],
attendance:["ATTENDANCE LOG","日付や時間帯ごとの出欠記録の試作データを整理します。","日付・時間帯・クラス","サンプルデータのみを使って記録方法を確認します"],
submissions:["ASSIGNMENT TRACKER","課題名・期限・提出確認の流れを整理します。","課題名・提出期限・クラス","提出状況の確認手順や注意事項を入力"],
grading:["ASSESSMENT DESK","配点・評価項目・集計方法を整理します。","教科・単元・評価項目","配点、観点、集計ルールのメモを入力"],
teacherfiles:["STAFF RESOURCE","先生同士で共有する資料の概要やリンクを整理します。","教科・分掌・共有対象","資料の概要、利用条件、保管場所を入力"],
sharedboard:["TEAM BOARD","アイデア・担当・進捗をカード単位で記録します。","分類・担当チーム","アイデア、次の作業、確認事項を入力"],
documents:["DOCUMENT DESK","文書の用途と本文を整理し、下書きを保存します。","通知・報告・会議資料など","文書本文や確認してほしい点を入力"],
routine:["DAILY ROUTINES","繰り返し業務を手順とチェック項目に分けて整理します。","業務分類・実施タイミング","手順、確認項目、完了条件を入力"],
ai:["WRITING ASSIST","文章作成の目的・読み手・条件を整理して下書き依頼を準備します。","用途・読み手・文章の種類","伝えたい要点、文体、文字数、必須条件を入力"]
};
const WORKBENCH_STEPS={
materials:["単元と学習目標を決める","問題・設問・資料を組み立てる","印刷前に解答欄とレイアウトを確認する"],
tests:["試験範囲と評価したい力を決める","大問ごとに設問・配点を配置する","合計点・試験時間・解答欄を確認する"],
answers:["対応するテストを選ぶ","正答・解説・部分点の基準を整理する","問題番号と配点の対応を確認する"],
lessonplan:["本時の目標と評価規準を定める","導入・展開・まとめの時間を配分する","教材・板書・振り返りを準備する"],
lessonrun:["本時の時間配分と授業の流れを確認する","進行中の気づきや板書メモを記録する","授業後に次時への引き継ぎを残す"],
shareboard:["共有する授業・資料を特定する","資料リンクと利用上の注意をまとめる","共有先と公開範囲を確認する"],
qr:["配布する資料のURLを確認する","配布先・期限・案内文を記入する","リンクを開いてからQR化・配布する"],
roster:["個人情報を含まないサンプル構成を用意する","クラス・グループの区分を整理する","実運用前に学校の管理ルールを確認する"],
attendance:["日付・時間帯・対象クラスを決める","サンプルの出欠区分を記録する","集計結果と入力漏れを確認する"],
submissions:["課題名・期限・対象クラスを登録する","提出確認の状態と手順を整理する","未提出・期限超過の確認方法を決める"],
grading:["評価項目と配点を定める","採点基準・集計方法を整理する","合計点と評価観点の整合性を確認する"],
teacherfiles:["共有資料の種類と対象を決める","概要・利用条件・保管先を記入する","共有可能な資料か権利・個人情報を確認する"],
sharedboard:["議題・分類・担当を決める","アイデアと次のアクションを記録する","進捗を更新して関係者に共有する"],
documents:["文書の目的と読み手を決める","要点・本文・確認事項をまとめる","日付・宛先・表記を確認して出力する"],
routine:["繰り返す業務を一つ選ぶ","手順と確認項目を順番に整理する","完了条件と見直し時期を決める"],
ai:["文章の目的・読み手・用途を決める","伝えたい要点と制約条件を整理する","出力を確認し事実・表現を人が点検する"]
};
const WORKBENCH_RELATED={
materials:[["テスト制作","tests"],["解答・解説制作","answers"],["マイライブラリ","library"]],
tests:[["教材・プリント制作","materials"],["解答・解説制作","answers"],["マイライブラリ","library"]],
answers:[["テスト制作","tests"],["教材・プリント制作","materials"],["マイライブラリ","library"]],
lessonplan:[["授業を進める","lessonrun"],["DIGITAL BOARD","board"],["マイライブラリ","library"]],
lessonrun:[["授業計画","lessonplan"],["DIGITAL BOARD","board"],["タイマー","timer"]],
shareboard:[["QRコード配布","qr"],["DIGITAL BOARD","board"],["先生同士の資料共有","teacherfiles"]],
qr:[["板書・資料共有","shareboard"],["先生同士の資料共有","teacherfiles"],["マイライブラリ","library"]],
roster:[["出欠管理","attendance"],["提出物管理","submissions"],["採点・集計補助","grading"]],
attendance:[["クラス名簿","roster"],["提出物管理","submissions"],["スケジュール","schedule"]],
submissions:[["クラス名簿","roster"],["採点・集計補助","grading"],["校内お知らせ","announcements"]],
grading:[["テスト制作","tests"],["解答・解説制作","answers"],["クラス名簿","roster"]],
teacherfiles:[["板書・資料共有","shareboard"],["書類・文書制作","documents"],["マイライブラリ","library"]],
sharedboard:[["校内お知らせ","announcements"],["スケジュール","schedule"],["先生同士の資料共有","teacherfiles"]],
documents:[["校内お知らせ","announcements"],["AI文章作成支援","ai"],["マイライブラリ","library"]],
routine:[["スケジュール","schedule"],["書類・文書制作","documents"],["AI文章作成支援","ai"]],
ai:[["書類・文書制作","documents"],["マイライブラリ","library"],["ヘルプ・使い方","help"]]
};
function workbenchMarkup(key){const c=WORKBENCH[key]||["タイトル","分類","内容・メモ","記録"],g=WORKBENCH_GUIDES[key]||["WORKSPACE",c[2],"分類・対象","必要な内容を入力"];return '<div class="page-workspace" data-workbench="'+key+'"><section class="page-intro"><div><small>'+esc(g[0])+'</small><h2>'+esc(c[3])+'ワークスペース</h2><p>'+esc(g[1])+'</p></div><span class="page-local-status"><i></i>この端末に保存</span></section><nav class="page-tabs" aria-label="ページ内ナビゲーション"><button type="button" class="active" data-wb-jump="create">新しく作成</button><button type="button" data-wb-jump="records">保存した内容 <span id="wbTabCount">0</span></button><button type="button" data-wb-jump="guide">使い方・注意</button></nav><div class="workbench"><section class="workbench-compose" id="wbCreate"><div class="workbench-compose-head"><div><small>01 / CREATE</small><h2>新しい内容を作成</h2><p>'+esc(g[1])+'</p></div><span id="wbEditState">新規作成</span></div><label>'+esc(c[0])+'<input id="wbTitle" maxlength="120" placeholder="'+esc(c[0])+'を入力"></label><label>'+esc(c[1])+'<input id="wbGroup" maxlength="100" placeholder="'+esc(g[2])+'"></label><label>'+esc(c[2])+'<textarea id="wbBody" rows="9" maxlength="8000" placeholder="'+esc(g[3])+'"></textarea></label><div class="wb-compose-meta"><span id="wbDraftState" role="status">入力内容はまだ保存されていません</span><span id="wbBodyCount">0 / 8,000文字</span></div><div class="workbench-actions"><button id="wbSave" class="primary-action">保存する</button><button id="wbClear" class="quiet-action">入力をクリア</button></div><p class="wb-shortcut-hint">入力中に <kbd>⌘</kbd> + <kbd>Enter</kbd>（Windowsは Ctrl + Enter）で保存</p></section><section class="workbench-list" id="wbRecords"><div class="list-panel-head"><div><small>02 / YOUR RECORDS</small><h3>保存した内容</h3><p id="wbListSummary">このページで作成した記録</p></div><span id="wbCount">0件</span></div><div class="wb-list-tools"><input id="wbSearch" type="search" placeholder="タイトル・分類・内容を検索" aria-label="保存内容を検索"><select id="wbSort" aria-label="並べ替え"><option value="newest">更新が新しい順</option><option value="oldest">更新が古い順</option><option value="title">タイトル順</option></select></div><div id="wbItems" class="workbench-items" aria-live="polite"></div><div class="workbench-actions"><button id="wbExport" class="quiet-action">一覧を書き出す ↓</button></div></section></div><aside class="page-guide" id="wbGuide"><div><small>03 / WORKFLOW</small><b>このページの進め方</b></div><ol>'+(WORKBENCH_STEPS[key]||["必要な情報を入力します","内容を見直して保存します","保存後に一覧から再利用できます"]).map(x=>"<li>"+esc(x)+"</li>").join("")+'</ol><p class="privacy-note">公開プレビュー用のローカル機能です。生徒・教職員の個人情報や機密情報は入力しないでください。実運用には学校の承認、認証、権限管理が必要です。</p></aside><section class="workbench-related"><div><small>04 / NEXT STEP</small><b>関連する機能</b><p>作業の続きを、関連ページから開けます。</p></div><div class="workbench-related-links">'+(WORKBENCH_RELATED[key]||[]).map(([label,target])=>'<button type="button" data-go="'+target+'">'+esc(label)+' <span aria-hidden="true">→</span></button>').join("")+'</div></section></div>'}
function renderWorkbench(key){const root=$("[data-workbench]");if(!root)return;const data=list("forio.teacher.workbench."+key),q=$("#wbSearch").value.trim().toLowerCase(),sort=$("#wbSort")?.value||"newest",filtered=data.filter(x=>[x.title,x.group,x.body].some(v=>String(v||"").toLowerCase().includes(q))),shown=[...filtered].sort((a,b)=>sort==="oldest"?(a.updated||0)-(b.updated||0):sort==="title"?String(a.title||"").localeCompare(String(b.title||""),"ja"):(b.updated||0)-(a.updated||0));$("#wbCount").textContent=shown.length+"件";$("#wbTabCount").textContent=String(data.length);$("#wbListSummary").textContent=q?data.length+"件中 "+shown.length+"件を表示": "このページの保存データ "+data.length+"件";$("#wbItems").innerHTML=shown.length?shown.map(x=>'<article class="workbench-item"><div class="wb-item-head"><b>'+esc(x.title||"タイトルなし")+'</b><time>'+new Date(x.updated||Date.now()).toLocaleString("ja-JP")+"</time></div><small>"+esc(x.group||"分類なし")+"</small><p>"+esc(x.body||"内容なし")+'</p><div class="wb-item-actions"><button data-wb-edit="'+esc(x.id)+'">編集</button><button data-wb-duplicate="'+esc(x.id)+'">複製</button><button data-wb-delete="'+esc(x.id)+'">削除</button></div></article>').join(""):q?'<div class="library-empty"><b>一致する内容がありません</b><p>検索語を変えるか、検索欄を空にしてください。</p></div>':'<div class="library-empty"><b>保存した内容はありません</b><p>左の入力欄から最初の内容を保存できます。</p></div>';updateWorkbenchCount()}
function clearWorkbench(){editingId=null;$("#wbTitle").value="";$("#wbGroup").value="";$("#wbBody").value="";$("#wbSave").textContent="保存する";$("#wbEditState").textContent="新規作成";$("#wbDraftState").textContent="入力内容はまだ保存されていません";updateWorkbenchCount()}
function updateWorkbenchCount(){const body=$("#wbBody");if(body)$("#wbBodyCount").textContent=body.value.length.toLocaleString("ja-JP")+" / 8,000文字"}
function bindWorkbench(key){editingId=null;renderWorkbench(key);updateWorkbenchCount();document.querySelectorAll("[data-wb-jump]").forEach(b=>b.onclick=()=>{const target=b.dataset.wbJump==="create"?$("#wbCreate"):b.dataset.wbJump==="records"?$("#wbRecords"):$("#wbGuide");document.querySelectorAll("[data-wb-jump]").forEach(x=>x.classList.toggle("active",x===b));target.scrollIntoView({behavior:"smooth",block:"start"})});$("#wbBody").addEventListener("input",()=>{updateWorkbenchCount();$("#wbDraftState").textContent="未保存の変更があります"});$("#wbTitle").addEventListener("input",()=>{$("#wbDraftState").textContent="未保存の変更があります"});$("#wbGroup").addEventListener("input",()=>{$("#wbDraftState").textContent="未保存の変更があります"});$("#wbSave").onclick=()=>{const title=$("#wbTitle").value.trim();if(!title){$("#wbTitle").focus();$("#wbDraftState").textContent="タイトルを入力してください";return}const k="forio.teacher.workbench."+key,a=list(k),now=Date.now(),idx=a.findIndex(x=>x.id===editingId),entry={id:editingId||("wb-"+now+"-"+Math.random().toString(36).slice(2,7)),title,group:$("#wbGroup").value.trim(),body:$("#wbBody").value,updated:now};if(idx>=0)a[idx]=entry;else a.unshift(entry);if(write(k,a)){clearWorkbench();$("#wbDraftState").textContent="保存しました";renderWorkbench(key)}else{$("#wbDraftState").textContent="保存できません。端末の空き容量を確認してください";alert("保存できません。端末の空き容量を確認してください。")}};$("#wbClear").onclick=()=>{if(($("#wbTitle").value||$("#wbGroup").value||$("#wbBody").value)&&!confirm("入力中の内容をクリアしますか？"))return;clearWorkbench()};$("#wbSearch").oninput=()=>renderWorkbench(key);$("#wbSort").onchange=()=>renderWorkbench(key);$("#wbExport").onclick=()=>downloadJSON("forio-teacher-"+key+".json",{schema:"forio.teacher.workbench.v1",module:key,items:list("forio.teacher.workbench."+key)});$("#wbBody").addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key==="Enter"){e.preventDefault();$("#wbSave").click()}});$("#wbItems").onclick=e=>{const edit=e.target.closest("[data-wb-edit]"),dup=e.target.closest("[data-wb-duplicate]"),del=e.target.closest("[data-wb-delete]"),k="forio.teacher.workbench."+key,a=list(k);if(edit){const x=a.find(y=>y.id===edit.dataset.wbEdit);if(x){editingId=x.id;$("#wbTitle").value=x.title||"";$("#wbGroup").value=x.group||"";$("#wbBody").value=x.body||"";$("#wbSave").textContent="変更を保存";$("#wbEditState").textContent="編集中";$("#wbDraftState").textContent="保存済みの内容を編集中";updateWorkbenchCount();$("#wbTitle").focus();$("#wbCreate").scrollIntoView({behavior:"smooth",block:"start"})}}if(dup){const x=a.find(y=>y.id===dup.dataset.wbDuplicate);if(x){const copy={...x,id:"wb-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),title:(x.title||"記録")+"（コピー）",updated:Date.now()};a.unshift(copy);if(write(k,a)){renderWorkbench(key);$("#wbDraftState").textContent="内容を複製しました"}}}if(del&&confirm("この記録を削除しますか？")){write(k,a.filter(x=>x.id!==del.dataset.wbDelete));if(editingId===del.dataset.wbDelete)clearWorkbench();renderWorkbench(key)}}}

function boardMarkup(){return '<div class="module-intro"><h2>教室の表示と、先生の操作を分離。</h2><p>先生の端末で板書を編集し、教室の画面には授業内容だけを表示する構成です。</p></div><div class="feature-grid"><article><b>BOARD STUDIO</b><p>ペン、図形、テキスト、画像、複数ページを編集。</p><a href="studio.html">編集画面を開く ↗</a></article><article><b>教室表示</b><p>操作UIを出さず、授業用の表示画面を開く。</p><a href="board.html" target="_blank" rel="noopener">表示画面を開く ↗</a></article><article><b>簡易操作画面</b><p>タイトル・本文・テーマの更新を行う。</p><a href="control.html">操作画面を開く ↗</a></article><article><b>同期の状態</b><p>現在は同一ブラウザ内の試作です。別端末・別ネットワーク同期は未実装です。</p></article></div><div class="notice"><b>表示画面の注意</b><p>テレビ・プロジェクター・iPadでの実機検証は別途必要です。</p></div>'}
function networkMarkup(){return '<div class="module-intro"><h2>端末間の資料受け渡しを、迷わず安全に。</h2><p>このプレビューでは、バックアップファイルを使って端末間でデータを引き継ぎます。共有シート・ファイルアプリ・同じWi-Fi上の共有フォルダを利用できます。</p></div><section class="network-transfer"><div class="network-transfer-copy"><small>01 / SEND FROM THIS DEVICE</small><h3>この端末から送る</h3><p>必要なデータをひとつのバックアップにまとめます。共有シートが使える端末では共有先を選び、使えない場合はファイルとして保存します。</p><div class="network-actions"><button type="button" class="primary-action" id="dataShare">共有先を選ぶ ↗</button><button type="button" class="quiet-action" id="dataExport">ファイルに保存 ↓</button></div></div><div class="network-transfer-state"><b>サイトへの接続状態</b><strong id="networkOnlineState">確認中</strong><span id="networkConnectionHint">インターネット接続を確認しています。</span><span>※Wi-Fi接続や端末間同期の状態ではありません。</span></div></section><section class="network-workflow"><header><small>02 / RECEIVE ON ANOTHER DEVICE</small><h3>別の端末で受け取る</h3><p>受け取ったJSONファイルを、NOAを開いた端末で読み込みます。</p></header><div class="network-steps"><article><b>STEP 1</b><strong>ファイルを受け取る</strong><p>共有シート、AirDrop、ファイルアプリ、または同じWi-Fi上の共有フォルダを利用します。</p></article><article><b>STEP 2</b><strong>この画面で読み込む</strong><p>受け取ったJSONファイルを選択します。ドラッグ＆ドロップにも対応します。</p></article><article><b>STEP 3</b><strong>内容を確認して復元</strong><p>復元前に確認画面を表示し、この端末のデータを置き換えます。</p></article></div><div class="network-receive"><button type="button" class="primary-action" id="dataImport">受け取ったファイルを選択 ↑</button><div id="networkDrop" class="network-drop" tabindex="0" role="button" aria-label="バックアップファイルをここにドロップするか選択"><b>ファイルをここにドロップ</b><span>または上のボタンから選択（JSON・最大3MB）</span></div><p id="networkTransferStatus" role="status">ファイルの受け取りを待っています。</p></div></section><section class="network-wifi-note"><div><small>03 / SAME WI-FI WORKFLOW</small><h3>同じWi-Fiの共有フォルダを使う場合</h3><p>送信側で「ファイルに保存」を選び、学校や家庭で許可された共有フォルダへ保存します。受信側では同じフォルダからファイルを選択して復元します。共有先の利用権限と保存場所を必ず確認してください。</p></div><div class="network-wifi-state"><b>現在のプレビューでできること</b><span>ファイル受け渡し：対応</span><span>Wi-Fi自動検出：非対応</span><span>端末ペアリング：未実装</span><span>リアルタイム同期：未実装</span></div></section><div class="notice"><b>データの安全について</b><p>復元すると、この端末に保存されたNOAの対象データがバックアップ内容に置き換わります。先に現在のデータを保存してください。公開プレビューでは実在する生徒・教職員の個人情報や機密情報を扱わないでください。</p></div>'}function bindNetworkStatus(){const state=$("#networkOnlineState"),hint=$("#networkConnectionHint"),drop=$("#networkDrop"),status=$("#networkTransferStatus");if(!state)return;const update=()=>{const online=navigator.onLine;state.textContent=online?"オンライン":"オフライン";hint.textContent=online?"サイトへ接続できる状態です。Wi-Fiの接続先や端末間通信は判定していません。":"インターネット接続が確認できません。";state.dataset.online=online?"true":"false"};update();window.addEventListener("online",update);window.addEventListener("offline",update);const receive=file=>{if(!file)return;if(!/\.json$/i.test(file.name)&&file.type!=="application/json"){if(status)status.textContent="JSONファイルを選択してください。";return}if(status)status.textContent="ファイルを確認しています…";restoreFile(file)};drop?.addEventListener("click",()=>$("#backupImportFile").click());drop?.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("#backupImportFile").click()}});["dragenter","dragover"].forEach(name=>drop?.addEventListener(name,e=>{e.preventDefault();drop.classList.add("is-dragover")}));["dragleave","drop"].forEach(name=>drop?.addEventListener(name,e=>{e.preventDefault();drop.classList.remove("is-dragover")}));drop?.addEventListener("drop",e=>receive(e.dataTransfer?.files?.[0]));}
function libraryMarkup(){return '<div class="library-toolbar"><div><span class="library-kicker">YOUR WORKSPACE</span><h2>資料をつくる、残す、また使う。</h2><p>教材・テスト・授業案・文書をまとめて管理。</p></div><button class="primary-action" id="newLibraryItem">＋ 新しい資料</button></div><div class="library-stats" id="libraryStats"></div><div class="library-controls"><input id="librarySearch" type="search" placeholder="タイトル・教科・内容を検索"><select id="libraryFilter"><option value="all">すべての種類</option>'+Object.keys(kindLabels).map(k=>'<option value="'+k+'">'+kindLabels[k]+'</option>').join("")+'</select></div><div class="library-layout"><section class="library-editor" id="libraryEditor"><div class="editor-head"><div><small>EDITOR</small><h3 id="editorHeading">新しい資料</h3></div><span class="local-save-label">端末内保存</span></div><label>資料のタイトル<input id="draftTitle" maxlength="100" placeholder="例：中学2年 理科・電流のまとめ"></label><div class="editor-two"><label>種類<select id="draftType">'+Object.keys(kindLabels).map(k=>'<option value="'+k+'">'+kindLabels[k]+'</option>').join("")+'</select></label><label>教科・分類<input id="draftSubject" maxlength="60" placeholder="例：理科 / 2年"></label></div><label>内容・本文<textarea id="draftBody" rows="12" maxlength="12000" placeholder="問題文、授業の流れ、配布資料の内容などを入力…"></textarea></label><div class="editor-foot"><span id="draftCount">0 / 12000</span><div><button id="resetDraft" class="quiet-action">クリア</button><button id="saveDraft" class="primary-action">資料を保存</button></div></div><p class="privacy-note">※公開プレビューです。実在する生徒・教職員の個人情報や機密情報は保存しないでください。</p></section><section class="library-list-panel"><div class="list-panel-head"><div><small>MY FILES</small><h3>保存した資料</h3></div><span id="libraryCount">0件</span></div><div id="libraryItems" class="library-items"></div></section></div><div class="library-bottom-actions"><button id="exportLibrary" class="quiet-action">ライブラリを書き出す ↓</button></div>'}
function renderLibrary(){
 const items=list(KEYS.library),q=$("#librarySearch")?.value.trim().toLowerCase()||"",filter=$("#libraryFilter")?.value||"all";
 const shown=items.filter(x=>(filter==="all"||x.type===filter)&&[x.title,x.subject,x.body].join(" ").toLowerCase().includes(q));
 $("#libraryStats").innerHTML='<div><b>'+items.length+'</b><span>保存した資料</span></div><div><b>'+items.filter(x=>x.type==="worksheet").length+'</b><span>教材・プリント</span></div><div><b>'+items.filter(x=>x.type==="test").length+'</b><span>テスト</span></div><div><b>'+items.filter(x=>x.type==="lesson").length+'</b><span>授業計画</span></div>';
 $("#libraryCount").textContent=shown.length+"件";
 $("#libraryItems").innerHTML=shown.length?shown.map(x=>'<article class="library-item"><div class="library-item-top"><span class="kind-tag kind-'+esc(x.type)+'">'+esc(kindLabels[x.type]||"その他")+'</span><time>'+new Date(x.updated||x.created||Date.now()).toLocaleDateString("ja-JP")+'</time></div><h4>'+esc(x.title)+'</h4><p>'+esc(x.subject||"分類なし")+'</p><div class="library-preview">'+esc((x.body||"内容はまだありません").slice(0,150))+'</div><div class="item-actions"><button data-edit="'+esc(x.id)+'">編集</button><button data-duplicate="'+esc(x.id)+'">複製</button><button data-print="'+esc(x.id)+'">印刷</button><button data-delete="'+esc(x.id)+'">削除</button></div></article>').join(""):'<div class="library-empty"><span>▤</span><b>まだ資料がありません</b><p>最初の資料を作成すると、ここに一覧表示されます。</p><button id="emptyCreate" class="primary-action">最初の資料をつくる</button></div>';
}
function clearEditor(){editingId=null;$("#editorHeading").textContent="新しい資料";$("#draftTitle").value="";$("#draftType").value="worksheet";$("#draftSubject").value="";$("#draftBody").value="";$("#draftCount").textContent="0 / 12000";$("#saveDraft").textContent="資料を保存"}
function editItem(id){const x=list(KEYS.library).find(a=>a.id===id);if(!x)return;editingId=id;$("#editorHeading").textContent="資料を編集";$("#draftTitle").value=x.title;$("#draftType").value=x.type;$("#draftSubject").value=x.subject||"";$("#draftBody").value=x.body||"";$("#draftCount").textContent=$("#draftBody").value.length+" / 12000";$("#saveDraft").textContent="変更を保存";$("#libraryEditor").scrollIntoView({behavior:"smooth",block:"start"})}
function printItem(id){const x=list(KEYS.library).find(a=>a.id===id);if(!x)return;const w=window.open("","_blank");if(!w){alert("印刷画面を開けません。ポップアップ設定を確認してください。");return}w.document.write('<!doctype html><html lang="ja"><meta charset="utf-8"><title>'+esc(x.title)+'</title><style>body{font-family:Arial,sans-serif;color:#222;max-width:850px;margin:40px auto;padding:0 24px}h1{font-size:26px}small{color:#666}pre{white-space:pre-wrap;font:15px/1.9 Arial,sans-serif;margin-top:28px}@media print{body{margin:15mm auto}}</style><h1>'+esc(x.title)+'</h1><small>'+esc(x.subject||"")+' / '+esc(kindLabels[x.type]||"")+'</small><pre>'+esc(x.body||"")+'</pre><script>window.onload=()=>window.print()<\/script></html>');w.document.close()}
function renderDeskOverview(){const tasks=list(KEYS.tasks),library=list(KEYS.library),events=list(KEYS.events),notices=list(KEYS.notices);const put=(id,value)=>{const el=$("#"+id);if(el)el.textContent=String(value)};put("deskTaskCount",tasks.filter(x=>!x.done).length);put("deskLibraryCount",library.length);put("deskEventCount",events.length);put("deskNoticeCount",notices.length)}
function renderDailyAgenda(){const el=$("#dailyAgenda");if(!el)return;const now=new Date(),start=new Date(now.getFullYear(),now.getMonth(),now.getDate()),end=new Date(start);end.setDate(end.getDate()+7);const key=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");const today=key(start);const rows=list(KEYS.events).filter(x=>x.date>=today&&x.date<key(end)).sort((a,b)=>(a.date+(a.time||"")).localeCompare(b.date+(b.time||""))).slice(0,6);if(!rows.length){el.innerHTML='<div class="agenda-empty"><b>今後7日間の予定はありません</b><span>会議・授業・締切などを登録すると、ここに表示されます。</span><button type="button" data-go="schedule">予定を登録する →</button></div>';return}el.innerHTML=rows.map(x=>{const d=new Date(x.date+"T00:00:00"),day=x.date===today?"今日":d.toLocaleDateString("ja-JP",{month:"numeric",day:"numeric",weekday:"short"});return '<button class="agenda-item" type="button" data-go="schedule"><span class="agenda-date">'+esc(day)+'</span><span class="agenda-time">'+esc(x.time||"時間未設定")+'</span><span class="agenda-type">'+esc(x.type||"予定")+'</span><b>'+esc(x.title)+'</b><i>›</i></button>'}).join("")}
function renderRecent(){const el=$("#recentModules");if(!el)return;const a=list(KEYS.recent);el.innerHTML=a.length?a.filter(x=>x.key!=="home").slice(0,4).map(x=>'<button data-go="'+esc(x.key)+'"><span>'+esc(x.title)+'</span><small>→</small></button>').join("")||'<span>機能を開くと、ここに履歴が表示されます。</span>':'<span>機能を開くと、ここに履歴が表示されます。</span>'}
function renderSummary(){const el=$("#librarySummary");if(!el)return;const a=list(KEYS.library).sort((x,y)=>(y.updated||0)-(x.updated||0)).slice(0,2);el.innerHTML=a.length?a.map(x=>'<button class="summary-file" data-open-item="'+esc(x.id)+'"><span>'+uiIcon("library")+'</span><b>'+esc(x.title)+'</b><small>'+esc(kindLabels[x.type]||"")+'</small></button>').join("")+'<button data-open-module="library">ライブラリを開く →</button>':'<span>資料を作成して、ここから再利用できます。</span><button data-open-module="library">ライブラリを開く →</button>'}
function timerMarkup(){return '<div class="timer-app"><div class="timer-app-label">CLASSROOM TIMER</div><div id="timerDisplay" class="timer-display">10:00</div><div class="timer-presets">'+[5,10,15,20,30,45].map(n=>'<button data-minutes="'+n+'">'+n+'分</button>').join("")+'</div><label>時間（分）<input id="timerMinutes" type="number" min="1" max="180" value="10"></label><div class="timer-actions"><button id="timerStart" class="primary-action">スタート</button><button id="timerPause" class="quiet-action">一時停止</button><button id="timerReset" class="quiet-action">リセット</button></div><p id="timerStatus">準備完了。プリセットまたは時間を設定してください。</p></div>'}
function renderTimer(){if(timerHandle){clearInterval(timerHandle);timerHandle=null;timerRunning=false}timerRemaining=600;timerConfigured=false;updateTimer()}
function updateTimer(){const el=$("#timerDisplay");if(!el)return;const m=Math.floor(timerRemaining/60),s=timerRemaining%60;el.textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");$("#timerStatus").textContent=timerRemaining===0?"時間になりました。":timerRunning?"カウントダウン中":"一時停止中・準備完了"}
function startTimer(){if(timerRunning)return;const field=$("#timerMinutes");if(!timerConfigured&&field){const n=Math.max(1,Math.min(180,Number(field.value)||10));timerRemaining=n*60;timerConfigured=true}if(timerRemaining<=0){timerRemaining=Math.max(1,Math.min(180,Number(field?.value)||10))*60;timerConfigured=true}timerRunning=true;updateTimer();timerHandle=setInterval(()=>{timerRemaining=Math.max(0,timerRemaining-1);updateTimer();if(timerRemaining===0){clearInterval(timerHandle);timerHandle=null;timerRunning=false;$("#timerStatus").textContent="終了！次の活動へ進みましょう。";if("vibrate"in navigator)navigator.vibrate?.([180,100,180])}},1000)}
function scheduleMarkup(){return '<div class="module-intro"><h2>会議・行事・締切をまとめて管理。</h2><p>このブラウザ内に予定を保存します。学校全体との共有機能はまだありません。</p></div><section class="event-editor"><label>予定のタイトル<input id="eventTitle" maxlength="100" placeholder="例：学年会議"></label><div class="editor-two"><label>日付<input id="eventDate" type="date"></label><label>時刻<input id="eventTime" type="time"></label></div><label>分類<select id="eventType"><option>会議</option><option>行事</option><option>締切</option><option>授業</option><option>その他</option></select></label><button id="addEvent" class="primary-action">予定を追加</button></section><div class="list-panel-head"><div><small>MY SCHEDULE</small><h3>登録した予定</h3></div><span id="eventCount">0件</span></div><div id="eventList" class="event-list"></div>'}
function renderEvents(){const a=list(KEYS.events).sort((x,y)=>(x.date+x.time).localeCompare(y.date+y.time));$("#eventCount").textContent=a.length+"件";$("#eventList").innerHTML=a.length?a.map(x=>'<article class="event-item"><time>'+esc(x.date)+' '+esc(x.time||"")+'</time><span>'+esc(x.type)+'</span><b>'+esc(x.title)+'</b><button data-remove-event="'+esc(x.id)+'">削除</button></article>').join(""):'<div class="library-empty"><b>予定はまだありません</b><p>上のフォームから追加できます。</p></div>'}
function noticeMarkup(){return '<div class="module-intro"><h2>伝えることを、見落とさない場所へ。</h2><p>校内向けのお知らせ案をこのブラウザ内に保存できます。実際の校内配信は未対応です。</p></div><section class="event-editor"><label>お知らせのタイトル<input id="noticeTitle" maxlength="100" placeholder="例：職員会議資料の確認"></label><label>本文<textarea id="noticeBody" rows="5" maxlength="3000" placeholder="連絡事項を入力…"></textarea></label><label class="inline-check"><input id="noticePinned" type="checkbox">重要なお知らせとして固定</label><button id="addNotice" class="primary-action">お知らせ案を保存</button></section><div class="list-panel-head"><div><small>NOTICE BOARD</small><h3>保存したお知らせ案</h3></div><span id="noticeCount">0件</span></div><div id="noticeList" class="event-list"></div>'}
function renderNotices(){const a=list(KEYS.notices).sort((x,y)=>Number(y.pinned)-Number(x.pinned)||y.created-x.created);$("#noticeCount").textContent=a.length+"件";$("#noticeList").innerHTML=a.length?a.map(x=>'<article class="notice-item"><div><span>'+(x.pinned?"重要":"お知らせ")+'</span><time>'+new Date(x.created).toLocaleDateString("ja-JP")+'</time></div><h4>'+esc(x.title)+'</h4><p>'+esc(x.body)+'</p><button data-remove-notice="'+esc(x.id)+'">削除</button></article>').join(""):'<div class="library-empty"><b>お知らせ案はまだありません</b><p>上のフォームから作成できます。</p></div>'}
function dataMarkup(){return '<div class="module-intro"><h2>データを自分で管理する。</h2><p>この端末のローカルデータをJSON形式で書き出し、別のブラウザへ手動で復元できます。</p></div><div class="feature-grid"><article><b>バックアップ対象</b><p>タスク、授業メモ、時間割、マイライブラリ、予定、お知らせ、表示設定。</p></article><article><b>保存場所</b><p>現在はこのブラウザのローカルストレージです。クラウドには送信しません。</p></article></div><div class="module-actions"><button id="dataExport" class="primary-action">バックアップを書き出す ↓</button><button id="dataImport" class="quiet-action">バックアップを復元する ↑</button></div><div class="notice"><b>復元時の注意</b><p>復元すると同じ種類のローカルデータが置き換わります。先に現在のデータをバックアップしてください。対応ファイルはNOA（旧forio.teacher）形式のJSON、最大3MBです。</p></div>'}
function settingsMarkup(){const saved=list(KEYS.library).length,events=list(KEYS.events).length,notices=list(KEYS.notices).length,tasks=list(KEYS.tasks).length,p=prefs();return '<div class="system-page"><header class="system-page-head"><small>PERSONAL WORKSPACE / SETTINGS</small><h2>設定・アカウント</h2><p>端末に合わせた表示比率、情報密度、保存環境を調整します。</p></header><section class="settings-overview" aria-label="保存データの概要"><div><small>MY LIBRARY</small><b>'+saved+'</b><span>保存した資料</span></div><div><small>SCHEDULE</small><b>'+events+'</b><span>登録した予定</span></div><div><small>NOTICES</small><b>'+notices+'</b><span>お知らせ</span></div><div><small>DAILY TASKS</small><b>'+tasks+'</b><span>タスク</span></div></section><section class="settings-list"><article><div><small>01 / ACCOUNT</small><h3>アカウント・プロフィール</h3><p>現在はログイン不要の個人プレビューです。学校・組織アカウントの認証機能は未実装です。</p></div><span class="status-pill">開発予定</span></article><article><div><small>02 / DEVICES</small><h3>保存先・端末</h3><p>作成した内容は、このブラウザのローカルストレージに保存されます。別端末とは自動同期されません。</p></div><span class="status-pill preview">この端末のみ</span></article><article><div><small>03 / PRIVACY</small><h3>セキュリティ・プライバシー</h3><p>公開プレビューでは実在する生徒・教職員・学校の個人情報や機密情報を入力しないでください。</p></div><span class="status-pill preview">プレビュー環境</span></article></section><section class="stage-profile-settings"><div class="system-section-head"><div><small>YOUR SCHOOL / PERSONALIZE NOA</small><h3>学校に合わせてNOAを最適化</h3></div><p>学校段階・担当・教科を設定すると、ホームのおすすめ機能と表示内容を調整します。</p></div><div class="stage-profile-grid"><label><span>学校段階</span><select id="settingStage"><option value="general" '+((p.stage||"general")==="general"?"selected":"")+'>共通・未設定</option><option value="elementary" '+(p.stage==="elementary"?"selected":"")+'>小学校</option><option value="middle" '+(p.stage==="middle"?"selected":"")+'>中学校</option><option value="high" '+(p.stage==="high"?"selected":"")+'>高校</option></select></label><label><span>担当・役割</span><select id="settingRole"></select></label><label><span>主な教科・担当領域</span><input id="settingSubject" maxlength="40" value="'+esc(p.subject||"")+'" placeholder="例：国語、数学、理科、学級活動"></label></div><p class="stage-profile-note">設定はこのブラウザに保存されます。学校アカウントや校内共有の設定ではありません。</p></section><section id="appearanceSettings" class="appearance-settings"><div class="system-section-head"><div><small>PERSONAL PREFERENCES</small><h3>画面サイズ・表示比率</h3></div><p>端末の幅を検知して自動調整できます。手動設定も可能です。</p></div><div class="appearance-row setting-layout-row"><div><b>レイアウト最適化</b><p>自動はスマートフォン・タブレット・PCの表示幅に合わせて余白と情報密度を切り替えます。</p></div><select id="settingLayoutMode" aria-label="レイアウト最適化"><option value="auto" '+((p.layoutMode||"auto")==="auto"?"selected":"") +'>自動最適化</option><option value="manual" '+(p.layoutMode==="manual"?"selected":"")+'>手動で調整</option></select></div><div class="appearance-row setting-layout-row"><div><b>画面の表示比率</b><p>手動時の文字・余白・カード間隔をまとめて調整します。</p><small id="settingScaleValue" class="setting-value">標準 · 100%</small></div><input id="settingScale" type="range" min="90" max="110" step="5" value="'+(p.scale||100)+'" aria-label="画面の表示比率"></div><div class="appearance-row setting-layout-row"><div><b>コンテンツ幅</b><p>作業エリアの最大幅を調整します。</p></div><select id="settingContentWidth" aria-label="コンテンツ幅"><option value="narrow" '+(p.contentWidth==="narrow"?"selected":"")+'>ゆったり（狭め）</option><option value="standard" '+((p.contentWidth||"standard")==="standard"?"selected":"")+'>標準</option><option value="wide" '+(p.contentWidth==="wide"?"selected":"")+'>広め</option></select></div><div class="appearance-row"><div><b>ダークモード</b><p>画面の配色を暗いテーマに切り替えます。</p></div><button id="settingTheme" class="quiet-action">切り替え</button></div><div class="appearance-row"><div><b>コンパクト表示</b><p>カードや一覧の余白を小さくします。</p></div><button id="settingCompact" class="quiet-action">切り替え</button></div><div class="appearance-row"><div><b>バックアップ</b><p>この端末に保存された対応データをJSON形式で書き出します。</p></div><button id="settingBackup" class="quiet-action">書き出す ↓</button></div><div class="appearance-row"><div><b>バックアップ復元</b><p>NOA（旧forio.teacher）形式のJSONを読み込みます。復元すると対象データが置き換わります。</p></div><button id="settingRestore" class="quiet-action">読み込む ↑</button></div></section><section class="workspace-chime card"><div class="system-section-head"><div><small>CLASSROOM / AUTOMATIC BELL</small><h3>自動チャイム</h3></div><p>時刻・曜日・音量をワークスペースでまとめて設定します。</p></div><div class="workspace-chime-toolbar"><p>授業開始・終了などの合図を登録できます。設定はこの端末に保存されます。</p><button id="workspaceChimeAdd" class="quiet-action" type="button">＋ 時刻を追加</button></div><div id="workspaceChimeRows" class="workspace-chime-rows"></div><div class="workspace-chime-controls"><label class="workspace-chime-toggle"><input id="workspaceChimeEnabled" type="checkbox"> 自動チャイムを有効にする</label><label class="workspace-chime-volume">音量 <input id="workspaceChimeVolume" type="range" min="0" max="100" value="60"><b id="workspaceChimeVolumeLabel">60%</b></label><div class="workspace-chime-actions"><button id="workspaceChimeUnlock" class="quiet-action" type="button">音声を有効化</button><button id="workspaceChimeTest" class="quiet-action" type="button">試聴する</button><span id="workspaceChimeStatus" role="status">最初に音声を有効化してください。</span></div><p class="workspace-chime-note">このワークスペースを開いたままにしてご利用ください。ブラウザの自動再生制限・画面ロック・省電力設定により再生が止まる場合があります。学校の放送設備を制御する機能ではありません。</p></div></section><nav class="system-related" aria-label="関連ページ"><b>関連するページ</b><button data-go="help">ヘルプ・使い方 →</button><button data-go="data">データ整理 →</button><button data-go="network">ネットワーク共有 →</button></nav></div>'}
function helpMarkup(){return '<div class="system-page"><header class="system-page-head"><small>GUIDE / SUPPORT</small><h2>ヘルプ・使い方</h2><p>NOAの基本操作と、プレビュー環境での注意事項をまとめています。</p></header><section class="help-grid"><article><small>01 / DAILY DESK</small><h3>今日の準備デスク</h3><p>タスク、授業メモ、時間割を入力すると、このブラウザ内に自動保存されます。</p><button data-go="home">ホームを開く →</button></article><article><small>02 / LIBRARY</small><h3>マイライブラリ</h3><p>教材・テスト・授業計画・文書の下書きを保存、検索、再編集、複製、印刷できます。</p><button data-go="library">ライブラリを開く →</button></article><article><small>03 / COMMAND</small><h3>コマンドパレット</h3><p>⌘KまたはCtrl+Kで機能検索とクイック操作を開けます。</p><span class="help-shortcut">⌘ K / Ctrl K</span></article><article><small>04 / BACKUP</small><h3>バックアップ</h3><p>上部のダウンロード操作またはデータ整理からJSONを書き出し、別端末で復元できます。</p><button data-go="data">データ整理を開く →</button></article></section><section class="notice privacy-notice"><b>個人情報・機密情報の取り扱い</b><p>これは公開プレビューです。実在する生徒・教職員・学校の個人情報や機密情報を入力しないでください。実運用には学校の承認、認証、権限管理、保存・削除ルールが必要です。</p></section><nav class="system-related" aria-label="関連ページ"><b>関連するページ</b><button data-go="settings">設定・アカウント →</button><button data-go="network">ネットワーク共有 →</button></nav></div>'}
function backupPayload(){const data={};Object.values(KEYS).forEach(k=>{const v=localStorage.getItem(k);if(v!==null)data[k]=safe(v,v)});return {product:"forio.teacher",schema:"forio.teacher.backup.v1",created:new Date().toISOString(),data}}
function backupFile(){return new File([JSON.stringify(backupPayload(),null,2)],"forio-teacher-backup-"+new Date().toISOString().slice(0,10)+".json",{type:"application/json"})}
function downloadJSON(name,obj){const blob=new Blob([JSON.stringify(obj,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1200)}
function backup(){const file=backupFile(),url=URL.createObjectURL(file),a=document.createElement("a");a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1200)}
async function shareBackup(){const file=backupFile();try{if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:"NOA のバックアップ",text:"別の端末へ移すバックアップファイルです。"});return}backup();alert("この端末ではファイル共有に対応していないため、バックアップをダウンロードしました。ファイルアプリの共有から近くの端末へ送れます。")}catch(e){if(e.name!=="AbortError")alert("共有を開始できませんでした。通常のバックアップを書き出してください。")}}
async function restoreFile(file){if(!file)return;if(file.size>3*1024*1024){alert("バックアップは3MB以下にしてください。");return}try{const obj=JSON.parse(await file.text()),allowed=Object.values(KEYS);if(obj.product!=="forio.teacher"||obj.schema!=="forio.teacher.backup.v1"||!obj.data||typeof obj.data!=="object"||Array.isArray(obj.data))throw Error("invalid");const entries=Object.entries(obj.data).filter(([k])=>allowed.includes(k));if(!entries.length)throw Error("empty");if(!confirm("バックアップ日時："+(obj.created||"不明")+"\n\nこの端末のNOAデータをバックアップ内容に置き換えます。先に現在のデータを保存しましたか？"))return;allowed.forEach(k=>localStorage.removeItem(k));entries.forEach(([k,v])=>localStorage.setItem(k,typeof v==="string"?v:JSON.stringify(v)));alert("復元しました。画面を再読み込みします。");location.reload()}catch(e){alert("復元できませんでした。NOA（旧forio.teacher）形式のJSONファイルか確認してください。")}}
function prefs(){return read(KEYS.prefs,{})}
function deviceProfile(){const w=window.innerWidth||document.documentElement.clientWidth;return w<=650?"phone":w<=1050?"tablet":"desktop"}
const stageProfiles={
 general:{label:"すべての学校",title:"今日の仕事を、NOAでひとつずつ。",text:"学校段階を設定すると、よく使う機能とホームの並び順を最適化します。",order:["staffdesk","board","materials","tests","schedule","lessonplan","answers","lessonrun"]},
 elementary:{label:"小学校",title:"子どもの学びと、学級の毎日を支える。",text:"学級運営・日々の授業・教材準備を中心に、使いやすい順番へ整えます。",order:["lessonplan","materials","lessonrun","roster","attendance","staffdesk","board","schedule"]},
 middle:{label:"中学校",title:"教科指導と学年運営を、もっとスムーズに。",text:"授業計画・教材・定期テスト・提出物・採点を中心に整理します。",order:["lessonplan","materials","tests","answers","submissions","grading","board","staffdesk"]},
 high:{label:"高校",title:"教科・講座・評価の仕事を、ひとつの流れに。",text:"授業設計・試験作成・解答・評価・進路関連の業務を意識して配置します。",order:["lessonplan","tests","answers","materials","grading","schedule","board","staffdesk"]}
};
function stageRoleOptions(stage){return stage==="elementary"?[["homeroom","学級担任"],["subject","専科・教科担当"],["grade","学年主任・学年担当"],["admin","管理職・校務分掌"]]:stage==="middle"?[["subject","教科担当"],["homeroom","学級担任"],["grade","学年主任・学年担当"],["admin","管理職・校務分掌"]]:stage==="high"?[["subject","教科担当"],["homeroom","担任"],["grade","学年・教科主任"],["career","進路指導"],["admin","管理職・校務分掌"]]:[["general","一般・未設定"],["homeroom","担任"],["subject","教科担当"],["grade","学年担当"],["admin","管理職・校務分掌"]]}
function applyStageProfile(){
 const p=prefs(),stage=stageProfiles[p.stage]||stageProfiles.general;
 document.body.dataset.stage=p.stage||"general";
 const title=$("#stageBannerTitle"),desc=$("#stageBannerText"),banner=$("#stageBanner");
 if(title)title.textContent=stage.title;
 if(desc)desc.textContent=(p.role?((stageRoleOptions(p.stage||"general").find(x=>x[0]===p.role)||[])[1]+"向け · "):"")+((p.subject||"")?p.subject+"を中心に。 ":"")+stage.text;
 if(banner)banner.dataset.stage=p.stage||"general";
 const cards=$(".cards");
 if(cards){const map=new Map([...cards.querySelectorAll("[data-go]")].map(b=>[b.dataset.go,b]));stage.order.forEach(k=>{if(map.has(k))cards.appendChild(map.get(k))})}
}
function applyPrefs(){const p=prefs(),mode=p.layoutMode||"auto",profile=deviceProfile(),scale=mode==="manual"?(Number(p.scale)||100):profile==="phone"?95:profile==="tablet"?98:100,width=p.contentWidth||"standard";document.body.classList.toggle("dark-mode",p.theme==="dark");applyStageProfile();document.body.classList.toggle("compact-mode",p.compact===true);document.body.dataset.device=profile;document.body.style.setProperty("--user-scale",String(scale/100));document.body.style.setProperty("--workspace-max",width==="narrow"?"1120px":width==="wide"?"1640px":"1440px")}
function updateLayoutPref(key,value){const p=prefs();p[key]=value;write(KEYS.prefs,p);applyPrefs();if($("#title")?.textContent==="設定・アカウント")bindSettings()}
function togglePref(key){const p=prefs();if(key==="theme")p.theme=p.theme==="dark"?"light":"dark";else p.compact=!p.compact;write(KEYS.prefs,p);applyPrefs();if($("#title")?.textContent==="設定・アカウント")bindSettings()}
const CHIME_KEY="forio.teacher.chime.v1",CHIME_PREF_KEY="forio.teacher.chime.prefs.v1";
let workspaceAudio=null,workspaceLastChime="";
function workspaceChimeRead(){return read(CHIME_KEY,[]).filter(x=>x&&typeof x.time==="string"&&Array.isArray(x.days))}
function workspaceChimePrefs(){const p=read(CHIME_PREF_KEY,{enabled:false,volume:60});return {enabled:!!p.enabled,volume:Math.max(0,Math.min(100,Number(p.volume??60)))}}
function workspaceChimeSave(rows,p){const a=write(CHIME_KEY,rows),b=write(CHIME_PREF_KEY,p);const status=$("#workspaceChimeStatus");if(status)status.textContent=a&&b?"保存しました。":"保存できません。ブラウザの保存領域を確認してください。"}
function workspaceChimeRender(){const host=$("#workspaceChimeRows");if(!host)return;const rows=workspaceChimeRead();if(!rows.length){host.innerHTML='<div class="workspace-chime-empty">チャイム時刻は未登録です。「＋ 時刻を追加」から設定してください。</div>';return}const days=["月","火","水","木","金","土","日"];host.innerHTML=rows.slice().sort((a,b)=>a.time.localeCompare(b.time)).map(r=>'<article class="workspace-chime-row" data-chime-id="'+esc(r.id)+'"><div class="workspace-chime-row-main"><label>時刻<input type="time" data-chime-field="time" value="'+esc(r.time)+'"></label><label>チャイム名<input type="text" maxlength="30" data-chime-field="label" value="'+esc(r.label||"")+'" placeholder="例：1時間目開始"></label><label class="workspace-chime-row-enabled"><input type="checkbox" data-chime-field="enabled" '+(r.enabled?'checked':'')+'> 有効</label><button type="button" class="quiet-action" data-chime-remove="'+esc(r.id)+'">削除</button></div><div class="workspace-chime-days">'+days.map((d,i)=>'<label><input type="checkbox" data-chime-day="'+i+'" '+(r.days.includes(i)?'checked':'')+'> '+d+'</label>').join("")+'</div></article>').join("")}
function workspaceChimeAudioReady(){const C=window.AudioContext||window.webkitAudioContext,status=$("#workspaceChimeStatus");if(!C){if(status)status.textContent="このブラウザは音声再生に対応していません。";return false}if(!workspaceAudio)workspaceAudio=new C();if(workspaceAudio.state==="suspended")workspaceAudio.resume();if(status)status.textContent="音声を有効化しました。ワークスペースを開いたままご利用ください。";return true}
function workspaceChimePlay(){if(!workspaceAudio||workspaceAudio.state!=="running")return;const now=workspaceAudio.currentTime,vol=workspaceChimePrefs().volume/100;[880,1174.66,880].forEach((hz,i)=>{const osc=workspaceAudio.createOscillator(),gain=workspaceAudio.createGain(),start=now+i*.24;osc.type="sine";osc.frequency.value=hz;gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.22*vol,start+.025);gain.gain.exponentialRampToValueAtTime(.001,start+.19);osc.connect(gain);gain.connect(workspaceAudio.destination);osc.start(start);osc.stop(start+.21)})}
function workspaceChimeTick(){const p=workspaceChimePrefs();if(!p.enabled||document.visibilityState!=="visible")return;const now=new Date(),time=now.toTimeString().slice(0,5),day=(now.getDay()+6)%7,key=now.toISOString().slice(0,10)+"-"+time;if(key===workspaceLastChime)return;const due=workspaceChimeRead().filter(r=>r.enabled&&r.time===time&&r.days.includes(day));if(due.length){workspaceLastChime=key;workspaceChimePlay();const status=$("#workspaceChimeStatus");if(status)status.textContent=due.map(r=>r.label||"チャイム").join(" / ")+" の時刻です。"}}
function bindWorkspaceChime(){const host=$("#workspaceChimeRows");if(!host)return;const rows=workspaceChimeRead(),p=workspaceChimePrefs();$("#workspaceChimeEnabled").checked=p.enabled;$("#workspaceChimeVolume").value=p.volume;$("#workspaceChimeVolumeLabel").textContent=p.volume+"%";workspaceChimeRender();$("#workspaceChimeAdd").onclick=()=>{const next=workspaceChimeRead();next.push({id:Math.random().toString(36).slice(2,10),time:"08:50",label:"チャイム",days:[0,1,2,3,4],enabled:true});workspaceChimeSave(next,workspaceChimePrefs());workspaceChimeRender()};host.addEventListener("change",e=>{const item=e.target.closest("[data-chime-id]");if(!item)return;const next=workspaceChimeRead(),r=next.find(x=>x.id===item.dataset.chimeId);if(!r)return;if(e.target.dataset.chimeField==="time"||e.target.dataset.chimeField==="label")r[e.target.dataset.chimeField]=e.target.value;if(e.target.dataset.chimeField==="enabled")r.enabled=e.target.checked;if(e.target.dataset.chimeDay!==undefined){const d=Number(e.target.dataset.chimeDay);r.days=e.target.checked?[...new Set([...r.days,d])]:r.days.filter(x=>x!==d)}workspaceChimeSave(next,workspaceChimePrefs())});host.addEventListener("click",e=>{const id=e.target.dataset.chimeRemove;if(!id)return;workspaceChimeSave(workspaceChimeRead().filter(x=>x.id!==id),workspaceChimePrefs());workspaceChimeRender()});$("#workspaceChimeEnabled").onchange=e=>{const p=workspaceChimePrefs();p.enabled=e.target.checked;workspaceChimeSave(workspaceChimeRead(),p);if(p.enabled)workspaceChimeAudioReady()};$("#workspaceChimeVolume").oninput=e=>{const p=workspaceChimePrefs();p.volume=Number(e.target.value);$("#workspaceChimeVolumeLabel").textContent=p.volume+"%";workspaceChimeSave(workspaceChimeRead(),p)};$("#workspaceChimeUnlock").onclick=workspaceChimeAudioReady;$("#workspaceChimeTest").onclick=()=>{if(workspaceChimeAudioReady())workspaceChimePlay()}}

function bindStageSettings(){
 const stage=$("#settingStage"),role=$("#settingRole"),subject=$("#settingSubject");if(!stage||!role||!subject)return;
 const p=prefs();stage.value=p.stage||"general";
 const fillRoles=()=>{const opts=stageRoleOptions(stage.value);role.innerHTML=opts.map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join("");const preferred=p.role||"general";role.value=opts.some(x=>x[0]===preferred)?preferred:opts[0][0]};
 fillRoles();subject.value=p.subject||"";
 const save=()=>{const next=prefs();next.stage=stage.value;next.role=role.value;next.subject=subject.value.trim();write(KEYS.prefs,next);applyPrefs()};
 stage.onchange=()=>{p.stage=stage.value;fillRoles();save()};
 role.onchange=save;subject.onchange=save;subject.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();subject.blur()}});
}
function bindSettings(){bindStageSettings();const p=prefs(),mode=$("#settingLayoutMode"),scale=$("#settingScale"),width=$("#settingContentWidth");$("#settingTheme").textContent=p.theme==="dark"?"オン":"オフ";$("#settingCompact").textContent=p.compact?"オン":"オフ";$("#settingTheme").onclick=()=>togglePref("theme");$("#settingCompact").onclick=()=>togglePref("compact");$("#settingBackup").onclick=backup;$("#settingRestore").onclick=()=>$("#backupImportFile").click();mode.value=p.layoutMode||"auto";scale.value=p.scale||100;width.value=p.contentWidth||"standard";scale.disabled=mode.value!=="manual";$("#settingScaleValue").textContent=(scale.value==="100"?"標準":scale.value+"%")+" · "+scale.value+"%";mode.onchange=()=>{updateLayoutPref("layoutMode",mode.value);scale.disabled=mode.value!=="manual"};scale.oninput=()=>{$("#settingScaleValue").textContent=scale.value+"%";const next=prefs();next.scale=Number(scale.value);write(KEYS.prefs,next);applyPrefs()};

width.onchange=()=>updateLayoutPref("contentWidth",width.value);bindWorkspaceChime()}
function createFor(type){show("library");setTimeout(()=>{$("#draftType").value=type;$("#draftTitle").focus()},0)}
function openCommand(){const o=$("#commandPalette");o.hidden=false;$("#commandInput").value="";drawCommands();$("#commandInput").focus()}
function closeCommand(){$("#commandPalette").hidden=true}
const actions=[["新しい教材・資料を作る","マイライブラリで作成",()=>createFor("worksheet")],["新しいテストを作る","マイライブラリで作成",()=>createFor("test")],["新しい授業計画を作る","マイライブラリで作成",()=>createFor("lesson")],["バックアップを書き出す","ローカルデータをJSON保存",backup],["バックアップを復元する","JSONファイルを読み込む",()=>$("#backupImportFile").click()],["BOARD STUDIOを開く","板書・資料を編集",()=>location.href="studio.html"],["テーマを切り替える","ライト / ダーク",()=>togglePref("theme")]];
let commandItems=[],commandActive=0;
function drawCommands(){const q=$("#commandInput").value.trim().toLowerCase();commandItems=[...actions.map(x=>({label:x[0],sub:x[1],run:x[2]})),...Object.entries(modules).map(([k,v])=>({label:v[1],sub:"機能を開く",run:()=>show(k)}))].filter(x=>(x.label+" "+x.sub).toLowerCase().includes(q)).slice(0,14);commandActive=0;$("#commandResults").innerHTML=commandItems.length?commandItems.map((x,i)=>'<button class="command-result '+(i===0?"selected":"")+'" data-command-index="'+i+'"><span class="command-result-icon">'+(i<actions.length?"✦":"↗")+'</span><span><b>'+esc(x.label)+'</b><small>'+esc(x.sub)+'</small></span><kbd>'+((i+1)%10)+'</kbd></button>').join(""):'<div class="command-empty">一致する機能がありません</div>'}
function runCommand(){if(commandItems[commandActive]){commandItems[commandActive].run();closeCommand()}}
function init(){
 $("#date").textContent=new Intl.DateTimeFormat("ja-JP",{year:"numeric",month:"long",day:"numeric",weekday:"short"}).format(new Date());
 $("#prepDate").textContent=new Intl.DateTimeFormat("ja-JP",{month:"long",day:"numeric",weekday:"short"}).format(new Date());
 const tasks=list(KEYS.tasks),taskList=$("#taskList"),taskInput=$("#taskInput");
 function renderTasks(){taskList.innerHTML=tasks.map((t,i)=>'<li><label><input type="checkbox" data-task="'+i+'" '+(t.done?"checked":"")+'><span>'+esc(t.text)+'</span></label><button class="task-remove" data-remove-task="'+i+'">削除</button></li>').join("");$("#taskProgress").textContent=tasks.filter(t=>t.done).length+" / "+tasks.length+" 完了";$("#taskEmpty").hidden=tasks.length>0}
 function saveTasks(){write(KEYS.tasks,tasks);renderTasks();renderDeskOverview()}
 $("#addTask").onclick=()=>{const v=taskInput.value.trim();if(!v)return;tasks.push({text:v,done:false});taskInput.value="";saveTasks()};
 taskInput.onkeydown=e=>{if(e.key==="Enter")$("#addTask").click()};
 taskList.addEventListener("change",e=>{const i=Number(e.target.dataset.task);if(e.target.matches("[data-task]")&&tasks[i]){tasks[i].done=e.target.checked;saveTasks()}});
 taskList.addEventListener("click",e=>{const b=e.target.closest("[data-remove-task]");if(b){tasks.splice(Number(b.dataset.removeTask),1);saveTasks()}});
 renderTasks();renderDeskOverview();renderDailyAgenda();
 const memo=$("#lessonMemo");try{memo.value=localStorage.getItem(KEYS.memo)||""}catch(e){memo.value=""}
 const countMemo=()=>$("#memoCount").textContent=memo.value.length+" / 1800";countMemo();
 let memoDelay;memo.addEventListener("input",()=>{countMemo();$("#memoState").textContent="保存中…";clearTimeout(memoDelay);memoDelay=setTimeout(()=>{try{localStorage.setItem(KEYS.memo,memo.value);$("#memoState").textContent="保存済み"}catch(e){$("#memoState").textContent="保存できません"}},300)});
 const slots=[...document.querySelectorAll("#scheduleList input")],stored=list(KEYS.periods);slots.forEach((x,i)=>x.value=stored[i]||"");
 let slotDelay;slots.forEach(x=>x.addEventListener("input",()=>{clearTimeout(slotDelay);$("#scheduleState").textContent="保存中…";slotDelay=setTimeout(()=>{$("#scheduleState").textContent=write(KEYS.periods,slots.map(y=>y.value))?"保存済み":"保存できません"},250)}));
 $("#version").textContent="v0.47.0";
}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-view]");if(nav){show(nav.dataset.view);return}
 const go=e.target.closest("[data-go]");if(go){show(go.dataset.go);return}
 const open=e.target.closest("[data-open-module]");if(open){show(open.dataset.openModule);return}
 const create=e.target.closest("[data-create-type]");if(create){createFor(create.dataset.createType);return}
 const openItem=e.target.closest("[data-open-item]");if(openItem){show("library");setTimeout(()=>editItem(openItem.dataset.openItem),0);return}
 if(e.target.id==="newLibraryItem"||e.target.id==="emptyCreate"){clearEditor();$("#draftTitle").focus();return}
 if(e.target.id==="resetDraft"){clearEditor();return}
 if(e.target.id==="saveDraft"){const title=$("#draftTitle").value.trim();if(!title){$("#draftTitle").focus();return}const a=list(KEYS.library),now=Date.now(),idx=a.findIndex(x=>x.id===editingId),obj={id:editingId||("file-"+now+"-"+Math.random().toString(36).slice(2,8)),title,type:$("#draftType").value,subject:$("#draftSubject").value.trim(),body:$("#draftBody").value,created:idx>=0?a[idx].created:now,updated:now};if(idx>=0)a[idx]=obj;else a.unshift(obj);if(!write(KEYS.library,a)){alert("保存できません。端末の空き容量を確認してください。");return}clearEditor();renderLibrary();renderSummary();return}
 const edit=e.target.closest("[data-edit]");if(edit){editItem(edit.dataset.edit);return}
 const duplicate=e.target.closest("[data-duplicate]");if(duplicate){const a=list(KEYS.library),x=a.find(y=>y.id===duplicate.dataset.duplicate);if(x){a.unshift({...x,id:"file-"+Date.now(),title:x.title+"（コピー）",created:Date.now(),updated:Date.now()});write(KEYS.library,a);renderLibrary();renderSummary()}return}
 const del=e.target.closest("[data-delete]");if(del){if(confirm("この資料を削除しますか？")){write(KEYS.library,list(KEYS.library).filter(x=>x.id!==del.dataset.delete));renderLibrary();renderSummary()}return}
 const print=e.target.closest("[data-print]");if(print){printItem(print.dataset.print);return}
 if(e.target.id==="exportLibrary")downloadJSON("forio-teacher-library.json",{schema:"forio.teacher.library.v1",items:list(KEYS.library)});
 if(e.target.id==="addEvent"){const title=$("#eventTitle").value.trim(),date=$("#eventDate").value;if(!title||!date){alert("タイトルと日付を入力してください。");return}const a=list(KEYS.events);a.push({id:"event-"+Date.now(),title,date,time:$("#eventTime").value,type:$("#eventType").value});write(KEYS.events,a);$("#eventTitle").value="";renderEvents();renderDeskOverview();renderDailyAgenda();return}
 const remEvent=e.target.closest("[data-remove-event]");if(remEvent){write(KEYS.events,list(KEYS.events).filter(x=>x.id!==remEvent.dataset.removeEvent));renderEvents();renderDeskOverview();renderDailyAgenda();return}
 if(e.target.id==="addNotice"){const title=$("#noticeTitle").value.trim(),body=$("#noticeBody").value.trim();if(!title||!body){alert("タイトルと本文を入力してください。");return}const a=list(KEYS.notices);a.unshift({id:"notice-"+Date.now(),title,body,pinned:$("#noticePinned").checked,created:Date.now()});write(KEYS.notices,a);$("#noticeTitle").value="";$("#noticeBody").value="";$("#noticePinned").checked=false;renderNotices();return}
 const remNotice=e.target.closest("[data-remove-notice]");if(remNotice){write(KEYS.notices,list(KEYS.notices).filter(x=>x.id!==remNotice.dataset.removeNotice));renderNotices();return}
 if(e.target.dataset.minutes){timerRemaining=Number(e.target.dataset.minutes)*60;timerConfigured=true;timerRunning=false;if(timerHandle)clearInterval(timerHandle);timerHandle=null;$("#timerMinutes").value=e.target.dataset.minutes;updateTimer();return}
 if(e.target.id==="timerStart"){startTimer();return}
 if(e.target.id==="timerPause"){timerRunning=false;if(timerHandle)clearInterval(timerHandle);timerHandle=null;updateTimer();return}
 if(e.target.id==="timerReset"){timerRunning=false;if(timerHandle)clearInterval(timerHandle);timerHandle=null;timerRemaining=Math.max(1,Math.min(180,Number($("#timerMinutes").value)||10))*60;timerConfigured=true;updateTimer();return}
 if(e.target.id==="dataShare"){shareBackup();return}
 if(e.target.id==="dataExport"||e.target.id==="backupExport"||e.target.id==="settingBackup"){backup();return}
 if(e.target.id==="dataImport"||e.target.id==="settingRestore"){$("#backupImportFile").click();return}
 if(e.target.id==="commandOpen"){openCommand();return}
 if(e.target.id==="themeToggle"){togglePref("theme");return}
});
document.addEventListener("input",e=>{if(e.target.id==="librarySearch")renderLibrary();if(e.target.id==="draftBody")$("#draftCount").textContent=e.target.value.length+" / 12000"});
document.addEventListener("change",e=>{if(e.target.id==="libraryFilter")renderLibrary();});
$("#moduleSearch").addEventListener("input",()=>{const q=$("#moduleSearch").value.trim().toLowerCase();document.querySelectorAll("#nav [data-view]").forEach(b=>b.hidden=!!q&&!b.textContent.toLowerCase().includes(q));document.querySelectorAll("#nav small").forEach(s=>{let n=s.nextElementSibling,visible=false;while(n&&n.matches("button")){visible=visible||!n.hidden;n=n.nextElementSibling}s.hidden=!!q&&!visible})});
$("#moduleSearch").addEventListener("keydown",e=>{if(e.key==="Escape"){e.target.value="";e.target.dispatchEvent(new Event("input"));e.target.blur()}});
function syncSidebarButton(){const mobile=matchMedia("(max-width:760px)").matches,collapsed=document.body.classList.contains("sidebar-collapsed"),open=$("#sidebar").classList.contains("open"),label=mobile?(open?"サイドバーを閉じる":"サイドバーを開く"):(collapsed?"サイドバーを展開":"サイドバーを折りたたむ");$("#menu").setAttribute("aria-expanded",String(mobile?open:!collapsed));$("#menu").setAttribute("aria-label",label);$("#menu").title=label;$("#menu").textContent=mobile?"☰":(collapsed?"›":"‹")}
function setSidebarMode(){const mobile=matchMedia("(max-width:760px)").matches;if(mobile){document.body.classList.remove("sidebar-collapsed");$("#sidebar").classList.remove("open")}else{$("#sidebar").classList.remove("open");try{document.body.classList.toggle("sidebar-collapsed",localStorage.getItem("forio.teacher.sidebarCollapsed")==="1")}catch(e){}}syncSidebarButton()}
$("#menu").onclick=()=>{if(matchMedia("(max-width:760px)").matches){const open=$("#sidebar").classList.toggle("open");$("#menu").setAttribute("aria-expanded",String(open))}else{const collapsed=document.body.classList.toggle("sidebar-collapsed");try{localStorage.setItem("forio.teacher.sidebarCollapsed",collapsed?"1":"0")}catch(e){}}syncSidebarButton()};
window.addEventListener("resize",()=>{setSidebarMode();applyPrefs()});
document.querySelectorAll("#nav .nav-link").forEach(b=>{b.title=b.textContent.trim();b.setAttribute("aria-label",b.textContent.trim())});
setSidebarMode();
document.addEventListener("pointerdown",e=>{if($("#sidebar").classList.contains("open")&&!e.target.closest("#sidebar")&&!e.target.closest("#menu")){$("#sidebar").classList.remove("open");$("#menu").setAttribute("aria-expanded","false")}});
$(".brand").addEventListener("click",e=>{e.preventDefault();show("home")});
$("#back").onclick=()=>show("home");
$("#commandOpen").onclick=openCommand;
$("#commandPalette").addEventListener("click",e=>{if(e.target.id==="commandPalette")closeCommand()});
$("#commandInput").addEventListener("input",drawCommands);
$("#commandInput").addEventListener("keydown",e=>{if((e.key==="ArrowDown"||e.key==="ArrowUp")&&commandItems.length){e.preventDefault();commandActive=(commandActive+(e.key==="ArrowDown"?1:-1)+commandItems.length)%commandItems.length;document.querySelectorAll(".command-result").forEach((b,i)=>b.classList.toggle("selected",i===commandActive))}if(e.key==="Enter")runCommand();if(e.key==="Escape")closeCommand()});
$("#commandResults").addEventListener("click",e=>{const b=e.target.closest("[data-command-index]");if(b){commandActive=Number(b.dataset.commandIndex);runCommand()}});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openCommand()}if(e.key==="Escape"&&!$("#commandPalette").hidden)closeCommand();if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();$("#moduleSearch").focus()}});
$("#backupImportFile").addEventListener("change",e=>{if(e.target.files?.[0])restoreFile(e.target.files[0]).finally(()=>e.target.value="")});
$("#themeToggle").onclick=()=>togglePref("theme");
let installPrompt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installApp").hidden=false});
$("#installApp").onclick=async()=>{if(!installPrompt){alert("iPhone・iPadではSafariの共有メニューから「ホーム画面に追加」を選択してください。");return}installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#installApp").hidden=true};
applyPrefs();applyInterfaceIcons();init();renderRecent();renderSummary();
setInterval(workspaceChimeTick,1000);
window.addEventListener("popstate",e=>show(e.state?.forioView||"home",{history:false}));
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js?v=0.45.0").then(reg=>reg.update()).catch(()=>{}));
})();