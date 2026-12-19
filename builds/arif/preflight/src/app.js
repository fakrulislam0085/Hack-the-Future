// Preflight screen. Every verdict and path comes from server.py; this file only draws it.
import*as THREE from'three';import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';import{DecalGeometry}from'three/addons/geometries/DecalGeometry.js';
const MINT=0xB7EFE3,ORG=0xFF2D3D,KUKA=0xFF5A0F,LINKS=['base_link','link_1','link_2','link_3','link_4','link_5','link_6'],$=i=>document.getElementById(i);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,V=a=>new THREE.Vector3(...a);
const canvas=$('c');const rd=new THREE.WebGLRenderer({canvas,antialias:true});rd.setPixelRatio(Math.min(devicePixelRatio,2));
rd.setClearColor(0x000000,1);rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.toneMapping=THREE.NoToneMapping;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(41,1,.02,20);cam.up.set(0,0,1);
sc.add(new THREE.HemisphereLight(0xffffff,0x1a1a1a,.75));
const key=new THREE.DirectionalLight(0xffffff,2.5);key.position.set(.9,-1.5,2.4);key.target.position.set(.4,0,.1);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-1.3,right:1.3,top:1.3,bottom:-1.3,near:.5,far:6});key.shadow.bias=-.0006;key.shadow.normalBias=.004;key.shadow.radius=4;sc.add(key,key.target);
const rim=new THREE.DirectionalLight(0xffffff,1.3);rim.position.set(-1.6,1.4,1.2);sc.add(rim);
const fill=new THREE.DirectionalLight(0xffffff,1.15);fill.position.set(2.4,.5,1.5);fill.target.position.set(.6,0,0);sc.add(fill,fill.target);
const std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.62,metalness:0,...o}),flat=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
const add=(p,g,m,pos)=>{const x=new THREE.Mesh(g,m);if(pos)x.position.set(...pos);p.add(x);return x};
// table
const top=add(sc,new RoundedBoxGeometry(1.24,1.6,.04,4,.012),std(0x151515,{roughness:.9}),[.42,0,-.021]);top.receiveShadow=true;
{const pts=[],c=.0012;for(let i=-7;i<=7;i++)pts.push(-.19,i*.1,c,1.03,i*.1,c);for(let i=0;i<=12;i++)pts.push(-.18+i*.1,-.79,c,-.18+i*.1,.79,c);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));sc.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x2a2a2a})))}
const frame=(x,y,s,w,c)=>{const sh=new THREE.Shape([[-s,-s],[s,-s],[s,s],[-s,s]].map(a=>new THREE.Vector2(...a)));sh.holes.push(new THREE.Path([[-s+w,-s+w],[-s+w,s-w],[s-w,s-w],[s-w,-s+w]].map(a=>new THREE.Vector2(...a))));return add(sc,new THREE.ShapeGeometry(sh),flat(c),[x,y,.002])};
const ang=Math.PI/4;frame(.5,-.5,.085,.006,0x9c9c9c).rotation.z=-ang;const goal=frame(.5,.5,.085,.006,0xffffff);goal.rotation.z=ang;
const mark=(r0,r1,o)=>flat(0xffffff,{transparent:true,opacity:o,depthWrite:false});
const hg=new THREE.Group();sc.add(hg);const ring=add(hg,new THREE.RingGeometry(.196,.2,96),mark(0,0,1),[.735,.02,.0022]),disc=add(hg,new THREE.CircleGeometry(.196,96),mark(0,0,.08),[.735,.02,.0018]);
const crate=add(sc,new RoundedBoxGeometry(.12,.12,.2,4,.008),std(0xd9b27c,{roughness:.8}),[.5,0,.1]);crate.castShadow=crate.receiveShadow=true;crate.visible=false;
const bin=async n=>{const b=await(await fetch('assets/robot/'+n+'.bin')).arrayBuffer(),f=new Float32Array(b),h=f.length/2,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f.slice(0,h),3));g.setAttribute('normal',new THREE.BufferAttribute(f.slice(h),3));return g};
const skin=std(0xffffff,{roughness:.85}),cloth=std(0x4a4a4a,{roughness:1,side:THREE.DoubleSide}),body=std(0xf4f3f0,{roughness:.5}),dark=std(0x141516,{roughness:.5});
// colours as on the real arm at the event (our own clips)
const capM=std(KUKA,{roughness:.48,emissive:KUKA,emissiveIntensity:.3}),wrist=std(0x4b5156,{roughness:.55}),steel=std(0x8d9194,{roughness:.45}),ringM=flat(0x1DF07A),tapeM=std(0x8a8a8a);
const ghostM=std(0xffffff,{transparent:true,opacity:.3,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),pre=flat(0,{colorWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8});
// gripper (size estimated from the clips) holding a 10 cm box by its handle: same boxes as in plan_check.py
function tool(g,c,shadow){const t=new THREE.Group();g.add(t);const cy=add(t,new THREE.CylinderGeometry(.037,.037,.037,40),c.dark,[0,0,.0185]);cy.rotation.x=Math.PI/2;
 const ms=[cy,add(t,new RoundedBoxGeometry(.072,.062,.087,5,.009),c.body,[0,0,.0805]),add(t,new RoundedBoxGeometry(.1,.1,.1,4,.008),c.box,[0,0,.22]),add(t,new THREE.BoxGeometry(.101,.022,.101),c.tape,[0,0,.22]),add(t,new THREE.BoxGeometry(.018,.02,.034),c.tape,[0,0,.154])];
 for(const s of[-1,1]){ms.push(add(t,new THREE.BoxGeometry(.016,.022,.045),c.steel,[s*.018,0,.1465]),add(t,new THREE.BoxGeometry(.004,.0225,.026),c.cap,[s*.0105,0,.156]),add(t,new THREE.BoxGeometry(.044,.001,.003),c.dark,[0,s*.0312,.104]))}
 ms.forEach(m=>{m.castShadow=shadow;m.receiveShadow=shadow});return ms}
const mk=()=>{const g=new THREE.Group();sc.add(g);const p=[...Array(8)].map(()=>{const x=new THREE.Group();g.add(x);return x});return{g,p}};
const arm=mk(),gh=mk(),pz=mk();let ready=false;
const pose=(a,F,u)=>{const x=clamp(u)*(F.length-1),i=Math.min(F.length-2,Math.floor(x)),k=x-i;a.p.forEach((o,j)=>{const A=F[i][j],B=F[i+1][j];o.position.set(lerp(A[0],B[0],k),lerp(A[1],B[1],k),lerp(A[2],B[2],k));o.quaternion.set(A[4],A[5],A[6],A[3]).slerp(new THREE.Quaternion(B[4],B[5],B[6],B[3]),k)})};
const dashes=(P,c)=>{const cu=new THREE.CatmullRomCurve3(P.filter((_,i)=>i%4===0).map(V)),n=46,m=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.0048,.013,4,10),flat(c),n),o=new THREE.Object3D(),up=new THREE.Vector3(0,1,0);for(let i=0;i<n;i++){const u=(i+.5)/n;o.position.copy(cu.getPointAt(u));o.quaternion.setFromUnitVectors(up,cu.getTangentAt(u));o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.frustumCulled=false;sc.add(m);return m};
const rod=(a,b,c)=>{const g=new THREE.Group(),m=flat(c,{depthTest:false,transparent:true}),l=Math.max(.002,a.distanceTo(b));add(g,new THREE.CylinderGeometry(.0028,.0028,l,12),m).renderOrder=9;for(const s of[-1,1])add(g,new THREE.SphereGeometry(.006,16,12),m,[0,s*l/2,0]).renderOrder=9;g.position.copy(a).lerp(b,.5);g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());sc.add(g);return g};
const api=async(p,b={})=>{const r=await fetch('/api/'+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw Error((await r.json().catch(()=>({}))).error||r.status);return r.json()};
// ---------- state: nothing moves without a safe check AND a yes for exactly this scene
const S={plan:{},hand:[.735,.02],object:null,hidden:false,res:null,phase:'idle',run:0},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let plans=[],start=null,bad=null,good=null,line=null,lineAt=null,anim=null,stopAt=null;
const body_=()=>({plan:S.plan,hand:S.none?null:S.hand,object:S.hidden?null:S.object});
const drop=o=>{if(o){sc.remove(o);o.traverse?.(x=>{x.geometry?.dispose()})}return null};
const say=(t,c,why=[])=>{$('verdict').textContent=t;$('verdict').className=c||'';$('why').replaceChildren(...why.map(w=>Object.assign(document.createElement('p'),{textContent:w})))};
const YES='<svg viewBox="0 0 46 46" aria-label="OK"><path d="M6 24l12 12L40 10" fill="none" stroke="#b7efe3" stroke-width="7"/></svg>',NO='<svg viewBox="0 0 46 46" aria-label="Problem"><path d="M8 8l30 30M38 8L8 38" fill="none" stroke="#ff5563" stroke-width="7"/></svg>';
const list=r=>{const rows=[['Table','table'],['Joints','joints'],...(S.object&&!S.hidden?[['Object','object']]:[]),['Your hand','hand']];$('list').innerHTML=r?rows.map(([n,k])=>{const c=r.near?.[k]?.cm;return`<li>${r.bad[k]?NO:YES}${n}<small>${k==='joints'||c==null||r.bad.joints?.kind==='reach'?(k==='hand'&&S.none?'not seen':''):c<=0?'hit':c>=59?'':(k==='table'?c.toFixed(1):Math.floor(c))+' cm'}</small></li>`}).join(''):''};
const btn=(t,f,off)=>{const b=$('main');b.textContent=t;b.disabled=!!off;b.onclick=f?()=>S.blind&&f!==reset?blind():f():null};
const tint=c=>{ring.material.color.set(c);disc.material.color.set(c);disc.material.opacity=c===0xffffff?.08:.22};
const measure=(r,c)=>{line=drop(line);$('cm').hidden=true;const k=r.safe?'hand':['object','hand'].find(k=>r.bad[k]),n=k&&r.near[k];if(!n||n.cm<=0||n.cm>=59)return;line=rod(V(n.p),V(n.q),c);lineAt=V(n.p).lerp(V(n.q),.5);$('cm').textContent=Math.floor(n.cm)+' cm';$('cm').style.color=c===ORG?'#ff5563':'#b7efe3';$('cm').hidden=false};
function clear(){S.run++;anim=null;S.res=null;bad=drop(bad);good=drop(good);line=drop(line);$('cm').hidden=true;gh.g.visible=pz.g.visible=false;tint(0xffffff);list(null)}
function idle(msg){clear();S.phase='idle';if(start)pose(arm,[start,start],0);say(msg?'Check again.':'Can the robot move?','',[msg||(S.none?'No hand on the table. Check the plan.':S.cam?'Your hand is on the table. Check the plan.':'Drag the hand. Then check the plan.')]);btn('Check the plan',check)}
// the camera lost the hand: no hand seen means no answer, and a running simulation stops
const blind=()=>{clear();S.phase='idle';S.plan={...plans[$('plan').value].plan};pose(arm,[start,start],0);say('No picture.','bad',['The camera shows nothing, so no answer.']);btn('Check the plan',check)};
const fail=()=>{clear();S.phase='idle';say('No answer, so no move.','bad',['Preflight is not answering. The robot stays where it is.']);btn('Try again',check)};
const ghost=(F,ms,end)=>new Promise(ok=>{const u1=end/(F.length-1);gh.g.visible=pz.g.visible=true;col(ghostM,0xffffff,ORG,0);ghostM.opacity=.36;const f=u=>{pose(gh,F,u*u1);pose(pz,F,u*u1)};if(calm||F.length<2){f(1);return ok()}anim={ms,f,ok}});
const col=(m,a,b,k)=>m.color.set(a).lerp(new THREE.Color(b),k);
async function check(){clear();const id=S.run;S.phase='busy';say('Checking','',['Playing the plan in simulation. The real arm waits.']);btn('Checking',null,1);let r;try{r=await api('check',body_())}catch{return id===S.run&&fail()}if(id!==S.run)return;
 bad=dashes(r.path,0xffffff);const keys=Object.keys(r.bad),w=r.safe?r.frames.length-1:Math.min(r.frames.length-1,r.bad.joints?.kind==='reach'?r.bad.joints.i:Math.min(...keys.map(k=>r.near[k]?.i??r.bad[k].i)));await ghost(r.frames,Math.min(2600,r.plan.T*1000)*w/120,w);if(id!==S.run)return;
 if(r.safe){gh.g.visible=pz.g.visible=false;return safe(r)}
 S.phase='unsafe';col(ghostM,ORG,ORG,0);ghostM.opacity=.6;bad.material.color.set(ORG);if(r.bad.hand)tint(ORG);measure(r,ORG);say('Not safe.','bad',r.why);list(r);btn('Find a safer path',fix)}
function safe(r){S.res=r;S.phase='safe';bad=drop(bad);good=drop(good);good=dashes(r.path,MINT);tint(MINT);measure(r,MINT);list(r);say('Safe.','ok',[...r.why,r.tries?`New path found after ${r.tries} tries in ${(r.ms/1000).toFixed(1)} s. Nothing moves until you say yes.`:'Nothing moves until you say yes.']);btn('Yes, move',move)}
async function fix(){const id=++S.run;S.phase='busy';say('Looking for a safer path','',['Trying small changes, one by one.']);btn('Looking',null,1);let r;try{r=await api('fix',body_())}catch{return id===S.run&&fail()}if(id!==S.run)return;
 if(!r.found){S.phase='unsafe';say('No safe path.','bad',['Move your hand'+(S.object?' or the object':'')+', then check again.']);btn('Check the plan',check);return}
 S.plan={to:r.plan.to,lift:r.plan.lift,pull:r.plan.pull,T:r.plan.T};gh.g.visible=pz.g.visible=false;safe(r)}
async function move(){const id=S.run,r=S.res;btn('Yes, move',null,1);let a;try{a=await api('approve',{...body_(),plan:S.plan.to?S.plan:{lift:r.plan.lift,pull:r.plan.pull,T:r.plan.T,to:r.plan.to}})}catch{return id===S.run&&fail()}if(id!==S.run)return;if(!a.ok)return idle('The yes was too old, or something changed.');
 S.phase='moving';$('cm').hidden=true;line=drop(line);say('Moving.','ok',['You said yes to this path. '+(S.none?'Put your hand in':'Move your hand')+' to see what happens.']);btn('Moving',null,1);let end=1;if(S.hidden){try{const h=await api('check',{...body_(),object:S.object,after:true});if(h.contact!=null)end=h.contact/(h.frames.length-1)}catch{}if(id!==S.run)return}await new Promise(ok=>anim={ms:r.plan.T*1000*end,f:u=>pose(arm,r.frames,u*end),ok});if(id!==S.run)return;S.phase='done';if(end<1){good?.material.color.set(ORG);tint(0xffffff);say('We missed this.','bad',['The arm hit an object that nobody told Preflight about.','It can only check what it knows.']);list(null);btn('Start again',reset);return}say('Done.','ok',[r.why[0].replace('stays','stayed').replace('slows','slowed')]);btn('Start again',reset)}
function changed(why='Your hand or the object moved, so your yes no longer counts.'){if(S.phase==='moving'){S.run++;anim=null;S.phase='stopped';tint(ORG);say('Stopped.','bad',[why,'This stop is part of our simulation. A real robot needs its own safety stop.']);btn('Start again',reset)}else if(S.phase==='done')reset();else if(S.phase!=='idle'&&S.phase!=='stopped'){S.plan={...plans[$('plan').value].plan};idle('Something moved, so the last answer no longer counts.')}}
const place=()=>{hg.visible=!S.none;hg.position.set(S.hand[0]-.735,S.hand[1]-.02,0);crate.visible=!!S.object;$('tObj').hidden=!S.object;if(S.object)crate.position.set(S.object[0],S.object[1],.1);$('tObj').textContent=S.hidden?'Object (Preflight was not told)':'Object: drag me';$('tObj').style.color=S.hidden?'#ff5563':'';$('obj').textContent=S.object?'Remove the object':'Add an object'};
function pick(i){const p=plans[i];S.plan={...p.plan};S.hand=[...p.hand];S.object=p.object||p.hidden_object||null;S.hidden=!!p.hidden_object;place();idle()}
const reset=()=>{S.plan={...plans[$('plan').value].plan};idle()};
$('plan').onchange=e=>pick(+e.target.value);$('again').onclick=()=>pick(+$('plan').value);
$('obj').onclick=()=>{S.object=S.object?null:[.66,-.02];S.hidden=false;place();S.phase==='idle'?idle():changed()};
// ---------- dragging
const ray=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,0,1),0),hit=new THREE.Vector3();let grab=null;
const at=e=>{ray.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);return ray.ray.intersectPlane(pl,hit)?[hit.x,hit.y]:null};
const setHand=(x,y)=>{S.hand=[clamp(x,.5,1.15),clamp(y,-.62,.62)].map(v=>+v.toFixed(3))},setObj=(x,y)=>{S.object=[clamp(x,.3,.95),clamp(y,-.7,.7)].map(v=>+v.toFixed(3))};
canvas.onpointerdown=e=>{const p=at(e);if(!p)return;const d=(a)=>Math.hypot(p[0]-a[0],p[1]-a[1]);const h=Math.min(d(S.hand),d([S.hand[0]+.15,S.hand[1]+.03])),o=S.object?d(S.object):9;if(Math.min(h,o)>.24)return;const k=o<h?'object':'hand';if(k==='hand'&&S.cam)return;grab={k,dx:S[k][0]-p[0],dy:S[k][1]-p[1]};canvas.setPointerCapture(e.pointerId);canvas.classList.add('drag')};
canvas.onpointermove=e=>{if(!grab)return;const p=at(e);if(!p)return;(grab.k==='hand'?setHand:setObj)(p[0]+grab.dx,p[1]+grab.dy);place();changed()};
canvas.onpointerup=canvas.onpointercancel=()=>{grab=null;canvas.classList.remove('drag')};
canvas.onkeydown=e=>{const d={ArrowUp:[-.02,0],ArrowDown:[.02,0],ArrowLeft:[0,-.02],ArrowRight:[0,.02]}[e.key];if(!d)return;e.preventDefault();setHand(S.hand[0]+d[0],S.hand[1]+d[1]);place();changed()};
// ---------- tests and saved checks
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),show=(t,p,h)=>{$('dt').textContent=t;$('dp').textContent=p;$('db').innerHTML=h;if(!$('dlg').open)$('dlg').showModal()};
$('tests').onclick=async()=>{const b=$('tests');b.disabled=true;try{const{rows}=await api('tests'),n=k=>rows.filter(r=>r.result===k).length,m=rows.filter(r=>r.result==='missed');show(`${n('right')} of ${rows.length} right`,`Checked live just now. Missed: ${n('missed')}. False alarms: ${n('false alarm')}. ${m.length?'The missed one has an object that nobody told Preflight about. Our camera page finds a hand, not objects. ':''}We wrote these plans and the expected answers ourselves.`,'<table><tr><th></th><th>Plan</th><th>Should be</th><th>Preflight said</th></tr>'+rows.map(r=>`<tr><td class="${r.result==='right'?'ok':'bad'}">${esc(r.result)}</td><td>${esc(r.name)}<br>${esc(r.note)}</td><td>${esc(r.expect)}</td><td>${esc(r.said)}<br>${esc(r.why)}</td></tr>`).join('')+'</table>')}catch{show('No answer','The checker is not answering.','')}b.disabled=false};
$('log').onclick=async()=>{try{const{count,last}=await api('log');show(`${count} saved checks`,'The newest ones. Each line keeps the plan, the positions, the answer and the reason. They stay on this computer.','<table>'+last.map(r=>`<tr><td>${esc(r.time.slice(11))}</td><td>${esc(({check:'Check',fix:'New path',approved:'Person said yes',refused:'Yes refused'})[r.event]||r.event)}</td><td class="${r.safe===false||r.event==='refused'?'bad':'ok'}">${r.safe==null?'':r.safe?'Safe':'Not safe'}</td><td>${esc((r.why||[]).join(' '))}</td></tr>`).join('')+'</table>')}catch{show('No answer','The checker is not answering.','')}};
// ---------- drawing
const FIT=[[-.2,-.8,0],[-.2,.8,0],[1.04,-.8,-.04],[1.04,.8,-.04],[0,0,1],[.3,0,.98],[.21,-.21,.98],[.21,.21,.98]];
function size(){const w=innerWidth,h=innerHeight,p=$('panel').offsetWidth;rd.setSize(w,h,false);cam.aspect=w/h;cam.position.set(1.98,.02,1.30);cam.fov=45;cam.clearViewOffset();cam.lookAt(.47,0,.10);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  // fit the table and the highest arm position into the free space next to the panel, at any window size
  let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const q of FIT){const v=new THREE.Vector3(...q).project(cam),x=(v.x*.5+.5)*w,y=(.5-v.y*.5)*h;a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}
  const m=h*.03,k=Math.min((w-p-2*m)/(b-a),(h-2*m)/(d-c));cam.setViewOffset(w*k,h*k,k*(a+b)/2-(p+w)/2,k*(c+d)/2-h/2,w,h);cam.updateProjectionMatrix();cam.updateMatrixWorld()}addEventListener('resize',size);size();
const tag=(e,v,dx=0,dy=0)=>{const p=v.clone().project(cam);e.style.left=Math.min(innerWidth-e.offsetWidth-8,(p.x*.5+.5)*innerWidth+dx)+'px';e.style.top=(-p.y*.5+.5)*innerHeight+dy+'px'};
let t0=null;function loop(t){requestAnimationFrame(loop);if(anim){const a=anim;a.t??=t;const u=clamp((t-a.t)/Math.max(1,a.ms));a.f(u);if(u>=1){anim=null;a.ok()}}
 tag($('tHand'),V([S.hand[0]+.02,S.hand[1]+.2,0]),10,6);if(S.object)tag($('tObj'),V([S.object[0],S.object[1]+.06,.2]),10,-12);if(line&&lineAt)tag($('cm'),lineAt,16,-14);rd.render(sc,cam)}
(async()=>{const gs=await Promise.all(LINKS.map(bin)),[hm,sg]=await Promise.all(['hand','sleeve'].map(bin));
 const ms=gs.map((g,i)=>{const x=add(arm.p[i],g,i===6?wrist:body);x.castShadow=x.receiveShadow=true;if(i){add(gh.p[i],g,ghostM).renderOrder=3;add(pz.p[i],g,pre).renderOrder=2}return x});
 for(const i of[1,3,5]){const g=await bin(LINKS[i]+'_cap'),x=add(arm.p[i],g,capM);x.castShadow=x.receiveShadow=true;add(gh.p[i],g,ghostM).renderOrder=3;add(pz.p[i],g,pre).renderOrder=2}
 for(let i=0;i<6;i++){const c=add(arm.p[6],new THREE.CylinderGeometry(.0687,.0687,.011,24,1,true,i*Math.PI/3+.06,Math.PI/3-.12),ringM,[0,0,-.017]);c.rotation.x=Math.PI/2}
 const one=m=>({dark:m,body:m,box:m,tape:m,steel:m,cap:m});
 tool(arm.p[7],{dark,body,box:std(0xffffff),tape:tapeM,steel,cap:capM},true);tool(gh.p[7],one(ghostM),false).forEach(m=>m.renderOrder=3);tool(pz.p[7],one(pre),false).forEach(m=>m.renderOrder=2);
 // lettering on the forearm, as on the real one
 await document.fonts.load('800 100px "Zalando Sans Expanded"');await document.fonts.load('500 100px "Inter Tight"');
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const c2=cv.getContext('2d');c2.fillStyle='#ff5a0f';c2.font='800 250px "Zalando Sans Expanded"';c2.fillText('KUKA',60,240);c2.fillStyle='#4b5156';c2.font='500 150px "Inter Tight"';c2.fillText('LBR iisy',150,430);
 const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const dm=new THREE.Mesh(ms[4].geometry,body);dm.updateMatrixWorld();
 add(arm.p[4],new DecalGeometry(dm,V([0,.1,-.29]),new THREE.Euler(-Math.PI/2,0,-Math.PI/2),V([.21,.105,.12])),std(0xffffff,{map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.3,transparent:true,polygonOffset:true,polygonOffsetFactor:-4,depthWrite:false}));
 for(const[g,m]of[[hm,skin],[sg,cloth]]){const x=add(hg,g,m);x.castShadow=x.receiveShadow=true;m.side=THREE.DoubleSide}
 start=(await(await fetch('assets/start.json')).json()).frame;pose(arm,[start,start],0);
 plans=(await api('plans')).plans;$('plan').replaceChildren(...plans.map((p,i)=>new Option(`${p.name}: ${p.note}`,i)));const q=new URLSearchParams(location.search).get('plan');$('plan').value=q&&plans[q-1]?q-1:0;pick(+$('plan').value);document.body.dataset.ready=1})().catch(e=>{console.error(e);fail()});requestAnimationFrame(loop);
// used by camera.js
window.Preflight={S,at:()=>S.hand,hand(x,y){setHand(x,y);place();changed()},blind(b){if(S.blind===b)return;S.blind=b;if(b&&S.phase==='moving')changed('The camera lost its picture, so your yes no longer counts.');else if(!b&&S.phase==='idle')idle()},none(b){if(!!S.none===b)return;S.none=b;place();changed(b?'The camera lost sight of your hand, so your yes no longer counts.':'A hand came in, so your yes no longer counts.');if(S.phase==='idle')idle()},cam(b){S.cam=b;if(!b){S.blind=S.none=false;place()}$('tHand').hidden=b;if(S.phase==='idle')idle()}};
