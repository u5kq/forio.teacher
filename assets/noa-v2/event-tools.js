(()=>{"use strict";
const $=s=>document.querySelector(s),KEY="noa.event.tools.v1",ROSTER="noa.roster.students.v1";
let state={type:"choir",eventName:"",names:[],assignments:{},groupSize:5,seatCount:4};
try{state={...state,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{}
const types={choir:"合唱祭・合唱コンクール",trip:"修学旅行・校外学習"};
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
function roster(){try{return JSON.parse(localStorage.getItem(ROSTER)||"[]")}catch{return[]}}
function esc(s){return String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function setNames(){state.names=$("#names").value.split(/[\n,、]/).map(x=>x.trim()).filter(Boolean).slice(0,200);save();render()}
function render(){
$("#eventName").value=state.eventName||"";$("#eventType").value=state.type;$("#names").value=(state.names||[]).join("\n");
$("#choirPanel").hidden=state.type!=="choir";$("#tripPanel").hidden=state.type!=="trip";
const host=$(state.type==="choir"?"#choirAssignmentList":"#tripAssignmentList");host.replaceChildren();
if(state.type==="choir"){const parts=["ソプラノ","アルト","テノール","バス","伴奏・指揮","未設定"];(state.names||[]).forEach((n,i)=>{const row=document.createElement("label");row.className="et-person";const name=document.createElement("strong");name.textContent=n;const sel=document.createElement("select");sel.setAttribute("aria-label",n+"のパート");sel.innerHTML=parts.map(p=>'<option value="'+p+'">'+p+"</option>").join("");sel.value=state.assignments[i]||"未設定";sel.addEventListener("change",()=>{state.assignments[i]=sel.value;save();renderSummary()});row.append(name,sel);host.append(row)})}
else{const size=Math.max(2,Math.min(10,Number($("#groupSize").value)||5));state.groupSize=size;(state.names||[]).forEach((n,i)=>{const row=document.createElement("div");row.className="et-person";const group=Math.floor(i/size)+1;const seat=(i%size)+1;row.innerHTML='<strong>'+esc(n)+'</strong><span>班 '+group+' · 座席 '+seat+'</span>';host.append(row)})}
renderSummary();$("#participantCount").textContent=(state.names||[]).length+"名";
}
function renderSummary(){const box=$(state.type==="choir"?"#choirSummary":"#tripSummary");if(state.type==="choir"){const counts={};(state.names||[]).forEach((n,i)=>{let p=state.assignments[i]||"未設定";counts[p]=(counts[p]||0)+1});box.innerHTML=Object.entries(counts).map(([k,v])=>'<span class="et-chip">'+esc(k)+' '+v+'名</span>').join("")||"名簿を入力してください。"}else{const size=Math.max(2,Math.min(10,Number($("#groupSize").value)||5)),count=Math.ceil((state.names||[]).length/size);box.innerHTML='<span class="et-chip">班数 '+count+'班</span><span class="et-chip">1班 '+size+'名以内</span><span class="et-chip">乗り物座席は班番号・座席番号で仮配置</span>'}}
$("#eventType").addEventListener("change",e=>{state.type=e.target.value;save();render()});
$("#eventName").addEventListener("input",e=>{state.eventName=e.target.value;save()});
$("#names").addEventListener("change",setNames);
$("#groupSize").addEventListener("change",()=>{state.groupSize=Number($("#groupSize").value)||5;save();render()});
$("#saveNames").addEventListener("click",()=>{setNames();localStorage.setItem(ROSTER,JSON.stringify(state.names));alert("この端末の名簿データに保存しました。")});
$("#loadNames").addEventListener("click",()=>{state.names=roster();$("#names").value=state.names.join("\n");save();render()});
$("#print").addEventListener("click",()=>window.print());
$("#download").addEventListener("click",()=>{const rows=[["氏名",state.type==="choir"?"パート":"班","座席"]];(state.names||[]).forEach((n,i)=>rows.push([n,state.type==="choir"?(state.assignments[i]||"未設定"):"班 "+(Math.floor(i/(state.groupSize||5))+1),"座席 "+(i%(state.groupSize||5)+1)]));const csv="\uFEFF"+rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\r\n");const a=document.createElement("a"),u=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));a.href=u;a.download=(state.eventName||types[state.type])+"-配席表.csv";a.click();URL.revokeObjectURL(u)});
$("#clear").addEventListener("click",()=>{if(confirm("入力した名簿と割り当てを消去しますか？")){state.names=[];state.assignments={};save();render()}});
$("#eventType").value=state.type;render();
})();