(()=>{"use strict";
const path=location.pathname.split("/").pop()||"index.html";
const groups=[
 {label:"基本メニュー",items:[["home","⌂","ホーム","index.html","G H"],["schedule","▦","スケジュール","schedule.html","G S"],["timetable","▤","時間割エディター","timetable.html","G E"]]},
 {label:"授業ツール",items:[["board","▣","デジタル黒板","board.html"],["control","⌘","黒板コントロール","control.html"],["studio","✧","黒板スタジオ","studio.html"],["chime","◷","自動チャイム","chime.html"]]},
 {label:"学校運営",items:[["school-center","▦","学校運営センター","school-center.html"],["annual","▦","年間指導計画","annual-plan.html"],["weekly","▤","週案・指導計画","weekly-plan.html"],["events","✦","行事運営","events.html"],["event-tools","▦","名簿・行事配席","event-tools.html"],["master","▣","学校・クラス管理","master-data.html"]]},
 {label:"個人設定",items:[["settings","⚙","個人設定","my-settings.html","Alt ⇧ 6"]]}
];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sidebar=document.querySelector(".sidebar");
if(sidebar){sidebar.innerHTML='<a class="brand" href="./index.html" aria-label="NOA ホーム"><span class="brand-mark">N</span><span class="brand-lockup"><span class="brand-name">NOA</span><span class="brand-caption">TEACHER WORKSPACE</span></span></a>'+groups.map(g=>'<div class="workspace-label">'+g.label+'</div><nav class="primary-nav" aria-label="'+g.label+'">'+g.items.map(([id,icon,label,url,shortcut])=>'<a class="nav-link" href="./'+url+'" '+(shortcut?'data-shortcut="'+shortcut+'"':'')+'><span class="nav-icon">'+icon+'</span><span>'+label+'</span>'+(shortcut?'<kbd class="nav-key">'+shortcut+'</kbd>':'')+'</a>').join("")+'</nav>').join("")+'<div class="sidebar-note"><span class="sidebar-note-icon">✦</span><div><strong>先生の作業スペース</strong><p>必要な機能を、ここに集約。</p></div></div><div class="sidebar-bottom"><span class="status-dot"></span><span>NOA v2 · TEACHER WORKSPACE</span></div>';}
const mobile=document.querySelector(".mobile-nav");
if(mobile){mobile.innerHTML=[["index.html","⌂","ホーム"],["schedule.html","▦","予定"],["timetable.html","▤","時間割"],["weekly-plan.html","▤","週案"],["school-center.html","▣","学校運営"]].map(([url,icon,label])=>'<a class="mobile-nav-link" href="./'+url+'"><span>'+icon+'</span>'+label+'</a>').join("");}
const active=path;
document.querySelectorAll(".sidebar a[href],.mobile-nav a[href]").forEach(a=>{const target=a.getAttribute("href").split("/").pop().split("#")[0];if(target===active){a.classList.add("is-active");a.setAttribute("aria-current","page")}else{a.classList.remove("is-active");a.removeAttribute("aria-current")}});
let prefs={};try{prefs=JSON.parse(localStorage.getItem("noa.personal.settings.v1")||"{}")}catch{}
const colors={lavender:"#c8b9e7",mint:"#a9d5c2",peach:"#edc2ad",blue:"#afc4e8",gray:"#bdbdbd"};
document.documentElement.style.setProperty("--noa-user-accent",colors[prefs.accent]||colors.lavender);
document.body.classList.toggle("noa-user-compact",!!prefs.compact);document.body.classList.toggle("noa-user-reduced-motion",!!prefs.motion);
const routes={home:"./index.html",schedule:"./schedule.html",timetable:"./timetable.html",weekly:"./weekly-plan.html",events:"./events.html",settings:"./my-settings.html",schoolCenter:"./school-center.html"};
if(prefs.displayName){const bar=document.querySelector(".topbar-right,.head-actions");if(bar&&!bar.querySelector(".noa-personal-chip")){const chip=document.createElement("span");chip.className="noa-personal-chip";chip.textContent=prefs.displayName+(prefs.role?" · "+prefs.role:"")+(prefs.schoolName?" · "+prefs.schoolName:"");bar.prepend(chip)}}
document.addEventListener("keydown",e=>{const t=e.target,typing=t instanceof HTMLElement&&(t.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(t.tagName));if(typing||!(e.altKey&&e.shiftKey)||e.ctrlKey||e.metaKey)return;const digit=e.code.startsWith("Digit")?e.code.slice(5):e.key;const entry=Object.entries(prefs.shortcuts||{home:"1",schedule:"2",timetable:"3",weekly:"4",events:"5",settings:"6",schoolCenter:"7"}).find(([k,v])=>v===digit);if(entry&&routes[entry[0]]){e.preventDefault();location.href=routes[entry[0]]}});
})();