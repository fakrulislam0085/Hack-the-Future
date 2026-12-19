// Finds one hand in a webcam picture and gives its place on the table to the screen (app.js).
// An AI model (MediaPipe Hand Landmarker) only answers "where is the hand?". checker.py still decides what is safe.
// The pictures stay in this browser tab: they are not saved and not sent to the server.
import{FilesetResolver,HandLandmarker}from'@mediapipe/tasks-vision';
const $=i=>document.getElementById(i),box=$('camBox'),v=$('camV'),c=$('camC'),g=c.getContext('2d'),sel=$('camSel'),P=window.Preflight;
// The taped rectangle: 60 cm wide, 40 cm deep. Where it lies in the robot's world, in metres. Order of the clicks:
const RECT=[[.55,-.30],[.55,.30],[.95,.30],[.95,-.30]],NAMES=['FAR LEFT (robot side)','FAR RIGHT (robot side)','NEAR RIGHT (your side)','NEAR LEFT (your side)'];
const STILL=.012,LOST=800;   // moves under 1.2 cm are camera noise; no hand for 0.8 s means "nobody at the table"
// a phone that is still connecting sends a black picture with an icon: never set corners or look for a hand on that
const tiny=Object.assign(document.createElement('canvas'),{width:48,height:27}).getContext('2d',{willReadFrequently:true});
const black=()=>{tiny.drawImage(v,0,0,48,27);const a=tiny.getImageData(0,0,48,27).data;let n=0;for(let i=0;i<a.length;i+=4)if(Math.max(a[i],a[i+1],a[i+2])<8)n++;return n>1296*.85};
let lm=null,dead=true,stream=null,H=null,pts=[],setting=false,seen=0,buf=[],last=0,id=0;
const msg=t=>{if($('camMsg').textContent!==t)$('camMsg').textContent=t};
function solve(src,dst){ // homography: picture -> table, from 4 points
 const A=[];src.forEach(([x,y],i)=>{const[u,w]=dst[i];A.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-w*x,-w*y,w])});
 for(let i=0;i<8;i++){let p=i;for(let r=i+1;r<8;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;if(Math.abs(A[p][i])<1e-9)return null;[A[i],A[p]]=[A[p],A[i]];for(let r=0;r<8;r++)if(r!==i){const f=A[r][i]/A[i][i];for(let k=i;k<9;k++)A[r][k]-=f*A[i][k]}}
 const h=A.map((r,i)=>r[8]/r[i]);return(x,y)=>{const d=h[6]*x+h[7]*y+1;return[(h[0]*x+h[1]*y+h[2])/d,(h[3]*x+h[4]*y+h[5])/d]}}
const convex=p=>{let s=0;for(let i=0;i<4;i++){const[a,b,d]=[p[i],p[(i+1)%4],p[(i+2)%4]],z=(b[0]-a[0])*(d[1]-b[1])-(b[1]-a[1])*(d[0]-b[0]);if(Math.abs(z)<1e-4||(s&&Math.sign(z)!==s))return false;s=Math.sign(z)}return true};
const key=()=>'preflight-corners-'+sel.value;
function corners(on){setting=on;box.classList.toggle('big',on);if(on){pts=[];H=null;P.blind(true)}}
c.onclick=e=>{if(!setting||dead)return;const r=c.getBoundingClientRect();pts.push([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]);if(pts.length<4)return;if(!convex(pts)){pts=[];msg('Those corners crossed. Try again.');return}H=solve(pts,RECT);localStorage.setItem(key(),JSON.stringify(pts));seen=performance.now();corners(false)};
async function open(dev){const my=++id;stop();try{const st=await navigator.mediaDevices.getUserMedia({video:{...(dev?{deviceId:{exact:dev}}:{}),width:{ideal:1280},height:{ideal:720}}});if(my!==id)return st.getTracks().forEach(t=>t.stop());stream=st}catch(e){msg('No camera: '+e.name+'. Choose another one, or turn this off and use the mouse.');await names();return}
 v.srcObject=stream;await v.play();c.width=v.videoWidth;c.height=v.videoHeight;await names(stream.getVideoTracks()[0].getSettings().deviceId);stream.getVideoTracks()[0].onended=()=>{seen=0;msg('The camera stopped.')};
 let old=null;try{old=JSON.parse(localStorage.getItem(key()))}catch{}if(old?.length===4){pts=old;H=solve(pts,RECT);seen=performance.now()}else corners(true);requestAnimationFrame(loop)}
async function names(cur){const d=(await navigator.mediaDevices.enumerateDevices()).filter(x=>x.kind==='videoinput');sel.replaceChildren(...d.map((x,i)=>new Option(x.label||'Camera '+(i+1),x.deviceId)));if(cur)sel.value=cur}
const stop=()=>{stream?.getTracks().forEach(t=>t.stop());stream=null;H=null;pts=[];buf=[];seen=0};
function draw(hand){const w=c.width,h=c.height;g.drawImage(v,0,0,w,h);g.lineWidth=w/260;g.strokeStyle=g.fillStyle='#b7efe3';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x*w,y*h):g.moveTo(x*w,y*h));if(pts.length===4)g.closePath();g.stroke();pts.forEach(([x,y])=>{g.beginPath();g.arc(x*w,y*h,w/130,0,7);g.fill()});if(hand){g.fillStyle='#ff5a0f';hand.forEach(p=>{g.beginPath();g.arc(p.x*w,p.y*h,w/190,0,7);g.fill()})}}
function loop(t){if(!stream)return;requestAnimationFrame(loop);const now=performance.now();if(now-last<70||v.readyState<2||document.hidden)return;last=now;
 dead=black();if(dead){draw(null);buf=[];seen=now;P.blind(true);if(setting)pts=[];msg('No picture yet. Accept on the phone, or choose another camera in the list.');return}
 let hand=null;try{hand=lm?.detectForVideo(v,now).landmarks[0]||null}catch(e){console.warn(e)}draw(hand);
 if(setting){msg(`Click corner ${pts.length+1} of 4: ${NAMES[pts.length]}`);return}if(!H)return;
 if(hand){seen=now;const k=[6,10,14,18].map(i=>hand[i]),[x,y]=H(k.reduce((s,p)=>s+p.x,0)/4,k.reduce((s,p)=>s+p.y,0)/4);buf.push([x+.011,y]);if(buf.length>5)buf.shift();
  const mid=i=>buf.map(b=>b[i]).sort((a,b)=>a-b)[buf.length>>1],q=[mid(0),mid(1)],o=P.at(),cl=[Math.min(1.15,Math.max(.5,q[0])),Math.min(.62,Math.max(-.62,q[1]))];
  if(buf.length>2){P.blind(false);P.none(false);if(Math.hypot(cl[0]-o[0],cl[1]-o[1])>STILL)P.hand(...cl);msg('I see your hand.')}}
 else if(now-seen>LOST){buf=[];P.blind(false);P.none(true);msg('No hand on the table.')}}
$('camBtn').onclick=async()=>{const b=$('camBtn');b.disabled=b.hidden=true;box.hidden=false;msg('Starting the hand finder');P.cam(true);P.blind(true);
 try{if(!lm){const f={wasmLoaderPath:'assets/hand/vision_wasm_internal.js',wasmBinaryPath:'assets/hand/vision_wasm_internal.wasm'},o=d=>({baseOptions:{modelAssetPath:'assets/hand/hand_landmarker.task',delegate:d},runningMode:'VIDEO',numHands:1,minHandDetectionConfidence:.5,minTrackingConfidence:.5});try{lm=await HandLandmarker.createFromOptions(f,o('GPU'))}catch(e){console.warn('GPU failed, using CPU',e);lm=await HandLandmarker.createFromOptions(f,o('CPU'))}}await open()}catch(e){console.error(e);msg('The hand finder did not start. Turn this off and use the mouse.')}};
sel.onchange=()=>{P.blind(true);open(sel.value)};$('camSet').onclick=()=>stream&&corners(true);
$('camOff').onclick=()=>{id++;stop();corners(false);P.cam(false);box.hidden=true;$('camBtn').disabled=$('camBtn').hidden=false};
