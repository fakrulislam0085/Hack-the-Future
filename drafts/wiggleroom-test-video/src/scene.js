// Wiggle Room film. Robot poses: MuJoCo, from the recorded KUKA run. Box tries: src/results.json (margin_test.py).
import*as THREE from'three';import{RoundedBoxGeometry}from'three/addons/geometries/RoundedBoxGeometry.js';import{DecalGeometry}from'three/addons/geometries/DecalGeometry.js';import D from'./scene-data.json';
const W=1920,H=1080,MINT=0xB7EFE3,ORG=0xFF2D3D,KUKA=0xFF5A0F,LINKS=['base_link','link_1','link_2','link_3','link_4','link_5','link_6'];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*u*(u*(6*u-15)+10)},lerp=(a,b,k)=>a+(b-a)*k,V=a=>new THREE.Vector3(...a);
const canvas=document.getElementById('three'),rd=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});rd.setPixelRatio(1);rd.setSize(W,H,false);rd.setClearColor(0,1);rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.toneMapping=THREE.NoToneMapping;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,W/H,.02,20);cam.up.set(0,0,1);
sc.add(new THREE.HemisphereLight(0xffffff,0x2a2a2a,1.05));
const key=new THREE.DirectionalLight(0xffffff,2.3);key.position.set(1.5,1.2,2.2);key.target.position.set(.3,.2,.1);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:.4,far:6});key.shadow.bias=-.0006;key.shadow.normalBias=.004;key.shadow.radius=4;sc.add(key,key.target);
const rim=new THREE.DirectionalLight(0xffffff,1.2);rim.position.set(-1.6,-1.2,1.4);sc.add(rim);
const std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.62,metalness:0,...o}),flat=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o}),add=(p,g,m,pos)=>{const x=new THREE.Mesh(g,m);if(pos)x.position.set(...pos);p.add(x);return x};
// floor: a measuring sheet, one line every 10 cm
const fl=add(sc,new THREE.PlaneGeometry(2.6,2.6),std(0x111111,{roughness:.95}),[.4,.2,-.001]);fl.receiveShadow=true;
{const p=[];for(let i=-13;i<=13;i++)p.push(.4-1.3,.2+i*.1,.0006,.4+1.3,.2+i*.1,.0006,.4+i*.1,.2-1.3,.0006,.4+i*.1,.2+1.3,.0006);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));sc.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x2b2b2b})))}
// robot
const bin=async n=>{const b=await(await fetch('assets/robot/'+n+'.bin')).arrayBuffer(),f=new Float32Array(b),h=f.length/2,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f.slice(0,h),3));g.setAttribute('normal',new THREE.BufferAttribute(f.slice(h),3));return g};
// colours as on the real arm at the event (our own clips): white body, orange caps, dark grey wrist, green light ring, white gripper
const body=std(0xf4f3f0,{roughness:.5}),capM=std(KUKA,{roughness:.48,emissive:KUKA,emissiveIntensity:.3}),wrist=std(0x4b5156,{roughness:.55}),dark=std(0x141516,{roughness:.5}),steel=std(0x8d9194,{roughness:.45}),ringM=flat(0x1DF07A),
arm=LINKS.map(()=>{const g=new THREE.Group();sc.add(g);return g});let ready=false;
const at=s=>{let i=0;while(i<D.t.length-2&&s>=D.t[i+1])i++;return i+clamp((s-D.t[i])/(D.t[i+1]-D.t[i]))};   // run time (s) -> frame
const pose=f=>{const i=Math.min(D.frames.length-2,Math.floor(f)),k=f-i;arm.forEach((o,j)=>{const A=D.frames[i][j],B=D.frames[i+1][j];o.position.set(lerp(A[0],B[0],k),lerp(A[1],B[1],k),lerp(A[2],B[2],k));o.quaternion.set(A[4],A[5],A[6],A[3]).slerp(new THREE.Quaternion(B[4],B[5],B[6],B[3]),k)})};
// box
const bx=D.box.x,by=D.box.y,[hx,hy,hz]=D.box.half,boxM=std(0xffffff,{transparent:true}),tapeM=std(0x8a8a8a,{transparent:true}),box=new THREE.Group();sc.add(box);
{const b=add(box,new RoundedBoxGeometry(2*hx,2*hy,2*hz,4,.004),boxM,[0,0,hz]),c=add(box,new THREE.BoxGeometry(.034,2*hy+.001,2*hz+.001),tapeM,[0,0,hz]);for(const m of[b,c])m.castShadow=m.receiveShadow=true}
const corners=(dx,dy,w,z)=>[[-hx,-hy],[hx,-hy],[hx,hy],[-hx,hy]].map(([x,y])=>[bx+dx+x*Math.cos(w)-y*Math.sin(w),by+dy+x*Math.sin(w)+y*Math.cos(w),z]);
const lineM=(c,o)=>new THREE.LineBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false});
const seg=p=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return g};
const edges=c=>c.flatMap((a,i)=>[...a,...c[(i+1)%4]]);
// where the box should stand: thin outline on the floor
const home=new THREE.LineSegments(seg(edges(corners(0,0,0,.002))),lineM(0xffffff,1));sc.add(home);
// 300 tries: outline of every box + one dot at its centre
const CS=new THREE.Color(MINT),CC=new THREE.Color(ORG),cage=(list,crash)=>{const p=[];for(const[a,b,w]of list){const u=corners(a,b,w,2*hz),l=corners(a,b,w,.002);p.push(...edges(u),...edges(l));u.forEach((c,i)=>p.push(...c,...l[i]))}const m=new THREE.LineSegments(seg(p),lineM(crash?ORG:MINT,.1));m.renderOrder=crash?6:5;m.frustumCulled=false;sc.add(m);return m};
const N=D.tries.length,bad=D.tries.map(x=>x[3]<=0),cum=[0];bad.forEach((b,i)=>cum.push(cum[i]+b));
const cS=cage(D.tries.filter((_,i)=>!bad[i]),0),cC=cage(D.tries.filter((_,i)=>bad[i]),1),VPB=24;
const dots=new THREE.InstancedMesh(new THREE.CircleGeometry(.0021,20),flat(0xffffff,{transparent:true,depthTest:false}),N);dots.renderOrder=12;dots.frustumCulled=false;sc.add(dots);
{const o=new THREE.Object3D();D.tries.forEach(([a,b],i)=>{o.position.set(bx+a,by+b,2*hz+.002);o.updateMatrix();dots.setMatrixAt(i,o.matrix);dots.setColorAt(i,bad[i]?CC:CS)})}
const gM=flat(0xffffff,{transparent:true,opacity:.3,depthWrite:false}),ghost=add(sc,new THREE.BoxGeometry(2*hx,2*hy,2*hz),gM);ghost.renderOrder=8;
// the answer: a ring as wide as the wiggle room
const r=D.say/100,ring=add(sc,new THREE.RingGeometry(r-.0009,r+.0009,96),flat(MINT,{transparent:true,depthTest:false}),[bx,by,2*hz+.003]),disc=add(sc,new THREE.CircleGeometry(r,96),flat(MINT,{transparent:true,depthTest:false}),[bx,by,2*hz+.0025]);ring.renderOrder=14;disc.renderOrder=11;
const rod=(a,b,c,r=.0022)=>{const g=new THREE.Group(),m=flat(c,{depthTest:false,transparent:true}),x=add(g,new THREE.CylinderGeometry(r,r,a.distanceTo(b),12),m);x.renderOrder=15;for(const s of[-1,1])add(g,new THREE.SphereGeometry(r*1.9,16,12),m,[0,s*a.distanceTo(b)/2,0]).renderOrder=15;g.position.copy(a).lerp(b,.5);g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());sc.add(g);g.m=m;return g};
const np=V(D.near.p),nq=V(D.near.q),gap=rod(np,nq,MINT);
const T=window.FILM,NEAR=D.t[D.near.frame],HIT=D.t[D.hit];
const CAM=[ // t, position, look-at, fov, picture shift to the right in px
 [0,[1.70,1.30,.86],[.27,.13,.49],38,400],[.5,[1.66,1.20,.80],[.27,.13,.47],38,400],[1.95,[1.44,.16,.38],[.38,.24,.24],34,380],[3.4,[1.40,.18,.38],[.38,.25,.24],34,380],
 [4.6,[1.66,.16,.62],[.33,.20,.27],37,390],[T.hit,[1.40,.14,.42],[.40,.27,.24],31,390],[T.three-.2,[1.42,.12,.44],[.40,.27,.24],31,390],
 [T.three+1.1,[1.02,.30,1.10],[.42,.36,.22],33,390],[T.eighty-.2,[.82,.37,1.04],[.43,.385,.28],26,400],[T.eighty+1.2,[.80,.38,1.02],[.43,.385,.28],26,400],
 [T.safe+1.2,[.66,.39,.98],[.43,.392,.30],15.5,450],[T.every-.2,[.65,.39,.98],[.43,.392,.30],15.5,450],[T.every+1.6,[1.02,.32,1.04],[.42,.36,.22],33,520],[T.end+.3,[1.10,.28,.98],[.40,.32,.22],34,500],[30,[1.2,.25,.95],[.40,.30,.22],34,500]];
const $=i=>document.getElementById(i),labels=[...document.querySelectorAll('[data-at]')].map(e=>({e,v:np.clone().lerp(nq,.5)}));
// run time of the robot program at film time t
const run=t=>{if(t<T.near)return NEAR-(T.near-t)*.95;if(t<T.go)return t<3.15?lerp(NEAR,NEAR+.02,0):lerp(NEAR,NEAR-1.45,ss(3.3,T.go-.35,t));if(t<T.hit)return lerp(NEAR-1.45,HIT,Math.pow((t-T.go)/(T.hit-T.go),1.25));return t<T.three?HIT:lerp(HIT,NEAR,ss(T.three,T.three+.5,t))};
function draw(t){if(!ready)return;
 let i=0;while(i<CAM.length-2&&t>=CAM[i+1][0])i++;const A=CAM[i],B=CAM[i+1],k=ss(A[0],B[0],t);cam.position.set(...A[1]).lerp(V(B[1]),k);cam.fov=lerp(A[3],B[3],k);
 const q=t-T.hit,sh=q>0&&q<.5?Math.exp(-q*9)*Math.sin(q*70)*14:0;cam.setViewOffset(W,H,-lerp(A[4],B[4],k)+sh,sh*.6,W,H);cam.lookAt(V(A[2]).lerp(V(B[2]),k));
 pose(at(run(t)));
 // box: slides 3 cm towards the arm, is hit, goes back
 const mv=ss(T.move,T.move+.55,t)*(1-ss(T.three,T.three+.5,t)),jolt=q>0&&q<.6?Math.exp(-q*10)*Math.sin(q*60)*.004:0;box.position.set(bx,by-.03*mv+jolt,0);
 const cr=ss(T.hit-.02,T.hit+.06,t)*(1-ss(T.three-.1,T.three+.4,t));boxM.color.set(0xffffff).lerp(CC,cr*.9);wrist.color.set(0x4b5156).lerp(CC,cr*.55);
 const test=ss(T.three+.1,T.three+.7,t);boxM.opacity=tapeM.opacity=lerp(1,.16,test);boxM.depthWrite=tapeM.depthWrite=test<.5;box.children.forEach(m=>m.castShadow=test<.5);
 home.material.opacity=ss(T.move-.1,T.move+.2,t)*(1-test);
 // tries
 const u=clamp((t-T.try0)/(T.try1-T.try0)),n=Math.min(N,Math.floor(N*Math.pow(u,1.9)+(u>0?1:0)));
 const nc=cum[n],ns=n-nc,out=1-ss(T.every+.2,T.every+1,t)*.35;cS.geometry.setDrawRange(0,ns*VPB);cC.geometry.setDrawRange(0,nc*VPB);
 const hot=ss(T.eighty-.1,T.eighty+.15,t)*(1-ss(T.safe-.1,T.safe+.5,t)),zoom=ss(T.safe,T.safe+.9,t)*(1-ss(T.every,T.every+1,t));
 cS.visible=ns>0;cC.visible=nc>0;cS.material.opacity=lerp(.13,.04,Math.max(hot,zoom))*out;cC.material.opacity=lerp(lerp(.16,.34,hot),.05,zoom)*out;
 dots.count=n;dots.visible=n>0;dots.material.opacity=lerp(1,.85,hot);
 ghost.visible=u>0&&u<1;if(ghost.visible){const[a,b,w]=D.tries[n-1];ghost.position.set(bx+a,by+b,hz);ghost.rotation.z=w;gM.color.copy(bad[n-1]?CC:CS);gM.opacity=lerp(.5,.22,u)}
 const rg=ss(T.safe+.5,T.safe+1.2,t);ring.visible=disc.visible=rg>.01;ring.material.opacity=rg;disc.material.opacity=rg*.22;ring.scale.setScalar(lerp(2.2,1,rg));
 const gp=ss(1.95,2.2,t)*(1-ss(3.1,3.3,t));gap.visible=gp>.01;gap.m.opacity=gp;
 $('n1').textContent=n;$('n2').textContent=nc;
 rd.render(sc,cam);
 for(const l of labels){const p=l.v.clone().project(cam);l.e.style.left=((p.x*.5+.5)*W).toFixed(1)+'px';l.e.style.top=((-p.y*.5+.5)*H).toFixed(1)+'px'}}
window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};
window.__hf.buildReady.robot=(async()=>{const gs=await Promise.all(LINKS.map(bin));const ms=gs.map((g,i)=>{const x=add(arm[i],g,i===6?wrist:body);x.castShadow=x.receiveShadow=true;return x});
 for(const i of[1,3,5]){const x=add(arm[i],await bin(LINKS[i]+'_cap'),capM);x.castShadow=x.receiveShadow=true}
 const J=arm[6],sh=x=>{x.castShadow=x.receiveShadow=true;return x};
 for(let i=0;i<6;i++){const c=add(J,new THREE.CylinderGeometry(.0687,.0687,.011,24,1,true,i*Math.PI/3+.06,Math.PI/3-.12),ringM,[0,0,-.017]);c.rotation.x=Math.PI/2}
 // gripper: sizes estimated from the clips, same boxes as in margin_test.py
 const F=-.0943,cy=sh(add(J,new THREE.CylinderGeometry(.037,.037,.037,40),dark,[0,0,F-.0185]));cy.rotation.x=Math.PI/2;
 sh(add(J,new RoundedBoxGeometry(.072,.062,.087,5,.009),body,[0,0,F-.0805]));
 for(const s of[-1,1]){add(J,new THREE.BoxGeometry(.044,.001,.003),dark,[0,s*.0312,F-.104]);sh(add(J,new THREE.BoxGeometry(.016,.022,.045),steel,[s*.018,0,F-.1465]));sh(add(J,new THREE.BoxGeometry(.008,.0225,.026),capM,[s*.0065,0,F-.156]))}
 // lettering on the forearm, as on the real one
 await document.fonts.load('800 100px "Zalando Sans Expanded"');await document.fonts.load('500 100px "Inter Tight"');
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const c2=cv.getContext('2d');c2.textAlign='left';c2.fillStyle='#ff5a0f';c2.font='800 250px "Zalando Sans Expanded"';c2.fillText('KUKA',60,240);c2.fillStyle='#4b5156';c2.font='500 150px "Inter Tight"';c2.fillText('LBR iisy',150,430);
 const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;arm[4].updateMatrixWorld(true);
 const decal=(pos,rot,size)=>{const k=new THREE.Mesh(ms[4].geometry,body);k.updateMatrixWorld();return add(arm[4],new DecalGeometry(k,V(pos),new THREE.Euler(...rot),V(size)),std(0xffffff,{map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.3,transparent:true,polygonOffset:true,polygonOffsetFactor:-4,depthWrite:false}))};
 decal([0,.1,-.29],[-Math.PI/2,0,-Math.PI/2],[.21,.105,.12]);ready=true;draw(window.__hfThreeTime||0)})();
window.drawFilm=draw;window.addEventListener('hf-seek',e=>draw(e.detail.time));
