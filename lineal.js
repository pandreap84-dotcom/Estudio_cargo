(()=>{
'use strict'
const names=['Dermocosmética','Belleza','Cuidado personal','Cuidado capilar','Cuidado bucal']
const catalogs=[
[['Protector facial FPS 50','50 ml',79000,28,'tube'],['Sérum facial','30 ml',68000,45,'drop'],['Crema hidratante','50 ml',61000,35,'jar'],['Limpiador facial','200 ml',42000,32,'bottle'],['Hidratante corporal','250 ml',53000,32,'bottle'],['Kit solar de viaje','2 minis',49000,36,'box'],['Bálsamo labial','4 g',17000,38,'tube'],['Contorno de ojos','15 ml',72000,42,'tube']],
[['Base de maquillaje','30 ml',44000,30,'bottle'],['Labial mate · lanzamiento','4 g',35000,47,'lip'],['Pestañina','10 ml',32000,35,'lip'],['Corrector','6 ml',26000,34,'tube'],['Polvo compacto','9 g',33000,33,'jar'],['Estuche de regalo','3 piezas',65000,39,'box'],['Esponja aplicadora','1 und.',13000,42,'box'],['Rubor en crema','10 g',39000,43,'jar']],
[['Desodorante','50 ml',21000,28,'bottle'],['Crema corporal perfumada','200 ml',33000,46,'tube'],['Jabón líquido','250 ml',16000,32,'bottle'],['Gel de ducha','300 ml',23000,35,'bottle'],['Toallas femeninas','10 und.',12500,30,'box'],['Kit de aseo para viaje','3 minis',29000,36,'box'],['Pañuelos de bolsillo','10 und.',6000,40,'box'],['Loción corporal premium','200 ml',42000,44,'bottle']],
[['Champú anticaspa','400 ml',29000,28,'bottle'],['Mascarilla capilar premium','250 ml',45000,46,'jar'],['Champú hidratante','400 ml',24000,34,'bottle'],['Acondicionador','350 ml',23500,36,'bottle'],['Crema para peinar','200 ml',20000,32,'tube'],['Kit capilar de viaje','2 minis',30000,38,'box'],['Peine desenredante','1 und.',12000,40,'box'],['Aceite capilar','50 ml',35000,43,'drop']],
[['Crema dental encías','100 ml',23000,28,'tube'],['Crema dental premium','90 ml',26000,46,'tube'],['Cepillo suave','1 und.',15000,35,'brush'],['Crema dental diaria','100 ml',13000,32,'tube'],['Enjuague bucal','250 ml',23000,34,'bottle'],['Kit oral de viaje','2 piezas',22000,37,'box'],['Seda dental','50 m',10500,41,'box'],['Cepillo eléctrico básico','1 und.',69000,39,'brush']]
]
const roles=['Destino','Motivacional','Rutina','Rutina','Rutina','Estacional','Conveniencia','Motivacional']
const brandNames=['Alba','Verde','Brisa','Cima','Brisa','Alba','Cima','Verde']
const palette=['#369e95','#a565a0','#436e9e','#d69752','#7f9b52','#e2ad41','#c46c76','#7d7fa9']
// planned purchases, attraction coefficient, probability of additional purchase on exposure,
// upper demand, monthly inventory, monthly units supported by one facing with fixed restocking.
const profiles=[
[170,.84,.10,250,280,150],[18,.72,.26,190,205,100],[145,.77,.13,240,260,140],[100,.73,.13,200,220,128],[88,.65,.14,170,185,100],[20,.70,.16,115,130,80],[14,.55,.13,110,120,72],[24,.80,.19,150,165,90]]
const levels=[{name:'Superior',temp:'Visibilidad baja',v:.34,a:.76,color:'#dce8f4'},{name:'Ojos',temp:'Visibilidad alta',v:.83,a:.96,color:'#f5cbc4'},{name:'Manos',temp:'Acceso fácil',v:.68,a:1,color:'#f6e2aa'},{name:'Inferior',temp:'Visibilidad baja',v:.27,a:.83,color:'#dce8f4'}]
const nvisits=1000,setup=80000,essential=[0,2,3,4]
const sum=a=>a.reduce((n,x)=>n+x,0),fmt=x=>Number(x).toLocaleString('es-CO',{maximumFractionDigits:2}),cash=x=>'$'+fmt(x),signed=x=>(x>=0?'+':'−')+cash(Math.abs(x))
const width=l=>l===2?3:2
function getProducts(c){return catalogs[c].map(([name,size,price,rate,shape],id)=>{
 let [planned,appeal,convert,demand,stock,capacity]=profiles[id]
 const cost=Math.round(price*(100-rate)/100)
 return {id,name,size,price,cost,rate,shape,planned,appeal,convert,demand,stock,capacity,role:roles[id],brand:brandNames[id],color:palette[id]}
})}
function baseline(l){return l===2?[3,5,3,0,2,0,4,7,2,1,6,4]:[3,5,0,2,4,7,1,6]}
function calculate(cat,l,layout){
 const p=getProducts(cat),cols=width(l)
 let rows=p.map((z,id)=>{
 let places=layout.map((k,i)=>k===id?Math.floor(i/cols):-1).filter(r=>r>=0)
 let reach=places.length?Math.round(nvisits*(1-places.reduce((a,r)=>a*(1-levels[r].v*z.appeal),1))):0
 let access=places.length?Math.max(...places.map(r=>levels[r].a)):0
 let expected=z.planned*access+(nvisits-z.planned)/nvisits*reach*z.convert
 let units=Math.min(z.demand,z.stock,Math.round(expected),l===2?places.length*z.capacity:Infinity)
 let margin=units*(z.price-z.cost)
 return {id,reach,units,sales:units*z.price,margin,places,att:reach/nvisits*100,facings:places.length}
 })
 return {rows,units:sum(rows.map(x=>x.units)),sales:sum(rows.map(x=>x.sales)),margin:sum(rows.map(x=>x.margin)),core:sum(essential.map(i=>rows[i].units))}
}
function metrics(cat,l,order){
 const orig=baseline(l),before=calculate(cat,l,orig),after=calculate(cat,l,order),p=getProducts(cat)
 const changed=order.some((v,i)=>v!==orig[i]),fee=l===2&&changed?setup:0,delta=after.margin-before.margin-fee
 const access=[0,2].every(k=>after.rows[k].places.some(r=>r===1||r===2))
 const coverage=essential.every(i=>after.rows[i].facings>0)
 const targetUp=after.rows[1].att>before.rows[1].att
 const basic=[['Mejorar la atención de '+p[1].name,targetUp,'Compara el porcentaje de personas que lo miran en ambos diseños.'],['Conservar el producto destino y la rutina clave en ojos o manos',access,'Mantén '+p[0].name+' y '+p[2].name+' fáciles de alcanzar.'],['Mantener los ocho productos',after.rows.every(r=>r.facings>0),'Todos deben conservar al menos un frente.']]
 const commercial=[['Incrementar el margen bruto total',delta>0,'Compara el margen de toda la categoría, no solo el producto movido.'],['Conservar al menos 90 % de las unidades de destino y rutina',after.core>=before.core*.9,'La demanda planificada sigue siendo prioritaria.'],['Mantener el surtido básico',coverage,'No retires los cuatro SKU esenciales.']]
 let checks=l===0?basic:l===1?commercial.map((x,i)=>i===2?['Mantener los ocho productos',after.rows.every(r=>r.facings>0),'Todos deben conservar al menos un frente.']:x):[['Lograr margen incremental positivo después del gasto',delta>0,'El cambio cuesta $80.000 una vez. Evalúa el resultado neto.'],commercial[1],commercial[2],['Mejorar la atención del producto estratégico',targetUp,'La gerencia quiere facilitar el descubrimiento de '+p[1].name+'.']]
 return {before,after,fee,delta,checks}
}
function suggestion(cat,l,order){
 // finite local improvement, prioritizing management requirements; not a proof of global optimum
 const score=o=>{let r=metrics(cat,l,o);return r.checks.filter(x=>x[1]).length*1e9+r.delta}
 let best=order.slice(),bestScore=score(best)
 for(let run=0;run<8;run++){
  let next=best,ns=bestScore
  for(let i=0;i<best.length;i++){
   for(let j=i+1;j<best.length;j++){
    if(best[i]===best[j])continue
    let z=best.slice();[z[i],z[j]]=[z[j],z[i]];let s=score(z);if(s>ns){ns=s;next=z}
   }
   if(l===2)for(let k=0;k<8;k++){
    if(best[i]===k)continue
    let z=best.slice();z[i]=k;if(essential.some(id=>!z.includes(id)))continue
    let s=score(z);if(s>ns){ns=s;next=z}
   }
  }
  if(ns<=bestScore)break
  best=next;bestScore=ns
 }
 return best
}
const css=`<style>
#lp{--green:#15634f;--dark:#163f36;--line:#d8e5dc;--soft:#f0f6f1}
#lp .lpHero{background:#103f39;color:white;padding:clamp(18px,4vw,38px);border-radius:20px}
#lp .lpHero h1{font-size:clamp(29px,5vw,46px);margin:10px 0}#lp .lpHero small{color:#d3efaa}
#lp .lpHero h2{font-size:24px;color:white}#lp .lpHero p{max-width:72ch}
#lp .lpActions{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin:10px 0}
#lp .lpActions button{font-size:14px;padding:9px 12px}#lp .lpActions button[aria-pressed=true]{background:#176550;color:white}
#lp .lpGrid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:16px;align-items:start}
#lp .lpSmall{font-size:13px;color:#547068}
#lp .lpPanel{padding:14px;background:#f0f6f1;border:1px solid var(--line);border-radius:14px;min-width:0}
#lp .lpPanel h3{font-size:19px;margin:0 0 10px}
#lp .lpScroll{overflow:auto}
#lp table{border-collapse:collapse;width:100%;font-size:13px}
#lp th,#lp td{padding:10px 8px;border-bottom:1px solid var(--line);text-align:right;white-space:nowrap}
#lp th:first-child,#lp td:first-child{text-align:left;white-space:normal;min-width:145px}
#lp th{background:#e2eee5;color:#20493b}
#lp .lpTable tr:hover{background:#f0f7ef}
#lp .lpProduct{display:flex;align-items:center;gap:8px}
#lp .lpTable button{font-size:12px;padding:5px;white-space:normal;text-align:left;background:#fff}
#lp .lpRole{display:inline-block;border-radius:7px;padding:3px 6px;background:#e7efe7;font-size:11px;color:#294b3d}
#lp .fixture{background:#526b60;border:5px solid #526b60;border-top:15px solid #28564b;border-radius:9px;padding:4px;box-shadow:0 9px 14px #1f47301c}
#lp .lpRow{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:5px;padding:6px 5px 7px;background:linear-gradient(180deg,#d9ddd5,#f8f5e9 80%);border-bottom:8px solid #9f9888}
#lp .lpShelfLabel{grid-column:1/-1;display:flex;justify-content:space-between;gap:8px;padding:5px 7px;border-radius:5px;font-size:12px;font-weight:750;color:#203e39}
#lp button.lpSlot{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;min-width:0;padding:5px 4px;border-radius:6px;border:1px solid #c9c8be;background:#ffffff80;position:relative;cursor:grab;line-height:1.2;overflow:hidden;color:#153e36}
#lp .lpSlot[aria-pressed=true],#lp .lpTable button[aria-pressed=true]{outline:3px solid #17785a;outline-offset:-3px}
#lp .lpSlot.dropReady{outline:3px dashed #216b4f;outline-offset:-3px;background:#eaffd4}
#lp .lpSlot:focus-visible{outline:3px solid #17785a}
#lp .lpPackWrap{display:flex;align-items:flex-end;justify-content:center;height:82px;width:100%;flex:0 0 auto;padding:5px 0;position:relative;isolation:isolate}
#lp .lpPack{display:flex;align-items:center;justify-content:center;flex-direction:column;flex:0 0 auto;width:38px;height:58px;border:1px solid #a4aca6;border-radius:7px;background:linear-gradient(90deg,#d3d8d2,#fff 25%,#fff 65%,#cfd5d1);position:relative;box-shadow:2px 2px 4px #4d554438;z-index:1}
#lp .lpPack b{font-size:9px;font-weight:800;color:#244438}#lp .lpPack i{display:block;background:var(--pack);width:100%;margin:5px 0 2px;height:13px;border-radius:0;padding:0}#lp .lpPack em{font-size:7px;color:#365044;font-style:normal}
#lp .lpPack:nth-child(2){transform:scale(.88);transform-origin:bottom left;opacity:.9;margin-left:-4px;z-index:0}
#lp .lpPack.bottle{height:62px;border-radius:8px 8px 4px 4px}
#lp .lpPack.bottle::before,#lp .lpPack.drop::before{content:"";position:absolute;bottom:100%;width:55%;height:9px;background:#526f64;border-radius:2px 2px 0 0}
#lp .lpPack.drop{height:55px;width:31px;background:linear-gradient(90deg,#cbb791,#fff6d9,#c5a785)}
#lp .lpPack.tube{height:67px;width:35px;border-radius:3px 3px 11px 11px;margin-bottom:5px}
#lp .lpPack.tube::after{content:"";position:absolute;top:100%;height:6px;width:60%;background:var(--pack);border-radius:2px}
#lp .lpPack.jar{height:42px;width:45px;border-radius:5px}#lp .lpPack.jar::before{content:"";position:absolute;top:0;height:10px;width:100%;background:var(--pack);border-radius:4px 4px 0 0}
#lp .lpPack.lip{width:24px;height:63px;background:linear-gradient(90deg,#c3c1bb,#fffbf7,#c3c1bb);border-radius:4px}#lp .lpPack.lip::before{content:"";position:absolute;top:0;width:100%;height:19px;background:var(--pack);border-radius:3px}
#lp .lpPack.brush{width:26px;height:70px;border-radius:12px 12px 3px 3px}
#lp .lpPack.box{height:62px;border-radius:2px}
#lp .lpSkuName{font-size:clamp(11px,1.4vw,14px);font-weight:750;min-height:2.25em;display:grid;place-items:center;text-align:center}
#lp .lpPrice{font-size:11px;background:#fcf7db;border:1px solid #d8cfaa;border-radius:3px;padding:2px 4px;font-weight:bold}
#lp .lpHeat{position:absolute;inset:0;pointer-events:none;border-radius:8px;mix-blend-mode:multiply;z-index:2}
#lp .lpHeatMetric{position:absolute;top:4px;right:4px;background:#fffffff0;color:#203c33;font-size:10px;font-weight:bold;padding:2px 4px;border-radius:7px;z-index:3;border:1px solid #a9bdb0}
#lp .lpMsg{background:#edf5ed;border-left:4px solid #217b53;padding:11px;border-radius:7px;font-size:14px;min-height:42px}
#lp .lpStats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:8px;margin:10px 0}
#lp .lpStat{border:1px solid var(--line);border-radius:11px;background:white;padding:12px}
#lp .lpStat b{font-size:clamp(17px,2.5vw,24px);display:block;overflow-wrap:anywhere}
#lp .lpGood{color:#196341}#lp .lpBad{color:#9f4635}
#lp .lpCheck{border-bottom:1px solid var(--line);padding:9px 0}
#lp .lpBar{height:8px;background:#dce5dd;border-radius:5px;overflow:hidden}
#lp .lpBar span{display:block;height:100%;background:#23866c;transition:width .25s}
#lp .lpRow:last-child{border-bottom:0}
#lp .lpDecor{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:4px}
#lp .lpQuiz{padding:10px 0;border-top:1px solid var(--line)}
#lp .lpQuiz label{font-size:15px}
#lp .lpSource{font-size:12px;color:#547068}
#lp .lpPin{position:sticky;top:8px}
#lp .lpPalette{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:6px 0 14px}
#lp .lpPalette button{border:1px solid #c8d8cf;background:white;color:#21473d;text-align:left;font-size:12px;line-height:1.25;padding:8px;min-width:0;cursor:grab}
#lp .lpPalette button[aria-pressed="true"]{outline:2px solid #0d6b54;background:#d8f2e1}
@media(max-width:760px){#lp .lpGrid{grid-template-columns:1fr}#lp .lpPin{position:static}#lp .lpSkuName{font-size:11px}#lp .lpPackWrap{height:73px}#lp .lpPack{transform:scale(.88);transform-origin:center bottom}#lp .lpPack:nth-child(2){transform:scale(.75);transform-origin:bottom left}#lp .lpHero p{font-size:16px}#lp .lpTable th,#lp .lpTable td{padding:8px 6px}}
</style>`
window.lineal=function(app){
 let cat=0,level=0,layout=baseline(0),selected=null,heat=true,hasRun=false,sort='normal',notice='',drag=null
 let saved={}
 try{saved=JSON.parse(localStorage.getItem('lineal103')||'{}')||{}}catch{}
 function persist(){try{localStorage.setItem('lineal103',JSON.stringify(saved))}catch{}}
 function key(){return cat+'-'+level}
 function recover(){let s=saved[key()]?.order;layout=Array.isArray(s)&&s.length===baseline(level).length&&s.every(x=>Number.isInteger(x)&&x>=0&&x<8)?s.slice():baseline(level);selected=null;notice='';hasRun=false}
 function storeLayout(){saved[key()]={...saved[key()],order:layout.slice()};persist()}
 app.innerHTML=css+`<div id="lp"><div class="lpHero"><small>ACADEMIA CATMAN · GESTIÓN DE ESPACIOS</small><h1>Construye tu planograma</h1><p>Practica Eye Tracking y gestión de lineales como CATMAN en una droguería Cruz Verde simulada. Lee el encargo de gerencia, analiza los indicadores y mueve productos. Después simula el efecto comercial de tu diseño.</p><a href="#mirada-estudio">Ver estudio A/B de Eye Tracking</a></div>
<p>Ejercicios con productos y marcas ficticias. Las cifras son simuladas en COP y no corresponden a Cruz Verde. No se usa cámara ni se mide tu mirada.</p>
<div class="box9"><h2>Elige tu caso</h2><div class="grid9"><label>Categoría<select id="lpCat">${names.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')}</select></label><label>Nivel<select id="lpLevel"><option value="0">Básico · Visibilidad y roles</option><option value="1">Intermedio · Rentabilidad comercial</option><option value="2">Avanzado · Frentes y rentabilidad</option></select></label></div><div id="lpBrief" class="lpMsg"></div><p id="lpProgress" class="lpSmall"></p></div>
<div class="box9"><h2>1 · Revisa los datos recibidos</h2><p>Antes de mover productos, mira el margen, el rol, las ventas y el porcentaje de los 1.000 visitantes de categoría que se estima miraron cada producto en el planograma inicial. Selecciona o arrastra un producto del listado para trabajar con él.</p><label>Ordenar datos<select id="lpSort"><option value="normal">Orden original</option><option value="att">Menor atención primero</option><option value="margin">Mayor margen % primero</option><option value="sales">Mayor venta primero</option><option value="units">Más unidades vendidas primero</option></select></label><div class="lpScroll"><table id="lpData" class="lpTable"></table></div><details><summary>Ejemplo para interpretar las cifras</summary><p>Imagina que un sérum se vende a $40.000 y cuesta $28.000. Su margen bruto unitario es $12.000. Si el 15 % de 1.000 visitantes lo mira, son 150 personas; no 150 ventas. La baja atención puede sugerir que vale la pena probar una ubicación más visible, especialmente si el producto tiene potencial comercial.</p></details></div>
<div class="box9"><h2>2 · Mueve los productos</h2><p id="lpHow"></p><div class="lpActions"><button id="lpHeat" aria-pressed="true">Mapa de calor activado</button><button id="lpReset">Restaurar planograma inicial</button><button id="lpUndo">Deshacer último movimiento</button></div>
<div class="lpGrid"><div><div id="lpShelf" class="fixture"></div><p class="lpSmall">Mapa proyectado del alcance de cada posición: azul, baja visibilidad; amarillo, media; rojo, alta. El porcentaje encima del envase es la atención estimada en esa posición, no el total del SKU. En avanzado, un SKU puede tener varios frentes.</p></div><div class="lpPanel lpPin"><h3>Productos disponibles</h3><p class="lpSmall">Arrastra desde aquí o toca un producto y luego un espacio.</p><div id="lpPalette" class="lpPalette"></div><h3>Producto seleccionado</h3><div id="lpDetail"></div><div id="lpMoveMessage" class="lpMsg" role="status"></div><div class="lpActions"><button id="lpRun" class="active9">▶ Simular resultados</button></div><p class="lpSmall">Los productos desplazados también cuentan. El resultado se calcula sobre toda la categoría.</p></div></div></div>
<div id="lpResults" class="box9" hidden></div>
<div class="box9"><h2>4 · Sustenta tu decisión ante gerencia</h2><p>Después de simular, explica qué cambiaste, qué indicador mejoró, qué pasó con el margen de toda la categoría y cómo comprobarías la hipótesis en tienda.</p><label>Mi conclusión<textarea id="lpNote" rows="5" placeholder="Recomiendo ubicar… El resultado estimado… Validaría con…"></textarea></label><button id="lpExport">Descargar datos y conclusión para comité</button><details><summary>Conoce la lógica del modelo</summary><p>El modelo usa 1.000 visitantes de categoría al mes. La visibilidad base de cada altura es superior 34 %, ojos 83 %, manos 68 % e inferior 27 %. Son supuestos de enseñanza, no valores medidos. Cada producto tiene un atractivo, una demanda esperada, una probabilidad de compra adicional y una disponibilidad.</p><p>Atención única por SKU = 1.000 × [1 − producto de (1 − probabilidad de mirar cada frente)]. Cada probabilidad es visibilidad de la altura × atractivo del SKU. Las compras estimadas combinan demanda planificada ajustada por facilidad de acceso y compras adicionales de personas expuestas; se limitan por demanda e inventario. En nivel avanzado se añade la capacidad mensual por frente según un ritmo fijo de reposición. Las cifras se redondean a unidades enteras y se supone una unidad por comprador y SKU. Las compras de productos distintos pueden coincidir en una visita.</p><p>Margen bruto = unidades × (precio neto − costo neto). Comparamos ambos planogramas con los mismos supuestos. En avanzado descontamos $80.000 de implementación cuando hay cambios. No se modelan sustitución de marca, impuestos adicionales, promociones ni costos de operación. La proyección es una hipótesis para comprobar en tienda.</p></details></div>
<div class="lpActions"><a href="#mirada-estudio">Recorrido de mirada · Comparación A/B</a><a href="#flujo">Customer Flow</a><a href="#niveles-13">Módulo 13 · Gestión de espacios</a></div></div>`
 const e=id=>document.getElementById('lp'+id),root=e(''),undo=[]
 function message(t){notice=t;e('MoveMessage').textContent=t}
 function brief(){
 const p=getProducts(cat)
 const requests=[
 'Gerencia solicita dar más visibilidad a '+p[1].name+' sin perder el acceso fácil a '+p[0].name+' y '+p[2].name+'. Conserva los ocho SKU. Puedes intercambiar productos entre alturas.',
 'Gerencia solicita incrementar el margen bruto conjunto sin perder más del 10 % de las unidades proyectadas de los productos destino y rutina. Conserva las ocho referencias y evalúa qué producto gana y cuál cede visibilidad.',
 'Gerencia te concede 12 frentes y $80.000 de costo único por cambio. Busca un aporte incremental positivo, conservar las referencias esenciales, proteger al menos 90 % de las unidades de destino y rutina y mejorar la atención de '+p[1].name+'. Puedes asignar varios frentes a un SKU o retirar referencias no esenciales.']
 e('Brief').innerHTML='<b>Encargo de gerencia · Cruz Verde, Bogotá Norte (simulado)</b><p>'+requests[level]+'</p>'
 const count=Object.keys(saved).filter(x=>saved[x]?.passed).length
 e('Progress').textContent=count+' de 15 retos con objetivos alcanzados. Avance guardado en este navegador.'
 e('How').textContent=level===2?'Arrastra un envase a otra posición para intercambiarlo. Arrastra el producto de la tabla a un frente para asignarle esa posición (puede repetirse). En el celular selecciona el producto o envase y toca la posición. Conserva los cuatro SKU esenciales.':'Arrastra un envase encima de otro para intercambiarlos. También puedes seleccionar un producto de la tabla y tocar la posición deseada. En celular toca primero el envase que quieres mover y luego el destino. Cada SKU debe aparecer una sola vez.'
 e('Note').value=saved[key()]?.note||''
 }
 function pack(p){return '<div class="lpPackWrap">'+[0,1].map(()=>'<div class="lpPack '+p.shape+'" style="--pack:'+p.color+'"><b>'+p.brand+'</b><i></i><em>'+p.size+'</em></div>').join('')+'</div>'}
 function selectedId(){return selected?selected.from==='slot'?layout[selected.pos]:selected.id:null}
 function updateDetail(){
 let id=selectedId(),p=getProducts(cat),before=calculate(cat,level,baseline(level))
 if(id===null){e('Detail').innerHTML='<p>Elige una referencia para leer sus indicadores. Para empezar, busca el producto motivacional con baja atención en los datos.</p>';return}
 let z=p[id],v=before.rows[id]
 e('Detail').innerHTML='<span class="lpRole">'+z.role+'</span><h3>'+z.name+'</h3><div class="lpStats"><div class="lpStat">Margen bruto unitario<b>'+cash(z.price-z.cost)+'</b></div><div class="lpStat">Margen %<b>'+z.rate+' %</b></div><div class="lpStat">Atención inicial<b>'+fmt(v.att)+' %</b></div><div class="lpStat">Unidades iniciales<b>'+v.units+'</b></div></div><p>Precio neto '+cash(z.price)+' · Costo neto '+cash(z.cost)+'. '+(level===2?'Capacidad mensual por frente: '+z.capacity+' unidades. ':'')+(essential.includes(id)?'Referencia esencial del caso.':'Referencia de apoyo o crecimiento.')+'</p><p class="lpSmall">Toca un espacio de la estantería para '+(selected.from==='catalog'&&level===2?'asignar un frente a este SKU.':'intercambiar la posición del producto.')+'</p>'
 }
 function heatColor(v){return v<25?'#528ee2':v<45?'#e0d14d':v<60?'#f09b45':'#df6255'}
 function paint(){
 let p=getProducts(cat),cols=width(level)
 e('Shelf').style.setProperty('--cols',cols)
 e('Shelf').innerHTML=levels.map((r,k)=>'<div class="lpRow"><div class="lpShelfLabel" style="background:'+r.color+'"><b>'+r.name+'</b><span>'+r.temp+'</span></div>'+layout.slice(k*cols,(k+1)*cols).map((id,j)=>{
 let z=p[id],pos=k*cols+j,v=Math.round(r.v*z.appeal*100),h=heatColor(v),on=selected?.from==='slot'&&selected.pos===pos
 return '<button class="lpSlot" type="button" draggable="true" data-position="'+pos+'" aria-pressed="'+on+'" aria-label="'+r.name+', posición '+(j+1)+', '+z.name+'">'+pack(z)+'<div class="lpSkuName">'+z.name+'</div><div class="lpPrice">'+cash(z.price)+'</div>'+(heat?'<div class="lpHeat" style="background:radial-gradient(ellipse,'+h+'ad 0%,'+h+'56 46%,transparent 75%)"></div><span class="lpHeatMetric">'+v+' %</span>':'')+'</button>'
 }).join('')+'</div>').join('')
 let base=calculate(cat,level,baseline(level)),order=p.map(x=>x.id)
 if(sort==='att')order.sort((a,b)=>base.rows[a].att-base.rows[b].att)
 if(sort==='margin')order.sort((a,b)=>p[b].rate-p[a].rate)
 if(sort==='sales')order.sort((a,b)=>base.rows[b].sales-base.rows[a].sales)
 if(sort==='units')order.sort((a,b)=>base.rows[b].units-base.rows[a].units)
 e('Data').innerHTML='<thead><tr><th>Producto / rol</th><th>Unidades/mes</th><th>Venta COP</th><th>Margen %</th><th>Atención</th>'+(level===2?'<th>Capacidad/frente</th>':'')+'</tr></thead><tbody>'+order.map(i=>{
 let z=p[i],v=base.rows[i]
 return '<tr><td><button type="button" data-catalog="'+i+'" draggable="true" aria-pressed="'+(selected?.from==='catalog'&&selected.id===i)+'"><span class="lpDecor" style="background:'+z.color+'"></span><b>'+z.name+'</b> · '+z.size+'</button><br><span class="lpRole">'+z.role+(essential.includes(i)?' · Esencial':'')+'</span></td><td>'+v.units+'</td><td>'+cash(v.sales)+'</td><td>'+z.rate+' %</td><td>'+fmt(v.att)+' %</td>'+(level===2?'<td>'+z.capacity+'</td>':'')+'</tr>'}).join('')+'</tbody>'
 e('Palette').innerHTML=p.map(z=>'<button type="button" data-catalog="'+z.id+'" draggable="true" aria-pressed="'+(selected?.from==='catalog'&&selected.id===z.id)+'"><span class="lpDecor" style="background:'+z.color+'"></span>'+z.name+'</button>').join('')
 root.querySelectorAll('[data-catalog]').forEach(b=>{
 b.onclick=()=>{let val=+b.dataset.catalog;selected=selected?.from==='catalog'&&selected.id===val?null:{from:'catalog',id:val};syncSelection();updateDetail();message(selected?'Seleccionaste '+p[val].name+'. Toca la posición donde quieres ubicarlo.':'Selección cancelada.')}
 b.ondragstart=ev=>{drag={from:'catalog',id:+b.dataset.catalog};ev.dataTransfer.setData('text/plain','catman-planograma');ev.dataTransfer.effectAllowed='move'}
 b.ondragend=()=>{drag=null}
 })
 root.querySelectorAll('[data-position]').forEach(b=>{
 let pos=+b.dataset.position
 b.onclick=()=>{if(!selected){selected={from:'slot',pos};syncSelection();updateDetail();message('Seleccionaste '+p[layout[pos]].name+'. Toca una segunda posición.')}else move(selected,pos)}
 b.ondragstart=ev=>{drag={from:'slot',pos};ev.dataTransfer.setData('text/plain','catman-planograma');ev.dataTransfer.effectAllowed='move'}
 b.ondragover=ev=>{if(drag){ev.preventDefault();ev.dataTransfer.dropEffect='move';b.classList.add('dropReady')}}
 b.ondragleave=()=>b.classList.remove('dropReady')
 b.ondrop=ev=>{ev.preventDefault();b.classList.remove('dropReady');if(drag){let d=drag;drag=null;move(d,pos)}}
 b.ondragend=()=>{drag=null;root.querySelectorAll('.dropReady').forEach(el=>el.classList.remove('dropReady'))}
 })
 updateDetail();e('Undo').disabled=!undo.length;e('Heat').textContent=heat?'Mapa de calor activado':'Mapa de calor oculto';e('Heat').setAttribute('aria-pressed',heat)
 if(!hasRun)e('Results').hidden=true
 }
 function syncSelection(){
 root.querySelectorAll('[data-catalog]').forEach(b=>b.setAttribute('aria-pressed',selected?.from==='catalog'&&selected.id===+b.dataset.catalog))
 root.querySelectorAll('[data-position]').forEach(b=>b.setAttribute('aria-pressed',selected?.from==='slot'&&selected.pos===+b.dataset.position))
 }
 function change(newOrder,t){
 if(newOrder.every((x,i)=>x===layout[i])){selected=null;syncSelection();updateDetail();message('El producto ya está en esa posición. Elige otra.');return}
 undo.push(layout.slice());layout=newOrder;selected=null;hasRun=false;storeLayout();paint();message(t+' Pulsa Simular resultados cuando termines.')
 }
 function move(source,to){
 const p=getProducts(cat),z=layout.slice(),old=z[to],id=source.from==='slot'?z[source.pos]:source.id
 if(source.from==='slot'||level!==2){let from=source.from==='slot'?source.pos:z.indexOf(id);if(from===to){selected=null;syncSelection();updateDetail();message('Selección cancelada.');return}[z[from],z[to]]=[z[to],z[from]]}
 else {z[to]=id;if(essential.some(i=>!z.includes(i))){selected=null;syncSelection();updateDetail();message('No puedes quitar el único frente de una referencia esencial. Intercambia posiciones o reemplaza otro frente.');return}}
 change(z,p[id].name+' ocupa el nivel '+levels[Math.floor(to/width(level))].name.toLowerCase()+'. '+p[old].name+(source.from==='slot'||level!==2?' cambia de posición.':' pierde este frente.'))
 }
 function displayResults(){
 hasRun=true;selected=null;syncSelection();updateDetail();let z=metrics(cat,level,layout),{before,after,fee,delta,checks}=z,p=getProducts(cat)
 const pass=checks.every(x=>x[1]),changed=layout.some((v,i)=>v!==baseline(level)[i])
 if(pass&&changed){saved[key()]={...saved[key()],passed:true,order:layout.slice()};persist()}
 const gains=after.rows.map((r,i)=>r.margin-before.rows[i].margin),top=gains.indexOf(Math.max(...gains)),bottom=gains.indexOf(Math.min(...gains))
 const target=after.rows[1],start=before.rows[1],targetChange=target.att-start.att
 e('Results').innerHTML='<h2>3 · Resultados de tu planograma</h2><p>Comparamos el planograma inicial con tu diseño, usando el mismo escenario de demanda.</p><div class="lpStats"><div class="lpStat">Venta mensual inicial<b>'+cash(before.sales)+'</b></div><div class="lpStat">Venta mensual proyectada<b>'+cash(after.sales)+'</b></div><div class="lpStat">Margen inicial<b>'+cash(before.margin)+'</b></div><div class="lpStat">Margen proyectado<b>'+cash(after.margin)+'</b></div><div class="lpStat">Gasto de implementación<b>'+cash(fee)+'</b></div><div class="lpStat">Aporte incremental<b class="'+(delta>=0?'lpGood':'lpBad')+'">'+signed(delta)+'</b></div></div><div class="lpPanel"><b>'+p[1].name+' · Atención simulada</b><p>Antes · '+fmt(start.att)+' %</p><div class="lpBar"><span style="width:'+start.att+'%"></span></div><p>Después · '+fmt(target.att)+' %</p><div class="lpBar"><span style="width:'+target.att+'%"></span></div><p>'+fmt(targetChange)+' puntos porcentuales de cambio. Las compras proyectadas pasan de '+start.units+' a '+target.units+' unidades.</p></div><h3>Qué ganó y qué cedió</h3><p>'+ (gains[top]>0?p[top].name+' gana '+cash(gains[top])+' de margen bruto. ':'Ningún producto gana margen bruto. ')+(gains[bottom]<0?p[bottom].name+' pierde '+cash(-gains[bottom])+'.':'Ningún producto pierde margen bruto.')+' El resultado de toda la categoría incorpora ambos efectos.</p><div class="lpScroll"><table><thead><tr><th>Producto</th><th>Frentes antes → después</th><th>Atención antes → después</th><th>Unidades antes → después</th><th>Cambio margen COP</th></tr></thead><tbody>'+p.map((x,i)=>'<tr><td>'+x.name+'</td><td>'+before.rows[i].facings+' → '+after.rows[i].facings+'</td><td>'+fmt(before.rows[i].att)+' % → '+fmt(after.rows[i].att)+' %</td><td>'+before.rows[i].units+' → '+after.rows[i].units+'</td><td class="'+(gains[i]>=0?'lpGood':'lpBad')+'">'+signed(gains[i])+'</td></tr>').join('')+'</tbody></table></div><h3>Evaluación de gerencia</h3><p>'+(pass&&changed?'✓ Cumpliste los objetivos del caso. Sustenta tu recomendación.':!changed?'Todavía no has cambiado el planograma. Mueve productos y vuelve a simular.':'Revisa los criterios que faltan y vuelve a intentar.')+'</p>'+checks.map(([t,ok,h])=>'<div class="lpCheck"><b class="'+(ok?'lpGood':'lpBad')+'">'+(ok?'✓ ':'○ ')+t+'</b><div>'+h+'</div></div>').join('')+'<div class="lpQuiz"><label>¿Cuál es el aporte incremental en COP de tu diseño? (Incluye el signo y escribe sin separador de miles).<input id="lpAnswer" inputmode="numeric"></label><button id="lpCheckAnswer">Comprobar cálculo</button><output id="lpFeedback"></output></div><div class="lpActions"><button id="lpHint">Ver sugerencia de mejora</button><button id="lpBack">Seguir reorganizando ↑</button></div><div id="lpSuggestion"></div>'
 e('CheckAnswer').onclick=()=>{let v=e('Answer').value.trim().replace(',','.');e('Feedback').textContent=!/^[+-]?\d+(\.\d+)?$/.test(v)?'Escribe un número válido.':(Math.abs(+v-delta)<.01?'✓ Correcto. ':'Revisa. ')+fmt(after.margin)+' − '+fmt(before.margin)+' − '+fmt(fee)+' = '+fmt(delta)+' COP.'}
 e('Hint').onclick=()=>{let hint=suggestion(cat,level,layout),h=metrics(cat,level,hint),cols=width(level)
 e('Suggestion').innerHTML='<div class="lpPanel"><b>Una distribución para probar</b><p>Esta propuesta usa una búsqueda de cambios sucesivos. No garantiza el máximo matemático.</p>'+levels.map((r,i)=>'<p><b>'+r.name+'</b> · '+hint.slice(i*cols,(i+1)*cols).map(id=>p[id].name).join(' | ')+'</p>').join('')+'<p>Aporte previsto: '+signed(h.delta)+'</p><button id="lpApplyHint">Probar este diseño</button></div>'
 e('ApplyHint').onclick=()=>{change(hint,'Aplicaste la propuesta.');displayResults()}}
 e('Back').onclick=()=>e('Shelf').scrollIntoView({behavior:'smooth',block:'start'})
 e('Results').hidden=false;e('Progress').textContent=Object.values(saved).filter(x=>x?.passed).length+' de 15 retos con objetivos alcanzados.'
 }
 function switchCase(){cat=+e('Cat').value;level=+e('Level').value;undo.length=0;recover();brief();paint();message('Selecciona o arrastra un producto para comenzar.')}
 e('Cat').onchange=switchCase;e('Level').onchange=switchCase;e('Sort').onchange=()=>{sort=e('Sort').value;paint()}
 e('Heat').onclick=()=>{heat=!heat;paint()}
 e('Reset').onclick=()=>{change(baseline(level),'Restauraste el planograma inicial.');hasRun=false;e('Results').hidden=true}
 e('Undo').onclick=()=>{if(!undo.length)return;layout=undo.pop();selected=null;hasRun=false;storeLayout();paint();message('Se deshizo el último movimiento.')}
 e('Run').onclick=()=>{displayResults();e('Results').scrollIntoView({behavior:'smooth',block:'start'})}
 e('Note').oninput=()=>{saved[key()]={...saved[key()],note:e('Note').value,order:layout.slice()};persist()}
 e('Export').onclick=()=>{let {before,after,fee,delta}=metrics(cat,level,layout),p=getProducts(cat)
 let rows=[['Caso',names[cat],'Nivel',level+1,'Cifras simuladas COP'],['Producto','Rol','Precio neto','Costo neto','Frentes iniciales','Frentes nuevos','Atención inicial %','Atención nueva %','Unidades iniciales','Unidades nuevas','Margen inicial','Margen nuevo'],...p.map((z,i)=>[z.name,z.role,z.price,z.cost,before.rows[i].facings,after.rows[i].facings,before.rows[i].att,after.rows[i].att,before.rows[i].units,after.rows[i].units,before.rows[i].margin,after.rows[i].margin]),['Margen total inicial',before.margin],['Margen total nuevo',after.margin],['Gasto de cambio',fee],['Aporte',delta],['Mi diseño por nivel',...levels.map((r,i)=>r.name+': '+layout.slice(i*width(level),(i+1)*width(level)).map(id=>p[id].name).join(' / '))],['Conclusión',e('Note').value]]
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='Planograma-CATMAN.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 recover();brief();paint();message('Primera misión: intenta dar mejor visibilidad al producto motivacional. Después simula y compara.')
 return ()=>{}
}
})()
