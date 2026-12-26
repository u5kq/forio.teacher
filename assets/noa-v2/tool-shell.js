(()=>{"use strict";
const path=location.pathname.split("/").pop();
const active=path==="control.html"?"control":path==="studio.html"?"studio":path==="my-settings.html"?"settings":"chime";
const groups=[
 {label:"WORKSPACE",items:[["home","⌂","ホーム","./index.html"],["schedule","▦","スケジュール","./schedule.html"],["timetable","▤","時間割エディター","./timetable.html"]]},
 {label:"SCHOOL PLANNING",items:[["annual","▦","年間指導計画","./annual-plan.html"],["weekly","▤","週案・指導計画","./weekly-plan.html"],["events","✦","行事運営","./events.html"],["master","▣","学校・クラス管理","./master-data.html"]]},
 {label:"CLASSROOM TOOLS",items:[["board","▣","デジタル黒板","./board.html"],["control","⌘","黒板コントロール","./control.html"],["studio","✧","黒板スタジオ","./studio.html"],["chime","◷","自動チャイム","./chime.html"]]},\n {label:"MY WORKSPACE",items:[["settings","⚙","個人設定","./my-settings.html"]]}
];
const aside=document.createElement("aside");aside.className="sidebar noa-tool-sidebar";aside.setAttribute("aria-label","NOA メインメニュー");
aside.innerHTML='<a class="brand" href="./index.html"><span class="brand-mark">N</span><span class="brand-lockup"><span class="brand-name">NOA</span><span class="brand-caption">TEACHER WORKSPACE</span></span></a>'+groups.map(g=>'<div class="workspace-label">'+g.label+'</div><nav class="primary-nav" aria-label="'+g.label+'">'+g.items.map(([id,icon,label,url])=>'<a class="nav-link '+(active===id?'is-active':'')+'" href="'+url+'" '+(active===id?'aria-current="page"':'')+'><span class="nav-icon">'+icon+'</span><span>'+label+'</span></a>').join("")+'</nav>').join("")+'<div class="sidebar-note"><span class="sidebar-note-icon">✦</span><div><strong>先生の作業スペース</strong><p>必要な機能を、ここに集約。</p></div></div><div class="sidebar-bottom"><span class="status-dot"></span><span>NOA · TEACHER WORKSPACE</span></div>';
document.body.classList.add("noa-tool-page","noa-tool-"+active);document.body.prepend(aside);
const nav=document.createElement("nav");nav.className="mobile-nav noa-tool-mobile-nav";nav.setAttribute("aria-label","モバイルメニュー");
nav.innerHTML=[["home","⌂","ホーム","./index.html"],["schedule","▦","予定","./schedule.html"],["timetable","▤","時間割","./timetable.html"],["weekly","▤","週案","./weekly-plan.html"]].map(([id,icon,label,url])=>'<a class="mobile-nav-link" href="'+url+'"><span>'+icon+'</span>'+label+'</a>').join("");
document.body.append(nav);
})();