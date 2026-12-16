(()=>{
const lessons=[
['Participación de mercado','¿Qué parte de las ventas de la categoría captamos? ¿Ganamos o perdimos terreno?','Busca las ventas de tu cadena y el total de las cuatro cadenas.|Divide la venta de la cadena entre el mercado y multiplica por 100.|Resta la cuota anterior a la actual. La diferencia se expresa en puntos porcentuales.','Si vendes $25 de cada $100, tu cuota es 25 %. Si antes era 23 %, ganaste 2 puntos.','¿Cuál es la cuota actual en %?'],
['Crecimiento frente al mercado','¿Crecimos al ritmo de la categoría? Explica si hace falta investigar una pérdida de cuota.','Compara el mismo conjunto de tiendas en dos meses.|Para cada fila divide el cambio en pesos entre la venta anterior y multiplica por 100.|Resta el crecimiento del mercado al de la cadena. Un resultado negativo indica rezago.','Pasar de $100 a $105 es crecer 5 %. Si el mercado creció 12 %, la brecha es −7 puntos.','¿Cuántos puntos separan el crecimiento de la cadena del mercado? Conserva el signo.'],
['Competencia','Identifica al competidor que más vende y estima la distancia que nos separa.','Ordena mentalmente las cadenas por ventas o lee las barras de mayor a menor.|Excluye la cadena que analizas. Ubica al rival con mayor facturación.|Resta la venta del rival a la propia. Investiga precio, surtido y presencia antes de atribuir una causa.','Si vendes $80 y el rival líder $100, tu diferencia es −$20.','¿Cuánto vendemos por encima o por debajo del principal rival en COP?'],
['Distribución numérica y ponderada','¿La marca está en las tiendas de mayor venta? Elige una sede para revisar el surtido.','Cuenta los locales con presencia de la marca y divide entre todos los locales de la cadena.|Suma las ventas de TODA la categoría en los locales con presencia. Divide entre la venta de la categoría en todos los locales.|Multiplica ambas fracciones por 100. Compara qué tan importantes son los locales cubiertos.','En una de dos tiendas está la marca. Esa sede vende $80 de los $100 de la categoría. Distribución numérica 50 %, ponderada 80 %.','¿Cuál es la distribución ponderada en %?'],
['Índice de precios','¿Estamos por encima del precio de referencia? Evalúa el mismo producto en las cuatro cadenas.','Selecciona una marca. El formato del producto es idéntico en todas las tiendas.|Calcula el promedio simple de los tres rivales, sin incluir tu cadena.|Divide tu precio entre ese promedio y multiplica por 100. El índice 100 significa igualdad.','Precio propio $22.000 y referencia $20.000 dan un índice de 110. Estás 10 % arriba.','¿Cuál es el índice de precio base 100?'],
['Marcas y proveedores','¿Qué parte del negocio depende del proveedor seleccionado? ¿Qué revisarías antes de negociar?','Observa cuánto vende cada marca dentro de la categoría en la cadena.|Agrupa las marcas del proveedor elegido. La tabla muestra qué marcas representa.|Divide su venta conjunta entre la categoría de la cadena y multiplica por 100. Evalúa también margen y alternativas.','Dos marcas del mismo proveedor venden $30 y $20 en una categoría de $200. Juntas representan 25 %.','¿Qué porcentaje aporta el proveedor seleccionado?'],
['Rentabilidad promocional','¿Conviene repetir la oferta? Calcula qué margen adicional dejaría después de pagar la exhibición.','Toma las unidades del mes como escenario sin oferta. Mueve el descuento y el aumento esperado de unidades.|Resta el costo unitario al precio en cada escenario y multiplica por las unidades correspondientes.|Resta al margen de campaña el margen habitual y el gasto extra. Un valor negativo indica pérdida frente a la base.','Antes quedaban $800.000. Con oferta quedan $650.000 y exhibir cuesta $50.000. El cambio es −$200.000.','¿Cuál es el aporte adicional en COP? Incluye el signo si hay pérdida.'],
['Surtido y planograma','Organiza seis frentes de repisa para maximizar el margen sin retirar ninguna de las tres marcas.','Un frente es un producto visible de cara al comprador. Empiezas con dos por marca.|Elige una marca y luego toca una posición para reemplazarla. Conserva al menos un frente por marca.|Compara el margen estimado con la base. Cada frente admite hasta la capacidad indicada al mes. El excedente sobre la demanda no genera ventas.','Si un frente permite vender 20 unidades y la demanda es 32, dos cubren las 32. Un tercero no añade ventas.','¿Cuánto cambia el margen mensual en COP frente al reparto inicial?']
]
const chains=['Cruz Verde','Farmatodo','Locatel','La Rebaja'],cities=['Bogotá','Medellín','Cali'],cats=['Belleza','Cuidado personal','Dermocosmética','Cuidado bucal'],sku=['Labial mate 4 g','Gel de ducha 250 ml','Limpiador facial 200 ml','Crema dental 100 ml'],brands=['Alba','Brisa','Cima'],providers=['Andina','Pacífico'],months=['Enero','Febrero','Marzo','Abril'],shops=['Norte','Centro','Sur','Occidente'],colors=['#bcead6','#ffda97','#b9d8ff']
const fmt=x=>x.toLocaleString('es-CO',{maximumFractionDigits:2}),cash=x=>'$'+fmt(x),sum=a=>a.reduce((s,x)=>s+x,0),pct=(a,b)=>100*a/b
let f=[0,0,0,1,0,0],discount=10,lift=20,plan=[0,0,1,1,2,2],pick=0
function model(t){
const [,city,cat]=f
return chains.map((name,i)=>{
let prices=brands.map((_,j)=>[22000,15000,42000,12000][cat]+[1500,0,-500,500][i]+j*2000+city*300+t*100)
let stores=shops.map((site,s)=>{
let units=brands.map((_,j)=>(s+j+city+cat+i+t)%4===0?0:Math.round([57,44,27,16][s]*(1+.12*city+.07*cat)*[1,1.12,.78,.91][i]*(1+[.04,.11,.07,.03][i]*t)*(1-.16*j)+((s*7+j*13+t*5+i*2)%12)))
return {site,units,total:sum(units.map((u,j)=>u*prices[j]))}})
let units=brands.map((_,j)=>sum(stores.map(s=>s.units[j]))),sales=units.map((u,j)=>u*prices[j])
return {name,stores,units,prices,sales,total:sum(sales)}
})}
const css=`<style>
#lab10{line-height:1.55}#lab10 .banner{background:#103f39;color:white;border-radius:20px;padding:clamp(16px,3vw,34px)}#lab10 .banner small{color:#c9ee96}#lab10 .banner h2{font-size:clamp(24px,4vw,36px)}#lab10 a{white-space:normal;min-width:0;width:auto}#lab10 .sq{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:12px;margin:18px 0}#lab10 .sq a{display:block;background:white;color:#10473b;padding:20px;border:1px solid #ceddd3;border-radius:16px}#lab10 .sq a:hover{background:#ddf6e9}#lab10 .sl{overflow:auto}#lab10 table{width:100%;border-collapse:collapse}#lab10 td,#lab10 th{padding:10px;text-align:right;border-bottom:1px solid #c9dcd3}#lab10 td:first-child,#lab10 th:first-child{text-align:left}#lab10 th{background:#e4f3ed}#lab10 .bars{background:#e7efe9;border-radius:10px;margin:4px 0 14px}#lab10 .bars div{background:#268470;height:13px;border-radius:10px}#lab10 .shelf{display:grid;grid-template-columns:repeat(6,1fr);border-bottom:9px solid #987252;padding-top:14px}#lab10 .shelf button{height:88px;padding:0;font-size:14px}#lab10 select{width:100%}#lab10 output{white-space:pre-line}#lab10 li{padding:4px}#lab10 button[aria-pressed=true]{outline:3px solid #134e42}</style>`
const link=(i,t)=>'<a href="#simulador'+(i?'-'+i:'')+'">'+t+'</a>'
function saved(key){try{return localStorage.getItem('lab10.'+key)||''}catch{return ''}}
function save(k,v){try{localStorage.setItem('lab10.'+k,v)}catch{}}
window.mercado=(app,n)=>{
app.innerHTML=css+'<div id="lab10"></div>'
const root=document.getElementById('lab10'),get=id=>document.getElementById('lab'+id)
const intro='Ejercicio independiente con cifras inventadas en COP. Las cuatro cadenas forman el mercado simulado. Las marcas, proveedores y tiendas son ficticios. Sin conexión a NIQ, Circana ni datos internos de Cruz Verde.'
if(!n){root.innerHTML=`<div class="banner"><small>LABORATORIO COMERCIAL · 8 MÓDULOS</small><h1>Decisiones de categoría</h1>Trabaja como responsable de Belleza en Cruz Verde. Empieza por la cuota de mercado y termina organizando la repisa.<div class="actions9">${link(1,'Empezar el caso →')}</div></div><p>${intro}</p><div class="sq">${lessons.map(([t,q],i)=>link(i+1,'<small>0'+(i+1)+(saved('pass'+i)?' · ✓ Cálculo logrado':'')+'</small><h3>'+t+'</h3>'+q)).join('')}</div>`;return}
let m=n-1,[title,brief,steps,example,question]=lessons[m]
let nav='<div class="actions9">'+(n>1?link(n-1,'← Anterior'):'')+link(0,'Los 8 módulos')+(n<8?link(n+1,'Siguiente →'):'')+'</div>'
let ans,why,table,decision,opts,correct
function render(){
let lists=[chains,cities,cats,months,brands,providers],labels=['Cadena','Ciudad','Categoría','Mes de 2026','Marca','Proveedor']
root.innerHTML=nav+`<div class="banner"><small>0${n} / 08 · ENCARGO DE GERENCIA</small><h2>${title}</h2><p>${brief}</p></div><p>${intro}</p>
<div class="box9"><h3>Cómo resolverlo</h3><ol>${steps.split('|').map(t=>'<li>'+t+'</li>').join('')}</ol><b>Ejemplo guiado con otras cifras</b><p>${example}</p></div>
<div class="box9"><h3>Tu caso · ${chains[f[0]]}</h3>El caso inicial es Cruz Verde, Bogotá, Belleza, febrero de 2026. Usa «Volver al caso inicial» para recuperarlo. Después cambia un filtro para practicar con otro escenario.<div class="grid9">${lists.map((a,i)=>i===4&&![4,5,7].includes(n)||i===5&&n!==6?'':'<label>'+labels[i]+'<select data-filter="'+i+'">'+a.map((z,j)=>'<option value="'+j+'" '+(f[i]===j?'selected ':'')+(i===3&&!j?'disabled':'')+'>'+z+'</option>').join('')+'</select></label>').join('')}</div><button id="labReset">Volver al caso inicial</button>
<div id="labData"></div><button id="labCsv">Descargar tabla para Excel ↓</button></div>
<div class="box9"><small>PRÁCTICA · RESPONDE A GERENCIA</small><h3>${question}</h3><label>Escribe solo el número sin separador de miles. Redondea al final a dos decimales. Puedes usar coma decimal.<input id="labNumber" type="text" placeholder="Tu resultado"></label><label>¿Qué recomendarías?<select id="labChoice"></select></label><button class="active9" id="labGrade">Comprobar</button> <button id="labHint">Ver cálculo paso a paso</button><output id="labMsg" aria-live="polite"></output>
<label>Tu conclusión para el comité · Incluye cifra, acción, responsable y fecha.<textarea id="labNote" rows="4"></textarea></label>Apunte por módulo en este navegador. La evaluación automática revisa el cálculo y la decisión.<div class="actions9"><button id="labReport">Descargar mis conclusiones</button></div></div>`+nav
get('Note').value=saved('note'+m)
get('Note').oninput=e=>save('note'+m,e.target.value)
root.querySelectorAll('[data-filter]').forEach(b=>b.onchange=()=>{f[+b.dataset.filter]=+b.value;plan=[0,0,1,1,2,2];render()})
get('Reset').onclick=()=>{f=[0,0,0,1,0,0];discount=10;lift=20;plan=[0,0,1,1,2,2];pick=0;render()}
get('Hint').onclick=()=>get('Msg').textContent=why
get('Grade').onclick=()=>{let a=get('Number').value.trim().replace(',','.'),b=get('Choice').value
if(!/^[+-]?\d+(\.\d+)?$/.test(a)||b===''){get('Msg').textContent='Escribe un número y elige una recomendación.';return}
let ok=Math.abs(Number(a)-ans)<=.00501,right=+b===correct
get('Msg').textContent=(ok?'✓ Cálculo correcto. ':'Revisa el cálculo. ')+(right?'✓ Decisión acertada.':'Revisa la decisión.')+'\n'+why+'\n'+decision
if(ok&&right)save('pass'+m,'1')}
function file(name,data){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+data],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
get('Csv').onclick=()=>file('CATMAN-'+n+'.csv',[[title,chains[f[0]],cities[f[1]],cats[f[2]],months[f[3]],'Simulación 2026'],...table].map(a=>a.join(';')).join('\r\n'))
get('Report').onclick=()=>file('Comite-CATMAN.txt',lessons.map(([t],i)=>t+'\n'+saved('note'+i)).join('\n\n'))
update()}
function update(){
const [i,city,cat,t,j,p]=f,A=model(t),B=model(t-1),a=A[i],b=B[i],total=sum(A.map(x=>x.total)),prev=sum(B.map(x=>x.total)),rivals=A.filter(x=>x!==a).sort((x,y)=>y.total-x.total),top=rivals[0]
let lead='',tail='',series=[],yes,no,graph='Ventas en pesos',rows=A.map((x,k)=>[x.name,B[k].total,x.total])
const diff=(u,v)=>pct(u-v,v),delta=(u,v)=>fmt(u)+' − '+fmt(v)+' = '+fmt(u-v)
table=[['Cadena',months[t-1],months[t]],...rows,['Mercado',prev,total]]
series=rows.map(r=>[r[0],r[2]]).sort((u,v)=>v[1]-u[1])
if(n===1){
ans=pct(a.total,total);let old=pct(b.total,prev)
why=fmt(a.total)+' ÷ '+fmt(total)+' × 100 = '+fmt(ans)+' %. Antes era '+fmt(old)+' %. Cambio de '+fmt(ans-old)+' puntos.'
yes=ans>old?'Ganamos cuota. Investigar qué marcas impulsaron el avance.':'Perdemos cuota. Revisar marcas y disponibilidad.'
no=ans>old?'Perdimos participación.':'Ganamos participación.'
decision='Compara ambas cuotas usando las cuatro cadenas en cada periodo.'}
if(n===2){
let own=diff(a.total,b.total),market=diff(total,prev);ans=own-market
why='Cadena · ('+fmt(a.total)+' − '+fmt(b.total)+') ÷ '+fmt(b.total)+' × 100 = '+fmt(own)+' %.\nMercado · ('+fmt(total)+' − '+fmt(prev)+') ÷ '+fmt(prev)+' × 100 = '+fmt(market)+' %.\nBrecha sin redondear los pasos intermedios · '+fmt(ans)+' puntos.'
yes=ans<0?'Vamos por debajo. Revisar surtido y tráfico.':'Superamos el mercado. Revisar qué explica el avance.'
no=ans<0?'Superamos el crecimiento del mercado.':'Nos estamos rezagando.'
decision='El crecimiento se mide con el mes anterior como base.'}
if(n===3){
ans=a.total-top.total;why='Principal rival · '+top.name+'. Diferencia en COP · '+delta(a.total,top.total)
yes='Comparar precios y distribución con '+top.name
no='Tomar a '+rivals[2].name+' como el rival de mayor facturación.'
decision='El total de mercado incluye tu cadena. Para identificar al rival exclúyela del ranking.'}
if(n===4){
let s=a.stores.filter(x=>x.units[j]),covered=sum(s.map(x=>x.total)),dn=pct(s.length,4),missing=a.stores.find(x=>!x.units[j])
lead='Producto · '+brands[j]+' · '+sku[cat]+'. Presencia según el surtido del ejercicio.'
table=[['Sede','Presencia','Venta de categoría COP'],...a.stores.map(x=>[x.site,x.units[j]?'Sí':'No',x.total])]
series=a.stores.map(x=>[x.site,x.total]);ans=pct(covered,a.total)
why='Numérica · '+s.length+' ÷ 4 × 100 = '+dn+' %.\nPonderada · '+fmt(covered)+' ÷ '+fmt(a.total)+' × 100 = '+fmt(ans)+' %.'
yes='Evaluar la demanda en '+missing.site+' antes de incorporar la marca.'
no='La marca ya está en las cuatro tiendas.'
decision='La ponderada '+(ans>dn?'supera':'queda por debajo de')+' la numérica porque las sedes cubiertas pesan '+(ans>dn?'más':'menos')+' que el promedio.'}
if(n===5){
lead=brands[j]+' · '+sku[cat]+' · Precios regulares por unidad sin promoción.'
series=A.map(x=>[x.name,x.prices[j]]);graph='Precio por unidad';table=[['Cadena','Precio COP'],...series]
let avg=sum(rivals.map(x=>x.prices[j]))/3;ans=pct(a.prices[j],avg)
why='Promedio rival · ('+rivals.map(x=>fmt(x.prices[j])).join(' + ')+') ÷ 3 = '+fmt(avg)+'.\nÍndice · '+fmt(a.prices[j])+' ÷ promedio sin redondear × 100 = '+fmt(ans)
yes=ans>100?'Estamos por encima. Revisar sensibilidad antes de bajar el precio.':'Estamos por debajo. Confirmar el margen.'
no=ans>100?'Somos más baratos que el promedio.':'Somos más caros que el promedio.'
decision='Diferencia frente al promedio · '+fmt(ans-100)+' %.'}
if(n===6){
series=brands.map((z,k)=>[z,a.sales[k]])
table=[['Marca','Proveedor','Venta COP'],...series.map(([z,u],k)=>[z,providers[+(k===2)],u])]
let v=p?a.sales[2]:a.sales[0]+a.sales[1];ans=pct(v,a.total)
why=providers[p]+' · '+fmt(v)+' ÷ '+fmt(a.total)+' × 100 = '+fmt(ans)+' %.'
yes=ans>50?'Concentra más de la mitad. Preparar una alternativa de abastecimiento.':'Aporta menos de la mitad. Evaluar su aporte al surtido.'
no=ans>50?'Representa menos de la mitad.':'Concentra más de la mitad.'
decision='Alba y Brisa corresponden a Andina. Cima corresponde a Pacífico.'}
if(n===7){
let u=a.units[j],price=a.prices[j],cost=price*.65,v=Math.round(u*(1+lift/100)),offer=Math.round(price*(100-discount)/100),base=(price-cost)*u,promo=(offer-cost)*v
ans=promo-base-50000
lead=brands[j]+' · '+sku[cat]+'. Gasto adicional fijo de $50.000. El volumen estimado se redondea a unidades enteras.<div class="grid9">'+[ ['Descuento',discount,30],['Aumento de unidades',lift,100]].map(([l,z,max],k)=>'<label>'+l+' %<select id="labTune'+k+'">'+Array.from({length:max/5+1},(_,r)=>'<option '+(r*5===z?'selected':'')+'>'+r*5+'</option>').join('')+'</select></label>').join('')+'</div>'
table=[['Escenario','Unidades','Precio','Costo','Gasto extra'],['Base',u,price,cost,0],['Oferta',v,offer,cost,50000]]
series=[['Margen normal',base],['Margen en oferta antes del gasto',promo]];graph='Margen bruto'
why='Base · ('+fmt(price)+' − '+fmt(cost)+') × '+u+' = '+fmt(base)+'.\nOferta · ('+fmt(offer)+' − '+fmt(cost)+') × '+v+' = '+fmt(promo)+'.\nCambio · '+fmt(promo)+' − '+fmt(base)+' − 50.000 = '+fmt(ans)+' COP.'
yes=ans>0?'Probar con seguimiento de ventas posteriores.':'Ajustar condiciones antes de repetir.'
no=ans>0?'Descartar porque perdió margen adicional.':'Repetir porque generó margen adicional positivo.'
decision='El resultado depende del volumen supuesto. Comprueba con ventas reales y revisa si se adelantaron compras.'}
if(n===8){
const cap=Math.ceil(sum(a.units)/6),margin=a.prices.map((z,k)=>Math.round(z*[.42,.33,.29][k])),count=brands.map((_,k)=>plan.filter(z=>z===k).length)
const result=r=>sum(r.map((z,k)=>Math.min(z*cap,a.units[k])*margin[k]))
let base=result([2,2,2]),now=result(count),best=base,win=[2,2,2]
for(let x=1;x<=4;x++)for(let y=1;y<=5-x;y++){let z=[x,y,6-x-y];if(result(z)>best){best=result(z);win=z}}
ans=now-base
lead=sku[cat]+' · Cada frente de igual ancho permite vender hasta '+cap+' unidades por mes. Usa la venta observada como demanda estimada. Para empezar, selecciona Alba y toca el último frente de Cima. Observa el cambio y busca el mejor reparto.<div class="actions9">'+brands.map((z,k)=>'<button aria-pressed="'+(pick===k)+'" data-pick="'+k+'">'+z+'</button>').join('')+'</div><div class="shelf">'+plan.map((k,r)=>'<button style="background:'+colors[k]+'" data-slot="'+r+'">'+brands[k]+'</button>').join('')+'</div><p id="labWarn" role="status"></p>'
table=[['Marca','Demanda','Margen / unidad','Frentes','Capacidad por frente'],...brands.map((z,k)=>[z,a.units[k],margin[k],count[k],cap])]
series=[['Base',base],['Tu diseño',now]];graph='Margen potencial'
why='Para cada marca multiplica el menor entre demanda y capacidad por el margen unitario.\n'+brands.map((z,k)=>z+' · '+Math.min(count[k]*cap,a.units[k])+' × '+fmt(margin[k])).join(' + ')+' = '+fmt(now)+'.\nDiferencia · '+delta(now,base)+' COP.'
yes=now===best?'Probar este reparto en tienda.':'Ajustar los frentes. Existe un reparto mejor.'
no=now===best?'El reparto aún puede generar más margen en el modelo.':'El reparto actual ya logra el máximo.'
decision='Una combinación óptima en orden Alba, Brisa y Cima es '+win.join(' / ')+'. Margen máximo '+cash(best)+'. Verifica disponibilidad y reposición en tienda.'}
let max=Math.max(...series.map(z=>z[1]))
get('Data').innerHTML='<p>'+lead+'</p><div class="sl"><table>'+table.map((r,k)=>'<tr>'+r.map(z=>k?'<td>'+(typeof z==='number'?fmt(z):z)+'</td>':'<th>'+z+'</th>').join('')+'</tr>').join('')+'</table></div><h3>'+graph+'</h3>'+series.map(([z,v])=>z+' · '+cash(v)+'<div class="bars"><div style="width:'+100*v/max+'%"></div></div>').join('')
correct=(city+t+i+n)%2;opts=correct?[no,yes]:[yes,no]
get('Choice').innerHTML='<option value="">Selecciona tu decisión</option>'+opts.map((z,k)=>'<option value="'+k+'">'+z+'</option>').join('')
get('Choice').value='';get('Number').value='';get('Msg').textContent=''
if(n===7){get('Tune0').onchange=e=>{discount=+e.target.value;update()};get('Tune1').onchange=e=>{lift=+e.target.value;update()}}
if(n===8){root.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{pick=+b.dataset.pick;update()});root.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{let k=+b.dataset.slot;if(plan[k]!==pick&&plan.filter(x=>x===plan[k]).length===1){get('Warn').textContent='Conserva al menos un frente por marca.';return}plan[k]=pick;update()})}
}
render()
}
})()
