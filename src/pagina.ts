export const PAGE = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 2033 — Energy Home Autopilot Lab</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,Segoe UI,Roboto,sans-serif;background:radial-gradient(900px 500px at 85% -10%,#f472b633,transparent),#070b14;color:#eef2ff}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
h1{font-size:clamp(26px,4vw,44px);margin:4px 0}.pill{display:inline-block;padding:6px 12px;border:1px solid #f472b6;border-radius:999px;color:#f472b6}
.langs button,button.act{background:#ffffff14;color:#fff;border:1px solid #ffffff33;border-radius:999px;padding:9px 16px;cursor:pointer;flex-wrap:wrap}
.langs button.on{background:#f472b6;color:#0b0f1a;font-weight:700}button.act{background:#f472b6;color:#0b0f1a;font-weight:700;border:0}
.grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:18px;margin-top:18px}@media(max-width:820px){.grid{grid-template-columns:1fr}}
.card{background:linear-gradient(160deg,#ffffff17,#ffffff08);border:1px solid #ffffff24;border-radius:24px;padding:20px;backdrop-filter:blur(10px);min-width:0}
.hero svg{width:100%;height:auto}.big{font-size:clamp(30px,5vw,54px);font-weight:800;color:#f472b6}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:18px}
textarea{width:100%;min-height:170px;background:#05080f;color:#dbeafe;border:1px solid #ffffff2e;border-radius:16px;padding:12px}
table{width:100%;border-collapse:collapse;overflow-wrap:anywhere}td,th{padding:9px;border-bottom:1px solid #ffffff1c;text-align:left}
.bar{height:10px;background:#ffffff1c;border-radius:99px;overflow:hidden;min-width:70px}.bar i{display:block;height:100%;background:linear-gradient(90deg,#f472b6,#fff)}
.muted{color:#aab4cc}.row{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}
</style></head><body><div class="wrap">
<header><div><span class="pill">ARA 2033 · 127.0.0.1:20330</span><h1>Energy Home Autopilot Lab</h1><div class="muted" data-i="subtitle"></div></div>
<div><div class="muted" data-i="lang"></div><div class="langs row"><button data-l="en">EN</button><button data-l="pt">PT</button><button data-l="es">ES</button></div></div></header>
<section class="grid"><div class="card hero"><svg viewBox="0 0 400 320" role="img" aria-label="battery flow house"><path d="M60 150 L200 60 L340 150" fill="none" stroke="#f472b6" stroke-width="10"/><rect x="95" y="150" width="210" height="110" rx="14" fill="#ffffff14" stroke="#f472b6"/><rect x="165" y="185" width="70" height="45" rx="8" fill="#f472b6"/><path d="M200 230 v30 M120 275 h160" stroke="#f472b6" stroke-width="6"/></svg><div class="muted">battery flow house · kW</div></div>
<div class="card"><h2 data-i="title"></h2><div class="row"><button class="act" id="demo" data-i="demo"></button><span class="muted" id="health"></span></div>
<label data-i="input"></label><textarea id="inp">{
 "items": [
  {
   "name": "Solar roof",
   "demand": 3.2,
   "capacity": 5.0,
   "urgency": 3
  },
  {
   "name": "Battery bank",
   "demand": 7.4,
   "capacity": 10.0,
   "urgency": 4
  },
  {
   "name": "Heat pump",
   "demand": 2.7,
   "capacity": 3.0,
   "urgency": 5
  },
  {
   "name": "EV charger",
   "demand": 6.8,
   "capacity": 7.4,
   "urgency": 4
  },
  {
   "name": "Washer + dryer",
   "demand": 1.9,
   "capacity": 3.5,
   "urgency": 2
  },
  {
   "name": "Kitchen circuit",
   "demand": 2.4,
   "capacity": 4.0,
   "urgency": 3
  }
 ]
}</textarea>
<div class="row"><button class="act" id="plan" data-i="plan"></button><span class="muted" data-i="unit_note"></span></div><div id="err"></div></div></section>
<section class="stats" id="stats"></section>
<section class="card" style="margin-top:18px"><h2 data-i="results"></h2><div id="out"></div></section>
</div><script>
const I18N={"en": {"title": "Capacity planner", "subtitle": "Demand vs capacity, headroom and priority — local only.", "demo": "Run demo", "plan": "Plan from JSON", "input": "Input JSON (name, demand, capacity, urgency 1-5)", "results": "Results", "total_demand": "Total demand", "total_capacity": "Total capacity", "utilization": "Utilization", "alerts": "Alerts", "top": "Top priority", "recommendation": "Recommendation", "item": "Item", "demand": "Demand", "capacity": "Capacity", "headroom": "Headroom", "status": "Status", "score": "Priority score", "ok": "OK", "watch": "Watch", "critical": "Critical", "expand": "Expand capacity or shed load now.", "rebalance": "Rebalance demand toward headroom.", "monitor": "Monitor; capacity is comfortable.", "error": "Could not plan: check the JSON.", "health": "Local service OK", "lang": "Language", "unit_note": "Units as provided in the input."}, "pt": {"title": "Planejador de capacidade", "subtitle": "Demanda versus capacidade, folga e prioridade — só local.", "demo": "Rodar demo", "plan": "Planejar do JSON", "input": "JSON de entrada (name, demand, capacity, urgency 1-5)", "results": "Resultados", "total_demand": "Demanda total", "total_capacity": "Capacidade total", "utilization": "Utilização", "alerts": "Alertas", "top": "Prioridade máxima", "recommendation": "Recomendação", "item": "Item", "demand": "Demanda", "capacity": "Capacidade", "headroom": "Folga", "status": "Estado", "score": "Pontuação de prioridade", "ok": "OK", "watch": "Atenção", "critical": "Crítico", "expand": "Amplie a capacidade ou reduza a carga agora.", "rebalance": "Rebalanceie a demanda para onde há folga.", "monitor": "Monitore; a capacidade está confortável.", "error": "Não foi possível planejar: confira o JSON.", "health": "Serviço local OK", "lang": "Idioma", "unit_note": "Unidades como fornecidas na entrada."}, "es": {"title": "Planificador de capacidad", "subtitle": "Demanda frente a capacidad, margen y prioridad — solo local.", "demo": "Ejecutar demo", "plan": "Planificar desde JSON", "input": "JSON de entrada (name, demand, capacity, urgency 1-5)", "results": "Resultados", "total_demand": "Demanda total", "total_capacity": "Capacidad total", "utilization": "Utilización", "alerts": "Alertas", "top": "Prioridad máxima", "recommendation": "Recomendación", "item": "Elemento", "demand": "Demanda", "capacity": "Capacidad", "headroom": "Margen", "status": "Estado", "score": "Puntuación de prioridad", "ok": "OK", "watch": "Atención", "critical": "Crítico", "expand": "Amplíe la capacidad o reduzca la carga ahora.", "rebalance": "Reequilibre la demanda hacia donde hay margen.", "monitor": "Monitoree; la capacidad es cómoda.", "error": "No se pudo planificar: revise el JSON.", "health": "Servicio local OK", "lang": "Idioma", "unit_note": "Unidades como se proporcionan en la entrada."}};
let lang=localStorage.getItem("ara2033-lang")||"en"; if(!I18N[lang])lang="en"; let last=null;
function t(k){return I18N[lang][k]||k}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;localStorage.setItem("ara2033-lang",lang);
document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
document.querySelectorAll(".langs button").forEach(b=>b.classList.toggle("on",b.dataset.l===lang)); if(last)render(last);}
document.querySelectorAll(".langs button").forEach(b=>b.onclick=()=>{lang=b.dataset.l;apply();});
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function render(r){last=r;const s=[["total_demand",r.total_demand],["total_capacity",r.total_capacity],["utilization",r.utilization+"%"],["alerts",r.alerts],["top",r.top_priority]];
document.getElementById("stats").innerHTML=s.map(x=>'<div class="card"><div class="muted">'+t(x[0])+'</div><div class="big">'+esc(x[1])+'</div></div>').join("");
let h='<p><b>'+t("recommendation")+':</b> '+t(r.recommendation)+'</p><div style="overflow-x:auto"><table><tr><th>'+t("item")+'</th><th>'+t("demand")+'</th><th>'+t("capacity")+'</th><th>'+t("headroom")+'</th><th>'+t("utilization")+'</th><th></th><th>'+t("score")+'</th><th>'+t("status")+'</th></tr>';
r.items.forEach(i=>{h+='<tr><td>'+esc(i.name)+'</td><td>'+i.demand+'</td><td>'+i.capacity+'</td><td>'+i.headroom+'</td><td>'+i.utilization+'%</td><td><div class="bar"><i style="width:'+Math.min(i.utilization,100)+'%"></i></div></td><td>'+i.score+'</td><td>'+t(i.status)+'</td></tr>';});
document.getElementById("out").innerHTML=h+'</table></div>';}
async function run(url,opts){try{const r=await fetch(url,opts);const j=await r.json();if(!r.ok)throw 0;document.getElementById("err").textContent="";render(j);}catch(e){document.getElementById("err").textContent=t("error");}}
document.getElementById("demo").onclick=()=>run("/api/demo");
document.getElementById("plan").onclick=()=>run("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("inp").value});
fetch("/api/health").then(r=>r.json()).then(j=>document.getElementById("health").textContent=t("health")+" · "+j.agente+" · "+j.porta);
apply();run("/api/demo");
</script></body></html>`;
