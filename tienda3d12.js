/* WebGL original: true depth-tested geometry, locally drawn educational labels. No external assets. */
window.CAT3D=(()=>{
 const cache=new WeakMap(), faces=[];
 const hex=(s)=>{s=s.replace('#','');if(s.length===3)s=s.split('').map(x=>x+x).join('');return [parseInt(s.slice(0,2),16)/255,parseInt(s.slice(2,4),16)/255,parseInt(s.slice(4,6),16)/255]};
 const makeShader=(gl,type,src)=>{let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh};
 function create(canvas,sku,cat){
  const gl=canvas.getContext('webgl',{antialias:true,alpha:false,depth:true});let p=null;
  if(gl){p=gl.createProgram();
  gl.attachShader(p,makeShader(gl,gl.VERTEX_SHADER,`attribute vec3 pos;attribute vec3 col;attribute vec2 uv;attribute float tex;uniform vec3 eye;uniform vec2 yaw;uniform vec2 projection;varying vec3 vColor;varying vec2 vUv;varying float vTex;varying float dist;void main(){vec3 q=pos-eye;float x=q.x*yaw.x+q.z*yaw.y;float d=q.x*yaw.y-q.z*yaw.x;float y=q.y;gl_Position=vec4(x*projection.x,y*projection.y+0.14*d,1.0067*d-.2007,d);vColor=col;vUv=uv;vTex=tex;dist=d;}`));
  gl.attachShader(p,makeShader(gl,gl.FRAGMENT_SHADER,`precision mediump float;uniform sampler2D atlas;varying vec3 vColor;varying vec2 vUv;varying float vTex;varying float dist;void main(){vec3 rgb=vColor*mix(vec3(1.),texture2D(atlas,vUv).rgb,vTex);float fog=clamp((dist-10.)/60.,0.,.30);gl_FragColor=vec4(mix(rgb,vec3(.89,.92,.90),fog),1.);}`));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);}
  const atlas=document.createElement('canvas');atlas.width=2048;atlas.height=2048;const c=atlas.getContext('2d'),cell=128,cols=16,uvs={};let count=0;
  function region(key,draw){const i=count++,x=i%cols*cell,y=Math.floor(i/cols)*cell;c.save();c.translate(x,y);c.beginPath();c.rect(0,0,cell,cell);c.clip();draw(c);c.restore();uvs[key]=[(x+2)/atlas.width,(y+2)/atlas.height,(x+cell-2)/atlas.width,(y+cell-2)/atlas.height]}
  const white=(c)=>{c.fillStyle='#fff';c.fillRect(0,0,128,128)};
  function lines(c,txt,x,y,max=14){const words=txt.split(' ');let l='',ls=[];for(const w of words){if((l+' '+w).length>max&&l){ls.push(l);l=w}else l+=(l?' ':'')+w}if(l)ls.push(l);for(let i=0;i<Math.min(3,ls.length);i++)c.fillText(ls[i],x,y+i*13,118)}
  sku.flat().forEach(p=>region(p.id,c=>{
   white(c);const g=c.createLinearGradient(0,0,128,0);g.addColorStop(0,'#b8c1bf');g.addColorStop(.14,'#f7f9f6');g.addColorStop(.45,'white');g.addColorStop(.82,'#f9f9f7');g.addColorStop(1,'#bac2bd');c.fillStyle=g;c.fillRect(0,0,128,128);
   const dense=['Sedal','L’Oréal Paris','Colgate','Nivea Sun','Rexona','Oral-B'].includes(p.brand);if(dense){let grad=c.createLinearGradient(0,0,128,0);grad.addColorStop(0,'#49534d');grad.addColorStop(.22,p.color);grad.addColorStop(.55,p.color);grad.addColorStop(.77,p.color);grad.addColorStop(1,'#68716d');c.fillStyle=grad;c.fillRect(0,0,128,128);c.fillStyle='#ffffffdc';c.fillRect(9,32,110,57)}c.fillStyle=p.color;c.fillRect(0,5,128,25);c.fillRect(0,89,128,26);
   c.fillStyle='#1b252d';c.textAlign='center';c.font='bold 14px Arial';c.fillText(p.brand,64,46,119);
   c.fillStyle=p.color;c.font='bold 12px Arial';lines(c,p.line,64,59,19);
   c.fillStyle='white';c.font='bold 12px Arial';lines(c,p.type,64,102,18);
   c.fillStyle='#344941';c.font='8px Arial';c.fillText('CATMAN · PRÁCTICA',64,123,116)
  }));
  cat.forEach((k,i)=>region('sign'+i,c=>{c.fillStyle='#126143';c.fillRect(0,0,128,128);c.fillStyle='#fff';c.textAlign='center';c.font='bold 17px Arial';c.font='bold 38px Arial';c.fillText(k.short,64,76,Math.min(46,k.short.length*2.5));c.fillStyle='#9fd2a5';c.fillRect(16,99,96,3)}));
  region('cash',c=>{c.fillStyle='#146348';c.fillRect(0,0,128,128);c.fillStyle='#fff';c.font='bold 32px Arial';c.textAlign='center';c.fillText('CAJA',64,77,62)});
  region('wall',c=>{c.fillStyle='#edf0e9';c.fillRect(0,0,128,128);c.fillStyle='#1c7755';c.fillRect(0,15,128,42);c.fillStyle='white';c.font='bold 16px Arial';c.textAlign='center';c.fillText('DROGUERÍA',64,42,120);c.fillStyle='#7da69a';c.font='12px Arial';c.fillText('SALUD · BIENESTAR',64,82,118)});
  region('price',c=>{c.fillStyle='#f8faf7';c.fillRect(0,0,128,128);c.fillStyle='#293b38';c.fillRect(8,12,50,11);for(let i=0;i<18;i++)c.fillRect(8+i*6,56,i%4===0?4:2,34);c.fillStyle='#1e885b';c.fillRect(73,9,45,25)});
  region('tile',c=>{const g=c.createLinearGradient(0,0,128,128);g.addColorStop(0,'#f6f7f2');g.addColorStop(1,'#e2e5dc');c.fillStyle=g;c.fillRect(0,0,128,128);c.strokeStyle='#babeb8';c.lineWidth=2;c.strokeRect(1,1,126,126);for(let i=0;i<19;i++){c.fillStyle='rgba(180,189,180,.12)';c.fillRect((i*73)%126,(i*37)%126,1,1)}});
  if(!gl)return {gl:null,uvs,atlas,signature:'',picks:[],polys:[]};
  const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const a={gl,p,uvs,atlas,staticBuffer:gl.createBuffer(),dynamicBuffer:gl.createBuffer(),count:0,signature:'',locations:{}};for(const k of ['pos','col','uv','tex'])a.locations[k]=gl.getAttribLocation(p,k);for(const k of ['eye','yaw','projection'])a.locations[k]=gl.getUniformLocation(p,k);return a
 }
 function geom(a){
  let arr=[],polys=[];const uvDefault=[0,0,0,0];
  const tri=(points,color,tex,uv)=>{const rgb=typeof color==='string'?hex(color):color;for(let i=0;i<3;i++)arr.push(...points[i],...rgb,...uv[i],tex?1:0)};
  const quad=(pts,color,key)=>{polys.push({pts,color,key});const r=a.uvs[key]||uvDefault,[u,v,U,V]=r;const uv=[[u,V],[U,V],[U,v],[u,v]];tri([pts[0],pts[1],pts[2]],color,key,[uv[0],uv[1],uv[2]]);tri([pts[0],pts[2],pts[3]],color,key,[uv[0],uv[2],uv[3]])};
  const shade=(c,n)=>hex(c).map(v=>Math.min(1,v*n)); 
  function box(x,y,z,w,h,d,color,texture=null,side=color){
   const l=x-w/2,r=x+w/2,b=z-d/2,f=z+d/2,t=y+h;
   quad([[l,y,f],[r,y,f],[r,t,f],[l,t,f]],texture?'#ffffff':shade(color,.92),texture);
   quad([[r,y,b],[l,y,b],[l,t,b],[r,t,b]],shade(side,.80));
   quad([[l,y,b],[l,y,f],[l,t,f],[l,t,b]],shade(side,.70));
   quad([[r,y,f],[r,y,b],[r,t,b],[r,t,f]],shade(side,.82));
   quad([[l,t,f],[r,t,f],[r,t,b],[l,t,b]],shade(color,1.04));
  }
  function cylinder(x,y,z,w,h,d,color,texture){
   const n=12,t=y+h;for(let i=0;i<n;i++){const p=i/n*Math.PI*2,q=(i+1)/n*Math.PI*2,ax=x+Math.cos(p)*w/2,az=z+Math.sin(p)*d/2,bx=x+Math.cos(q)*w/2,bz=z+Math.sin(q)*d/2,shadeN=.70+.24*Math.max(0,Math.sin((p+q)/2));
    quad([[ax,y,az],[bx,y,bz],[bx,t,bz],[ax,t,az]],shade(color,shadeN));tri([[x,t,z],[ax,t,az],[bx,t,bz]],shade(color,1.02),null,[[0,0],[0,0],[0,0]])}
   if(texture)quad([[x-w*.40,y+h*.08,z+d*.506],[x+w*.40,y+h*.08,z+d*.506],[x+w*.40,t-h*.08,z+d*.506],[x-w*.40,t-h*.08,z+d*.506]],'#ffffff',texture)
  }
  function pack(x,y,z,p,w,h){
   const d=Math.max(.06,w*.64),color=p.color,form=p.shape,body=['Sedal','L’Oréal Paris','Colgate','Nivea Sun','Rexona','Oral-B'].includes(p.brand)?color:'#f1f2eb';
   if(['box','pack','blister'].includes(form)){box(x,y,z,w,h,d,form==='blister'?'#dce7e3':color,p.id);if(form==='blister')box(x,y+h*.09,z+d*.52,w*.2,h*.57,.025,'#e1e5e2');return}
   if(form==='jar'){cylinder(x,y,z,w,h*.74,d,'#e9e9df',p.id);cylinder(x,y+h*.73,z,w*1.02,h*.26,d*1.02,color);return}
   if(form==='tube'){box(x,y+h*.13,z,w*.93,h*.87,d,body,p.id);box(x,y,z,w*.62,h*.15,d*.87,color);return}
   if(form==='stick'||form==='spray'||form==='drop'){cylinder(x,y,z,w,h*.83,d,color,p.id);cylinder(x,y+h*.82,z,w*.73,h*.18,d*.78,color);return}
   cylinder(x,y,z,w,h*.79,d,body,p.id);cylinder(x,y+h*.79,z,w*.68,h*.12,d*.73,'#e8eae3');cylinder(x,y+h*.89,z,w*.60,h*.11,d*.68,color);
   if(form==='pump'){box(x,y+h*.94,z-.03,w*.74,h*.055,d*.62,color)}
  }
  return {get arr(){return arr},polys,quad,box,cylinder,pack,shade};
 }
 function draw(canvas,f,state,data,cam,heat,time,selected,people,sku,cat,N,zone){
  let a=cache.get(canvas);if(a===undefined){try{a=create(canvas,sku,cat)}catch(e){console.warn('CATMAN WebGL:',e.message);a=null}cache.set(canvas,a)}if(!a)return false;
  const gl=a.gl;if(gl?.isContextLost())return false;
  const signature=f.n+'|'+state.layout.join(',')+'|'+state.shelves.map(x=>x.join(',')).join('|')+'|'+heat;
  if(signature!==a.signature){
   a.signature=signature;const g=geom(a),{box,quad,pack}=g,n=f.n,s=n-.5;
   for(let z=1;z<n-1;z++)for(let x=1;x<n-1;x++){
    let v=(data.tile.get(x+','+z)||0)/N;let c=heat&&v>0?(v>=.6?'#e8a49b':v>=.4?'#efd5a0':'#abc9e5'):'#ffffff';
    quad([[x-.5,0,z+.5],[x+.5,0,z+.5],[x+.5,0,z-.5],[x-.5,0,z-.5]],c,'tile')
   }
   // Architectural volume: real walls, ceiling, structural bays, recessed strip lighting.
   box(n/2,0,.42,n,3.45,.14,'#e5eae1');box(.42,0,n/2,.14,3.45,n,'#e7ebe4');box(s,0,n/2,.14,3.45,n,'#e7ebe4');
   box(n/2,3.42,n/2,n,.10,n,'#e7e9e5');box(n/2,2.73,.55,n,.32,.14,'#24714f');
   box(n/2,2.69,.64,3.6,.68,.12,'#146648','wall');
   for(let x=2;x<n-1;x+=4){for(let z=2;z<n-1;z+=5)box(x,3.34,z,.22,.08,3.5,'#ffffff');box(x-.25,0,.65,.08,3.2,.30,'#c6d3ca')}
   for(let x=2;x<n-1;x+=4){box(x,.06,n-.53,3,.14,.20,'#719a83')}
   for(const o of g.polys)o.background=true;
   a.picks=[];
   for(const fx of f.fixtures){
    const k=state.layout[fx.i],ca=cat[k],w=fx.w-.05,z=fx.z,arr=state.shelves[k],cols=arr.length/4,front=z+.49;
    box(fx.x,.02,z,w,.15,1.1,'#374e47');
    box(fx.x,.17,z-.38,w,1.69,.12,'#b2beb9');
    box(fx.x-w/2+.06,.16,z,.10,1.72,1.06,'#c4ccc5');
    box(fx.x+w/2-.06,.16,z,.10,1.72,1.06,'#c4ccc5');
    box(fx.x,1.83,z,w,.30,1.14,'#21724e');
    quad([[fx.x-w/2+.03,1.85,front+.09],[fx.x+w/2-.03,1.85,front+.09],[fx.x+w/2-.03,2.11,front+.09],[fx.x-w/2+.03,2.11,front+.09]],'#ffffff','sign'+k);
    // Reverse sign (orientation reversed).
    quad([[fx.x+w/2-.03,1.85,z-.58],[fx.x-w/2+.03,1.85,z-.58],[fx.x-w/2+.03,2.11,z-.58],[fx.x+w/2-.03,2.11,z-.58]],'#fff','sign'+k);
    for(let r=0;r<4;r++){
     const y=1.41-r*.39,span=(w-.16)/cols,start=fx.x-(w-.16)/2;
     box(fx.x,y-.045,z+.0,w-.15,.055,1.03,'#f0f3ef');
     for(let j=0;j<cols;j++){const id=arr[r*cols+j];if(!id)continue;let p=sku[k].find(x=>x.id===id),x=start+(j+.5)*span;
      let count=Math.max(1,Math.min(4,Math.floor(span/.23))),packW=Math.min(.23,span/count*.79),h=p.shape==='jar'?.16:p.shape==='pack'?.28:p.shape==='blister'?.34:.32;
      for(let q=0;q<count;q++){let px=x-span/2+(q+.5)*span/count;pack(px,y+.012,front-.105,p,packW,h);if(r>0)pack(px,y+.012,front-.34,p,packW,h)}
      quad([[x-span*.27,y-.043,front+.028],[x+span*.27,y-.043,front+.028],[x+span*.27,y+.005,front+.028],[x-span*.27,y+.005,front+.028]],'#fff','price');
      a.picks.push({k,id,x,y:y+h*.53,z:front+.07,w:span,h:h+.04})
     }
    }
    // Vertical side shelf-talker and kick plate.
    box(fx.x-w/2+.05,.17,z+.52,.11,1.64,.04,ca.color)
   }
   const [cx,cz]=f.checkout;
   box(cx,.02,cz-.46,1.45,1.03,.85,'#1a6950');box(cx,1.05,cz-.46,1.56,.07,.95,'#e2e5df');box(cx+.30,1.13,cz-.47,.34,.33,.12,'#303737');box(cx+.30,1.11,cz-.47,.17,.05,.27,'#303737');quad([[cx-.55,.54,cz],[cx+.55,.54,cz],[cx+.55,.88,cz],[cx-.55,.88,cz]],'#fff','cash');
   a.polys=g.polys;if(gl){gl.bindBuffer(gl.ARRAY_BUFFER,a.staticBuffer);const vertices=new Float32Array(g.arr);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);a.count=vertices.length/9}
  }
  if(gl){gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.90,.93,.91,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(a.p);
  gl.uniform3f(a.locations.eye,cam.x,1.64,cam.z);gl.uniform2f(a.locations.yaw,Math.cos(cam.yaw),Math.sin(cam.yaw));gl.uniform2f(a.locations.projection,1.3,1.3*canvas.width/canvas.height);
  function render(buf,count){gl.bindBuffer(gl.ARRAY_BUFFER,buf);for(const [k,len,offset] of [['pos',3,0],['col',3,12],['uv',2,24],['tex',1,32]]){const l=a.locations[k];gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,len,gl.FLOAT,false,36,offset)}gl.drawArrays(gl.TRIANGLES,0,count)}
  render(a.staticBuffer,a.count);}
  let dynamicPolys=[];
  if(people){const g=geom(a);[selected,...Array.from({length:5},(_,j)=>(selected+11+j*17)%N)].forEach((id,j)=>{const b=data.buyers[id],len=b.route.length-1,t=id===selected?Math.min(time,len):(time*.85+j*3.3)%(len+1),i=Math.min(len,Math.floor(t)),m=b.route[i],n=b.route[Math.min(len,i+1)],r=t-i,x=m[0]+(n[0]-m[0])*r,z=m[1]+(n[1]-m[1])*r;
   if(Math.hypot(x-cam.x,z-cam.z)<.5)return;const color=['#c5a05c','#5578a4','#986b8c','#5c8e77','#c58a71','#728647'][j];g.cylinder(x,.83,z,.43,.62,.28,color);g.cylinder(x,1.45,z,.24,.27,.24,'#d4ac8c');g.cylinder(x,1.67,z,.245,.07,.25,'#4c403a');g.cylinder(x-.11,.13,z,.14,.72,.16,'#36494e');g.cylinder(x+.11,.13,z,.14,.72,.16,'#36494e');g.cylinder(x-.26,.86,z,.14,.46,.15,color);g.cylinder(x+.26,.86,z,.14,.46,.15,color);g.box(x-.11,.03,z+.05,.16,.11,.24,'#293a3d');g.box(x+.11,.03,z+.05,.16,.11,.24,'#293a3d');if(j===0)g.box(x,.92,z+.22,.31,.26,.22,'#d4a840');});
   dynamicPolys=g.polys;if(gl){const v=new Float32Array(g.arr);gl.bindBuffer(gl.ARRAY_BUFFER,a.dynamicBuffer);gl.bufferData(gl.ARRAY_BUFFER,v,gl.DYNAMIC_DRAW);for(const [k,len,offset] of [['pos',3,0],['col',3,12],['uv',2,24],['tex',1,32]]){const l=a.locations[k];gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,len,gl.FLOAT,false,36,offset)}gl.drawArrays(gl.TRIANGLES,0,v.length/9)}
  }
  if(!gl){
    // The same modeled shelves, products, and camera run in a software projection when WebGL is blocked.
    const ctx=canvas.getContext('2d');if(!ctx)return false;const W=canvas.width,H=canvas.height,F=W*.65,cs=Math.cos(cam.yaw),sn=Math.sin(cam.yaw);
    const tr=([x,y,z])=>[(x-cam.x)*cs+(z-cam.z)*sn,y-1.64,(x-cam.x)*sn-(z-cam.z)*cs];
    const pp=p=>[W/2+p[0]*F/p[2],H*.43-p[1]*F/p[2]];
    const clip=pts=>{let a=[];for(let i=0;i<pts.length;i++){let p=pts[i],q=pts[(i+1)%pts.length],inP=p[2]>=.20,inQ=q[2]>=.20;if(inP)a.push(p);if(inP!==inQ){let t=(.20-p[2])/(q[2]-p[2]);a.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,.20])}}return a};
    const color=c=>Array.isArray(c)?'rgb('+c.map(x=>Math.round(x*255)).join(',')+')':c;
    const trace=pts=>{ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath()};
    function texturedTriangle(src,dst){
     const [a,b,c]=src,[A,B,C]=dst,den=a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1]);
     if(Math.abs(den)<.01)return;
     const m=(i)=>[(A[i]*(b[1]-c[1])+B[i]*(c[1]-a[1])+C[i]*(a[1]-b[1]))/den,(A[i]*(c[0]-b[0])+B[i]*(a[0]-c[0])+C[i]*(b[0]-a[0]))/den,(A[i]*(b[0]*c[1]-c[0]*b[1])+B[i]*(c[0]*a[1]-a[0]*c[1])+C[i]*(a[0]*b[1]-b[0]*a[1]))/den];
     const [xx,xy,x0]=m(0),[yx,yy,y0]=m(1);
     ctx.save();trace(dst);ctx.clip();ctx.transform(xx,yx,xy,yy,x0,y0);let minX=Math.min(...src.map(p=>p[0])),minY=Math.min(...src.map(p=>p[1])),maxX=Math.max(...src.map(p=>p[0])),maxY=Math.max(...src.map(p=>p[1]));ctx.drawImage(aAtlas,minX,minY,maxX-minX,maxY-minY,minX,minY,maxX-minX,maxY-minY);ctx.restore()
    }
    const aAtlas=a.atlas;
    let display=[];for(const o of [...a.polys,...dynamicPolys]){const orig=o.pts.map(tr),pts=clip(orig);if(pts.length<3)continue;let q=pts.map(pp);if(q.every(x=>x[0]<0)||q.every(x=>x[0]>W)||q.every(x=>x[1]<0)||q.every(x=>x[1]>H))continue;let depth=pts.reduce((n,p)=>n+p[2],0)/pts.length;display.push({o,q,depth,unclipped:orig.every(x=>x[2]>=.2)})}
    ctx.fillStyle='#e6eae5';ctx.fillRect(0,0,W,H);
    display.sort((x,y)=>(x.o.background?0:1)-(y.o.background?0:1)||y.depth-x.depth);
    for(const f of display){const {o,q,unclipped}=f;trace(q);ctx.fillStyle=color(o.color);ctx.fill();
     if(o.key&&unclipped&&q.length===4&&a.uvs[o.key]){const [u,v,U,V]=a.uvs[o.key].map(x=>x*2048),src=[[u,V],[U,V],[U,v],[u,v]];if(o.key==='tile'&&o.color!=='#ffffff')continue;
      texturedTriangle([src[0],src[1],src[2]],[q[0],q[1],q[2]]);texturedTriangle([src[0],src[2],src[3]],[q[0],q[2],q[3]])
     }
    }
  }
  return true
 }
 function pick(canvas,cam,X,Y){const a=cache.get(canvas);if(!a?.picks)return null;let best=null,cs=Math.cos(cam.yaw),sn=Math.sin(cam.yaw),foc=canvas.width*.65;for(const p of a.picks){if(cam.z<p.z-.06)continue;const dx=p.x-cam.x,dz=p.z-cam.z,dep=dx*sn-dz*cs;if(dep<.3)continue;const x=canvas.width/2+(dx*cs+dz*sn)*foc/dep,y=canvas.height*.43+(1.64-p.y)*foc/dep;if(Math.abs(x-X)<p.w*.5*foc/dep&&Math.abs(y-Y)<p.h*.55*foc/dep&&(!best||dep<best.dep))best={...p,dep}}return best}
 function thumbnail(p){return '' /* HTML uses original brand label; texture is painted inside WebGL. */}
 return {draw,pick,thumbnail,mode(canvas){return cache.get(canvas)?.gl?'WebGL':'proyección 3D compatible'},release(canvas){const a=cache.get(canvas);if(a?.gl){a.gl.deleteBuffer(a.staticBuffer);a.gl.deleteBuffer(a.dynamicBuffer);a.gl.deleteProgram(a.p)}cache.delete(canvas)}}
})();
