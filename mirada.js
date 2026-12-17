(()=>{
'use strict'
const brands=['Alba','Brisa','Cima']
const needs=['Limpieza','Hidratación','Protección solar','Antiedad']
const products=brands.flatMap((brand,b)=>needs.map((need,k)=>({id:b*4+k,brand,need,k,b,name:['Limpiador facial','Crema hidratante','Protector facial FPS 50','Sérum antiedad'][k],size:['200 ml','50 ml','50 ml','30 ml'][k],price:[42000,61000,79000,92000][k]+b*4000,cost:[27000,39000,51000,61000][k]+b*2500})))
const A=products.map(x=>x.id), B=needs.flatMap((_,k)=>brands.map((_,b)=>b*4+k))
const levels=['Superior','Ojos','Manos','Inferior']
const fmt=x=>x.toLocaleString('es-CO',{maximumFractionDigits:2})
const money=x=>'$'+fmt(x)
const setup=80000
const rng=(seed)=>{let s=seed>>>0;return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296}}
/* One hundred paired synthetic shoppers. Layout changes positions and signposting;
   product prices, mission, purchase propensity and recognition draws are held fixed. */
function simulate(order,mission){
 const stats=products.map(()=>({seen:0,seconds:0,first:0,bought:0})), samples=[]
 let found=0,bought=0,seconds=0,margin=0
 const signs=levels.map((_,r)=>{let p=order.slice(r*3,r*3+3).map(i=>products[i]);return p.every(x=>x.k===p[0].k)?p[0].k:null})
 for(let i=0;i<100;i++){
 const random=rng(71581+i*53191+mission*9301), recognition=random(), propensity=random(), preferred=Math.floor(random()*3), budget=4+Math.floor(random()*4)
 let remaining=order.map((id,pos)=>({id,pos,weight:[.8,2.0,1.45,.65][Math.floor(pos/3)]*(signs[Math.floor(pos/3)]===mission?3.3:1)*(products[id].b===preferred?1.18:1)}))
 let trace=[],elapsed=0,selected=null
 for(let step=0;step<budget;step++){
  let r=random()*remaining.reduce((a,x)=>a+x.weight,0),ix=remaining.findIndex(x=>(r-=x.weight)<=0);if(ix<0)ix=remaining.length-1
  let {id,pos}=remaining.splice(ix,1)[0],p=products[id]
  let dwell=Math.round((.32+random()*.85+(p.k===mission?.45:0))*100)/100
  elapsed+=dwell+.35;trace.push({id,pos,dwell,elapsed});stats[id].seen++;stats[id].seconds+=dwell;if(!step)stats[id].first++
  if(p.k===mission&&recognition<.86){selected=id;break}
 }
 if(selected!==null){found++;seconds+=elapsed;if(propensity<.48){bought++;stats[selected].bought++;margin+=products[selected].price-products[selected].cost}}
 samples.push({trace,selected,paid:selected!==null&&propensity<.48})
 }
 return {stats,samples,found,bought,time:found?seconds/found:0,margin}
}
const css=`<style>
#eye{--ink:#133f37;--muted:#54716b;--line:#dae5df;color:var(--ink)}
#eye .eyeHero{background:#103f39;color:white;border-radius:22px;padding:clamp(20px,4vw,42px)}
#eye .eyeHero small{color:#c9ee96}
#eye .eyeHero h1{font-size:clamp(32px,4vw,50px);margin:12px 0}
#eye .eyeHero p{max-width:68ch}
#eye .eyeAction{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin:12px 0}
#eye .eyeAction button{font-size:14px;padding:9px 12px}
#eye .eyebench{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(0,1fr);gap:18px;align-items:start}
#eye .eyePanel{background:#f0f6f1;border-radius:14px;border:1px solid var(--line);padding:14px;min-width:0}
#eye .eyePanel small{color:var(--muted);letter-spacing:0}
#eye .eyePanel h3{font-size:20px}
#eye .eyeFixture{background:linear-gradient(90deg,#e1dfd6,#f5f4ec 5%,#eeeae2 98%);border:6px solid #73867c;border-top:15px solid #27594e;border-bottom:13px solid #53675c;border-radius:9px;position:relative;padding:5px;min-width:0;box-shadow:0 10px 18px #0a312018}
#eye .eRow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:9px 5px 6px;position:relative;border-bottom:7px solid #aaa597;box-shadow:0 4px 5px #5b574628;background:linear-gradient(180deg,#d6d8d0,#faf8ef 65%)}
#eye .eRow:last-of-type{border-bottom:0}
#eye .rowLabel{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:bold;color:#36524a;text-transform:uppercase;letter-spacing:.04em;gap:4px}
#eye .rowLabel span{font-size:11px;font-weight:700;color:#36524a}
#eye button.skuEye{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:4px 1px 5px;margin:0;background:#ffffff4d;border:1px solid #dddcd4;border-radius:5px;cursor:pointer;min-width:0;height:auto;gap:2px;position:relative;overflow:hidden;color:#153e37;line-height:1.15}
#eye button.skuEye:hover,#eye button.skuEye[aria-pressed=true]{outline:2px solid #1d6b54;outline-offset:-2px;background:#fff}
#eye .packWrap{height:88px;width:100%;position:relative;display:flex;justify-content:center;align-items:flex-end;gap:4px;isolation:isolate}
#eye .pack{height:70px;width:34px;background:linear-gradient(90deg,#cfdad9,#fff 22%,#fff 75%,#cbd4d1);border:1px solid #9caaa4;box-shadow:3px 2px 5px #4a4a4428;position:relative;border-radius:4px 4px 3px 3px;z-index:1;display:flex;flex-direction:column;justify-content:center;align-items:center}
#eye .packWrap .pack:nth-child(2){transform:scale(.88);transform-origin:bottom left;margin-left:-7px;opacity:.8;z-index:0}
#eye .pack b{font-size:9px;color:#244239;font-weight:800;line-height:1.1}
#eye .pack i{display:block;height:12px;width:100%;background:var(--pack);border-radius:0!important;margin:7px 0 3px}
#eye .pack span{font-size:7px;color:#304941;font-weight:800}
#eye .pack.p0{border-radius:8px 8px 5px 5px;height:66px}
#eye .pack.p0:before,#eye .pack.p3:before{content:"";position:absolute;bottom:100%;left:25%;width:50%;height:9px;background:#4f6860;border-radius:2px 2px 0 0}
#eye .pack.p1{height:47px;width:41px;border-radius:6px 6px 5px 5px}
#eye .pack.p1:before{content:"";height:10px;position:absolute;top:0;width:100%;background:var(--pack);border-radius:4px 4px 0 0}
#eye .pack.p2{height:74px;border-radius:5px 5px 12px 12px;background:linear-gradient(90deg,#e4dfc9,#fffceb 22%,#fff 68%,#e5dfce)}
#eye .pack.p2:after{content:"";position:absolute;top:100%;height:7px;width:60%;background:#b5a367;border-radius:1px}
#eye .pack.p2{margin-bottom:7px}
#eye .pack.p3{height:56px;width:29px;border-radius:7px;background:linear-gradient(90deg,#d3c5ab,#f7f1dc,#a48969)}
#eye .skuName{font-size:clamp(10px,1.35vw,13px);font-weight:800;min-height:2.2em;display:grid;place-items:center;text-align:center}
#eye .eyeBrand{font-size:10px;color:#476258;font-weight:600;display:block}#eye .skuPrice{font-size:11px;background:#f8f6df;border:1px solid #d5d2bb;border-radius:2px;padding:2px;font-weight:bold;white-space:nowrap}
#eye .heatBlob{position:absolute;inset:0;border-radius:50%;pointer-events:none;mix-blend-mode:multiply;z-index:3}
#eye .heatValue{position:absolute;top:2px;right:2px;z-index:4;background:#ffffffe8;border:1px solid #73867c;border-radius:8px;padding:2px 4px;font-size:10px;font-weight:bold}
#eye .traceLayer{position:absolute;inset:0;pointer-events:none;z-index:10;overflow:hidden}
#eye .traceDot{position:absolute;background:#163e36dd;border:2px solid white;color:white;font-size:11px;text-align:center;width:24px;height:24px;border-radius:50%;transform:translate(-50%,-50%);display:grid;place-items:center;box-shadow:0 0 0 2px #39c79e}
#eye .traceLine{height:3px;position:absolute;transform-origin:left center;background:#236e50b0}
#eye .heatLegend{height:7px;border-radius:6px;background:linear-gradient(90deg,#6ca8f2,#8bd9be,#f4d954,#ff973e,#e55247);margin:6px 0}
#eye .eyestats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}
#eye .eyestats div{background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px;font-size:13px}
#eye .eyestats b{font-size:22px;display:block;line-height:1.2}
#eye .tableEye{width:100%;border-collapse:collapse;font-size:14px;white-space:nowrap}
#eye .tableEye th,#eye .tableEye td{padding:9px 8px;border-bottom:1px solid var(--line);text-align:right}
#eye .tableEye td:first-child,#eye .tableEye th:first-child{text-align:left;white-space:normal}
#eye .eyeScroll{overflow-x:auto}
#eye .eyeSubtle{font-size:13px;color:var(--muted)}
#eye .eyeBars{display:grid;gap:5px;margin:10px 0}
#eye .eyeBar{height:9px;border-radius:6px;background:#dce8e1;overflow:hidden}
#eye .eyeBar div{height:100%;background:#23836a}
#eye .eyeQuestion{border-top:1px solid var(--line);padding-top:15px;margin-top:15px}
#eye .eyeQuestion label{font-size:16px}
#eye .eyeGood{color:#146147}
#eye .eyeTab[aria-pressed=true]{background:#176550;color:white}
#eye .eyeTab{background:#fff}
#eye .eyeCall{background:#edf5ef;padding:15px;border-left:4px solid #177454;border-radius:7px}
#eye .eyePrice{font-size:12px}
@media(max-width:720px){#eye .eyebench{grid-template-columns:1fr}#eye .packWrap{height:66px;transform:scale(.85);transform-origin:bottom center}#eye .eyeFixture{padding:2px;border-width:4px;border-top-width:12px}#eye .eRow{padding:4px;gap:3px}#eye .skuName{font-size:10px}}
@media(prefers-reduced-motion:reduce){#eye *{scroll-behavior:auto}}
</style>`
window.mirada=function(app){
 let mode='a',mission=2,view='heat',metric='seen',custom=B.slice(),selected=null,traceIndex=0,step=0,timer=null,played=false,sim,results,personal=false
 let notes='';try{notes=localStorage.getItem('eye102.notes')||''}catch{}
 app.innerHTML=css+`<div id="eye">
<div class="eyeHero"><small>LABORATORIO · DERMOCOSMÉTICA · CRUZ VERDE (CASO FICTICIO)</small><h1>Eye Tracking y tienda virtual</h1><h2>Encargo de gerencia</h2><p>Determina si organizar Dermocosmética por necesidad de compra ayuda al cliente a encontrar el producto y mejora el resultado comercial. Compara dos planogramas con los mismos 12 SKU. Presenta una recomendación a gerencia.</p></div>
<p><b>Simulación educativa.</b> No usa cámara ni mide tu mirada. Los resultados proceden de 100 compradores virtuales por escenario y una animación ilustrativa de sus fijaciones. Los nombres, productos y cifras son ficticios, sin datos internos de Cruz Verde.</p>
<div class="box9"><h3>1 · Entiende el estudio</h3><p><b>Fijación:</b> una pausa de la mirada en un punto. <b>Alcance visual:</b> personas que miraron el producto al menos una vez, entre todos los participantes. <b>Tiempo de atención:</b> segundos acumulados en el producto. <b>Primera fijación:</b> cuántos lo miraron primero. Mirar no demuestra intención de compra.</p>
<div class="eyeCall">Ejemplo con otras cifras. Si 100 compradores pasan por un lineal y 40 miran un protector, el alcance visual es 40 %. Si 20 compran, la conversión del grupo es 20 %. Si sabemos que esos 20 lo miraron, la conversión entre quienes lo miraron es 50 %. Usa siempre el denominador correcto.</div></div>
<div class="box9"><h3>2 · Experimenta con la exhibición</h3><label>Misión de compra<select id="eyeMission">${needs.map((x,i)=>'<option value="'+i+'" '+(i===2?'selected':'')+'>'+['Encontrar un limpiador facial','Encontrar una crema hidratante','Encontrar un protector solar facial','Encontrar un sérum antiedad'][i]+'</option>').join('')}</select></label>
<div class="eyeAction" id="eyeLayouts"></div>
<div class="eyeAction" id="eyeViews"></div>
<div class="eyebench"><div><div id="eyeShelf" class="eyeFixture"></div><div id="eyeControls"></div><div id="eyeLegend"></div></div><div class="eyePanel"><h3 id="eyePanelTitle">Lectura del producto</h3><div id="eyeDetail" aria-live="polite"></div><div class="eyeSubtle" id="eyeContext"></div></div></div></div>
<div class="box9"><h3>3 · Compara los resultados del estudio A/B</h3><p>En A las marcas están agrupadas. En B cada repisa está agrupada por necesidad. Conservamos los mismos compradores virtuales, SKU, precios y costos. Cambia la misión y observa si la organización mejora la búsqueda.</p><div class="eyeScroll"><table class="tableEye" id="eyeCompare"></table></div><h3>Encontraron el producto</h3><div id="eyeBars" class="eyeBars"></div><details><summary>¿Cómo se generan los datos?</summary><p>El modelo asigna más probabilidad de fijación a la altura de los ojos y las manos, y a una repisa señalizada con la necesidad buscada. Cada persona explora entre cuatro y siete posiciones como máximo y se detiene cuando reconoce un producto de su necesidad. Una probabilidad de compra fija se aplica a quienes lo encuentran. La muestra de 100 personas es reproducible. El tiempo medio de búsqueda considera únicamente a quienes encontraron un producto.</p><p>Las diferencias son hipótesis generadas por las reglas del ejercicio. En un estudio real hay que medirlas con participantes, consentimiento, condiciones comparables y equipo calibrado. La compra virtual no garantiza ventas físicas.</p></details></div>
<div class="box9"><h3>4 · Resuelve el encargo de gerencia</h3><p>Usa el cuadro A/B. Los ejercicios cambian con la misión seleccionada. Redondea al final a dos decimales y escribe números sin separadores de miles.</p><div id="eyeQuestions"></div>
<label>¿Qué acción es más sólida?<select id="eyeDecision"><option value="">Selecciona</option><option value="0">Implementar en todas las tiendas solo porque se mira más.</option><option value="1">Probar el mejor diseño bajo condiciones comparables y verificar búsqueda, ventas y margen.</option><option value="2">Eliminar todo producto que nadie miró primero.</option></select></label><button class="active9" id="eyeCheck">Evaluar decisión</button><output id="eyeFeedback"></output></div>
<div class="box9"><h3>5 · Lleva tu informe al comité</h3><p>Propón una acción, una cifra de atención, una cifra de conversión o rentabilidad, el responsable y la fecha de revisión. Anota una limitación del estudio. La señalización de un piloto cuesta $80.000 una vez; en el modelo se supone una compra por comprador, mismo precio y costo unitario, y no hay gastos adicionales ni canibalización.</p><label>Mi recomendación<textarea id="eyeNotes" rows="5" placeholder="Recomiendo… porque los datos muestran…"></textarea></label><div class="eyeAction"><button id="eyeDownload">Descargar datos para Excel</button><button id="eyeReport">Descargar informe</button></div><details><summary>Ver una respuesta posible de comité</summary><div id="eyeExample"></div></details></div>
<div class="eyeAction"><a href="#mirada">Construir mi planograma</a><a href="#flujo">Customer Flow · recorrido por tienda</a><a href="#niveles-13">Gestión de espacios</a><a href="#simulador-8">Planogramas y margen</a></div>
</div>`
 const root=document.getElementById('eye'),e=s=>document.getElementById('eye'+s),order=()=>mode==='a'?A:mode==='b'?B:custom,read=id=>sim.stats[id],tab=(label,value,which,key)=>'<button class="eyeTab" aria-pressed="'+(value===which)+'" data-'+key+'="'+value+'">'+label+'</button>'
 function stop(){clearTimeout(timer);timer=null;played=false}
 function controls(){
  e('Layouts').innerHTML=[['A · Por marca','a'],['B · Por necesidad','b'],['Mi planograma','custom']].map(([l,v])=>tab(l,v,mode,'layout')).join('')
  e('Views').innerHTML=[['Mapa de calor','heat'],['Recorrido de mirada','trace'],['Probar como comprador','shop']].map(([l,v])=>tab(l,v,view,'view')).join('')
  root.querySelectorAll('[data-layout]').forEach(b=>b.onclick=()=>{stop();mode=b.dataset.layout;selected=null;step=0;personal=false;render()})
  root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{stop();view=b.dataset.view;selected=null;step=0;personal=false;render()})
 }
 function pack(p){
 let color=['#76bfc0','#76b198','#e8bc45','#a58eb7'][p.k]
 let caps=['LIMPIEZA','HIDRATA','FPS 50','SÉRUM']
 return '<div class="packWrap">'+[0,1].map(()=>'<div class="pack p'+p.k+'" style="--pack:'+color+'"><b>'+p.brand+'</b><i></i><span>'+caps[p.k]+'</span></div>').join('')+'</div>'
 }
 function heat(x,max){
 let k=x/max;return k<.25?'#5498ed':k<.5?'#41c6a0':k<.7?'#e8d04a':k<.85?'#ef943d':'#e34a39'
 }
 function val(s){return metric==='seen'?s.seen:metric==='seconds'?s.seconds:s.first}
 function shelf(){
 const current=order(),max=metric==='seconds'?Math.max(1,...sim.stats.map(s=>s.seconds)):metric==='first'?100:100
 e('Shelf').innerHTML=current.reduce((rows,id,pos)=>{if(pos%3===0)rows.push([]);rows.at(-1).push(id);return rows},[]).map((ids,r)=>{
 const ps=ids.map(id=>products[id]),label=ps.every(p=>p.k===ps[0].k)?ps[0].need:ps.map(p=>p.brand).filter((x,i,a)=>a.indexOf(x)===i).join(' · ')
 return '<div class="eRow"><div class="rowLabel">'+levels[r]+'<span>'+label+'</span></div>'+ids.map(id=>{let p=products[id],v=val(read(id)),h=heat(v,max)
 return '<button class="skuEye" id="eyeSku'+id+'" data-sku="'+id+'" aria-pressed="'+(selected===id)+'" aria-label="'+p.brand+' '+p.name+' '+p.size+'">'+pack(p)+'<div class="skuName">'+p.name+'<span class="eyeBrand">'+p.brand+'</span></div><div class="skuPrice">'+money(p.price)+'</div>'+(view==='heat'?'<div class="heatBlob" style="background:radial-gradient(ellipse,'+h+'bf 0%,'+h+'66 45%,transparent 74%)"></div><div class="heatValue">'+fmt(v)+(metric==='seconds'?' s':' %')+'</div>':'')+'</button>'}).join('')+'</div>'}).join('')+'<div class="traceLayer" id="eyeTrace"></div>'
 root.querySelectorAll('[data-sku]').forEach(b=>b.onclick=()=>{let id=+b.dataset.sku
 if(view==='shop'){selected=id;personal=products[id].k===mission?'ok':'retry';paintSelected();detail();return}
 if(mode==='custom'&&view==='heat'&&selected!==null&&selected!==id){let x=custom.indexOf(selected),y=custom.indexOf(id);[custom[x],custom[y]]=[custom[y],custom[x]];stop();selected=null;step=0;render();return}
 selected=selected===id?null:id;paintSelected();detail()})
 }
 function paintSelected(){root.querySelectorAll('[data-sku]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.sku)===selected))}
 function detail(){
 let id=selected===null?order()[0]:selected,p=products[id],s=read(id)
 e('PanelTitle').textContent=view==='shop'?'Tu búsqueda':view==='trace'?'Fijaciones simuladas':'Lectura del producto'
 if(view==='shop'){
 e('Detail').innerHTML='<b>Busca '+needs[mission].toLowerCase()+'</b><p>Toca el envase que responde a la misión.</p>'+(personal?('<p class="eyeGood">'+(personal==='ok'?'✓ Encontraste un producto adecuado para la misión.':'Prueba de nuevo. Este producto pertenece a '+p.need+'.')+'</p><p>'+p.brand+' · '+p.name+' · '+money(p.price)+'</p>'):'<p>El mapa está oculto para que explores libremente.</p>')
 e('Context').textContent='Esta interacción es una tarea de búsqueda. No registra tus ojos ni se incorpora a la muestra ficticia.';return}
 if(view==='trace'){
 const sample=sim.samples[traceIndex],q=sample.trace[step-1]
 e('Detail').innerHTML='<b>Comprador virtual '+(traceIndex+1)+' de 100</b><div class="eyestats"><div>Fijación<b>'+step+' / '+sample.trace.length+'</b></div><div>Tiempo acumulado<b>'+fmt(q?.elapsed||0)+' s</b></div></div>'+(q?'<p>Observa '+products[q.id].brand+' · '+products[q.id].name+' durante '+fmt(q.dwell)+' s.</p>':'<p>Inicia para seguir la mirada.</p>')+(step===sample.trace.length?'<p><b>'+ (sample.selected!==null?'Encontró el producto. '+(sample.paid?'Simuló una compra.':'No simuló una compra.'):'Terminó la búsqueda sin reconocer el producto.')+'</b></p>':'')
 e('Context').textContent='El círculo muestra una fijación en el centro esquemático del producto. Las líneas conectan la secuencia de atención.';return}
 e('Detail').innerHTML='<small>'+p.brand+' · '+p.need+'</small><h3>'+p.name+'</h3><p>'+p.size+' · '+money(p.price)+'</p><div class="eyestats"><div>Miraron<b>'+s.seen+' %</b></div><div>Primero<b>'+s.first+' %</b></div><div>Tiempo total<b>'+fmt(s.seconds)+' s</b></div><div>Compras virtuales<b>'+s.bought+'</b></div></div><p>'+ (s.seen?'De '+s.seen+' personas que miraron esta referencia, '+s.bought+' simularon una compra ('+fmt(100*s.bought/s.seen)+' %).':'Ninguna persona la miró en esta muestra.')+'</p>'
 e('Context').textContent=mode==='custom'?'Selecciona un producto y luego otro para intercambiar sus posiciones. Se actualizan los datos con el mismo modelo.':'Selecciona cualquier producto del lineal para examinar su alcance y tiempo de atención. Para moverlo, abre Mi planograma en la vista Mapa de calor.'
 }
 function traceDraw(){
 let layer=e('Trace');if(!layer||view!=='trace')return
 let box=e('Shelf').getBoundingClientRect(),pts=sim.samples[traceIndex].trace.slice(0,step).map(q=>{let b=e('Sku'+q.id).getBoundingClientRect();return [b.left+b.width/2-box.left,b.top+b.height*.38-box.top]})
 layer.innerHTML=pts.map(([x,y],i)=>{let l='';if(i){let [px,py]=pts[i-1],dx=x-px,dy=y-py;l='<div class="traceLine" style="left:'+px+'px;top:'+py+'px;width:'+Math.hypot(dx,dy)+'px;transform:rotate('+Math.atan2(dy,dx)+'rad)"></div>'}return l+'<div class="traceDot" style="left:'+x+'px;top:'+y+'px">'+(i+1)+'</div>'}).join('')
 detail()
 }
 function tick(){
 if(!root.isConnected){stop();return}
 let len=sim.samples[traceIndex].trace.length
 if(step>=len){stop();e('Play').textContent='▶ Repetir';return}
 step++;traceDraw();if(played)timer=setTimeout(tick,Math.max(400,sim.samples[traceIndex].trace[step-1].dwell*1000))
 }
 function panelControls(){
 let html='',legend=''
 if(view==='heat'){
 html='<label>Indicador del mapa<select id="eyeMetric"><option value="seen">Personas que miraron</option><option value="seconds">Segundos acumulados</option><option value="first">Primera fijación</option></select></label>'
 legend='<div class="heatLegend"></div><div class="eyeSubtle">Azul = atención baja · Verde y amarillo = intermedia · Naranja y rojo = alta. '+(metric==='seconds'?'En esta vista los segundos se comparan con el máximo del diseño seleccionado.':'Escala fija de 0 a 100 % de participantes.')+'</div>'
 }else if(view==='trace'){
 html='<div class="eyeAction"><button id="eyePlay" class="active9">▶ Reproducir</button><button id="eyeNext">Siguiente fijación</button><button id="eyeReset">Reiniciar</button><button id="eyeSample">Otro comprador</button></div>'
 legend='<div class="eyeSubtle">Trazo de un comprador simulado. Puedes pausar y observar cada fijación.</div>'
 }else{html='<div class="eyeAction"><button id="eyeAgain">Repetir búsqueda</button></div>';legend='<div class="eyeSubtle">Toca un producto. Esta vista es una práctica individual de búsqueda sin mapa de calor.</div>'}
 if(mode==='custom'&&view==='heat')html+='<div class="eyeAction"><button id="eyeCopyA">Copiar diseño A</button><button id="eyeCopyB">Copiar diseño B</button></div><small>Elige dos productos para intercambiar sus posiciones.</small>'
 e('Controls').innerHTML=html;e('Legend').innerHTML=legend
 if(view==='heat'){e('Metric').value=metric;e('Metric').onchange=()=>{metric=e('Metric').value;render()}}
 if(view==='trace'){
 e('Play').onclick=()=>{if(played){stop();e('Play').textContent='▶ Continuar';return}if(step>=sim.samples[traceIndex].trace.length)step=0;played=true;e('Play').textContent='Ⅱ Pausar';tick()}
 e('Next').onclick=()=>{stop();e('Play').textContent='▶ Reproducir';if(step<sim.samples[traceIndex].trace.length){step++;traceDraw()}}
 e('Reset').onclick=()=>{stop();step=0;traceDraw();e('Play').textContent='▶ Reproducir'}
 e('Sample').onclick=()=>{stop();step=0;traceIndex=(traceIndex+1)%100;traceDraw();e('Play').textContent='▶ Reproducir'}
 }
 if(view==='shop')e('Again').onclick=()=>{personal=false;selected=null;shelf();detail()}
 if(mode==='custom'&&view==='heat'){e('CopyA').onclick=()=>{custom=A.slice();selected=null;render()};e('CopyB').onclick=()=>{custom=B.slice();selected=null;render()}}
 }
 function comparison(){
 const [a,b,c]=results,delta=x=>x.margin-a.margin-setup
 let rows=[['Participantes',100,100,100],['Encontraron (%)',a.found,b.found,c.found],['Tiempo medio si encontraron (s)',a.time,b.time,c.time],['Compras virtuales (%)',a.bought,b.bought,c.bought],['Margen bruto COP',a.margin,b.margin,c.margin],['Gasto de cambio COP',0,setup,setup],['Aporte vs. A COP',0,delta(b),delta(c)]]
 e('Compare').innerHTML='<thead><tr><th>Indicador</th><th>A · Marca</th><th>B · Necesidad</th><th>Tu diseño</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,i)=>'<td>'+(i?fmt(v):v)+'</td>').join('')+'</tr>').join('')+'</tbody>'
 e('Bars').innerHTML=results.map((x,i)=>['A · Marca','B · Necesidad','Tu diseño'][i]+' · '+x.found+' %<div class="eyeBar"><div style="width:'+x.found+'%"></div></div>').join('')
 e('Example').textContent='En la misión seleccionada, el plan A permite encontrar el producto a '+a.found+' de 100 personas y B a '+b.found+'. La diferencia de compras virtuales es '+fmt(b.bought-a.bought)+' puntos porcentuales. El aporte estimado de B después de $80.000 es '+money(delta(b))+'. '+(delta(b)>0?'Probaría B en una tienda y la compararía con otra similar.':'Revisaría el costo del cambio o un diseño alternativo antes de ampliar.')+' Operaciones validaría la ubicación y el CATMAN mediría los resultados después de una semana.'
 }
 function questions(){
 const [a,b]=results,sku=products[mission],s=b.stats[sku.id]
 const qs=[
 ['Alcance visual','En B, ¿qué porcentaje miró '+sku.brand+' · '+sku.name+'? Pulsa el producto en el mapa de calor B.',s.seen,s.seen+' ÷ 100 × 100 = '+s.seen+' %. Cuenta personas únicas aunque miren más de una vez.'],
 ['Facilidad de búsqueda','¿Cuántos puntos porcentuales cambia la proporción que encuentra el artículo de A a B?',b.found-a.found,b.found+' − '+a.found+' = '+(b.found-a.found)+' puntos porcentuales.'],
 ['Conversión virtual','¿Qué porcentaje de los 100 participantes realiza una compra virtual en B?',b.bought,b.bought+' ÷ 100 × 100 = '+b.bought+' %.'],
 ['Rentabilidad','¿Cuál es el aporte adicional en COP de B frente a A después de pagar $80.000?',b.margin-a.margin-setup,fmt(b.margin)+' − '+fmt(a.margin)+' − 80.000 = '+fmt(b.margin-a.margin-setup)+' COP. El resultado es potencial, no una venta realizada.']]
 e('Questions').innerHTML=qs.map(([t,q],i)=>'<div class="eyeQuestion"><b>'+(i+1)+' · '+t+'</b><label>'+q+'<input id="eyeAnswer'+i+'" inputmode="decimal" placeholder="Tu respuesta"></label><button id="eyeGrade'+i+'">Validar</button> <button id="eyeHint'+i+'">Ver cálculo</button><output id="eyeOut'+i+'" role="status"></output></div>').join('')
 qs.forEach((q,i)=>{let show=()=>e('Out'+i).textContent=q[3]
 e('Hint'+i).onclick=show;e('Grade'+i).onclick=()=>{let v=e('Answer'+i).value.trim().replace(',','.');e('Out'+i).textContent=!/^[+-]?\d+(\.\d+)?$/.test(v)?'Escribe un número válido.':(Math.abs(+v-q[2])<=.005?'✓ Correcto. ':'Revisa el cálculo. ')+q[3]}
 e('Answer'+i).oninput=()=>e('Out'+i).textContent=''
 })
 }
 let lastMission=-1
 function render(){
 stop();results=[simulate(A,mission),simulate(B,mission),simulate(custom,mission)];sim=results[mode==='a'?0:mode==='b'?1:2];controls();shelf();panelControls();detail();comparison();if(lastMission!==mission){questions();lastMission=mission}
 if(view==='trace')traceDraw()
 }
 e('Mission').onchange=()=>{mission=+e('Mission').value;step=0;selected=null;personal=false;e('Decision').value='';e('Feedback').textContent='';render()}
 e('Check').onclick=()=>e('Feedback').textContent=e('Decision').value==='1'?'✓ Correcto. Una prueba controlada en tienda debe confirmar las hipótesis de atención y compra.':e('Decision').value===''?'Selecciona una acción.':'Revisa. Más miradas no implican más compras o margen.'
 e('Notes').value=notes;e('Notes').oninput=()=>{notes=e('Notes').value;try{localStorage.setItem('eye102.notes',notes)}catch{}}
 function file(name,data){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+data],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 e('Download').onclick=()=>{let rows=[['Diseño','Misión','Producto','Marca','Necesidad','Altura','Precio COP','Costo COP','Miraron de 100','Primera fijación de 100','Segundos de atención','Compras virtuales'],...['A','B','Personal'].flatMap((z,i)=>[A,B,custom][i].map((id,pos)=>{let p=products[id],s=results[i].stats[id];return [z,needs[mission],p.name,p.brand,p.need,levels[Math.floor(pos/3)],p.price,p.cost,s.seen,s.first,s.seconds.toFixed(2).replace('.',','),s.bought]}))];file('Eye-Tracking-Datos.csv',rows.map(r=>r.join(';')).join('\r\n'))}
 e('Report').onclick=()=>file('Eye-Tracking-Comite.txt','Caso simulado · Cruz Verde · Dermocosmética\nMisión: '+needs[mission]+'\n'+results.map((r,i)=>['A','B','Mi diseño'][i]+' · Encontraron '+r.found+' % · Compras '+r.bought+' % · Margen '+money(r.margin)+' · Aporte vs A '+money(i?r.margin-results[0].margin-setup:0)).join('\n')+'\nMi diseño: '+custom.map(id=>products[id].brand+' '+products[id].need).join(' | ')+'\n\nMi recomendación\n'+notes+'\n\nSimulación sin seguimiento ocular real.')
 const resize=()=>{if(view==='trace'&&root.isConnected)traceDraw()};window.addEventListener('resize',resize)
 render()
 return ()=>{stop();window.removeEventListener('resize',resize)}
}
})()
