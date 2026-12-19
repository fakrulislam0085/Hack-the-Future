(()=>{var Dl=0,Wa=1,Nl=2;var zi=1,fr=2,Zn=3,j0=0,ze=1,M0=2,pn=0,Jn=1,Xa=2,qa=3,Ya=4,Ul=5;var mn=100,Fl=101,Ol=102,Bl=103,zl=104,kl=200,Gl=201,Vl=202,Hl=203,Za=204,Ja=205,Wl=206,Xl=207,ql=208,Yl=209,Zl=210,Jl=211,$l=212,Kl=213,Ql=214,Ns=0,Us=1,Fs=2,zn=3,Os=4,Bs=5,zs=6,ks=7,$a=0,jl=1,tc=2,i0=0,Ka=1,Qa=2,ja=3,to=4,eo=5,no=6,io=7;var so=300,gn=301,$n=302,pr=303,mr=304,Gs=1e3,_0=1001,Vs=1002,Se=1003,ec=1004;var ki=1005;var Oe=1006,gr=1007;var O0=1008;var We=1009,ro=1010,ao=1011,Kn=1012,_r=1013,d0=1014,s0=1015,f0=1016,xr=1017,vr=1018,_n=1020,oo=35902,lo=35899,co=1021,ho=1022,p0=1023,D0=1026,B0=1027,yr=1028,Mr=1029,tn=1030,Sr=1031;var br=1033,Gi=33776,Vi=33777,Hi=33778,Wi=33779,Er=35840,Tr=35841,Ar=35842,wr=35843,Rr=36196,Cr=37492,Ir=37496,Pr=37488,Lr=37489,Xi=37490,Dr=37491,Nr=37808,Ur=37809,Fr=37810,Or=37811,Br=37812,zr=37813,kr=37814,Gr=37815,Vr=37816,Hr=37817,Wr=37818,Xr=37819,qr=37820,Yr=37821,Zr=36492,Jr=36494,$r=36495,Kr=36283,Qr=36284,qi=36285,jr=36286;var pi=2300,Hs=2301,Ls=2302,Oa=2303,Ba=2400,za=2401,ka=2402;var nc=3200;var ta=0,ic=1,z0="",Ue="srgb",mi="srgb-linear",gi="linear",$t="srgb";var Ds=7680;var sc=519,rc=512,ac=513,oc=514,uo=515,lc=516,cc=517,fo=518,po=519,hc=35044;var mo="300 es",e0=2e3,kn=2001;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _i(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uc(){let i=_i("canvas");return i.style.display="block",i}var sl={},Gn=null;function go(...i){let t="THREE."+i.shift();Gn?Gn("log",t,...i):console.log(t,...i)}function dc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function wt(...i){i=dc(i);let t="THREE."+i.shift();if(Gn)Gn("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Pt(...i){i=dc(i);let t="THREE."+i.shift();if(Gn)Gn("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in sl||(sl[t]=!0,wt(...i))}function fc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pc={[Ns]:Ns,[Fs]:zs,[Os]:Os,[zn]:Bs,[Us]:Us,[zs]:Fs,[ks]:ks,[Bs]:zn},x0=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pa=Math.PI/180,Ws=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function bh(i,t){return(i%t+t)%t}function ma(i,t,e){return(1-e)*i+e*t}function mc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _o(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eh(i,t){if(t.constructor===Float32Array)return i;let e=_o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Th(i,t){if(t.constructor===Float32Array)return i;let e=_o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},n0=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],m=n[s+3],f=r[a+0],p=r[a+1],_=r[a+2],M=r[a+3];if(m!==M||c!==f||l!==p||u!==_){let d=c*f+l*p+u*_+m*M;d<0&&(f=-f,p=-p,_=-_,M=-M,d=-d);let h=1-o;if(d<.9995){let y=Math.acos(d),A=Math.sin(y);h=Math.sin(h*y)/A,o=Math.sin(o*y)/A,c=c*h+f*o,l=l*h+p*o,u=u*h+_*o,m=m*h+M*o}else{c=c*h+f*o,l=l*h+p*o,u=u*h+_*o,m=m*h+M*o;let y=1/Math.sqrt(c*c+l*l+u*u+m*m);c*=y,l*=y,u*=y,m*=y}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],m=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+u*m+c*p-l*f,t[e+1]=c*_+u*f+l*m-o*p,t[e+2]=l*_+u*p+o*f-c*m,t[e+3]=u*_-o*m-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),m=o(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*u*m+l*p*_,this._y=l*p*m-f*u*_,this._z=l*u*_+f*p*m,this._w=l*u*m-f*p*_;break;case"YXZ":this._x=f*u*m+l*p*_,this._y=l*p*m-f*u*_,this._z=l*u*_-f*p*m,this._w=l*u*m+f*p*_;break;case"ZXY":this._x=f*u*m-l*p*_,this._y=l*p*m+f*u*_,this._z=l*u*_+f*p*m,this._w=l*u*m-f*p*_;break;case"ZYX":this._x=f*u*m-l*p*_,this._y=l*p*m+f*u*_,this._z=l*u*_-f*p*m,this._w=l*u*m+f*p*_;break;case"YZX":this._x=f*u*m+l*p*_,this._y=l*p*m+f*u*_,this._z=l*u*_-f*p*m,this._w=l*u*m-f*p*_;break;case"XZY":this._x=f*u*m-l*p*_,this._y=l*p*m-f*u*_,this._z=l*u*_+f*p*m,this._w=l*u*m+f*p*_;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],m=e[10],f=n+o+m;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+c*l+a*m-o*u,this.y=n+c*u+o*l-r*m,this.z=s+c*m+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new U,rl=new n0,Ct=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],m=n[7],f=n[2],p=n[5],_=n[8],M=s[0],d=s[3],h=s[6],y=s[1],A=s[4],S=s[7],w=s[2],E=s[5],g=s[8];return r[0]=a*M+o*y+c*w,r[3]=a*d+o*A+c*E,r[6]=a*h+o*S+c*g,r[1]=l*M+u*y+m*w,r[4]=l*d+u*A+m*E,r[7]=l*h+u*S+m*g,r[2]=f*M+p*y+_*w,r[5]=f*d+p*A+_*E,r[8]=f*h+p*S+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],m=u*a-o*l,f=o*c-u*r,p=l*r-a*c,_=e*m+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=m*M,t[1]=(s*l-u*n)*M,t[2]=(o*n-s*a)*M,t[3]=f*M,t[4]=(u*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_a.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_a=new Ct,al=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ah(){let i={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(s.r=L0(s.r),s.g=L0(s.g),s.b=L0(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===z0?gi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mi]:{primaries:t,whitePoint:n,transfer:gi,toXYZ:al,fromXYZ:ol,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:$t,toXYZ:al,fromXYZ:ol,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var Wt=Ah();function L0(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var En,Xs=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{En===void 0&&(En=_i("canvas")),En.width=t.width,En.height=t.height;let s=En.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=En}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_i("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=L0(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(L0(e[n]/255)*255):e[n]=L0(e[n]);return{data:e,width:t.width,height:t.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wh=0,Vn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xa(s[a].image)):r.push(xa(s[a]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}var Rh=0,va=new U,Be=class i extends x0{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_0,s=_0,r=Oe,a=O0,o=p0,c=We,l=i.DEFAULT_ANISOTROPY,u=z0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Yi(),this.name="",this.source=new Vn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==so)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case _0:t.x=t.x<0?0:1;break;case Vs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case _0:t.y=t.y<0?0:1;break;case Vs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=so;Be.DEFAULT_ANISOTROPY=1;var ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],m=c[8],f=c[1],p=c[5],_=c[9],M=c[2],d=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(m-M)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(m+M)<.1&&Math.abs(_+d)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,S=(p+1)/2,w=(h+1)/2,E=(u+f)/4,g=(m+M)/4,b=(_+d)/4;return A>S&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=g/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((d-_)*(d-_)+(m-M)*(m-M)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(d-_)/y,this.y=(m-M)/y,this.z=(f-u)/y,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qs=class extends x0{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vn(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends qs{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xi=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=_0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ys=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=_0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,u,m,f,p,_,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,m,f,p,_,M,d)}set(t,e,n,s,r,a,o,c,l,u,m,f,p,_,M,d){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=m,h[14]=f,h[3]=p,h[7]=_,h[11]=M,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Tn.setFromMatrixColumn(t,0).length(),r=1/Tn.setFromMatrixColumn(t,1).length(),a=1/Tn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*m,_=o*u,M=o*m;e[0]=c*u,e[4]=-c*m,e[8]=l,e[1]=p+_*l,e[5]=f-M*l,e[9]=-o*c,e[2]=M-f*l,e[6]=_+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,p=c*m,_=l*u,M=l*m;e[0]=f+M*o,e[4]=_*o-p,e[8]=a*l,e[1]=a*m,e[5]=a*u,e[9]=-o,e[2]=p*o-_,e[6]=M+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,p=c*m,_=l*u,M=l*m;e[0]=f-M*o,e[4]=-a*m,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*u,e[9]=M-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,p=a*m,_=o*u,M=o*m;e[0]=c*u,e[4]=_*l-p,e[8]=f*l+M,e[1]=c*m,e[5]=M*l+f,e[9]=p*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,_=o*c,M=o*l;e[0]=c*u,e[4]=M-f*m,e[8]=_*m+p,e[1]=m,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=p*m+_,e[10]=f-M*m}else if(t.order==="XZY"){let f=a*c,p=a*l,_=o*c,M=o*l;e[0]=c*u,e[4]=-m,e[8]=l*u,e[1]=f*m+M,e[5]=a*u,e[9]=p*m-_,e[2]=_*m-p,e[6]=o*u,e[10]=M*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ch,t,Ih)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),H0.crossVectors(n,Xe),H0.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),H0.crossVectors(n,Xe)),H0.normalize(),cs.crossVectors(Xe,H0),s[0]=H0.x,s[4]=cs.x,s[8]=Xe.x,s[1]=H0.y,s[5]=cs.y,s[9]=Xe.y,s[2]=H0.z,s[6]=cs.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],m=n[5],f=n[9],p=n[13],_=n[2],M=n[6],d=n[10],h=n[14],y=n[3],A=n[7],S=n[11],w=n[15],E=s[0],g=s[4],b=s[8],N=s[12],P=s[1],D=s[5],O=s[9],V=s[13],C=s[2],G=s[6],q=s[10],H=s[14],et=s[3],X=s[7],Q=s[11],j=s[15];return r[0]=a*E+o*P+c*C+l*et,r[4]=a*g+o*D+c*G+l*X,r[8]=a*b+o*O+c*q+l*Q,r[12]=a*N+o*V+c*H+l*j,r[1]=u*E+m*P+f*C+p*et,r[5]=u*g+m*D+f*G+p*X,r[9]=u*b+m*O+f*q+p*Q,r[13]=u*N+m*V+f*H+p*j,r[2]=_*E+M*P+d*C+h*et,r[6]=_*g+M*D+d*G+h*X,r[10]=_*b+M*O+d*q+h*Q,r[14]=_*N+M*V+d*H+h*j,r[3]=y*E+A*P+S*C+w*et,r[7]=y*g+A*D+S*G+w*X,r[11]=y*b+A*O+S*q+w*Q,r[15]=y*N+A*V+S*H+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],m=t[6],f=t[10],p=t[14],_=t[3],M=t[7],d=t[11],h=t[15],y=c*p-l*f,A=o*p-l*m,S=o*f-c*m,w=a*p-l*u,E=a*f-c*u,g=a*m-o*u;return e*(M*y-d*A+h*S)-n*(_*y-d*w+h*E)+s*(_*A-M*w+h*g)-r*(_*S-M*E+d*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],m=t[9],f=t[10],p=t[11],_=t[12],M=t[13],d=t[14],h=t[15],y=e*o-n*a,A=e*c-s*a,S=e*l-r*a,w=n*c-s*o,E=n*l-r*o,g=s*l-r*c,b=u*M-m*_,N=u*d-f*_,P=u*h-p*_,D=m*d-f*M,O=m*h-p*M,V=f*h-p*d,C=y*V-A*O+S*D+w*P-E*N+g*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/C;return t[0]=(o*V-c*O+l*D)*G,t[1]=(s*O-n*V-r*D)*G,t[2]=(M*g-d*E+h*w)*G,t[3]=(f*E-m*g-p*w)*G,t[4]=(c*P-a*V-l*N)*G,t[5]=(e*V-s*P+r*N)*G,t[6]=(d*S-_*g-h*A)*G,t[7]=(u*g-f*S+p*A)*G,t[8]=(a*O-o*P+l*b)*G,t[9]=(n*P-e*O-r*b)*G,t[10]=(_*E-M*S+h*y)*G,t[11]=(m*S-u*E-p*y)*G,t[12]=(o*N-a*D-c*b)*G,t[13]=(e*D-n*N+s*b)*G,t[14]=(M*A-_*w-d*y)*G,t[15]=(u*w-m*A+f*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,m=o+o,f=r*l,p=r*u,_=r*m,M=a*u,d=a*m,h=o*m,y=c*l,A=c*u,S=c*m,w=n.x,E=n.y,g=n.z;return s[0]=(1-(M+h))*w,s[1]=(p+S)*w,s[2]=(_-A)*w,s[3]=0,s[4]=(p-S)*E,s[5]=(1-(f+h))*E,s[6]=(d+y)*E,s[7]=0,s[8]=(_+A)*g,s[9]=(d-y)*g,s[10]=(1-(f+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Tn.set(s[0],s[1],s[2]).length(),o=Tn.set(s[4],s[5],s[6]).length(),c=Tn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),o0.copy(this);let l=1/a,u=1/o,m=1/c;return o0.elements[0]*=l,o0.elements[1]*=l,o0.elements[2]*=l,o0.elements[4]*=u,o0.elements[5]*=u,o0.elements[6]*=u,o0.elements[8]*=m,o0.elements[9]*=m,o0.elements[10]*=m,e.setFromRotationMatrix(o0),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=e0,c=!1){let l=this.elements,u=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),_,M;if(c)_=r/(a-r),M=a*r/(a-r);else if(o===e0)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===kn)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=m,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=e0,c=!1){let l=this.elements,u=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),_,M;if(c)_=1/(a-r),M=a/(a-r);else if(o===e0)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===kn)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=m,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Tn=new U,o0=new Jt,Ch=new U(0,0,0),Ih=new U(1,1,1),H0=new U,cs=new U,Xe=new U,ll=new Jt,cl=new n0,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],m=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cl.setFromEuler(this),this.setFromQuaternion(cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var vi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ph=0,hl=new U,An=new n0,w0=new Jt,hs=new U,ai=new U,Lh=new U,Dh=new n0,ul=new U(1,0,0),dl=new U(0,1,0),fl=new U(0,0,1),pl={type:"added"},Nh={type:"removed"},wn={type:"childadded",child:null},ya={type:"childremoved",child:null},pe=class i extends x0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Ze,n=new n0,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ct}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.multiply(An),this}rotateOnWorldAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.premultiply(An),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(dl,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(dl,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(w0.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hs.copy(t):hs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?w0.lookAt(ai,hs,this.up):w0.lookAt(hs,ai,this.up),this.quaternion.setFromRotationMatrix(w0),s&&(w0.extractRotation(s.matrixWorld),An.setFromRotationMatrix(w0),this.quaternion.premultiply(An.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pl),wn.child=t,this.dispatchEvent(wn),wn.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nh),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),w0.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),w0.multiply(t.parent.matrixWorld)),t.applyMatrix4(w0),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pl),wn.child=t,this.dispatchEvent(wn),wn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,t,Lh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,Dh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),m=a(t.shapes),f=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pe.DEFAULT_UP=new U(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var u0=class extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uh={type:"move"},Hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new u0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new u0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new u0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let d=e.getJointPose(M,n),h=this._getHandJoint(l,M);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let u=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],f=u.position.distanceTo(m.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new u0;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},W0={h:0,s:0,l:0},us={h:0,s:0,l:0};function Ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=bh(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ma(a,r,t+1/3),this.g=Ma(a,r,t),this.b=Ma(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=gc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=L0(t.r),this.g=L0(t.g),this.b=L0(t.b),this}copyLinearToSRGB(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Wt.workingToColorSpace(Pe.copy(this),t),Math.round(Xt(Pe.r*255,0,255))*65536+Math.round(Xt(Pe.g*255,0,255))*256+Math.round(Xt(Pe.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Pe.copy(this),e);let n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=u<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Ue){Wt.workingToColorSpace(Pe.copy(this),t);let e=Pe.r,n=Pe.g,s=Pe.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(W0),this.setHSL(W0.h+t,W0.s+e,W0.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(W0),t.getHSL(us);let n=ma(W0.h,us.h,e),s=ma(W0.s,us.s,e),r=ma(W0.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new Ot;Ot.NAMES=gc;var yi=class extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},l0=new U,R0=new U,Sa=new U,C0=new U,Rn=new U,Cn=new U,ml=new U,ba=new U,Ea=new U,Ta=new U,Aa=new ae,wa=new ae,Ra=new ae,Z0=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),l0.subVectors(t,e),s.cross(l0);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){l0.subVectors(s,e),R0.subVectors(n,e),Sa.subVectors(t,e);let a=l0.dot(l0),o=l0.dot(R0),c=l0.dot(Sa),l=R0.dot(R0),u=R0.dot(Sa),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,p=(l*c-o*u)*f,_=(a*u-o*c)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,C0)===null?!1:C0.x>=0&&C0.y>=0&&C0.x+C0.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,C0)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,C0.x),c.addScaledVector(a,C0.y),c.addScaledVector(o,C0.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Aa.setScalar(0),wa.setScalar(0),Ra.setScalar(0),Aa.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ra,r.z),a}static isFrontFacing(t,e,n,s){return l0.subVectors(n,e),R0.subVectors(t,e),l0.cross(R0).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return l0.subVectors(this.c,this.b),R0.subVectors(this.a,this.b),l0.cross(R0).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rn.subVectors(s,n),Cn.subVectors(r,n),ba.subVectors(t,n);let c=Rn.dot(ba),l=Cn.dot(ba);if(c<=0&&l<=0)return e.copy(n);Ea.subVectors(t,s);let u=Rn.dot(Ea),m=Cn.dot(Ea);if(u>=0&&m<=u)return e.copy(s);let f=c*m-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(Rn,a);Ta.subVectors(t,r);let p=Rn.dot(Ta),_=Cn.dot(Ta);if(_>=0&&p<=_)return e.copy(r);let M=p*l-c*_;if(M<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(Cn,o);let d=u*_-p*m;if(d<=0&&m-u>=0&&p-_>=0)return ml.subVectors(r,s),o=(m-u)/(m-u+(p-_)),e.copy(s).addScaledVector(ml,o);let h=1/(d+M+f);return a=M*h,o=f*h,e.copy(n).addScaledVector(Rn,a).addScaledVector(Cn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},v0=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(c0.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(c0.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=c0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,c0):c0.fromBufferAttribute(r,a),c0.applyMatrix4(t.matrixWorld),this.expandByPoint(c0);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)),ds.applyMatrix4(t.matrixWorld),this.union(ds)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,c0),c0.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oi),fs.subVectors(this.max,oi),In.subVectors(t.a,oi),Pn.subVectors(t.b,oi),Ln.subVectors(t.c,oi),X0.subVectors(Pn,In),q0.subVectors(Ln,Pn),an.subVectors(In,Ln);let e=[0,-X0.z,X0.y,0,-q0.z,q0.y,0,-an.z,an.y,X0.z,0,-X0.x,q0.z,0,-q0.x,an.z,0,-an.x,-X0.y,X0.x,0,-q0.y,q0.x,0,-an.y,an.x,0];return!Ca(e,In,Pn,Ln,fs)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,In,Pn,Ln,fs))?!1:(ps.crossVectors(X0,q0),e=[ps.x,ps.y,ps.z],Ca(e,In,Pn,Ln,fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,c0).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(c0).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(I0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),I0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),I0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),I0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),I0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),I0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),I0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),I0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(I0),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},I0=[new U,new U,new U,new U,new U,new U,new U,new U],c0=new U,ds=new v0,In=new U,Pn=new U,Ln=new U,X0=new U,q0=new U,an=new U,oi=new U,fs=new U,ps=new U,on=new U;function Ca(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){on.fromArray(i,r);let o=s.x*Math.abs(on.x)+s.y*Math.abs(on.y)+s.z*Math.abs(on.z),c=t.dot(on),l=e.dot(on),u=n.dot(on);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var ue=new U,ms=new kt,Fh=0,Ve=class extends x0{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=s0,this.version=0,this._normalizationScale=t!==void 0?_o(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ms.fromBufferAttribute(this,e),ms.applyMatrix3(t),this.setXY(e,ms.x,ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Eh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.array)}};var Mi=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Si=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Oh=new v0,li=new U,Ia=new U,N0=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Oh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;li.subVectors(t,this.center);let e=li.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(li,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(li.copy(t.center).add(Ia)),this.expandByPoint(li.copy(t.center).sub(Ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bh=0,t0=new Jt,Pa=new pe,Dn=new U,qe=new v0,ci=new v0,Me=new U,me=class i extends x0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?Si:Mi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ct().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return t0.makeRotationFromQuaternion(t),this.applyMatrix4(t0),this}rotateX(t){return t0.makeRotationX(t),this.applyMatrix4(t0),this}rotateY(t){return t0.makeRotationY(t),this.applyMatrix4(t0),this}rotateZ(t){return t0.makeRotationZ(t),this.applyMatrix4(t0),this}translate(t,e,n){return t0.makeTranslation(t,e,n),this.applyMatrix4(t0),this}scale(t,e,n){return t0.makeScale(t,e,n),this.applyMatrix4(t0),this}lookAt(t){return Pa.lookAt(t),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dn).negate(),this.translate(Dn.x,Dn.y,Dn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new v0);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new N0);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ci.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(qe.min,ci.min),qe.expandByPoint(Me),Me.addVectors(qe.max,ci.max),qe.expandByPoint(Me)):(qe.expandByPoint(ci.min),qe.expandByPoint(ci.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Me.fromBufferAttribute(o,l),c&&(Dn.fromBufferAttribute(t,l),Me.add(Dn)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new U,c[N]=new U;let u=new U,m=new U,f=new U,p=new kt,_=new kt,M=new kt,d=new U,h=new U;function y(N,P,D){l[N]=l[P]=l[D]=1,u.fromBufferAttribute(n,N),m.fromBufferAttribute(n,P),f.fromBufferAttribute(n,D),p.fromBufferAttribute(r,N),_.fromBufferAttribute(r,P),M.fromBufferAttribute(r,D),m.sub(u),f.sub(u),_.sub(p),M.sub(p);let O=1/(_.x*M.y-M.x*_.y);isFinite(O)&&(d.copy(m).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(O),h.copy(f).multiplyScalar(_.x).addScaledVector(m,-M.x).multiplyScalar(O),o[N].add(d),o[P].add(d),o[D].add(d),c[N].add(h),c[P].add(h),c[D].add(h))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,P=A.length;N<P;++N){let D=A[N],O=D.start,V=D.count;for(let C=O,G=O+V;C<G;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let S=new U,w=new U,E=new U,g=new U;function b(N){E.fromBufferAttribute(s,N),g.copy(E);let P=o[N];S.copy(P),S.sub(E.multiplyScalar(E.dot(P))).normalize(),w.crossVectors(g,P);let O=w.dot(c[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,O)}for(let N=0,P=n.count;N<P;++N)l[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,u=new U,m=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),M=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,d),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,d),o.add(u),c.add(u),l.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,m=o.normalized,f=new l.constructor(c.length*u),p=0,_=0;for(let M=0,d=c.length;M<d;M++){o.isInterleavedBufferAttribute?p=c[M]*o.data.stride+o.offset:p=c[M]*u;for(let h=0;h<u;h++)f[_++]=l[p++]}return new Ve(f,u,m)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,m=l.length;u<m;u++){let f=l[u],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let m=0,f=l.length;m<f;m++){let p=l[m];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],m=r[l];for(let f=0,p=m.length;f<p;f++)u.push(m[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var La=new U,zh=new U,kh=new Ct,h0=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=La.subVectors(n,e).cross(zh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(La),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kh.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gh=0,U0=class extends x0{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Jn,this.side=j0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new h0().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var P0=new U,Da=new U,gs=new U,_s=new U,bi=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,P0)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=P0.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(P0.copy(this.origin).addScaledVector(this.direction,e),P0.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Da.copy(t).add(e).multiplyScalar(.5),gs.copy(e).sub(t).normalize(),_s.copy(this.origin).sub(Da);let r=t.distanceTo(e)*.5,a=-this.direction.dot(gs),o=_s.dot(this.direction),c=-_s.dot(gs),l=_s.lengthSq(),u=Math.abs(1-a*a),m,f,p,_;if(u>0)if(m=a*c-o,f=a*o-c,_=r*u,m>=0)if(f>=-_)if(f<=_){let M=1/u;m*=M,f*=M,p=m*(m+a*f+2*o)+f*(a*m+f+2*c)+l}else f=r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*c)+l;else f=-r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*c)+l;else f<=-_?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-c),r),p=-m*m+f*(f+2*c)+l):f<=_?(m=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-c),r),p=-m*m+f*(f+2*c)+l);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Da).addScaledVector(gs,f),p}intersectSphere(t,e){if(t.radius<0)return null;P0.subVectors(t.center,this.origin);let n=P0.dot(this.direction),s=P0.dot(P0)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-f.z)*m,c=(t.max.z-f.z)*m):(o=(t.max.z-f.z)*m,c=(t.min.z-f.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,P0)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,m=t.x-a.x,f=t.y-a.y,p=t.z-a.z,_=e.x-a.x,M=e.y-a.y,d=e.z-a.z,h=n.x-a.x,y=n.y-a.y,A=n.z-a.z,S=Math.abs(c),w=Math.abs(l),E=Math.abs(u),g,b,N,P,D,O,V,C,G,q,H,et;if(S>=w&&S>=E?(N=c,O=m,G=_,et=h,c>=0?(g=l,b=u,P=f,D=p,V=M,C=d,q=y,H=A):(g=u,b=l,P=p,D=f,V=d,C=M,q=A,H=y)):w>=E?(N=l,O=f,G=M,et=y,l>=0?(g=u,b=c,P=p,D=m,V=d,C=_,q=A,H=h):(g=c,b=u,P=m,D=p,V=_,C=d,q=h,H=A)):(N=u,O=p,G=d,et=A,u>=0?(g=c,b=l,P=m,D=f,V=_,C=M,q=h,H=y):(g=l,b=c,P=f,D=m,V=M,C=_,q=y,H=h)),N===0)return null;let X=g/N,Q=b/N,j=1/N,Mt=P-X*O,Dt=D-Q*O,J=V-X*G,pt=C-Q*G,xt=q-X*et,Tt=H-Q*et,mt=xt*pt-Tt*J,Ut=Mt*Tt-Dt*xt,ce=J*Dt-pt*Mt;if(s){if(mt<0||Ut<0||ce<0)return null}else if((mt<0||Ut<0||ce<0)&&(mt>0||Ut>0||ce>0))return null;let Rt=mt+Ut+ce;if(Rt===0)return null;let Kt=j*(mt*O+Ut*G+ce*et);return(Rt>0?Kt<0:Kt>0)?null:this.at(Kt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends U0{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gl=new Jt,ln=new bi,xs=new N0,_l=new U,vs=new U,ys=new U,Ms=new U,Na=new U,Ss=new U,xl=new U,bs=new U,Te=class extends pe{constructor(t=new me,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ss.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],m=r[c];u!==0&&(Na.fromBufferAttribute(m,t),a?Ss.addScaledVector(Na,u):Ss.addScaledVector(Na.sub(e),u))}e.add(Ss)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(r),ln.copy(t.ray).recast(t.near),!(xs.containsPoint(ln.origin)===!1&&(ln.intersectSphere(xs,_l)===null||ln.origin.distanceToSquared(_l)>(t.far-t.near)**2))&&(gl.copy(r).invert(),ln.copy(t.ray).applyMatrix4(gl),!(n.boundingBox!==null&&ln.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ln)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){let d=f[_],h=a[d.materialIndex],y=Math.max(d.start,p.start),A=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let S=y,w=A;S<w;S+=3){let E=o.getX(S),g=o.getX(S+1),b=o.getX(S+2);s=Es(this,h,t,n,l,u,m,E,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let d=_,h=M;d<h;d+=3){let y=o.getX(d),A=o.getX(d+1),S=o.getX(d+2);s=Es(this,a,t,n,l,u,m,y,A,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){let d=f[_],h=a[d.materialIndex],y=Math.max(d.start,p.start),A=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let S=y,w=A;S<w;S+=3){let E=S,g=S+1,b=S+2;s=Es(this,h,t,n,l,u,m,E,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let d=_,h=M;d<h;d+=3){let y=d,A=d+1,S=d+2;s=Es(this,a,t,n,l,u,m,y,A,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Vh(i,t,e,n,s,r,a,o){let c;if(t.side===ze?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===j0,o),c===null)return null;bs.copy(o),bs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bs);return l<e.near||l>e.far?null:{distance:l,point:bs.clone(),object:i}}function Es(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,vs),i.getVertexPosition(c,ys),i.getVertexPosition(l,Ms);let u=Vh(i,t,e,n,vs,ys,Ms,xl);if(u){let m=new U;Z0.getBarycoord(xl,vs,ys,Ms,m),s&&(u.uv=Z0.getInterpolatedAttribute(s,o,c,l,m,new kt)),r&&(u.uv1=Z0.getInterpolatedAttribute(r,o,c,l,m,new kt)),a&&(u.normal=Z0.getInterpolatedAttribute(a,o,c,l,m,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Z0.getNormal(vs,ys,Ms,f.normal),u.face=f,u.barycoord=m}return u}var Ei=class extends Be{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Se,u=Se,m,f){super(null,a,o,c,l,u,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nn=new Jt,vl=new Jt,Ts=[],yl=new v0,Hh=new Jt,hi=new Te,ui=new N0,Ai=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new v0),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nn),yl.copy(t.boundingBox).applyMatrix4(Nn),this.boundingBox.union(yl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new N0),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nn),ui.copy(t.boundingSphere).applyMatrix4(Nn),this.boundingSphere.union(ui)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(hi.geometry=this.geometry,hi.material=this.material,hi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ui.copy(this.boundingSphere),ui.applyMatrix4(n),t.ray.intersectsSphere(ui)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nn),vl.multiplyMatrices(n,Nn),hi.matrixWorld=vl,hi.raycast(t,Ts);for(let a=0,o=Ts.length;a<o;a++){let c=Ts[a];c.instanceId=r,c.object=this,e.push(c)}Ts.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(s*this.count),s,this.count,yr,s0));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cn=new N0,Wh=new kt(.5,.5),As=new U,J0=class{constructor(t=new h0,e=new h0,n=new h0,s=new h0,r=new h0,a=new h0){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=e0,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],m=r[5],f=r[6],p=r[7],_=r[8],M=r[9],d=r[10],h=r[11],y=r[12],A=r[13],S=r[14],w=r[15];if(s[0].setComponents(l-a,p-u,h-_,w-y).normalize(),s[1].setComponents(l+a,p+u,h+_,w+y).normalize(),s[2].setComponents(l+o,p+m,h+M,w+A).normalize(),s[3].setComponents(l-o,p-m,h-M,w-A).normalize(),n)s[4].setComponents(c,f,d,S).normalize(),s[5].setComponents(l-c,p-f,h-d,w-S).normalize();else if(s[4].setComponents(l-c,p-f,h-d,w-S).normalize(),e===e0)s[5].setComponents(l+c,p+f,h+d,w+S).normalize();else if(e===kn)s[5].setComponents(c,f,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cn)}intersectsSprite(t){cn.center.set(0,0,0);let e=Wh.distanceTo(t.center);return cn.radius=.7071067811865476+e,cn.applyMatrix4(t.matrixWorld),this.intersectsSphere(cn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(As.x=s.normal.x>0?t.max.x:t.min.x,As.y=s.normal.y>0?t.max.y:t.min.y,As.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(As)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ml=new Jt,Zs=class i{constructor(){this.coordinateSystem=e0,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ml.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new J0),n[s].setFromProjectionMatrix(Ml,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new J0),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hn=class extends U0{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Js=new U,$s=new U,Sl=new Jt,di=new bi,ws=new N0,Ua=new U,bl=new U,Ks=class extends pe{constructor(t=new me,e=new hn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Js.fromBufferAttribute(e,s-1),$s.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Js.distanceTo($s);t.setAttribute("lineDistance",new Yt(n,1))}else wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(s),ws.radius+=r,t.ray.intersectsSphere(ws)===!1)return;Sl.copy(s).invert(),di.copy(t.ray).applyMatrix4(Sl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let M=p,d=_-1;M<d;M+=l){let h=u.getX(M),y=u.getX(M+1),A=Rs(this,t,di,c,h,y,M);A&&e.push(A)}if(this.isLineLoop){let M=u.getX(_-1),d=u.getX(p),h=Rs(this,t,di,c,M,d,_-1);h&&e.push(h)}}else{let p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let M=p,d=_-1;M<d;M+=l){let h=Rs(this,t,di,c,M,M+1,M);h&&e.push(h)}if(this.isLineLoop){let M=Rs(this,t,di,c,_-1,p,_-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rs(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Js.fromBufferAttribute(o,s),$s.fromBufferAttribute(o,r),e.distanceSqToSegment(Js,$s,Ua,bl)>n)return;Ua.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ua);if(!(l<t.near||l>t.far))return{distance:l,point:bl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var El=new U,Tl=new U,un=class extends Ks{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)El.fromBufferAttribute(e,s),Tl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+El.distanceTo(Tl);t.setAttribute("lineDistance",new Yt(n,1))}else wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wi=class extends Be{constructor(t=[],e=gn,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends Be{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var F0=class extends Be{constructor(t,e,n=d0,s,r,a,o=Se,c=Se,l,u=D0,m=1){if(u!==D0&&u!==B0)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ci=class extends F0{constructor(t,e=d0,n=gn,s,r,a=Se,o=Se,c,l=D0){let u={width:t,height:t,depth:1},m=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ii=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],m=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(m,2));function _(M,d,h,y,A,S,w,E,g,b,N){let P=S/g,D=w/b,O=S/2,V=w/2,C=E/2,G=g+1,q=b+1,H=0,et=0,X=new U;for(let Q=0;Q<q;Q++){let j=Q*D-V;for(let Mt=0;Mt<G;Mt++){let Dt=Mt*P-O;X[M]=Dt*y,X[d]=j*A,X[h]=C,l.push(X.x,X.y,X.z),X[M]=0,X[d]=0,X[h]=E>0?1:-1,u.push(X.x,X.y,X.z),m.push(Mt/g),m.push(1-Q/b),H+=1}}for(let Q=0;Q<b;Q++)for(let j=0;j<g;j++){let Mt=f+j+G*Q,Dt=f+j+G*(Q+1),J=f+(j+1)+G*(Q+1),pt=f+(j+1)+G*Q;c.push(Mt,Dt,pt),c.push(Dt,J,pt),et+=6}o.addGroup(p,et,N),p+=et,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xn=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new U,u=new kt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let m=0,f=3;m<=e;m++,f+=3){let p=n+m/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,c.push(u.x,u.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dn=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],f=[],p=[],_=0,M=[],d=n/2,h=0;y(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(p,2));function y(){let S=new U,w=new U,E=0,g=(e-t)/n;for(let b=0;b<=r;b++){let N=[],P=b/r,D=P*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,C=V*c+o,G=Math.sin(C),q=Math.cos(C);w.x=D*G,w.y=-P*n+d,w.z=D*q,m.push(w.x,w.y,w.z),S.set(G,g,q).normalize(),f.push(S.x,S.y,S.z),p.push(V,1-P),N.push(_++)}M.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let P=M[N][b],D=M[N+1][b],O=M[N+1][b+1],V=M[N][b+1];(t>0||N!==0)&&(u.push(P,D,V),E+=3),(e>0||N!==r-1)&&(u.push(D,O,V),E+=3)}l.addGroup(h,E,0),h+=E}function A(S){let w=_,E=new kt,g=new U,b=0,N=S===!0?t:e,P=S===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,d*P,0),f.push(0,P,0),p.push(.5,.5),_++;let D=_;for(let O=0;O<=s;O++){let C=O/s*c+o,G=Math.cos(C),q=Math.sin(C);g.x=N*q,g.y=d*P,g.z=N*G,m.push(g.x,g.y,g.z),f.push(0,P,0),E.x=G*.5+.5,E.y=q*.5*P+.5,p.push(E.x,E.y),_++}for(let O=0;O<s;O++){let V=w+O,C=D+O;S===!0?u.push(C,C+1,V):u.push(C+1,C,V),b+=3}l.addGroup(h,b,S===!0?1:2),h+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fn=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,m=t/o,f=e/c,p=[],_=[],M=[],d=[];for(let h=0;h<u;h++){let y=h*f-a;for(let A=0;A<l;A++){let S=A*m-r;_.push(S,-y,0),M.push(0,0,1),d.push(A/o),d.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){let A=y+l*h,S=y+l*(h+1),w=y+1+l*(h+1),E=y+1+l*h;p.push(A,S,E),p.push(S,w,E)}this.setIndex(p),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(M,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pi=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],m=t,f=(e-t)/s,p=new U,_=new kt;for(let M=0;M<=s;M++){for(let d=0;d<=n;d++){let h=r+d/n*a;p.x=m*Math.cos(h),p.y=m*Math.sin(h),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,u.push(_.x,_.y)}m+=f}for(let M=0;M<s;M++){let d=M*(n+1);for(let h=0;h<n;h++){let y=h+d,A=y,S=y+n+1,w=y+n+2,E=y+1;o.push(A,S,E),o.push(S,w,E)}}this.setIndex(o),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Li=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],m=new U,f=new U,p=[],_=[],M=[],d=[];for(let h=0;h<=n;h++){let y=[],A=h/n,S=a+A*o,w=t*Math.cos(S),E=Math.sqrt(t*t-w*w),g=0;h===0&&a===0?g=.5/e:h===n&&c===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let N=b/e,P=s+N*r;m.x=-E*Math.cos(P),m.y=w,m.z=E*Math.sin(P),_.push(m.x,m.y,m.z),f.copy(m).normalize(),M.push(f.x,f.y,f.z),d.push(N+g,1-A),y.push(l++)}u.push(y)}for(let h=0;h<n;h++)for(let y=0;y<e;y++){let A=u[h][y+1],S=u[h][y],w=u[h+1][y],E=u[h+1][y+1];(h!==0||a>0)&&p.push(A,S,E),(h!==n-1||c<Math.PI)&&p.push(S,w,E)}this.setIndex(p),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(M,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function xn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Al(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Al(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=xn(i[e]);for(let s in n)t[s]=n[s]}return t}function Al(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var _c={clone:xn,merge:Le},qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,y0=class extends U0{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qh,this.fragmentShader=Yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xn(t.uniforms),this.uniformsGroups=Xh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qs=class extends y0{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Di=class extends U0{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var js=class extends U0{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tr=class extends U0{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Un(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $0=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},er=class extends $0{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ba,endingEnd:Ba}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case za:r=t,o=2*e-n;break;case ka:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case za:a=t,c=2*n-e;break;case ka:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),M=_*_,d=M*_,h=-f*d+2*f*M-f*_,y=(1+f)*d+(-1.5-2*f)*M+(-.5+f)*_+1,A=(-1-p)*d+(1.5+p)*M+.5*_,S=p*d-p*M;for(let w=0;w!==o;++w)r[w]=h*a[u+w]+y*a[l+w]+A*a[c+w]+S*a[m+w];return r}},nr=class extends $0{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),m=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*m+a[c+f]*u;return r}},ir=class extends $0{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sr=class extends $0{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let _=(n-e)/(s-e),M=1-_;for(let d=0;d!==o;++d)r[d]=a[l+d]*M+a[c+d]*_;return r}let f=o*2,p=t-1;for(let _=0;_!==o;++_){let M=a[l+_],d=a[c+_],h=p*f+_*2,y=m[h],A=m[h+1],S=t*f+_*2,w=u[S],E=u[S+1],g=Jh(n,e,y,w,s);r[_]=xc(g,M,A,E,d)}return r}};function xc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zh(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Jh(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Zh(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Un(e,this.TimeBufferType),this.values=Un(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Un(t.times,Array),values:Un(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Cs(t.settings)&&(n.settings={inTangents:Un(t.settings.inTangents,Array),outTangents:Un(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new er(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pi:e=this.InterpolantFactoryMethodDiscrete;break;case Hs:e=this.InterpolantFactoryMethodLinear;break;case Ls:e=this.InterpolantFactoryMethodSmooth;break;case Oa:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pi;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return Ls;case this.InterpolantFactoryMethodBezier:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Cs(this.settings)&&(wl(this.settings.inTangents,t),wl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Cs(this.settings)&&(Rl(this.settings.inTangents,t),Rl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Pt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Pt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Sh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Pt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ls,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let m=o*n,f=m-n,p=m+n;for(let _=0;_!==n;++_){let M=e[m+_];if(M!==e[f+_]||M!==e[p+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let m=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[m+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Cs(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Je.prototype.ValueTypeName="";Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=Hs;var K0=class extends Je{constructor(t,e,n){super(t,e,n)}};K0.prototype.ValueTypeName="bool";K0.prototype.ValueBufferType=Array;K0.prototype.DefaultInterpolation=pi;K0.prototype.InterpolantFactoryMethodLinear=void 0;K0.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};rr.prototype.ValueTypeName="color";var ar=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};ar.prototype.ValueTypeName="number";var or=class extends $0{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)n0.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ni=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new or(this.times,this.values,this.getValueSize(),t)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Q0=class extends Je{constructor(t,e,n){super(t,e,n)}};Q0.prototype.ValueTypeName="string";Q0.prototype.ValueBufferType=Array;Q0.prototype.DefaultInterpolation=pi;Q0.prototype.InterpolantFactoryMethodLinear=void 0;Q0.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};lr.prototype.ValueTypeName="vector";var cr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,m){return l.push(u,m),this},this.removeHandler=function(u){let m=l.indexOf(u);return m!==-1&&l.splice(m,2),this},this.getHandler=function(u){for(let m=0,f=l.length;m<f;m+=2){let p=l[m],_=l[m+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vc=new cr,hr=class{constructor(t){this.manager=t!==void 0?t:vc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui=class extends pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fi=class extends Ui{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fa=new Jt,Cl=new U,Il=new U,ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=We,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new J0,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cl),Il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Il),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fa,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===kn||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Is=new U,Ps=new n0,g0=new U,Oi=class extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=e0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Is,Ps,g0),g0.x===1&&g0.y===1&&g0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Is,Ps,g0.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Is,Ps,g0),g0.x===1&&g0.y===1&&g0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Is,Ps,g0.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Y0=new U,Pl=new kt,Ll=new kt,Fe=class extends Oi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Y0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Y0.x,Y0.y).multiplyScalar(-t/Y0.z),Y0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Y0.x,Y0.y).multiplyScalar(-t/Y0.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,Ll),e.subVectors(Ll,Pl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bi=class extends Oi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ga=class extends ur{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends Ui{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new Ga}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fn=-90,On=1,Yn=class extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Fn,On,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Fn,On,t,e);r.layers=this.layers,this.add(r);let a=new Fe(Fn,On,t,e);a.layers=this.layers,this.add(a);let o=new Fe(Fn,On,t,e);o.layers=this.layers,this.add(o);let c=new Fe(Fn,On,t,e);c.layers=this.layers,this.add(c);let l=new Fe(Fn,On,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===e0)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kn)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(m,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},dr=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vo="\\[\\]\\.:\\/",$h=new RegExp("["+vo+"]","g"),yo="[^"+vo+"]",Kh="[^"+vo.replace("\\.","")+"]",Qh=/((?:WC+[\/:])*)/.source.replace("WC",yo),jh=/(WCOD+)?/.source.replace("WCOD",Kh),tu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yo),eu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yo),nu=new RegExp("^"+Qh+jh+tu+eu+"$"),iu=["material","materials","bones","map"],Va=class{constructor(t,e,n){let s=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($h,"")}static parseTrackName(t){let e=nu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);iu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Va;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i3=new Float32Array(1);var Ha=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Mo(i,t,e,n){let s=su(n);switch(e){case co:return i*t;case yr:return i*t/s.components*s.byteLength;case Mr:return i*t/s.components*s.byteLength;case tn:return i*t*2/s.components*s.byteLength;case Sr:return i*t*2/s.components*s.byteLength;case ho:return i*t*3/s.components*s.byteLength;case p0:return i*t*4/s.components*s.byteLength;case br:return i*t*4/s.components*s.byteLength;case Gi:case Vi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hi:case Wi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tr:case wr:return Math.max(i,16)*Math.max(t,8)/4;case Er:case Ar:return Math.max(i,8)*Math.max(t,8)/2;case Rr:case Cr:case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Xi:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ur:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Or:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Br:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zr:case Jr:case $r:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kr:case Qr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qi:case jr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function su(i){switch(i){case We:case ro:return{byteLength:1,components:1};case Kn:case ao:case f0:return{byteLength:2,components:1};case xr:case vr:return{byteLength:2,components:4};case d0:case _r:case s0:return{byteLength:4,components:1};case oo:case lo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gc(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function au(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,m=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,c,l){let u=c.array,m=c.updateRanges;if(i.bindBuffer(l,o),m.length===0)i.bufferSubData(l,0,u);else{m.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<m.length;p++){let _=m[f],M=m[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,m[f]=M)}m.length=f+1;for(let p=0,_=m.length;p<_;p++){let M=m[p];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Iu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Du=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ou=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ku=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ju=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$u=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ku=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Qu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ju=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,td=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,id=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ad=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,od=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ld=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ud=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yd=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Td=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Id=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ld=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ud=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Fd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Od=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$d=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ef=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,af=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,of=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ef=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Af=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,If=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Df=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ff=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Of=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zt={alphahash_fragment:ou,alphahash_pars_fragment:lu,alphamap_fragment:cu,alphamap_pars_fragment:hu,alphatest_fragment:uu,alphatest_pars_fragment:du,aomap_fragment:fu,aomap_pars_fragment:pu,batching_pars_vertex:mu,batching_vertex:gu,begin_vertex:_u,beginnormal_vertex:xu,bsdfs:vu,iridescence_fragment:yu,bumpmap_pars_fragment:Mu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:bu,clipping_planes_pars_vertex:Eu,clipping_planes_vertex:Tu,color_fragment:Au,color_pars_fragment:wu,color_pars_vertex:Ru,color_vertex:Cu,common:Iu,defaultnormal_vertex:Pu,displacementmap_pars_vertex:Lu,displacementmap_vertex:Du,emissivemap_fragment:Nu,emissivemap_pars_fragment:Uu,colorspace_fragment:Fu,colorspace_pars_fragment:Ou,envmap_fragment:Bu,envmap_common_pars_fragment:zu,envmap_pars_fragment:ku,envmap_pars_vertex:Gu,envmap_physical_pars_fragment:Qu,envmap_vertex:Vu,fog_vertex:Hu,fog_pars_vertex:Wu,fog_fragment:Xu,fog_pars_fragment:qu,gradientmap_pars_fragment:Yu,lightmap_pars_fragment:Zu,lights_lambert_fragment:Ju,lights_lambert_pars_fragment:$u,lights_pars_begin:Ku,lights_toon_fragment:ju,lights_toon_pars_fragment:td,lights_phong_fragment:ed,lights_phong_pars_fragment:nd,lights_physical_fragment:id,lights_physical_pars_fragment:sd,lights_fragment_begin:rd,lights_fragment_maps:ad,lights_fragment_end:od,lightprobes_pars_fragment:ld,logdepthbuf_fragment:cd,logdepthbuf_pars_fragment:hd,logdepthbuf_pars_vertex:ud,logdepthbuf_vertex:dd,map_fragment:fd,map_pars_fragment:pd,map_particle_fragment:md,map_particle_pars_fragment:gd,metalnessmap_fragment:_d,metalnessmap_pars_fragment:xd,morphinstance_vertex:vd,morphcolor_vertex:yd,morphnormal_vertex:Md,morphtarget_pars_vertex:Sd,morphtarget_vertex:bd,normal_fragment_begin:Ed,normal_fragment_maps:Td,normal_pars_fragment:Ad,normal_pars_vertex:wd,normal_vertex:Rd,normalmap_pars_fragment:Cd,clearcoat_normal_fragment_begin:Id,clearcoat_normal_fragment_maps:Pd,clearcoat_pars_fragment:Ld,iridescence_pars_fragment:Dd,opaque_fragment:Nd,packing:Ud,premultiplied_alpha_fragment:Fd,project_vertex:Od,dithering_fragment:Bd,dithering_pars_fragment:zd,roughnessmap_fragment:kd,roughnessmap_pars_fragment:Gd,shadowmap_pars_fragment:Vd,shadowmap_pars_vertex:Hd,shadowmap_vertex:Wd,shadowmask_pars_fragment:Xd,skinbase_vertex:qd,skinning_pars_vertex:Yd,skinning_vertex:Zd,skinnormal_vertex:Jd,specularmap_fragment:$d,specularmap_pars_fragment:Kd,tonemapping_fragment:Qd,tonemapping_pars_fragment:jd,transmission_fragment:tf,transmission_pars_fragment:ef,uv_pars_fragment:nf,uv_pars_vertex:sf,uv_vertex:rf,worldpos_vertex:af,background_vert:of,background_frag:lf,backgroundCube_vert:cf,backgroundCube_frag:hf,cube_vert:uf,cube_frag:df,depth_vert:ff,depth_frag:pf,distance_vert:mf,distance_frag:gf,equirect_vert:_f,equirect_frag:xf,linedashed_vert:vf,linedashed_frag:yf,meshbasic_vert:Mf,meshbasic_frag:Sf,meshlambert_vert:bf,meshlambert_frag:Ef,meshmatcap_vert:Tf,meshmatcap_frag:Af,meshnormal_vert:wf,meshnormal_frag:Rf,meshphong_vert:Cf,meshphong_frag:If,meshphysical_vert:Pf,meshphysical_frag:Lf,meshtoon_vert:Df,meshtoon_frag:Nf,points_vert:Uf,points_frag:Ff,shadow_vert:Of,shadow_frag:Bf,sprite_vert:zf,sprite_frag:kf},ft={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},b0={basic:{uniforms:Le([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Le([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Le([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Le([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Le([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Le([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Le([ft.points,ft.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Le([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Le([ft.common,ft.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Le([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Le([ft.sprite,ft.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Le([ft.common,ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Le([ft.lights,ft.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};b0.physical={uniforms:Le([b0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var ea={r:0,b:0,g:0},Gf=new Jt,Vc=new Ct;Vc.set(-1,0,0,0,1,0,0,0,1);function Vf(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,c,l,u=null,m=0,f=null;function p(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){let S=y.backgroundBlurriness>0;A=t.get(A,S)}return A}function _(y){let A=!1,S=p(y);S===null?d(a,o):S&&S.isColor&&(d(S,1),A=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,A){let S=p(A);S&&S.isCubeTexture?(l===void 0&&(l=new Te(new He(1,1,1),new y0({name:"BackgroundCubeMaterial",uniforms:xn(b0.backgroundCube.uniforms),vertexShader:b0.backgroundCube.vertexShader,fragmentShader:b0.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gf.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vc),l.material.toneMapped=Wt.getTransfer(S.colorSpace)!==$t,(u!==S||m!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,m=S.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Te(new fn(2,2),new y0({name:"BackgroundMaterial",uniforms:xn(b0.background.uniforms),vertexShader:b0.background.vertexShader,fragmentShader:b0.background.fragmentShader,side:j0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(S.colorSpace)!==$t,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||m!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,m=S.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,A){y.getRGB(ea,xo(i)),e.buffers.color.setClear(ea.r,ea.g,ea.b,A,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,A=1){a.set(y),o=A,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,d(a,o)},render:_,addToRenderList:M,dispose:h}}function Hf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,O,V,C,G){let q=!1,H=m(D,C,V,O);r!==H&&(r=H,l(r.object)),q=p(D,C,V,G),q&&_(D,C,V,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(D,O,V,C),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function m(D,O,V,C){let G=C.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let H=D.isInstancedMesh===!0?D.id:0,et=q[H];et===void 0&&(et={},q[H]=et);let X=et[V.id];X===void 0&&(X={},et[V.id]=X);let Q=X[G];return Q===void 0&&(Q=f(c()),X[G]=Q),Q}function f(D){let O=[],V=[],C=[];for(let G=0;G<e;G++)O[G]=0,V[G]=0,C[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:C,object:D,attributes:{},index:null}}function p(D,O,V,C){let G=r.attributes,q=O.attributes,H=0,et=V.getAttributes();for(let X in et)if(et[X].location>=0){let j=G[X],Mt=q[X];if(Mt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),j===void 0||j.attribute!==Mt||Mt&&j.data!==Mt.data)return!0;H++}return r.attributesNum!==H||r.index!==C}function _(D,O,V,C){let G={},q=O.attributes,H=0,et=V.getAttributes();for(let X in et)if(et[X].location>=0){let j=q[X];j===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));let Mt={};Mt.attribute=j,j&&j.data&&(Mt.data=j.data),G[X]=Mt,H++}r.attributes=G,r.attributesNum=H,r.index=C}function M(){let D=r.newAttributes;for(let O=0,V=D.length;O<V;O++)D[O]=0}function d(D){h(D,0)}function h(D,O){let V=r.newAttributes,C=r.enabledAttributes,G=r.attributeDivisors;V[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),G[D]!==O&&(i.vertexAttribDivisor(D,O),G[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let V=0,C=O.length;V<C;V++)O[V]!==D[V]&&(i.disableVertexAttribArray(V),O[V]=0)}function A(D,O,V,C,G,q,H){H===!0?i.vertexAttribIPointer(D,O,V,G,q):i.vertexAttribPointer(D,O,V,C,G,q)}function S(D,O,V,C){M();let G=C.attributes,q=V.getAttributes(),H=O.defaultAttributeValues;for(let et in q){let X=q[et];if(X.location>=0){let Q=G[et];if(Q===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let j=Q.normalized,Mt=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let J=Dt.buffer,pt=Dt.type,xt=Dt.bytesPerElement,Tt=pt===i.INT||pt===i.UNSIGNED_INT||Q.gpuType===_r;if(Q.isInterleavedBufferAttribute){let mt=Q.data,Ut=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ce=Q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Rt=0;Rt<X.locationSize;Rt++)h(X.location+Rt,mt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Rt=0;Rt<X.locationSize;Rt++)d(X.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Rt=0;Rt<X.locationSize;Rt++)A(X.location+Rt,Mt/X.locationSize,pt,j,Ut*xt,(ce+Mt/X.locationSize*Rt)*xt,Tt)}else{if(Q.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)h(X.location+mt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<X.locationSize;mt++)d(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let mt=0;mt<X.locationSize;mt++)A(X.location+mt,Mt/X.locationSize,pt,j,Mt*xt,Mt/X.locationSize*mt*xt,Tt)}}else if(H!==void 0){let j=H[et];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(X.location,j);break;case 3:i.vertexAttrib3fv(X.location,j);break;case 4:i.vertexAttrib4fv(X.location,j);break;default:i.vertexAttrib1fv(X.location,j)}}}}y()}function w(){N();for(let D in n){let O=n[D];for(let V in O){let C=O[V];for(let G in C){let q=C[G];for(let H in q)u(q[H].object),delete q[H];delete C[G]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let V in O){let C=O[V];for(let G in C){let q=C[G];for(let H in q)u(q[H].object),delete q[H];delete C[G]}}delete n[D.id]}function g(D){for(let O in n){let V=n[O];for(let C in V){let G=V[C];if(G[D.id]===void 0)continue;let q=G[D.id];for(let H in q)u(q[H].object),delete q[H];delete G[D.id]}}}function b(D){for(let O in n){let V=n[O],C=D.isInstancedMesh===!0?D.id:0,G=V[C];if(G!==void 0){for(let q in G){let H=G[q];for(let et in H)u(H[et].object),delete H[et];delete G[q]}delete V[C],Object.keys(V).length===0&&delete n[O]}}}function N(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:d,disableUnusedAttributes:y}}function Wf(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==p0&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===f0&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==We&&g!==s0&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(wt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:S,maxSamples:w,samples:E}}function qf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new h0,o=new Ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let p=m.length!==0||f||n!==0||s;return s=f,n=m.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=u(m,f,0)},this.setState=function(m,f,p){let _=m.clippingPlanes,M=m.clipIntersection,d=m.clipShadows,h=i.get(m);if(!s||_===null||_.length===0||r&&!d)r?u(null):l();else{let y=r?0:n,A=y*4,S=h.clippingState||null;c.value=S,S=u(_,f,A,p);for(let w=0;w!==A;++w)S[w]=e[w];h.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,f,p,_){let M=m!==null?m.length:0,d=null;if(M!==0){if(d=c.value,_!==!0||d===null){let h=p+M*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<h)&&(d=new Float32Array(h));for(let A=0,S=p;A!==M;++A,S+=4)a.copy(m[A]).applyMatrix4(y,o),a.normal.toArray(d,S),d[S+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,d}}var $i=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wi(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new He(5,5,5),r=new y0({name:"CubemapFromEquirect",uniforms:xn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:pn});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===O0&&(e.minFilter=Oe),new Yn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yc=256,Yf=3,Zf=20,Hc=256,Wc=16,Jf=3,$f=new U,Kf=new Ot,ia=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yn(1,10,null),this._boxMesh=new Te(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$f}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,_=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(Kf));let d=new Yn(n,s,u);return d.position.copy(o),d.update(c,t),c.autoClear=m,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=_,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yc,mc(t))}_fromTexture(t,e){t.mapping===gn||t.mapping===$n?this._setSize(t.image.length===0?yc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mc(t,!1,!1),n=Math.log2(t)-Yf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gn||t.mapping===$n?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qf(),this._integrationMaterial=jf());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jf)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Hc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Mc(i,t,e){return new $i(i,{minFilter:O0,generateMipmaps:t,type:f0,colorSpace:mi,depthBuffer:e})}function Ki(i,t,e){return new y0({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:ze,blending:pn,depthTest:!1,depthWrite:!1})}function Qf(){return Ki("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jf(){return Ki("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t1(){return Ki("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sc(){return Ki("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bc(){return Ki("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function e1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===pr||p===mr)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let M=new $i(_.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",l),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,_=p===pr||p===mr,M=p===gn||p===$n;if(_||M){let d=e.get(f),h=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return n===null&&(n=new ia(i)),d=_?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return _&&y&&y.height>0||M&&y&&c(y)?(n===null&&(n=new ia(i)),d=_?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function o(f,p){return p===pr?f.mapping=gn:p===mr&&(f.mapping=$n),f}function c(f){let p=0,_=6;for(let M=0;M<_;M++)f[M]!==void 0&&p++;return p===_}function l(f){let p=f.target;p.removeEventListener("dispose",l);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function n1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function i1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(_){let M=_.attributes;for(let d in M)t.update(M[d],i.ARRAY_BUFFER)}function m(_){let M=_.index,d=_.attributes.position,h=0;if(d===void 0)return;let y=M!==null?M.array.length:d.array.length/3-1,A=d.count>=65535?Si:Mi,S=new A(Math.ceil(y/3)*6,1),w=S.array;if(M!==null){let g=M.array;h=M.version;for(let b=0,N=0;b<y;b+=3){let P=g[b+0],D=g[b+1],O=g[b+2];w[N++]=P,w[N++]=D,w[N++]=D,w[N++]=O,w[N++]=O,w[N++]=P}}else{h=d.version;for(let g=0,b=0;g<y;g+=3){let N=g+0,P=g+1,D=g+2;w[b++]=N,w[b++]=P,w[b++]=P,w[b++]=D,w[b++]=D,w[b++]=N}}S.version=h;let E=r.get(_);E&&t.remove(E),r.set(_,S)}function f(_){let M=r.get(_);if(M){let d=_.index;d!==null&&M.version<d.version&&m(_)}else m(_);return r.get(_)}function p(){for(let _ in s){let M=s[_].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function s1(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,f){i.drawElements(n,f,r,m*a),e.update(f,n,1)}function l(m,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,m*a,p),e.update(f,n,p))}function u(m,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,p);let M=0;for(let d=0;d<p;d++)M+=f[d];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function r1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a1(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==m){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;p===!0&&(A=1),_===!0&&(A=2),M===!0&&(A=3);let S=o.attributes.position.count*A,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*w*4*m),g=new xi(E,S,w,m);g.type=s0,g.needsUpdate=!0;let b=A*4;for(let P=0;P<m;P++){let D=d[P],O=h[P],V=y[P],C=S*w*4*P;for(let G=0;G<D.count;G++){let q=G*b;p===!0&&(s.fromBufferAttribute(D,G),E[C+q+0]=s.x,E[C+q+1]=s.y,E[C+q+2]=s.z,E[C+q+3]=0),_===!0&&(s.fromBufferAttribute(O,G),E[C+q+4]=s.x,E[C+q+5]=s.y,E[C+q+6]=s.z,E[C+q+7]=0),M===!0&&(s.fromBufferAttribute(V,G),E[C+q+8]=s.x,E[C+q+9]=s.y,E[C+q+10]=s.z,E[C+q+11]=V.itemSize===4?s.w:1)}}f={count:m,texture:g,size:new kt(S,w)},n.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<l.length;M++)p+=l[M];let _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function o1(i,t,e,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,m=l.geometry,f=t.get(l,m);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var l1={[Ka]:"LINEAR_TONE_MAPPING",[Qa]:"REINHARD_TONE_MAPPING",[ja]:"CINEON_TONE_MAPPING",[to]:"ACES_FILMIC_TONE_MAPPING",[no]:"AGX_TONE_MAPPING",[io]:"NEUTRAL_TONE_MAPPING",[eo]:"CUSTOM_TONE_MAPPING"};function c1(i,t,e,n,s,r){let a=new Ye(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new me;u.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let m=new Qs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Te(u,m),p=new Bi(-1,1,1,-1,0,1),_=null,M=null,d=!1,h,y=null,A=[],S=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),c!==null&&c.setSize(w,E);for(let g=0;g<A.length;g++){let b=A[g];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){A=w,S=A.length>0&&A[0].isRenderPass===!0;let E=a.width,g=a.height;A.length>0&&o===null&&(o=new Ye(E,g,{type:f0,depthBuffer:!1,stencilBuffer:!1}),c=new Ye(E,g,{type:f0,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(N=>N.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new F0(E,g),r===!0&&(l.format=B0,l.type=_n)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let N=0;N<A.length;N++){let P=A[N];P.setSize&&P.setSize(E,g),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(w,E){if(d||w.toneMapping===i0&&A.length===0)return!1;if(y=E,E!==null){let g=E.width,b=E.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return S===!1&&w.setRenderTarget(a),h=w.toneMapping,w.toneMapping=i0,!0},this.hasRenderPass=function(){return S},this.end=function(w,E){w.toneMapping=h,d=!0;let g=a,b=o;for(let N=0;N<A.length;N++){let P=A[N];P.enabled!==!1&&(P.render(w,b,g,E),P.needsSwap!==!1&&(g=b,b=b===o?c:o))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,m.defines={},Wt.getTransfer(_)===$t&&(m.defines.SRGB_TRANSFER="");let N=l1[M];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(y),w.render(f,p),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}var Xc=new Be,qc=new F0(1,1),Yc=new Ci(1),Zc=new xi,Jc=new Ys,$c=new wi,Ec=[],Tc=[],Ac=new Float32Array(16),wc=new Float32Array(9),Rc=new Float32Array(4);function jn(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ec[s];if(r===void 0&&(r=new Float32Array(s),Ec[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Rc.set(n),i.uniformMatrix2fv(this.addr,!1,Rc),_e(e,n)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;wc.set(n),i.uniformMatrix3fv(this.addr,!1,wc),_e(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Ac.set(n),i.uniformMatrix4fv(this.addr,!1,Ac),_e(e,n)}}function _1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function aa(i){return i.version===0&&(i.compareFunction=po,i.needsUpdate=!0),i}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=aa(qc):r=Xc,e.setTexture2D(t||r,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jc,s)}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=aa(Yc):r=$c,e.setTextureCube(t||r,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zc,s)}function C1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return x1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return M1;case 36294:return S1;case 36295:return b1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return R1}}function I1(i,t){i.uniform1fv(this.addr,t)}function P1(i,t){let e=jn(t,this.size,2);i.uniform2fv(this.addr,e)}function L1(i,t){let e=jn(t,this.size,3);i.uniform3fv(this.addr,e)}function D1(i,t){let e=jn(t,this.size,4);i.uniform4fv(this.addr,e)}function N1(i,t){let e=jn(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U1(i,t){let e=jn(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F1(i,t){let e=jn(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O1(i,t){i.uniform1iv(this.addr,t)}function B1(i,t){i.uniform2iv(this.addr,t)}function z1(i,t){i.uniform3iv(this.addr,t)}function k1(i,t){i.uniform4iv(this.addr,t)}function G1(i,t){i.uniform1uiv(this.addr,t)}function V1(i,t){i.uniform2uiv(this.addr,t)}function H1(i,t){i.uniform3uiv(this.addr,t)}function W1(i,t){i.uniform4uiv(this.addr,t)}function X1(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=aa(qc):a=Xc;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function q1(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jc,r[a])}function Y1(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=aa(Yc):a=$c;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Z1(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zc,r[a])}function J1(i){switch(i){case 5126:return I1;case 35664:return P1;case 35665:return L1;case 35666:return D1;case 35674:return N1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return k1;case 5125:return G1;case 36294:return V1;case 36295:return H1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}var Eo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C1(e.type)}},To=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J1(e.type)}},Ao=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},So=/(\w+)(\])?(\[|\.)?/g;function Cc(i,t){i.seq.push(t),i.map[t.id]=t}function $1(i,t,e){let n=i.name,s=n.length;for(So.lastIndex=0;;){let r=So.exec(n),a=So.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Cc(e,l===void 0?new Eo(o,i,t):new To(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Ao(o),Cc(e,m)),e=m}}}var Qn=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);$1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ic(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K1=37297,Q1=0;function j1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pc=new Ct;function tp(i){Wt._getMatrix(Pc,Wt.workingColorSpace,i);let t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case gi:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+j1(i.getShaderSource(t),o)}else return r}function ep(i,t){let e=tp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var np={[Ka]:"Linear",[Qa]:"Reinhard",[ja]:"Cineon",[to]:"ACESFilmic",[no]:"AgX",[io]:"Neutral",[eo]:"Custom"};function ip(i,t){let e=np[t];return e===void 0?(wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var na=new U;function sp(){Wt.getLuminanceCoefficients(na);let i=na.x.toFixed(4),t=na.y.toFixed(4),e=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function ap(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function op(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ji(i){return i!==""}function Dc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lp=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(i){return i.replace(lp,cp)}function cp(i,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wo(e)}var hp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(i){return i.replace(hp,up)}function up(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dp={[zi]:"SHADOWMAP_TYPE_PCF",[Zn]:"SHADOWMAP_TYPE_VSM"};function fp(i){return dp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pp={[$n]:"ENVMAP_MODE_REFRACTION"};function mp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gp={[$a]:"ENVMAP_BLENDING_MULTIPLY",[jl]:"ENVMAP_BLENDING_MIX",[tc]:"ENVMAP_BLENDING_ADD"};function _p(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gp[i.combine]||"ENVMAP_BLENDING_NONE"}function xp(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=fp(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=mp(e),m=_p(e),f=rp(e),p=ap(r),_=s.createProgram(),M,d,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ji).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ji).join(`
`),d.length>0&&(d+=`
`)):(M=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),d=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==i0?"#define TONE_MAPPING":"",e.toneMapping!==i0?zt.tonemapping_pars_fragment:"",e.toneMapping!==i0?ip("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,ep("linearToOutputTexel",e.outputColorSpace),sp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ji).join(`
`)),a=wo(a),a=Dc(a,e),a=Nc(a,e),o=wo(o),o=Dc(o,e),o=Nc(o,e),a=Uc(a),o=Uc(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",e.glslVersion===mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=h+M+a,A=h+d+o,S=Ic(s,s.VERTEX_SHADER,y),w=Ic(s,s.FRAGMENT_SHADER,A);s.attachShader(_,S),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(w)||"",C=D.trim(),G=O.trim(),q=V.trim(),H=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,w);else{let X=Lc(s,S,"vertex"),Q=Lc(s,w,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+X+`
`+Q)}else C!==""?wt("WebGLProgram: Program Info Log:",C):(G===""||q==="")&&(et=!1);et&&(P.diagnostics={runnable:H,programLog:C,vertexShader:{log:G,prefix:M},fragmentShader:{log:q,prefix:d}})}s.deleteShader(S),s.deleteShader(w),g=new Qn(s,_),b=op(s,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,K1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}var vp=0,Ro=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Co(t),e.set(t,n)),n}},Co=class{constructor(t){this.id=vp++,this.code=t,this.usedTimes=0}};function yp(i){return i===tn||i===Xi||i===qi}function Mp(i,t,e,n,s,r){let a=new vi,o=new Ro,c=new Set,l=[],u=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,b,N,P,D,O){let V=P.fog,C=D.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||G,q),et=f[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&wt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,j=Q!==void 0?Q.length:0,Mt=0;C.morphAttributes.position!==void 0&&(Mt=1),C.morphAttributes.normal!==void 0&&(Mt=2),C.morphAttributes.color!==void 0&&(Mt=3);let Dt,J,pt,xt;if(et){let dt=b0[et];Dt=dt.vertexShader,J=dt.fragmentShader}else{Dt=g.vertexShader,J=g.fragmentShader;let dt=o.getVertexShaderStage(g),Qt=o.getFragmentShaderStage(g);o.update(g,dt,Qt),pt=dt.id,xt=Qt.id}let Tt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ut=D.isInstancedMesh===!0,ce=D.isBatchedMesh===!0,Rt=!!g.map,Kt=!!g.matcap,jt=!!H,Gt=jt&&H.isPMREMTexture===!0,be=!!g.aoMap,de=!!g.lightMap,Ge=!!g.bumpMap&&g.wireframe===!1,oe=!!g.normalMap,m0=!!g.displacementMap,xe=!!g.emissiveMap,$e=!!g.metalnessMap,Ke=!!g.roughnessMap,Qe=g.anisotropy>0,L=g.clearcoat>0,je=g.diffuseRoughness>0,se=g.dispersion>0,re=g.retroreflectivity>0,ut=g.iridescence>0,fe=g.sheen>0,At=g.transmission>0,Lt=Qe&&!!g.anisotropyMap,T=L&&!!g.clearcoatMap,x=L&&!!g.clearcoatNormalMap,B=L&&!!g.clearcoatRoughnessMap,tt=je&&!!g.diffuseRoughnessMap,K=ut&&!!g.iridescenceMap,st=ut&&!!g.iridescenceThicknessMap,ct=fe&&!!g.sheenColorMap,Y=fe&&!!g.sheenRoughnessMap,Z=!!g.specularMap,at=!!g.specularColorMap,R=!!g.specularIntensityMap,$=At&&!!g.transmissionMap,W=At&&!!g.thicknessMap,ot=!!g.gradientMap,it=!!g.alphaMap,rt=g.alphaTest>0,bt=!!g.alphaHash,Bt=!!g.extensions,nt=i0;g.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Et=Gt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ft={shaderID:et,shaderType:g.type,shaderName:g.name,vertexShader:Dt,fragmentShader:J,defines:g.defines,customVertexShaderID:pt,customFragmentShaderID:xt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:ce,batchingColor:ce&&D._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&D.instanceColor!==null,instancingMorph:Ut&&D.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:Kt,envMap:jt,envMapMode:jt&&H.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Et.length-1:null,envMapSize:Gt?Et[0].width:null,aoMap:be,lightMap:de,bumpMap:Ge,normalMap:oe,displacementMap:m0,emissiveMap:xe,normalMapObjectSpace:oe&&g.normalMapType===ic,normalMapTangentSpace:oe&&g.normalMapType===ta,packedNormalMap:oe&&g.normalMapType===ta&&yp(g.normalMap.format),metalnessMap:$e,roughnessMap:Ke,anisotropy:Qe,anisotropyMap:Lt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:je,diffuseRoughnessMap:tt,dispersion:se,retroreflection:re,iridescence:ut,iridescenceMap:K,iridescenceThicknessMap:st,sheen:fe,sheenColorMap:ct,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:at,specularIntensityMap:R,transmission:At,transmissionMap:$,thicknessMap:W,gradientMap:ot,opaque:g.transparent===!1&&g.blending===Jn&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:rt,alphaHash:bt,combine:g.combine,mapUv:Rt&&p(g.map.channel),aoMapUv:be&&p(g.aoMap.channel),lightMapUv:de&&p(g.lightMap.channel),bumpMapUv:Ge&&p(g.bumpMap.channel),normalMapUv:oe&&p(g.normalMap.channel),displacementMapUv:m0&&p(g.displacementMap.channel),emissiveMapUv:xe&&p(g.emissiveMap.channel),metalnessMapUv:$e&&p(g.metalnessMap.channel),roughnessMapUv:Ke&&p(g.roughnessMap.channel),anisotropyMapUv:Lt&&p(g.anisotropyMap.channel),clearcoatMapUv:T&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(g.sheenRoughnessMap.channel),specularMapUv:Z&&p(g.specularMap.channel),specularColorMapUv:at&&p(g.specularColorMap.channel),specularIntensityMapUv:R&&p(g.specularIntensityMap.channel),transmissionMapUv:$&&p(g.transmissionMap.channel),thicknessMapUv:W&&p(g.thicknessMap.channel),alphaMapUv:it&&p(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(oe||Qe),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Rt||it),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&Wt.getTransfer(g.map.colorSpace)===$t,decodeVideoTextureEmissive:xe&&g.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(g.emissiveMap.colorSpace)===$t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===M0,flipSided:g.side===ze,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&g.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function M(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)b.push(N),b.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(d(b,g),h(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function d(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function h(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let b=f[g.type],N;if(b){let P=b0[b];N=_c.clone(P.uniforms)}else N=g.uniforms;return N}function A(g,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new xp(i,b,g,s),l.push(N),u.set(b,N)),N}function S(g){if(--g.usedTimes===0){let b=l.indexOf(g);l[b]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:l,dispose:E}}function Sp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Oc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,_,M,d,h){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:p,material:_,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:d,group:h},i[t]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=_,y.materialVariant=a(f),y.groupOrder=M,y.renderOrder=f.renderOrder,y.z=d,y.group=h),t++,y}function c(f,p,_,M,d,h,y){y.reversedDepth===!0&&(d=-d);let A=o(f,p,_,M,d,h);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function l(f,p,_,M,d,h){let y=o(f,p,_,M,d,h);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function u(f,p){e.length>1&&e.sort(f||bp),n.length>1&&n.sort(p||Oc),s.length>1&&s.sort(p||Oc)}function m(){for(let f=t,p=i.length;f<p;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:u}}function Ep(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bc,i.set(n,[a])):s>=r.length?(a=new Bc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ot};break;case"SpotLight":e={position:new U,direction:new U,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Ap(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wp=0;function Rp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cp(i){let t=new Tp,e=Ap(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Jt,a=new Jt;function o(l){let u=0,m=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let p=0,_=0,M=0,d=0,h=0,y=0,A=0,S=0,w=0,E=0,g=0,b=0,N=0,P=0;l.sort(Rp);for(let O=0,V=l.length;O<V;O++){let C=l[O],G=C.color,q=C.intensity,H=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===tn?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=G.r*q,m+=G.g*q,f+=G.b*q;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],q);P++}else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,j=e.get(C);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=et;let Mt=Q.getViewportCount();for(let Dt=0;Dt<Mt;Dt++)n.sunShadowMatrix[M+Dt]=Q.getMatrix(Dt),n.sunShadowCascade[M+Dt]=Q._cascadeData[Dt];M+=Mt,_++}n.sun[p]=X,p++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,j=e.get(C);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=et,n.directionalShadowMatrix[d]=C.shadow.matrix,w++}n.directional[d]=X,d++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(G).multiplyScalar(q),X.distance=H,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[y]=X;let Q=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,Q.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[y]=Q.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=et,g++}y++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(G).multiplyScalar(q),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=X,A++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let Q=C.shadow,j=e.get(C);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,n.pointShadow[h]=j,n.pointShadowMap[h]=et,n.pointShadowMatrix[h]=C.shadow.matrix,E++}n.point[h]=X,h++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(q),X.groundColor.copy(C.groundColor).multiplyScalar(q),n.hemi[S]=X,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=f;let D=n.hash;(D.sunLength!==p||D.directionalLength!==d||D.pointLength!==h||D.spotLength!==y||D.rectAreaLength!==A||D.hemiLength!==S||D.numSunShadows!==_||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==g||D.numSpotMaps!==b||D.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=d,n.spot.length=y,n.rectArea.length=A,n.point.length=h,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,D.sunLength=p,D.directionalLength=d,D.pointLength=h,D.spotLength=y,D.rectAreaLength=A,D.hemiLength=S,D.numSunShadows=_,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=g,D.numSpotMaps=b,D.numLightProbes=P,n.version=wp++)}function c(l,u){let m=0,f=0,p=0,_=0,M=0,d=0,h=u.matrixWorldInverse;for(let y=0,A=l.length;y<A;y++){let S=l[y];if(S.isSunLight){let w=n.sun[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(h),m++}else if(S.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(h),f++}else if(S.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(h),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(h),_++}else if(S.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(h),a.identity(),r.copy(S.matrixWorld),r.premultiply(h),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(h),d++}}}return{setup:o,setupView:c,state:n}}function zc(i){let t=new Cp(i),e=[],n=[],s=[];function r(m){u.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function c(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function l(m){t.setupView(e,m)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ip(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zc(i),t.set(s,[o])):r>=a.length?(o=new zc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dp=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Np=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],kc=new Jt,Zi=new U,bo=new U;function Up(i,t,e){let n=new J0,s=new kt,r=new kt,a=new ae,o=new js,c=new tr,l={},u=e.maxTextureSize,m={[j0]:ze,[ze]:j0,[M0]:M0},f=new y0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Pp,fragmentShader:Lp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new me;_.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Te(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zi;let h=this.type;this.render=function(E,g,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===fr&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zi);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(pn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=h!==this.type;V&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(G=>G.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,G=E.length;C<G;C++){let q=E[C],H=q.shadow;if(H===void 0){wt("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let et=H.getFrameExtents();s.multiply(et),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Zn){if(q.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ye(s.x,s.y,{format:tn,type:f0,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new F0(s.x,s.y,s0),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=D0,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Se,H.map.depthTexture.magFilter=Se}else q.isPointLight?(H.map=new $i(s.x),H.map.depthTexture=new Ci(s.x,d0)):(H.map=new Ye(s.x,s.y),H.map.depthTexture=new F0(s.x,s.y,d0)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=D0,this.type===zi?(H.map.depthTexture.compareFunction=X?fo:uo,H.map.depthTexture.minFilter=Oe,H.map.depthTexture.magFilter=Oe):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Se,H.map.depthTexture.magFilter=Se);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,b);let j=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Mt=0;Mt<Q;Mt++){let Dt=H.getCamera(Mt);if(q.isPointLight){let J=H.camera,pt=H.matrix,xt=q.distance||J.far;xt!==J.far&&(J.far=xt,J.updateProjectionMatrix()),Zi.setFromMatrixPosition(q.matrixWorld),J.position.copy(Zi),bo.copy(J.position),bo.add(Dp[Mt]),J.up.copy(Np[Mt]),J.lookAt(bo),J.updateMatrixWorld(),pt.makeTranslation(-Zi.x,-Zi.y,-Zi.z),kc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(kc,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(Mt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=H.getFrustum(Mt),S(g,b,Dt,q,j,this.type)}H.isPointLightShadow!==!0&&this.type===Zn&&y(H,b),H.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(N,P,D)};function y(E,g){let b=t.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ye(s.x,s.y,{format:tn,type:f0}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,b,f,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,b,p,M,null)}function A(E,g,b,N){let P=null,D=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)P=D;else if(P=b.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=P.uuid,V=g.uuid,C=l[O];C===void 0&&(C={},l[O]=C);let G=C[V];G===void 0&&(G=P.clone(),C[V]=G,g.addEventListener("dispose",w)),P=G}if(P.visible=g.visible,P.wireframe=g.wireframe,N===Zn?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:m[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=i.properties.get(P);O.light=b}return P}function S(E,g,b,N,P,D){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Zn)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let C=t.update(E),G=E.material;if(Array.isArray(G)){let q=C.groups;for(let H=0,et=q.length;H<et;H++){let X=q[H],Q=G[X.materialIndex];if(Q&&Q.visible){let j=A(E,Q,N,D);E.onBeforeShadow(i,E,g,b,C,j,X),i.renderBufferDirect(b,null,C,j,E,X),E.onAfterShadow(i,E,g,b,C,j,X)}}}else if(G.visible){let q=A(E,G,N,D);E.onBeforeShadow(i,E,g,b,C,q,null),i.renderBufferDirect(b,null,C,q,E,null),E.onAfterShadow(i,E,g,b,C,q,null)}}let V=E.children;for(let C=0,G=V.length;C<G;C++)S(V[C],g,b,N,P,D)}function w(E){E.target.removeEventListener("dispose",w);for(let b in l){let N=l[b],P=E.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Fp(i,t){function e(){let R=!1,$=new ae,W=null,ot=new ae(0,0,0,0);return{setMask:function(it){W!==it&&!R&&(i.colorMask(it,it,it,it),W=it)},setLocked:function(it){R=it},setClear:function(it,rt,bt,Bt,nt){nt===!0&&(it*=Bt,rt*=Bt,bt*=Bt),$.set(it,rt,bt,Bt),ot.equals($)===!1&&(i.clearColor(it,rt,bt,Bt),ot.copy($))},reset:function(){R=!1,W=null,ot.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,W=null,ot=null,it=null;return{setReversed:function(rt){if($!==rt){let bt=t.get("EXT_clip_control");rt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),$=rt;let Bt=it;it=null,this.setClear(Bt)}},getReversed:function(){return $},setTest:function(rt){rt?mt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(rt){W!==rt&&!R&&(i.depthMask(rt),W=rt)},setFunc:function(rt){if($&&(rt=pc[rt]),ot!==rt){switch(rt){case Ns:i.depthFunc(i.NEVER);break;case Us:i.depthFunc(i.ALWAYS);break;case Fs:i.depthFunc(i.LESS);break;case zn:i.depthFunc(i.LEQUAL);break;case Os:i.depthFunc(i.EQUAL);break;case Bs:i.depthFunc(i.GEQUAL);break;case zs:i.depthFunc(i.GREATER);break;case ks:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=rt}},setLocked:function(rt){R=rt},setClear:function(rt){it!==rt&&(it=rt,$&&(rt=1-rt),i.clearDepth(rt))},reset:function(){R=!1,W=null,ot=null,it=null,$=!1}}}function s(){let R=!1,$=null,W=null,ot=null,it=null,rt=null,bt=null,Bt=null,nt=null;return{setTest:function(Et){R||(Et?mt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Et){$!==Et&&!R&&(i.stencilMask(Et),$=Et)},setFunc:function(Et,Ft,dt){(W!==Et||ot!==Ft||it!==dt)&&(i.stencilFunc(Et,Ft,dt),W=Et,ot=Ft,it=dt)},setOp:function(Et,Ft,dt){(rt!==Et||bt!==Ft||Bt!==dt)&&(i.stencilOp(Et,Ft,dt),rt=Et,bt=Ft,Bt=dt)},setLocked:function(Et){R=Et},setClear:function(Et){nt!==Et&&(i.clearStencil(Et),nt=Et)},reset:function(){R=!1,$=null,W=null,ot=null,it=null,rt=null,bt=null,Bt=null,nt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,u={},m={},f={},p=new WeakMap,_=[],M=null,d=!1,h=null,y=null,A=null,S=null,w=null,E=null,g=null,b=new Ot(0,0,0),N=0,P=!1,D=null,O=null,V=null,C=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=et>=2);let Q=null,j={},Mt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),J=new ae().fromArray(Mt),pt=new ae().fromArray(Dt);function xt(R,$,W,ot){let it=new Uint8Array(4),rt=i.createTexture();i.bindTexture(R,rt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<W;bt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D($+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return rt}let Tt={};Tt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(zn),Ge(!1),oe(Wa),mt(i.CULL_FACE),be(pn);function mt(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function Ut(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function ce(R,$){return f[R]!==$?(i.bindFramebuffer(R,$),f[R]=$,R===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=$),R===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Rt(R,$){let W=_,ot=!1;if(R){W=p.get($),W===void 0&&(W=[],p.set($,W));let it=R.textures;if(W.length!==it.length||W[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,bt=it.length;rt<bt;rt++)W[rt]=i.COLOR_ATTACHMENT0+rt;W.length=it.length,ot=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,ot=!0);ot&&i.drawBuffers(W)}function Kt(R){return M!==R?(i.useProgram(R),M=R,!0):!1}let jt={[mn]:i.FUNC_ADD,[Fl]:i.FUNC_SUBTRACT,[Ol]:i.FUNC_REVERSE_SUBTRACT};jt[Bl]=i.MIN,jt[zl]=i.MAX;let Gt={[kl]:i.ZERO,[Gl]:i.ONE,[Vl]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[Zl]:i.SRC_ALPHA_SATURATE,[ql]:i.DST_COLOR,[Wl]:i.DST_ALPHA,[Hl]:i.ONE_MINUS_SRC_COLOR,[Ja]:i.ONE_MINUS_SRC_ALPHA,[Yl]:i.ONE_MINUS_DST_COLOR,[Xl]:i.ONE_MINUS_DST_ALPHA,[Jl]:i.CONSTANT_COLOR,[$l]:i.ONE_MINUS_CONSTANT_COLOR,[Kl]:i.CONSTANT_ALPHA,[Ql]:i.ONE_MINUS_CONSTANT_ALPHA};function be(R,$,W,ot,it,rt,bt,Bt,nt,Et){if(R===pn){d===!0&&(Ut(i.BLEND),d=!1);return}if(d===!1&&(mt(i.BLEND),d=!0),R!==Ul){if(R!==h||Et!==P){if((y!==mn||w!==mn)&&(i.blendEquation(i.FUNC_ADD),y=mn,w=mn),Et)switch(R){case Jn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xa:i.blendFunc(i.ONE,i.ONE);break;case qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ya:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",R);break}else switch(R){case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qa:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ya:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",R);break}A=null,S=null,E=null,g=null,b.set(0,0,0),N=0,h=R,P=Et}return}it=it||$,rt=rt||W,bt=bt||ot,($!==y||it!==w)&&(i.blendEquationSeparate(jt[$],jt[it]),y=$,w=it),(W!==A||ot!==S||rt!==E||bt!==g)&&(i.blendFuncSeparate(Gt[W],Gt[ot],Gt[rt],Gt[bt]),A=W,S=ot,E=rt,g=bt),(Bt.equals(b)===!1||nt!==N)&&(i.blendColor(Bt.r,Bt.g,Bt.b,nt),b.copy(Bt),N=nt),h=R,P=!1}function de(R,$){R.side===M0?Ut(i.CULL_FACE):mt(i.CULL_FACE);let W=R.side===ze;$&&(W=!W),Ge(W),R.blending===Jn&&R.transparent===!1?be(pn):be(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ot=R.stencilWrite;o.setTest(ot),ot&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),xe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(R){D!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),D=R)}function oe(R){R!==Dl?(mt(i.CULL_FACE),R!==O&&(R===Wa?i.cullFace(i.BACK):R===Nl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),O=R}function m0(R){R!==V&&(H&&i.lineWidth(R),V=R)}function xe(R,$,W){R?(mt(i.POLYGON_OFFSET_FILL),(C!==$||G!==W)&&(C=$,G=W,a.getReversed()&&($=-$,W=-W),i.polygonOffset($,W))):Ut(i.POLYGON_OFFSET_FILL)}function $e(R){R?mt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function Ke(R){R===void 0&&(R=i.TEXTURE0+q-1),Q!==R&&(i.activeTexture(R),Q=R)}function Qe(R,$,W){W===void 0&&(Q===null?W=i.TEXTURE0+q-1:W=Q);let ot=j[W];ot===void 0&&(ot={type:void 0,texture:void 0},j[W]=ot),(ot.type!==R||ot.texture!==$)&&(Q!==W&&(i.activeTexture(W),Q=W),i.bindTexture(R,$||Tt[R]),ot.type=R,ot.texture=$)}function L(){let R=j[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function re(){try{i.texSubImage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function ut(){try{i.texSubImage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function Lt(){try{i.texStorage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function T(){try{i.texStorage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function x(){try{i.texImage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function B(){try{i.texImage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function tt(R){return m[R]!==void 0?m[R]:i.getParameter(R)}function K(R,$){m[R]!==$&&(i.pixelStorei(R,$),m[R]=$)}function st(R){J.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function ct(R){pt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),pt.copy(R))}function Y(R,$){let W=l.get($);W===void 0&&(W=new WeakMap,l.set($,W));let ot=W.get(R);ot===void 0&&(ot=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,ot,ot),W.set(R,ot))}function Z(R,$,W){let it=l.get($).get(R);c[it]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,it,W),c[it]=W)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},Q=null,j={},f={},c={},p=new WeakMap,_=[],M=null,d=!1,h=null,y=null,A=null,S=null,w=null,E=null,g=null,b=new Ot(0,0,0),N=0,P=!1,D=null,O=null,V=null,C=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ut,bindFramebuffer:ce,drawBuffers:Rt,useProgram:Kt,setBlending:be,setMaterial:de,setFlipSided:Ge,setCullFace:oe,setLineWidth:m0,setPolygonOffset:xe,setScissorTest:$e,activeTexture:Ke,bindTexture:Qe,unbindTexture:L,compressedTexImage2D:je,compressedTexImage3D:se,texImage2D:x,texImage3D:B,pixelStorei:K,getParameter:tt,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Lt,texStorage3D:T,texSubImage2D:re,texSubImage3D:ut,compressedTexSubImage2D:fe,compressedTexSubImage3D:At,scissor:st,viewport:ct,reset:at}}function Op(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,u=new WeakMap,m=new Set,f,p=new WeakMap,_=new Set,M=new FinalizationRegistry(T=>_.delete(T)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(T,x){return d?new OffscreenCanvas(T,x):_i("canvas")}function y(T,x,B){let tt=1,K=Lt(T);if((K.width>B||K.height>B)&&(tt=B/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let st=Math.floor(tt*K.width),ct=Math.floor(tt*K.height);f===void 0&&(f=h(st,ct));let Y=x?h(st,ct):f;return Y.width=st,Y.height=ct,Y.getContext("2d").drawImage(T,0,0,st,ct),wt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+ct+")."),Y}else return"data"in T&&wt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function A(T){return T.generateMipmaps}function S(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,x,B,tt,K,st=!1){if(T!==null){if(i[T]!==void 0)return i[T];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.R16_EXT),B===i.SHORT&&ct&&(Y=ct.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RG16_EXT),B===i.SHORT&&ct&&(Y=ct.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGB16_EXT),B===i.SHORT&&ct&&(Y=ct.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let Z=st?gi:Wt.getTransfer(K);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Z===$t?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGBA16_EXT),B===i.SHORT&&ct&&(Y=ct.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(T,x){let B;return T?x===null||x===d0||x===_n?B=i.DEPTH24_STENCIL8:x===s0?B=i.DEPTH32F_STENCIL8:x===Kn&&(B=i.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===d0||x===_n?B=i.DEPTH_COMPONENT24:x===s0?B=i.DEPTH_COMPONENT32F:x===Kn&&(B=i.DEPTH_COMPONENT16),B}function b(T,x){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Se&&T.minFilter!==Oe?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function N(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),M.register(T,x,x)}function P(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function D(T){V(T.target)}function O(T){C(T.target)}function V(T){T.removeEventListener("dispose",D),P(T),q(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&m.delete(T)}function C(T){T.removeEventListener("dispose",O),P(T),et(T)}function G(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):V(x))}_.clear(),m.clear()}function q(T){let x=n.get(T);if(x.__webglInit===void 0)return;let B=T.source,tt=p.get(B);if(tt){let K=tt[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(T),Object.keys(tt).length===0&&p.delete(B)}n.remove(T)}function H(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let B=T.source,tt=p.get(B);delete tt[x.__cacheKey],a.memory.textures--}function et(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=T.depthTexture;if(B&&B.renderTarget===T&&V(B),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let st=0;st<x.__webglFramebuffer[K].length;st++)i.deleteFramebuffer(x.__webglFramebuffer[K][st]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let tt=T.textures;for(let K=0,st=tt.length;K<st;K++){let ct=n.get(tt[K]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(T)}let X=0;function Q(){X=0}function j(){return X}function Mt(T){X=T}function Dt(){let T=X;return T>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function J(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function pt(T,x){let B=n.get(T);if(T.isVideoTexture&&fe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let tt=T.image;if(tt===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(B,T,x);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function xt(T,x){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){de(B,T,x);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Tt(T,x){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){de(B,T,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function mt(T,x){let B=n.get(T);if(T.version>0&&B.__version!==T.version){Ge(B,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Ut={[Gs]:i.REPEAT,[_0]:i.CLAMP_TO_EDGE,[Vs]:i.MIRRORED_REPEAT},ce={[Se]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[ki]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[gr]:i.LINEAR_MIPMAP_NEAREST,[O0]:i.LINEAR_MIPMAP_LINEAR},Rt={[rc]:i.NEVER,[po]:i.ALWAYS,[ac]:i.LESS,[uo]:i.LEQUAL,[oc]:i.EQUAL,[fo]:i.GEQUAL,[lc]:i.GREATER,[cc]:i.NOTEQUAL};function Kt(T,x){if(x.type===s0&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Oe||x.magFilter===gr||x.magFilter===ki||x.magFilter===O0||x.minFilter===Oe||x.minFilter===gr||x.minFilter===ki||x.minFilter===O0)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ut[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ut[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ut[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ce[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ce[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Se||x.minFilter!==ki&&x.minFilter!==O0||x.type===s0&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function jt(T,x){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",D),N(x));let tt=x.source,K=p.get(tt);K===void 0&&(K={},p.set(tt,K));let st=J(x);if(st!==T.__cacheKey){K[st]===void 0&&(K[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[st].usedTimes++;let ct=K[T.__cacheKey];ct!==void 0&&(K[T.__cacheKey].usedTimes--,ct.usedTimes===0&&H(x)),T.__cacheKey=st,T.__webglTexture=K[st].texture}return B}function Gt(T,x,B){return Math.floor(Math.floor(T/B)/x)}function be(T,x,B,tt){let st=T.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,tt,x.data);else{st.sort((R,$)=>R.start-$.start);let ct=0;for(let R=1;R<st.length;R++){let $=st[ct],W=st[R],ot=$.start+$.count,it=Gt(W.start,x.width,4),rt=Gt($.start,x.width,4);W.start<=ot+1&&it===rt&&Gt(W.start+W.count-1,x.width,4)===it?$.count=Math.max($.count,W.start+W.count-$.start):(++ct,st[ct]=W)}st.length=ct+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let R=0,$=st.length;R<$;R++){let W=st[R],ot=Math.floor(W.start/4),it=Math.ceil(W.count/4),rt=ot%x.width,bt=Math.floor(ot/x.width),Bt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,rt,bt,Bt,nt,B,tt,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function de(T,x,B){let tt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=i.TEXTURE_3D);let K=jt(T,x),st=x.source;e.bindTexture(tt,T.__webglTexture,i.TEXTURE0+B);let ct=n.get(st);if(st.version!==ct.__version||K===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let nt=Wt.getPrimaries(Wt.workingColorSpace),Et=x.colorSpace===z0?null:Wt.getPrimaries(x.colorSpace),Ft=x.colorSpace===z0||nt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=y(x.image,!1,s.maxTextureSize);Z=At(x,Z);let at=r.convert(x.format,x.colorSpace),R=r.convert(x.type),$=E(x.internalFormat,at,R,x.normalized,x.colorSpace,x.isVideoTexture);Kt(tt,x);let W,ot=x.mipmaps,it=x.isVideoTexture!==!0,rt=ct.__version===void 0||K===!0,bt=st.dataReady,Bt=b(x,Z);if(x.isDepthTexture)$=g(x.format===B0,x.type),rt&&(it?e.texStorage2D(i.TEXTURE_2D,1,$,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,at,R,null));else if(x.isDataTexture)if(ot.length>0){it&&rt&&e.texStorage2D(i.TEXTURE_2D,Bt,$,ot[0].width,ot[0].height);for(let nt=0,Et=ot.length;nt<Et;nt++)W=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,R,W.data):e.texImage2D(i.TEXTURE_2D,nt,$,W.width,W.height,0,at,R,W.data);x.generateMipmaps=!1}else it?(rt&&e.texStorage2D(i.TEXTURE_2D,Bt,$,Z.width,Z.height),bt&&be(x,Z,at,R)):e.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,at,R,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){it&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,$,ot[0].width,ot[0].height,Z.depth);for(let nt=0,Et=ot.length;nt<Et;nt++)if(W=ot[nt],x.format!==p0)if(at!==null)if(it){if(bt)if(x.layerUpdates.size>0){let Ft=Mo(W.width,W.height,x.format,x.type);for(let dt of x.layerUpdates){let Qt=W.data.subarray(dt*Ft/W.data.BYTES_PER_ELEMENT,(dt+1)*Ft/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,dt,W.width,W.height,1,at,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Z.depth,at,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,$,W.width,W.height,Z.depth,0,W.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Z.depth,at,R,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,$,W.width,W.height,Z.depth,0,at,R,W.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{it&&rt&&e.texStorage2D(i.TEXTURE_2D,Bt,$,ot[0].width,ot[0].height);for(let nt=0,Et=ot.length;nt<Et;nt++)W=ot[nt],x.format!==p0?at!==null?it?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,W.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,$,W.width,W.height,0,W.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,R,W.data):e.texImage2D(i.TEXTURE_2D,nt,$,W.width,W.height,0,at,R,W.data)}else if(x.isDataArrayTexture)if(it){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,$,Z.width,Z.height,Z.depth),bt)if(x.layerUpdates.size>0){let nt=Mo(Z.width,Z.height,x.format,x.type);for(let Et of x.layerUpdates){let Ft=Z.data.subarray(Et*nt/Z.data.BYTES_PER_ELEMENT,(Et+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,Z.width,Z.height,1,at,R,Ft)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,R,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,at,R,Z.data);else if(x.isData3DTexture)it?(rt&&e.texStorage3D(i.TEXTURE_3D,Bt,$,Z.width,Z.height,Z.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,R,Z.data)):e.texImage3D(i.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,at,R,Z.data);else if(x.isFramebufferTexture){if(rt)if(it)e.texStorage2D(i.TEXTURE_2D,Bt,$,Z.width,Z.height);else{let nt=Z.width,Et=Z.height;for(let Ft=0;Ft<Bt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,$,nt,Et,0,at,R,null),nt>>=1,Et>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Z.parentNode!==nt){nt.appendChild(Z),m.add(x),nt.onpaint=Et=>{let Ft=Et.changedElements;for(let dt of m)Ft.includes(dt.image)&&(dt.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Ft=i.RGBA,dt=i.RGBA,Qt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ft,dt,Qt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(it&&rt){let nt=Lt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Bt,$,nt.width,nt.height)}for(let nt=0,Et=ot.length;nt<Et;nt++)W=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,R,W):e.texImage2D(i.TEXTURE_2D,nt,$,at,R,W);x.generateMipmaps=!1}else if(it){if(rt){let nt=Lt(Z);e.texStorage2D(i.TEXTURE_2D,Bt,$,nt.width,nt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,R,Z)}else e.texImage2D(i.TEXTURE_2D,0,$,at,R,Z);A(x)&&x.mipmapsAutoUpdate===!0&&S(tt),ct.__version=st.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ge(T,x,B){if(x.image.length!==6)return;let tt=jt(T,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);let st=n.get(K);if(K.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);let ct=Wt.getPrimaries(Wt.workingColorSpace),Y=x.colorSpace===z0?null:Wt.getPrimaries(x.colorSpace),Z=x.colorSpace===z0||ct===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,$=[];for(let dt=0;dt<6;dt++)!at&&!R?$[dt]=y(x.image[dt],!0,s.maxCubemapSize):$[dt]=R?x.image[dt].image:x.image[dt],$[dt]=At(x,$[dt]);let W=$[0],ot=r.convert(x.format,x.colorSpace),it=r.convert(x.type),rt=E(x.internalFormat,ot,it,x.normalized,x.colorSpace),bt=x.isVideoTexture!==!0,Bt=st.__version===void 0||tt===!0,nt=K.dataReady,Et=b(x,W);Kt(i.TEXTURE_CUBE_MAP,x);let Ft;if(x.isDepthTexture){if(rt=g(x.format===B0,x.type),Bt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,rt,W.width,W.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,W.width,W.height,0,ot,it,null)}else if(at){bt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,rt,W.width,W.height);for(let dt=0;dt<6;dt++){Ft=$[dt].mipmaps;for(let Qt=0;Qt<Ft.length;Qt++){let ve=Ft[Qt];x.format!==p0?ot!==null?bt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt,0,0,ve.width,ve.height,ot,ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt,rt,ve.width,ve.height,0,ve.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt,0,0,ve.width,ve.height,ot,it,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt,rt,ve.width,ve.height,0,ot,it,ve.data)}}}else{if(Ft=x.mipmaps,bt&&Bt){Ft.length>0&&Et++;let dt=Lt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,rt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(R){bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$[dt].width,$[dt].height,ot,it,$[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,$[dt].width,$[dt].height,0,ot,it,$[dt].data);for(let Qt=0;Qt<Ft.length;Qt++){let G0=Ft[Qt].image[dt].image;bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt+1,0,0,G0.width,G0.height,ot,it,G0.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt+1,rt,G0.width,G0.height,0,ot,it,G0.data)}}else{bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot,it,$[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,ot,it,$[dt]);for(let Qt=0;Qt<Ft.length;Qt++){let ve=Ft[Qt];bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt+1,0,0,ot,it,ve.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt+1,rt,ot,it,ve.image[dt])}}}A(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),st.__version=K.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function oe(T,x,B,tt,K,st){let ct=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),Z=E(B.internalFormat,ct,Y,B.normalized,B.colorSpace),at=n.get(x),R=n.get(B);if(R.__renderTarget=x,!at.__hasExternalTextures){let $=Math.max(1,x.width>>st),W=Math.max(1,x.height>>st);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,st,Z,$,W,x.depth,0,ct,Y,null):e.texImage2D(K,st,Z,$,W,0,ct,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,R.__webglTexture,0,re(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,R.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function m0(T,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let tt=x.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,st=g(x.stencilBuffer,K),ct=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),st,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),st,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,st,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,T)}else{let tt=x.textures;for(let K=0;K<tt.length;K++){let st=tt[K],ct=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),Z=E(st.internalFormat,ct,Y,st.normalized,st.colorSpace);ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),Z,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(T,x,B){let tt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let st=tt?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||st.width!==x.width||st.height!==x.height)&&(st.width=x.width,st.height=x.height,x.depthTexture.needsUpdate=!0),tt?mt(x.depthTexture,0):pt(x.depthTexture,0);let ct=K.__webglTexture,Y=re(x),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,at=x.depthTexture.format===B0?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===D0)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else if(x.depthTexture.format===B0)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(T){let x=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=tt}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let tt=0;tt<6;tt++)xe(x.__webglFramebuffer[tt],T,tt);else T.texture.mipmaps.length>0?xe(x.__webglFramebuffer[0],T,0):xe(x.__webglFramebuffer,T,0);else if(B){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=i.createRenderbuffer(),m0(x.__webglDepthbuffer[tt],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),m0(x.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(T,x,B){let tt=n.get(T);x!==void 0&&oe(tt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&$e(T)}function Qe(T){let x=T.texture,B=n.get(T),tt=n.get(x);T.addEventListener("dispose",O),N(T);let K=T.textures,st=T.isWebGLCubeRenderTarget===!0,ct=K.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=x.version,a.memory.textures++),st){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Z=0;Z<x.mipmaps.length;Z++)B.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ct)for(let Y=0,Z=K.length;Y<Z;Y++){let at=n.get(K[Y]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ut(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let Z=K[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let at=r.convert(Z.format,Z.colorSpace),R=r.convert(Z.type),$=E(Z.internalFormat,at,R,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),W=re(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),m0(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)oe(B.__webglFramebuffer[Y][Z],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else oe(B.__webglFramebuffer[Y],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Y=0,Z=K.length;Y<Z;Y++){let at=K[Y],R=n.get(at),$=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,R.__webglTexture),Kt($,at),oe(B.__webglFramebuffer,T,at,i.COLOR_ATTACHMENT0+Y,$,0),A(at)&&S($)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),Kt(Y,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)oe(B.__webglFramebuffer[Z],T,x,i.COLOR_ATTACHMENT0,Y,Z);else oe(B.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Y,0);A(x)?S(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&$e(T)}function L(T){let x=T.textures;for(let B=0,tt=x.length;B<tt;B++){let K=x[B];if(A(K)&&K.mipmapsAutoUpdate===!0){let st=w(T),ct=n.get(K).__webglTexture;e.bindTexture(st,ct),S(st),e.unbindTexture()}}}let je=[];function se(T){if(T.samples>0){if(ut(T)===!1){let x=T.textures,B=T.width,tt=T.height,K=i.COLOR_BUFFER_BIT,st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(T),Y=x.length>1;if(Y)for(let at=0;at<x.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<x.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let R=n.get(x[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,B,tt,0,0,B,tt,K,i.NEAREST),c===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&je.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<x.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let R=n.get(x[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(T){return Math.min(s.maxSamples,T.samples)}function ut(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function fe(T){let x=a.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function At(T,x){let B=T.colorSpace,tt=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==mi&&B!==z0&&(Wt.getTransfer(B)===$t?(tt!==p0||K!==We)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",B)),x}function Lt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Dt,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=Mt,this.setTexture2D=pt,this.setTexture2DArray=xt,this.setTexture3D=Tt,this.setTextureCube=mt,this.rebindTextures=Ke,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ut,this.dispose=G}function Bp(i,t){function e(n,s=z0){let r,a=Wt.getTransfer(s);if(n===We)return i.UNSIGNED_BYTE;if(n===xr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ro)return i.BYTE;if(n===ao)return i.SHORT;if(n===Kn)return i.UNSIGNED_SHORT;if(n===_r)return i.INT;if(n===d0)return i.UNSIGNED_INT;if(n===s0)return i.FLOAT;if(n===f0)return i.HALF_FLOAT;if(n===co)return i.ALPHA;if(n===ho)return i.RGB;if(n===p0)return i.RGBA;if(n===D0)return i.DEPTH_COMPONENT;if(n===B0)return i.DEPTH_STENCIL;if(n===yr)return i.RED;if(n===Mr)return i.RED_INTEGER;if(n===tn)return i.RG;if(n===Sr)return i.RG_INTEGER;if(n===br)return i.RGBA_INTEGER;if(n===Gi||n===Vi||n===Hi||n===Wi)if(a===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hi)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Er||n===Tr||n===Ar||n===wr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ar)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rr||n===Cr||n===Ir||n===Pr||n===Lr||n===Xi||n===Dr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rr||n===Cr)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ir)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pr)return r.COMPRESSED_R11_EAC;if(n===Lr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xi)return r.COMPRESSED_RG11_EAC;if(n===Dr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nr||n===Ur||n===Fr||n===Or||n===Br||n===zr||n===kr||n===Gr||n===Vr||n===Hr||n===Wr||n===Xr||n===qr||n===Yr)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ur)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Or)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Br)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yr)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===Jr||n===$r)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zr)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$r)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kr||n===Qr||n===qi||n===jr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qi)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_n?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Io=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ii(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new y0({vertexShader:zp,fragmentShader:kp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Po=class extends x0{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,m=null,f=null,p=null,_=null,M=typeof XRWebGLBinding<"u",d=new Io,h={},y=e.getContextAttributes(),A=null,S=null,w=[],E=[],g=new kt,b=null,N=null,P=new Fe;P.viewport=new ae;let D=new Fe;D.viewport=new ae;let O=[P,D],V=new dr,C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=w[J];return pt===void 0&&(pt=new Hn,w[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=w[J];return pt===void 0&&(pt=new Hn,w[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=w[J];return pt===void 0&&(pt=new Hn,w[J]=pt),pt.getHandSpace()};function q(J){let pt=E.indexOf(J.inputSource);if(pt===-1)return;let xt=w[pt];xt!==void 0&&(xt.update(J.inputSource,J.frame,l||a),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let J=0;J<w.length;J++){let pt=E[J];pt!==null&&(E[J]=null,w[J].disconnect(pt))}C=null,G=null,d.reset();for(let J in h)delete h[J];if(t.setRenderTarget(A),p=null,f=null,m=null,s=null,S=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Tt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?B0:D0,Tt=y.stencil?_n:d0);let Ut={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Ye(f.textureWidth,f.textureHeight,{format:p0,type:We,depthTexture:new F0(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ye(p.framebufferWidth,p.framebufferHeight,{format:p0,type:We,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function et(J){for(let pt=0;pt<J.removed.length;pt++){let xt=J.removed[pt],Tt=E.indexOf(xt);Tt>=0&&(E[Tt]=null,w[Tt].disconnect(xt))}for(let pt=0;pt<J.added.length;pt++){let xt=J.added[pt],Tt=E.indexOf(xt);if(Tt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=E.length){E.push(xt),Tt=Ut;break}else if(E[Ut]===null){E[Ut]=xt,Tt=Ut;break}if(Tt===-1)break}let mt=w[Tt];mt&&mt.connect(xt)}}function X(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pt=J.near,xt=J.far;d.texture!==null&&(d.depthNear>0&&(pt=d.depthNear),d.depthFar>0&&(xt=d.depthFar)),V.near=D.near=P.near=pt,V.far=D.far=P.far=xt,(C!==V.near||G!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),C=V.near,G=V.far),V.layers.mask=J.layers.mask|6,P.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let Tt=J.parent,mt=V.cameras;X(V,Tt);for(let Ut=0;Ut<mt.length;Ut++)X(mt[Ut],Tt);V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,V,Tt)};function Q(J,pt,xt){xt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ws*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(V)},this.getCameraTexture=function(J){return h[J]};let j=null;function Mt(J,pt){if(u=pt.getViewerPose(l||a),_=pt,u!==null){let xt=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Tt=!1;xt.length!==V.cameras.length&&(V.cameras.length=0,Tt=!0);for(let Rt=0;Rt<xt.length;Rt++){let Kt=xt[Rt],jt=null;if(p!==null)jt=p.getViewport(Kt);else{let be=m.getViewSubImage(f,Kt);jt=be.viewport,Rt===0&&(t.setRenderTargetTextures(S,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(S))}let Gt=O[Rt];Gt===void 0&&(Gt=new Fe,Gt.layers.enable(Rt),Gt.viewport=new ae,O[Rt]=Gt),Gt.matrix.fromArray(Kt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Kt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(jt.x,jt.y,jt.width,jt.height),Rt===0&&(V.matrix.copy(Gt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Tt===!0&&V.cameras.push(Gt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let Rt=m.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&d.init(Rt,s.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let Rt=0;Rt<xt.length;Rt++){let Kt=xt[Rt].camera;if(Kt){let jt=h[Kt];jt||(jt=new Ii,h[Kt]=jt);let Gt=m.getCameraImage(Kt);jt.sourceTexture=Gt}}}}for(let xt=0;xt<w.length;xt++){let Tt=E[xt],mt=w[xt];Tt!==null&&mt!==void 0&&mt.update(Tt,pt,l||a)}j&&j(J,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),_=null}let Dt=new Gc;Dt.setAnimationLoop(Mt),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},Gp=new Jt,Kc=new Ct;Kc.set(-1,0,0,0,1,0,0,0,1);function Vp(i,t){function e(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,xo(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,y,A,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(d,h):h.isMeshLambertMaterial?(r(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(d,h),m(d,h)):h.isMeshPhongMaterial?(r(d,h),u(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(d,h),f(d,h),h.isMeshPhysicalMaterial&&p(d,h,S)):h.isMeshMatcapMaterial?(r(d,h),_(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),M(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(a(d,h),h.isLineDashedMaterial&&o(d,h)):h.isPointsMaterial?c(d,h,y,A):h.isSpriteMaterial?l(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,e(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===ze&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,e(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===ze&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,e(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,e(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let y=t.get(h),A=y.envMap,S=y.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Kc),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,d.aoMapTransform))}function a(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform))}function o(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function c(d,h,y,A){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*y,d.scale.value=A*.5,h.map&&(d.map.value=h.map,e(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function l(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function m(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function f(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function p(d,h,y){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ze&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,h){h.matcap&&(d.matcap.value=h.matcap)}function M(d,h){let y=t.get(h).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hp(i,t,e,n){let s={},r={};function a(y,A){let S=A.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,A){let S=s[y.id];S===void 0&&(_(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",d));let w=A.program;n.updateUBOMapping(y,w);let E=t.render.frame;r[y.id]!==E&&(l(y),r[y.id]=E)}function c(y){let A=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(y){let A=s[y.id],S=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,g=S.length;E<g;E++){let b=S[E];if(Array.isArray(b))for(let N=0,P=b.length;N<P;N++)u(b[N],E,N,w);else u(b,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,A,S,w){if(f(y,A,S,w)===!0){let E=y.__offset,g=y.value;if(Array.isArray(g)){let b=0;for(let N=0;N<g.length;N++){let P=g[N],D=M(P,!0);m(P,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function m(y,A,S){typeof y=="number"||typeof y=="boolean"?A[S]=y:y.isMatrix3?(A[S]=y.elements[0],A[S+1]=y.elements[1],A[S+2]=y.elements[2],A[S+3]=0,A[S+4]=y.elements[3],A[S+5]=y.elements[4],A[S+6]=y.elements[5],A[S+7]=0,A[S+8]=y.elements[6],A[S+9]=y.elements[7],A[S+10]=y.elements[8],A[S+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-S),S):y.toArray(A,S)}function f(y,A,S,w){let E=y.value,g=A+"_"+S;if(Array.isArray(E)){w[g]===void 0&&(w[g]=[]);let b=w[g],N=!1;for(let P=0;P<E.length;P++)p(E[P],b,P)===!0&&(N=!0);return N}return p(E,w,g)}function p(y,A,S){if(A[S]===void 0)return typeof y=="number"||typeof y=="boolean"?A[S]=y:ArrayBuffer.isView(y)?A[S]=y.slice():A[S]=y.clone(),!0;{let w=A[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return A[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function _(y){let A=y.uniforms,S=0,w=16;for(let g=0,b=A.length;g<b;g++){let N=Array.isArray(A[g])?A[g]:[A[g]];for(let P=0,D=N.length;P<D;P++){let O=N[P],V=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(A[g])||Array.isArray(O.value),G=S;for(let H=0,et=V.length;H<et;H++){let X=V[H],Q=M(X,C),j=S%w,Mt=j%Q.boundary,Dt=j+Mt;S+=Mt,Dt!==0&&w-Dt<Q.storage&&(S+=w-Dt),H===0&&(G=S),S+=Q.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((S-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let E=S%w;return E>0&&(S+=w-E),y.__size=S,y.__cache={},this}function M(y,A){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(y){let A=y.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function h(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:h}}var Wp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S0=null;function Xp(){return S0===null&&(S0=new Ei(Wp,16,16,tn,f0),S0.name="DFG_LUT",S0.minFilter=Oe,S0.magFilter=Oe,S0.wrapS=_0,S0.wrapT=_0,S0.generateMipmaps=!1,S0.needsUpdate=!0),S0}var sa=class{constructor(t={}){let{canvas:e=uc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:p=We}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=p,d=new Set([br,Sr,Mr]),h=new Set([We,d0,Kn,_n,xr,vr]),y=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,E=null,g=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=i0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,O=null,V=null,C=null,G=null;this._outputColorSpace=Ue;let q=0,H=0,et=null,X=-1,Q=null,j=new ae,Mt=new ae,Dt=null,J=new Ot(0),pt=0,xt=e.width,Tt=e.height,mt=1,Ut=null,ce=null,Rt=new ae(0,0,xt,Tt),Kt=new ae(0,0,xt,Tt),jt=!1,Gt=new J0,be=new Zs,de=!1,Ge=!1,oe=new Jt,m0=new U,xe=new ae,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Qe(){return et===null?mt:1}let L=n;function je(v,I){return e.getContext(v,I)}let se,re,ut,fe,At,Lt,T,x,B,tt,K,st,ct,Y,Z,at,R,$,W,ot,it,rt,bt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){let I="webgl2";if(L=je(I,v),L===null)throw je(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(v){throw e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Pt("WebGLRenderer: "+v.message),v}function Bt(){se=new n1(L),se.init(),it=new Bp(L,se),re=new Xf(L,se,t,it),ut=new Fp(L,se),re.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),V=L.createFramebuffer(),C=L.createFramebuffer(),G=L.createFramebuffer(),fe=new r1(L),At=new Sp,Lt=new Op(L,se,ut,At,re,it,fe),T=new e1(P),x=new au(L),rt=new Hf(L,x),B=new i1(L,x,fe,rt),tt=new o1(L,B,x,rt,fe),$=new a1(L,re,Lt),Z=new qf(At),K=new Mp(P,T,se,re,rt,Z),st=new Vp(P,At),ct=new Ep,Y=new Ip(se),R=new Vf(P,T,ut,tt,_,c),at=new Up(P,tt,re),bt=new Hp(L,fe,re,ut),W=new Wf(L,se,fe),ot=new s1(L,se,fe),fe.programs=K.programs,P.capabilities=re,P.extensions=se,P.properties=At,P.renderLists=ct,P.shadowMap=at,P.state=ut,P.info=fe}M!==We&&(N=new c1(M,e.width,e.height,o,s,r));let nt=new Po(P,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=se.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=se.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(v){v!==void 0&&(mt=v,this.setSize(xt,Tt,!1))},this.getSize=function(v){return v.set(xt,Tt)},this.setSize=function(v,I,k=!0){if(nt.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=v,Tt=I,e.width=Math.floor(v*mt),e.height=Math.floor(I*mt),k===!0&&(e.style.width=v+"px",e.style.height=I+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(xt*mt,Tt*mt).floor()},this.setDrawingBufferSize=function(v,I,k){xt=v,Tt=I,mt=k,e.width=Math.floor(v*k),e.height=Math.floor(I*k),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(M===We){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,I,k,F){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,I,k,F),ut.viewport(j.copy(Rt).multiplyScalar(Qe()).round())},this.getScissor=function(v){return v.copy(Kt)},this.setScissor=function(v,I,k,F){v.isVector4?Kt.set(v.x,v.y,v.z,v.w):Kt.set(v,I,k,F),ut.scissor(Mt.copy(Kt).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(v){ut.setScissorTest(jt=v)},this.setOpaqueSort=function(v){Ut=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,k=!0){let F=0;if(v){let z=!1;if(et!==null){let ht=et.texture.format;z=d.has(ht)}if(z){let ht=et.texture.type,_t=h.has(ht),lt=R.getClearColor(),gt=R.getClearAlpha(),St=lt.r,Nt=lt.g,Vt=lt.b;_t?(y[0]=St,y[1]=Nt,y[2]=Vt,y[3]=gt,L.clearBufferuiv(L.COLOR,0,y)):(A[0]=St,A[1]=Nt,A[2]=Vt,A[3]=gt,L.clearBufferiv(L.COLOR,0,A))}else F|=L.COLOR_BUFFER_BIT}I&&(F|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),R.dispose(),ct.dispose(),Y.dispose(),Lt.dispose(),At.dispose(),T.dispose(),tt.dispose(),B.dispose(),rt.dispose(),bt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Zo),nt.removeEventListener("sessionend",Jo),nn.stop()};function Et(v){v.preventDefault(),go("WebGLRenderer: Context Lost."),D=!0}function Ft(){go("WebGLRenderer: Context Restored."),D=!1;let v=fe.autoReset,I=at.enabled,k=at.autoUpdate,F=at.needsUpdate,z=at.type;Bt(),fe.autoReset=v,at.enabled=I,at.autoUpdate=k,at.needsUpdate=F,at.type=z}function dt(v){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Qt(v){let I=v.target;I.removeEventListener("dispose",Qt),ve(I)}function ve(v){G0(v),At.remove(v)}function G0(v){let I=At.get(v).programs;I!==void 0&&(I.forEach(function(k){K.releaseProgram(k)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,k,F,z,ht){I===null&&(I=$e);let _t=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=xh(v,I,k,F,z);ut.setMaterial(F,_t);let gt=k.index,St=1;if(F.wireframe===!0){if(gt=B.getWireframeAttribute(k),gt===void 0)return;St=2}let Nt=k.drawRange,Vt=k.attributes.position,vt=Nt.start*St,Ht=(Nt.start+Nt.count)*St;ht!==null&&(vt=Math.max(vt,ht.start*St),Ht=Math.min(Ht,(ht.start+ht.count)*St)),gt!==null?(vt=Math.max(vt,0),Ht=Math.min(Ht,gt.count)):Vt!=null&&(vt=Math.max(vt,0),Ht=Math.min(Ht,Vt.count));let he=Ht-vt;if(he<0||he===1/0)return;rt.setup(z,F,lt,k,gt);let ee,te=W;if(gt!==null&&(ee=x.get(gt),te=ot,te.setIndex(ee)),z.isMesh)F.wireframe===!0?(ut.setLineWidth(F.wireframeLinewidth*Qe()),te.setMode(L.LINES)):te.setMode(L.TRIANGLES);else if(z.isLine){let Re=F.linewidth;Re===void 0&&(Re=1),ut.setLineWidth(Re*Qe()),z.isLineSegments?te.setMode(L.LINES):z.isLineLoop?te.setMode(L.LINE_LOOP):te.setMode(L.LINE_STRIP)}else z.isPoints?te.setMode(L.POINTS):z.isSprite&&te.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(se.get("WEBGL_multi_draw"))te.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Re=z._multiDrawStarts,yt=z._multiDrawCounts,Ne=z._multiDrawCount,Zt=gt?x.get(gt).bytesPerElement:1,sn=At.get(F).currentProgram.getUniforms();for(let Ce=0;Ce<Ne;Ce++)sn.setValue(L,"_gl_DrawID",Ce),te.render(Re[Ce]/Zt,yt[Ce])}else if(z.isInstancedMesh)te.renderInstances(vt,he,z.count);else if(k.isInstancedBufferGeometry){let Re=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,yt=Math.min(k.instanceCount,Re);te.renderInstances(vt,he,yt)}else te.render(vt,he)};function Yo(v,I,k,F){O!==null&&v.isNodeMaterial&&O.setObject(F,v),de===!0&&Z.setState(v,k,!1),v.transparent===!0&&v.side===M0&&v.forceSinglePass===!1?(v.side=ze,v.needsUpdate=!0,ri(v,I,F),v.side=j0,v.needsUpdate=!0,ri(v,I,F),v.side=M0):ri(v,I,F)}this.compile=function(v,I,k=null){k===null&&(k=v),O!==null&&O.renderStart(v,I,k),E=Y.get(k),E.init(I),b.push(E),k.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),v!==k&&v.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Ge=this.localClippingEnabled,de=Z.init(this.clippingPlanes,Ge),de===!0&&Z.setGlobalState(this.clippingPlanes,I),O!==null&&at.render(E.state.shadowsArray,k,I);let F=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){let lt=ht[_t];Yo(lt,k,I,z),F.add(lt)}else Yo(ht,k,I,z),F.add(ht)}),E=b.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(v,I,k=null){let F=this.compile(v,I,k);return new Promise(z=>{function ht(){if(F.forEach(function(_t){let gt=At.get(_t).currentProgram;(gt===void 0||gt.isReady())&&F.delete(_t)}),F.size===0){z(v);return}setTimeout(ht,10)}se.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let da=null;function gh(v){da&&da(v)}function Zo(){nn.stop()}function Jo(){nn.start()}let nn=new Gc;nn.setAnimationLoop(gh),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(v){da=v,nt.setAnimationLoop(v),v===null?nn.stop():nn.start()},nt.addEventListener("sessionstart",Zo),nt.addEventListener("sessionend",Jo),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(v,I);let k=nt.enabled===!0&&nt.isPresenting===!0,F=N!==null&&(et===null||k)&&N.begin(P,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(I),I=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,I,et),E=Y.get(v,b.length),E.init(I),E.state.textureUnits=Lt.getTextureUnits(),b.push(E),oe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?be.setFromArrayCamera(I):Gt.setFromProjectionMatrix(oe,e0,I.reversedDepth),Ge=this.localClippingEnabled,de=Z.init(this.clippingPlanes,Ge),w=ct.get(v,g.length),w.init(),g.push(w),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let _t=P.xr.getDepthSensingMesh();_t!==null&&fa(_t,I,-1/0,P.sortObjects)}fa(v,I,0,P.sortObjects),w.finish(),O!==null&&O.updateLights(E.state.lightsArray),P.sortObjects===!0&&w.sort(Ut,ce),Ke=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ke&&R.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),de===!0&&Z.beginShadows();let z=E.state.shadowsArray;if(at.render(z,v,I),de===!0&&Z.endShadows(),(F&&N.hasRenderPass())===!1){let _t=w.opaque,lt=w.transmissive;if(E.setupLights(),I.isArrayCamera){let gt=I.cameras;if(lt.length>0)for(let St=0,Nt=gt.length;St<Nt;St++){let Vt=gt[St];Ko(_t,lt,v,Vt)}Ke&&R.render(v);for(let St=0,Nt=gt.length;St<Nt;St++){let Vt=gt[St];$o(w,v,Vt,Vt.viewport)}}else lt.length>0&&Ko(_t,lt,v,I),Ke&&R.render(v),$o(w,v,I)}et!==null&&H===0&&(Lt.updateMultisampleRenderTarget(et),Lt.updateRenderTargetMipmap(et)),F&&N.end(P),v.isScene===!0&&v.onAfterRender(P,v,I),rt.resetDefaultState(),X=-1,Q=null,b.pop(),b.length>0?(E=b[b.length-1],Lt.setTextureUnits(E.state.textureUnits),de===!0&&Z.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,O!==null&&O.renderEnd()};function fa(v,I,k,F){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let _t=I.isArrayCamera?be:Gt;if(!v.frustumCulled||v.intersectsFrustum(_t)){F&&xe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(oe);let lt=tt.update(v),gt=v.material;gt.visible&&w.push(v,lt,gt,k,xe.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let _t=I.isArrayCamera?be:Gt;if(!v.frustumCulled||v.intersectsFrustum(_t)){let lt=tt.update(v),gt=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),xe.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),xe.copy(lt.boundingSphere.center)),xe.applyMatrix4(v.matrixWorld).applyMatrix4(oe)),Array.isArray(gt)){let St=lt.groups;for(let Nt=0,Vt=St.length;Nt<Vt;Nt++){let vt=St[Nt],Ht=gt[vt.materialIndex];Ht&&Ht.visible&&w.push(v,lt,Ht,k,xe.z,vt,I)}}else gt.visible&&w.push(v,lt,gt,k,xe.z,null,I)}}}let ht=v.children;for(let _t=0,lt=ht.length;_t<lt;_t++)fa(ht[_t],I,k,F)}function $o(v,I,k,F){let{opaque:z,transmissive:ht,transparent:_t}=v;E.setupLightsView(k),de===!0&&Z.setGlobalState(P.clippingPlanes,k),F&&ut.viewport(j.copy(F)),z.length>0&&os(z,I,k),ht.length>0&&os(ht,I,k),_t.length>0&&os(_t,I,k),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ko(v,I,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){let vt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new Ye(1,1,{generateMipmaps:!0,type:vt?f0:We,minFilter:O0,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ht=E.state.transmissionRenderTarget[F.id],_t=F.viewport||j;ht.setSize(_t.z*P.transmissionResolutionScale,_t.w*P.transmissionResolutionScale);let lt=P.getRenderTarget(),gt=P.getActiveCubeFace(),St=P.getActiveMipmapLevel();P.setRenderTarget(ht),P.getClearColor(J),pt=P.getClearAlpha(),pt<1&&P.setClearColor(16777215,.5),P.clear(),Ke&&R.render(k);let Nt=P.toneMapping;P.toneMapping=i0;let Vt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),de===!0&&Z.setGlobalState(P.clippingPlanes,F),os(v,k,F),Lt.updateMultisampleRenderTarget(ht),Lt.updateRenderTargetMipmap(ht),se.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Ht=0,he=I.length;Ht<he;Ht++){let ee=I[Ht],{object:te,geometry:Re,material:yt,group:Ne}=ee;if(yt.side===M0&&te.layers.test(F.layers)){let Zt=yt.side;yt.side=ze,yt.needsUpdate=!0,Qo(te,k,F,Re,yt,Ne),yt.side=Zt,yt.needsUpdate=!0,vt=!0}}vt===!0&&(Lt.updateMultisampleRenderTarget(ht),Lt.updateRenderTargetMipmap(ht))}P.setRenderTarget(lt,gt,St),P.setClearColor(J,pt),Vt!==void 0&&(F.viewport=Vt),P.toneMapping=Nt}function os(v,I,k){let F=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ht=v.length;z<ht;z++){let _t=v[z],{object:lt,geometry:gt,group:St}=_t,Nt=_t.material;Nt.allowOverride===!0&&F!==null&&(Nt=F),lt.layers.test(k.layers)&&Qo(lt,I,k,gt,Nt,St)}}function Qo(v,I,k,F,z,ht){O!==null&&z.isNodeMaterial&&O.setObject(v,z),v.onBeforeRender(P,I,k,F,z,ht),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(P,I,k,F,v,ht),z.transparent===!0&&z.side===M0&&z.forceSinglePass===!1?(z.side=ze,z.needsUpdate=!0,P.renderBufferDirect(k,I,F,z,v,ht),z.side=j0,z.needsUpdate=!0,P.renderBufferDirect(k,I,F,z,v,ht),z.side=M0):P.renderBufferDirect(k,I,F,z,v,ht),v.onAfterRender(P,I,k,F,z,ht)}function jo(v){let I=0;for(let k of v)k.texture!==null&&I++;return I}function ri(v,I,k){I.isScene!==!0&&(I=$e);let F=At.get(v),z=E.state.lights,ht=E.state.shadowsArray,_t=z.state.version,lt=K.getParameters(v,z.state,ht,I,k,E.state.lightProbeGridArray),gt=K.getProgramCacheKey(lt),St=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let Nt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=T.get(v.envMap||F.environment,Nt),F.envMapRotation=F.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,St===void 0&&(v.addEventListener("dispose",Qt),St=new Map,F.programs=St,F.programVariants=new Map);let Vt=St.get(gt);if(Vt!==void 0){if(F.currentProgram===Vt&&F.lightsStateVersion===_t)return el(v,lt),Vt}else lt.uniforms=K.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,k,lt),v.onBeforeCompile(lt,P),Vt=K.acquireProgram(lt,gt),St.set(gt,Vt),F.uniforms=lt.uniforms;let vt=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(vt.clippingPlanes=Z.uniform),el(v,lt),F.needsLights=yh(v),F.lightsStateVersion=_t,F.needsLights&&(vt.ambientLightColor.value=z.state.ambient,vt.lightProbe.value=z.state.probe,vt.sunLights.value=z.state.sun,vt.sunLightShadows.value=z.state.sunShadow,vt.directionalLights.value=z.state.directional,vt.directionalLightShadows.value=z.state.directionalShadow,vt.spotLights.value=z.state.spot,vt.spotLightShadows.value=z.state.spotShadow,vt.rectAreaLights.value=z.state.rectArea,vt.ltc_1.value=z.state.rectAreaLTC1,vt.ltc_2.value=z.state.rectAreaLTC2,vt.pointLights.value=z.state.point,vt.pointLightShadows.value=z.state.pointShadow,vt.hemisphereLights.value=z.state.hemi,vt.sunShadowMatrix.value=z.state.sunShadowMatrix,vt.sunShadowCascade.value=z.state.sunShadowCascade,vt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,vt.spotLightMatrix.value=z.state.spotLightMatrix,vt.spotLightMap.value=z.state.spotLightMap,vt.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=jo(E.state.lightProbeGridArray),F.currentProgram=Vt,F.uniformsList=null,Vt}function _h(v,I,k,F,z){let ht=At.get(v),_t=ht.currentProgram.id+","+F+","+z,lt=ht.programVariants.get(_t);return lt===void 0?(lt=ri(v,I,k),ht.programVariants.set(_t,lt)):(ht.currentProgram=lt,ht.uniformsList=null,ht.outputColorSpace=F,ht.toneMapping=z),lt}function tl(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Qn.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function el(v,I){let k=At.get(v);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function xh(v,I,k,F,z){I.isScene!==!0&&(I=$e),Lt.resetTextureUnits();let ht=I.fog,_t=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,lt=et===null?P.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Wt.workingColorSpace,gt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,St=T.get(F.envMap||_t,gt),Nt=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Vt=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),vt=!!k.morphAttributes.position,Ht=!!k.morphAttributes.normal,he=!!k.morphAttributes.color,ee=i0;F.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ee=P.toneMapping);let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Re=te!==void 0?te.length:0,yt=At.get(F),Ne=E.state.lights;if(de===!0&&(Ge===!0||v!==Q)){let le=v===Q&&F.id===X;Z.setState(F,v,le)}let Zt=!1,sn=!1;F.version===yt.__version?yt.needsLights&&yt.lightsStateVersion!==Ne.state.version||z.isBatchedMesh&&yt.batching===!1||!z.isBatchedMesh&&yt.batching===!0||z.isBatchedMesh&&yt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&yt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&yt.instancing===!1||!z.isInstancedMesh&&yt.instancing===!0||z.isSkinnedMesh&&yt.skinning===!1||!z.isSkinnedMesh&&yt.skinning===!0||z.isInstancedMesh&&yt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&yt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&yt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&yt.instancingMorph===!1&&z.morphTexture!==null||yt.envMap!==St||F.fog===!0&&yt.fog!==ht||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Z.numPlanes||yt.numIntersection!==Z.numIntersection)||yt.vertexAlphas!==Nt||yt.vertexTangents!==Vt||yt.morphTargets!==vt||yt.morphNormals!==Ht||yt.morphColors!==he||yt.morphTargetsCount!==Re||yt.numLightProbeGrids!==jo(E.state.lightProbeGridArray)?Zt=!0:(yt.outputColorSpace!==lt||yt.toneMapping!==ee)&&(sn=!0):(Zt=!0,yt.__version=F.version);let Ce=yt.currentProgram;(Zt===!0||sn===!0)&&(Ce=sn===!0?_h(F,I,z,lt,ee):ri(F,I,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,Ce,yt));let ls=!1,V0=!1,rn=!1,qt=Ce.getUniforms(),Ee=yt.uniforms;if(ut.useProgram(Ce.program)&&(ls=!0,V0=!0,rn=!0),F.id!==X&&(X=F.id,V0=!0),ls||Q!==v){ut.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(L,"projectionMatrix",v.projectionMatrix),qt.setValue(L,"viewMatrix",v.matrixWorldInverse);let ye=qt.map.cameraPosition;ye!==void 0&&ye.setValue(L,m0.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&qt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&qt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,V0=!0,rn=!0)}if(yt.needsLights&&(Ne.state.sunShadowMap.length>0&&qt.setValue(L,"sunShadowMap",Ne.state.sunShadowMap,Lt),Ne.state.directionalShadowMap.length>0&&qt.setValue(L,"directionalShadowMap",Ne.state.directionalShadowMap,Lt),Ne.state.spotShadowMap.length>0&&qt.setValue(L,"spotShadowMap",Ne.state.spotShadowMap,Lt),Ne.state.pointShadowMap.length>0&&qt.setValue(L,"pointShadowMap",Ne.state.pointShadowMap,Lt)),z.isSkinnedMesh){qt.setOptional(L,z,"bindMatrix"),qt.setOptional(L,z,"bindMatrixInverse");let le=z.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),qt.setValue(L,"boneTexture",le.boneTexture,Lt))}z.isBatchedMesh&&(qt.setOptional(L,z,"batchingTexture"),qt.setValue(L,"batchingTexture",z._matricesTexture,Lt),qt.setOptional(L,z,"batchingIdTexture"),qt.setValue(L,"batchingIdTexture",z._indirectTexture,Lt),qt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&qt.setValue(L,"batchingColorTexture",z._colorsTexture,Lt));let a0=k.morphAttributes;if((a0.position!==void 0||a0.normal!==void 0||a0.color!==void 0)&&$.update(z,k,Ce),(V0||yt.receiveShadow!==z.receiveShadow)&&(yt.receiveShadow=z.receiveShadow,qt.setValue(L,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(Ee.envMapIntensity.value=I.environmentIntensity),Ee.dfgLUT!==void 0&&(Ee.dfgLUT.value=Xp()),V0){if(qt.setValue(L,"toneMappingExposure",P.toneMappingExposure),yt.needsLights&&vh(Ee,rn),ht&&F.fog===!0&&st.refreshFogUniforms(Ee,ht),st.refreshMaterialUniforms(Ee,F,mt,Tt,E.state.transmissionRenderTarget[v.id]),yt.needsLights&&yt.numLightProbeGrids>0){let le=S,ye=0;for(let A0 of E.state.lightProbeGridArray)A0.texture!==null&&(le.textures[ye]=A0.texture,le.min[ye]=A0.boundingBox.min,le.max[ye]=A0.boundingBox.max,le.resolution[ye]=A0.resolution,ye++);for(let A0 in le)le[A0].length=ye;Ee.probesSH.value=le.textures,Ee.probesMin.value=le.min,Ee.probesMax.value=le.max,Ee.probesResolution.value=le.resolution}Qn.upload(L,tl(yt),Ee,Lt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Qn.upload(L,tl(yt),Ee,Lt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&qt.setValue(L,"center",z.center),qt.setValue(L,"modelViewMatrix",z.modelViewMatrix),qt.setValue(L,"normalMatrix",z.normalMatrix),qt.setValue(L,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let le=F.uniformsGroups;for(let ye=0,A0=le.length;ye<A0;ye++){let il=le[ye];bt.update(il,Ce),bt.bind(il,Ce)}}return Ce}function vh(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function yh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,I,k){let F=At.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),At.get(v.texture).__webglTexture=I,At.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:k,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let k=At.get(v);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,k=0){et=v,q=I,H=k;let F=null,z=!1,ht=!1;if(v){let lt=At.get(v);if(lt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(L.FRAMEBUFFER,lt.__webglFramebuffer),j.copy(v.viewport),Mt.copy(v.scissor),Dt=v.scissorTest,ut.viewport(j),ut.scissor(Mt),ut.setScissorTest(Dt),X=-1;return}else if(lt.__webglFramebuffer===void 0)Lt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Lt.rebindTextures(v,At.get(v.texture).__webglTexture,At.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Nt=v.depthTexture;if(lt.__boundDepthTexture!==Nt){if(Nt!==null&&At.has(Nt)&&(v.width!==Nt.image.width||v.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(v)}}let gt=v.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ht=!0);let St=At.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(St[I])?F=St[I][k]:F=St[I],z=!0):v.samples>0&&Lt.useMultisampledRTT(v)===!1?F=At.get(v).__webglMultisampledFramebuffer:Array.isArray(St)?F=St[k]:F=St,j.copy(v.viewport),Mt.copy(v.scissor),Dt=v.scissorTest}else j.copy(Rt).multiplyScalar(mt).floor(),Mt.copy(Kt).multiplyScalar(mt).floor(),Dt=jt;if(k!==0&&(F=V),ut.bindFramebuffer(L.FRAMEBUFFER,F)&&ut.drawBuffers(v,F),ut.viewport(j),ut.scissor(Mt),ut.setScissorTest(Dt),z){let lt=At.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,k)}else if(ht){let lt=I;for(let gt=0;gt<v.textures.length;gt++){let St=At.get(v.textures[gt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+gt,St.__webglTexture,k,lt)}}else if(v!==null&&k!==0){let lt=At.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,lt.__webglTexture,k)}X=-1};function nl(v){let I=At.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=re.textureFormatReadable(v.format),I.__typeReadable=re.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,k,F,z,ht,_t,lt=0){if(!(v&&v.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=At.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt){ut.bindFramebuffer(L.FRAMEBUFFER,gt);try{let St=v.textures[lt],Nt=St.format,Vt=St.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let vt=nl(St);if(vt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-F&&k>=0&&k<=v.height-z&&L.readPixels(I,k,F,z,it.convert(Nt),it.convert(Vt),ht)}finally{let St=et!==null?At.get(et).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(v,I,k,F,z,ht,_t,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=At.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt)if(I>=0&&I<=v.width-F&&k>=0&&k<=v.height-z){ut.bindFramebuffer(L.FRAMEBUFFER,gt);let St=v.textures[lt],Nt=St.format,Vt=St.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let vt=nl(St);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.bufferData(L.PIXEL_PACK_BUFFER,ht.byteLength,L.STREAM_READ),L.readPixels(I,k,F,z,it.convert(Nt),it.convert(Vt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let he=et!==null?At.get(et).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,he);let ee=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await fc(L,ee,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ht),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ht),L.deleteSync(ee),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,k=0){let F=Math.pow(2,-k),z=Math.floor(v.image.width*F),ht=Math.floor(v.image.height*F),_t=I!==null?I.x:0,lt=I!==null?I.y:0;Lt.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,_t,lt,z,ht),ut.unbindTexture()},this.copyTextureToTexture=function(v,I,k=null,F=null,z=0,ht=0){let _t,lt,gt,St,Nt,Vt,vt,Ht,he,ee=v.isCompressedTexture?v.mipmaps[ht]:v.image;if(k!==null)_t=k.max.x-k.min.x,lt=k.max.y-k.min.y,gt=k.isBox3?k.max.z-k.min.z:1,St=k.min.x,Nt=k.min.y,Vt=k.isBox3?k.min.z:0;else{let qt=Math.pow(2,-z);_t=Math.floor(ee.width*qt),lt=Math.floor(ee.height*qt),v.isDataArrayTexture?gt=ee.depth:v.isData3DTexture?gt=Math.floor(ee.depth*qt):gt=1,St=0,Nt=0,Vt=0}F!==null?(vt=F.x,Ht=F.y,he=F.z):(vt=0,Ht=0,he=0);let te=it.convert(I.format),Re=it.convert(I.type),yt;I.isData3DTexture?(Lt.setTexture3D(I,0),yt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Lt.setTexture2DArray(I,0),yt=L.TEXTURE_2D_ARRAY):(Lt.setTexture2D(I,0),yt=L.TEXTURE_2D),ut.activeTexture(L.TEXTURE0),ut.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),ut.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ut.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Ne=ut.getParameter(L.UNPACK_ROW_LENGTH),Zt=ut.getParameter(L.UNPACK_IMAGE_HEIGHT),sn=ut.getParameter(L.UNPACK_SKIP_PIXELS),Ce=ut.getParameter(L.UNPACK_SKIP_ROWS),ls=ut.getParameter(L.UNPACK_SKIP_IMAGES);ut.pixelStorei(L.UNPACK_ROW_LENGTH,ee.width),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ee.height),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,St),ut.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,Vt);let V0=v.isDataArrayTexture||v.isData3DTexture,rn=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let qt=At.get(v),Ee=At.get(I),a0=At.get(qt.__renderTarget),le=At.get(Ee.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,a0.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ye=0;ye<gt;ye++)V0&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.get(v).__webglTexture,z,Vt+ye),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.get(I).__webglTexture,ht,he+ye)),L.blitFramebuffer(St,Nt,St+_t,Nt+lt,vt,Ht,vt+_t,Ht+lt,L.DEPTH_BUFFER_BIT,L.NEAREST);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||At.has(v)){let qt=At.get(v),Ee=At.get(I);ut.bindFramebuffer(L.READ_FRAMEBUFFER,C),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let a0=0;a0<gt;a0++)V0?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,z,Vt+a0):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,z),rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,ht,he+a0):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,ht),z!==0?L.blitFramebuffer(St,Nt,St+_t,Nt+lt,vt,Ht,vt+_t,Ht+lt,L.COLOR_BUFFER_BIT,L.NEAREST):rn?L.copyTexSubImage3D(yt,ht,vt,Ht,he+a0,St,Nt,_t,lt):L.copyTexSubImage2D(yt,ht,vt,Ht,St,Nt,_t,lt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else rn?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(yt,ht,vt,Ht,he,_t,lt,gt,te,Re,ee.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(yt,ht,vt,Ht,he,_t,lt,gt,te,ee.data):L.texSubImage3D(yt,ht,vt,Ht,he,_t,lt,gt,te,Re,ee):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ht,vt,Ht,_t,lt,te,Re,ee.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ht,vt,Ht,ee.width,ee.height,te,ee.data):L.texSubImage2D(L.TEXTURE_2D,ht,vt,Ht,_t,lt,te,Re,ee);ut.pixelStorei(L.UNPACK_ROW_LENGTH,Ne),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Zt),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,sn),ut.pixelStorei(L.UNPACK_SKIP_ROWS,Ce),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,ls),ht===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(yt),ut.unbindTexture()},this.initRenderTarget=function(v){At.get(v).__webglFramebuffer===void 0&&Lt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Lt.setTextureCube(v,0):v.isData3DTexture?Lt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Lt.setTexture2DArray(v,0):Lt.setTexture2D(v,0),ut.unbindTexture()},this.resetState=function(){q=0,H=0,et=null,ut.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return e0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var Qi=new U;function r0(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Qi.copy(t),Qi[n]=0,Qi.normalize();let l=.5*a/(a+o),u=1-Qi.angleTo(i)/c;return Math.sign(Qi[e])===1?u*l:o/(a+o)+l+l*(1-u)}var ji=class i extends He{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new U,l=new U,u=new U(t,e,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,_=m.length/6,M=new U,d=.5/a;for(let h=0,y=0;h<m.length;h+=3,y+=2)switch(c.fromArray(m,h),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),m[h+0]=u.x*Math.sign(c.x)+l.x*r,m[h+1]=u.y*Math.sign(c.y)+l.y*r,m[h+2]=u.z*Math.sign(c.z)+l.z*r,f[h+0]=l.x,f[h+1]=l.y,f[h+2]=l.z,Math.floor(h/_)){case 0:M.set(1,0,0),p[y+0]=r0(M,l,"z","y",r,n),p[y+1]=1-r0(M,l,"y","z",r,e);break;case 1:M.set(-1,0,0),p[y+0]=1-r0(M,l,"z","y",r,n),p[y+1]=1-r0(M,l,"y","z",r,e);break;case 2:M.set(0,1,0),p[y+0]=1-r0(M,l,"x","z",r,t),p[y+1]=r0(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),p[y+0]=1-r0(M,l,"x","z",r,t),p[y+1]=1-r0(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),p[y+0]=1-r0(M,l,"x","y",r,t),p[y+1]=1-r0(M,l,"y","x",r,e);break;case 5:M.set(0,0,-1),p[y+0]=r0(M,l,"x","y",r,t),p[y+1]=1-r0(M,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var oa=class extends me{constructor(t=new Te,e=new U,n=new Ze,s=new U(1,1,1)){super();let r=[],a=[],o=[],c=new U,l=new Ct().getNormalMatrix(t.matrixWorld),u=new Jt;u.makeRotationFromEuler(n),u.setPosition(e);let m=new Jt;m.copy(u).invert(),f(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2)),a.length>0&&this.setAttribute("normal",new Yt(a,3));function f(){let d=[],h=new U,y=new U,A=t.geometry,S=A.attributes.position,w=A.attributes.normal;if(A.index!==null){let E=A.index;for(let g=0;g<E.count;g++)h.fromBufferAttribute(S,E.getX(g)),w?(y.fromBufferAttribute(w,E.getX(g)),p(d,h,y)):p(d,h)}else{if(S===void 0)return;for(let E=0;E<S.count;E++)h.fromBufferAttribute(S,E),w?(y.fromBufferAttribute(w,E),p(d,h,y)):p(d,h)}d=_(d,c.set(1,0,0)),d=_(d,c.set(-1,0,0)),d=_(d,c.set(0,1,0)),d=_(d,c.set(0,-1,0)),d=_(d,c.set(0,0,1)),d=_(d,c.set(0,0,-1));for(let E=0;E<d.length;E++){let g=d[E];o.push(.5+g.position.x/s.x,.5+g.position.y/s.y),g.position.applyMatrix4(u),r.push(g.position.x,g.position.y,g.position.z),g.normal!==null&&a.push(g.normal.x,g.normal.y,g.normal.z)}}function p(d,h,y=null){h.applyMatrix4(t.matrixWorld),h.applyMatrix4(m),y?(y.applyNormalMatrix(l),d.push(new ts(h.clone(),y.clone()))):d.push(new ts(h.clone()))}function _(d,h){let y=[],A=.5*Math.abs(s.dot(h));for(let S=0;S<d.length;S+=3){let w=0,E,g,b,N,P=d[S+0].position.dot(h)-A,D=d[S+1].position.dot(h)-A,O=d[S+2].position.dot(h)-A,V=P>0,C=D>0,G=O>0;switch(w=(V?1:0)+(C?1:0)+(G?1:0),w){case 0:{y.push(d[S]),y.push(d[S+1]),y.push(d[S+2]);break}case 1:{if(V&&(E=d[S+1],g=d[S+2],b=M(d[S],E,h,A),N=M(d[S],g,h,A)),C){E=d[S],g=d[S+2],b=M(d[S+1],E,h,A),N=M(d[S+1],g,h,A),y.push(b),y.push(g.clone()),y.push(E.clone()),y.push(g.clone()),y.push(b.clone()),y.push(N);break}G&&(E=d[S],g=d[S+1],b=M(d[S+2],E,h,A),N=M(d[S+2],g,h,A)),y.push(E.clone()),y.push(g.clone()),y.push(b),y.push(N),y.push(b.clone()),y.push(g.clone());break}case 2:{V||(E=d[S].clone(),g=M(E,d[S+1],h,A),b=M(E,d[S+2],h,A),y.push(E),y.push(g),y.push(b)),C||(E=d[S+1].clone(),g=M(E,d[S+2],h,A),b=M(E,d[S],h,A),y.push(E),y.push(g),y.push(b)),G||(E=d[S+2].clone(),g=M(E,d[S],h,A),b=M(E,d[S+1],h,A),y.push(E),y.push(g),y.push(b));break}case 3:break}}return y}function M(d,h,y,A){let S=d.position.dot(y)-A,w=h.position.dot(y)-A,E=S/(S-w),g=new U(d.position.x+E*(h.position.x-d.position.x),d.position.y+E*(h.position.y-d.position.y),d.position.z+E*(h.position.z-d.position.z)),b=null;return d.normal!==null&&h.normal!==null&&(b=new U(d.normal.x+E*(h.normal.x-d.normal.x),d.normal.y+E*(h.normal.y-d.normal.y),d.normal.z+E*(h.normal.z-d.normal.z))),new ts(g,b)}}},ts=class{constructor(t,e=null){this.position=t,this.normal=e}clone(){let t=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(t,e)}};var ie={box:{x:.43000001410225647,y:.3940000425127952,half:[.08,.08,.15]},near:{frame:191,part:"link_6",clear:.02030393744918146,p:[.43499999995710925,.29369610506361365,.29075206514916707],q:[.43499999995710925,.3140000425127951,.29075206514916707]},hit:190,say:1.5,gap:.02030393744918146,runs:300,crashes:87,tries:[[-.04326,-.03356,.05208,-.01135],[-.04317,.0295,.1036,.05135],[-.02451,-.03264,-.13519,-.01693],[-.00593,-.00393,-.05742,.01559],[.0027,-.03707,-.1639,-.01798],[-.01959,.0276,.14399,.04683],[-.04712,.01713,.07449,.04024],[.03855,-.0451,-.04754,-.02326],[-.02149,-.03204,.00165,-.0117],[6e-5,.01247,-.16669,.0304],[-.04034,-.00775,.09639,.01553],[-.03572,-.01979,.14216,.00406],[.01741,.01297,-.08255,.03391],[-.02616,.03843,.06858,.0578],[.01116,-.00304,.00423,.01719],[.00251,-.02768,.0567,-.00791],[.00317,.00339,.02465,.02346],[.03999,.00962,.00858,.02953],[-.00271,-.02904,.03088,-.00884],[.04138,.02321,-.13363,.04726],[.01013,.00423,-.13995,.02423],[.02423,.01567,-.06349,.03696],[-.0029,-.00469,-.13978,.01358],[.01343,-.00613,-.04134,.01444],[.03991,-.02899,-.14226,-.00445],[.009,.03916,-.11351,.05902],[.01977,-.03026,.06987,-.01186],[-.0306,-.02506,-.16179,-.01148],[-.04214,-.01365,.03022,.00774],[.04529,.04731,-.05126,.06776],[-.03168,.00519,.0856,.02739],[-.01866,-.03538,.1024,-.01402],[-.00924,.03395,-.13063,.05126],[.0317,-.02097,-.03409,2e-4],[-.02033,-.04791,-.04948,-.02892],[-.03428,.02323,.04678,.04477],[-.00725,.04617,-.05983,.06441],[.03252,.03948,.04988,.05618],[-.0456,-.04623,.11306,-.02169],[.00336,-.00381,-.05577,.01625],[.0204,-.03091,.03016,-.01141],[-.00335,-.01967,.10766,-1e-5],[.03725,-.03127,.16434,-.01881],[-.01188,.0284,.12525,.04708],[.0207,-.02198,.16132,-.00682],[-.03312,.04659,.16598,.06459],[-.03637,.00249,-.1481,.01557],[.0134,.00721,.03305,.02684],[-.00699,.02878,-.16606,.04533],[.00399,.01807,-.13813,.0371],[.01166,.03623,-.11918,.05636],[-.02187,-.03727,.16393,-.01505],[-.00113,-44e-5,.05692,.01948],[.0341,.00475,.04763,.02307],[-.04095,-.03909,-.15304,-.0265],[.00712,.02326,-.02209,.04358],[.03282,-.0046,.10087,.01141],[-.04793,.01202,-.01682,.03141],[.02155,.03634,-.15887,.05754],[-.02982,.02084,-.04602,.03942],[-.01677,.02711,-.15986,.04233],[-.04962,-.02072,-.07942,-.005],[-.01589,-.00527,.12332,.01565],[.03352,.04232,.07009,.05754],[-.04198,-.0111,-.07946,.0052],[.04169,-.00288,.01703,.01661],[-.00699,-.03699,-.0335,-.01713],[-55e-5,.01691,.06878,.03663],[-.02149,-.02738,-.01907,-.00759],[.04354,-.03355,.12673,-.01991],[-.0302,.03695,.14526,.05618],[.02791,-.03231,.12124,-.01648],[.00264,.00892,-.12634,.02806],[-.01848,-.02338,-.07408,-.00503],[.01784,-.00161,.13757,.01463],[.02929,.04174,.14907,.05256],[.03786,.02741,.15344,.03928],[-.0438,.02678,-.16598,.03727],[-.04815,-.04074,-.0529,-.02333],[-.02285,-.0393,-.02093,-.01959],[-.0171,.02709,-.03351,.04658],[-.02318,-.00214,-.16027,.0124],[-.03111,.03467,-.08671,.05134],[-.02189,-.01245,.1513,.0094],[.0231,.01292,.13907,.02823],[-.01409,-.02324,-.1258,-.00594],[.00869,-.0099,-.15309,.00991],[.00513,-17e-5,.07197,.01914],[.0316,-.03252,-.11009,-.00971],[.01664,-.01133,-.06879,.00956],[.03218,-.01442,.16965,-.00162],[.00528,-.02593,.13025,-.00759],[-.04504,.02592,-.11724,.03951],[-.01371,.01065,-.04363,.03003],[-.02243,-.00667,-.03154,.01272],[-.02919,.00742,-.14988,.02141],[.01499,-.00526,-.00365,.01508],[.03284,-.01679,-.10494,.00597],[.02744,-.02787,.10781,-.01147],[-.01938,.01994,.13167,.04067],[-.00461,-.04867,.04098,-.02842],[-.02055,-.03984,-.09433,-.02222],[-.01333,.00673,.00717,.02709],[-.00506,-.02108,-.02662,-.00107],[.04892,-.02128,.1443,-.00955],[-.04193,.02687,.14742,.04898],[-.00913,.04915,.01392,.06685],[.04158,.0032,-.08161,.02614],[.00784,-.04974,-.08543,-.02938],[-.01412,.01014,-.10365,.02787],[.0257,.02559,-.01847,.04625],[.04811,-.03186,.07578,-.01578],[.02501,-.02571,-.15843,-.00318],[.04113,-.02916,.07256,-.01238],[.00641,.02842,-.06246,.04856],[-.0199,.04311,-.04712,.06132],[-.0365,.03025,.16985,.05099],[.04426,-.01162,-.10687,.01237],[-.03057,.02811,.08578,.04912],[.02955,.00458,-.03702,.02572],[.00939,-.00903,.12517,.00876],[-.00932,-.00436,.1025,.01588],[-.01929,-.03662,-.10229,-.01913],[-.04837,.04718,-.16654,.05659],[.04058,.03235,.16611,.04251],[.0063,-.02915,.1669,-.01171],[.02684,.01449,-.08693,.03626],[.01594,-.03948,-.08517,-.01846],[.03921,-.04048,.09221,-.0245],[-.03966,-.03534,.10349,-.01181],[.01922,.00703,-.02081,.02761],[.02034,-.0181,.07927,-6e-5],[-.00291,.03364,.15472,.04954],[-.03071,.01078,.10351,.03314],[-.00599,.03561,-.01782,.05532],[-.04808,.04632,.12429,.0665],[.02191,-.03869,-.06021,-.01748],[.04874,-.01752,-.149,.00835],[.03496,-.00999,-.16767,.01405],[-49e-5,-.01341,.10033,.006],[.0214,-.02608,-.08433,-.00466],[-.01791,.02072,-.03191,.04023],[-.0155,-.03211,.0671,-.01125],[-.01174,.02044,-.16222,.03645],[.0279,-.01112,.00499,.00902],[-.01459,.00299,-.12879,.01992],[.01023,.01564,-.12747,.03567],[.0294,.01483,.02396,.03428],[.04302,-.02592,.07842,-.00961],[.01988,-.0034,-.04707,.0175],[.00381,-.01632,-.09713,.00347],[.03156,.04791,-.01076,.06627],[-.01101,.01291,-.03071,.03267],[-.00333,-.01688,-.002,.00341],[.03551,-.02502,.14749,-.01149],[-.04421,-.04868,.04669,-.02661],[.03377,-.04203,-.13749,-.01834],[.02813,.03121,-.12818,.05339],[.0471,-.02602,-.15934,2e-5],[-.02108,.01422,.03591,.03503],[.00919,.04511,.09263,.06061],[.03935,-.03792,-.00346,-.01749],[-.04769,.04342,-.03075,.06101],[.03232,-.03104,.13268,-.01628],[.03157,.03852,-.15999,.06129],[.01506,.02286,.15897,.03808],[.00782,.03211,.04818,.05098],[.04569,-.01441,.11075,-23e-5],[-.01047,-.02103,.09165,-56e-5],[-.01089,.00917,.13089,.02931],[-.01364,.01182,-.1346,.02861],[37e-5,.03598,-.06119,.05575],[.02048,-.03782,.03329,-.0184],[-.00606,-.00951,-.07037,.00979],[-.00669,-.02749,.03141,-.00717],[-.03118,-.0143,.13636,.00877],[.00495,-.02364,.05889,-.00406],[-.02867,-.03801,-.14903,-.0234],[.01222,-.01946,-.12814,.0011],[.04798,.04949,.16099,.05694],[-.00545,.01922,-.14605,.03673],[-.03478,.00901,.11644,.03204],[.04926,.03002,.16546,.0396],[-.01099,.01439,-.11486,.03211],[-2e-5,-.00359,.06938,.01613],[.03735,.00163,.10473,.01695],[.02084,-.04516,.15349,-.02945],[-.00347,.02436,.11665,.04305],[.03629,-.01428,.08458,.00223],[-.02516,.03332,.09192,.05314],[-.03183,-.00873,.09456,.0137],[.01519,.01817,-.13902,.03874],[-.01179,-.00639,-.05515,.01285],[.00348,-.03446,.12075,-.01565],[.02513,.00192,.08089,.01946],[-.00279,.04648,.15354,.06062],[.04398,-.0254,.11603,-.01127],[-.03529,-.03088,.05169,-.0091],[.0339,.03432,.01134,.05357],[.0289,-.01198,-.13333,.01072],[-.0382,.00108,-.0225,.02038],[.00512,.00619,.15706,.0236],[.02839,.00815,-.15422,.03077],[-.00852,.0307,.15786,.04766],[-.00148,-.00921,-.13811,.00933],[.02455,63e-5,.09029,.01786],[.03616,-.04172,-.12589,-.01796],[-.01064,.03766,-.06246,.05672],[.03371,.0173,-.06587,.03924],[.03123,-.01663,-.04927,.00487],[-.03814,-.03226,.12197,-.00843],[.01688,.00291,-.1085,.02389],[.03238,-.03252,.12626,-.01747],[.0337,-.01344,-.04249,.008],[-.00818,.00495,-.14568,.02222],[-.02845,-.00102,.12857,.02147],[-.03292,.00546,.09083,.02786],[.03526,.04985,-.01797,.06828],[-.01665,-.02846,.05233,-.00765],[.03058,-.00546,.06027,.01253],[.01082,-.04463,-.03404,-.02416],[-.02827,.03096,.01642,.0514],[-.00803,.00856,-.03272,.02838],[.03068,.0426,-.00714,.06149],[.03701,.01577,.06913,.03289],[-.01472,-.00239,-.02888,.0173],[.02805,.00298,-.03262,.02398],[-.04427,-.00486,.09242,.01866],[.00288,-.01662,-.07063,.00332],[-.03616,.01045,-.05241,.02845],[.04625,-.0083,-.02459,.01299],[.01984,.03205,-.09253,.05316],[-.01455,.03682,.12614,.0546],[.04614,-.01621,-.03394,.00544],[-.03998,.01917,-.05837,.03665],[-.00508,-.00692,-.14886,.01085],[-.01914,-.02566,-.09397,-.00795],[.04924,.04894,.03528,.06462],[-.04115,-.02619,-.15361,-.01382],[.00276,.01603,.16025,.0336],[-.02772,.02625,.16854,.04628],[.01955,.01949,-.12199,.04067],[-.00294,-.04116,-.15289,-.02276],[.03529,-.02139,-.02727,-29e-5],[.02161,.01834,-.07963,.03959],[.02613,-.02448,-.1138,-.00227],[-.01853,.04683,-.13502,.06263],[-.03437,-.00579,-.00414,.01435],[-.01137,.00522,.12812,.02547],[-.04626,38e-5,.16523,.0261],[-.02565,-.00685,-.05481,.01163],[.01143,-.00345,-.0351,.01702],[-.02982,.04172,.05208,.06082],[-.04613,-.04766,-.03941,-.02941],[.00634,.04698,.13785,.06055],[.02805,-.03854,.09967,-.02183],[-.03109,-.00695,.03089,.01412],[.04231,.01926,.05405,.03683],[-.01583,.03003,.07235,.04987],[.00304,.0158,.05469,.03549],[.0133,-98e-5,-.05068,.01962],[.00484,.03903,.01384,.05781],[.00826,-.00653,-.06952,.01378],[-.03965,-.02526,-.07353,-.00844],[3e-5,.02808,.05918,.04761],[.02498,.00645,-.0247,.02721],[-.03585,-.03657,.11586,-.01313],[.04287,-.01702,-.09518,.00651],[-.04366,-.04107,-.08132,-.02492],[.028,.00413,.12411,.01954],[-.0113,-.03501,-.04826,-.01556],[-.02064,.02159,.16058,.04158],[.03495,.00555,-.12502,.02876],[.03209,.04711,.12143,.05868],[.0107,-.04884,.01784,-.02882],[-.01188,.02161,.01247,.04199],[.02896,-.02963,.01136,-.00972],[-.03493,-.04655,-.10798,-.03086],[-.01,.01282,.09369,.03309],[-.00787,.00457,-.03278,.0244],[-.0341,-.01976,.04293,.00172],[-.00968,73e-5,.04818,.02114],[-.01324,-.04449,.12501,-.0236],[-.03566,-.00728,.1451,.01648],[-.03517,.00769,.01265,.02836],[.04655,.03747,-.09994,.06123],[-.04312,.03472,.00863,.05459],[-.03761,.02972,.1697,.05069],[.04668,.0422,-.07068,.06425],[.04503,-.00819,-.0896,.01533],[-.01646,-.0051,.0817,.01583],[-.03972,-.04908,.13277,-.02463],[.01087,-.00427,-.10359,.01613],[-.00619,91e-5,.07236,.02103],[.04521,.00552,.15419,.01686],[-.03717,.04537,.02159,.06398],[.02782,-.04177,.13084,-.02625],[-.04752,-.01894,.06261,.00386],[-.02923,-.0074,.05701,.01413],[-.01995,.0327,-.12402,.0489]],t:[0,.012,.048,.084,.108,.132,.144,.18,.216,.24,.276,.312,.348,.384,.42,.456,.48,.516,.528,.54,.552,.564,.576,.588,.6,.612,.624,.636,.648,.66,.672,.684,.696,.708,.72,.732,.744,.756,.768,.78,.804,.828,.864,.888,.9,.912,.924,.948,.96,.972,.996,1.008,1.044,1.068,1.08,1.092,1.104,1.14,1.152,1.176,1.188,1.2,1.212,1.248,1.26,1.272,1.296,1.32,1.344,1.356,1.38,1.392,1.404,1.416,1.44,1.452,1.476,1.488,1.512,1.548,1.572,1.584,1.608,1.62,1.644,1.656,1.668,1.704,1.716,1.728,1.752,1.764,1.776,1.788,1.8,1.812,1.824,1.836,1.848,1.86,1.872,1.896,1.908,1.92,1.932,1.944,1.956,1.968,1.992,2.004,2.016,2.028,2.04,2.064,2.076,2.088,2.1,2.112,2.136,2.16,2.172,2.184,2.196,2.208,2.22,2.244,2.256,2.268,2.28,2.292,2.304,2.316,2.328,2.352,2.364,2.376,2.412,2.424,2.448,2.46,2.472,2.496,2.508,2.52,2.544,2.556,2.568,2.58,2.604,2.616,2.628,2.652,2.664,2.676,2.688,2.7,2.712,2.724,2.736,2.76,2.784,2.796,2.808,2.82,2.832,2.856,2.868,2.88,2.892,2.916,2.928,2.952,2.976,2.988,3.012,3.024,3.048,3.06,3.072,3.084,3.108,3.12,3.132,3.156,3.18,3.192,3.216,3.24,3.252,3.264,3.288,3.3,3.324,3.348,3.36,3.384,3.396,3.408,3.42,3.444,3.456,3.48,3.504,3.516,3.54,3.564,3.588,3.6,3.624,3.636,3.648,3.672,3.684,3.696,3.708,3.72,3.732,3.744,3.768,3.78,3.792,3.816,3.828,3.84,3.852,3.864,3.876,3.888,3.9,3.924,3.936,3.948,3.972,3.984,3.996,4.008,4.02,4.032,4.044,4.068,4.08,4.092,4.116,4.14,4.164,4.176,4.188,4.2,4.224,4.236,4.248,4.26,4.272,4.284,4.296,4.308,4.32,4.332,4.344,4.356,4.38,4.392,4.404,4.416,4.428,4.44,4.452,4.476,4.488,4.5,4.512,4.524,4.536,4.548,4.56,4.584,4.596,4.608,4.62,4.632,4.644,4.656,4.68,4.692,4.704,4.716,4.728,4.74,4.752,4.764,4.788,4.8,4.812,4.824,4.848,4.86,4.884,4.896,4.908,4.92,4.932,4.956,4.968,4.98,5.004,5.016,5.028,5.052,5.064,5.076,5.1,5.112,5.124,5.136,5.16,5.172,5.184,5.208,5.232,5.244,5.256,5.28,5.292,5.316,5.328,5.34,5.352,5.364,5.376,5.388,5.412,5.424,5.436,5.46,5.472,5.484,5.496,5.52,5.532,5.556,5.58,5.592,5.616,5.64,5.652,5.664,5.676,5.688,5.7,5.712,5.724,5.748,5.772,5.796,5.82,5.832,5.844,5.856,5.892,5.916,5.94,5.964,5.988,6.012,6.036,6.06,6.084,6.096,6.12,6.144,6.156,6.18,6.192,6.204,6.216,6.228,6.24,6.252,6.264,6.276,6.288,6.3,6.312,6.324,6.336,6.348,6.36,6.372,6.384,6.396,6.408,6.42,6.432,6.444,6.456,6.468,6.48,6.504,6.516,6.528,6.54,6.552,6.576,6.6,6.612,6.624,6.648,6.66,6.672,6.684,6.696,6.708,6.72,6.744,6.756,6.768,6.78,6.804,6.816,6.828,6.84,6.852,6.864,6.876,6.888,6.9,6.912,6.924,6.936,6.96,6.972,6.984,7.008,7.02,7.032,7.056,7.068,7.08,7.092,7.104,7.116,7.128,7.14,7.152,7.164,7.176,7.188,7.224,7.236,7.26,7.272,7.284,7.296,7.308,7.332,7.368,7.38,7.392,7.404,7.428,7.44,7.452,7.464,7.476,7.488,7.512],frames:[[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,1,0,0],[0,-.1011,.3,-.5,.5,.5,.5],[0,-.0774,.89,-.70711,.70711,0,0],[.1139,0,.89,-.70711,0,.70711,0],[.532,.0507,.89,-.70711,.70711,0,0],[.6157,0,.89,-.70711,0,.70711,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01044,-0],[.00211,-.10108,.3,-.51,.49966,.50034,.4898],[.01313,-.07714,.88989,-.69849,.70064,-.09542,-.11003],[.12058,.00252,.85714,-.80229,-.00624,.59684,-.00836],[.51989,.06157,.73695,-.60618,.61362,-.35135,-.36409],[.56179,.01173,.6639,-.96768,-.00528,.25214,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01044,-0],[.00211,-.10108,.3,-.51,.49966,.50034,.4898],[.01313,-.07714,.88989,-.69849,.70064,-.09542,-.11003],[.12058,.00252,.85714,-.80229,-.00624,.59684,-.00836],[.51989,.06157,.73695,-.60618,.61362,-.35135,-.36409],[.56179,.01173,.6639,-.96768,-.00528,.25214,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01044,-0],[.00211,-.10108,.3,-.51,.49966,.50034,.4898],[.01313,-.07714,.88989,-.69849,.70064,-.09542,-.11003],[.12058,.00252,.85714,-.80229,-.00624,.59684,-.00836],[.51989,.06157,.73695,-.60618,.61362,-.35135,-.36409],[.56179,.01173,.6639,-.96768,-.00528,.25214,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01044,-0],[.00211,-.10108,.3,-.51,.49966,.50034,.4898],[.01313,-.07714,.88989,-.69849,.70064,-.09542,-.11003],[.12058,.00252,.85714,-.80229,-.00624,.59684,-.00836],[.51989,.06157,.73695,-.60618,.61362,-.35135,-.36409],[.56179,.01173,.6639,-.96768,-.00528,.25214,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01044,-0],[.00211,-.10108,.3,-.51,.49966,.50034,.4898],[.01313,-.07714,.88989,-.69849,.70064,-.09542,-.11003],[.12058,.00252,.85714,-.80229,-.00624,.59684,-.00836],[.51989,.06157,.73695,-.60618,.61362,-.35135,-.36409],[.56179,.01173,.6639,-.96768,-.00528,.25214,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01044,-0],[.00211,-.10108,.3,-.51,.49966,.50034,.4898],[.01313,-.07714,.88989,-.69849,.70064,-.09542,-.11003],[.12058,.00252,.85714,-.80229,-.00624,.59684,-.00836],[.51989,.06157,.73695,-.60618,.61362,-.35135,-.36409],[.56179,.01173,.6639,-.96768,-.00528,.25214,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01044,-0],[.00211,-.10108,.3,-.51,.49966,.50034,.4898],[.01313,-.07714,.88989,-.69849,.70064,-.09542,-.11003],[.12058,.00252,.85714,-.80229,-.00624,.59684,-.00836],[.51989,.06157,.73695,-.60618,.61362,-.35135,-.36409],[.56179,.01173,.6639,-.96768,-.00528,.25214,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01044,-0],[.00211,-.10108,.3,-.51,.49966,.50034,.4898],[.01313,-.07714,.88989,-.69849,.70064,-.09542,-.11003],[.12058,.00252,.85714,-.80229,-.00624,.59684,-.00836],[.51989,.06157,.73695,-.60618,.61362,-.35135,-.36409],[.56179,.01173,.6639,-.96768,-.00528,.25214,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01186,-0],[.0024,-.10107,.3,-.51135,.49961,.50039,.48839],[.01492,-.07707,.88985,-.69598,.69875,-.10838,-.12493],[.12076,.00287,.85279,-.81402,-.00691,.58072,-.00964],[.51478,.06293,.71672,-.57762,.5871,-.39407,-.4079],[.54584,.01296,.63853,-.98341,-.00432,.18133,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01186,-0],[.0024,-.10107,.3,-.51135,.49961,.50039,.48839],[.01492,-.07707,.88985,-.69598,.69875,-.10838,-.12493],[.12076,.00287,.85279,-.81402,-.00691,.58072,-.00964],[.51478,.06293,.71672,-.57762,.5871,-.39407,-.4079],[.54584,.01296,.63853,-.98341,-.00432,.18133,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01186,-0],[.0024,-.10107,.3,-.51135,.49961,.50039,.48839],[.01492,-.07707,.88985,-.69598,.69875,-.10838,-.12493],[.12076,.00287,.85279,-.81402,-.00691,.58072,-.00964],[.51478,.06293,.71672,-.57762,.5871,-.39407,-.4079],[.54584,.01296,.63853,-.98341,-.00432,.18133,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01186,-0],[.0024,-.10107,.3,-.51135,.49961,.50039,.48839],[.01492,-.07707,.88985,-.69598,.69875,-.10838,-.12493],[.12076,.00287,.85279,-.81402,-.00691,.58072,-.00964],[.51478,.06293,.71672,-.57762,.5871,-.39407,-.4079],[.54584,.01296,.63853,-.98341,-.00432,.18133,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51136,.49961,.50039,.48838],[.01494,-.07707,.88985,-.69596,.69874,-.10849,-.12505],[.12076,.00287,.85275,-.81412,-.00691,.58058,-.00965],[.51474,.06294,.71655,-.57736,.58686,-.39443,-.40827],[.54569,.01297,.63832,-.98353,-.00431,.18072,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51137,.49961,.50039,.48837],[.01495,-.07707,.88985,-.69595,.69873,-.10855,-.12513],[.12076,.00287,.85273,-.81417,-.00691,.5805,-.00966],[.51471,.06295,.71645,-.57721,.58672,-.39463,-.40848],[.54561,.01297,.6382,-.98359,-.0043,.18037,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01188,-0],[.0024,-.10107,.3,-.51137,.49961,.50039,.48837],[.01495,-.07707,.88985,-.69595,.69873,-.10855,-.12513],[.12076,.00287,.85273,-.81417,-.00691,.5805,-.00966],[.51471,.06295,.71645,-.57721,.58672,-.39463,-.40848],[.54561,.01297,.6382,-.98359,-.0043,.18037,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01221,-0],[.00247,-.10107,.3,-.51176,.49968,.50032,.48796],[.01555,-.07704,.88984,-.69488,.69787,-.1139,-.13091],[.1207,.00295,.851,-.81879,-.00703,.57397,-.00998],[.51239,.06323,.70842,-.56512,.57529,-.41111,-.42505],[.53879,.01317,.62859,-.98836,-.00373,.15209,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01221,-0],[.00247,-.10107,.3,-.51176,.49968,.50032,.48796],[.01555,-.07704,.88984,-.69488,.69787,-.1139,-.13091],[.1207,.00295,.851,-.81879,-.00703,.57397,-.00998],[.51239,.06323,.70842,-.56512,.57529,-.41111,-.42505],[.53879,.01317,.62859,-.98836,-.00373,.15209,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99993,.01221,-0],[.00247,-.10107,.3,-.51176,.49968,.50032,.48796],[.01555,-.07704,.88984,-.69488,.69787,-.1139,-.13091],[.1207,.00295,.851,-.81879,-.00703,.57397,-.00998],[.51239,.06323,.70842,-.56512,.57529,-.41111,-.42505],[.53879,.01317,.62859,-.98836,-.00373,.15209,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01043,-0],[.00211,-.10108,.3,-.51094,.50063,.49937,.48882],[.01541,-.0771,.88984,-.69348,.69621,-.12368,-.13817],[.11986,.0025,.84839,-.82577,-.0059,.56391,-.00859],[.50815,.06131,.69623,-.54839,.55754,-.43488,-.44643],[.52788,.01102,.61464,-.99367,-.00236,.11229,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01043,-0],[.00211,-.10108,.3,-.51094,.50063,.49937,.48882],[.01541,-.0771,.88984,-.69348,.69621,-.12368,-.13817],[.11986,.0025,.84839,-.82577,-.0059,.56391,-.00859],[.50815,.06131,.69623,-.54839,.55754,-.43488,-.44643],[.52788,.01102,.61464,-.99367,-.00236,.11229,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99995,.01043,-0],[.00211,-.10108,.3,-.51094,.50063,.49937,.48882],[.01541,-.0771,.88984,-.69348,.69621,-.12368,-.13817],[.11986,.0025,.84839,-.82577,-.0059,.56391,-.00859],[.50815,.06131,.69623,-.54839,.55754,-.43488,-.44643],[.52788,.01102,.61464,-.99367,-.00236,.11229,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99999,-.00345,0],[-7e-4,-.1011,.3,-.50285,.50626,.49366,.49714],[.01027,-.07747,.8899,-.69199,.69097,-.15022,-.14545],[.11475,-79e-5,.84333,-.83931,.00186,.54364,.00292],[.49664,.04728,.67237,-.52579,.52248,-.47644,-.47284],[.50456,-.00347,.58908,-.99877,32e-5,.0495,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99999,-.00345,0],[-7e-4,-.1011,.3,-.50285,.50626,.49366,.49714],[.01027,-.07747,.8899,-.69199,.69097,-.15022,-.14545],[.11475,-79e-5,.84333,-.83931,.00186,.54364,.00292],[.49664,.04728,.67237,-.52579,.52248,-.47644,-.47284],[.50456,-.00347,.58908,-.99877,32e-5,.0495,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99986,-.01703,0],[-.00344,-.10104,.3,-.49455,.51147,.48826,.50539],[.00466,-.0776,.88995,-.69199,.68663,-.16893,-.14545],[.10987,-.00374,.84058,-.8465,.00905,.53212,.01444],[.48815,.0341,.65932,-.52012,.50346,-.49649,-.47907],[.49044,-.01671,.57571,-.99971,79e-5,.02401,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99907,-.04316,0],[-.00872,-.10072,.3,-.47799,.52115,.47791,.52108],[-.00658,-.07712,.89,-.69313,.67848,-.19915,-.13989],[.1005,-.0087,.83693,-.85533,.02229,.51629,.03698],[.47344,.0099,.64214,-.52265,.47958,-.51959,-.4763],[.4696,-.04065,.55844,-.99999,25e-5,.00316,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99907,-.04316,0],[-.00872,-.10072,.3,-.47799,.52115,.47791,.52108],[-.00658,-.07712,.89,-.69313,.67848,-.19915,-.13989],[.1005,-.0087,.83693,-.85533,.02229,.51629,.03698],[.47344,.0099,.64214,-.52265,.47958,-.51959,-.4763],[.4696,-.04065,.55844,-.99999,25e-5,.00316,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99739,-.07224,0],[-.01457,-.10004,.3,-.45882,.53156,.4663,.53804],[-.01932,-.0754,.88994,-.6951,.66916,-.22854,-.12973],[.09,-.01311,.83398,-.86126,.03642,.503,.0624],[.45766,-.01541,.62855,-.53483,.46256,-.5348,-.46257],[.45035,-.06558,.54485,-1,-2e-5,1e-5,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99739,-.07224,0],[-.01457,-.10004,.3,-.45882,.53156,.4663,.53804],[-.01932,-.0754,.88994,-.6951,.66916,-.22854,-.12973],[.09,-.01311,.83398,-.86126,.03642,.503,.0624],[.45766,-.01541,.62855,-.53483,.46256,-.5348,-.46257],[.45035,-.06558,.54485,-1,-2e-5,1e-5,-2e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99474,-.10247,0],[-.02061,-.09898,.3,-.43818,.54211,.454,.55497],[-.03243,-.07231,.88975,-.69711,.65833,-.25808,-.11846],[.07888,-.01643,.83101,-.86599,.05041,.48945,.08922],[.43989,-.03981,.61535,-.54862,.44613,-.54859,-.44613],[.42955,-.08944,.53165,-1,-2e-5,1e-5,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99216,-.12497,0],[-.02507,-.09794,.3,-.42237,.5498,.44465,.5671],[-.04199,-.06915,.88953,-.69849,.64939,-.27981,-.11003],[.07051,-.01805,.82873,-.86886,.06033,.47902,.10945],[.42559,-.05661,.60555,-.55858,.43359,-.55856,-.43359],[.41302,-.10572,.52185,-1,-1e-5,1e-5,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99216,-.12497,0],[-.02507,-.09794,.3,-.42237,.5498,.44465,.5671],[-.04199,-.06915,.88953,-.69849,.64939,-.27981,-.11003],[.07051,-.01805,.82873,-.86886,.06033,.47902,.10945],[.42559,-.05661,.60555,-.55858,.43359,-.55856,-.43359],[.41302,-.10572,.52185,-1,-1e-5,1e-5,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98673,-.16234,0],[-.03239,-.09577,.3,-.39526,.56227,.42878,.58632],[-.0574,-.0623,.889,-.70057,.6329,-.31533,-.09594],[.05655,-.01913,.82484,-.87237,.07586,.4611,.14354],[.40006,-.08178,.58934,-.57455,.41219,-.57453,-.41219],[.38381,-.12981,.50564,-1,-1e-5,1e-5,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98673,-.16234,0],[-.03239,-.09577,.3,-.39526,.56227,.42878,.58632],[-.0574,-.0623,.889,-.70057,.6329,-.31533,-.09594],[.05655,-.01913,.82484,-.87237,.07586,.4611,.14354],[.40006,-.08178,.58934,-.57455,.41219,-.57453,-.41219],[.38381,-.12981,.50564,-1,-1e-5,1e-5,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98673,-.16234,0],[-.03239,-.09577,.3,-.39526,.56227,.42878,.58632],[-.0574,-.0623,.889,-.70057,.6329,-.31533,-.09594],[.05655,-.01913,.82484,-.87237,.07586,.4611,.14354],[.40006,-.08178,.58934,-.57455,.41219,-.57453,-.41219],[.38381,-.12981,.50564,-1,-1e-5,1e-5,-1e-5]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.97631,-.21639,0],[-.04272,-.09163,.3,-.35421,.57963,.40501,.61199],[-.07821,-.04894,.88786,-.70308,.60539,-.36539,-.07537],[.03669,-.0171,.81895,-.87461,.09616,.43385,.19386],[.35982,-.11181,.56598,-.59636,.37995,-.59635,-.37995],[.3384,-.15776,.48227,-1,-0,1e-5,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.97631,-.21639,0],[-.04272,-.09163,.3,-.35421,.57963,.40501,.61199],[-.07821,-.04894,.88786,-.70308,.60539,-.36539,-.07537],[.03669,-.0171,.81895,-.87461,.09616,.43385,.19386],[.35982,-.11181,.56598,-.59636,.37995,-.59635,-.37995],[.3384,-.15776,.48227,-1,-0,1e-5,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96671,-.25588,0],[-.05002,-.08786,.3,-.32708,.5944,.383,.62691],[-.08515,-.04059,.88753,-.70381,.57791,-.40746,-.06819],[.02816,-.01603,.81323,-.87868,.10668,.40303,.23259],[.32863,-.12874,.54047,-.6113,.35541,-.61129,-.35541],[.30355,-.1728,.45677,-1,-0,1e-5,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96671,-.25588,0],[-.05002,-.08786,.3,-.32708,.5944,.383,.62691],[-.08515,-.04059,.88753,-.70381,.57791,-.40746,-.06819],[.02816,-.01603,.81323,-.87868,.10668,.40303,.23259],[.32863,-.12874,.54047,-.6113,.35541,-.61129,-.35541],[.30355,-.1728,.45677,-1,-0,1e-5,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96042,-.27857,0],[-.0541,-.08541,.3,-.3267,.61155,.35497,.62711],[-.06415,-.05099,.88939,-.70123,.54373,-.45206,-.09096],[.04273,-.02706,.80591,-.89399,.1018,.35098,.25931],[.31016,-.13644,.49948,-.6195,.34092,-.61949,-.34092],[.28303,-.17927,.41578,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.35041,.62688,.32714,.61417],[-.02325,-.07707,.88959,-.69467,.51294,-.48672,-.13204],[.07457,-.04794,.79714,-.91318,.08647,.29442,.26821],[.30742,-.13735,.45777,-.62064,.33884,-.62064,-.33884],[.28,-.18,.37407,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.35041,.62688,.32714,.61417],[-.02325,-.07707,.88959,-.69467,.51294,-.48672,-.13204],[.07457,-.04794,.79714,-.91318,.08647,.29442,.26821],[.30742,-.13735,.45777,-.62064,.33884,-.62064,-.33884],[.28,-.18,.37407,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.3742,.63921,.30233,.59998],[.01552,-.10199,.88604,-.68694,.48718,-.5125,-.16766],[.10504,-.06753,.78724,-.92714,.07254,.24698,.2723],[.30742,-.13735,.42455,-.62064,.33884,-.62064,-.33884],[.28,-.18,.34085,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.3742,.63921,.30233,.59998],[.01552,-.10199,.88604,-.68694,.48718,-.5125,-.16766],[.10504,-.06753,.78724,-.92714,.07254,.24698,.2723],[.30742,-.13735,.42455,-.62064,.33884,-.62064,-.33884],[.28,-.18,.34085,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.3742,.63921,.30233,.59998],[.01552,-.10199,.88604,-.68694,.48718,-.5125,-.16766],[.10504,-.06753,.78724,-.92714,.07254,.24698,.2723],[.30742,-.13735,.42455,-.62064,.33884,-.62064,-.33884],[.28,-.18,.34085,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.3742,.63921,.30233,.59998],[.01552,-.10199,.88604,-.68694,.48718,-.5125,-.16766],[.10504,-.06753,.78724,-.92714,.07254,.24698,.2723],[.30742,-.13735,.42455,-.62064,.33884,-.62064,-.33884],[.28,-.18,.34085,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39926,.65144,.27501,.5836],[.057,-.12866,.87818,-.67731,.4599,-.53712,-.20312],[.13764,-.08848,.77403,-.93872,.0583,.19849,.2757],[.30742,-.13735,.39171,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30801,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39926,.65144,.27501,.5836],[.057,-.12866,.87818,-.67731,.4599,-.53712,-.20312],[.13764,-.08848,.77403,-.93872,.0583,.19849,.2757],[.30742,-.13735,.39171,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30801,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4035,.65342,.27026,.58068],[.06408,-.13321,.8764,-.67553,.45525,-.54106,-.20895],[.1432,-.09206,.77147,-.94039,.05592,.19039,.2762],[.30742,-.13735,.3863,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3026,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4035,.65342,.27026,.58068],[.06408,-.13321,.8764,-.67553,.45525,-.54106,-.20895],[.1432,-.09206,.77147,-.94039,.05592,.19039,.2762],[.30742,-.13735,.3863,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3026,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40599,.65458,.26744,.57894],[.06825,-.13589,.8753,-.67447,.45252,-.54335,-.21235],[.14648,-.09416,.76993,-.94134,.05452,.18564,.27647],[.30742,-.13735,.38313,-.62064,.33884,-.62064,-.33884],[.28,-.18,.29943,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40607,.65462,.26735,.57888],[.06838,-.13597,.87526,-.67443,.45243,-.54342,-.21246],[.14658,-.09423,.76988,-.94137,.05448,.18549,.27648],[.30742,-.13735,.38303,-.62064,.33884,-.62064,-.33884],[.28,-.18,.29933,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57887],[.06842,-.136,.87525,-.67442,.45241,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57887],[.06842,-.136,.87525,-.67442,.45241,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57887],[.06842,-.136,.87525,-.67442,.45241,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40498,.65411,.26859,.57965],[.06655,-.13479,.87575,-.6749,.45363,-.54242,-.21097],[.14514,-.0933,.77056,-.94096,.05509,.18758,.27636],[.30742,-.13735,.38442,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30072,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40498,.65411,.26859,.57965],[.06655,-.13479,.87575,-.6749,.45363,-.54242,-.21097],[.14514,-.0933,.77056,-.94096,.05509,.18758,.27636],[.30742,-.13735,.38442,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30072,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40052,.65203,.2736,.58274],[.0591,-.13001,.87766,-.67678,.45852,-.53829,-.20485],[.13929,-.08954,.77328,-.93922,.05759,.19608,.27585],[.30742,-.13735,.3901,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3064,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40052,.65203,.2736,.58274],[.0591,-.13001,.87766,-.67678,.45852,-.53829,-.20485],[.13929,-.08954,.77328,-.93922,.05759,.19608,.27585],[.30742,-.13735,.3901,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3064,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39429,.64908,.28053,.58697],[.04873,-.12334,.88009,-.67933,.46533,-.53242,-.19623],[.13114,-.0843,.7769,-.93666,.06109,.20801,.2751],[.30742,-.13735,.3981,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3144,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39429,.64908,.28053,.58697],[.04873,-.12334,.88009,-.67933,.46533,-.53242,-.19623],[.13114,-.0843,.7769,-.93666,.06109,.20801,.2751],[.30742,-.13735,.3981,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3144,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39429,.64908,.28053,.58697],[.04873,-.12334,.88009,-.67933,.46533,-.53242,-.19623],[.13114,-.0843,.7769,-.93666,.06109,.20801,.2751],[.30742,-.13735,.3981,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3144,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.37978,.64201,.29636,.59646],[.0247,-.10789,.88467,-.68493,.48112,-.51819,-.17572],[.11225,-.07216,.78456,-.92998,.06934,.23607,.27314],[.30742,-.13735,.41708,-.62064,.33884,-.62064,-.33884],[.28,-.18,.33338,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.37978,.64201,.29636,.59646],[.0247,-.10789,.88467,-.68493,.48112,-.51819,-.17572],[.11225,-.07216,.78456,-.92998,.06934,.23607,.27314],[.30742,-.13735,.41708,-.62064,.33884,-.62064,-.33884],[.28,-.18,.33338,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.37978,.64201,.29636,.59646],[.0247,-.10789,.88467,-.68493,.48112,-.51819,-.17572],[.11225,-.07216,.78456,-.92998,.06934,.23607,.27314],[.30742,-.13735,.41708,-.62064,.33884,-.62064,-.33884],[.28,-.18,.33338,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.36697,.63554,.30999,.60443],[.00366,-.09437,.88751,-.68945,.49502,-.50493,-.15705],[.09572,-.06154,.7905,-.92322,.07673,.26124,.27115],[.30742,-.13735,.43439,-.62064,.33884,-.62064,-.33884],[.28,-.18,.35069,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.36697,.63554,.30999,.60443],[.00366,-.09437,.88751,-.68945,.49502,-.50493,-.15705],[.09572,-.06154,.7905,-.92322,.07673,.26124,.27115],[.30742,-.13735,.43439,-.62064,.33884,-.62064,-.33884],[.28,-.18,.35069,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95949,-.28175,0],[-.05466,-.08505,.3,-.34398,.6234,.33373,.6178],[-.03365,-.07038,.88992,-.6965,.51995,-.47922,-.122],[.06639,-.04267,.79943,-.90884,.09033,.30762,.26688],[.30743,-.13732,.46729,-.62062,.33887,-.62062,-.33887],[.28001,-.17997,.38359,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95949,-.28175,0],[-.05466,-.08505,.3,-.34398,.6234,.33373,.6178],[-.03365,-.07038,.88992,-.6965,.51995,-.47922,-.122],[.06639,-.04267,.79943,-.90884,.09033,.30762,.26688],[.30743,-.13732,.46729,-.62062,.33887,-.62062,-.33887],[.28001,-.17997,.38359,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96241,-.27161,0],[-.05286,-.08618,.3,-.3269,.60647,.36358,.627],[-.07035,-.04765,.88896,-.70114,.54976,-.44471,-.09168],[.03705,-.02272,.80645,-.89364,.10083,.35725,.25221],[.30925,-.13019,.50357,-.61701,.3454,-.61701,-.3454],[.28275,-.17341,.41987,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96241,-.27161,0],[-.05286,-.08618,.3,-.3269,.60647,.36358,.627],[-.07035,-.04765,.88896,-.70114,.54976,-.44471,-.09168],[.03705,-.02272,.80645,-.89364,.10083,.35725,.25221],[.30925,-.13019,.50357,-.61701,.3454,-.61701,-.3454],[.28275,-.17341,.41987,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96241,-.27161,0],[-.05286,-.08618,.3,-.3269,.60647,.36358,.627],[-.07035,-.04765,.88896,-.70114,.54976,-.44471,-.09168],[.03705,-.02272,.80645,-.89364,.10083,.35725,.25221],[.30925,-.13019,.50357,-.61701,.3454,-.61701,-.3454],[.28275,-.17341,.41987,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96778,-.2518,0],[-.04927,-.08828,.3,-.32763,.59148,.38749,.62663],[-.08824,-.03939,.88716,-.70172,.57029,-.41806,-.08711],[.02184,-.01219,.80901,-.88859,.09976,.38342,.23119],[.31216,-.11617,.52217,-.60979,.35799,-.60979,-.35799],[.28745,-.16044,.43847,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96778,-.2518,0],[-.04927,-.08828,.3,-.32763,.59148,.38749,.62663],[-.08824,-.03939,.88716,-.70172,.57029,-.41806,-.08711],[.02184,-.01219,.80901,-.88859,.09976,.38342,.23119],[.31216,-.11617,.52217,-.60979,.35799,-.60979,-.35799],[.28745,-.16044,.43847,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9775,-.21093,0],[-.04169,-.0921,.3,-.34325,.56764,.42165,.6182],[-.10268,-.03848,.88487,-.6997,.59535,-.38153,-.10208],[.00761,-.00344,.81021,-.88933,.08755,.40572,.1919],[.31618,-.08747,.53616,-.59421,.38329,-.59421,-.38329],[.29528,-.13365,.45246,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9775,-.21093,0],[-.04169,-.0921,.3,-.34325,.56764,.42165,.6182],[-.10268,-.03848,.88487,-.6997,.59535,-.38153,-.10208],[.00761,-.00344,.81021,-.88933,.08755,.40572,.1919],[.31618,-.08747,.53616,-.59421,.38329,-.59421,-.38329],[.29528,-.13365,.45246,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98623,-.1654,0],[-.03298,-.09557,.3,-.36711,.54419,.45151,.60434],[-.10678,-.04503,.88366,-.6948,.61394,-.35083,-.13134],[41e-5,-14e-5,.80977,-.89545,.06931,.41329,.15017],[.3177,-.05601,.53851,-.57581,.41041,-.57581,-.41041],[.30116,-.10394,.45481,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98623,-.1654,0],[-.03298,-.09557,.3,-.36711,.54419,.45151,.60434],[-.10678,-.04503,.88366,-.6948,.61394,-.35083,-.13134],[41e-5,-14e-5,.80977,-.89545,.06931,.41329,.15017],[.3177,-.05601,.53851,-.57581,.41041,-.57581,-.41041],[.30116,-.10394,.45481,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98623,-.1654,0],[-.03298,-.09557,.3,-.36711,.54419,.45151,.60434],[-.10678,-.04503,.88366,-.6948,.61394,-.35083,-.13134],[41e-5,-14e-5,.80977,-.89545,.06931,.41329,.15017],[.3177,-.05601,.53851,-.57581,.41041,-.57581,-.41041],[.30116,-.10394,.45481,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99114,-.13283,0],[-.02662,-.09753,.3,-.3845,.52718,.47125,.59343],[-.10799,-.05076,.88297,-.69024,.62547,-.32983,-.15351],[-.00386,.00105,.80923,-.89953,.05578,.41619,.12055],[.31692,-.03394,.53857,-.56198,.42916,-.56198,-.42916],[.30357,-.08285,.45487,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99114,-.13283,0],[-.02662,-.09753,.3,-.3845,.52718,.47125,.59343],[-.10799,-.05076,.88297,-.69024,.62547,-.32983,-.15351],[-.00386,.00105,.80923,-.89953,.05578,.41619,.12055],[.31692,-.03394,.53857,-.56198,.42916,-.56198,-.42916],[.30357,-.08285,.45487,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.998,-.06318,0],[-.01275,-.10029,.3,-.42034,.48869,.51106,.56861],[-.10946,-.06411,.88138,-.67821,.64757,-.284,-.20006],[-.01329,.00169,.80799,-.90492,.02664,.42086,.05729],[.31029,.01166,.53859,-.53059,.46741,-.53059,-.46741],[.3039,-.03863,.45489,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.998,-.06318,0],[-.01275,-.10029,.3,-.42034,.48869,.51106,.56861],[-.10946,-.06411,.88138,-.67821,.64757,-.284,-.20006],[-.01329,.00169,.80799,-.90492,.02664,.42086,.05729],[.31029,.01166,.53859,-.53059,.46741,-.53059,-.46741],[.3039,-.03863,.45489,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.998,-.06318,0],[-.01275,-.10029,.3,-.42034,.48869,.51106,.56861],[-.10946,-.06411,.88138,-.67821,.64757,-.284,-.20006],[-.01329,.00169,.80799,-.90492,.02664,.42086,.05729],[.31029,.01166,.53859,-.53059,.46741,-.53059,-.46741],[.3039,-.03863,.45489,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99996,-.00935,0],[-.00189,-.10108,.3,-.44688,.45705,.53954,.548],[-.1093,-.07537,.88005,-.66679,.66227,-.24777,-.23534],[-.02056,38e-5,.80691,-.90609,.00396,.42298,.00848],[.30084,.04508,.53843,-.50465,.4953,-.50465,-.4953],[.29989,-.00561,.45473,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99996,-.00935,0],[-.00189,-.10108,.3,-.44688,.45705,.53954,.548],[-.1093,-.07537,.88005,-.66679,.66227,-.24777,-.23534],[-.02056,38e-5,.80691,-.90609,.00396,.42298,.00848],[.30084,.04508,.53843,-.50465,.4953,-.50465,-.4953],[.29989,-.00561,.45473,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.998,.06322,-0],[.01276,-.10029,.3,-.48661,.41798,.57035,.51305],[-.09468,-.09007,.88053,-.6433,.6752,-.21001,-.29353],[-.02022,-.00257,.80461,-.91102,-.02581,.40748,-.05771],[.28255,.08705,.5259,-.46739,.53061,-.46739,-.53061],[.28895,.03676,.4422,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.998,.06322,-0],[.01276,-.10029,.3,-.48661,.41798,.57035,.51305],[-.09468,-.09007,.88053,-.6433,.6752,-.21001,-.29353],[-.02022,-.00257,.80461,-.91102,-.02581,.40748,-.05771],[.28255,.08705,.5259,-.46739,.53061,-.46739,-.53061],[.28895,.03676,.4422,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.998,.06322,-0],[.01276,-.10029,.3,-.48661,.41798,.57035,.51305],[-.09468,-.09007,.88053,-.6433,.6752,-.21001,-.29353],[-.02022,-.00257,.80461,-.91102,-.02581,.40748,-.05771],[.28255,.08705,.5259,-.46739,.53061,-.46739,-.53061],[.28895,.03676,.4422,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99583,.09127,-0],[.01838,-.09942,.3,-.50839,.41058,.5757,.49147],[-.07203,-.09203,.88347,-.6256,.67509,-.21037,-.32958],[-.00703,-.0013,.8028,-.92032,-.03486,.38037,-.08435],[.27402,.10222,.5067,-.45228,.54355,-.45228,-.54355],[.28323,.05236,.423,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99583,.09127,-0],[.01838,-.09942,.3,-.50839,.41058,.5757,.49147],[-.07203,-.09203,.88347,-.6256,.67509,-.21037,-.32958],[-.00703,-.0013,.8028,-.92032,-.03486,.38037,-.08435],[.27402,.10222,.5067,-.45228,.54355,-.45228,-.54355],[.28323,.05236,.423,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10529,-0],[.02117,-.09886,.3,-.535,.42632,.56414,.46235],[-.02158,-.08378,.88873,-.59824,.66392,-.24333,-.37697],[.03025,.00648,.79856,-.94123,-.03398,.32094,-.09966],[.2694,.10954,.46755,-.44457,.54987,-.44457,-.54987],[.28001,.05997,.38385,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10529,-0],[.02117,-.09886,.3,-.535,.42632,.56414,.46235],[-.02158,-.08378,.88873,-.59824,.66392,-.24333,-.37697],[.03025,.00648,.79856,-.94123,-.03398,.32094,-.09966],[.2694,.10954,.46755,-.44457,.54987,-.44457,-.54987],[.28001,.05997,.38385,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.55494,.45081,.54477,.43822],[.02942,-.07285,.88985,-.57481,.64834,-.28224,-.41182],[.07033,.01507,.79207,-.9586,-.02803,.26455,-.10155],[.26938,.10957,.43314,-.44454,.54989,-.44454,-.54989],[.28,.06,.34944,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.55494,.45081,.54477,.43822],[.02942,-.07285,.88985,-.57481,.64834,-.28224,-.41182],[.07033,.01507,.79207,-.9586,-.02803,.26455,-.10155],[.26938,.10957,.43314,-.44454,.54989,-.44454,-.54989],[.28,.06,.34944,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56581,.46439,.53323,.42409],[.05847,-.06663,.88842,-.56137,.63899,-.3028,-.42996],[.09315,.01996,.78711,-.96656,-.02477,.2338,-.1024],[.26938,.10957,.41523,-.44454,.54989,-.44454,-.54989],[.28,.06,.33153,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56581,.46439,.53323,.42409],[.05847,-.06663,.88842,-.56137,.63899,-.3028,-.42996],[.09315,.01996,.78711,-.96656,-.02477,.2338,-.1024],[.26938,.10957,.41523,-.44454,.54989,-.44454,-.54989],[.28,.06,.33153,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56581,.46439,.53323,.42409],[.05847,-.06663,.88842,-.56137,.63899,-.3028,-.42996],[.09315,.01996,.78711,-.96656,-.02477,.2338,-.1024],[.26938,.10957,.41523,-.44454,.54989,-.44454,-.54989],[.28,.06,.33153,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57753,.47923,.51995,.40799],[.09079,-.0597,.88505,-.54627,.62822,-.32456,-.44899],[.11856,.0254,.78041,-.97402,-.02124,.20047,-.10319],[.26938,.10957,.39629,-.44454,.54989,-.44454,-.54989],[.28,.06,.31259,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57753,.47923,.51995,.40799],[.09079,-.0597,.88505,-.54627,.62822,-.32456,-.44899],[.11856,.0254,.78041,-.97402,-.02124,.20047,-.10319],[.26938,.10957,.39629,-.44454,.54989,-.44454,-.54989],[.28,.06,.31259,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58211,.48508,.51449,.40143],[.10373,-.05693,.88317,-.54018,.6238,-.33299,-.4563],[.12872,.02758,.77736,-.97663,-.01985,.18735,-.10346],[.26938,.10957,.38894,-.44454,.54989,-.44454,-.54989],[.28,.06,.30524,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58211,.48508,.51449,.40143],[.10373,-.05693,.88317,-.54018,.6238,-.33299,-.4563],[.12872,.02758,.77736,-.97663,-.01985,.18735,-.10346],[.26938,.10957,.38894,-.44454,.54989,-.44454,-.54989],[.28,.06,.30524,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58511,.48894,.51083,.39704],[.11229,-.0551,.88176,-.53613,.62083,-.33848,-.46105],[.13545,.02903,.77522,-.97824,-.01893,.17871,-.10364],[.26938,.10957,.38413,-.44454,.54989,-.44454,-.54989],[.28,.06,.30043,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58511,.48894,.51083,.39704],[.11229,-.0551,.88176,-.53613,.62083,-.33848,-.46105],[.13545,.02903,.77522,-.97824,-.01893,.17871,-.10364],[.26938,.10957,.38413,-.44454,.54989,-.44454,-.54989],[.28,.06,.30043,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58581,.48983,.50997,.39601],[.11429,-.05467,.88141,-.53518,.62014,-.33975,-.46215],[.13702,.02936,.77471,-.97861,-.01872,.17671,-.10367],[.26938,.10957,.38301,-.44454,.54989,-.44454,-.54989],[.28,.06,.29931,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58581,.48983,.50997,.39601],[.11429,-.05467,.88141,-.53518,.62014,-.33975,-.46215],[.13702,.02936,.77471,-.97861,-.01872,.17671,-.10367],[.26938,.10957,.38301,-.44454,.54989,-.44454,-.54989],[.28,.06,.29931,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58543,.48934,.51044,.39658],[.11319,-.0549,.8816,-.5357,.62052,-.33906,-.46155],[.13616,.02918,.77499,-.97841,-.01884,.17781,-.10365],[.26938,.10957,.38362,-.44454,.54989,-.44454,-.54989],[.28,.06,.29992,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58543,.48934,.51044,.39658],[.11319,-.0549,.8816,-.5357,.62052,-.33906,-.46155],[.13616,.02918,.77499,-.97841,-.01884,.17781,-.10365],[.26938,.10957,.38362,-.44454,.54989,-.44454,-.54989],[.28,.06,.29992,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58329,.48659,.51306,.39972],[.10707,-.05621,.88264,-.5386,.62264,-.33514,-.45816],[.13135,.02815,.77653,-.97727,-.01949,.18397,-.10353],[.26938,.10957,.38705,-.44454,.54989,-.44454,-.54989],[.28,.06,.30335,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58329,.48659,.51306,.39972],[.10707,-.05621,.88264,-.5386,.62264,-.33514,-.45816],[.13135,.02815,.77653,-.97727,-.01949,.18397,-.10353],[.26938,.10957,.38705,-.44454,.54989,-.44454,-.54989],[.28,.06,.30335,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58329,.48659,.51306,.39972],[.10707,-.05621,.88264,-.5386,.62264,-.33514,-.45816],[.13135,.02815,.77653,-.97727,-.01949,.18397,-.10353],[.26938,.10957,.38705,-.44454,.54989,-.44454,-.54989],[.28,.06,.30335,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57741,.47907,.52009,.40816],[.09046,-.05977,.88509,-.54643,.62833,-.32434,-.4488],[.11829,.02535,.78048,-.97395,-.02127,.20081,-.10318],[.26938,.10957,.39648,-.44454,.54989,-.44454,-.54989],[.28,.06,.31278,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57741,.47907,.52009,.40816],[.09046,-.05977,.88509,-.54643,.62833,-.32434,-.4488],[.11829,.02535,.78048,-.97395,-.02127,.20081,-.10318],[.26938,.10957,.39648,-.44454,.54989,-.44454,-.54989],[.28,.06,.31278,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57741,.47907,.52009,.40816],[.09046,-.05977,.88509,-.54643,.62833,-.32434,-.4488],[.11829,.02535,.78048,-.97395,-.02127,.20081,-.10318],[.26938,.10957,.39648,-.44454,.54989,-.44454,-.54989],[.28,.06,.31278,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56835,.46759,.53044,.42069],[.06537,-.06515,.88785,-.55816,.63673,-.30753,-.43412],[.09858,.02112,.78578,-.96827,-.02401,.22661,-.10258],[.26938,.10957,.41111,-.44454,.54989,-.44454,-.54989],[.28,.06,.32741,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56835,.46759,.53044,.42069],[.06537,-.06515,.88785,-.55816,.63673,-.30753,-.43412],[.09858,.02112,.78578,-.96827,-.02401,.22661,-.10258],[.26938,.10957,.41111,-.44454,.54989,-.44454,-.54989],[.28,.06,.32741,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56129,.45872,.53812,.43006],[.04628,-.06924,.8892,-.56702,.64296,-.29429,-.42248],[.08357,.01791,.78931,-.96337,-.02613,.24661,-.10206],[.26938,.10957,.42263,-.44454,.54989,-.44454,-.54989],[.28,.06,.33893,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56129,.45872,.53812,.43006],[.04628,-.06924,.8892,-.56702,.64296,-.29429,-.42248],[.08357,.01791,.78931,-.96337,-.02613,.24661,-.10206],[.26938,.10957,.42263,-.44454,.54989,-.44454,-.54989],[.28,.06,.33893,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56129,.45872,.53812,.43006],[.04628,-.06924,.8892,-.56702,.64296,-.29429,-.42248],[.08357,.01791,.78931,-.96337,-.02613,.24661,-.10206],[.26938,.10957,.42263,-.44454,.54989,-.44454,-.54989],[.28,.06,.33893,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.54583,.43953,.55391,.44952],[.00573,-.07793,.8899,-.58571,.65571,-.26465,-.39617],[.05171,.01108,.79542,-.95112,-.03075,.2903,-.10076],[.26938,.10957,.44858,-.44454,.54989,-.44454,-.54989],[.28,.06,.36488,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.54583,.43953,.55391,.44952],[.00573,-.07793,.8899,-.58571,.65571,-.26465,-.39617],[.05171,.01108,.79542,-.95112,-.03075,.2903,-.10076],[.26938,.10957,.44858,-.44454,.54989,-.44454,-.54989],[.28,.06,.36488,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.53842,.43043,.56101,.45837],[-.01309,-.08196,.88924,-.59434,.66141,-.25006,-.3831],[.03691,.00791,.79766,-.94446,-.03298,.31129,-.10006],[.26938,.10957,.4615,-.44454,.54989,-.44454,-.54989],[.28,.06,.3778,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.53842,.43043,.56101,.45837],[-.01309,-.08196,.88924,-.59434,.66141,-.25006,-.3831],[.03691,.00791,.79766,-.94446,-.03298,.31129,-.10006],[.26938,.10957,.4615,-.44454,.54989,-.44454,-.54989],[.28,.06,.3778,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9944,.10573,-0],[.02126,-.09884,.3,-.52948,.4191,.56952,.46866],[-.03565,-.08684,.8876,-.6049,.66837,-.23082,-.3662],[.01929,.00415,.80004,-.93514,-.03595,.33813,-.09943],[.27005,.10994,.47863,-.44433,.55006,-.44433,-.55006],[.28071,.06037,.39493,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9944,.10573,-0],[.02126,-.09884,.3,-.52948,.4191,.56952,.46866],[-.03565,-.08684,.8876,-.6049,.66837,-.23082,-.3662],[.01929,.00415,.80004,-.93514,-.03595,.33813,-.09943],[.27005,.10994,.47863,-.44433,.55006,-.44433,-.55006],[.28071,.06037,.39493,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99429,.10671,-0],[.02145,-.0988,.3,-.52515,.41271,.57417,.47351],[-.04716,-.08944,.8864,-.61078,.67248,-.21857,-.3563],[.01051,.00228,.80141,-.92906,-.03801,.3542,-.09971],[.27175,.11089,.48942,-.44379,.5505,-.44379,-.5505],[.28251,.06135,.40572,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99429,.10671,-0],[.02145,-.0988,.3,-.52515,.41271,.57417,.47351],[-.04716,-.08944,.8864,-.61078,.67248,-.21857,-.3563],[.01051,.00228,.80141,-.92906,-.03801,.3542,-.09971],[.27175,.11089,.48942,-.44379,.5505,-.44379,-.5505],[.28251,.06135,.40572,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9938,.11115,-0],[.02234,-.0986,.3,-.5209,.40238,.58145,.47819],[-.06167,-.09333,.88445,-.62022,.67992,-.19418,-.33959],[27e-5,6e-5,.80441,-.91696,-.04286,.38319,-.10256],[.27921,.11523,.51063,-.44133,.55248,-.44133,-.55248],[.29041,.06578,.42693,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9938,.11115,-0],[.02234,-.0986,.3,-.5209,.40238,.58145,.47819],[-.06167,-.09333,.88445,-.62022,.67992,-.19418,-.33959],[27e-5,6e-5,.80441,-.91696,-.04286,.38319,-.10256],[.27921,.11523,.51063,-.44133,.55248,-.44133,-.55248],[.29041,.06578,.42693,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99285,.11934,-0],[.02396,-.09822,.3,-.5238,.39632,.5856,.47501],[-.06256,-.09493,.88409,-.62584,.68601,-.17145,-.32912],[.00163,4e-4,.80822,-.90621,-.04876,.40564,-.10892],[.29255,.12354,.5297,-.43676,.5561,-.43676,-.5561],[.30457,.07429,.446,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99285,.11934,-0],[.02396,-.09822,.3,-.5238,.39632,.5856,.47501],[-.06256,-.09493,.88409,-.62584,.68601,-.17145,-.32912],[.00163,4e-4,.80822,-.90621,-.04876,.40564,-.10892],[.29255,.12354,.5297,-.43676,.5561,-.43676,-.5561],[.30457,.07429,.446,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99213,.1252,-0],[.02512,-.09793,.3,-.52863,.3954,.58623,.46962],[-.05654,-.0944,.88479,-.62682,.68847,-.16127,-.32725],[.00781,.002,.81044,-.90191,-.05216,.41338,-.11381],[.30202,.1298,.53751,-.43347,.55866,-.43347,-.55866],[.31461,.08069,.45381,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99213,.1252,-0],[.02512,-.09793,.3,-.52863,.3954,.58623,.46962],[-.05654,-.0944,.88479,-.62682,.68847,-.16127,-.32725],[.00781,.002,.81044,-.90191,-.05216,.41338,-.11381],[.30202,.1298,.53751,-.43347,.55866,-.43347,-.55866],[.31461,.08069,.45381,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99073,.13586,-0],[.02722,-.09737,.3,-.54023,.39746,.58483,.45624],[-.03838,-.09109,.88679,-.6252,.69105,-.14984,-.33034],[.02471,.00691,.81345,-.89821,-.05733,.41804,-.12317],[.31914,.14185,.54422,-.42743,.56329,-.42743,-.56329],[.33279,.09302,.46052,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99073,.13586,-0],[.02722,-.09737,.3,-.54023,.39746,.58483,.45624],[-.03838,-.09109,.88679,-.6252,.69105,-.14984,-.33034],[.02471,.00691,.81345,-.89821,-.05733,.41804,-.12317],[.31914,.14185,.54422,-.42743,.56329,-.42743,-.56329],[.33279,.09302,.46052,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9891,.14721,-0],[.02944,-.09672,.3,-.55409,.40214,.58162,.4393],[-.01436,-.08528,.88874,-.62107,.6926,-.14252,-.33804],[.04634,.01411,.81524,-.89711,-.062,.41656,-.13352],[.33714,.15563,.54545,-.42095,.56816,-.42095,-.56816],[.3519,.10712,.46175,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9891,.14721,-0],[.02944,-.09672,.3,-.55409,.40214,.58162,.4393],[-.01436,-.08528,.88874,-.62107,.6926,-.14252,-.33804],[.04634,.01411,.81524,-.89711,-.062,.41656,-.13352],[.33714,.15563,.54545,-.42095,.56816,-.42095,-.56816],[.3519,.10712,.46175,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9891,.14721,-0],[.02944,-.09672,.3,-.55409,.40214,.58162,.4393],[-.01436,-.08528,.88874,-.62107,.6926,-.14252,-.33804],[.04634,.01411,.81524,-.89711,-.062,.41656,-.13352],[.33714,.15563,.54545,-.42095,.56816,-.42095,-.56816],[.3519,.10712,.46175,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98729,.15893,-0],[.03173,-.09599,.3,-.568,.40714,.57813,.42116],[.01059,-.07802,.88982,-.6165,.69403,-.13535,-.34631],[.06871,.02271,.81606,-.8961,-.06671,.41443,-.14425],[.35529,.17082,.54531,-.41418,.57311,-.41418,-.57311],[.3712,.12269,.46161,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98589,.16738,-0],[.03337,-.09544,.3,-.57774,.41082,.57552,.40769],[.02857,-.07201,.88999,-.61304,.69499,-.13033,-.3524],[.08476,.02964,.816,-.89538,-.07006,.41265,-.15201],[.36808,.1824,.54439,-.40926,.57664,-.40926,-.57664],[.38482,.13454,.46069,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98589,.16738,-0],[.03337,-.09544,.3,-.57774,.41082,.57552,.40769],[.02857,-.07201,.88999,-.61304,.69499,-.13033,-.3524],[.08476,.02964,.816,-.89538,-.07006,.41265,-.15201],[.36808,.1824,.54439,-.40926,.57664,-.40926,-.57664],[.38482,.13454,.46069,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98352,.18081,-0],[.03596,-.09449,.3,-.59406,.41881,.56973,.38352],[.06094,-.05962,.88892,-.60506,.69564,-.1268,-.36593],[.11315,.04306,.81345,-.89672,-.07427,.40399,-.16485],[.3878,.20182,.53644,-.40135,.58217,-.40135,-.58217],[.40583,.15444,.45274,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98352,.18081,-0],[.03596,-.09449,.3,-.59406,.41881,.56973,.38352],[.06094,-.05962,.88892,-.60506,.69564,-.1268,-.36593],[.11315,.04306,.81345,-.89672,-.07427,.40399,-.16485],[.3878,.20182,.53644,-.40135,.58217,-.40135,-.58217],[.40583,.15444,.45274,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98133,.19231,-0],[.03816,-.09362,.3,-.61148,.43223,.55962,.35509],[.10087,-.04247,.8849,-.59088,.69377,-.13667,-.38841],[.14694,.05989,.80512,-.90487,-.07442,.37978,-.17732],[.40413,.21947,.51226,-.39451,.58682,-.39451,-.58682],[.42327,.17252,.42856,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98133,.19231,-0],[.03816,-.09362,.3,-.61148,.43223,.55962,.35509],[.10087,-.04247,.8849,-.59088,.69377,-.13667,-.38841],[.14694,.05989,.80512,-.90487,-.07442,.37978,-.17732],[.40413,.21947,.51226,-.39451,.58682,-.39451,-.58682],[.42327,.17252,.42856,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98133,.19231,-0],[.03816,-.09362,.3,-.61148,.43223,.55962,.35509],[.10087,-.04247,.8849,-.59088,.69377,-.13667,-.38841],[.14694,.05989,.80512,-.90487,-.07442,.37978,-.17732],[.40413,.21947,.51226,-.39451,.58682,-.39451,-.58682],[.42327,.17252,.42856,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19692,-0],[.03904,-.09326,.3,-.62841,.45449,.5417,.32419],[.14961,-.02128,.87555,-.56658,.686,-.17147,-.42306],[.18615,.07792,.7873,-.92356,-.06609,.32902,-.1855],[.41042,.22677,.46338,-.39175,.58867,-.39175,-.58867],[.43,.18,.37968,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.63768,.47023,.52809,.30556],[.18063,-.00829,.86692,-.54941,.67868,-.19847,-.44514],[.21053,.08813,.77326,-.93585,-.0587,.29224,-.18797],[.41042,.22677,.42945,-.39175,.58867,-.39175,-.58867],[.43,.18,.34575,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.63768,.47023,.52809,.30556],[.18063,-.00829,.86692,-.54941,.67868,-.19847,-.44514],[.21053,.08813,.77326,-.93585,-.0587,.29224,-.18797],[.41042,.22677,.42945,-.39175,.58867,-.39175,-.58867],[.43,.18,.34575,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64485,.4828,.51662,.29013],[.20562,.00217,.8584,-.53565,.67235,-.21897,-.46161],[.23017,.09635,.76098,-.94429,-.05297,.26371,-.18967],[.41042,.22677,.40337,-.39175,.58867,-.39175,-.58867],[.43,.18,.31967,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64485,.4828,.51662,.29013],[.20562,.00217,.8584,-.53565,.67235,-.21897,-.46161],[.23017,.09635,.76098,-.94429,-.05297,.26371,-.18967],[.41042,.22677,.40337,-.39175,.58867,-.39175,-.58867],[.43,.18,.31967,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64792,.48832,.51141,.28318],[.21664,.00678,.85418,-.52959,.66944,-.22771,-.46855],[.23883,.09998,.75525,-.94764,-.05049,.25139,-.19034],[.41042,.22677,.39213,-.39175,.58867,-.39175,-.58867],[.43,.18,.30843,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64792,.48832,.51141,.28318],[.21664,.00678,.85418,-.52959,.66944,-.22771,-.46855],[.23883,.09998,.75525,-.94764,-.05049,.25139,-.19034],[.41042,.22677,.39213,-.39175,.58867,-.39175,-.58867],[.43,.18,.30843,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64996,.49201,.50786,.27849],[.22402,.00987,.85119,-.52553,.66745,-.23347,-.47309],[.24463,.1024,.75131,-.94977,-.04885,.24321,-.19077],[.41042,.22677,.38466,-.39175,.58867,-.39175,-.58867],[.43,.18,.30096,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64996,.49201,.50786,.27849],[.22402,.00987,.85119,-.52553,.66745,-.23347,-.47309],[.24463,.1024,.75131,-.94977,-.04885,.24321,-.19077],[.41042,.22677,.38466,-.39175,.58867,-.39175,-.58867],[.43,.18,.30096,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.65033,.49269,.5072,.27761],[.22539,.01044,.85062,-.52478,.66708,-.23453,-.47392],[.24571,.10285,.75057,-.95016,-.04855,.24171,-.19085],[.41042,.22677,.38329,-.39175,.58867,-.39175,-.58867],[.43,.18,.29959,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.65033,.49269,.5072,.27761],[.22539,.01044,.85062,-.52478,.66708,-.23453,-.47392],[.24571,.10285,.75057,-.95016,-.04855,.24171,-.19085],[.41042,.22677,.38329,-.39175,.58867,-.39175,-.58867],[.43,.18,.29959,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.65041,.49284,.50706,.27743],[.22567,.01056,.8505,-.52463,.667,-.23475,-.4741],[.24593,.10295,.75041,-.95024,-.04849,.24139,-.19086],[.41042,.22677,.383,-.39175,.58867,-.39175,-.58867],[.43,.18,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.65041,.49284,.50706,.27743],[.22567,.01056,.8505,-.52463,.667,-.23475,-.4741],[.24593,.10295,.75041,-.95024,-.04849,.24139,-.19086],[.41042,.22677,.383,-.39175,.58867,-.39175,-.58867],[.43,.18,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.65041,.49284,.50706,.27743],[.22567,.01056,.8505,-.52463,.667,-.23475,-.4741],[.24593,.10295,.75041,-.95024,-.04849,.24139,-.19086],[.41042,.22677,.383,-.39175,.58867,-.39175,-.58867],[.43,.18,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.65041,.49284,.50706,.27743],[.22567,.01056,.8505,-.52463,.667,-.23475,-.4741],[.24593,.10295,.75041,-.95024,-.04849,.24139,-.19086],[.41042,.22677,.383,-.39175,.58867,-.39175,-.58867],[.43,.18,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.65041,.49284,.50706,.27743],[.22567,.01056,.8505,-.52463,.667,-.23475,-.4741],[.24593,.10295,.75041,-.95024,-.04849,.24139,-.19086],[.41042,.22677,.383,-.39175,.58867,-.39175,-.58867],[.43,.18,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.65041,.49284,.50706,.27743],[.22567,.01056,.8505,-.52463,.667,-.23475,-.4741],[.24593,.10295,.75041,-.95024,-.04849,.24139,-.19086],[.41042,.22677,.383,-.39175,.58867,-.39175,-.58867],[.43,.18,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.6504,.49283,.50707,.27744],[.22565,.01055,.85051,-.52464,.66701,-.23473,-.47408],[.24591,.10294,.75042,-.95023,-.04849,.24142,-.19086],[.41042,.22677,.38302,-.39175,.58867,-.39175,-.58867],[.43,.18,.29932,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.6504,.49283,.50707,.27744],[.22565,.01055,.85051,-.52464,.66701,-.23473,-.47408],[.24591,.10294,.75042,-.95023,-.04849,.24142,-.19086],[.41042,.22677,.38302,-.39175,.58867,-.39175,-.58867],[.43,.18,.29932,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.6504,.49283,.50707,.27744],[.22565,.01055,.85051,-.52464,.66701,-.23473,-.47408],[.24591,.10294,.75042,-.95023,-.04849,.24142,-.19086],[.41042,.22677,.38302,-.39175,.58867,-.39175,-.58867],[.43,.18,.29932,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64992,.49195,.50793,.27857],[.22389,.00981,.85124,-.52561,.66749,-.23337,-.47301],[.24453,.10236,.75138,-.94973,-.04888,.24336,-.19076],[.41042,.22677,.3848,-.39175,.58867,-.39175,-.58867],[.43,.18,.3011,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64992,.49195,.50793,.27857],[.22389,.00981,.85124,-.52561,.66749,-.23337,-.47301],[.24453,.10236,.75138,-.94973,-.04888,.24336,-.19076],[.41042,.22677,.3848,-.39175,.58867,-.39175,-.58867],[.43,.18,.3011,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64797,.48841,.51133,.28308],[.2168,.00685,.85411,-.5295,.6694,-.22784,-.46865],[.23896,.10003,.75517,-.94769,-.05046,.25121,-.19035],[.41042,.22677,.39196,-.39175,.58867,-.39175,-.58867],[.43,.18,.30826,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64797,.48841,.51133,.28308],[.2168,.00685,.85411,-.5295,.6694,-.22784,-.46865],[.23896,.10003,.75517,-.94769,-.05046,.25121,-.19035],[.41042,.22677,.39196,-.39175,.58867,-.39175,-.58867],[.43,.18,.30826,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64797,.48841,.51133,.28308],[.2168,.00685,.85411,-.5295,.6694,-.22784,-.46865],[.23896,.10003,.75517,-.94769,-.05046,.25121,-.19035],[.41042,.22677,.39196,-.39175,.58867,-.39175,-.58867],[.43,.18,.30826,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64398,.48126,.51806,.29205],[.20255,88e-5,.85952,-.53734,.67315,-.2165,-.45964],[.22776,.09534,.76254,-.94331,-.05366,.26717,-.18947],[.41042,.22677,.40653,-.39175,.58867,-.39175,-.58867],[.43,.18,.32283,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64398,.48126,.51806,.29205],[.20255,88e-5,.85952,-.53734,.67315,-.2165,-.45964],[.22776,.09534,.76254,-.94331,-.05366,.26717,-.18947],[.41042,.22677,.40653,-.39175,.58867,-.39175,-.58867],[.43,.18,.32283,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64026,.47472,.52407,.30011],[.18953,-.00457,.86405,-.54451,.67647,-.20588,-.45112],[.21752,.09106,.76899,-.93899,-.05664,.28199,-.1886],[.41042,.22677,.42007,-.39175,.58867,-.39175,-.58867],[.43,.18,.33637,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.64026,.47472,.52407,.30011],[.18953,-.00457,.86405,-.54451,.67647,-.20588,-.45112],[.21752,.09106,.76899,-.93899,-.05664,.28199,-.1886],[.41042,.22677,.42007,-.39175,.58867,-.39175,-.58867],[.43,.18,.33637,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.63571,.46684,.5311,.30964],[.17392,-.01111,.86896,-.55311,.68032,-.19278,-.44053],[.20525,.08592,.7764,-.93337,-.06027,.30006,-.18748],[.41042,.22677,.43663,-.39175,.58867,-.39175,-.58867],[.43,.18,.35293,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.63571,.46684,.5311,.30964],[.17392,-.01111,.86896,-.55311,.68032,-.19278,-.44053],[.20525,.08592,.7764,-.93337,-.06027,.30006,-.18748],[.41042,.22677,.43663,-.39175,.58867,-.39175,-.58867],[.43,.18,.35293,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98042,.19693,-0],[.03904,-.09326,.3,-.63571,.46684,.5311,.30964],[.17392,-.01111,.86896,-.55311,.68032,-.19278,-.44053],[.20525,.08592,.7764,-.93337,-.06027,.30006,-.18748],[.41042,.22677,.43663,-.39175,.58867,-.39175,-.58867],[.43,.18,.35293,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98051,.19645,-0],[.03895,-.0933,.3,-.62453,.44859,.5466,.3316],[.13752,-.02646,.87834,-.57349,.68858,-.1608,-.41366],[.17673,.07378,.79245,-.91826,-.06888,.34381,-.18397],[.4106,.22635,.47716,-.39203,.58848,-.39203,-.58848],[.43013,.17956,.39346,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98051,.19645,-0],[.03895,-.0933,.3,-.62453,.44859,.5466,.3316],[.13752,-.02646,.87834,-.57349,.68858,-.1608,-.41366],[.17673,.07378,.79245,-.91826,-.06888,.34381,-.18397],[.4106,.22635,.47716,-.39203,.58848,-.39203,-.58848],[.43013,.17956,.39346,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98223,.18769,-0],[.03728,-.09398,.3,-.61327,.44028,.55331,.35199],[.11108,-.03921,.88328,-.59094,.69248,-.14308,-.38832],[.15743,.06244,.80276,-.90741,-.07185,.37601,-.17339],[.41362,.21861,.5072,-.39727,.58496,-.39727,-.58496],[.43232,.17148,.4235,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98223,.18769,-0],[.03728,-.09398,.3,-.61327,.44028,.55331,.35199],[.11108,-.03921,.88328,-.59094,.69248,-.14308,-.38832],[.15743,.06244,.80276,-.90741,-.07185,.37601,-.17339],[.41362,.21861,.5072,-.39727,.58496,-.39727,-.58496],[.43232,.17148,.4235,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98223,.18769,-0],[.03728,-.09398,.3,-.61327,.44028,.55331,.35199],[.11108,-.03921,.88328,-.59094,.69248,-.14308,-.38832],[.15743,.06244,.80276,-.90741,-.07185,.37601,-.17339],[.41362,.21861,.5072,-.39727,.58496,-.39727,-.58496],[.43232,.17148,.4235,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98608,.16629,-0],[.03316,-.09551,.3,-.59908,.44276,.55133,.37563],[.09021,-.05062,.886,-.60804,.69279,-.14159,-.36096],[.14448,.05016,.80942,-.90169,-.06731,.39914,-.15206],[.42024,.19956,.52832,-.40989,.57618,-.40989,-.57618],[.43686,.15166,.44462,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98608,.16629,-0],[.03316,-.09551,.3,-.59908,.44276,.55133,.37563],[.09021,-.05062,.886,-.60804,.69279,-.14159,-.36096],[.14448,.05016,.80942,-.90169,-.06731,.39914,-.15206],[.42024,.19956,.52832,-.40989,.57618,-.40989,-.57618],[.43686,.15166,.44462,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98914,.147,-0],[.0294,-.09673,.3,-.58895,.4497,.54569,.39132],[.08044,-.05645,.88688,-.61777,.69112,-.14951,-.34404],[.13978,.04248,.81168,-.90122,-.06059,.40767,-.13394],[.42546,.18231,.53562,-.42107,.56807,-.42107,-.56807],[.44021,.1338,.45192,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98914,.147,-0],[.0294,-.09673,.3,-.58895,.4497,.54569,.39132],[.08044,-.05645,.88688,-.61777,.69112,-.14951,-.34404],[.13978,.04248,.81168,-.90122,-.06059,.40767,-.13394],[.42546,.18231,.53562,-.42107,.56807,-.42107,-.56807],[.44021,.1338,.45192,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99334,.1152,-0],[.02314,-.09842,.3,-.57415,.46445,.53318,.41274],[.07124,-.06276,.88743,-.62929,.68639,-.1699,-.32248],[.13716,.03225,.81265,-.90403,-.04774,.41165,-.10484],[.43256,.15378,.53816,-.43907,.55427,-.43907,-.55427],[.44416,.10443,.45446,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99334,.1152,-0],[.02314,-.09842,.3,-.57415,.46445,.53318,.41274],[.07124,-.06276,.88743,-.62929,.68639,-.1699,-.32248],[.13716,.03225,.81265,-.90403,-.04774,.41165,-.10484],[.43256,.15378,.53816,-.43907,.55427,-.43907,-.55427],[.44416,.10443,.45446,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99667,.08153,-0],[.01643,-.09976,.3,-.55847,.48056,.51871,.43371],[.06312,-.06805,.88777,-.63972,.68018,-.19329,-.30127],[.13525,.02228,.81293,-.90722,-.03376,.41267,-.07422],[.43798,.12353,.53818,-.45757,.5391,-.45757,-.5391],[.44622,.0735,.45448,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99667,.08153,-0],[.01643,-.09976,.3,-.55847,.48056,.51871,.43371],[.06312,-.06805,.88777,-.63972,.68018,-.19329,-.30127],[.13525,.02228,.81293,-.90722,-.03376,.41267,-.07422],[.43798,.12353,.53818,-.45757,.5391,-.45757,-.5391],[.44622,.0735,.45448,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99841,.05631,-0],[.01137,-.10046,.3,-.54626,.49231,.50758,.449],[.0568,-.07147,.88801,-.64705,.67501,-.21062,-.28519],[.13336,.01509,.81311,-.90893,-.0233,.41312,-.05126],[.44066,.10089,.53818,-.47105,.52736,-.47105,-.52736],[.44636,.05051,.45448,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99841,.05631,-0],[.01137,-.10046,.3,-.54626,.49231,.50758,.449],[.0568,-.07147,.88801,-.64705,.67501,-.21062,-.28519],[.13336,.01509,.81311,-.90893,-.0233,.41312,-.05126],[.44066,.10089,.53818,-.47105,.52736,-.47105,-.52736],[.44636,.05051,.45448,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99841,.05631,-0],[.01137,-.10046,.3,-.54626,.49231,.50758,.449],[.0568,-.07147,.88801,-.64705,.67501,-.21062,-.28519],[.13336,.01509,.81311,-.90893,-.0233,.41312,-.05126],[.44066,.10089,.53818,-.47105,.52736,-.47105,-.52736],[.44636,.05051,.45448,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99991,.01376,-0],[.00278,-.10106,.3,-.52474,.5115,.48823,.47397],[.04578,-.07617,.88838,-.65847,.66531,-.2395,-.25772],[.12935,.00356,.8134,-.9105,-.00569,.41328,-.01253],[.44255,.0629,.53815,-.49307,.50683,-.49307,-.50683],[.44395,.01222,.45445,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99991,.01376,-0],[.00278,-.10106,.3,-.52474,.5115,.48823,.47397],[.04578,-.07617,.88838,-.65847,.66531,-.2395,-.25772],[.12935,.00356,.8134,-.9105,-.00569,.41328,-.01253],[.44255,.0629,.53815,-.49307,.50683,-.49307,-.50683],[.44395,.01222,.45445,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99991,.01376,-0],[.00278,-.10106,.3,-.52474,.5115,.48823,.47397],[.04578,-.07617,.88838,-.65847,.66531,-.2395,-.25772],[.12935,.00356,.8134,-.9105,-.00569,.41328,-.01253],[.44255,.0629,.53815,-.49307,.50683,-.49307,-.50683],[.44395,.01222,.45445,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99891,-.04671,0],[-.00943,-.10066,.3,-.49821,.54287,.4531,.50178],[.04343,-.08181,.8878,-.66831,.64384,-.29235,-.23099],[.13292,-.01246,.80942,-.91775,.01844,.3944,.04292],[.43967,.00971,.52167,-.52281,.4761,-.52281,-.4761],[.43494,-.04077,.43797,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99891,-.04671,0],[-.00943,-.10066,.3,-.49821,.54287,.4531,.50178],[.04343,-.08181,.8878,-.66831,.64384,-.29235,-.23099],[.13292,-.01246,.80942,-.91775,.01844,.3944,.04292],[.43967,.00971,.52167,-.52281,.4761,-.52281,-.4761],[.43494,-.04077,.43797,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9979,-.06483,0],[-.01308,-.10025,.3,-.49825,.55898,.43306,.50174],[.06163,-.0861,.88556,-.66526,.62867,-.32369,-.23963],[.14859,-.01939,.80219,-.92863,.02373,.3653,.06033],[.43762,-.00597,.49615,-.53136,.46653,-.53136,-.46653],[.43106,-.05625,.41245,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9979,-.06483,0],[-.01308,-.10025,.3,-.49825,.55898,.43306,.50174],[.06163,-.0861,.88556,-.66526,.62867,-.32369,-.23963],[.14859,-.01939,.80219,-.92863,.02373,.3653,.06033],[.43762,-.00597,.49615,-.53136,.46653,-.53136,-.46653],[.43106,-.05625,.41245,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.52012,.58133,.40256,.47904],[.11729,-.09452,.87567,-.64825,.603,-.36931,-.28243],[.19265,-.02688,.78234,-.9515,.02081,.29976,.06606],[.43701,-.00979,.43974,-.53343,.46417,-.53343,-.46417],[.43,-.06,.35604,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.52012,.58133,.40256,.47904],[.11729,-.09452,.87567,-.64825,.603,-.36931,-.28243],[.19265,-.02688,.78234,-.9515,.02081,.29976,.06606],[.43701,-.00979,.43974,-.53343,.46417,-.53343,-.46417],[.43,-.06,.35604,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.5339,.59285,.3854,.46363],[.15039,-.09913,.86714,-.63724,.58878,-.39159,-.30646],[.21866,-.03051,.76919,-.96204,.01833,.26399,.0668],[.43701,-.00979,.40965,-.53343,.46417,-.53343,-.46417],[.43,-.06,.32595,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.5339,.59285,.3854,.46363],[.15039,-.09913,.86714,-.63724,.58878,-.39159,-.30646],[.21866,-.03051,.76919,-.96204,.01833,.26399,.0668],[.43701,-.00979,.40965,-.53343,.46417,-.53343,-.46417],[.43,-.06,.32595,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54236,.59986,.3744,.4537],[.171,-.10201,.86075,-.6302,.57984,-.40471,-.32069],[.23486,-.03277,.76029,-.96772,.01682,.24232,.06719],[.43701,-.00979,.39153,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30783,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54236,.59986,.3744,.4537],[.171,-.10201,.86075,-.6302,.57984,-.40471,-.32069],[.23486,-.03277,.76029,-.96772,.01682,.24232,.06719],[.43701,-.00979,.39153,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30783,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54499,.60203,.3709,.45054],[.17746,-.10291,.85858,-.62797,.57702,-.40871,-.32505],[.23993,-.03348,.75738,-.96938,.01636,.23561,.0673],[.43701,-.00979,.38593,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30223,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54499,.60203,.3709,.45054],[.17746,-.10291,.85858,-.62797,.57702,-.40871,-.32505],[.23993,-.03348,.75738,-.96938,.01636,.23561,.0673],[.43701,-.00979,.38593,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30223,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54499,.60203,.3709,.45054],[.17746,-.10291,.85858,-.62797,.57702,-.40871,-.32505],[.23993,-.03348,.75738,-.96938,.01636,.23561,.0673],[.43701,-.00979,.38593,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30223,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54626,.60307,.3692,.449],[.18057,-.10335,.8575,-.62689,.57566,-.41062,-.32713],[.24238,-.03382,.75596,-.97015,.01614,.2324,.06736],[.43701,-.00979,.38324,-.53343,.46417,-.53343,-.46417],[.43,-.06,.29954,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54626,.60307,.3692,.449],[.18057,-.10335,.8575,-.62689,.57566,-.41062,-.32713],[.24238,-.03382,.75596,-.97015,.01614,.2324,.06736],[.43701,-.00979,.38324,-.53343,.46417,-.53343,-.46417],[.43,-.06,.29954,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44887],[.18084,-.10338,.8574,-.62679,.57554,-.41079,-.32731],[.24259,-.03385,.75584,-.97022,.01612,.23212,.06736],[.43701,-.00979,.38301,-.53343,.46417,-.53343,-.46417],[.43,-.06,.29931,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44887],[.18084,-.10338,.8574,-.62679,.57554,-.41079,-.32731],[.24259,-.03385,.75584,-.97022,.01612,.23212,.06736],[.43701,-.00979,.38301,-.53343,.46417,-.53343,-.46417],[.43,-.06,.29931,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44887],[.18084,-.10338,.8574,-.62679,.57554,-.41079,-.32731],[.24259,-.03385,.75584,-.97022,.01612,.23212,.06736],[.43701,-.00979,.38301,-.53343,.46417,-.53343,-.46417],[.43,-.06,.29931,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54632,.60312,.36911,.44892],[.18073,-.10337,.85744,-.62683,.57559,-.41072,-.32724],[.2425,-.03384,.75589,-.97019,.01612,.23223,.06736],[.43701,-.00979,.3831,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2994,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54632,.60312,.36911,.44892],[.18073,-.10337,.85744,-.62683,.57559,-.41072,-.32724],[.2425,-.03384,.75589,-.97019,.01612,.23223,.06736],[.43701,-.00979,.3831,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2994,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.5456,.60252,.37009,.44981],[.17894,-.10312,.85807,-.62745,.57638,-.40962,-.32604],[.2411,-.03364,.75671,-.96975,.01625,.23408,.06733],[.43701,-.00979,.38465,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30095,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.5456,.60252,.37009,.44981],[.17894,-.10312,.85807,-.62745,.57638,-.40962,-.32604],[.2411,-.03364,.75671,-.96975,.01625,.23408,.06733],[.43701,-.00979,.38465,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30095,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.5456,.60252,.37009,.44981],[.17894,-.10312,.85807,-.62745,.57638,-.40962,-.32604],[.2411,-.03364,.75671,-.96975,.01625,.23408,.06733],[.43701,-.00979,.38465,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30095,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54248,.59996,.37423,.45355],[.1713,-.10205,.86065,-.6301,.57971,-.4049,-.3209],[.2351,-.0328,.76016,-.9678,.0168,.242,.0672],[.43701,-.00979,.39127,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30757,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54248,.59996,.37423,.45355],[.1713,-.10205,.86065,-.6301,.57971,-.4049,-.3209],[.2351,-.0328,.76016,-.9678,.0168,.242,.0672],[.43701,-.00979,.39127,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30757,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.53852,.59668,.37944,.45826],[.16161,-.1007,.86376,-.63343,.58392,-.3988,-.31428],[.22748,-.03174,.76442,-.96521,.01751,.25213,.06702],[.43701,-.00979,.39973,-.53343,.46417,-.53343,-.46417],[.43,-.06,.31603,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.53852,.59668,.37944,.45826],[.16161,-.1007,.86376,-.63343,.58392,-.3988,-.31428],[.22748,-.03174,.76442,-.96521,.01751,.25213,.06702],[.43701,-.00979,.39973,-.53343,.46417,-.53343,-.46417],[.43,-.06,.31603,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.53027,.58983,.39,.46777],[.14162,-.09791,.8696,-.6402,.59256,-.38584,-.30025],[.21177,-.02955,.7728,-.95942,.01898,.27333,.06661],[.43701,-.00979,.41748,-.53343,.46417,-.53343,-.46417],[.43,-.06,.33378,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.53027,.58983,.39,.46777],[.14162,-.09791,.8696,-.6402,.59256,-.38584,-.30025],[.21177,-.02955,.7728,-.95942,.01898,.27333,.06661],[.43701,-.00979,.41748,-.53343,.46417,-.53343,-.46417],[.43,-.06,.33378,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.53027,.58983,.39,.46777],[.14162,-.09791,.8696,-.6402,.59256,-.38584,-.30025],[.21177,-.02955,.7728,-.95942,.01898,.27333,.06661],[.43701,-.00979,.41748,-.53343,.46417,-.53343,-.46417],[.43,-.06,.33378,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.52333,.58402,.39864,.47553],[.12495,-.09558,.87388,-.64574,.59972,-.37461,-.28813],[.19867,-.02772,.77941,-.9541,.02023,.29136,.06624],[.43701,-.00979,.43264,-.53343,.46417,-.53343,-.46417],[.43,-.06,.34894,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.52333,.58402,.39864,.47553],[.12495,-.09558,.87388,-.64574,.59972,-.37461,-.28813],[.19867,-.02772,.77941,-.9541,.02023,.29136,.06624],[.43701,-.00979,.43264,-.53343,.46417,-.53343,-.46417],[.43,-.06,.34894,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.51123,.57384,.41317,.48851],[.09627,-.09158,.88003,-.65505,.61197,-.35425,-.26628],[.17613,-.02458,.79005,-.94378,.02244,.32324,.06553],[.43701,-.00979,.45974,-.53343,.46417,-.53343,-.46417],[.43,-.06,.37604,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.51123,.57384,.41317,.48851],[.09627,-.09158,.88003,-.65505,.61197,-.35425,-.26628],[.17613,-.02458,.79005,-.94378,.02244,.32324,.06553],[.43701,-.00979,.45974,-.53343,.46417,-.53343,-.46417],[.43,-.06,.37604,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99771,-.06758,0],[-.01363,-.10018,.3,-.49875,.56178,.42942,.50125],[.06549,-.08703,.885,-.66398,.62513,-.33047,-.24316],[.15148,-.02061,.80039,-.93137,.02423,.35774,.06308],[.43565,-.00812,.4898,-.53265,.46507,-.53265,-.46507],[.42882,-.05836,.4061,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99771,-.06758,0],[-.01363,-.10018,.3,-.49875,.56178,.42942,.50125],[.06549,-.08703,.885,-.66398,.62513,-.33047,-.24316],[.15148,-.02061,.80039,-.93137,.02423,.35774,.06308],[.43565,-.00812,.4898,-.53265,.46507,-.53265,-.46507],[.42882,-.05836,.4061,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99771,-.06758,0],[-.01363,-.10018,.3,-.49875,.56178,.42942,.50125],[.06549,-.08703,.885,-.66398,.62513,-.33047,-.24316],[.15148,-.02061,.80039,-.93137,.02423,.35774,.06308],[.43565,-.00812,.4898,-.53265,.46507,-.53265,-.46507],[.42882,-.05836,.4061,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99805,-.06241,0],[-.0126,-.10031,.3,-.49212,.55154,.44249,.50776],[.04508,-.08367,.88742,-.668,.63391,-.3133,-.23189],[.13402,-.01683,.80625,-.92355,.02366,.37836,.05775],[.43139,-.00307,.50833,-.53023,.46782,-.53023,-.46782],[.42507,-.05337,.42463,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99805,-.06241,0],[-.0126,-.10031,.3,-.49212,.55154,.44249,.50776],[.04508,-.08367,.88742,-.668,.63391,-.3133,-.23189],[.13402,-.01683,.80625,-.92355,.02366,.37836,.05775],[.43139,-.00307,.50833,-.53023,.46782,-.53023,-.46782],[.42507,-.05337,.42463,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99891,-.04667,0],[-.00943,-.10066,.3,-.48605,.53182,.46602,.51357],[.01529,-.07917,.88957,-.67031,.6464,-.28664,-.22513],[.10615,-.00994,.81265,-.91424,.0188,.40247,.04271],[.41789,.01179,.53029,-.52279,.47612,-.52279,-.47612],[.41316,-.03869,.44659,-1,0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99891,-.04667,0],[-.00943,-.10066,.3,-.48605,.53182,.46602,.51357],[.01529,-.07917,.88957,-.67031,.6464,-.28664,-.22513],[.10615,-.00994,.81265,-.91424,.0188,.40247,.04271],[.41789,.01179,.53029,-.52279,.47612,-.52279,-.47612],[.41316,-.03869,.44659,-1,0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99951,-.03135,0],[-.00634,-.1009,.3,-.48504,.51633,.48312,.51453],[-.00266,-.07739,.89,-.66918,.65355,-.26995,-.22846],[.0876,-.0055,.81483,-.91057,.01293,.41217,.02856],[.4043,.02541,.53893,-.51543,.48408,-.51543,-.48408],[.40112,-.02519,.45523,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99951,-.03135,0],[-.00634,-.1009,.3,-.48504,.51633,.48312,.51453],[-.00266,-.07739,.89,-.66918,.65355,-.26995,-.22846],[.0876,-.0055,.81483,-.91057,.01293,.41217,.02856],[.4043,.02541,.53893,-.51543,.48408,-.51543,-.48408],[.40112,-.02519,.45523,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99999,-.00406,0],[-82e-5,-.1011,.3,-.48724,.49138,.50848,.51245],[-.02558,-.07719,.88947,-.66409,.66209,-.24826,-.24288],[.06147,-5e-4,.81528,-.90866,.00169,.41752,.00369],[.37912,.04763,.54296,-.50202,.49797,-.50202,-.49797],[.3787,-.00307,.45926,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99999,-.00406,0],[-82e-5,-.1011,.3,-.48724,.49138,.50848,.51245],[-.02558,-.07719,.88947,-.66409,.66209,-.24826,-.24288],[.06147,-5e-4,.81528,-.90866,.00169,.41752,.00369],[.37912,.04763,.54296,-.50202,.49797,-.50202,-.49797],[.3787,-.00307,.45926,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99969,.02478,-0],[.00501,-.10098,.3,-.49061,.46478,.5329,.50922],[-.04724,-.07984,.88778,-.65745,.66954,-.22741,-.2603],[.03561,.00177,.81402,-.90735,-.0104,.41964,-.02249],[.35129,.06819,.54326,-.48746,.51224,-.48746,-.51224],[.35381,.01755,.45956,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99969,.02478,-0],[.00501,-.10098,.3,-.49061,.46478,.5329,.50922],[-.04724,-.07984,.88778,-.65745,.66954,-.22741,-.2603],[.03561,.00177,.81402,-.90735,-.0104,.41964,-.02249],[.35129,.06819,.54326,-.48746,.51224,-.48746,-.51224],[.35381,.01755,.45956,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99901,.04444,-0],[.00898,-.1007,.3,-.49299,.44603,.54868,.50691],[-.06159,-.0832,.88598,-.65258,.67418,-.21327,-.27229],[.01819,.00162,.81246,-.90616,-.01871,.4206,-.04031],[.33176,.08047,.54258,-.47729,.52172,-.47729,-.52172],[.33626,.02997,.45888,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99901,.04444,-0],[.00898,-.1007,.3,-.49299,.44603,.54868,.50691],[-.06159,-.0832,.88598,-.65258,.67418,-.21327,-.27229],[.01819,.00162,.81246,-.90616,-.01871,.4206,-.04031],[.33176,.08047,.54258,-.47729,.52172,-.47729,-.52172],[.33626,.02997,.45888,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99901,.04444,-0],[.00898,-.1007,.3,-.49299,.44603,.54868,.50691],[-.06159,-.0832,.88598,-.65258,.67418,-.21327,-.27229],[.01819,.00162,.81246,-.90616,-.01871,.4206,-.04031],[.33176,.08047,.54258,-.47729,.52172,-.47729,-.52172],[.33626,.02997,.45888,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9966,.08244,-0],[.01661,-.09973,.3,-.50286,.41434,.57299,.49712],[-.07631,-.09118,.88306,-.63718,.6789,-.19773,-.3066],[-.00545,-91e-5,.80694,-.9102,-.03357,.40587,-.07529],[.29302,.10021,.52753,-.45708,.53952,-.45708,-.53952],[.30135,.0502,.44383,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9966,.08244,-0],[.01661,-.09973,.3,-.50286,.41434,.57299,.49712],[-.07631,-.09118,.88306,-.63718,.6789,-.19773,-.3066],[-.00545,-91e-5,.80694,-.9102,-.03357,.40587,-.07529],[.29302,.10021,.52753,-.45708,.53952,-.45708,-.53952],[.30135,.0502,.44383,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9966,.08244,-0],[.01661,-.09973,.3,-.50286,.41434,.57299,.49712],[-.07631,-.09118,.88306,-.63718,.6789,-.19773,-.3066],[-.00545,-91e-5,.80694,-.9102,-.03357,.40587,-.07529],[.29302,.10021,.52753,-.45708,.53952,-.45708,-.53952],[.30135,.0502,.44383,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99486,.10131,-0],[.02038,-.09902,.3,-.51849,.41093,.57544,.4808],[-.05792,-.09094,.88521,-.61746,.67425,-.21306,-.34459],[.00299,62e-5,.80231,-.92468,-.03738,.36703,-.09416],[.27362,.10807,.49802,-.44677,.54808,-.44677,-.54808],[.28384,.05841,.41432,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99446,.10516,-0],[.02114,-.09886,.3,-.53163,.42236,.56711,.46623],[-.02981,-.08553,.88812,-.60212,.66634,-.23661,-.37074],[.02384,.0051,.79939,-.93791,-.03495,.33056,-.09918],[.26959,.1095,.47368,-.44465,.54981,-.44465,-.54981],[.28019,.05993,.38998,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99446,.10516,-0],[.02114,-.09886,.3,-.53163,.42236,.56711,.46623],[-.02981,-.08553,.88812,-.60212,.66634,-.23661,-.37074],[.02384,.0051,.79939,-.93791,-.03495,.33056,-.09918],[.26959,.1095,.47368,-.44465,.54981,-.44465,-.54981],[.28019,.05993,.38998,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.55105,.44597,.54874,.44311],[.01921,-.07504,.88999,-.57951,.65154,-.27476,-.40518],[.0623,.01335,.79358,-.95549,-.02919,.27556,-.10123],[.26938,.10957,.43969,-.44454,.54989,-.44454,-.54989],[.28,.06,.35599,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.55105,.44597,.54874,.44311],[.01921,-.07504,.88999,-.57951,.65154,-.27476,-.40518],[.0623,.01335,.79358,-.95549,-.02919,.27556,-.10123],[.26938,.10957,.43969,-.44454,.54989,-.44454,-.54989],[.28,.06,.35599,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56717,.4661,.53174,.42228],[.06216,-.06584,.88813,-.55965,.63779,-.30533,-.43219],[.09605,.02058,.78641,-.96748,-.02436,.22996,-.1025],[.26938,.10957,.41302,-.44454,.54989,-.44454,-.54989],[.28,.06,.32932,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56717,.4661,.53174,.42228],[.06216,-.06584,.88813,-.55965,.63779,-.30533,-.43219],[.09605,.02058,.78641,-.96748,-.02436,.22996,-.1025],[.26938,.10957,.41302,-.44454,.54989,-.44454,-.54989],[.28,.06,.32932,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56717,.4661,.53174,.42228],[.06216,-.06584,.88813,-.55965,.63779,-.30533,-.43219],[.09605,.02058,.78641,-.96748,-.02436,.22996,-.1025],[.26938,.10957,.41302,-.44454,.54989,-.44454,-.54989],[.28,.06,.32932,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57828,.48018,.51906,.40693],[.0929,-.05925,.88476,-.54528,.6275,-.32594,-.45019],[.12021,.02576,.77993,-.97446,-.02101,.19832,-.10323],[.26938,.10957,.39508,-.44454,.54989,-.44454,-.54989],[.28,.06,.31138,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57828,.48018,.51906,.40693],[.0929,-.05925,.88476,-.54528,.6275,-.32594,-.45019],[.12021,.02576,.77993,-.97446,-.02101,.19832,-.10323],[.26938,.10957,.39508,-.44454,.54989,-.44454,-.54989],[.28,.06,.31138,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57828,.48018,.51906,.40693],[.0929,-.05925,.88476,-.54528,.6275,-.32594,-.45019],[.12021,.02576,.77993,-.97446,-.02101,.19832,-.10323],[.26938,.10957,.39508,-.44454,.54989,-.44454,-.54989],[.28,.06,.31138,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58469,.48838,.51135,.39767],[.11106,-.05536,.88197,-.53671,.62126,-.3377,-.46037],[.13448,.02882,.77553,-.97802,-.01906,.17995,-.10361],[.26938,.10957,.38481,-.44454,.54989,-.44454,-.54989],[.28,.06,.30111,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58469,.48838,.51135,.39767],[.11106,-.05536,.88197,-.53671,.62126,-.3377,-.46037],[.13448,.02882,.77553,-.97802,-.01906,.17995,-.10361],[.26938,.10957,.38481,-.44454,.54989,-.44454,-.54989],[.28,.06,.30111,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58572,.48971,.51008,.39615],[.11402,-.05472,.88146,-.53531,.62023,-.33959,-.462],[.13681,.02932,.77477,-.97856,-.01875,.17697,-.10367],[.26938,.10957,.38316,-.44454,.54989,-.44454,-.54989],[.28,.06,.29946,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58572,.48971,.51008,.39615],[.11402,-.05472,.88146,-.53531,.62023,-.33959,-.462],[.13681,.02932,.77477,-.97856,-.01875,.17697,-.10367],[.26938,.10957,.38316,-.44454,.54989,-.44454,-.54989],[.28,.06,.29946,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58582,.48984,.50996,.396],[.1143,-.05466,.88141,-.53517,.62013,-.33976,-.46216],[.13703,.02936,.7747,-.97861,-.01872,.17669,-.10367],[.26938,.10957,.383,-.44454,.54989,-.44454,-.54989],[.28,.06,.2993,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58581,.48983,.50997,.39602],[.11428,-.05467,.88141,-.53519,.62014,-.33975,-.46214],[.13701,.02936,.77471,-.97861,-.01872,.17672,-.10367],[.26938,.10957,.38302,-.44454,.54989,-.44454,-.54989],[.28,.06,.29932,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58581,.48983,.50997,.39602],[.11428,-.05467,.88141,-.53519,.62014,-.33975,-.46214],[.13701,.02936,.77471,-.97861,-.01872,.17672,-.10367],[.26938,.10957,.38302,-.44454,.54989,-.44454,-.54989],[.28,.06,.29932,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58543,.48934,.51044,.39658],[.11319,-.0549,.8816,-.5357,.62052,-.33906,-.46155],[.13616,.02918,.77499,-.97841,-.01884,.17781,-.10365],[.26938,.10957,.38362,-.44454,.54989,-.44454,-.54989],[.28,.06,.29992,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58543,.48934,.51044,.39658],[.11319,-.0549,.8816,-.5357,.62052,-.33906,-.46155],[.13616,.02918,.77499,-.97841,-.01884,.17781,-.10365],[.26938,.10957,.38362,-.44454,.54989,-.44454,-.54989],[.28,.06,.29992,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58433,.48792,.51179,.3982],[.11004,-.05558,.88215,-.53719,.62161,-.33704,-.45981],[.13368,.02865,.77579,-.97783,-.01917,.18098,-.10359],[.26938,.10957,.38539,-.44454,.54989,-.44454,-.54989],[.28,.06,.30169,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.58433,.48792,.51179,.3982],[.11004,-.05558,.88215,-.53719,.62161,-.33704,-.45981],[.13368,.02865,.77579,-.97783,-.01917,.18098,-.10359],[.26938,.10957,.38539,-.44454,.54989,-.44454,-.54989],[.28,.06,.30169,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57983,.48215,.51723,.40472],[.09725,-.05832,.88415,-.54323,.62602,-.32879,-.45266],[.12363,.02649,.77891,-.97535,-.02054,.1939,-.10333],[.26938,.10957,.39261,-.44454,.54989,-.44454,-.54989],[.28,.06,.30891,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57983,.48215,.51723,.40472],[.09725,-.05832,.88415,-.54323,.62602,-.32879,-.45266],[.12363,.02649,.77891,-.97535,-.02054,.1939,-.10333],[.26938,.10957,.39261,-.44454,.54989,-.44454,-.54989],[.28,.06,.30891,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57068,.47054,.52782,.41752],[.07178,-.06378,.88726,-.55517,.63461,-.31189,-.43793],[.10361,.0222,.7845,-.9698,-.0233,.21998,-.10274],[.26938,.10957,.40732,-.44454,.54989,-.44454,-.54989],[.28,.06,.32362,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.57068,.47054,.52782,.41752],[.07178,-.06378,.88726,-.55517,.63461,-.31189,-.43793],[.10361,.0222,.7845,-.9698,-.0233,.21998,-.10274],[.26938,.10957,.40732,-.44454,.54989,-.44454,-.54989],[.28,.06,.32362,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.56202,.45963,.53734,.42911],[.04823,-.06882,.88909,-.56612,.64233,-.29566,-.42369],[.08511,.01824,.78897,-.9639,-.02591,.24455,-.10212],[.26938,.10957,.42143,-.44454,.54989,-.44454,-.54989],[.28,.06,.33773,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.55151,.44654,.54827,.44254],[.02042,-.07478,.88998,-.57896,.65117,-.27565,-.40597],[.06325,.01355,.79341,-.95587,-.02905,.27425,-.10127],[.26938,.10957,.43891,-.44454,.54989,-.44454,-.54989],[.28,.06,.35521,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99444,.10535,-0],[.02118,-.09886,.3,-.55151,.44654,.54827,.44254],[.02042,-.07478,.88998,-.57896,.65117,-.27565,-.40597],[.06325,.01355,.79341,-.95587,-.02905,.27425,-.10127],[.26938,.10957,.43891,-.44454,.54989,-.44454,-.54989],[.28,.06,.35521,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99446,.10511,-0],[.02114,-.09887,.3,-.53296,.42404,.56585,.46471],[-.02647,-.08481,.88839,-.60055,.66531,-.23949,-.37328],[.02644,.00565,.79905,-.93932,-.03451,.32654,-.09928],[.26947,.10945,.47111,-.44468,.54978,-.44468,-.54978],[.28006,.05987,.38741,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99446,.10511,-0],[.02114,-.09887,.3,-.53296,.42404,.56585,.46471],[-.02647,-.08481,.88839,-.60055,.66531,-.23949,-.37328],[.02644,.00565,.79905,-.93932,-.03451,.32654,-.09928],[.26947,.10945,.47111,-.44468,.54978,-.44468,-.54978],[.28006,.05987,.38741,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99674,.08068,-0],[.01626,-.09978,.3,-.49983,.41288,.57405,.50017],[-.0816,-.09172,.88225,-.63296,.67542,-.20931,-.31522],[-.01276,-.00208,.80358,-.91645,-.03172,.39193,-.07418],[.27747,.09658,.51476,-.45803,.53871,-.45803,-.53871],[.28562,.04654,.43106,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99674,.08068,-0],[.01626,-.09978,.3,-.49983,.41288,.57405,.50017],[-.0816,-.09172,.88225,-.63296,.67542,-.20931,-.31522],[-.01276,-.00208,.80358,-.91645,-.03172,.39193,-.07418],[.27747,.09658,.51476,-.45803,.53871,-.45803,-.53871],[.28562,.04654,.43106,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99674,.08068,-0],[.01626,-.09978,.3,-.49983,.41288,.57405,.50017],[-.0816,-.09172,.88225,-.63296,.67542,-.20931,-.31522],[-.01276,-.00208,.80358,-.91645,-.03172,.39193,-.07418],[.27747,.09658,.51476,-.45803,.53871,-.45803,-.53871],[.28562,.04654,.43106,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99919,.04023,-0],[.00813,-.10077,.3,-.47287,.42908,.56204,.52573],[-.10268,-.08593,.8798,-.65255,.67233,-.21903,-.27237],[-.02283,-.00184,.80552,-.90814,-.01678,.41674,-.03656],[.28905,.07418,.53288,-.47948,.51971,-.47948,-.51971],[.29312,.02364,.44918,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99919,.04023,-0],[.00813,-.10077,.3,-.47287,.42908,.56204,.52573],[-.10268,-.08593,.8798,-.65255,.67233,-.21903,-.27237],[-.02283,-.00184,.80552,-.90814,-.01678,.41674,-.03656],[.28905,.07418,.53288,-.47948,.51971,-.47948,-.51971],[.29312,.02364,.44918,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99919,.04023,-0],[.00813,-.10077,.3,-.47287,.42908,.56204,.52573],[-.10268,-.08593,.8798,-.65255,.67233,-.21903,-.27237],[-.02283,-.00184,.80552,-.90814,-.01678,.41674,-.03656],[.28905,.07418,.53288,-.47948,.51971,-.47948,-.51971],[.29312,.02364,.44918,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99998,-.00571,0],[-.00116,-.10109,.3,-.44867,.45489,.54137,.54653],[-.10918,-.07616,.87998,-.66593,.66317,-.24537,-.23777],[-.02099,24e-5,.80683,-.90612,.00242,.42298,.00518],[.30007,.04727,.53834,-.50285,.49714,-.50285,-.49714],[.29949,-.00342,.45464,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99998,-.00571,0],[-.00116,-.10109,.3,-.44867,.45489,.54137,.54653],[-.10918,-.07616,.87998,-.66593,.66317,-.24537,-.23777],[-.02099,24e-5,.80683,-.90612,.00242,.42298,.00518],[.30007,.04727,.53834,-.50285,.49714,-.50285,-.49714],[.29949,-.00342,.45464,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99844,-.05589,0],[-.01128,-.10047,.3,-.42399,.4845,.51503,.56589],[-.10952,-.06559,.8812,-.67678,.64968,-.27913,-.20487],[-.01429,.0016,.80785,-.90523,.02358,.42123,.05068],[.30922,.01629,.53858,-.52716,.47127,-.52716,-.47127],[.30357,-.03409,.45488,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99584,-.09115,0],[-.01835,-.09942,.3,-.40616,.50449,.49547,.57882],[-.10907,-.05857,.88203,-.68342,.63911,-.30256,-.1815],[-.00947,.00175,.80851,-.90329,.03837,.41923,.08268],[.31374,-.00636,.5386,-.54349,.45234,-.54349,-.45234],[.30453,-.05622,.4549,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99584,-.09115,0],[-.01835,-.09942,.3,-.40616,.50449,.49547,.57882],[-.10907,-.05857,.88203,-.68342,.63911,-.30256,-.1815],[-.00947,.00175,.80851,-.90329,.03837,.41923,.08268],[.31374,-.00636,.5386,-.54349,.45234,-.54349,-.45234],[.30453,-.05622,.4549,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99584,-.09115,0],[-.01835,-.09942,.3,-.40616,.50449,.49547,.57882],[-.10907,-.05857,.88203,-.68342,.63911,-.30256,-.1815],[-.00947,.00175,.80851,-.90329,.03837,.41923,.08268],[.31374,-.00636,.5386,-.54349,.45234,-.54349,-.45234],[.30453,-.05622,.4549,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98328,-.18208,0],[-.0362,-.0944,.3,-.35809,.55267,.44108,.60973],[-.10597,-.04226,.88402,-.69686,.60769,-.36154,-.11997],[.00259,-99e-5,.81002,-.89303,.0762,.41152,.16536],[.31751,-.06746,.53838,-.58268,.4006,-.58268,-.4006],[.29935,-.1148,.45468,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98328,-.18208,0],[-.0362,-.0944,.3,-.35809,.55267,.44108,.60973],[-.10597,-.04226,.88402,-.69686,.60769,-.36154,-.11997],[.00259,-99e-5,.81002,-.89303,.0762,.41152,.16536],[.31751,-.06746,.53838,-.58268,.4006,-.58268,-.4006],[.29935,-.1148,.45468,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98328,-.18208,0],[-.0362,-.0944,.3,-.35809,.55267,.44108,.60973],[-.10597,-.04226,.88402,-.69686,.60769,-.36154,-.11997],[.00259,-99e-5,.81002,-.89303,.0762,.41152,.16536],[.31751,-.06746,.53838,-.58268,.4006,-.58268,-.4006],[.29935,-.1148,.45468,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96381,-.26658,0],[-.05195,-.08673,.3,-.32552,.60182,.37123,.62772],[-.07736,-.04389,.88837,-.70162,.5567,-.43598,-.08795],[.03125,-.01872,.80754,-.89113,.10156,.36719,.24647],[.30999,-.12658,.5108,-.6152,.34862,-.6152,-.34862],[.28394,-.17008,.4271,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9595,-.28172,0],[-.05466,-.08505,.3,-.34295,.62282,.33481,.61837],[-.03533,-.0693,.88995,-.69678,.5211,-.47797,-.12038],[.06507,-.04182,.79979,-.90812,.09095,.30977,.26664],[.30743,-.1373,.46885,-.62061,.33889,-.62061,-.33889],[.28002,-.17995,.38515,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9595,-.28172,0],[-.05466,-.08505,.3,-.34295,.62282,.33481,.61837],[-.03533,-.0693,.88995,-.69678,.5211,-.47797,-.12038],[.06507,-.04182,.79979,-.90812,.09095,.30977,.26664],[.30743,-.1373,.46885,-.62061,.33889,-.62061,-.33889],[.28002,-.17995,.38515,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.36881,.63648,.30805,.60331],[.00667,-.0963,.88717,-.68882,.49303,-.50688,-.15976],[.09808,-.06305,.78969,-.92424,.07566,.25761,.27145],[.30742,-.13735,.43187,-.62064,.33884,-.62064,-.33884],[.28,-.18,.34817,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.38273,.64347,.29317,.59457],[.02958,-.11103,.88386,-.68383,.47792,-.52115,-.17994],[.11608,-.07463,.78308,-.93142,.06765,.23033,.27356],[.30742,-.13735,.41317,-.62064,.33884,-.62064,-.33884],[.28,-.18,.32947,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39332,.64861,.2816,.58762],[.04712,-.1223,.88044,-.67972,.46638,-.53149,-.19488],[.12987,-.08349,.77744,-.93624,.06164,.20987,.27498],[.30742,-.13735,.39935,-.62064,.33884,-.62064,-.33884],[.28,-.18,.31565,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39332,.64861,.2816,.58762],[.04712,-.1223,.88044,-.67972,.46638,-.53149,-.19488],[.12987,-.08349,.77744,-.93624,.06164,.20987,.27498],[.30742,-.13735,.39935,-.62064,.33884,-.62064,-.33884],[.28,-.18,.31565,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.404,.65366,.26969,.58033],[.06492,-.13375,.87618,-.67532,.4547,-.54152,-.20963],[.14386,-.09248,.77116,-.94059,.05564,.18944,.27625],[.30742,-.13735,.38566,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30196,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.404,.65366,.26969,.58033],[.06492,-.13375,.87618,-.67532,.4547,-.54152,-.20963],[.14386,-.09248,.77116,-.94059,.05564,.18944,.27625],[.30742,-.13735,.38566,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30196,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40589,.65453,.26756,.57901],[.06807,-.13577,.87535,-.67451,.45264,-.54325,-.21221],[.14634,-.09407,.76999,-.9413,.05458,.18585,.27646],[.30742,-.13735,.38327,-.62064,.33884,-.62064,-.33884],[.28,-.18,.29957,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.45241,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.45241,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.4061,.65463,.26733,.57886],[.06842,-.136,.87525,-.67442,.4524,-.54344,-.21249],[.14661,-.09425,.76986,-.94138,.05447,.18545,.27649],[.30742,-.13735,.383,-.62064,.33884,-.62064,-.33884],[.28,-.18,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40608,.65462,.26734,.57887],[.0684,-.13598,.87526,-.67443,.45242,-.54343,-.21247],[.14659,-.09424,.76987,-.94138,.05447,.18547,.27648],[.30742,-.13735,.38302,-.62064,.33884,-.62064,-.33884],[.28,-.18,.29932,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40608,.65462,.26734,.57887],[.0684,-.13598,.87526,-.67443,.45242,-.54343,-.21247],[.14659,-.09424,.76987,-.94138,.05447,.18547,.27648],[.30742,-.13735,.38302,-.62064,.33884,-.62064,-.33884],[.28,-.18,.29932,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40556,.65438,.26794,.57924],[.06752,-.13542,.8755,-.67466,.453,-.54295,-.21176],[.1459,-.09379,.7702,-.94118,.05477,.18647,.27643],[.30742,-.13735,.38368,-.62064,.33884,-.62064,-.33884],[.28,-.18,.29998,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40556,.65438,.26794,.57924],[.06752,-.13542,.8755,-.67466,.453,-.54295,-.21176],[.1459,-.09379,.7702,-.94118,.05477,.18647,.27643],[.30742,-.13735,.38368,-.62064,.33884,-.62064,-.33884],[.28,-.18,.29998,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40556,.65438,.26794,.57924],[.06752,-.13542,.8755,-.67466,.453,-.54295,-.21176],[.1459,-.09379,.7702,-.94118,.05477,.18647,.27643],[.30742,-.13735,.38368,-.62064,.33884,-.62064,-.33884],[.28,-.18,.29998,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40403,.65367,.26967,.58031],[.06496,-.13377,.87617,-.67531,.45468,-.54154,-.20966],[.14389,-.0925,.77115,-.9406,.05562,.18939,.27625],[.30742,-.13735,.38563,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30193,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.40403,.65367,.26967,.58031],[.06496,-.13377,.87617,-.67531,.45468,-.54154,-.20966],[.14389,-.0925,.77115,-.9406,.05562,.18939,.27625],[.30742,-.13735,.38563,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30193,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39781,.65075,.27663,.58459],[.05458,-.1271,.87875,-.6779,.46148,-.53575,-.20111],[.13574,-.08726,.77488,-.93813,.05911,.20126,.27553],[.30742,-.13735,.39357,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30987,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39781,.65075,.27663,.58459],[.05458,-.1271,.87875,-.6779,.46148,-.53575,-.20111],[.13574,-.08726,.77488,-.93813,.05911,.20126,.27553],[.30742,-.13735,.39357,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30987,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.39781,.65075,.27663,.58459],[.05458,-.1271,.87875,-.6779,.46148,-.53575,-.20111],[.13574,-.08726,.77488,-.93813,.05911,.20126,.27553],[.30742,-.13735,.39357,-.62064,.33884,-.62064,-.33884],[.28,-.18,.30987,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.38693,.64552,.28862,.59185],[.03651,-.11548,.8826,-.68223,.47335,-.5253,-.1859],[.12153,-.07813,.78092,-.93339,.06526,.2222,.27414],[.30742,-.13735,.40766,-.62064,.33884,-.62064,-.33884],[.28,-.18,.32396,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.38693,.64552,.28862,.59185],[.03651,-.11548,.8826,-.68223,.47335,-.5253,-.1859],[.12153,-.07813,.78092,-.93339,.06526,.2222,.27414],[.30742,-.13735,.40766,-.62064,.33884,-.62064,-.33884],[.28,-.18,.32396,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.38693,.64552,.28862,.59185],[.03651,-.11548,.8826,-.68223,.47335,-.5253,-.1859],[.12153,-.07813,.78092,-.93339,.06526,.2222,.27414],[.30742,-.13735,.40766,-.62064,.33884,-.62064,-.33884],[.28,-.18,.32396,-1,-0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.37791,.64107,.29837,.59765],[.02162,-.10591,.88515,-.68561,.48316,-.5163,-.17303],[.10983,-.07061,.78547,-.92904,.07041,.23972,.27286],[.30742,-.13735,.41957,-.62064,.33884,-.62064,-.33884],[.28,-.18,.33587,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.37791,.64107,.29837,.59765],[.02162,-.10591,.88515,-.68561,.48316,-.5163,-.17303],[.10983,-.07061,.78547,-.92904,.07041,.23972,.27286],[.30742,-.13735,.41957,-.62064,.33884,-.62064,-.33884],[.28,-.18,.33587,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.36227,.63311,.31491,.60726],[-.00401,-.08943,.88828,-.691,.50011,-.49989,-.15006],[.08969,-.05766,.7925,-.92053,.07947,.27058,.27036],[.30742,-.13735,.4409,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3572,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.36227,.63311,.31491,.60726],[-.00401,-.08943,.88828,-.691,.50011,-.49989,-.15006],[.08969,-.05766,.7925,-.92053,.07947,.27058,.27036],[.30742,-.13735,.4409,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3572,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95947,-.2818,0],[-.05467,-.08504,.3,-.36227,.63311,.31491,.60726],[-.00401,-.08943,.88828,-.691,.50011,-.49989,-.15006],[.08969,-.05766,.7925,-.92053,.07947,.27058,.27036],[.30742,-.13735,.4409,-.62064,.33884,-.62064,-.33884],[.28,-.18,.3572,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95955,-.28155,0],[-.05463,-.08507,.3,-.34057,.62141,.33742,.61969],[-.0393,-.06675,.88999,-.69745,.52396,-.47483,-.11644],[.06197,-.0398,.80065,-.90634,.09245,.31507,.26594],[.3076,-.13727,.47271,-.62055,.339,-.62055,-.339],[.2802,-.17993,.38901,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95955,-.28155,0],[-.05463,-.08507,.3,-.34057,.62141,.33742,.61969],[-.0393,-.06675,.88999,-.69745,.52396,-.47483,-.11644],[.06197,-.0398,.80065,-.90634,.09245,.31507,.26594],[.3076,-.13727,.47271,-.62055,.339,-.62055,-.339],[.2802,-.17993,.38901,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.95955,-.28155,0],[-.05463,-.08507,.3,-.34057,.62141,.33742,.61969],[-.0393,-.06675,.88999,-.69745,.52396,-.47483,-.11644],[.06197,-.0398,.80065,-.90634,.09245,.31507,.26594],[.3076,-.13727,.47271,-.62055,.339,-.62055,-.339],[.2802,-.17993,.38901,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96091,-.27686,0],[-.05379,-.0856,.3,-.33036,.61236,.35357,.62519],[-.05992,-.05376,.88959,-.70054,.54197,-.45416,-.09617],[.04607,-.02895,.80523,-.89642,.09971,.34609,.25828],[.31094,-.13551,.49561,-.61888,.34203,-.61888,-.34203],[.28396,-.17844,.41191,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96091,-.27686,0],[-.05379,-.0856,.3,-.33036,.61236,.35357,.62519],[-.05992,-.05376,.88959,-.70054,.54197,-.45416,-.09617],[.04607,-.02895,.80523,-.89642,.09971,.34609,.25828],[.31094,-.13551,.49561,-.61888,.34203,-.61888,-.34203],[.28396,-.17844,.41191,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96454,-.26395,0],[-.05148,-.08701,.3,-.33033,.60265,.36989,.62521],[-.0721,-.04728,.88878,-.70194,.56067,-.43086,-.08534],[.03726,-.02205,.80898,-.88941,.10213,.37321,.24339],[.31985,-.13033,.51607,-.61424,.35029,-.61424,-.35029],[.29404,-.17396,.43237,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.96454,-.26395,0],[-.05148,-.08701,.3,-.33033,.60265,.36989,.62521],[-.0721,-.04728,.88878,-.70194,.56067,-.43086,-.08534],[.03726,-.02205,.80898,-.88941,.10213,.37321,.24339],[.31985,-.13033,.51607,-.61424,.35029,-.61424,-.35029],[.29404,-.17396,.43237,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.97007,-.24283,0],[-.04763,-.08918,.3,-.34143,.59289,.38534,.61922],[-.07412,-.04816,.88845,-.70181,.57833,-.40686,-.08641],[.03683,-.01967,.81202,-.8867,.09849,.39343,.22196],[.33416,-.121,.53147,-.60645,.36362,-.60645,-.36362],[.31027,-.16572,.44777,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.97007,-.24283,0],[-.04763,-.08918,.3,-.34143,.59289,.38534,.61922],[-.07412,-.04816,.88845,-.70181,.57833,-.40686,-.08641],[.03683,-.01967,.81202,-.8867,.09849,.39343,.22196],[.33416,-.121,.53147,-.60645,.36362,-.60645,-.36362],[.31027,-.16572,.44777,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.97654,-.21535,0],[-.04252,-.09172,.3,-.36224,.58406,.39859,.60727],[-.06519,-.05509,.8889,-.70003,.59312,-.38498,-.09981],[.04524,-.02097,.81403,-.88897,.08913,.40418,.19604],[.3524,-.10748,.53917,-.59594,.38059,-.59594,-.38059],[.33107,-.15348,.45547,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.97654,-.21535,0],[-.04252,-.09172,.3,-.36224,.58406,.39859,.60727],[-.06519,-.05509,.8889,-.70003,.59312,-.38498,-.09981],[.04524,-.02097,.81403,-.88897,.08913,.40418,.19604],[.3524,-.10748,.53917,-.59594,.38059,-.59594,-.38059],[.33107,-.15348,.45547,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.97654,-.21535,0],[-.04252,-.09172,.3,-.36224,.58406,.39859,.60727],[-.06519,-.05509,.8889,-.70003,.59312,-.38498,-.09981],[.04524,-.02097,.81403,-.88897,.08913,.40418,.19604],[.3524,-.10748,.53917,-.59594,.38059,-.59594,-.38059],[.33107,-.15348,.45547,-1,0,0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98084,-.19483,0],[-.03864,-.09342,.3,-.37963,.57881,.40617,.59656],[-.05419,-.06134,.8894,-.69786,.60132,-.37205,-.11398],[.0548,-.02266,.81464,-.8926,.08076,.40658,.17731],[.36567,-.09637,.54022,-.58783,.393,-.58783,-.393],[.34629,-.14322,.45652,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98084,-.19483,0],[-.03864,-.09342,.3,-.37963,.57881,.40617,.59656],[-.05419,-.06134,.8894,-.69786,.60132,-.37205,-.11398],[.0548,-.02266,.81464,-.8926,.08076,.40658,.17731],[.36567,-.09637,.54022,-.58783,.393,-.58783,-.393],[.34629,-.14322,.45652,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98661,-.16313,0],[-.03254,-.09572,.3,-.4063,.57096,.41714,.57872],[-.03544,-.0697,.8899,-.69375,.61279,-.35283,-.13681],[.07075,-.02405,.81504,-.89809,.06753,.40845,.14849],[.38542,-.07748,.54025,-.57487,.41174,-.57487,-.41174],[.3691,-.12549,.45655,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.98661,-.16313,0],[-.03254,-.09572,.3,-.4063,.57096,.41714,.57872],[-.03544,-.0697,.8899,-.69375,.61279,-.35283,-.13681],[.07075,-.02405,.81504,-.89809,.06753,.40845,.14849],[.38542,-.07748,.54025,-.57487,.41174,-.57487,-.41174],[.3691,-.12549,.45655,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99164,-.129,0],[-.02587,-.09774,.3,-.43421,.56254,.42843,.55809],[-.01392,-.07638,.88997,-.68837,.6241,-.33241,-.16168],[.08866,-.02346,.81486,-.90328,.05323,.40919,.11751],[.40547,-.05486,.53914,-.56032,.43132,-.56032,-.43132],[.3925,-.10388,.45544,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99164,-.129,0],[-.02587,-.09774,.3,-.43421,.56254,.42843,.55809],[-.01392,-.07638,.88997,-.68837,.6241,-.33241,-.16168],[.08866,-.02346,.81486,-.90328,.05323,.40919,.11751],[.40547,-.05486,.53914,-.56032,.43132,-.56032,-.43132],[.3925,-.10388,.45544,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99449,-.10481,0],[-.02108,-.09888,.3,-.45539,.55816,.43412,.54094],[.00619,-.08046,.88956,-.68286,.6296,-.32188,-.18356],[.10495,-.02237,.81316,-.90895,.04253,.40351,.09579],[.41881,-.03743,.53272,-.54965,.44484,-.54965,-.44484],[.40824,-.08701,.44902,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99449,-.10481,0],[-.02108,-.09888,.3,-.45539,.55816,.43412,.54094],[.00619,-.08046,.88956,-.68286,.6296,-.32188,-.18356],[.10495,-.02237,.81316,-.90895,.04253,.40351,.09579],[.41881,-.03743,.53272,-.54965,.44484,-.54965,-.44484],[.40824,-.08701,.44902,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99648,-.08385,0],[-.01689,-.09968,.3,-.4773,.55777,.43462,.52171],[.033,-.0841,.88816,-.67497,.63026,-.32059,-.21076],[.1263,-.02141,.8086,-.91829,.03256,.38693,.07727],[.42978,-.02142,.51658,-.54016,.45632,-.54016,-.45632],[.42131,-.07141,.43288,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99648,-.08385,0],[-.01689,-.09968,.3,-.4773,.55777,.43462,.52171],[.033,-.0841,.88816,-.67497,.63026,-.32059,-.21076],[.1263,-.02141,.8086,-.91829,.03256,.38693,.07727],[.42978,-.02142,.51658,-.54016,.45632,-.54016,-.45632],[.42131,-.07141,.43288,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99648,-.08385,0],[-.01689,-.09968,.3,-.4773,.55777,.43462,.52171],[.033,-.0841,.88816,-.67497,.63026,-.32059,-.21076],[.1263,-.02141,.8086,-.91829,.03256,.38693,.07727],[.42978,-.02142,.51658,-.54016,.45632,-.54016,-.45632],[.42131,-.07141,.43288,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99756,-.0698,0],[-.01408,-.10011,.3,-.50282,.56715,.4223,.49717],[.07711,-.08901,.88329,-.66115,.61978,-.3404,-.25077],[.16107,-.02265,.79661,-.93605,.02413,.34488,.0655],[.43676,-.01022,.47846,-.53368,.46388,-.53368,-.46388],[.4297,-.06043,.39476,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99756,-.0698,0],[-.01408,-.10011,.3,-.50282,.56715,.4223,.49717],[.07711,-.08901,.88329,-.66115,.61978,-.3404,-.25077],[.16107,-.02265,.79661,-.93605,.02413,.34488,.0655],[.43676,-.01022,.47846,-.53368,.46388,-.53368,-.46388],[.4297,-.06043,.39476,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99756,-.0698,0],[-.01408,-.10011,.3,-.50282,.56715,.4223,.49717],[.07711,-.08901,.88329,-.66115,.61978,-.3404,-.25077],[.16107,-.02265,.79661,-.93605,.02413,.34488,.0655],[.43676,-.01022,.47846,-.53368,.46388,-.53368,-.46388],[.4297,-.06043,.39476,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99756,-.0698,0],[-.01408,-.10011,.3,-.50282,.56715,.4223,.49717],[.07711,-.08901,.88329,-.66115,.61978,-.3404,-.25077],[.16107,-.02265,.79661,-.93605,.02413,.34488,.0655],[.43676,-.01022,.47846,-.53368,.46388,-.53368,-.46388],[.4297,-.06043,.39476,-1,-0,-0,0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.52487,.58531,.39675,.47383],[.12864,-.0961,.87298,-.64452,.59814,-.37713,-.29085],[.20156,-.02813,.77798,-.95532,.01995,.28735,.06633],[.43701,-.00979,.42926,-.53343,.46417,-.53343,-.46417],[.43,-.06,.34556,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.52487,.58531,.39675,.47383],[.12864,-.0961,.87298,-.64452,.59814,-.37713,-.29085],[.20156,-.02813,.77798,-.95532,.01995,.28735,.06633],[.43701,-.00979,.42926,-.53343,.46417,-.53343,-.46417],[.43,-.06,.34556,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.53712,.59552,.38125,.45989],[.15821,-.10023,.86481,-.63459,.58539,-.39663,-.31193],[.22481,-.03137,.76588,-.96427,.01775,.25571,.06695],[.43701,-.00979,.40272,-.53343,.46417,-.53343,-.46417],[.43,-.06,.31902,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.53712,.59552,.38125,.45989],[.15821,-.10023,.86481,-.63459,.58539,-.39663,-.31193],[.22481,-.03137,.76588,-.96427,.01775,.25571,.06695],[.43701,-.00979,.40272,-.53343,.46417,-.53343,-.46417],[.43,-.06,.31902,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54225,.59977,.37454,.45383],[.17074,-.10197,.86084,-.63029,.57995,-.40454,-.32051],[.23465,-.03274,.76041,-.96765,.01684,.2426,.06719],[.43701,-.00979,.39176,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30806,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54225,.59977,.37454,.45383],[.17074,-.10197,.86084,-.63029,.57995,-.40454,-.32051],[.23465,-.03274,.76041,-.96765,.01684,.2426,.06719],[.43701,-.00979,.39176,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30806,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54564,.60256,.37004,.44976],[.17904,-.10313,.85803,-.62742,.57633,-.40968,-.32611],[.24118,-.03365,.75666,-.96977,.01625,.23398,.06733],[.43701,-.00979,.38456,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30086,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54564,.60256,.37004,.44976],[.17904,-.10313,.85803,-.62742,.57633,-.40968,-.32611],[.24118,-.03365,.75666,-.96977,.01625,.23398,.06733],[.43701,-.00979,.38456,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30086,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54634,.60313,.36909,.4489],[.18077,-.10337,.85743,-.62682,.57558,-.41075,-.32726],[.24253,-.03384,.75587,-.9702,.01612,.23219,.06736],[.43701,-.00979,.38307,-.53343,.46417,-.53343,-.46417],[.43,-.06,.29937,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54634,.60313,.36909,.4489],[.18077,-.10337,.85743,-.62682,.57558,-.41075,-.32726],[.24253,-.03384,.75587,-.9702,.01612,.23219,.06736],[.43701,-.00979,.38307,-.53343,.46417,-.53343,-.46417],[.43,-.06,.29937,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.4108,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.41079,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.41079,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54637,.60316,.36905,.44886],[.18085,-.10338,.8574,-.62679,.57554,-.41079,-.32732],[.2426,-.03385,.75583,-.97022,.01612,.23211,.06736],[.43701,-.00979,.383,-.53343,.46417,-.53343,-.46417],[.43,-.06,.2993,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.5456,.60252,.37009,.44981],[.17894,-.10312,.85807,-.62745,.57638,-.40962,-.32604],[.2411,-.03364,.75671,-.96975,.01625,.23408,.06733],[.43701,-.00979,.38465,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30095,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.5456,.60252,.37009,.44981],[.17894,-.10312,.85807,-.62745,.57638,-.40962,-.32604],[.2411,-.03364,.75671,-.96975,.01625,.23408,.06733],[.43701,-.00979,.38465,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30095,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54248,.59996,.37423,.45355],[.1713,-.10205,.86065,-.6301,.57971,-.4049,-.3209],[.2351,-.0328,.76016,-.9678,.0168,.242,.0672],[.43701,-.00979,.39127,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30757,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54248,.59996,.37423,.45355],[.1713,-.10205,.86065,-.6301,.57971,-.4049,-.3209],[.2351,-.0328,.76016,-.9678,.0168,.242,.0672],[.43701,-.00979,.39127,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30757,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.54248,.59996,.37423,.45355],[.1713,-.10205,.86065,-.6301,.57971,-.4049,-.3209],[.2351,-.0328,.76016,-.9678,.0168,.242,.0672],[.43701,-.00979,.39127,-.53343,.46417,-.53343,-.46417],[.43,-.06,.30757,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.53844,.59662,.37953,.45834],[.16144,-.10068,.86382,-.63349,.58399,-.39869,-.31416],[.22734,-.03172,.76449,-.96516,.01752,.25232,.06701],[.43701,-.00979,.39989,-.53343,.46417,-.53343,-.46417],[.43,-.06,.31619,-1,-0,-0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.52967,.58932,.39077,.46846],[.14016,-.09771,.87,-.64069,.59319,-.38487,-.2992],[.21062,-.02939,.7734,-.95897,.01909,.2749,.06658],[.43701,-.00979,.41879,-.53343,.46417,-.53343,-.46417],[.43,-.06,.33509,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.52967,.58932,.39077,.46846],[.14016,-.09771,.87,-.64069,.59319,-.38487,-.2992],[.21062,-.02939,.7734,-.95897,.01909,.2749,.06658],[.43701,-.00979,.41879,-.53343,.46417,-.53343,-.46417],[.43,-.06,.33509,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.51337,.57564,.41065,.48626],[.1013,-.09228,.87906,-.65344,.60983,-.35792,-.27021],[.18008,-.02513,.78825,-.9457,.02205,.31756,.06566],[.43701,-.00979,.45488,-.53343,.46417,-.53343,-.46417],[.43,-.06,.37118,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.9976,-.06926,0],[-.01397,-.10013,.3,-.51337,.57564,.41065,.48626],[.1013,-.09228,.87906,-.65344,.60983,-.35792,-.27021],[.18008,-.02513,.78825,-.9457,.02205,.31756,.06566],[.43701,-.00979,.45488,-.53343,.46417,-.53343,-.46417],[.43,-.06,.37118,-1,-0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99763,-.0688,0],[-.01388,-.10014,.3,-.5043,.56757,.42174,.49567],[.07958,-.08917,.88293,-.66027,.61928,-.34131,-.25306],[.16298,-.02259,.79589,-.93696,.02363,.34259,.06462],[.43708,-.00939,.4764,-.53322,.46441,-.53322,-.46441],[.43012,-.05961,.3927,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99763,-.0688,0],[-.01388,-.10014,.3,-.5043,.56757,.42174,.49567],[.07958,-.08917,.88293,-.66027,.61928,-.34131,-.25306],[.16298,-.02259,.79589,-.93696,.02363,.34259,.06462],[.43708,-.00939,.4764,-.53322,.46441,-.53322,-.46441],[.43012,-.05961,.3927,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99825,-.05922,0],[-.01195,-.10039,.3,-.49697,.55295,.44073,.50302],[.05307,-.08427,.88666,-.66711,.63471,-.31167,-.23445],[.14147,-.01684,.8054,-.92397,.02242,.37785,.05481],[.43838,-.00114,.50711,-.52873,.46951,-.52873,-.46951],[.43238,-.05148,.42341,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99825,-.05922,0],[-.01195,-.10039,.3,-.49697,.55295,.44073,.50302],[.05307,-.08427,.88666,-.66711,.63471,-.31167,-.23445],[.14147,-.01684,.8054,-.92397,.02242,.37785,.05481],[.43838,-.00114,.50711,-.52873,.46951,-.52873,-.46951],[.43238,-.05148,.42341,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99825,-.05922,0],[-.01195,-.10039,.3,-.49697,.55295,.44073,.50302],[.05307,-.08427,.88666,-.66711,.63471,-.31167,-.23445],[.14147,-.01684,.8054,-.92397,.02242,.37785,.05481],[.43838,-.00114,.50711,-.52873,.46951,-.52873,-.46951],[.43238,-.05148,.42341,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99935,-.036,0],[-.00728,-.10084,.3,-.50162,.53618,.46099,.49837],[.04059,-.08053,.88818,-.66772,.64924,-.28015,-.23271],[.12984,-.00937,.81115,-.91491,.01448,.40205,.03296],[.44068,.01904,.5284,-.51768,.48167,-.51768,-.48167],[.43703,-.03153,.4447,-1,0,0,-0]],[[0,0,0,1,0,0,0],[0,0,.1845,0,.99935,-.036,0],[-.00728,-.10084,.3,-.50162,.53618,.46099,.49837],[.04059,-.08053,.88818,-.66772,.64924,-.28015,-.23271],[.12984,-.00937,.81115,-.91491,.01448,.40205,.03296],[.44068,.01904,.5284,-.51768,.48167,-.51768,-.48167],[.43703,-.03153,.4447,-1,0,0,-0]]]};var ns=1920,is=1080,rs=12054499,rh=16723261,Qc=16734735,Fo=["base_link","link_1","link_2","link_3","link_4","link_5","link_6"],Xo=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ae=(i,t,e)=>{let n=Xo((e-i)/(t-i));return n*n*n*(n*(6*n-15)+10)},De=(i,t,e)=>i+(t-i)*e,Sn=i=>new U(...i),Zp=document.getElementById("three"),bn=new sa({canvas:Zp,antialias:!0,preserveDrawingBuffer:!0});bn.setPixelRatio(1);bn.setSize(ns,is,!1);bn.setClearColor(0,1);bn.shadowMap.enabled=!0;bn.shadowMap.type=fr;bn.toneMapping=i0;var ke=new yi,yn=new Fe(36,ns/is,.02,20);yn.up.set(0,0,1);ke.add(new Fi(16777215,2763306,1.05));var T0=new qn(16777215,2.3);T0.position.set(1.5,1.2,2.2);T0.target.position.set(.3,.2,.1);T0.castShadow=!0;T0.shadow.mapSize.set(2048,2048);Object.assign(T0.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:.4,far:6});T0.shadow.bias=-6e-4;T0.shadow.normalBias=.004;T0.shadow.radius=4;ke.add(T0,T0.target);var ah=new qn(16777215,1.2);ah.position.set(-1.6,-1.2,1.4);ke.add(ah);var k0=(i,t={})=>new Di({color:i,roughness:.62,metalness:0,...t}),si=(i,t={})=>new Wn({color:i,...t}),we=(i,t,e,n)=>{let s=new Te(t,e);return n&&s.position.set(...n),i.add(s),s},Jp=we(ke,new fn(2.6,2.6),k0(1118481,{roughness:.95}),[.4,.2,-.001]);Jp.receiveShadow=!0;{let i=[];for(let e=-13;e<=13;e++)i.push(.4-1.3,.2+e*.1,6e-4,.4+1.3,.2+e*.1,6e-4,.4+e*.1,.2-1.3,6e-4,.4+e*.1,.2+1.3,6e-4);let t=new me;t.setAttribute("position",new Yt(i,3)),ke.add(new un(t,new hn({color:2829099})))}var jc=async i=>{let t=await(await fetch("assets/robot/"+i+".bin")).arrayBuffer(),e=new Float32Array(t),n=e.length/2,s=new me;return s.setAttribute("position",new Ve(e.slice(0,n),3)),s.setAttribute("normal",new Ve(e.slice(n),3)),s},Lo=k0(16053232,{roughness:.5}),th=k0(Qc,{roughness:.48,emissive:Qc,emissiveIntensity:.3}),oh=k0(4936022,{roughness:.55}),eh=k0(1316118,{roughness:.5}),$p=k0(9277844,{roughness:.45}),Kp=si(1962106),ti=Fo.map(()=>{let i=new u0;return ke.add(i),i}),lh=!1,Qp=i=>{let t=0;for(;t<ie.t.length-2&&i>=ie.t[t+1];)t++;return t+Xo((i-ie.t[t])/(ie.t[t+1]-ie.t[t]))},jp=i=>{let t=Math.min(ie.frames.length-2,Math.floor(i)),e=i-t;ti.forEach((n,s)=>{let r=ie.frames[t][s],a=ie.frames[t+1][s];n.position.set(De(r[0],a[0],e),De(r[1],a[1],e),De(r[2],a[2],e)),n.quaternion.set(r[4],r[5],r[6],r[3]).slerp(new n0(a[4],a[5],a[6],a[3]),e)})},ni=ie.box.x,ii=ie.box.y,[ei,Mn,E0]=ie.box.half,ca=k0(16777215,{transparent:!0}),Oo=k0(9079434,{transparent:!0}),ss=new u0;ke.add(ss);{let i=we(ss,new ji(2*ei,2*Mn,2*E0,4,.004),ca,[0,0,E0]),t=we(ss,new He(.034,2*Mn+.001,2*E0+.001),Oo,[0,0,E0]);for(let e of[i,t])e.castShadow=e.receiveShadow=!0}var Bo=(i,t,e,n)=>[[-ei,-Mn],[ei,-Mn],[ei,Mn],[-ei,Mn]].map(([s,r])=>[ni+i+s*Math.cos(e)-r*Math.sin(e),ii+t+s*Math.sin(e)+r*Math.cos(e),n]),ch=(i,t)=>new hn({color:i,transparent:!0,opacity:t,depthWrite:!1}),hh=i=>{let t=new me;return t.setAttribute("position",new Yt(i,3)),t},zo=i=>i.flatMap((t,e)=>[...t,...i[(e+1)%4]]),uh=new un(hh(zo(Bo(0,0,0,.002))),ch(16777215,1));ke.add(uh);var dh=new Ot(rs),ha=new Ot(rh),fh=(i,t)=>{let e=[];for(let[s,r,a]of i){let o=Bo(s,r,a,2*E0),c=Bo(s,r,a,.002);e.push(...zo(o),...zo(c)),o.forEach((l,u)=>e.push(...l,...c[u]))}let n=new un(hh(e),ch(t?rh:rs,.1));return n.renderOrder=t?6:5,n.frustumCulled=!1,ke.add(n),n},ko=ie.tries.length,as=ie.tries.map(i=>i[3]<=0),Go=[0];as.forEach((i,t)=>Go.push(Go[t]+i));var Do=fh(ie.tries.filter((i,t)=>!as[t]),0),No=fh(ie.tries.filter((i,t)=>as[t]),1),nh=24,en=new Ai(new Xn(.0021,20),si(16777215,{transparent:!0,depthTest:!1}),ko);en.renderOrder=12;en.frustumCulled=!1;ke.add(en);{let i=new pe;ie.tries.forEach(([t,e],n)=>{i.position.set(ni+t,ii+e,2*E0+.002),i.updateMatrix(),en.setMatrixAt(n,i.matrix),en.setColorAt(n,as[n]?ha:dh)})}var Vo=si(16777215,{transparent:!0,opacity:.3,depthWrite:!1}),es=we(ke,new He(2*ei,2*Mn,2*E0),Vo);es.renderOrder=8;var Ho=ie.say/100,ua=we(ke,new Pi(Ho-9e-4,Ho+9e-4,96),si(rs,{transparent:!0,depthTest:!1}),[ni,ii,2*E0+.003]),Wo=we(ke,new Xn(Ho,96),si(rs,{transparent:!0,depthTest:!1}),[ni,ii,2*E0+.0025]);ua.renderOrder=14;Wo.renderOrder=11;var t3=(i,t,e,n=.0022)=>{let s=new u0,r=si(e,{depthTest:!1,transparent:!0}),a=we(s,new dn(n,n,i.distanceTo(t),12),r);a.renderOrder=15;for(let o of[-1,1])we(s,new Li(n*1.9,16,12),r,[0,o*i.distanceTo(t)/2,0]).renderOrder=15;return s.position.copy(i).lerp(t,.5),s.quaternion.setFromUnitVectors(new U(0,1,0),t.clone().sub(i).normalize()),ke.add(s),s.m=r,s},ph=Sn(ie.near.p),mh=Sn(ie.near.q),ih=t3(ph,mh,rs),It=window.FILM,vn=ie.t[ie.near.frame],Uo=ie.t[ie.hit],la=[[0,[1.7,1.3,.86],[.27,.13,.49],38,400],[.5,[1.66,1.2,.8],[.27,.13,.47],38,400],[1.95,[1.44,.16,.38],[.38,.24,.24],34,380],[3.4,[1.4,.18,.38],[.38,.25,.24],34,380],[4.6,[1.66,.16,.62],[.33,.2,.27],37,390],[It.hit,[1.4,.14,.42],[.4,.27,.24],31,390],[It.three-.2,[1.42,.12,.44],[.4,.27,.24],31,390],[It.three+1.1,[1.02,.3,1.1],[.42,.36,.22],33,390],[It.eighty-.2,[.82,.37,1.04],[.43,.385,.28],26,400],[It.eighty+1.2,[.8,.38,1.02],[.43,.385,.28],26,400],[It.safe+1.2,[.66,.39,.98],[.43,.392,.3],15.5,450],[It.every-.2,[.65,.39,.98],[.43,.392,.3],15.5,450],[It.every+1.6,[1.02,.32,1.04],[.42,.36,.22],33,520],[It.end+.3,[1.1,.28,.98],[.4,.32,.22],34,500],[30,[1.2,.25,.95],[.4,.3,.22],34,500]],sh=i=>document.getElementById(i),e3=[...document.querySelectorAll("[data-at]")].map(i=>({e:i,v:ph.clone().lerp(mh,.5)})),n3=i=>i<It.near?vn-(It.near-i)*.95:i<It.go?i<3.15?De(vn,vn+.02,0):De(vn,vn-1.45,Ae(3.3,It.go-.35,i)):i<It.hit?De(vn-1.45,Uo,Math.pow((i-It.go)/(It.hit-It.go),1.25)):i<It.three?Uo:De(Uo,vn,Ae(It.three,It.three+.5,i));function qo(i){if(!lh)return;let t=0;for(;t<la.length-2&&i>=la[t+1][0];)t++;let e=la[t],n=la[t+1],s=Ae(e[0],n[0],i);yn.position.set(...e[1]).lerp(Sn(n[1]),s),yn.fov=De(e[3],n[3],s);let r=i-It.hit,a=r>0&&r<.5?Math.exp(-r*9)*Math.sin(r*70)*14:0;yn.setViewOffset(ns,is,-De(e[4],n[4],s)+a,a*.6,ns,is),yn.lookAt(Sn(e[2]).lerp(Sn(n[2]),s)),jp(Qp(n3(i)));let o=Ae(It.move,It.move+.55,i)*(1-Ae(It.three,It.three+.5,i)),c=r>0&&r<.6?Math.exp(-r*10)*Math.sin(r*60)*.004:0;ss.position.set(ni,ii-.03*o+c,0);let l=Ae(It.hit-.02,It.hit+.06,i)*(1-Ae(It.three-.1,It.three+.4,i));ca.color.set(16777215).lerp(ha,l*.9),oh.color.set(4936022).lerp(ha,l*.55);let u=Ae(It.three+.1,It.three+.7,i);ca.opacity=Oo.opacity=De(1,.16,u),ca.depthWrite=Oo.depthWrite=u<.5,ss.children.forEach(S=>S.castShadow=u<.5),uh.material.opacity=Ae(It.move-.1,It.move+.2,i)*(1-u);let m=Xo((i-It.try0)/(It.try1-It.try0)),f=Math.min(ko,Math.floor(ko*Math.pow(m,1.9)+(m>0?1:0))),p=Go[f],_=f-p,M=1-Ae(It.every+.2,It.every+1,i)*.35;Do.geometry.setDrawRange(0,_*nh),No.geometry.setDrawRange(0,p*nh);let d=Ae(It.eighty-.1,It.eighty+.15,i)*(1-Ae(It.safe-.1,It.safe+.5,i)),h=Ae(It.safe,It.safe+.9,i)*(1-Ae(It.every,It.every+1,i));if(Do.visible=_>0,No.visible=p>0,Do.material.opacity=De(.13,.04,Math.max(d,h))*M,No.material.opacity=De(De(.16,.34,d),.05,h)*M,en.count=f,en.visible=f>0,en.material.opacity=De(1,.85,d),es.visible=m>0&&m<1,es.visible){let[S,w,E]=ie.tries[f-1];es.position.set(ni+S,ii+w,E0),es.rotation.z=E,Vo.color.copy(as[f-1]?ha:dh),Vo.opacity=De(.5,.22,m)}let y=Ae(It.safe+.5,It.safe+1.2,i);ua.visible=Wo.visible=y>.01,ua.material.opacity=y,Wo.material.opacity=y*.22,ua.scale.setScalar(De(2.2,1,y));let A=Ae(1.95,2.2,i)*(1-Ae(3.1,3.3,i));ih.visible=A>.01,ih.m.opacity=A,sh("n1").textContent=f,sh("n2").textContent=p,bn.render(ke,yn);for(let S of e3){let w=S.v.clone().project(yn);S.e.style.left=((w.x*.5+.5)*ns).toFixed(1)+"px",S.e.style.top=((-w.y*.5+.5)*is).toFixed(1)+"px"}}window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.robot=(async()=>{let t=(await Promise.all(Fo.map(jc))).map((u,m)=>{let f=we(ti[m],u,m===6?oh:Lo);return f.castShadow=f.receiveShadow=!0,f});for(let u of[1,3,5]){let m=we(ti[u],await jc(Fo[u]+"_cap"),th);m.castShadow=m.receiveShadow=!0}let e=ti[6],n=u=>(u.castShadow=u.receiveShadow=!0,u);for(let u=0;u<6;u++){let m=we(e,new dn(.0687,.0687,.011,24,1,!0,u*Math.PI/3+.06,Math.PI/3-.12),Kp,[0,0,-.017]);m.rotation.x=Math.PI/2}let s=-.0943,r=n(we(e,new dn(.037,.037,.037,40),eh,[0,0,s-.0185]));r.rotation.x=Math.PI/2,n(we(e,new ji(.072,.062,.087,5,.009),Lo,[0,0,s-.0805]));for(let u of[-1,1])we(e,new He(.044,.001,.003),eh,[0,u*.0312,s-.104]),n(we(e,new He(.016,.022,.045),$p,[u*.018,0,s-.1465])),n(we(e,new He(.008,.0225,.026),th,[u*.0065,0,s-.156]));await document.fonts.load('800 100px "Zalando Sans Expanded"'),await document.fonts.load('500 100px "Inter Tight"');let a=document.createElement("canvas");a.width=1024,a.height=512;let o=a.getContext("2d");o.textAlign="left",o.fillStyle="#ff5a0f",o.font='800 250px "Zalando Sans Expanded"',o.fillText("KUKA",60,240),o.fillStyle="#4b5156",o.font='500 150px "Inter Tight"',o.fillText("LBR iisy",150,430);let c=new Ri(a);c.colorSpace=Ue,c.anisotropy=8,ti[4].updateMatrixWorld(!0),((u,m,f)=>{let p=new Te(t[4].geometry,Lo);return p.updateMatrixWorld(),we(ti[4],new oa(p,Sn(u),new Ze(...m),Sn(f)),k0(16777215,{map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.3,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,depthWrite:!1}))})([0,.1,-.29],[-Math.PI/2,0,-Math.PI/2],[.21,.105,.12]),lh=!0,qo(window.__hfThreeTime||0)})();window.drawFilm=qo;window.addEventListener("hf-seek",i=>qo(i.detail.time));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
