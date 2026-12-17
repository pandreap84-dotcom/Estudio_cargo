(()=>{
'use strict'
// Catálogo didáctico: marcas y familias públicas; códigos LAB, métricas y empaques simulados. No se incluye la base interna.
const cat=[
 {name:'Dermocosmética',short:'DERMOCOSMÉTICA',world:'Dermocosmética',macro:'Prevención solar y cuidado facial',role:'Destino / crecimiento',color:'#358e91',types:[['Protección solar','Protector facial'],['Protección solar','Protector corporal'],['Limpieza dermo','Gel limpiador'],['Hidratación dermo','Crema facial'],['Tratamiento dermo','Sérum'],['Tratamiento dermo','Contorno de ojos']],price:65000,rate:.36,appeal:.58},
 {name:'Belleza',short:'BELLEZA',world:'Belleza',macro:'Maquillaje',role:'Motivacional / crecimiento',color:'#b04f82',types:[['Rostro','Base'],['Labios','Labial'],['Ojos','Pestañina'],['Uñas','Esmalte'],['Rostro','Polvo compacto'],['Ojos','Sombra']],price:26000,rate:.44,appeal:.65},
 {name:'Piel',short:'CUIDADO DE PIEL',world:'Piel',macro:'Cuidado facial y corporal',role:'Rutina',color:'#6ca46a',types:[['Facial','Crema hidratante'],['Limpieza facial','Agua micelar'],['Corporal','Loción corporal'],['Labios','Bálsamo labial'],['Facial','Crema facial noche']],price:27000,rate:.35,appeal:.49},
 {name:'Capilar',short:'CUIDADO CAPILAR',world:'Capilar',macro:'Cuidado capilar',role:'Rutina',color:'#5588ae',types:[['Champú','Champú hidratante'],['Champú','Champú anticaspa'],['Acondicionador','Acondicionador'],['Tratamiento','Mascarilla'],['Tratamiento','Sérum capilar']],price:23000,rate:.32,appeal:.40},
 {name:'Higiene bucal',short:'HIGIENE BUCAL',world:'Higiene',macro:'Higiene bucal',role:'Rutina / destino',color:'#2d9b79',types:[['Cremas dentales','Crema dental'],['Cepillos','Cepillo suave'],['Enjuagues','Enjuague bucal'],['Interdental','Seda dental'],['Cepillos','Cepillo infantil']],price:14500,rate:.31,appeal:.34},
 {name:'Higiene personal',short:'HIGIENE PERSONAL',world:'Higiene',macro:'Desodorantes y jabones',role:'Rutina',color:'#b99346',types:[['Desodorantes','Desodorante'],['Jabones','Jabón líquido'],['Jabones','Jabón barra'],['Desodorantes','Desodorante roll-on'],['Higiene','Gel de ducha']],price:17000,rate:.33,appeal:.36},
 {name:'Higiene desechable',short:'HIGIENE DESECHABLE',world:'Higiene desechable',macro:'Protección sanitaria',role:'Rutina / necesidad',color:'#917ab2',types:[['Protección femenina','Toallas femeninas'],['Higiene adulto','Protector adulto'],['Protección femenina','Protectores diarios'],['Higiene adulto','Pañal adulto']],price:20000,rate:.27,appeal:.25},
 {name:'Bienestar y consumo',short:'BIENESTAR Y CONSUMO',world:'Bienestar y consumo',macro:'Alimentos y bebidas',role:'Conveniencia',color:'#c68d40',types:[['Bebidas','Agua'],['Snacks','Barra de cereal'],['Bebidas','Bebida sin azúcar'],['Snacks','Galleta'],['Alimentos','Compota']],price:7500,rate:.38,appeal:.54},
 {name:'Primeros auxilios',short:'PRIMEROS AUXILIOS',world:'Higiene',macro:'Primeros auxilios',role:'Destino / ocasión',color:'#7098a3',types:[['Curación','Gasa'],['Curación','Apósito'],['Vendaje','Venda'],['Protección','Guantes'],['Vendaje','Cinta adhesiva']],price:11500,rate:.30,appeal:.18}
]
const publicCatalog=window.CAT12;
const formats=[{name:'Pequeña',n:17,amount:[7,6,7,12,6,6,6,5,5],label:'60 referencias · surtido esencial'},{name:'Mediana',n:21,amount:[11,9,10,16,9,9,7,7,6],label:'84 referencias · surtido ampliado'},{name:'Grande',n:25,amount:publicCatalog.entries.map(x=>x.length),label:publicCatalog.entries.reduce((n,a)=>n+a.length,0)+' referencias · surtido especializado'}]
const money=x=>'$'+Math.round(x).toLocaleString('es-CO')
const pct=x=>(Math.round(x*10)/10).toLocaleString('es-CO')+' %'
const int=x=>Math.round(x).toLocaleString('es-CO')
const sum=a=>a.reduce((s,x)=>s+x,0),clone=x=>JSON.parse(JSON.stringify(x)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),N=120
const sku=cat.map((c,k)=>publicCatalog.entries[k].map((p,j)=>{
 const price=Math.round(c.price*(.70+.13*(j%5)+.09*Math.floor(j/5))/500)*500,rate=clamp(c.rate+((j%5)-2)*.025,.20,.55)
 return {...p,id:'LAB-'+String(k+1)+'-'+String(j+1).padStart(2,'0'),price,cost:Math.round(price*(1-rate))}
}))
function product(k,id){return sku[k].find(p=>p.id===id)}
function makeShelf(k,size){
 const count=formats[size].amount[k],cols=Math.ceil(count/4),a=Array(cols*4).fill(null),path=Array.from({length:4},(_,r)=>Array.from({length:cols},(_,i)=>r*cols+(r%2?cols-1-i:i))).flat()
 const items=sku[k].slice(0,count).sort((a,b)=>a.sub.localeCompare(b.sub)||a.id.localeCompare(b.id)),offset=Math.floor((path.length-count)/2)
 items.forEach((p,i)=>a[path[offset+i]]=p.id)
 return a
}
function initial(size){return {layout:[8,0,6,3,5,2,4,7,1],shelves:cat.map((_,k)=>makeShelf(k,size))}}
// Floor plan: every category has a modular fixture, one aisle-side entrance and accessible walking grid.
function floor(size){
 const n=formats[size].n,centers=[Math.floor(n*.20),Math.floor(n*.50),Math.floor(n*.80)],half=size===2?2:1
 const fixtures=[]
 centers.forEach((z,r)=>centers.forEach((x,c)=>{const stop=[x,z+2];fixtures.push({i:r*3+c,x,z,w:2*half+1,d:1,stop,label:['Fondo','Centro','Entrada'][r]+' · '+['izquierda','centro','derecha'][c]})}))
 const entrance=[Math.floor(n*.35),n-2],checkout=[n-2,n-2],blocked=new Set()
 fixtures.forEach(f=>{for(let x=f.x-half;x<=f.x+half;x++)blocked.add(x+','+f.z)})
 const free=(x,z)=>x>=1&&z>=1&&x<=n-2&&z<=n-2&&!blocked.has(x+','+z)
 return {n,fixtures,entrance,checkout,free}
}
function pathfind(f,start,end,seed=0){
 const key=p=>p[0]+','+p[1],q=[start],seen=new Map([[key(start),null]]),dirs=[[0,-1],[1,0],[0,1],[-1,0]]
 const turn=seed%4
 for(let i=0;i<q.length;i++){
  const p=q[i];if(key(p)===key(end)){let out=[],k=key(p);while(k!==null){out.push(k.split(',').map(Number));k=seen.get(k)}return out.reverse()}
  for(let j=0;j<4;j++){const d=dirs[(j+turn)%4],next=[p[0]+d[0],p[1]+d[1]],nk=key(next);if(f.free(...next)&&!seen.has(nk)){seen.set(nk,key(p));q.push(next)}}
 }
 return [start]
}
const missions=[
 {name:'Compra rápida de higiene bucal',who:'Laura',list:[4],tip:'Encuentra lo que necesita sin obligarla a dar vueltas innecesarias.'},
 {name:'Rutina de cuidado facial',who:'Marcela',list:[2,0],tip:'Observa la complementariedad entre piel y dermocosmética.'},
 {name:'Buscar protector solar',who:'Carlos',list:[0],tip:'La intención de compra existe antes de ver el mueble.'},
 {name:'Aseo cotidiano',who:'Sandra',list:[5,3,6],tip:'El surtido de rutina debe ser fácil de encontrar.'},
 {name:'Explorar novedades de belleza',who:'Valentina',list:[1],tip:'Un producto visto puede despertar interés, pero no siempre convierte.'},
 {name:'Solución rápida de primeros auxilios',who:'Jorge',list:[8],tip:'Prioriza facilidad de acceso, no generar recorrido artificial.'},
 {name:'Compra múltiple y conveniencia',who:'Nicolás',list:[4,7,5],tip:'Comprueba si los complementos se encuentran naturalmente.'}
]
const dist=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])
function hash(a,b,c=0){let x=(Math.imul(a+13,374761393)+Math.imul(b+19,668265263)+Math.imul(c+31,1274126177))|0;x=Math.imul(x^(x>>>13),1274126177);return ((x^(x>>>16))>>>0)/4294967296}
function visibility(arr){
 const cols=arr.length/4,weights=[.34,.83,.68,.27];return sum(arr.map((v,i)=>v?weights[Math.floor(i/cols)]:0))/Math.max(1,arr.filter(Boolean).length)
}
function shelfCheck(k,arr){
 const cols=arr.length/4,groups=[...new Set(arr.filter(Boolean).map(id=>product(k,id)?.sub))]
 return groups.map(sub=>{let cells=arr.map((id,i)=>id&&product(k,id)?.sub===sub?i:-1).filter(i=>i>=0),set=new Set(cells),seen=new Set([cells[0]]),q=[cells[0]];for(let i=0;i<q.length;i++){const j=q[i],r=Math.floor(j/cols),c=j%cols;for(const t of [r>0?j-cols:-1,r<3?j+cols:-1,c>0?j-1:-1,c<cols-1?j+1:-1])if(set.has(t)&&!seen.has(t)){seen.add(t);q.push(t)}}return {sub,ok:seen.size===cells.length,cells}})
}
function memberMission(i){
 // Cohorte fija, distribuciones de misiones didácticas, no encuestas de Cruz Verde.
 const cycle=[0,3,5,0,1,3,4,0,6,5,3,2,1,6,4,0,3,5,6,2];return cycle[i%cycle.length]
}
function model(size,state){
 const f=floor(size),metrics=cat.map(()=>({pass:0,look:0,buy:0,sales:0,margin:0,planned:0,distance:0})),tile=new Map(),buyers=[]
 const cache=new Map(),path=(a,b,seed)=>{const key=a.join(',')+'|'+b.join(',')+'|'+seed;if(!cache.has(key))cache.set(key,pathfind(f,a,b,seed));return cache.get(key)}
 for(let i=0;i<N;i++){
  const mi=memberMission(i),m=missions[mi],route=[f.entrance],events=[{at:0,text:'Entra · '+m.name}],stops=[]
  let here=f.entrance
  for(const k of m.list){const to=f.fixtures[state.layout.indexOf(k)].stop,seg=path(here,to,i%4);route.push(...seg.slice(1));here=to;stops.push({k,at:route.length-1});events.push({at:route.length-1,text:'Busca '+cat[k].name,k})}
  const finish=path(here,f.checkout,i%4);route.push(...finish.slice(1));events.push({at:route.length-1,text:'Llega a caja y termina la visita'})
  const tiles=new Set(route.map(p=>p.join(',')));tiles.forEach(t=>tile.set(t,(tile.get(t)||0)+1))
  let seen=[],purchased=[],exposed=[],encounters=[]
  for(let k=0;k<cat.length;k++){
   const pos=f.fixtures[state.layout.indexOf(k)].stop,planned=m.list.includes(k),pass=planned||route.some(p=>dist(p,pos)<=2)
   if(planned){metrics[k].planned++;metrics[k].distance+=route.findIndex(p=>p[0]===pos[0]&&p[1]===pos[1])}
   if(!pass)continue
   exposed.push(k);metrics[k].pass++;const at=planned?stops.find(x=>x.k===k).at:route.findIndex(p=>dist(p,pos)<=2)
   const a=state.shelves[k],vis=visibility(a),look=hash(i,k,1)<(planned?.9:clamp(cat[k].appeal*(.4+vis),0,.85))
   if(look){seen.push(k);metrics[k].look++}
   const buy=look&&hash(i,k,2)<(planned?.84:.10+cat[k].appeal*.22)
   if(buy){
    const avail=a.map((id,j)=>({id,w:id?[.34,.83,.68,.27][Math.floor(j/(a.length/4))]:0})).filter(x=>x.id)
    let target=hash(i,k,3)*sum(avail.map(x=>x.w)),chosen=avail.at(-1)
    for(const x of avail){target-=x.w;if(target<=0){chosen=x;break}}
    const p=product(k,chosen.id);metrics[k].buy++;metrics[k].sales+=p.price;metrics[k].margin+=p.price-p.cost;purchased.push({k,id:p.id,at})
   }
   encounters.push({k,at,look,buy})
  }
  // Observable shopping events are revealed in order during the selected visit, not all at entry.
  const timeline=new Map()
  for(const x of events){if(!timeline.has(x.at))timeline.set(x.at,[]);timeline.get(x.at).push(x.text)}
  for(const x of encounters){if(!timeline.has(x.at))timeline.set(x.at,[]);let p=purchased.find(y=>y.k===x.k);timeline.get(x.at).push(cat[x.k].name+': '+(x.look?'atención estimada':'pasa sin mirar')+(p?' · añade '+product(x.k,p.id).name:' · sin compra'))}
  const journeyEvents=[...timeline].sort((a,b)=>a[0]-b[0]).map(([at,v])=>({at,text:v.join(' · ')}))
  buyers.push({mi,route,events:journeyEvents,stops,seen,purchased,exposed,encounters})
 }
 return {metrics,tile,buyers,margin:sum(metrics.map(x=>x.margin)),sales:sum(metrics.map(x=>x.sales)),units:sum(metrics.map(x=>x.buy)),journey:sum(buyers.map(x=>x.route.length-1))/N}
}
function zone(n){return n/N>=.60?'Caliente':n/N>=.40?'Templada':'Fría'}
const zoneColor={Caliente:'#da6552',Templada:'#d9aa48',Fría:'#6895cb'}
function evaluation(size,state,base,now){
 const a=base.metrics[0],b=now.metrics[0],essential=[4,5,8]
 const access=essential.every(k=>now.metrics[k].distance/now.metrics[k].planned<=base.metrics[k].distance/base.metrics[k].planned+2)
 const coherent=shelfCheck(0,state.shelves[0]).every(x=>x.ok)
 return [
  {ok:b.pass>a.pass,label:'Incrementar el alcance de Dermocosmética',why:'Personas que pasan cerca: '+a.pass+' → '+b.pass+' de '+N+'.'},
  {ok:now.margin>=base.margin,label:'No reducir el margen total de la visita simulada',why:money(base.margin)+' → '+money(now.margin)+' en las mismas '+N+' visitas.'},
  {ok:access,label:'Proteger el acceso a categorías de necesidad',why:'El recorrido medio hasta higiene bucal, higiene personal y primeros auxilios no puede aumentar más de 2 casillas por categoría.'},
  {ok:coherent,label:'Conservar los bloques por subcategoría en Dermocosmética',why:coherent?'Todos los bloques están contiguos.':'Acerca referencias de la misma necesidad dentro del mueble.'}
 ]
}
// Escena 3D simplificada: proyección de geometría propia sobre Canvas 2D, sin librería remota.
function scene(canvas,f,state,data,cam,heat,playTime,selected,showPeople){
 const ctx=canvas.getContext('2d');if(!ctx)return
 const W=canvas.width,H=canvas.height,horizon=H*.43,foc=W*.65,cs=Math.cos(cam.yaw),sn=Math.sin(cam.yaw),near=.19
 const trans=([x,y,z])=>[(x-cam.x)*cs+(z-cam.z)*sn,y-1.64,(x-cam.x)*sn-(z-cam.z)*cs]
 const project=p=>[W/2+p[0]*foc/p[2],horizon-p[1]*foc/p[2]]
 function clip3(points){let out=[];for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length],inside=a[2]>=near,next=b[2]>=near;if(inside)out.push(a);if(inside!==next){const t=(near-a[2])/(b[2]-a[2]);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,near])}}return out}
 function polygon(points,fill,stroke){const p=clip3(points.map(trans));if(p.length<3)return;const s=p.map(project);if(s.every(x=>x[0]<-20)||s.every(x=>x[0]>W+20)||s.every(x=>x[1]<-20)||s.every(x=>x[1]>H+20))return
  ctx.beginPath();s.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}
 }
 const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#d2e0df');bg.addColorStop(.46,'#f8fbf8');bg.addColorStop(1,'#c9cec3');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H)
 const s=f.n-.5,wall='#dbe8e4'
 const faces=[];function face(points,fill,stroke){const depth=sum(points.map(p=>trans(p)[2]))/points.length;if(depth < -1)return;faces.push({depth,draw:()=>polygon(points,fill,stroke)})}
 const quad=(x1,y1,x2,y2,z)=>[[x1,y1,z],[x2,y1,z],[x2,y2,z],[x1,y2,z]]
 function cuboid(x,z,w,d,h,front,side,top,y=0){
  const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h
  face([[a,y,c],[b,y,c],[b,t,c],[a,t,c]],side,'#b3c3b9')
  face([[a,y,c],[a,y,e],[a,t,e],[a,t,c]],side,'#b3c3b9')
  face([[b,y,c],[b,y,e],[b,t,e],[b,t,c]],side,'#b3c3b9')
  face([[a,t,c],[b,t,c],[b,t,e],[a,t,e]],top,'#c4cfca')
  face(quad(a,y,b,t,e),front,'#bac9c0')
 }
 const floorQuad=(x,z)=>[[x-.5,0,z-.5],[x+.5,0,z-.5],[x+.5,0,z+.5],[x-.5,0,z+.5]]
 polygon([[.5,0,.5],[s,0,.5],[s,0,s],[.5,0,s]],'#e9e9df')
 // Tiles render flat, not as a map; heat is cohort traffic across individual walkable cells.
 for(let z=1;z<f.n-1;z++)for(let x=1;x<f.n-1;x++){
  if(trans([x,0,z])[2]<-.5)continue
  let n=data.tile.get(x+','+z)||0,c=n/N
  const fill=heat&&n>0?(c>=.60?'#db7463a8':c>=.40?'#e9c16ea8':'#82acd39c'):((x+z)%2?'#eeeee5':'#f7f6ef')
  polygon(floorQuad(x,z),fill,'#cbd2c9')
 }
 // Structural walls and signage.
 face([[.5,0,.5],[s,0,.5],[s,3.35,.5],[.5,3.35,.5]],'#d7e8e0')
 face([[.5,0,.5],[.5,0,s],[.5,3.35,s],[.5,3.35,.5]],wall)
 face([[s,0,.5],[s,0,s],[s,3.35,s],[s,3.35,.5]],wall)
 function label(text,x,y,z,color='#173f37',max=180,size=16){
  const p=trans([x,y,z]);if(p[2]<.4)return
  const [sx,sy]=project(p);if(sx<-200||sx>W+200||sy<0||sy>H)return
  let fs=clamp(foc/p[2]*.12,10,size);ctx.font='700 '+fs+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle'
  const tw=Math.min(max,ctx.measureText(text).width+12);ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(sx-tw/2,sy-fs*.72,tw,fs*1.44,3);ctx.fill();ctx.fillStyle='white';ctx.fillText(text,sx,sy,tw-5)
 }
 function textFace(t,x,y,z,color,max,size){const dep=trans([x,y,z])[2];if(dep>near)faces.push({depth:dep-.005,draw:()=>label(t,x,y,z,color,max,size)})}
 f.fixtures.forEach(fx=>{
  const k=state.layout[fx.i],c=cat[k],a=fx.x-fx.w/2,b=fx.x+fx.w/2,z=fx.z+.5,arr=state.shelves[k],cols=arr.length/4
  cuboid(fx.x,fx.z,fx.w,1,2.05,'#e0e7e3','#8ea39b','#c3d1c9')
  // front side against southern aisle; dark backing, branded sign and white shelf boards
  if(cam.z>z-.01){
   face(quad(a+.04,.12,b-.04,1.80,z+.015),'#73847e')
   face(quad(a,1.82,b,2.17,z+.04),c.color)
   textFace(c.short,fx.x,2.0,z+.075,'#1b4f45',240,22)
   for(let r=0;r<4;r++){
    const bot=1.42-r*.33
    face(quad(a+.04,bot-.06,b-.04,bot,z+.09),'#f9fcf9','#84948c')
    for(let j=0;j<cols;j++){
     const id=arr[r*cols+j];if(!id)continue;const p=product(k,id),x=a+(j+.5)*fx.w/cols
     const span=fx.w/cols,packCount=Math.max(2,Math.min(8,Math.floor(span/.22))),ww=span/packCount*.80,hh=.21+hash(k,j,r)*.08
     for(let v=0;v<packCount;v++){
      let px=x-span*.5+(v+.5)*span/packCount
      face(quad(px-ww/2,bot+.01,px+ww/2,bot+.01+hh,z+.07),'#fafbf6','#b7c6bf')
      face(quad(px-ww*.43,bot+.075,px+ww*.43,bot+.14,z+.077),p.color)
      textFace(p.brand,px,bot+.16,z+.085,'#284a43',Math.max(22,ww*90),11)
      face(quad(px-ww*.24,bot+.01+hh,px+ww*.24,bot+.035+hh,z+.072),'#cddbd5')
     }
    }
   }
   if(heat)textFace(zone(data.metrics[k].pass)+' '+pct(data.metrics[k].pass/N*100),fx.x,.28,z+.12,zoneColor[zone(data.metrics[k].pass)],165,15)
  }else{
   face(quad(a,1.78,b,2.06,fx.z-.53),c.color)
   // Back sign shown correctly to approaching shoppers.
   textFace(c.short,fx.x,1.93,fx.z-.56,'#225448',200,17)
  }
 })
 cuboid(f.checkout[0],f.checkout[1]-.45,1.35,.7,1.05,'#17684f','#285e4e','#f2f4f0')
 textFace('CAJA',f.checkout[0],1.40,f.checkout[1],'#16674f',110,20)
 // Real paths: each animated person follows one of the exact simulated trajectories.
 if(showPeople){
  const selectedBuyer=data.buyers[selected],actors=[selected,...Array.from({length:5},(_,j)=>(selected+11+j*17)%N)].filter((x,i,a)=>a.indexOf(x)===i)
  actors.forEach((id,j)=>{
   const b=data.buyers[id],len=b.route.length-1,t=id===selected?clamp(playTime,0,len):((playTime*.85+j*3.3)%(len+1))
   const i=Math.min(len,Math.floor(t)),a=b.route[i],next=b.route[Math.min(len,i+1)],r=t-i,x=a[0]+(next[0]-a[0])*r,z=a[1]+(next[1]-a[1])*r,dep=trans([x,0,z])[2]
   if(dep<.65)return
   faces.push({depth:dep,draw:()=>{
    const xy=project(trans([x,0,z])),head=project(trans([x,1.70,z])),h=xy[1]-head[1];if(h<12||h>H*2)return
    let xx=xy[0],yy=xy[1];if(xx<-h||xx>W+h)return
    ctx.fillStyle='#263b3333';ctx.beginPath();ctx.ellipse(xx,yy,h*.17,h*.045,0,0,Math.PI*2);ctx.fill()
    const gait=Math.sin(playTime*6+j)*h*.038;ctx.strokeStyle='#2a4149';ctx.lineWidth=h*.085;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(xx-h*.04,yy-h*.40);ctx.lineTo(xx-h*.065+gait,yy-h*.035);ctx.moveTo(xx+h*.04,yy-h*.40);ctx.lineTo(xx+h*.065-gait,yy-h*.035);ctx.stroke()
    ctx.fillStyle=['#e4a84e','#5776a9','#936a8e','#238775','#d28470','#7d9150'][j%6];ctx.beginPath();ctx.roundRect(xx-h*.125,yy-h*.73,h*.25,h*.34,h*.06);ctx.fill()
    ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=h*.07;ctx.beginPath();ctx.moveTo(xx-h*.10,yy-h*.67);ctx.lineTo(xx-h*.17,yy-h*.45+gait);ctx.moveTo(xx+h*.10,yy-h*.67);ctx.lineTo(xx+h*.17,yy-h*.45-gait);ctx.stroke()
    ctx.fillStyle='#d6ae86';ctx.beginPath();ctx.arc(xx,yy-h*.84,h*.095,0,Math.PI*2);ctx.fill()
    ctx.fillStyle='#473d35';ctx.beginPath();ctx.ellipse(xx,yy-h*.91,h*.09,h*.045,0,Math.PI,2*Math.PI);ctx.fill()
    if(id===selected){ctx.strokeStyle='#e5bc42';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(xx,yy,h*.23,h*.08,0,0,Math.PI*2);ctx.stroke();label(missions[b.mi].who,x,1.97,z,'#9a6820',130,15)}
   }})
  })
 }
 faces.sort((a,b)=>b.depth-a.depth).forEach(f=>f.draw())
 // Fixed guide overlay: heading + nearest category, avoids confusing traffic color with gaze.
 ctx.fillStyle='#103f39e8';ctx.beginPath();ctx.roundRect(12,12,Math.min(W-24,310),38,8);ctx.fill();ctx.fillStyle='#fff';ctx.font='700 16px system-ui';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('Droguería virtual · vista del shopper',23,31,Math.min(W-44,290))
}
const css=`<style>
#lv{--lvgreen:#185c47;--lvline:#d1e0d7;--lvsoft:#edf4ef;color:#183d35}
#lv *{box-sizing:border-box}
#lv .lvHero{background:linear-gradient(120deg,#0a4438,#276b52);color:white;border-radius:18px;padding:clamp(18px,3.2vw,36px);margin-bottom:15px}
#lv .lvHero h1{color:white;font-size:clamp(28px,4vw,43px);line-height:1.13;margin:5px 0 12px}
#lv .lvHero p{max-width:75ch;margin:0}
#lv .lvBox{background:white;color:#183d35;border:1px solid var(--lvline);border-radius:15px;padding:clamp(12px,2vw,24px);margin:14px 0}
#lv h2{color:#183d35;font-size:clamp(21px,3vw,27px);line-height:1.25;margin:0 0 12px}
#lv h3{color:#183d35;font-size:18px;margin:12px 0 6px}
#lv p{margin:8px 0}#lv .lvBox b,#lv .lvPanel b,#lv .lvNotice b{color:#183d35}#lv .lvBox .lvGood{color:#166443}#lv .lvBox .lvBad{color:#9e4835}#lv button.lvPrimary b,#lv button[aria-pressed=true] b{color:inherit}#lv .lvHero p{color:#e3f0e8}
#lv .lvActions{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin:9px 0}
#lv button{font-size:14px;line-height:1.3;border:1px solid #bdd2c6;padding:10px 13px;border-radius:8px;color:#164c3c;background:#fff;cursor:pointer}
#lv button:hover{background:#ebf5ee}
#lv button.lvPrimary,#lv button[aria-pressed=true]{background:#176550;color:#fff;border-color:#176550}
#lv button:disabled{opacity:.5;cursor:not-allowed}
#lv .lvGrid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(260px,1fr);gap:14px;align-items:start}
#lv .lvFormats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#lv .lvFormats button{text-align:left;padding:12px}
#lv .lvFormats b{display:block;font-size:18px}
#lv .lvFormats span{font-size:13px}
#lv .lvPanel{background:#f0f6f1;color:#183d35;border:1px solid var(--lvline);padding:12px;border-radius:12px}
#lv .lvNotice{color:#183d35;border-left:4px solid #287752;background:#edf5ee;padding:12px;border-radius:7px;margin:10px 0}
#lv .lvSmall{font-size:13px;color:#496c60}
#lv select,#lv textarea{display:block;width:100%;padding:10px;font:inherit;border:1px solid #b9cfc3;border-radius:8px;background:white;color:#183d35}
#lv label{font-weight:650;font-size:14px}
#lv .lvCanvas{display:block;width:100%;height:auto;aspect-ratio:16/9;background:#dbe5e0;border:1px solid #b2c7bc;border-radius:11px;touch-action:pan-y}
#lv .lvControls{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:8px 0}
#lv .lvControls button{min-width:52px;padding:9px}
#lv .lvMap{position:relative;aspect-ratio:1;background:#e9ede5;border:2px solid #849e8e;border-radius:8px;overflow:hidden}
#lv .lvMap button{position:absolute;display:grid;place-items:center;padding:2px 3px;line-height:1.1;color:#183d35;font-size:clamp(9px,1.1vw,12px);font-weight:750;box-shadow:0 1px 3px #25463437;border:1px solid #fff9;overflow:hidden;overflow-wrap:normal;z-index:2}
#lv .lvMap button[aria-pressed=true]{outline:3px solid #174b3c;outline-offset:1px;color:#183d35}
#lv .lvStats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,125px),1fr));gap:7px;margin:10px 0}
#lv .lvStat{padding:9px;border:1px solid var(--lvline);background:white;border-radius:9px;overflow-wrap:anywhere;font-size:13px}
#lv .lvStat b{display:block;font-size:clamp(18px,2.4vw,24px);margin-top:2px;color:#164e3d}
#lv .lvLegend{display:flex;flex-wrap:wrap;gap:5px;margin:7px 0;font-size:12px}
#lv .lvLegend span,#lv .lvTag{padding:4px 7px;border-radius:6px;color:#213932;font-weight:700;display:inline-block;font-size:12px}
#lv .lvZone{color:#183d35!important;background:#fff!important;border-radius:6px;padding:3px 5px;font-weight:700;font-size:12px}
#lv .lvOrg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
#lv .lvOrg button{min-width:0;min-height:85px;text-align:left;position:relative;word-break:normal}
#lv .lvOrg button b{display:block;font-size:15px}
#lv .lvOrg button[aria-pressed=true],#lv .lvShelf button[aria-pressed=true]{outline:3px solid #134d3c;outline-offset:1px;color:#173e35}
#lv .lvShelf{display:grid;grid-template-columns:80px repeat(var(--cols),minmax(0,1fr));gap:5px;background:#dce7de;border:5px solid #456f5d;border-radius:10px;padding:5px}
#lv .lvShelf .lvRowName{align-self:center;font-weight:750;font-size:12px}
#lv .lvShelf button{padding:6px 3px;min-height:100px;color:#123b30;overflow-wrap:anywhere;text-align:center;min-width:0;font-size:12px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:5px}
#lv .lvPack{width:32px;height:43px;border-radius:4px;background:linear-gradient(90deg,#d7dad3,#fff 32%,#fff 68%,#b9c6bb);border:1px solid #afbeb3;display:grid;place-items:center}
#lv .lvPack span{width:100%;height:16px}
#lv .lvScroll{overflow-x:auto}
#lv table{border-collapse:collapse;width:100%;font-size:14px}
#lv td,#lv th{padding:8px;border-bottom:1px solid var(--lvline);text-align:right;white-space:nowrap}
#lv td:first-child,#lv th:first-child{text-align:left;white-space:normal}
#lv th{background:#e7f0e9}
#lv .lvGood{color:#166443}#lv .lvBad{color:#9e4835}
#lv .lvCheck{padding:10px;border-bottom:1px solid var(--lvline)}
#lv .lvProgress{width:100%;accent-color:#237451}
#lv .lvSource{font-size:13px;color:#496c60}
@media(max-width:850px){#lv .lvGrid{grid-template-columns:1fr}#lv .lvMap{max-width:390px;margin:auto}#lv .lvShelf{grid-template-columns:62px repeat(var(--cols),minmax(0,1fr))}#lv .lvShelf button{font-size:11px;min-height:88px}}
@media(max-width:480px){#lv .lvFormats button,#lv .lvOrg button{padding:7px;font-size:12px}#lv .lvFormats b,#lv .lvOrg button b{font-size:13px}#lv .lvShelf{gap:3px;grid-template-columns:50px repeat(var(--cols),minmax(0,1fr))}#lv .lvShelf .lvRowName{font-size:10px}#lv .lvShelf button{font-size:10px;padding:4px 1px}#lv .lvShelf .lvPack{width:24px;height:34px}}
#lv .lvView{position:relative}
#lv .lvCanvas[hidden]{display:none!important}
#lv .lvHUD{position:absolute;top:9px;left:9px;right:9px;display:flex;justify-content:space-between;align-items:center;pointer-events:none}
#lv .lvHUD span{color:white;background:#124735e8;padding:7px 10px;border-radius:6px;font-size:13px;font-weight:700}
#lv .lvHUD button{pointer-events:auto;background:#fff}
#lv.lvExpanded .lvGrid{grid-template-columns:1fr}
#lv.lvExpanded .lvMap{max-width:400px;margin:auto}
#lv .lvProduct{display:grid;grid-template-columns:110px 1fr;gap:13px;align-items:start}
#lv .lvLargePack{border-radius:14px 14px 7px 7px;box-shadow:0 5px 12px #1b422533;background:linear-gradient(90deg,#d5dbd6,#fff 27%,#fff 68%,#c8d1c9);min-height:160px;display:flex;flex-direction:column;text-align:center;justify-content:space-around;padding:8px;font-size:12px;border-top:15px solid var(--pack);border-bottom:18px solid var(--pack)}
#lv .lvLargePack strong{font-size:14px;color:#193d38}
#lv .lvPack{width:58px;height:76px;padding:3px;display:flex;flex-direction:column;justify-content:center;gap:2px;border-top:9px solid var(--pack);border-bottom:12px solid var(--pack);background:linear-gradient(90deg,#d7ddd8,#fff 30%,#fff 70%,#c5d0c7);box-shadow:2px 3px 4px #35584920;overflow:hidden}
#lv .lvPack small{font-weight:800;font-size:9px;line-height:1.12;color:#233f34;text-align:center}
#lv .lvPack span{height:auto;font-size:9px;line-height:1.1;color:#233f34;text-align:center}
#lv .lvRoutineProducts{max-height:230px;overflow:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:5px;margin:8px 0}
#lv .lvRoutineProducts label{font-size:14px;display:flex;align-items:start;gap:6px;background:white;border-radius:6px;padding:7px;border:1px solid #d1e0d7}
#lv .lvGrid{grid-template-columns:minmax(0,2.35fr) minmax(245px,1fr)}
@media(max-width:850px){#lv .lvGrid{grid-template-columns:1fr}#lv .lvPack{width:45px;height:65px}}
</style>`
window.labvirtual=function(app){
 let format=0,mode='guiada',heat=true,people=true,playing=false,following=false,selected=0,focus=0,time=0,slotSelected=null,productSelected=null,sceneDirty=true,walk=[],frame=0,last=0,prevEvent=-1,speed=2.25,changed=false,disposed=false
 let saved={};try{saved=JSON.parse(localStorage.getItem('labvirtual120')||'{}')||{}}catch{}
 const persist=()=>{try{saved[format]={state:clone(state),note:e('Note').value};localStorage.setItem('labvirtual120',JSON.stringify(saved))}catch{}}
 let f=floor(format),baseline=initial(format),state=clone(baseline),base=model(format,baseline),data=model(format,state),cam={x:f.entrance[0],z:f.entrance[1],yaw:0}
 const valid=s=>s&&s.layout?.length===9&&new Set(s.layout).size===9&&s.layout.every(x=>Number.isInteger(x)&&x>=0&&x<9)&&Array.isArray(s.shelves)&&s.shelves.length===9&&s.shelves.every((a,k)=>Array.isArray(a)&&a.length===baseline.shelves[k].length&&a.filter(Boolean).length===formats[format].amount[k]&&new Set(a.filter(Boolean)).size===a.filter(Boolean).length&&a.every(id=>!id||product(k,id)))
 if(valid(saved[format]?.state)){state=clone(saved[format].state);data=model(format,state)}
 app.innerHTML=css+`<div id="lv">
 <div class="lvHero"><h1>Laboratorio virtual CATMAN</h1><p>Recorre una droguería 3D, reconoce marcas, explora rutinas por necesidad y observa cómo se mueven los compradores, reorganiza categorías y lineales, y demuestra a la gerencia qué mejora tu propuesta.</p></div>
 <p class="lvSmall">Caso educativo de una droguería colombiana inspirado en el tipo de surtido de Cruz Verde. Marcas y familias de producto de fuentes públicas; envases ilustrados (no fotos oficiales), presentaciones didácticas, precios, costos, resultados y clientes simulados. No copiamos tu Excel ni medimos miradas reales.</p>
 <section class="lvBox"><h2>1. Elige una droguería</h2><div id="lvFormats" class="lvFormats"></div><div class="lvActions"><button data-lvmode="guiada" aria-pressed="true">Recorrido guiado</button><button data-lvmode="libre" aria-pressed="false">Exploración libre</button><button data-lvmode="reto" aria-pressed="false">Reto de gerencia</button></div>
 <div id="lvBrief" class="lvNotice"></div><button id="lvSpeak">Escuchar explicación</button> <button id="lvSilence">Detener narración</button><p id="lvVoice" class="lvSmall" role="status">Narración opcional con la voz española disponible en tu dispositivo.</p></section>
 <section class="lvBox"><h2>2. Entra y recorre la droguería</h2><div class="lvGrid"><div>
 <div class="lvView" id="lvView"><canvas id="lvCanvas" class="lvCanvas" width="1280" height="720" tabindex="0" aria-label="Tienda 3D. Camina, gira y selecciona productos."></canvas><canvas id="lvFallback" class="lvCanvas" width="1280" height="720" tabindex="0" hidden aria-label="Vista alternativa de recorrido"></canvas><div class="lvHUD"><span id="lvRenderStatus">Vista 3D</span><button id="lvExpand">Ampliar vista</button></div></div><div id="lvProductPick" class="lvPanel" style="margin-top:8px"><b>Explora un producto</b><p>Acércate a una góndola y toca un envase para ver su nombre, clasificación e indicadores. Puedes abrir el planograma desde el menú inferior.</p></div>
 <div class="lvControls"><button id="lvLeft">Girar izquierda</button><button id="lvForward">Avanzar</button><button id="lvBack">Retroceder</button><button id="lvRight">Girar derecha</button><button id="lvHome">Entrada</button></div>
 <p class="lvSmall">Usa los botones o las teclas del teclado: W/S para caminar y A/D para girar cuando la vista está enfocada. Toca una categoría del plano para caminar hasta ella o arrastra la escena para girar la cámara. La cámara se detiene ante los muebles. Toca un producto visible para inspeccionarlo; si tocas el mueble desde lejos, te acercarás.</p>
 <div class="lvActions"><button id="lvHeat" aria-pressed="true">Tráfico visible</button><button id="lvPeople" aria-pressed="true">Compradores visibles</button><button id="lvFollow" aria-pressed="false">Seguir comprador</button></div><div id="lvLocation" class="lvNotice" role="status"></div>
 </div><div><div class="lvPanel"><h3>Mapa de orientación</h3><div id="lvMap" class="lvMap"></div><div class="lvLegend"><span style="background:#f1b4a9">Caliente · ≥60 %</span><span style="background:#f2d58f">Templada · 40–59 %</span><span style="background:#c8dcf3">Fría · &lt;40 %</span></div><p class="lvSmall">Umbrales de enseñanza: porcentaje de los 120 compradores simulados que pasan cerca del mueble. No son clasificación oficial ni medición real de Cruz Verde.</p><label>Acercarme a una categoría<select id="lvJump"></select></label><button id="lvGo" class="lvPrimary">Caminar hacia el mueble</button></div></div></div>
 <div class="lvPanel" style="margin-top:10px"><h3>Comprador virtual</h3><label>Misión de compra<select id="lvMission"></select></label><p id="lvShopper"></p><div class="lvActions"><button id="lvPlay" class="lvPrimary">Reproducir recorrido</button><button id="lvPrev">Paso anterior</button><button id="lvNext">Siguiente paso</button><button id="lvRestart">Reiniciar</button></div><label>Avance del recorrido<input class="lvProgress" id="lvTime" type="range" min="0" max="1" step=".1" value="0"></label><p id="lvEvent" class="lvNotice"></p><div id="lvBasket"></div><button id="lvExplainStep">Explicar este momento</button></div></section>
 <section class="lvBox"><h2>3. Analiza las zonas y reorganiza categorías</h2><p>Selecciona un bloque y después otro para intercambiarlos (también puedes arrastrar y soltar). La tienda y las rutas se recalculan con los mismos 120 compradores: si mueves una categoría destino, pueden cambiar los pasillos y las zonas.</p><div class="lvOrg" id="lvOrg"></div><div id="lvChange" class="lvNotice" role="status">Selecciona dos bloques para intercambiarlos.</div><div class="lvActions"><button id="lvSuggest">Comparar un cambio razonado</button><button id="lvReset">Restaurar distribución y surtido inicial</button></div><div id="lvSuggestion"></div><div id="lvZoneData" class="lvScroll"></div></section>
 <section class="lvBox"><h2>4. Entra al mueble, arma una rutina y construye el planograma</h2><p>Elige una categoría, revisa sus subcategorías de compra y organiza sus referencias. Cada posición es un frente de enseñanza; las alturas afectan la atención y el producto elegido. Mueve sin perder la lógica de compra.</p><label>Categoría del mueble<select id="lvCategory"></select></label><div id="lvTree" class="lvPanel"></div><div id="lvRoutine" class="lvPanel" style="margin-top:12px"></div><div id="lvShelf" class="lvShelf" style="margin-top:10px"></div><div id="lvShelfMsg" class="lvNotice" role="status"></div><div id="lvAssort" class="lvScroll"></div><div class="lvPanel" id="lvReplacePanel"><h3>Gestiona el surtido</h3><p>Selecciona una referencia en la tabla y sustitúyela por otra referencia didáctica disponible para este formato. Conserva el número de referencias del mueble.</p><label>Referencia alternativa<select id="lvAlternative"></select></label><button id="lvReplace">Sustituir referencia seleccionada</button><button id="lvGroup">Agrupar por subcategoría</button></div><p><a href="#mirada">Abrir laboratorio de Eye Tracking y lineales (15 retos especializados)</a></p></section>
 <section class="lvBox"><h2>5. Comité comercial · antes y después</h2><p>Las cifras se comparan sobre 120 visitas simuladas, no son resultados mensuales. El modelo conserva las intenciones de compra y cambia el recorrido, las oportunidades de observar y las compras. Evalúa todo el negocio y la experiencia, no solo una categoría.</p><div id="lvCompare"></div><div id="lvChecks"></div><label>Mi recomendación a gerencia<textarea id="lvNote" rows="4" placeholder="Qué cambié, por qué, qué efectos observé y cómo lo validaría en tienda…"></textarea></label><div class="lvActions"><button id="lvExport" class="lvPrimary">Descargar resultados y recomendación CSV</button><button id="lvRead">Escuchar balance</button></div></section>
 <section class="lvBox"><h2>Conceptos y base de la simulación</h2><details open><summary>Tráfico, atención y conversión no son lo mismo</summary><p><b>Tráfico:</b> visitantes únicos que pasan cerca de la categoría / 120. <b>Atención estimada:</b> personas simuladas que miran el mueble / visitantes que pasan cerca. <b>Conversión:</b> compradores de esa categoría / personas que pasan cerca. Una mirada no implica compra.</p><p>Las zonas indican tráfico, no fijaciones de la mirada. Para medir Eye Tracking en realidad se requiere un método de investigación específico. Aquí las probabilidades son supuestos didácticos. El modelo permite una compra de un SKU por categoría y visitante. Las compras espontáneas se registran al pasar cerca del mueble; no se agrega un desvío adicional por esa compra. El margen es precio menos costo neto por unidad, no utilidad neta.</p></details>
 <details><summary>Roles, jerarquías y rutas</summary><p>Los roles de destino, rutina, conveniencia y ocasión dependen de la estrategia del retailer y la misión de compra. Motivacional es una intención/exhibición de crecimiento en esta práctica, no un rol ECR universal. La clasificación de enseñanza usa unidades, mundos y niveles de necesidad. Las denominaciones y asociaciones son orientativas, no reproducen el árbol corporativo completo; el rol depende de la estrategia de cada tienda. Las rutinas de uso se distinguen de los roles comerciales. Las categorías agrupan necesidades; las rutas se calculan por el camino transitable más corto con pequeñas variaciones entre compradores. No se modelan prescripción, restricciones sanitarias, dimensiones reales de envases, colas, promociones, sustitución entre categorías ni efectos del precio. No es una reproducción de una tienda real.</p></details>
 <details><summary>Fuentes públicas de productos y rutinas</summary><div id="lvSources"></div><p>Las fuentes verifican familias y ejemplos públicos, no todas las presentaciones, condiciones ni disponibilidad de cada SKU. El envase se representa con una ilustración original de marca y tipo; los códigos LAB son inventados. Las rutinas se usan para estudiar surtido y venta cruzada, no son recomendaciones sanitarias.</p></details><details><summary>Fuentes de estudio y límites</summary><p><a href="https://doi.org/10.1016/j.cie.2020.106919" target="_blank" rel="noopener">Retail facility layout considering shopper path (2021)</a>: la distribución puede modificar el recorrido y exposición a departamentos.</p><p><a href="https://www.gs1.ch/de/media/1773" target="_blank" rel="noopener">ECR Europe · Efficient Assortment, Best Practices Report</a>: estructura de categorías, roles y surtido eficiente basados en necesidades.</p><p><a href="https://www.sciencedirect.com/science/article/pii/S0969698914000642" target="_blank" rel="noopener">Vision (im)possible? Effects of in-store signage on visual attention (2014)</a>: evidencia de campo sobre señalización y atención, no probabilidades aplicadas directamente a Cruz Verde.</p><p><a href="https://blog.cruzverde.com.co/seccion/nuestros-servicios/droguerias.html" target="_blank" rel="noopener">Cruz Verde Colombia · Droguerías</a>: descripción pública del mix de salud, belleza y cuidado personal. No publica mapas de tráfico ni planogramas internos. Los tres formatos y todas las cifras del ejercicio son ficticios.</p></details></section>
 <div class="lvActions"><a href="#flujo">Customer Flow original</a><a href="#mirada">Eye Tracking original</a><a href="#niveles-13">Gestión de espacios</a></div></div>`
 const e=id=>document.getElementById('lv'+id),root=e(''),canvas=e('Canvas'),fallback=e('Fallback')
 let routineIndex=0,routineSelection=new Set(),expanded=false,webgl=true,lastScene=0;
 e('Sources').innerHTML=publicCatalog.sources.map(([name,url])=>'<p><a href="'+url+'" target="_blank" rel="noopener">'+name+'</a></p>').join('');
 e('Expand').onclick=()=>{expanded=!expanded;root.classList.toggle('lvExpanded',expanded);e('Expand').textContent=expanded?'Reducir vista':'Ampliar vista';sceneDirty=true};
 function unit(k){return k===7?'Bienestar y consumo':'Belleza y cuidado personal'}
 function world(k,p){if(k===7)return p.macro==='Vitaminas y minerales'?'Vitaminas y suplementos':'Alimentos bienestar y consumo';return cat[k].world}
 function inspect(k,id){let p=product(k,id);if(!p)return;const buys=data.buyers.reduce((n,b)=>n+b.purchased.filter(x=>x.id===id).length,0);e('ProductPick').innerHTML='<div class="lvProduct"><div class="lvLargePack" style="--pack:'+p.color+'"><small>'+p.brand+'</small><strong>'+p.line+'</strong><span>'+p.type+'</span></div><div><h3>'+p.name+'</h3><p><b>Categoria:</b> '+unit(k)+' / '+world(k,p)+' / '+p.macro+' / '+p.sub+' / '+p.level2+'</p><p><b>Precio:</b> '+money(p.price)+' · <b>Margen:</b> '+pct((p.price-p.cost)/p.price*100)+' · <b>Compras simuladas:</b> '+buys+' de 120 visitas.</p><p class="lvSmall">Rol propuesto: '+cat[k].role+'. Envase ilustrado, precio y margen simulados. <a target="_blank" rel="noopener" href="'+publicCatalog.sources[p.source][1]+'">Fuente de la familia pública</a></p><button id="lvOpenPicked">Ver este producto en su planograma</button></div></div>';e('OpenPicked').onclick=()=>{setFocus(k);productSelected=id;drawShelf();e('Category').scrollIntoView({behavior:'smooth',block:'center'})}}
 function renderRoutine(reset=false){
   if(reset){routineIndex=0;routineSelection.clear()}
   const rs=publicCatalog.routines[focus];if(!rs||!e('Routine'))return;routineIndex=Math.min(routineIndex,rs.length-1);const r=rs[routineIndex],items=state.shelves[focus].filter(Boolean).map(id=>product(focus,id));
   const brandMatch=p=>focus!==3||(routineIndex===0?p.brand==='L’Oréal Paris'&&p.line.includes('Hidra'):routineIndex===1?p.brand==='Pantene'&&p.line.includes('Restauración'):routineIndex===2?p.brand==='Sedal'&&p.line.includes('Rizos'):p.brand==='Dove'&&p.line.includes('Reconstrucción'));
   e('Routine').innerHTML='<h3>Construye una rutina de compra</h3><label>Necesidad / familia<select id="lvRoutineSelect">'+rs.map((x,i)=>'<option value="'+i+'" '+(i===routineIndex?'selected':'')+'>'+x[0]+' · '+x[1]+'</option>').join('')+'</select></label><p><b>Pasos y productos:</b> '+r[2]+'</p><p>'+r[3]+'</p><p class="lvSmall"><a href="'+publicCatalog.sources[r[4]][1]+'" target="_blank" rel="noopener">Consultar fuente pública</a> · Agrupación comercial didáctica, no prescripción ni rutina obligatoria.</p><b>Encargo de gerencia</b><p>Identifica al menos una referencia pertinente para cada tipo objetivo de esta misión, sin mezclar categorías. Selecciónalas en el surtido actual; si falta alguna, indica qué incorporarías.</p><div class="lvRoutineProducts">'+items.map(p=>'<label><input type="checkbox" data-routine-id="'+p.id+'" '+(routineSelection.has(p.id)?'checked':'')+'> '+p.name+'</label>').join('')+'</div><button id="lvRoutineCheck" class="lvPrimary">Comprobar selección</button><p id="lvRoutineResult" role="status"></p>';
   e('RoutineSelect').onchange=()=>{routineIndex=+e('RoutineSelect').value;routineSelection.clear();renderRoutine()};
   e('Routine').querySelectorAll('[data-routine-id]').forEach(x=>x.onchange=()=>{if(x.checked)routineSelection.add(x.dataset.routineId);else routineSelection.delete(x.dataset.routineId)});
   e('RoutineCheck').onclick=()=>{const picked=items.filter(p=>routineSelection.has(p.id)),good=picked.filter(brandMatch),target=r[5],present=target.filter(t=>items.some(p=>brandMatch(p)&&p.type===t)),missing=target.filter(t=>!present.includes(t)),covered=target.filter(t=>good.some(p=>p.type===t)),extra=picked.filter(p=>!brandMatch(p)||!target.includes(p.type));e('RoutineResult').innerHTML='<b>'+covered.length+' de '+target.length+' tipos identificados.</b> '+(missing.length?'No disponibles en este formato: '+missing.join(', ')+'. Propón incorporarlos o registra la necesidad. ':'')+(extra.length?'Revisa referencias que no pertenecen a la necesidad/serie elegida: '+extra.map(p=>p.brand+' '+p.type).join(', ')+'. ':'')+(covered.length===present.length&&!extra.length&&present.length?'Bien: identificaste los tipos disponibles. Ahora revisa su bloque en el planograma.':'Revisa los tipos pendientes: '+present.filter(t=>!covered.includes(t)).join(', ')+'.')};
 }

 const option=(v,t)=>'<option value="'+v+'">'+t+'</option>'
 const heightNames=['Superior','Ojos','Manos','Inferior']
 const say=t=>{
  if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){e('Voice').textContent='La voz no está disponible en este navegador. Consulta el texto.';return}
  try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='es-CO';let voices=speechSynthesis.getVoices();let v=voices.find(x=>x.lang.toLowerCase()==='es-co')||voices.find(x=>x.lang.startsWith('es-'));if(v)u.voice=v;u.rate=.94;u.onerror=()=>{if(!disposed)e('Voice').textContent='La narración no pudo reproducirse. El texto permanece disponible.'};speechSynthesis.speak(u);e('Voice').textContent='Narración solicitada en español.'}catch{e('Voice').textContent='No se pudo iniciar la voz en este dispositivo.'}
 }
 function stopVoice(){try{window.speechSynthesis?.cancel()}catch{};e('Voice').textContent='Narración detenida.'}
 function fmtBrief(){
  const text=mode==='guiada'?'Misión: entra, sigue a un comprador y observa las zonas. Acércate a Dermocosmética, compara tráfico, atención y conversión. Después intercambia dos categorías y explica qué cambió.':mode==='libre'?'Explora sin restricciones. Camina hacia cualquier mueble, cambia el surtido y vuelve a comparar el recorrido. Puedes reiniciar la tienda cuando quieras.':'Gerencia Bogotá (simulada) pide aumentar el alcance de Dermocosmética, no reducir el margen conjunto y proteger el acceso a higiene bucal, higiene personal y primeros auxilios. Conserva las subcategorías de Dermocosmética agrupadas. Sustenta el diseño con resultados.'
  e('Brief').innerHTML='<b>'+(mode==='reto'?'Encargo de gerencia':'Tu objetivo')+'</b><p>'+text+'</p>'
 }
 function renderFormats(){e('Formats').innerHTML=formats.map((x,i)=>'<button data-fmt="'+i+'" aria-pressed="'+(i===format)+'"><b>'+x.name+'</b><span>'+x.label+'</span></button>').join('');e('Formats').querySelectorAll('button').forEach(b=>b.onclick=()=>switchFormat(+b.dataset.fmt))}
 function renderMap(){
  const n=f.n,abbr=['Dermocosm.','Belleza','Piel','Capilar','Hig. bucal','Hig. personal','Desechables','Bienestar','Auxilios'],cc=data.buyers[selected],route=cc.route.map(p=>((p[0]+.5)/n*100)+','+((p[1]+.5)/n*100)).join(' ')
  e('Map').innerHTML='<svg viewBox="0 0 100 100" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><polyline points="'+route+'" fill="none" stroke="#236a53" stroke-width="1.1" stroke-dasharray="2 1"/><circle id="lvCamDot" r="2" fill="#163f36" stroke="white" stroke-width=".7"/><circle id="lvShopDot" r="1.6" fill="#be872d" stroke="white" stroke-width=".6"/></svg>'+f.fixtures.map(fx=>{let k=state.layout[fx.i],z=zone(data.metrics[k].pass);return '<button type="button" data-map="'+k+'" aria-pressed="'+(k===focus)+'" style="left:'+((fx.x+.5)/n*100-12.5)+'%;top:'+((fx.z+.5)/n*100-5.5)+'%;width:25%;height:11%;background:'+(heat?zoneColor[z]+'b0':cat[k].color+'65')+'" aria-label="'+cat[k].name+' · '+z+'" title="'+cat[k].name+' · '+z+'">'+abbr[k]+'</button>'}).join('')+'<span style="position:absolute;left:42%;bottom:0;font-size:11px;font-weight:bold">Entrada</span><span style="position:absolute;right:0;bottom:4%;font-size:11px;font-weight:bold">Caja</span>'
  e('Map').querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>goTo(+b.dataset.map))
 }
 function updateDots(){
  let n=f.n,camdot=e('CamDot'),shopdot=e('ShopDot'),p=currentPoint()
  if(camdot){camdot.setAttribute('cx',(cam.x+.5)/n*100);camdot.setAttribute('cy',(cam.z+.5)/n*100)}
  if(shopdot){shopdot.setAttribute('cx',(p[0]+.5)/n*100);shopdot.setAttribute('cy',(p[1]+.5)/n*100)}
 }
 function currentPoint(){let a=data.buyers[selected].route,len=a.length-1,i=Math.min(len,Math.floor(time)),b=a[i],c=a[Math.min(len,i+1)],r=time-i;return [b[0]+(c[0]-b[0])*r,b[1]+(c[1]-b[1])*r]}
 function renderShopper(force=false){
  const b=data.buyers[selected],m=missions[b.mi],idx=b.events.findLastIndex(x=>x.at<=time+.01),event=b.events[Math.max(0,idx)],max=b.route.length-1
  e('Time').max=max;e('Time').value=clamp(time,0,max);e('Play').textContent=playing?'Pausar recorrido':'Reproducir recorrido'
  if(force||idx!==prevEvent){
   prevEvent=idx;e('Shopper').innerHTML='<b>'+m.who+'</b> · '+m.name+'<br><span class="lvSmall">'+m.tip+'</span>'
   e('Event').textContent=(Math.max(0,idx)+1)+' de '+b.events.length+' · '+event.text
   const finished=time>=max-.01,visits=b.encounters.filter(x=>x.at<=time+.01),basket=b.purchased.filter(x=>x.at<=time+.01)
   e('Basket').innerHTML='<p><b>Canasta '+(finished?'final':'hasta este momento')+'</b> · '+basket.length+' producto(s)</p><p>'+(basket.length?basket.map(x=>product(x.k,x.id).name).join(' · '):'Todavía no añade productos.')+'</p><p class="lvSmall">Ha pasado por: '+(visits.map(x=>cat[x.k].name).join(', ')||'ninguna categoría')+'. Atención estimada: '+(visits.filter(x=>x.look).map(x=>cat[x.k].name).join(', ')||'ninguna')+'.</p>'
  }
 }
 function updateLocation(){
  const fx=f.fixtures.reduce((a,b)=>dist([cam.x,cam.z],a.stop)<dist([cam.x,cam.z],b.stop)?a:b),k=state.layout[fx.i],m=data.metrics[k]
  e('Location').innerHTML='<b>'+ (dist([cam.x,cam.z],fx.stop)<2?'Frente a '+cat[k].name:'Estás cerca de '+cat[k].name)+'</b> · '+zone(m.pass)+' · '+pct(m.pass/N*100)+' de alcance.<br><span class="lvSmall">Puedes abrir su planograma en la sección 4.</span> <button id="lvInspect" type="button">Abrir este mueble</button>';e('Inspect').onclick=()=>{setFocus(k);e('Category').scrollIntoView({behavior:'smooth',block:'center'})}
 }
 function setFocus(k){if(focus!==k){routineIndex=0;routineSelection.clear()}focus=k;slotSelected=null;productSelected=null;e('Category').value=k;e('Jump').value=k;renderShelf();renderMap()}
 function goTo(k){setFocus(k);following=false;e('Follow').setAttribute('aria-pressed','false');e('Follow').textContent='Seguir comprador';playing=false;const to=f.fixtures[state.layout.indexOf(k)].stop;let start=[Math.round(cam.x),Math.round(cam.z)];if(!f.free(...start))start=f.entrance;walk=pathfind(f,start,to);cam.x=start[0];cam.z=start[1];e('Location').textContent='Caminando hacia '+cat[k].name+'…';sceneDirty=true;renderShopper(true)}
 function moveCamera(d){following=false;walk=[];e('Follow').setAttribute('aria-pressed','false');e('Follow').textContent='Seguir comprador';const nx=cam.x+Math.sin(cam.yaw)*d,nz=cam.z-Math.cos(cam.yaw)*d;if(f.free(Math.round(nx),Math.round(nz))){cam.x=nx;cam.z=nz}else e('Location').textContent='Hay un mueble o límite de tienda. Gira para continuar por el pasillo.';sceneDirty=true;updateLocation()}
 function turn(a){following=false;walk=[];e('Follow').setAttribute('aria-pressed','false');e('Follow').textContent='Seguir comprador';cam.yaw+=a;sceneDirty=true;updateLocation()}
 function zoneShade(z){return zoneColor[z]+'42'}
 function renderOrg(){
  e('Org').innerHTML=f.fixtures.map(fx=>{let k=state.layout[fx.i],m=data.metrics[k],z=zone(m.pass);return '<button data-org="'+fx.i+'" draggable="true" aria-pressed="false" style="background:'+zoneShade(z)+'"><span class="lvSmall">'+fx.label+'</span><b>'+cat[k].name+'</b><span class="lvZone">'+z+' · '+pct(m.pass/N*100)+'</span></button>'}).join('')
  let start=null,drag=null
  function swap(i,j){if(i===j){start=null;renderOrg();return}const a=state.layout[i],b=state.layout[j];[state.layout[i],state.layout[j]]=[b,a];recompute('Intercambiaste '+cat[a].name+' y '+cat[b].name+'. Observa cómo cambian las zonas.')}
  e('Org').querySelectorAll('button').forEach(b=>{let i=+b.dataset.org;b.onclick=()=>{if(start===null){start=i;b.setAttribute('aria-pressed','true');e('Change').textContent='Seleccionaste '+cat[state.layout[i]].name+'. Elige el bloque de destino.'}else swap(start,i)};b.ondragstart=ev=>{drag=i;ev.dataTransfer.setData('text/plain','labvirtual');ev.dataTransfer.effectAllowed='move'};b.ondragover=ev=>{if(drag!==null)ev.preventDefault()};b.ondrop=ev=>{ev.preventDefault();if(drag!==null)swap(drag,i)};b.ondragend=()=>{drag=null}})
  e('ZoneData').innerHTML='<table><thead><tr><th>Categoría</th><th>Rol didáctico</th><th>Pasaron / 120</th><th>Miraron / pasaron</th><th>Compraron / pasaron</th><th>Zona</th></tr></thead><tbody>'+cat.map((c,k)=>{let m=data.metrics[k];return '<tr><td>'+c.name+'</td><td>'+c.role+'</td><td>'+m.pass+' / '+N+'</td><td>'+m.look+' / '+m.pass+'</td><td>'+m.buy+' / '+m.pass+'</td><td>'+zone(m.pass)+'</td></tr>'}).join('')+'</tbody></table>'
 }
 function drawShelf(){
  let k=focus,a=state.shelves[k],cols=a.length/4,g=shelfCheck(k,a);e('Shelf').style.setProperty('--cols',cols)
  const groups=[...new Set(sku[k].map(p=>p.sub))],colors=['#d9e8d8','#efdcad','#d6e3f3','#edd3e8','#e4e8c0','#d8ddda']
  function groupColor(sub){return colors[groups.indexOf(sub)%colors.length]}
  e('Tree').innerHTML='<b>Jerarquía de práctica:</b> '+unit(k)+' → '+cat[k].world+' → macrocategoría → nivel 1 → nivel 2'+'<div class="lvLegend">'+g.map(x=>'<span style="background:'+groupColor(x.sub)+'">'+(x.ok?'✓ ':'○ ')+x.sub+'</span>').join('')+'</div><span class="lvSmall">'+g.filter(x=>x.ok).length+'/'+g.length+' subcategorías agrupadas. Los colores de las etiquetas indican necesidades, no tráfico.</span>'
  e('Shelf').innerHTML=heightNames.map((h,r)=>'<div class="lvRowName">'+h+'</div>'+a.slice(r*cols,(r+1)*cols).map((id,j)=>{let i=r*cols+j,p=id?product(k,id):null;return '<button type="button" draggable="true" data-slot="'+i+'" aria-pressed="'+(slotSelected===i)+'" style="background:'+(p?groupColor(p.sub):'#f6f7f2')+'">'+(p?'<div class="lvPack" style="--pack:'+p.color+'"><small>'+p.brand+'</small><span>'+p.type+'</span></div><b>'+p.name+'</b><span>'+p.macro+' / '+p.sub+'</span><span>'+money(p.price)+'</span>':'Frente libre')+'</button>'}).join('')).join('')
  let drag=null
  function swap(i,j){if(i===j){slotSelected=null;drawShelf();return}let a=state.shelves[focus];[a[i],a[j]]=[a[j],a[i]];slotSelected=null;recompute('Cambiaste dos frentes de '+cat[focus].name+'. Se actualizaron la atención y las compras.');e('ShelfMsg').textContent='Cambio guardado: revisa la coherencia de las subcategorías y compara los indicadores.'}
  e('Shelf').querySelectorAll('button').forEach(b=>{let i=+b.dataset.slot;b.onclick=()=>{if(slotSelected===null){slotSelected=i;drawShelf();e('ShelfMsg').textContent='Frente seleccionado. Toca otro frente para intercambiar posiciones.'}else swap(slotSelected,i)};b.ondragstart=ev=>{drag=i;ev.dataTransfer.setData('text/plain','lv-shelf')};b.ondragover=ev=>{if(drag!==null)ev.preventDefault()};b.ondrop=ev=>{ev.preventDefault();if(drag!==null)swap(drag,i)};b.ondragend=()=>{drag=null}})
  let items=a.filter(Boolean),alternatives=sku[k].filter(p=>!items.includes(p.id))
  e('Assort').innerHTML='<table><thead><tr><th>Selecciona producto</th><th>Subcategoría</th><th>Precio neto</th><th>Costo neto</th><th>Margen bruto %</th></tr></thead><tbody>'+items.map(id=>{let p=product(k,id);return '<tr><td><button data-prod="'+p.id+'" aria-pressed="'+(productSelected===id)+'">'+p.name+' · '+p.id+'</button></td><td>'+p.sub+'</td><td>'+money(p.price)+'</td><td>'+money(p.cost)+'</td><td>'+pct((p.price-p.cost)/p.price*100)+'</td></tr>'}).join('')+'</tbody></table>'
  e('Assort').querySelectorAll('[data-prod]').forEach(b=>b.onclick=()=>{productSelected=b.dataset.prod;inspect(focus,productSelected);drawShelf();e('ShelfMsg').textContent='Referencia seleccionada: '+product(focus,productSelected).name+'. Elige una alternativa si quieres sustituirla.'})
  e('Alternative').innerHTML=alternatives.length?alternatives.map(p=>option(p.id,p.name+' · '+p.sub)).join(''):'<option>El surtido grande contiene todas las referencias del catálogo de práctica.</option>'
  e('Replace').disabled=!alternatives.length||!productSelected||!items.includes(productSelected);renderRoutine()
 }
 function renderShelf(){drawShelf();e('ShelfMsg').textContent='Arrastra un producto o toca dos frentes para intercambiar posiciones.'}
 function showComparison(){
  let bm=base.metrics[0],m=data.metrics[0],checks=evaluation(format,state,base,data)
  const rows=[['Ventas totales',money(base.sales),money(data.sales)],['Margen bruto total',money(base.margin),money(data.margin)],['Unidades totales',base.units,data.units],['Longitud media de recorrido (casillas)',base.journey.toFixed(1),data.journey.toFixed(1)],['Dermocosmética · exposición',pct(bm.pass/N*100),pct(m.pass/N*100)],['Atención condicional',pct(bm.look/(bm.pass||1)*100),pct(m.look/(m.pass||1)*100)],['Conversión de Dermocosmética',pct(bm.buy/(bm.pass||1)*100),pct(m.buy/(m.pass||1)*100)]]
  e('Compare').innerHTML='<div class="lvStats"><div class="lvStat">Margen de la propuesta<b>'+money(data.margin)+'</b></div><div class="lvStat">Cambio de margen<b class="'+(data.margin>=base.margin?'lvGood':'lvBad')+'">'+(data.margin>=base.margin?'+':'−')+money(Math.abs(data.margin-base.margin))+'</b></div><div class="lvStat">Alcance dermoco.<b>'+pct(m.pass/N*100)+'</b></div><div class="lvStat">Criterios alcanzados<b>'+checks.filter(x=>x.ok).length+'/'+checks.length+'</b></div></div><div class="lvScroll"><table><thead><tr><th>Indicador</th><th>Inicial</th><th>Tu propuesta</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table><h3>Efecto por categoría</h3><table><thead><tr><th>Categoría</th><th>Tráfico inicial / actual</th><th>Margen inicial</th><th>Margen actual</th></tr></thead><tbody>'+cat.map((c,k)=>'<tr><td>'+c.name+'</td><td>'+base.metrics[k].pass+' → '+data.metrics[k].pass+'</td><td>'+money(base.metrics[k].margin)+'</td><td>'+money(data.metrics[k].margin)+'</td></tr>').join('')+'</tbody></table></div>'
  e('Checks').innerHTML='<h3>Evaluación del encargo de gerencia</h3>'+checks.map(x=>'<div class="lvCheck"><b class="'+(x.ok?'lvGood':'lvBad')+'">'+(x.ok?'✓ ':'○ ')+x.label+'</b><p class="lvSmall">'+x.why+'</p></div>').join('')+'<p class="lvNotice">'+(checks.every(x=>x.ok)?'Cumpliste todos los indicadores de la simulación. Sustenta el resultado y explica cómo lo validarías en la tienda real.':'Ajusta tu propuesta hasta equilibrar experiencia de compra, agrupación y resultados. No todas las mejoras de tráfico son mejoras comerciales.')+'</p>'
 }
 function recompute(message){
  playing=false;time=0;following=false;walk=[];e('Follow').setAttribute('aria-pressed','false');e('Follow').textContent='Seguir comprador';prevEvent=-1;data=model(format,state);changed=true;persist();renderOrg();renderMap();renderShopper(true);drawShelf();showComparison();e('Suggestion').innerHTML='';e('Change').textContent=message;sceneDirty=true;updateLocation()
 }
 function switchFormat(i){
  persist();format=i;f=floor(i);baseline=initial(i);state=valid(saved[i]?.state)?clone(saved[i].state):clone(baseline);base=model(i,baseline);data=model(i,state);focus=0;routineIndex=0;routineSelection.clear();time=0;playing=false;following=false;walk=[];slotSelected=null;productSelected=null;prevEvent=-1;cam={x:f.entrance[0],z:f.entrance[1],yaw:0};e('Note').value=saved[i]?.note||'';e('Follow').setAttribute('aria-pressed','false');e('Follow').textContent='Seguir comprador';renderFormats();renderAll();e('Suggestion').innerHTML='';e('Change').textContent='Formato cambiado. Selecciona dos bloques para intercambiarlos.';sceneDirty=true
 }
 function renderAll(){fmtBrief();e('Jump').innerHTML=cat.map((c,k)=>option(k,c.name)).join('');e('Category').innerHTML=cat.map((c,k)=>option(k,c.name)).join('');e('Jump').value=focus;e('Category').value=focus;renderMap();renderOrg();renderShopper(true);renderShelf();showComparison();updateLocation()}
 // Event handlers and animation lifecycle; leaving this section stops animation and narration.
 e('Mission').innerHTML=missions.map((m,i)=>option(i,m.who+' · '+m.name)).join('')
 e('Mission').onchange=()=>{selected=data.buyers.findIndex(b=>b.mi===+e('Mission').value);time=0;playing=false;walk=[];prevEvent=-1;renderMap();renderShopper(true);sceneDirty=true}
 root.querySelectorAll('[data-lvmode]').forEach(b=>b.onclick=()=>{mode=b.dataset.lvmode;root.querySelectorAll('[data-lvmode]').forEach(x=>x.setAttribute('aria-pressed',x===b));fmtBrief()})
 e('Speak').onclick=()=>say(e('Brief').textContent)
 e('Silence').onclick=stopVoice
 e('ExplainStep').onclick=()=>say(e('Event').textContent+'. '+missions[data.buyers[selected].mi].tip+' El recorrido muestra exposición potencial, no una mirada comprobada.')
 e('Go').onclick=()=>goTo(+e('Jump').value)
 e('Category').onchange=()=>setFocus(+e('Category').value)
 e('Forward').onclick=()=>moveCamera(.75)
 e('Back').onclick=()=>moveCamera(-.75)
 e('Left').onclick=()=>turn(-Math.PI/8)
 e('Right').onclick=()=>turn(Math.PI/8)
 e('Home').onclick=()=>{following=false;playing=false;walk=[];cam={x:f.entrance[0],z:f.entrance[1],yaw:0};e('Follow').setAttribute('aria-pressed','false');e('Follow').textContent='Seguir comprador';sceneDirty=true;updateLocation();renderShopper(true)}
 function keyboard(ev){if(!root.contains(document.activeElement)||![canvas,fallback].includes(document.activeElement))return;const k=ev.key.toLowerCase();if(['w','s','a','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){ev.preventDefault();if(k==='w'||k==='arrowup')moveCamera(.75);else if(k==='s'||k==='arrowdown')moveCamera(-.75);else if(k==='a'||k==='arrowleft')turn(-Math.PI/8);else turn(Math.PI/8)}}
 canvas.addEventListener('keydown',keyboard);fallback.addEventListener('keydown',keyboard)
 let dragX=null,dragMoved=false;[canvas,fallback].forEach(view=>{view.addEventListener('pointerdown',ev=>{dragX=ev.clientX;dragMoved=false});view.addEventListener('pointermove',ev=>{if(dragX===null||!ev.buttons)return;let dx=ev.clientX-dragX;if(Math.abs(dx)>3){dragMoved=true;turn(dx*.006);dragX=ev.clientX}});view.addEventListener('pointerup',()=>{dragX=null});view.addEventListener('pointerleave',()=>{dragX=null});view.addEventListener('pointercancel',()=>{dragX=null})})
 function clickView(ev){
  if(dragMoved){dragMoved=false;return}const view=ev.currentTarget,rect=view.getBoundingClientRect(),X=(ev.clientX-rect.left)*view.width/rect.width,Y=(ev.clientY-rect.top)*view.height/rect.height,cs=Math.cos(cam.yaw),sn=Math.sin(cam.yaw),foc=view.width*.65
  if(webgl&&view===canvas){let p=window.CAT3D.pick(canvas,cam,X,Y);if(p&&p.dep<4.5){inspect(p.k,p.id);return}}
  let found=null
  for(const fx of f.fixtures){let dx=fx.x-cam.x,dz=fx.z-cam.z,dep=dx*sn-dz*cs;if(dep<.7)continue
   let x=canvas.width/2+(dx*cs+dz*sn)*foc/dep,y=canvas.height*.43+(1.64-1.05)*foc/dep,halfW=Math.max(20,fx.w*.54*foc/dep),halfH=Math.max(15,1.05*foc/dep)
   if(Math.abs(X-x)<halfW&&Math.abs(Y-y)<halfH&&(!found||dep<found.dep))found={dep,k:state.layout[fx.i]}
  }
  if(found)goTo(found.k)
 }
 canvas.addEventListener('click',clickView);fallback.addEventListener('click',clickView)
 e('Heat').onclick=()=>{heat=!heat;e('Heat').setAttribute('aria-pressed',heat);e('Heat').textContent=heat?'Tráfico visible':'Mostrar tráfico';renderMap();sceneDirty=true}
 e('People').onclick=()=>{people=!people;e('People').setAttribute('aria-pressed',people);e('People').textContent=people?'Compradores visibles':'Mostrar compradores';sceneDirty=true}
 e('Follow').onclick=()=>{following=!following;walk=[];e('Follow').setAttribute('aria-pressed',following);e('Follow').textContent=following?'Dejar de seguir':'Seguir comprador';if(following){playing=true;if(time>=data.buyers[selected].route.length-1)time=0;sceneDirty=true}renderShopper(true)}
 e('Play').onclick=()=>{walk=[];if(time>=data.buyers[selected].route.length-1)time=0;playing=!playing;renderShopper(true);sceneDirty=true}
 e('Restart').onclick=()=>{time=0;playing=false;prevEvent=-1;renderShopper(true);sceneDirty=true}
 e('Time').oninput=()=>{time=+e('Time').value;playing=false;renderShopper(true);sceneDirty=true}
 e('Next').onclick=()=>{let b=data.buyers[selected];time=b.events.find(x=>x.at>time+.01)?.at??b.route.length-1;playing=false;renderShopper(true);sceneDirty=true}
 e('Prev').onclick=()=>{let b=data.buyers[selected];time=b.events.findLast(x=>x.at<time-.01)?.at??0;playing=false;renderShopper(true);sceneDirty=true}
 e('Reset').onclick=()=>{state=clone(baseline);slotSelected=null;productSelected=null;recompute('Restauraste la distribución, los productos y los lineales iniciales.');renderShelf()}
 e('Replace').onclick=()=>{let k=focus,a=state.shelves[k],id=e('Alternative').value;if(!productSelected||!product(k,id)||a.includes(id))return;let pos=a.indexOf(productSelected);if(pos<0)return;a[pos]=id;productSelected=null;recompute('Sustituiste una referencia en '+cat[k].name+' manteniendo la capacidad.');e('ShelfMsg').textContent='Surtido actualizado. Revisa si conservas las necesidades de compra y el margen.'}
 e('Group').onclick=()=>{let a=state.shelves[focus],cols=a.length/4,items=a.filter(Boolean).sort((i,j)=>product(focus,i).sub.localeCompare(product(focus,j).sub)||i.localeCompare(j)),path=Array.from({length:4},(_,r)=>Array.from({length:cols},(_,j)=>r*cols+(r%2?cols-1-j:j))).flat(),blank=Array(a.length).fill(null),offset=Math.floor((a.length-items.length)/2);items.forEach((id,i)=>blank[path[offset+i]]=id);state.shelves[focus]=blank;slotSelected=null;recompute('Agrupaste '+cat[focus].name+' por necesidad. La distribución es didáctica, revisa el efecto comercial.');e('ShelfMsg').textContent='Agrupación aplicada. Revisa los indicadores antes de decidir si es la mejor opción.'}
 e('Suggest').onclick=()=>{
  e('Suggestion').textContent='Comparando cambios posibles…';let best=null,score=-Infinity
  const current=state.layout.indexOf(0)
  // Compara ocho intercambios posibles desde el estado actual. No se obliga a mover la categoría que no convenga.
  for(let i=0;i<9;i++){if(i===current)continue;const s=clone(state);[s.layout[current],s.layout[i]]=[s.layout[i],s.layout[current]];let v=model(format,s),checks=evaluation(format,s,base,v),pts=checks.filter(x=>x.ok).length*1e9+(v.margin-base.margin)*10+v.metrics[0].pass
   if(pts>score){score=pts;best={i,s,v,checks,other:state.layout[i]}}}
  if(!best){e('Suggestion').textContent='No hay alternativa que mostrar.';return}
  e('Suggestion').innerHTML='<div class="lvPanel"><h3>Una alternativa para discutir</h3><p>Intercambia Dermocosmética y '+cat[best.other].name+'. Entre ocho intercambios simples, esta opción obtiene '+best.checks.filter(x=>x.ok).length+' de '+best.checks.length+' criterios.</p><p>Alcance dermo: '+base.metrics[0].pass+' → '+best.v.metrics[0].pass+' de 120. Margen total: '+money(base.margin)+' → '+money(best.v.margin)+'.</p><p class="lvSmall">'+(best.checks.every(x=>x.ok)?'Cumple las condiciones simuladas; valida con evidencia de tienda.':'No cumple todo: '+best.checks.filter(x=>!x.ok).map(x=>x.label).join('; ')+'. No la consideres una recomendación final.')+'</p><button id="lvApplySuggestion">Probar esta alternativa</button></div>'
  e('ApplySuggestion').onclick=()=>{state=clone(best.s);recompute('Aplicaste la alternativa comparada. Evalúa todos los resultados.')}
 }
 e('Note').oninput=persist
 e('Read').onclick=()=>say('Margen inicial '+int(base.margin)+' pesos. Tu propuesta '+int(data.margin)+' pesos. '+evaluation(format,state,base,data).map(x=>(x.ok?'Cumplido: ':'Pendiente: ')+x.label).join('. '))
 e('Export').onclick=()=>{
  const rows=[['Laboratorio virtual CATMAN',formats[format].name,'Datos completamente simulados, 120 visitas'],['Categoría','Zona inicial','Zona propuesta','Pasaron antes','Pasaron después','Miraron antes','Miraron después','Compradores antes','Compradores después','Margen antes','Margen después'],...cat.map((c,k)=>[c.name,zone(base.metrics[k].pass),zone(data.metrics[k].pass),base.metrics[k].pass,data.metrics[k].pass,base.metrics[k].look,data.metrics[k].look,base.metrics[k].buy,data.metrics[k].buy,base.metrics[k].margin,data.metrics[k].margin]),['Total margen',base.margin,data.margin],['Evaluación',...evaluation(format,state,base,data).map(x=>x.label+': '+(x.ok?'Cumplido':'Pendiente'))],['Mi recomendación',e('Note').value],['Distribución',...state.layout.map((k,j)=>f.fixtures[j].label+': '+cat[k].name)],['Planograma','Categoría','Altura','Columna','Referencia','Subcategoría'],...cat.flatMap((c,k)=>state.shelves[k].map((id,i)=>['Frente',c.name,heightNames[Math.floor(i/(state.shelves[k].length/4))],i%(state.shelves[k].length/4)+1,id?product(k,id).name:'Libre',id?product(k,id).sub:'']))]
  const blob=new Blob(['\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Laboratorio_CATMAN_'+formats[format].name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
 }
 function tick(ts){
  if(disposed)return
  let dt=Math.min(.45,(ts-last)/1000||0);last=ts
  if(playing){let max=data.buyers[selected].route.length-1;time=Math.min(max,time+dt*speed);if(time>=max)playing=false;renderShopper(time>=max);sceneDirty=true}
  if(following){let b=data.buyers[selected],p=currentPoint(),next=b.route[Math.min(b.route.length-1,Math.floor(time)+1)],dx=next[0]-p[0],dz=next[1]-p[1];cam.x=p[0];cam.z=p[1];if(Math.abs(dx)+Math.abs(dz)>.04)cam.yaw=Math.atan2(dx,-dz);sceneDirty=true}
  if(walk.length){let step=dt*3.1;while(walk.length&&step>=0){let target=walk[0],dx=target[0]-cam.x,dz=target[1]-cam.z,d=Math.hypot(dx,dz);if(d<=step+.01){cam.x=target[0];cam.z=target[1];walk.shift();step-=d;if(!walk.length){cam.yaw=0;updateLocation()}}else{cam.x+=dx/d*step;cam.z+=dz/d*step;cam.yaw=Math.atan2(dx,-dz);break}}sceneDirty=true}
  if(sceneDirty&&(ts-lastScene>70||(!playing&&!walk.length&&!following))){lastScene=ts;if(webgl){webgl=!!window.CAT3D?.draw(canvas,f,state,data,cam,heat,time,selected,people,sku,cat,N,zone);if(webgl)e('RenderStatus').textContent='Vista 3D · '+window.CAT3D.mode(canvas);if(!webgl){canvas.hidden=true;fallback.hidden=false;e('RenderStatus').textContent='Vista alternativa: WebGL no disponible'}}if(!webgl)scene(fallback,f,state,data,cam,heat,time,selected,people);updateDots();sceneDirty=false}
  frame=requestAnimationFrame(tick)
 }
 e('Note').value=saved[format]?.note||''; renderFormats();renderAll();e('Follow').textContent='Seguir comprador';frame=requestAnimationFrame(tick)
 return ()=>{disposed=true;cancelAnimationFrame(frame);window.CAT3D?.release(canvas);try{window.speechSynthesis?.cancel()}catch{}}
}
})()
