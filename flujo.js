window.flujo=app=>{
const names=['Dermocosmética','Mostrador','Bebé','Belleza','Cuidado bucal','Caja']
const cases=[['Actual',200,100,50,0],['Señalización',320,160,72,120000],['Exhibición adicional',450,180,81,400000]]
const missions=['Recoger pedido','Reponer crema dental','Comprar pañales','Explorar cuidado facial']
const paths=['M20 460 V391 H240 V154 H480 V391 H696 V460','M20 460 V391 H480 V180 H696 V460','M20 460 V391 H480 V154 H696 V460','M20 460 V154 H240 V391 H696 V460']
const explain=['Entra, recoge el pedido en el mostrador y sale por caja. La fila puede generar tráfico sin interés en otras categorías.','Busca la crema dental, compara opciones y pasa por caja. Prueba si los avisos le ayudan a encontrar su marca.','Se dirige a Bebé y luego a caja. Una sección con poco paso puede ser el motivo principal de la visita.','Pasa por Belleza, explora Dermocosmética y vuelve hacia caja. Observa cuántas personas se detienen y cuántas compran.']
const format=x=>x.toLocaleString('es-CO',{maximumFractionDigits:2}),money=x=>'$'+format(x)
let mode=0,route=3,zone=0,heat=true
const qs=[
['Diagnóstico','En la situación actual, ¿qué porcentaje de las 1.000 visitas pasa por Dermocosmética?','Divide quienes pasan por las entradas y multiplica por 100.',20,'200 ÷ 1.000 × 100 = 20 %. Es una zona fría en este ejercicio.'],
['Conversión','De quienes pasan por Dermocosmética en la situación actual, ¿qué porcentaje compra?','Divide compradores por personas que pasan. No uses solo las que se detienen.',25,'50 ÷ 200 × 100 = 25 %. De quienes se detienen compra el 50 %. Son dos preguntas distintas.'],
['Comparación','Con señalización, ¿cuántos compradores adicionales hay frente a la situación actual?','Resta los compradores iniciales a los del piloto.',22,'72 − 50 = 22 compradores más. La conversión sobre el paso baja a 22,5 %, aunque suben las compras.'],
['Impacto económico','Con señalización, ¿cuánto margen adicional queda en COP después de pagar el aviso?','Multiplica las compras adicionales por $10.000 y resta $120.000.',100000,'22 × $10.000 − $120.000 = $100.000. La exhibición deja 31 × $10.000 − $400.000 = −$90.000.']]
app.innerHTML=`<style>
#flow .headF{background:#103f39;color:white;padding:clamp(18px,4vw,38px);border-radius:20px}
#flow .headF small{color:#c9ee96}#flow .headF h2{font-size:24px}
#flow .floor{background:#f5f3ea;border:3px solid #375952;position:relative;aspect-ratio:720/470;border-radius:14px;overflow:hidden}
#flow .floor button{position:absolute;width:25%;height:21%;padding:1px;font-size:clamp(10px,1.6vw,17px);line-height:1.18;overflow-wrap:anywhere;border:1px solid #396456;color:#143832}
#flow .floor button[aria-pressed=true]{outline:3px solid #143832}
#flow .floor svg{position:absolute;inset:0;width:100%;height:100%;transform:none;pointer-events:none}
#flow .stats{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0}
#flow .stats div{background:#edf6ef;padding:10px;flex:1 1 105px;border-radius:12px}
#flow .stats b{display:block;font-size:22px}
#flow .actions9 button{padding:9px 12px}#flow .wide{overflow:auto}
#flow table{border-collapse:collapse;width:100%;white-space:nowrap}#flow th,#flow td{padding:10px;text-align:right;border-bottom:1px solid #dae7dd}#flow td:first-child{text-align:left}
#flow .chosen{background:#dcf5df}#flow select{width:100%}#flow .q{border-top:1px solid #c4d9cf;margin-top:20px;padding-top:10px}
#flow .floor em{position:absolute;bottom:1%;font-size:clamp(10px,1.4vw,16px);font-weight:bold;font-style:normal}
</style><div id="flow"><div class="headF"><small>CRUZ VERDE · BOGOTÁ NORTE · SIMULACIÓN</small><h1>Customer Flow</h1><h2>Encargo de gerencia</h2><p>¿Cómo logramos que más personas encuentren y compren dermocosmética? Compara señalización y exhibición adicional. Recomienda una prueba que mejore el margen después de gastos.</p></div>
<p>El flujo de clientes describe por dónde se mueven las personas en la tienda. Plano y datos ficticios de tres semanas comparables con 1.000 visitas cada una. Cada escenario representa una alternativa independiente.</p>
<div class="box9"><h3>1 · Sigue a un cliente</h3>Elige su motivo de visita. Pulsa «Iniciar» y sigue el punto verde por los pasillos. Después toca una sección para leer sus resultados.
<label>Motivo de visita<select id="fRoute">${missions.map((z,i)=>'<option value="'+i+'" '+(i===3?'selected':'')+'>'+z+'</option>').join('')}</select></label>
<div id="fModes" class="actions9"></div><div id="fMap" class="floor"></div>
<div class="actions9"><button id="fPlay" class="active9">▶ Iniciar</button><button id="fRestart">Reiniciar recorrido</button><button id="fHeat">Ocultar calor</button></div>
<b>🔵 Fría &lt; 30 % · 🟠 Templada 30–59 % · 🔴 Caliente ≥ 60 %</b><p>Los colores indican qué porcentaje de visitas pasó por cada sección. Son límites de práctica. Una visita puede pasar por varias zonas. La línea ilustra un recorrido individual y el mapa resume el total semanal.</p><p id="fExplain"></p>
<h3 id="fZone"></h3><div class="stats" id="fStats"></div><p id="fRead"></p></div>
<div class="box9"><h3>2 · Compara las tres alternativas</h3><p>Selecciona cada escenario encima del plano. El aviso orienta desde la entrada y la exhibición añade un punto de contacto junto a Belleza. Se cuenta una vez por visita a quien pasa por cualquiera de los dos puntos de Dermocosmética.</p>
<div class="wide"><table><thead><tr><th>Dermocosmética</th><th>Pasan</th><th>Se detienen</th><th>Compran</th><th>Gasto COP</th></tr></thead><tbody id="fTable"></tbody></table></div>
<p>Supón una compra por comprador y $10.000 de margen bruto por compra. El gasto se carga una vez a la semana de prueba. No hay otros cambios de costos ni ventas desplazadas en el modelo.</p>
<details><summary>Ejemplo resuelto con otras cifras</summary>Entran 500 personas, pasan 150, se detienen 60 y compran 30. El alcance es 150 ÷ 500 = 30 %. La conversión sobre el paso es 30 ÷ 150 = 20 %. Si antes compraban 20 y el cambio costó $60.000, quedan (30 − 20) × $10.000 − $60.000 = $40.000 adicionales.</details></div>
<div class="box9"><h3>3 · Resuelve el caso paso a paso</h3>Usa la tabla anterior. Escribe números sin puntos de miles, símbolos ni porcentajes.
${qs.map(([title,q,h],i)=>`<div class="q"><b>${i+1} · ${title}</b><label>${q}<input id="fVal${i}" inputmode="numeric"></label><button id="fCheck${i}">Comprobar</button><details><summary>Ver pista</summary>${h}</details><output role="status" id="fOut${i}"></output></div>`).join('')}</div>
<div class="box9"><h3>4 · Presenta tu decisión</h3><label>¿Qué alternativa recomendarías por su aporte económico?<select id="fDecision"><option value="">Elige una opción</option>${cases.map(([z],i)=>'<option value="'+i+'">'+z+'</option>').join('')}</select></label><button id="fVerify">Evaluar decisión</button><output id="fResult" role="status"></output>
<label>Tu informe para gerencia<textarea rows="5" id="fMemo" placeholder="Recomiendo… porque… El responsable será… Revisaremos el resultado el día…"></textarea></label><button id="fFile">Descargar informe y datos</button>
<details><summary>Comparar con una respuesta de comité</summary>Propongo probar señalización durante una semana. En el caso simulado aporta $100.000 adicionales después del gasto. Operaciones instalará el aviso y contará entradas, paso y detenciones. El CATMAN contrastará las compras y el margen con una tienda similar al cierre de la semana. Revisaremos también inventario, precios y promociones antes de atribuir el cambio al aviso.</details></div>
<div class="actions9"><a href="#niveles-4">Comprador</a><a href="#niveles-13">Gestión de espacios</a><a href="#zonas">Zonas y rutinas</a><a href="#simulador">Simulador de mercado</a><a href="#mirada">Eye Tracking y tienda virtual</a></div></div>`
const e=id=>document.getElementById('f'+id)
function draw(){
const [,pass,stop,buy]=cases[mode],data=[[pass,stop,buy],[650,580,490],[180,98,64],[300+pass,170,86],[430,210,105],[850,750,660]]
e('Modes').innerHTML=cases.map(([z],i)=>'<button id="fMode'+i+'" class="'+(i===mode?'active9':'')+'">'+z+'</button>').join('')
cases.forEach((x,i)=>e('Mode'+i).onclick=()=>{mode=i;zone=0;draw()})
e('Table').innerHTML=cases.map((r,i)=>'<tr class="'+(mode===i?'chosen':'')+'">'+r.map((v,k)=>'<td>'+(k===4?money(v):v)+'</td>').join('')+'</tr>').join('')
e('Map').innerHTML=names.map((z,i)=>{let count=data[i][0],k=count<300?0:count<600?1:2
return '<button id="fZ'+i+'" aria-pressed="'+(i===zone)+'" style="left:'+(4+i%3*33.33)+'%;top:'+(5+Math.floor(i/3)*39)+'%;background:'+(heat?['#b9dcff','#ffda90','#ffaaa0'][k]:'#fff')+'">'+z+'<br>'+count/10+' % · '+['Fría','Templada','Caliente'][k]+'</button>'}).join('')+
'<em style="left:14%">Entrada ↑</em><em style="right:14%">Salida ↓</em><svg id="fSvg" viewBox="0 0 720 470" aria-hidden="true"><path d="'+paths[route]+'" stroke="#136654" stroke-width="6" stroke-dasharray="10 8" fill="none"/><circle r="13" fill="#075440" stroke="white" stroke-width="4"><animateMotion id="fMotion" dur="10s" repeatCount="indefinite" path="'+paths[route]+'"/></circle></svg>'
e('Svg').pauseAnimations();e('Play').textContent='▶ Iniciar'
e('Explain').textContent=explain[route]
function inspect(i){zone=i;names.forEach((_,k)=>e('Z'+k).setAttribute('aria-pressed',k===i))
let [a,b,c]=data[i];e('Zone').textContent=names[i]+' · '+cases[mode][0]
e('Stats').innerHTML=['Pasan','Se detienen','Compran','Conversión'].map((z,k)=>'<div>'+z+'<b>'+[a,b,c,format(100*c/a)+' %'][k]+'</b></div>').join('')
e('Read').textContent='De '+a+' personas que pasan, '+format(100*b/a)+' % se detienen. La conversión sobre el paso se calcula dividiendo '+c+' entre '+a+' y multiplicando por 100.'+(i===5?' En caja contamos pagos de cualquier sección.':'')}
names.forEach((_,i)=>e('Z'+i).onclick=()=>inspect(i));inspect(zone)
}
e('Play').onclick=()=>{let s=e('Svg');if(s.animationsPaused()){s.unpauseAnimations();e('Play').textContent='Ⅱ Pausar'}else{s.pauseAnimations();e('Play').textContent='▶ Continuar'}}
e('Restart').onclick=()=>{e('Svg').setCurrentTime(0);e('Svg').unpauseAnimations();e('Play').textContent='Ⅱ Pausar'}
e('Route').onchange=()=>{route=+e('Route').value;zone=[1,4,2,0][route];draw()}
e('Heat').onclick=()=>{heat=!heat;e('Heat').textContent=heat?'Ocultar calor':'Mostrar calor';draw()}
qs.forEach((q,i)=>{e('Val'+i).oninput=()=>e('Out'+i).textContent='';e('Check'+i).onclick=()=>{let v=e('Val'+i).value.trim().replace(',','.');e('Out'+i).textContent=!v?'Escribe tu respuesta.':(+v===q[3]?'✓ Correcto. ':'Revisa. ')+q[4]}})
e('Decision').onchange=()=>e('Result').textContent=''
e('Verify').onclick=()=>e('Result').textContent=['La situación inicial deja cero margen adicional.','✓ Correcto. La señalización deja $100.000 adicionales.','La exhibición atrae más visitas, pero deja $90.000 menos que la base.'][e('Decision').value]||'Elige una alternativa.'
try{e('Memo').value=localStorage.getItem('flujo101')||''}catch{}
e('Memo').oninput=()=>{try{localStorage.setItem('flujo101',e('Memo').value)}catch{}}
e('File').onclick=()=>{let a=document.createElement('a');a.download='Customer-Flow-CATMAN.txt';a.href=URL.createObjectURL(new Blob(['Simulación · Bogotá Norte · 1.000 entradas por semana\nEscenario | Pasan | Se detienen | Compran | Gasto COP\n'+cases.map(r=>r.join(' | ')).join('\n')+'\nMargen por compra $10.000\n'+qs.map((q,i)=>q[0]+' · '+e('Val'+i).value).join('\n')+'\nPropuesta · '+(cases[e('Decision').value]?.[0]||'Pendiente')+'\n'+e('Memo').value]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
draw()
}
