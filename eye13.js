(()=>{
'use strict';
const data=window.CAT12;
if(!data)return;
const catNames=['Dermocosmética','Belleza y maquillaje','Cuidado de piel','Cuidado capilar','Higiene bucal','Higiene personal','Higiene desechable','Bienestar y consumo','Primeros auxilios'];
const levels=['Superior','Ojos','Manos','Inferior'];
const prices=[65000,26000,27000,23000,14500,17000,20000,7500,11500], rates=[.36,.44,.35,.32,.31,.33,.27,.38,.30];
const sum=a=>a.reduce((n,x)=>n+x,0),fmt=x=>Number(x).toLocaleString('es-CO',{maximumFractionDigits:1}),cash=x=>'$'+Math.round(x).toLocaleString('es-CO'),pc=x=>fmt(x)+' %',signed=x=>(x>0?'+':'')+fmt(x),N=100,heights=[.42,1,.83,.34];
const safe=x=>String(x).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const random=seed=>{let x=seed>>>0;return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296}};
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const products=data.entries.map((arr,k)=>arr.map((p,j)=>{let price=Math.round(prices[k]*(.70+.13*(j%5)+.09*Math.floor(j/5))/500)*500,rate=Math.max(.20,Math.min(.55,rates[k]+((j%5)-2)*.025));return {...p,id:'LAB-'+(k+1)+'-'+String(j+1).padStart(2,'0'),price,cost:Math.round(price*(1-rate))}}));
function brandMatch(k,r,p){if(k!==3)return true;return r===0?p.brand==='L’Oréal Paris'&&p.line.includes('Hidra'):r===1?p.brand==='Pantene'&&p.line.includes('Restauración'):r===2?p.brand==='Sedal'&&p.line.includes('Rizos'):p.brand==='Dove'&&p.line.includes('Reconstrucción')}
function build(k,r){
 const routine=data.routines[k][r],all=products[k],types=routine[5],matched=types.map(t=>all.find(p=>p.type===t&&brandMatch(k,r,p))).filter(Boolean);
 const target=matched.at(-1)||all[0],ids=[...new Set([target.id,...matched.map(p=>p.id)])];
 for(const p of all.filter(x=>x.sub===target.sub))if(!ids.includes(p.id)&&ids.length<8)ids.push(p.id);
 // At least one contrasting need, then a representative group of products.
 for(const p of all)if(!ids.includes(p.id)&&ids.length<8)ids.push(p.id);
 const items=ids.map(id=>all.find(p=>p.id===id));
 const byId=Object.fromEntries(items.map(p=>[p.id,p]));
 const order=shuffle(ids.filter(id=>id!==target.id),random(13501+k*753+r*215)).concat(target.id);
 return {k,r,routine,items,byId,target:target.id,baseline:order,matched:matched.map(x=>x.id)}
}
function connected(cells){if(!cells.length)return true;const set=new Set(cells),seen=new Set([cells[0]]),q=[cells[0]];for(let i=0;i<q.length;i++){const j=q[i],row=Math.floor(j/2),col=j%2;for(const v of [row>0?j-2:-1,row<3?j+2:-1,col===0?j+1:-1,col===1?j-1:-1])if(set.has(v)&&!seen.has(v)){seen.add(v);q.push(v)}}return seen.size===cells.length}
function groups(c,order){return [...new Set(c.items.map(p=>p.macro+' · '+p.sub))].map(name=>{let cells=order.map((id,i)=>c.byId[id].macro+' · '+c.byId[id].sub===name?i:-1).filter(i=>i>=0);return {name,cells,ok:connected(cells)}})}
function simulate(c,order){
 const stats=Object.fromEntries(c.items.map(p=>[p.id,{seen:0,first:0,seconds:0,bought:0}]));
 const g=groups(c,order),organized=new Set(g.filter(x=>x.ok&&x.cells.length>1).map(x=>x.name));
 let targetMissions=0,targetFound=0,targetSeconds=0,margin=0,purchases=0,sample=null;
 for(let i=0;i<N;i++){
  const R=random(73841+c.k*2981+c.r*987+i*41339),missionTarget=i<60,wanted=missionTarget?c.target:c.items.filter(p=>p.id!==c.target)[Math.floor(R()*7)].id;
  const pWanted=c.byId[wanted],recognition=R(),buy=R(),budget=4+Math.floor(R()*3),trace=[];
  if(missionTarget)targetMissions++;
  let choices=order.map((id,pos)=>{let p=c.byId[id],same=p.macro===pWanted.macro&&p.sub===pWanted.sub;return {id,pos,w:heights[Math.floor(pos/2)]*(same&&organized.has(p.macro+' · '+p.sub)?1.55:1)*(id===wanted?1.2:1)}});
  let elapsed=0,found=false,paid=false;
  for(let j=0;j<budget;j++){
   let x=R()*sum(choices.map(x=>x.w)),ix=choices.findIndex(z=>(x-=z.w)<=0);if(ix<0)ix=choices.length-1;
   const v=choices.splice(ix,1)[0],dwell=Math.round((.25+R()*.85+(v.id===wanted?.35:0))*100)/100;
   stats[v.id].seen++;stats[v.id].seconds+=dwell;if(j===0)stats[v.id].first++;
   elapsed+=dwell+.25;trace.push({id:v.id,pos:v.pos,dwell,elapsed});
   if(v.id===wanted&&recognition<.9){found=true;paid=buy<.55;break}
  }
  if(missionTarget&&found){targetFound++;targetSeconds+=elapsed}
  if(paid){stats[wanted].bought++;purchases++;margin+=pWanted.price-pWanted.cost}
  if(i===0)sample={trace,found,paid,wanted};
 }
 return {stats,targetMissions,targetFound,time:targetFound?targetSeconds/targetFound:0,margin,purchases,sample,groups:g};
}
function checks(c,order,b,a){let p=c.byId[c.target],pos=order.indexOf(c.target),gain=a.stats[c.target].seen-b.stats[c.target].seen;
 return [
 {label:'Aumentar la atención de '+p.brand+' · '+p.type,ok:gain>0,detail:b.stats[c.target].seen+' → '+a.stats[c.target].seen+' de 100 compradores miran el producto.'},
 {label:'Facilitar la búsqueda en la misión',ok:a.targetFound>=b.targetFound,detail:a.targetFound+' de '+a.targetMissions+' encuentran el producto frente a '+b.targetFound+' al inicio.'},
 {label:'Conservar los bloques de subcategoría',ok:a.groups.every(z=>z.ok),detail:a.groups.filter(z=>z.ok).length+' de '+a.groups.length+' grupos contiguos. Los productos de una misma necesidad deben tocarse por un lado.'},
 {label:'Ubicar el producto objetivo en ojos o manos',ok:pos>=2&&pos<6,detail:'Ubicación propuesta: '+levels[Math.floor(pos/2)]+'.'},
 {label:'No reducir el margen bruto total',ok:a.margin>=b.margin,detail:cash(b.margin)+' → '+cash(a.margin)+' en las mismas 100 visitas simuladas.'}];
}
function suggest(c,b){
 const R=random(38881+c.k*1200+c.r*177),gs=groups(c,c.baseline).map(g=>g.cells.map(i=>c.baseline[i]));
 let best=null,score=-Infinity;
 const paths=[[0,1,3,2,4,5,7,6],[0,2,4,6,7,5,3,1]];
 for(let i=0;i<240;i++){let order=Array(8);const flat=shuffle(gs,R).flatMap(x=>shuffle(x,R)),path=paths[i%2];flat.forEach((id,j)=>order[path[j]]=id);
  const pos=order.indexOf(c.target);if(pos<2||pos>=6)continue;
  const a=simulate(c,order),ck=checks(c,order,b,a),value=ck.filter(x=>x.ok).length*1e9+Math.min(100,a.stats[c.target].seen)*1e5+a.margin;
  if(value>score){best={order,a,ck};score=value}
 }
 return best
}
const css=`<style>
#eye13{--ink:#143c35;--green:#12634e;--line:#cdded6;--soft:#f0f6f2;color:var(--ink);font-size:16px}
#eye13 *{box-sizing:border-box}#eye13 a{color:#16684e;font-weight:700}#eye13 .etHero{background:#103f39;color:#fff;padding:clamp(20px,3vw,32px);border-radius:16px;margin-bottom:14px}
#eye13 .etHero h1{color:white;margin:0 0 10px;font-size:clamp(27px,3.6vw,43px);line-height:1.15}#eye13 .etHero p{color:#e6f1ea;margin:7px 0}
#eye13 .etBox{color:#143c35;border:1px solid var(--line);background:#fff;border-radius:13px;padding:clamp(14px,2vw,22px);margin:13px 0}
#eye13 h2{margin:0 0 10px;color:var(--ink);font-size:clamp(21px,2.6vw,26px)}#eye13 h3{margin:0 0 8px;font-size:18px;color:var(--ink)}#eye13 p{margin:8px 0}#eye13 .etBox p,#eye13 .etPanel p,#eye13 .etBox label,#eye13 .etBox li,#eye13 .etBox details,#eye13 .etExplain,#eye13 .etTable th,#eye13 .etTable td,#eye13 .etPanel,#eye13 .etStat,#eye13 #etMove,#eye13 #etTraceInfo,#eye13 #etProgress,#eye13 #etConclusion{color:#143c35}#eye13 .etCall p,#eye13 .etCall{color:#574b2d}#eye13 .etBox .etGood,#eye13 .etBox .etGood p{color:#146343}#eye13 .etBox .etWarn,#eye13 .etBox .etWarn p{color:#9e432f}
#eye13 .etSmall{font-size:14px;color:#46675d}#eye13 .etPanel{background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:12px;margin:10px 0}
#eye13 .etExplain{border-left:4px solid #27785c;background:var(--soft);padding:12px;border-radius:7px;margin:10px 0}#eye13 .etCall{border:1px solid #e3d19b;background:#fff7dc;color:#574b2d;padding:12px;border-radius:9px}
#eye13 .etGrid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(235px,1fr);gap:15px;align-items:start}
#eye13 .etCols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#eye13 label{display:block;margin:8px 0 4px;font-weight:650}#eye13 select,#eye13 textarea{width:100%;border:1px solid #b6ccc0;border-radius:7px;padding:10px;background:white;color:var(--ink);font:inherit}
#eye13 button{background:white;color:#15503f;border:1px solid #b2cbbd;border-radius:8px;padding:10px 12px;cursor:pointer;font:650 14px/1.2 system-ui;white-space:normal}
#eye13 button:hover{background:#e8f2eb}#eye13 button.etPrimary,#eye13 button[aria-pressed=true]{background:#17634e;color:white;border-color:#17634e}#eye13 button:disabled{opacity:.55;cursor:not-allowed}
#eye13 .etActions{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin:10px 0}
#eye13 .etSteps{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#eye13 .etSteps span{padding:5px 8px;border-radius:6px;font-size:14px;background:#e4f0e7;font-weight:650}
#eye13 .etBoard{background:#d9e1da;padding:7px;border:4px solid #637f70;border-top:14px solid #245b45;border-radius:9px}
#eye13 .etRow{display:grid;grid-template-columns:88px repeat(2,minmax(0,1fr));gap:6px;padding:6px 0;border-bottom:7px solid #a4b3a7;background:linear-gradient(180deg,#d5ddd5,#f6f7f0);align-items:stretch}
#eye13 .etRow:last-child{border-bottom:0}#eye13 .etHeight{padding:6px;font-size:14px;align-self:center;color:#344d40;line-height:1.2}#eye13 .etHeight small{display:block;margin-top:5px;font-size:12px}
#eye13 .etProduct{position:relative;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:6px 4px;color:var(--ink);background:#fff;border:1px solid #bfc9be;font-size:14px;gap:4px;min-height:158px;text-align:center;overflow:hidden}
#eye13 .etProduct b{color:var(--ink);line-height:1.2}#eye13 .etProduct[aria-pressed=true]{outline:3px solid #17634e;outline-offset:-2px;background:#f1faef;color:var(--ink)}
#eye13 .etProduct:focus-visible{outline:3px solid #cb9a35}#eye13 .etProduct.target{border:2px solid #b58632}
#eye13 .etProduct.look{outline:4px solid #102f83;outline-offset:-3px}#eye13 .etPack{background:linear-gradient(90deg,#c5ccc5,#fff 26%,#fff 70%,#c0cbc3);border:1px solid #a9b4ab;border-radius:8px;box-shadow:3px 4px 7px #253c2b35;color:#1c3931;width:72px;height:87px;border-top:10px solid var(--pack);border-bottom:16px solid var(--pack);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3px;gap:3px;margin:3px auto;overflow:hidden;flex-shrink:0;text-align:center;font-size:10px;line-height:1.1;font-weight:bold}
#eye13 .etPack.jar{height:55px;width:88px;margin-top:35px;border-radius:10px}#eye13 .etPack.tube{width:63px;border-radius:6px 6px 15px 15px;border-bottom-width:10px}#eye13 .etPack.stick{width:43px;height:81px;border-radius:6px}#eye13 .etPack.box,#eye13 .etPack.pack{width:90px;border-radius:4px}#eye13 .etPack span{font-size:10px;line-height:1.15;overflow-wrap:normal}#eye13 .etPack em{font-size:9px;font-style:normal;font-weight:600}
#eye13 .etSub{border-radius:4px;padding:3px 5px;color:#294a40;line-height:1.15;font-size:12px;font-weight:650}#eye13 .etHeat{position:absolute;top:4px;right:4px;padding:3px 5px;border-radius:5px;font-size:12px;font-weight:750;border:1px solid #ffffffb0;color:#17372f}
#eye13 .etTarget{font-size:12px;color:#805b14;font-weight:800}
#eye13 .etLegend{display:flex;gap:8px;flex-wrap:wrap;font-size:13px;margin-top:7px}#eye13 .etLegend span{padding:3px 7px;border-radius:4px}
#eye13 .etStats{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:7px;margin:9px 0}
#eye13 .etStat{background:#fff;border:1px solid var(--line);border-radius:9px;padding:9px;font-size:13px;min-width:0}#eye13 .etStat b{display:block;font-size:clamp(19px,2.3vw,23px);color:#185a46}
#eye13 .etTable{border-collapse:collapse;width:100%;min-width:440px;font-size:14px}#eye13 .etTable th,#eye13 .etTable td{padding:9px 7px;border-bottom:1px solid var(--line);text-align:right}#eye13 .etTable th:first-child,#eye13 .etTable td:first-child{text-align:left}#eye13 .etTable th{background:#e5eee8}
#eye13 .etScroll{overflow:auto}#eye13 .etGood{color:#146343;font-weight:750}#eye13 .etWarn{color:#9e432f;font-weight:750}#eye13 .etCheck{padding:10px 0;border-bottom:1px solid var(--line)}
#eye13 .etBar{height:11px;border-radius:7px;background:#dde9df;overflow:hidden}#eye13 .etBar i{display:block;height:100%;background:#29815f;border-radius:7px}
#eye13 details{margin:10px 0}#eye13 summary{cursor:pointer;color:#17634e;font-weight:700}#eye13 .etList{margin:6px 0;padding-left:22px}
@media(max-width:800px){#eye13 .etGrid{grid-template-columns:1fr}#eye13 .etRow{grid-template-columns:65px repeat(2,minmax(0,1fr))}#eye13 .etProduct{font-size:12px}}
@media(max-width:480px){#eye13 .etCols{grid-template-columns:1fr}#eye13 .etPack{width:57px;height:72px}#eye13 .etPack.jar,#eye13 .etPack.box,#eye13 .etPack.pack{width:66px}#eye13 .etProduct{min-height:142px}}
</style>`;
const legacy=window.lineal;
function mount(app){
 let cat=3,ri=2,c=build(cat,ri),order=c.baseline.slice(),selected=null,detail=c.target,base=simulate(c,c.baseline),current=base,dirty=false,attempted=false,heat=true,traceAt=-1,timer=null,lastTrace=null,disposed=false,legacyCleanup=null,undo=[],notes='',store={};
 try{store=JSON.parse(localStorage.getItem('eye13-practice')||'{}')}catch{}
 const key=()=>cat+'-'+ri;
 const persist=()=>{try{store[key()]={order:[...order],notes:e('Note').value,passed:!!store[key()]?.passed};localStorage.setItem('eye13-practice',JSON.stringify(store))}catch{}};
 function recover(){const s=store[key()];if(s?.order?.length===8&&new Set(s.order).size===8&&s.order.every(id=>c.byId[id])){order=s.order.slice();dirty=order.some((id,i)=>id!==c.baseline[i]);attempted=false}notes=s?.notes||''}
 recover();
 app.innerHTML=css+`<div id="eye13">
 <div class="etHero"><h1>Eye Tracking · practica con productos de marcas reales</h1><p>Como CATMAN, debes comprobar si tu cliente encuentra lo que busca antes de decidir dónde exhibir un producto. En este laboratorio reorganizas una góndola, comparas su atención visual y sustentas una decisión comercial.</p><p><b>Simulación educativa:</b> no registra tus ojos ni mide clientes reales. Las presentaciones son ilustradas y los datos comerciales ficticios.</p></div>
 <section class="etBox"><h2>Antes de empezar: ¿para qué sirve?</h2><p>Imagina que un comprador entra buscando crema para peinar Sedal. Puede tardar en encontrarla porque está en una repisa inferior y mezclada con productos de otra necesidad. Tú puedes cambiar el planograma y probar si el cliente la encuentra con mayor facilidad.</p><div class="etCols"><div class="etPanel"><b>Customer Flow</b><p>Por dónde camina el comprador en la tienda.</p></div><div class="etPanel"><b>Eye Tracking</b><p>Qué mira el comprador cuando está frente al mueble, cuánto tarda y si encuentra lo que busca.</p></div></div><div class="etExplain"><b>Ejemplo:</b> de 100 personas, 30 ven la crema. Después del cambio, 52 la ven: mejora de 22 puntos porcentuales. Eso no significa que las 52 compraron. También debes revisar compras, margen y orden de las categorías.</div></section>
 <section class="etBox"><h2>1. Lee lo que solicita la gerencia</h2><div class="etCols"><label>Categoría del mueble<select id="etCat"></select></label><label>Necesidad / rutina<select id="etRoutine"></select></label></div><p id="etProgress" class="etSmall"></p><div id="etBrief" class="etCall"></div><div id="etRoutineInfo" class="etPanel"></div><details><summary>Cómo elegir una posición correctamente</summary><p><b>Primero:</b> define la necesidad y conserva juntas las referencias de la misma subcategoría. <b>Segundo:</b> prioriza acceso al producto objetivo en ojos o manos. <b>Tercero:</b> protege el surtido. <b>Cuarto:</b> prueba y compara los resultados. No hay una altura universal óptima, y el margen no debe destruir la lógica de compra.</p></details></section>
 <section class="etBox"><h2>2. Observa el planograma y toma una decisión</h2><p id="etInstruction">Selecciona un producto y después otro para intercambiarlos, o arrástralo. No puedes sacar referencias de la góndola. Revisa el objetivo y agrupa los productos por necesidad, no solamente por marca o por margen.</p><div class="etActions"><button id="etReset">Restaurar diseño inicial</button><button id="etUndo">Deshacer movimiento</button><button id="etClear">Quitar selección</button><button id="etHeat" aria-pressed="true">Mapa de atención visible</button></div><div class="etGrid"><div><div id="etBoard" class="etBoard"></div><div class="etLegend"><span style="background:#d7e8f7">Baja: 0–24 %</span><span style="background:#fce2a2">Media: 25–49 %</span><span style="background:#f5b6aa">Alta: 50–100 %</span><span>Umbrales didácticos · atención, no tráfico de tienda</span></div><p id="etMove" class="etSmall" role="status"></p><div class="etActions"><button id="etRun" class="etPrimary">Evaluar mi planograma</button><button id="etTrace">Ver mirada de un comprador</button><button id="etStopTrace">Detener animación</button></div><div id="etTraceInfo" class="etExplain">Mira la trayectoria de un comprador simulado: los productos destacados se iluminan en el orden que mira.</div></div><div><div id="etDetail" class="etPanel"></div><div id="etGroups" class="etPanel"></div><div class="etPanel"><h3>Ayuda si te quedas bloqueada</h3><p>Prueba tu propia distribución antes de ver una sugerencia. La ayuda compara alternativas agrupadas por necesidad.</p><button id="etSuggest">Mostrar una distribución de ayuda</button><div id="etSuggestion"></div></div></div></div></section>
 <section class="etBox"><h2>3. Compara y responde a la gerencia</h2><p>Las cifras iniciales están calculadas. Después de mover los productos presiona <b>Evaluar mi planograma</b> para obtener la comparación con los mismos 100 compradores simulados.</p><div id="etResults"></div><div id="etChecks"></div><div id="etConclusion" class="etExplain"></div><label>Mi recomendación para gerencia<textarea id="etNote" rows="4" placeholder="Moví … porque …; la atención pasó de … a …; el margen …; validaría en tiendas reales mediante …"></textarea></label><div class="etActions"><button id="etExport">Descargar mi análisis CSV</button><button id="etNext" class="etPrimary">Siguiente ejercicio</button></div></section>
 <section class="etBox"><details><summary>Cómo se calcula la simulación y qué no demuestra</summary><p>100 compradores virtuales: 60 buscan la referencia objetivo y 40 una de las otras siete. Se mantienen sus intenciones, reconocimiento y probabilidad de compra entre diseños. En cada simulación se seleccionan de cuatro a seis posiciones según pesos de altura y agrupación; ojos y manos reciben mayor peso por hipótesis. Una referencia vista al menos una vez se cuenta una sola vez. El tiempo medio se calcula entre quienes encuentran el objetivo. La compra se simula solo si lo encuentran, con una probabilidad fija. Margen bruto total = suma de (precio neto − costo neto) de las compras. Las diferencias se calculan con cifras sin redondear; el tiempo mostrado se redondea al final. No contempla gastos operativos, inventario, tamaño real, competencia, ni ventas cruzadas de la canasta. El modelo no mide un ojo real ni prueba causalidad; un estudio real requiere medición validada y un piloto controlado.</p><p>Marcas y familias procedentes del catálogo de aprendizaje; forma de envase, códigos LAB, cifras y roles de compra ilustrativos. Verifica siempre la disponibilidad y jerarquía oficial en tu empresa.</p><p id="etSource"></p></details><div class="etActions"><a href="#laboratorio">Visitar droguería virtual</a><a href="#mirada-estudio">Estudio A/B anterior</a><button id="etLegacy" ${legacy?'':'hidden'}>Ejercicios anteriores de planograma</button></div></section>
 </div>`;
 const root=document.getElementById('eye13'),e=id=>document.getElementById('et'+id);
 const palette=['#d2e8d8','#e8dfbd','#d6e5f5','#e9d7ed','#f1dcc8','#d8e9e5','#deddc8','#ead1da'];
 const groupKey=p=>p.macro+' · '+p.sub;
 const groupColor=p=>palette[[...new Set(c.items.map(groupKey))].indexOf(groupKey(p))%palette.length];
 const pName=p=>safe(p.brand+' · '+p.line+' · '+p.type);
 const temp=n=>n<25?'#d7e8f7':n<50?'#fce2a2':'#f5b6aa';
 const opts=(xs,v)=>xs.map((x,i)=>'<option value="'+i+'" '+(i===v?'selected':'')+'>'+safe(x)+'</option>').join('');
 function stop(){clearTimeout(timer);timer=null;traceAt=-1;lastTrace=null}
 function pack(p){return '<div class="etPack '+safe(p.shape)+'" style="--pack:'+p.color+'"><span>'+safe(p.brand)+'</span><em>'+safe(p.line)+'</em><span>'+safe(p.type==='Acondicionador'?'Acond.':p.type==='Crema para peinar'?'Crema peinar':p.type)+'</span></div>'}
 function briefing(){const p=c.byId[c.target],r=c.routine;
  e('Cat').innerHTML=opts(catNames,cat);e('Routine').innerHTML=opts(data.routines[cat].map(t=>t[0]+' · '+t[1]),ri);
  e('Progress').textContent='Ejercicios aprobados en este navegador: '+Object.values(store).filter(x=>x.passed).length+' de '+data.routines.flat().length;
  e('Brief').innerHTML='<h3>Encargo · '+safe(catNames[cat])+'</h3><p>La gerencia necesita que más compradores encuentren <b>'+pName(p)+'</b>, sin desordenar la góndola ni reducir el margen total de las 100 visitas.</p><p>Actualmente está en la repisa <b>inferior</b> y lo miran <b>'+base.stats[c.target].seen+' de 100</b> compradores simulados.</p><p><b>Lo que debes entregar:</b> distribución propuesta, comparación de atención y margen, y una recomendación.</p>';
  e('RoutineInfo').innerHTML='<h3>'+safe(r[0])+' · '+safe(r[1])+'</h3><div class="etSteps">'+r[2].split(' → ').map(t=>'<span>'+safe(t)+'</span>').join('')+'</div><p>'+safe(r[3])+'</p><p><b>Productos del ejercicio que corresponden a esta necesidad:</b> '+c.matched.map(id=>pName(c.byId[id])).join('; ')+'.</p><p class="etSmall"><a target="_blank" rel="noopener" href="'+safe(data.sources[r[4]][1])+'">Fuente pública de esta rutina o familia</a>. No es una prescripción ni una compra obligatoria.</p>';
  e('Source').innerHTML='Fuente: <a target="_blank" rel="noopener" href="'+safe(data.sources[r[4]][1])+'">'+safe(data.sources[r[4]][0])+'</a>';
 }
 function showDetail(){const p=c.byId[detail],s=base.stats[p.id],st=dirty?null:current.stats[p.id],i=order.indexOf(p.id);
  e('Detail').innerHTML='<h3>Ficha de producto seleccionado</h3>'+pack(p)+'<p><b>'+pName(p)+'</b></p><p>'+safe(p.macro)+' → '+safe(p.sub)+' → '+safe(p.level2)+'</p><p><b>Ubicación:</b> '+levels[Math.floor(i/2)]+(p.id===c.target?' · Producto objetivo de gerencia':'')+'</p><div class="etStats"><div class="etStat">Precio neto<b>'+cash(p.price)+'</b></div><div class="etStat">Costo neto<b>'+cash(p.cost)+'</b></div><div class="etStat">Margen unitario<b>'+cash(p.price-p.cost)+'</b></div><div class="etStat">Margen %<b>'+pc((p.price-p.cost)/p.price*100)+'</b></div><div class="etStat">Atención inicial<b>'+pc(s.seen)+'</b></div><div class="etStat">Atención propuesta<b>'+(st?pc(st.seen):'Por evaluar')+'</b></div></div><p class="etSmall">Atención = personas que lo miran / 100. Margen unitario = precio menos costo. Los datos son simulados.</p>';
 }
 function paint(){const heightsText=['Menor visibilidad','Alta visibilidad','Acceso fácil','Menor visibilidad'];let drag=null;
  e('Board').innerHTML=levels.map((h,row)=>'<div class="etRow"><div class="etHeight"><b>'+h+'</b><small>'+heightsText[row]+'</small></div>'+order.slice(row*2,row*2+2).map((id,j)=>{let p=c.byId[id],n=dirty?null:current.stats[id].seen,pos=row*2+j;return '<button class="etProduct '+(id===c.target?'target ':'')+(traceAt===pos?'look':'')+'" data-pos="'+pos+'" draggable="true" aria-pressed="'+(selected===pos)+'" aria-label="'+safe(levels[row]+' '+p.name)+'">'+pack(p)+'<b>'+pName(p)+'</b><span class="etSub" style="background:'+groupColor(p)+'">'+safe(p.sub)+'</span>'+(id===c.target?'<span class="etTarget">OBJETIVO</span>':'')+(heat&&n!==null?'<span class="etHeat" style="background:'+temp(n)+'">'+n+' %</span>':'')+'</button>'}).join('')+'</div>').join('');
  e('Board').querySelectorAll('[data-pos]').forEach(b=>{let i=+b.dataset.pos;b.onclick=()=>{stop();detail=order[i];if(selected===null){selected=i;message('Seleccionaste '+c.byId[detail].name+'. Toca otra posición para intercambiar.');paint()}else if(selected===i){selected=null;paint()}else swap(selected,i)};b.ondragstart=ev=>{drag=i;ev.dataTransfer.setData('text/plain','eye13');ev.dataTransfer.effectAllowed='move'};b.ondragover=ev=>{if(drag!==null)ev.preventDefault()};b.ondrop=ev=>{ev.preventDefault();if(drag!==null)swap(drag,i)};b.ondragend=()=>{drag=null}});
  const gs=groups(c,order);e('Groups').innerHTML='<h3>¿Respetas las subcategorías?</h3><p>'+gs.filter(x=>x.ok).length+' de '+gs.length+' bloques contiguos.</p>'+gs.map(x=>'<p class="'+(x.ok?'etGood':'etWarn')+'">'+(x.ok?'✓ ':'○ ')+safe(x.name)+(x.ok?'':' · separada')+'</p>').join('')+'<p class="etSmall">El color de cada etiqueta identifica el grupo; no es el color de atención.</p>';
  e('Undo').disabled=!undo.length;e('Clear').disabled=selected===null;e('Heat').setAttribute('aria-pressed',heat);e('Heat').textContent=heat?'Mapa de atención visible':'Mostrar mapa de atención';e('Trace').disabled=dirty;
  showDetail();
 }
 function message(t){e('Move').textContent=t}
 function changed(t){stop();e('TraceInfo').textContent='El diseño cambió. Evalúa la propuesta para ver una mirada simulada actualizada.';dirty=true;selected=null;attempted=false;persist();paint();results();e('Suggestion').innerHTML='';message(t+' Evalúa el planograma para actualizar el mapa y los indicadores.')}
 function swap(i,j){if(i===j){selected=null;paint();return}undo.push(order.slice());[order[i],order[j]]=[order[j],order[i]];changed('Intercambiaste dos productos.')}
 function results(){
  const b=base,a=current,t=c.target,statB=b.stats[t],statA=a.stats[t],rows=[
   ['Miraron el producto objetivo',pc(statB.seen),pc(statA.seen),signed(statA.seen-statB.seen)+' pp'],
   ['Lo encontraron (de 60 que lo buscaban)',b.targetFound+' / 60',a.targetFound+' / 60',signed(a.targetFound-b.targetFound)+' personas'],
   ['Tiempo medio al encontrarlo',fmt(b.time)+' s',fmt(a.time)+' s',signed(a.time-b.time)+' s'],
   ['Compraron el producto objetivo',statB.bought+' / 100',statA.bought+' / 100',signed(statA.bought-statB.bought)+' personas'],
   ['Margen bruto total',cash(b.margin),cash(a.margin),(a.margin>=b.margin?'+':'−')+cash(Math.abs(a.margin-b.margin))]
  ];
  e('Results').innerHTML=(dirty?'<div class="etCall"><b>Tu propuesta todavía no está evaluada.</b> Pulsa Evaluar mi planograma. Mientras tanto solo se muestran cifras iniciales.</div>':'')+'<div class="etScroll"><table class="etTable"><thead><tr><th>Indicador</th><th>Inicial</th><th>Tu propuesta</th><th>Cambio</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+(dirty?'Pendiente':r[2])+'</td><td>'+(dirty?'—':r[3])+'</td></tr>').join('')+'</tbody></table></div>';
  if(dirty||!attempted){e('Checks').innerHTML='';e('Conclusion').innerHTML='<b>Tu tarea:</b> primero reorganiza; después evalúa y explica qué cambió. No hay resultados aprobados hasta evaluar.';return}
  const ck=checks(c,order,b,a),passed=ck.filter(x=>x.ok).length;
  e('Checks').innerHTML='<h3>Resultado de la solicitud · '+passed+' de '+ck.length+' condiciones</h3>'+ck.map(x=>'<div class="etCheck"><b class="'+(x.ok?'etGood':'etWarn')+'">'+(x.ok?'✓ ':'○ ')+safe(x.label)+'</b><p>'+safe(x.detail)+'</p></div>').join('');
  e('Conclusion').innerHTML=passed===ck.length?'<b>Buen trabajo: cumpliste todos los criterios de la simulación.</b> Explica por qué funcionó y cómo harías un piloto real.':'<b>Revisa las condiciones pendientes.</b> Más atención no es garantía de mayor venta o margen; conserva los bloques, ajusta la posición y vuelve a evaluar.';
  if(passed===ck.length){store[key()]={...store[key()],passed:true};persist();briefing()}
 }
 function run(){stop();current=simulate(c,order);dirty=false;attempted=true;selected=null;persist();paint();results();message('Propuesta evaluada. Compara los indicadores y las condiciones de gerencia.');e('TraceInfo').textContent='Selecciona Ver mirada de un comprador para observar un ejemplo de la propuesta.'}
 function switchCase(){persist();stop();cat=+e('Cat').value;ri=+e('Routine').value;if(ri>=data.routines[cat].length)ri=0;c=build(cat,ri);order=c.baseline.slice();base=simulate(c,c.baseline);current=base;dirty=false;attempted=false;selected=null;detail=c.target;undo=[];notes='';recover();briefing();paint();results();e('Note').value=notes;e('Suggestion').innerHTML='';e('TraceInfo').textContent='Mira la trayectoria de un comprador simulado: los productos destacados se iluminan en el orden que mira.';message('Empieza leyendo el encargo y los productos de la rutina.')}
 function trace(){if(dirty)return;stop();let s=current.sample,i=0;lastTrace=s;const tick=()=>{if(disposed||!lastTrace)return;if(i>=s.trace.length){traceAt=-1;paint();e('TraceInfo').innerHTML='<b>Fin del recorrido:</b> '+(s.found?'Encontró su referencia.':'No encontró su referencia.')+' '+(s.paid?'Simuló la compra.':'No simuló compra.')+' Mirar no equivale a comprar.';return}const v=s.trace[i++];traceAt=v.pos;paint();e('TraceInfo').innerHTML='<b>Fijación '+i+' de '+s.trace.length+'</b> · '+pName(c.byId[v.id])+' · '+fmt(v.dwell)+' segundos de atención simulada. ';timer=setTimeout(tick,Math.max(650,v.dwell*950))};tick()}
 e('Cat').onchange=()=>{e('Routine').value='0';switchCase()};e('Routine').onchange=switchCase;
 e('Reset').onclick=()=>{undo.push(order.slice());order=c.baseline.slice();changed('Restauraste el diseño inicial.')};
 e('Undo').onclick=()=>{if(!undo.length)return;order=undo.pop();changed('Deshiciste el último movimiento.')};
 e('Clear').onclick=()=>{selected=null;paint();message('Selecciona otro producto.')};
 e('Heat').onclick=()=>{heat=!heat;paint()};
 e('Run').onclick=run;e('Trace').onclick=trace;e('StopTrace').onclick=()=>{stop();paint();e('TraceInfo').textContent='Animación detenida.'};
 e('Suggest').onclick=()=>{const best=suggest(c,base);if(!best){e('Suggestion').textContent='No encontramos una alternativa en la búsqueda limitada. Prueba otra posición.';return};const n=best.ck.filter(x=>x.ok).length;e('Suggestion').innerHTML='<div class="etExplain"><b>Una distribución a comparar ('+n+' de 5 condiciones previstas)</b><p>La referencia objetivo quedaría en '+levels[Math.floor(best.order.indexOf(c.target)/2)]+'. Compara sus resultados antes de aprobarla; no es una garantía de máximo matemático.</p><button id="etApply">Aplicar para probar</button></div>';e('Apply').onclick=()=>{undo.push(order.slice());order=best.order.slice();changed('Aplicaste una alternativa por bloques.');run()}};
 e('Note').oninput=persist;
 e('Next').onclick=()=>{persist();let k=cat,r=ri+1;if(r>=data.routines[k].length){k=(k+1)%data.routines.length;r=0}e('Cat').value=k;e('Routine').innerHTML=opts(data.routines[k].map(x=>x[0]),r);switchCase();e('Brief').scrollIntoView({behavior:'smooth',block:'start'})};
 e('Export').onclick=()=>{if(dirty||!attempted){message('Evalúa tu propuesta antes de descargar.');return}const rows=[['CATMAN · Eye Tracking · datos simulados'],['Categoría',catNames[cat]],['Rutina',c.routine[0]],['Producto objetivo',c.byId[c.target].name],['Indicador','Inicial','Propuesta'],['Alcance',base.stats[c.target].seen,current.stats[c.target].seen],['Encontraron',base.targetFound,current.targetFound],['Margen total',base.margin,current.margin],['Producto','Subcategoría','Altura inicial','Altura propuesta','Atención inicial','Atención propuesta','Precio neto','Costo neto'],...c.items.map(p=>[p.name,p.sub,levels[Math.floor(c.baseline.indexOf(p.id)/2)],levels[Math.floor(order.indexOf(p.id)/2)],base.stats[p.id].seen,current.stats[p.id].seen,p.price,p.cost]),['Recomendación',e('Note').value]];
  const esc=x=>'"'+String(x).replace(/"/g,'""')+'"',blob=new Blob(['\uFEFF'+rows.map(r=>r.map(esc).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Eye_Tracking_CATMAN_'+cat+'_'+ri+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2500)};
 if(legacy)e('Legacy').onclick=()=>{persist();stop();legacyCleanup=legacy(app)};
 briefing();e('Note').value=notes;paint();results();message('Selecciona el producto objetivo para comenzar.');
 return ()=>{disposed=true;stop();if(typeof legacyCleanup==='function')legacyCleanup()};
}
window.eyetracking13=mount;window.lineal=mount;
// exposed for automated model verification, not for internal or company data
window.Eye13QA={build,simulate,checks,suggest,groups};
})();
