// KUKA visual meshes (Apache-2.0) -> .bin, with the three orange caps as their own parts. node src/mesh.mjs FOLDER_WITH_STL
import fs from'fs';import{STLLoader}from'three/addons/loaders/STLLoader.js';import{toCreasedNormals}from'three/addons/utils/BufferGeometryUtils.js';
const dir=process.argv[2],CAP={link_1:[0,-1,-1],link_3:[-1,0,1],link_5:[-1,0,-1]};
const save=(n,p,q)=>{const o=new Float32Array(p.length*2);o.set(p);o.set(q,p.length);fs.writeFileSync(`assets/robot/${n}.bin`,Buffer.from(o.buffer));console.log(n,p.length/9)};
for(const n of['base_link','link_1','link_2','link_3','link_4','link_5','link_6']){
 const b=fs.readFileSync(`${dir}/${n}.stl`),g=toCreasedNormals(new STLLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),.6),p=g.attributes.position.array,q=g.attributes.normal.array,k=p.length/9;
 if(!CAP[n]){save(n,p,q);continue}
 // smooth regions: neighbours whose faces differ by less than 25 degrees
 const id=new Map(),vid=new Int32Array(k*3);for(let i=0;i<k*3;i++){const s=[0,1,2].map(a=>Math.round(p[i*3+a]*1e6)).join();if(!id.has(s))id.set(s,id.size);vid[i]=id.get(s)}
 const N=[],par=Int32Array.from({length:k},(_,i)=>i),f=x=>{while(par[x]!==x)x=par[x]=par[par[x]];return x},E=new Map();
 for(let i=0;i<k;i++){const a=p.subarray(i*9,i*9+9),u=[a[3]-a[0],a[4]-a[1],a[5]-a[2]],v=[a[6]-a[0],a[7]-a[1],a[8]-a[2]];N.push([(u[1]*v[2]-u[2]*v[1])/2,(u[2]*v[0]-u[0]*v[2])/2,(u[0]*v[1]-u[1]*v[0])/2])}
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.sqrt(dot(a,a));
 for(let i=0;i<k;i++)for(const[a,b]of[[0,1],[1,2],[2,0]]){const x=vid[i*3+a],y=vid[i*3+b],s=x<y?x+'_'+y:y+'_'+x,j=E.get(s);if(j===undefined)E.set(s,i);else if(dot(N[i],N[j])>Math.cos(25*Math.PI/180)*len(N[i])*len(N[j]))par[f(i)]=f(j)}
 const R=new Map();for(let i=0;i<k;i++){const r=f(i),o=R.get(r)||{n:0,v:0};o.n++;o.a=(o.a||0)+len(N[i]);o.v+=dot(N[i],CAP[n]);R.set(r,o)}
 const cap=[...R].filter(([,o])=>o.n>1000).sort((a,b)=>b[1].v-a[1].v)[0][0];
 // screw holes: small patches that touch only the cap belong to it
 const pa=Int32Array.from({length:k},(_,i)=>i),h=x=>{while(pa[x]!==x)x=pa[x]=pa[pa[x]];return x},kind=i=>f(i)===cap?2:R.get(f(i)).a>8e-4?1:0,ed=new Map();
 for(let i=0;i<k;i++)for(const[a,b]of[[0,1],[1,2],[2,0]]){const x=vid[i*3+a],y=vid[i*3+b],e=x<y?x+'_'+y:y+'_'+x;if(!ed.has(e))ed.set(e,[]);ed.get(e).push(i)}
 for(const l of ed.values())for(const j of l)if(!kind(l[0])&&!kind(j))pa[h(l[0])]=h(j);
 const touch=new Map();for(const l of ed.values())for(const i of l)for(const j of l)if(!kind(i)&&kind(j))touch.set(h(i),(touch.get(h(i))||0)|kind(j));
 const own=i=>kind(i)===2||(!kind(i)&&touch.get(h(i))===2),split=w=>{const P=[],Q=[];for(let i=0;i<k;i++)if(own(i)===w){P.push(...p.subarray(i*9,i*9+9));Q.push(...q.subarray(i*9,i*9+9))}return[new Float32Array(P),new Float32Array(Q)]};
 save(n,...split(false));save(n+'_cap',...split(true))}
