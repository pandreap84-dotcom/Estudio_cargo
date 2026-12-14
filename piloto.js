window.piloto=function(root){
const S=[
[0,0,'Tengo una oferta de crema dental y solo puedo hacer un pedido hoy. ¿Acepto el descuento o compro cepillos suaves?'],
[1,0,'Antes de mirar el descuento, ven conmigo al pasillo. Como responsable de categoría, tu trabajo empieza por entender qué necesita la persona que entra a la droguería.'],
[0,1,'Una clienta pidió un cepillo suave. Hay varios cepillos de cerdas duras. ¿Eso significa que ya tenemos cubierta la necesidad?'],
[1,1,'Pregúntale si le sirven. Si busca uno suave y se va sin comprar, registra la solicitud. Esa venta que perdimos jamás va a aparecer en la caja.'],
[0,2,'Entonces, ¿cómo organizo la información? Tengo una lista enorme de productos y cada proveedor la presenta de una manera diferente.'],
[1,2,'Agrupa primero por necesidad. Aquí usamos cuidado bucal. Dentro de esa categoría separamos las cremas de los cepillos. Después distinguimos la dureza de las cerdas.'],
[1,2,'Mira el último escalón. Un cepillo suave de adulto en paquete individual se identifica con un código único. Ese código es el SKU. Ahora sí puedes revisar sus ventas.'],
[0,3,'Ya revisé la tienda. Hay ciento veinte cremas y salen dos por día. De cepillos suaves quedan veinticuatro y vendemos ocho diarios.'],
[1,3,'Vamos a convertir las existencias en días. Divide las unidades disponibles entre las que salen en un día normal. Así puedes comparar ambos productos.'],
[0,3,'Ciento veinte dividido entre dos me da sesenta días de crema. Y veinticuatro dividido entre ocho… ¡solo tres días de cepillos!'],
[1,4,'Exacto. Abastecimiento acaba de confirmar que el camión llega al inicio del día seis. ¿Qué pasará durante los cinco días de espera?'],
[0,4,'El lunes vendemos ocho y quedan dieciséis. El martes quedan ocho. El miércoles por la noche ya se acabaron. El jueves y el viernes seguimos esperando.'],
[1,4,'Te toca decidir. Si se mantiene la demanda y no hay otros pedidos en camino, ¿cuántos cepillos suaves podrían faltar antes de la entrega?',0],
[0,5,'Ahora lo veo. Cinco días por ocho cepillos son cuarenta. Ya tenemos veinticuatro. Para cubrir los dos días pendientes necesitamos dieciséis más.'],
[1,5,'Esa es la brecha prevista. Antes de comprar, comprueba las unidades en bodega, las reservas y los pedidos en tránsito. Aquí ya descontamos las reservas.'],
[0,6,'La sede vecina puede enviar dieciséis sin quedarse corta. Llegarían el miércoles. El traslado cuesta doce mil pesos. ¿Cómo evalúo si vale la pena?'],
[1,6,'Cada cepillo se vende a diez mil pesos y cuesta seis mil. Al restar te quedan cuatro mil pesos de margen bruto por unidad, antes de otros gastos.'],
[0,7,'Si vendemos los dieciséis, el margen bruto sería de sesenta y cuatro mil pesos. Quitando los doce mil del traslado quedarían cincuenta y dos mil.'],
[1,7,'Muy bien. Es un beneficio posible. Si solo vendieras tres cepillos adicionales, los doce mil de margen apenas cubrirían el traslado. ¿Qué propones al comité?',1],
[0,8,'Propongo trasladar los dieciséis cepillos y aplazar la compra de crema. Confirmaría con la otra sede que conserva suficiente inventario para sus clientes.'],
[1,8,'Dale seguimiento. Hoy, compras confirma el traslado. El miércoles, la tienda verifica la entrega y repone el estante. El sábado, tú revisas cuántas unidades salieron.'],
[0,9,'¿Y si solo vendimos diez de esas dieciséis unidades adicionales? Multiplico diez por cuatro mil y resto el traslado. Quedan veintiocho mil pesos.'],
[1,9,'Eso es. Quedan seis cepillos disponibles. Antes de repetir, revisa si cambió la demanda y compara con una semana similar. Documenta qué aprendiste.'],
[0,10,'Ya sé qué llevar a gerencia. Una necesidad del cliente, una cifra que la explica, una decisión con responsable y una fecha para comprobar el resultado.']]
const Q=[
[['8 unidades','16 unidades','40 unidades'],1,['Ocho cubren un día. Faltan jueves y viernes.','Correcto. Dos días sin producto por ocho unidades diarias dan dieciséis.','Cuarenta es la demanda total. Descuenta los veinticuatro que ya tienes.']],
[['Comprar más crema','Esperar al sábado','Trasladar 16 cepillos'],2,['La crema ya cubre sesenta días. Esa compra deja el faltante pendiente.','Esperar deja dos días sin producto. Hay una alternativa que llega antes.','Correcto. Con demanda suficiente y sin desabastecer la otra sede, el traslado puede recuperar margen.']]]
const titles=['¿Qué pedirías hoy?','¿Qué buscaba la clienta?','De la necesidad al producto','¿Cuántos días alcanza?','Cinco días hasta la entrega','La brecha de inventario','¿Cuánto deja cada venta?','¿Conviene el traslado?','De la decisión a la tienda','¿Qué pasó en realidad?','Tu trabajo como CATMAN']
const card=(x,y,w,h,fill,r=14)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>'
const txt=(x,y,t,z=24,c='#103f39')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+z+'" font-weight="700" fill="'+c+'">'+t+'</text>'
const seq=(n,f)=>Array.from({length:n},(_,i)=>'<g class="riseP" style="animation-delay:'+i*.12+'s">'+f(i)+'</g>').join('')
function scene(k){
let art='',mint='#b8eed2',gold='#ffda85',pink='#ffc3ad',white='#fff'
if(k<2){
art=card(32,15,656,190,'#cde5db')+card(45,30,630,148,white)+seq(7,i=>'<g transform="translate('+(64+i*44)+' 55)"><path d="M0 0h34l-5 91H6Z" fill="#169884"/><path d="M3 23h29l-2 36H5Z" fill="#b2efda"/>'+card(8,92,20,14,'#174344',2)+'</g>')+seq(4,i=>'<g transform="translate('+(405+i*33)+' 45)">'+card(0,0,12,115,'#ec865d',6)+card(5,2,17,28,'#ffd379',3)+'</g>')+card(548,48,106,113,'#fff2e7')+txt(601,121,'?',54,'#bd512b')+txt(195,239,'Crema dental')+txt(458,239,'Duros',22)+txt(601,239,'Suaves',22)+ '<g class="cursorP">'+card(35,179,114,13,gold,6)+'</g>'
}else if(k===2)art=seq(4,i=>card(25+62*i,8+i*64,670-124*i,55,[mint,white,gold,pink][i])+txt(360,44+i*64,['Cuidado bucal','Cepillos','Adulto · suave','BU014 · 1 unidad'][i]))
else if(k===3)art=seq(2,i=>txt(172,48+120*i,['120 cremas ÷ 2 al día','24 cepillos ÷ 8 al día'][i],23)+card(338,14+120*i,345,54,white)+card(338,14+120*i,i?18:345,54,i?pink:mint,9)+txt(510,50+120*i,i?'3 días':'60 días',27))+txt(360,238,'Existencias ÷ venta diaria = días de cobertura',23)
else if(k===4)art=seq(5,i=>card(15+i*139,26,130,150,i<3?mint:pink)+txt(80+i*139,66,['Lun','Mar','Mié','Jue','Vie'][i])+txt(80+i*139,130,[16,8,0,'¿?','¿?'][i],42))+txt(360,226,'Saldo al cierre   •   El pedido llega el sábado',24)
else if(k===5)art=seq(40,i=>card(60+i%10*61,8+Math.floor(i/10)*46,50,36,i<24?mint:pink,8))+txt(222,232,'24 disponibles')+txt(511,232,'16 por cubrir')
else if(k===8)art=card(35,42,204,134,white)+card(480,42,204,134,mint)+txt(137,100,'Sede vecina')+txt(581,100,'Bogotá Norte')+txt(358,225,'Hoy → miércoles → sábado')+'<g class="truckP">'+card(160,119,104,54,'#146658',5)+card(264,135,40,38,gold,5)+'<circle cx="185" cy="177" r="13" fill="#19312e"/><circle cx="278" cy="177" r="13" fill="#19312e"/>'+txt(212,155,'16',24,white)+'</g>'
else if(k===10)art=seq(4,i=>card(40+325*(i%2),20+115*Math.floor(i/2),310,100,[mint,white,gold,pink][i])+txt(195+325*(i%2),80+115*Math.floor(i/2),['1 · Escuchar','2 · Medir','3 · Decidir','4 · Verificar'][i],29))
else {let items=k===6?['Precio neto','Costo neto','Margen bruto','$10.000','− $6.000','$4.000']:k===7?['16 × $4.000','Traslado','Potencial','$64.000','− $12.000','$52.000']:['10 × $4.000','Traslado','Estimado','$40.000','− $12.000','$28.000']
art=seq(3,i=>card(13+i*235,39,222,170,[white,pink,mint][i])+txt(124+i*235,96,items[i],23)+txt(124+i*235,161,items[i+3],32))}
return '<svg viewBox="0 0 720 265" role="img" aria-label="'+titles[k]+'">'+art+'</svg>'
}
root.innerHTML=`<style>
#pilot{background:#103f39;color:white;border-radius:22px;padding:clamp(12px,3vw,28px);margin:20px 0}
#pilot small{color:#ceefa0}#pilot h3{font-size:clamp(21px,3vw,32px)}
#pilot svg{position:static;transform:none;width:100%;max-height:310px;display:block;background:#e3f2ec;border-radius:15px}
#pilot .riseP{animation:riseP .65s both}#pilot .truckP{animation:truckP 5s ease-in-out infinite alternate}#pilot .cursorP{animation:cursorP 4s infinite alternate}
#pilot.hold g{animation-play-state:paused}
@keyframes riseP{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes truckP{to{transform:translateX(260px)}}@keyframes cursorP{to{transform:translateX(510px)}}
@media(prefers-reduced-motion:reduce){#pilot g{animation:none!important}}
#pilot .pWords{font-size:clamp(17px,2vw,21px);line-height:1.45;margin:15px 0;min-height:5em}
#pilot .pName{font-weight:750;color:#cbef9f;margin-right:10px}
#pilot button{padding:9px 13px;margin:3px 2px;font-size:15px}#pilot button:disabled{opacity:.55}
#pilot details{color:#103f39;margin-bottom:0}#pilot select{width:100%}#pilot input{accent-color:#cbef9f}
#pilot .pLine{display:flex;gap:12px;align-items:center;flex-wrap:wrap}#pilot .pLine input{flex:1;min-width:90px}
#pilot .pReply{margin:8px 0;color:#ffdf95}#pilot .pInfo{font-size:14px;color:#c2e6d9;margin-top:10px}
@media print{#pilot{display:none}}
</style><small>PILOTO · DIÁLOGO INTERACTIVO · 3–5 MIN · CASO SIMULADO</small>
<h3 id="pTitle"></h3><div id="pArt"></div><div class="pWords"><b class="pName" id="pWho"></b><span id="pText" style="color:white;font:inherit"></span></div>
<div id="pAsk"></div><div class="pReply" role="status" id="pReply"></div>
<div class="pLine"><b id="pCount"></b><input id="pSeek" type="range" min="0" max="${S.length-1}" value="0" aria-label="Ir a una escena"></div>
<button id="pPlay" class="accent9">▶ Iniciar diálogo</button><button id="pPrev">← Atrás</button><button id="pNext">Siguiente →</button><button id="pAgain">↺ Reiniciar</button><button id="pAudio">Con voz</button>
<div id="pStatus" class="pInfo"></div><details><summary>Elegir voces y velocidad</summary>
<label>Aprendiz <select id="pA"></select></label><label>Mentora <select id="pB"></select></label>
<label>Ritmo <select id="pRate"><option value=".84">Pausado</option><option value=".97" selected>Normal</option><option value="1.13">Ágil</option></select></label>
<button id="pTest">Probar las voces</button><p>Se priorizan las voces naturales en español que ofrezca tu navegador. Algunas necesitan internet. Al pausar, puedes volver a escuchar la frase desde el inicio.</p></details>`
const el=id=>root.querySelector('#p'+id),syn=window.speechSynthesis,actors=['Aprendiz','Mentora']
let pos=0,run=false,gen=0,timer,voices=[],audio=true,locked=false,finished=false,last=-1,answers={}
function list(){
const weight=v=>100*Number(/natural|neural|premium|enhanced/i.test(v.name))+20*Number(!v.localService)+10*Number(/CO/i.test(v.lang))+5*Number(/MX|US/i.test(v.lang))
voices=(syn?.getVoices()||[]).filter(v=>/^es/i.test(v.lang)).sort((a,b)=>weight(b)-weight(a))
;['A','B'].forEach((id,i)=>{let e=el(id),old=e.selectedOptions[0]?.textContent;e.replaceChildren(...voices.map((v,j)=>new Option(v.name+' · '+v.lang,j)));e.selectedIndex=Math.max(0,[...e.options].findIndex(o=>o.textContent===old));if(!old&&voices.length>i)e.selectedIndex=i})
el('Status').textContent=voices.length?voices.length===1?'Una voz en español disponible. Los nombres indican quién habla.':'Voces del navegador · '+['A','B'].map(k=>voices[+el(k).value].name).join(' / '):'Sin voces en español detectadas. Puedes seguir la clase con subtítulos.'
}
function stop(){gen++;clearTimeout(timer);run=false;syn?.cancel();root.classList.add('hold');el('Play').textContent=finished?'↺ Volver a ver':'▶ Reproducir'}
function say(w,t,done,test=false){
let g=gen,delay=()=>{timer=setTimeout(done,Math.max(3800,t.split(' ').length*425)/+el('Rate').value)}
if(!voices.length||!audio&&!test||!window.SpeechSynthesisUtterance){delay();return}
let u=new SpeechSynthesisUtterance(t.replace('SKU','ese ka u')),v=voices[+el(w?'B':'A').value];u.voice=v;u.lang=v.lang;u.rate=+el('Rate').value;let ended=false
function end(bad){if(g!==gen||ended)return;ended=true;clearTimeout(timer);if(bad){el('Status').textContent='La voz no respondió. Prueba otra voz o sigue con subtítulos.';delay()}else timer=setTimeout(done,470)}
u.onend=()=>end(false);u.onerror=()=>end(true);timer=setTimeout(()=>{end(true);syn.cancel()},30000);syn.speak(u)
}
function display(){
let [w,k,t,q]=S[pos];el('Title').textContent=titles[k];el('Who').textContent=actors[w];el('Text').textContent=t
if(k!==last){el('Art').innerHTML=scene(k);last=k}
el('Count').textContent=(pos+1)+' / '+S.length;el('Seek').value=pos;el('Prev').disabled=!pos
locked=q!==undefined&&!answers[q];el('Ask').replaceChildren();el('Reply').textContent=''
el('Next').disabled=locked||pos===S.length-1
if(q!==undefined)Q[q][0].forEach((a,i)=>{let b=document.createElement('button');b.textContent=a;el('Ask').append(b);b.onclick=()=>{stop();let ok=i===Q[q][1];locked=!ok;answers[q]=ok;el('Next').disabled=locked;el('Reply').textContent=Q[q][2][i];el('Play').textContent=ok?'▶ Continuar':'▶ Repetir pregunta';say(1,Q[q][2][i],()=>{})}})
}
function play(){
if(finished){pos=0;answers={};finished=false;display()}
if(S[pos][3]!==undefined&&!locked){pos++;display()}
stop();document.getElementById('clip9')?.pause();run=true;root.classList.remove('hold');el('Play').textContent='Ⅱ Pausar'
say(S[pos][0],S[pos][2],()=>{if(locked){stop();el('Play').textContent='▶ Repetir pregunta';return}
if(pos===S.length-1){finished=true;stop();el('Reply').textContent='Fin del diálogo · Sigue con la práctica del módulo debajo.';return}
pos++;display();play()})}
function jump(n,auto=run){stop();finished=false;pos=n;display();if(auto)play()}
el('Play').onclick=()=>run?stop():play();el('Prev').onclick=()=>jump(pos-1,false);el('Next').onclick=()=>jump(pos+1);el('Again').onclick=()=>{answers={};jump(0,true)}
el('Seek').onchange=e=>jump(+e.target.value,false)
el('Audio').onclick=()=>{audio=!audio;el('Audio').textContent=audio?'Con voz':'Solo subtítulos';if(run)play();else stop()}
el('Test').onclick=()=>{stop();say(0,'¿Qué hacemos si faltan cepillos?',()=>say(1,'Vamos a revisar cuántos quedan en la tienda.',()=>{},true),true)}
for(let k of ['A','B','Rate'])el(k).onchange=()=>{list();if(run)play();else stop()}
const clip=document.getElementById('clip9'),interrupt=()=>{if(run)stop()}
root.stopVoice=stop;clip.addEventListener('play',interrupt);syn?.addEventListener('voiceschanged',list);list();display()
return ()=>{stop();syn?.removeEventListener('voiceschanged',list);clip.removeEventListener('play',interrupt)}
}
