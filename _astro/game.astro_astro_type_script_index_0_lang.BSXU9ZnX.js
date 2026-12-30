import{c as wd}from"./count.Bm9-uJrM.js";const N0="188",yd=0,Ic=1,Sd=2,Ta=1,Ed=2,_a=3,hs=0,mn=1,zn=2,Us=0,Aa=1,ho=2,Dc=3,kc=4,Td=5,Ls=100,Ad=101,Rd=102,Cd=103,Pd=104,Ld=200,Id=201,Dd=202,kd=203,Rf=204,Cf=205,Nd=206,Ud=207,Fd=208,Od=209,zd=210,Bd=211,Gd=212,Hd=213,Vd=214,Nl=0,Ul=1,Fl=2,za=3,Ol=4,zl=5,Bl=6,Gl=7,U0=0,Wd=1,Xd=2,Ti=0,Pf=1,Lf=2,If=3,Df=4,kf=5,Nf=6,Uf=7,Nc="attached",qd="detached",Ff=300,Hi=301,fs=302,Zr=303,Jr=304,Hl=1e3,yi=1001,Vl=1002,ke=1003,Wo=1004,Uc=1005,_n=1006,Yd=1007,Bs=1008,Rn=1009,Of=1010,zf=1011,Ba=1012,F0=1013,fi=1014,Cn=1015,ui=1016,O0=1017,z0=1018,Gs=1020,Bf=35902,Gf=35899,Hf=1021,Vf=1022,Zn=1023,Pi=1026,vi=1027,B0=1028,G0=1029,us=1030,H0=1031,V0=1033,Qr=33776,jr=33777,to=33778,eo=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,$l=36196,Kl=37492,Zl=37496,Jl=37488,Ql=37489,fo=37490,jl=37491,t0=37808,e0=37809,n0=37810,i0=37811,s0=37812,a0=37813,r0=37814,o0=37815,l0=37816,c0=37817,h0=37818,f0=37819,u0=37820,d0=37821,p0=36492,m0=36494,g0=36495,x0=36283,b0=36284,uo=36285,_0=36286,$d=3200,M0=0,Kd=1,zi="",Fn="srgb",po="srgb-linear",mo="linear",de="srgb",Xo=7680,Zd=519,Jd=512,Qd=513,jd=514,Wf=515,tp=516,ep=517,Xf=518,qf=519,np=35044,Ra=35048,Fc="300 es",Jn=2e3,Ga=2001;function ip(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){const i=go("canvas");return i.style.display="block",i}const Oc={};function zc(...i){const t="THREE."+i.shift();console.log(t,...i)}function Yf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Yf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Yf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Si(...i){const t=i.join(" ");t in Oc||(Oc[t]=!0,zt(...i))}function ap(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const rp={[Nl]:Nl,[Fl]:Bl,[Ol]:Ol,[za]:zl,[Ul]:Ul,[Bl]:Fl,[Gl]:Gl,[zl]:za};class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qo=Math.PI/180,v0=180/Math.PI;function qs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function op(i,t){return(i%t+t)%t}function Yo(i,t,e){return(1-e)*i+e*t}function w0(i){return Math.pow(2,Math.floor(Math.log2(i)))}function W0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=W0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=W0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}class Bt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=a[r+0],d=a[r+1],p=a[r+2],g=a[r+3];if(u!==g||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*g;m<0&&(f=-f,d=-d,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){const M=Math.acos(m),w=Math.sin(M);x=Math.sin(x*M)/w,o=Math.sin(o*M)/w,l=l*x+f*o,c=c*x+d*o,h=h*x+p*o,u=u*x+g*o}else{l=l*x+f*o,c=c*x+d*o,h=h*x+p*o,u=u*x+g*o;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[r],f=a[r+1],d=a[r+2],p=a[r+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(a/2),f=l(n/2),d=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $o=new U,Bc=new jn;class Ht{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=s[0],m=s[3],x=s[6],M=s[1],w=s[4],_=s[7],S=s[2],v=s[5],b=s[8];return a[0]=r*g+o*M+l*S,a[3]=r*m+o*w+l*v,a[6]=r*x+o*_+l*b,a[1]=c*g+h*M+u*S,a[4]=c*m+h*w+u*v,a[7]=c*x+h*_+u*b,a[2]=f*g+d*M+p*S,a[5]=f*m+d*w+p*v,a[8]=f*x+d*_+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,f=o*l-h*a,d=c*a-r*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*r)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*a-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(r*e-n*a)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ko=new Ht,Gc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){const i={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===de&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===de&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[po]:{primaries:t,whitePoint:n,transfer:mo,toXYZ:Gc,fromXYZ:Hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Gc,fromXYZ:Hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}const re=hp();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class fp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=go("canvas")),gs.width=t.width,gs.height=t.height;const s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=go("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ai(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let up=0;class X0{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Zo(s[r].image)):a.push(Zo(s[r]))}else a=Zo(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}let dp=0;const Jo=new U;class gn extends ps{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=yi,s=yi,a=_n,r=Bs,o=Zn,l=Rn,c=gn.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=qs(),this.name="",this.source=new X0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hl:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hl:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ff;gn.DEFAULT_ANISOTROPY=1;class me{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ie(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,_=(d+1)/2,S=(x+1)/2,v=(h+f)/4,b=(u+g)/4,E=(p+m)/4;return w>_&&w>S?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=v/n,a=b/n):_>S?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=v/s,a=E/s):S<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(S),n=b/a,s=E/a),this.set(n,s,a,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-g)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pp extends ps{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new gn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new X0(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends pp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $f extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mp extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Zt{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,c,h,u,f,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,h,u,f,d,p,g,m)}set(t,e,n,s,a,r,o,l,c,h,u,f,d,p,g,m){const x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=a,x[5]=r,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),a=1/xs.setFromMatrixColumn(t,1).length(),r=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,p=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=p+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f+g*o,e[4]=p*o-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-p,e[6]=g+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f-g*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*h,e[9]=g-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,p=o*h,g=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){const f=r*l,d=r*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,xp)}lookAt(t,e,n){const s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ii.crossVectors(n,Sn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ii.crossVectors(n,Sn)),Ii.normalize(),lr.crossVectors(Sn,Ii),s[0]=Ii.x,s[4]=lr.x,s[8]=Sn.x,s[1]=Ii.y,s[5]=lr.y,s[9]=Sn.y,s[2]=Ii.z,s[6]=lr.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],m=n[10],x=n[14],M=n[3],w=n[7],_=n[11],S=n[15],v=s[0],b=s[4],E=s[8],L=s[12],y=s[1],R=s[5],I=s[9],D=s[13],C=s[2],F=s[6],X=s[10],B=s[14],Y=s[3],$=s[7],tt=s[11],xt=s[15];return a[0]=r*v+o*y+l*C+c*Y,a[4]=r*b+o*R+l*F+c*$,a[8]=r*E+o*I+l*X+c*tt,a[12]=r*L+o*D+l*B+c*xt,a[1]=h*v+u*y+f*C+d*Y,a[5]=h*b+u*R+f*F+d*$,a[9]=h*E+u*I+f*X+d*tt,a[13]=h*L+u*D+f*B+d*xt,a[2]=p*v+g*y+m*C+x*Y,a[6]=p*b+g*R+m*F+x*$,a[10]=p*E+g*I+m*X+x*tt,a[14]=p*L+g*D+m*B+x*xt,a[3]=M*v+w*y+_*C+S*Y,a[7]=M*b+w*R+_*F+S*$,a[11]=M*E+w*I+_*X+S*tt,a[15]=M*L+w*D+_*B+S*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],m=t[11],x=t[15],M=l*d-c*f,w=o*d-c*u,_=o*f-l*u,S=r*d-c*h,v=r*f-l*h,b=r*u-o*h;return e*(g*M-m*w+x*_)-n*(p*M-m*S+x*v)+s*(p*w-g*S+x*b)-a*(p*_-g*v+m*b)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(a*h-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],m=t[14],x=t[15],M=e*o-n*r,w=e*l-s*r,_=e*c-a*r,S=n*l-s*o,v=n*c-a*o,b=s*c-a*l,E=h*g-u*p,L=h*m-f*p,y=h*x-d*p,R=u*m-f*g,I=u*x-d*g,D=f*x-d*m,C=M*D-w*I+_*R+S*y-v*L+b*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/C;return t[0]=(o*D-l*I+c*R)*F,t[1]=(s*I-n*D-a*R)*F,t[2]=(g*b-m*v+x*S)*F,t[3]=(f*v-u*b-d*S)*F,t[4]=(l*y-r*D-c*L)*F,t[5]=(e*D-s*y+a*L)*F,t[6]=(m*_-p*b-x*w)*F,t[7]=(h*b-f*_+d*w)*F,t[8]=(r*I-o*y+c*E)*F,t[9]=(n*y-e*I-a*E)*F,t[10]=(p*v-g*_+x*M)*F,t[11]=(u*_-h*v-d*M)*F,t[12]=(o*L-r*R-l*E)*F,t[13]=(e*R-n*L+s*E)*F,t[14]=(g*w-p*S-m*M)*F,t[15]=(h*S-u*w+f*M)*F,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,f=a*c,d=a*h,p=a*u,g=r*h,m=r*u,x=o*u,M=l*c,w=l*h,_=l*u,S=n.x,v=n.y,b=n.z;return s[0]=(1-(g+x))*S,s[1]=(d+_)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(d-_)*v,s[5]=(1-(f+x))*v,s[6]=(m+M)*v,s[7]=0,s[8]=(p+w)*b,s[9]=(m-M)*b,s[10]=(1-(f+g))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=xs.set(s[0],s[1],s[2]).length();const o=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Hn.copy(this);const c=1/r,h=1/o,u=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Jn,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(l)p=a/(r-a),g=r*a/(r-a);else if(o===Jn)p=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Ga)p=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Jn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,g;if(l)p=1/(r-a),g=r/(r-a);else if(o===Jn)p=-2/(r-a),g=-(r+a)/(r-a);else if(o===Ga)p=-1/(r-a),g=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xs=new U,Hn=new Zt,gp=new U(0,0,0),xp=new U(1,1,1),Ii=new U,lr=new U,Sn=new U,Vc=new Zt,Wc=new jn;class vn{constructor(t=0,e=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Kf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bp=0;const Xc=new U,bs=new jn,pi=new Zt,cr=new U,sa=new U,_p=new U,Mp=new jn,qc=new U(1,0,0),Yc=new U(0,1,0),$c=new U(0,0,1),Kc={type:"added"},vp={type:"removed"},_s={type:"childadded",child:null},Qo={type:"childremoved",child:null};let jo=!0,tl=!0;class xn extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const t=new U,e=new vn,n=new jn,s=new U(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Ht}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=jo,this.matrixWorldAutoUpdate=tl,this.matrixWorldNeedsUpdate=!1,this.layers=new Kf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(sa,cr,this.up):pi.lookAt(cr,sa,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(pi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),_s.child=t,this.dispatchEvent(_s),_s.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,_p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl=t}}xn.DEFAULT_UP=new U(0,1,0);class qe extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wp={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function nl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=op(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=nl(r,a,t+1/3),this.g=nl(r,a,t),this.b=nl(r,a,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(a){a!==void 0&&parseFloat(a)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){const n=Zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return re.workingToColorSpace(ln.copy(this),t),Math.round(ie(ln.r*255,0,255))*65536+Math.round(ie(ln.g*255,0,255))*256+Math.round(ie(ln.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,a=ln.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Fn){re.workingToColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Zi),Vn.s===0&&(Vn.h=Zi.h),Zi.s===0&&(Zi.h=Vn.h);const n=Yo(Vn.h,Zi.h,e),s=Yo(Vn.s,Zi.s,e),a=Yo(Vn.l,Zi.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Nt;Nt.NAMES=Zf;class q0{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new q0(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Zc extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Wn=new U,mi=new U,il=new U,gi=new U,Ms=new U,vs=new U,Jc=new U,sl=new U,al=new U,rl=new U,ol=new me,ll=new me,cl=new me;class Bi{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Wn.subVectors(s,e),mi.subVectors(n,e),il.subVectors(t,e);const r=Wn.dot(Wn),o=Wn.dot(mi),l=Wn.dot(il),c=mi.dot(mi),h=mi.dot(il),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(r*h-o*l)*f;return a.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,gi.x),l.addScaledVector(r,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),cl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ol,a.x),r.addScaledVector(ll,a.y),r.addScaledVector(cl,a.z),r}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),mi.subVectors(t,e),Wn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Wn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Bi.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Ms.subVectors(s,n),vs.subVectors(a,n),sl.subVectors(t,n);const l=Ms.dot(sl),c=vs.dot(sl);if(l<=0&&c<=0)return e.copy(n);al.subVectors(t,s);const h=Ms.dot(al),u=vs.dot(al);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(Ms,r);rl.subVectors(t,a);const d=Ms.dot(rl),p=vs.dot(rl);if(p>=0&&d<=p)return e.copy(a);const g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(vs,o);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Jc.subVectors(a,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Jc,o);const x=1/(m+g+f);return r=g*x,o=f*x,e.copy(n).addScaledVector(Ms,r).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Vi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Xn):Xn.fromBufferAttribute(a,r),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(aa),fr.subVectors(this.max,aa),ws.subVectors(t.a,aa),ys.subVectors(t.b,aa),Ss.subVectors(t.c,aa),!hl(yp,ws,ys,Ss,fr)))return!1;Di.subVectors(ys,ws),ki.subVectors(Ss,ys),Ji.subVectors(ws,Ss);let e=[0,-Di.z,Di.y,0,-ki.z,ki.y,0,-Ji.z,Ji.y,Di.z,0,-Di.x,ki.z,0,-ki.x,Ji.z,0,-Ji.x,-Di.y,Di.x,0,-ki.y,ki.x,0,-Ji.y,Ji.x,0];return hl(e,ws,ys,Ss,fr)?(ur.crossVectors(Di,ki),e=[ur.x,ur.y,ur.z],hl(e,ws,ys,Ss,fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const xi=[new U,new U,new U,new U,new U,new U,new U,new U],Xn=new U,hr=new Vi,ws=new U,ys=new U,Ss=new U,Di=new U,ki=new U,Ji=new U,aa=new U,fr=new U,ur=new U,Qi=new U,yp=[1,0,0,0,1,0,0,0,1];function hl(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Qi.fromArray(i,a);const o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ze=new U,dr=new Bt;let Sp=0;class hi extends ps{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=np,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?W0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lp(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):cp(t,this.array)}}class Y0 extends hi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jf extends hi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Vt extends hi{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ep=new Vi,ra=new U,fl=new U;class Wi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ep.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ra.subVectors(t,this.center);const e=ra.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ra,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ra.copy(t.center).add(fl)),this.expandByPoint(ra.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Tp=0;const Un=new Zt,ul=new xn,Es=new U,En=new Vi,oa=new Vi,si=new U,pr=new U,mr=new U;class Pe extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ip(t)?Jf:Y0)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ht().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Vt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];En.setFromBufferAttribute(a),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,En.min),mr.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(pr),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(pr.addVectors(En.min,oa.min),mr.addVectors(En.max,oa.max),En.expandByPoint(pr),En.expandByPoint(mr)):(En.expandByPoint(oa.min),En.expandByPoint(oa.max))}En.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)si.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(si));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)si.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),si.add(Es)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new hi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new U,l[L]=new U;const h=new U,u=new U,f=new U,d=new Bt,p=new Bt,g=new Bt,m=new U,x=new U;function M(L,y,R){c[L]=c[y]=c[R]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,R),d.fromBufferAttribute(a,L),p.fromBufferAttribute(a,y),g.fromBufferAttribute(a,R),u.sub(h),f.sub(h),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),o[L].add(m),o[y].add(m),o[R].add(m),l[L].add(x),l[y].add(x),l[R].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,y=w.length;L<y;++L){const R=w[L],I=R.start,D=R.count;for(let C=I,F=Math.min(t.count,I+D);C<F;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const _=new U,S=new U,v=new U,b=new U;function E(L){v.fromBufferAttribute(s,L),b.copy(v);const y=o[L];_.copy(y),_.sub(v.multiplyScalar(v.dot(y))).normalize(),_.lengthSq()===0&&(Math.abs(b.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(b,_).normalize()),S.crossVectors(b,y);const I=S.dot(l[L])<0?-1:1;r.setXYZW(L,_.x,_.y,_.z,I)}for(let L=0,y=n.count;L<y;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new hi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new U,a=new U,r=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new hi(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dl=new U,Ap=new U,Rp=new Ht;class Ui{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=dl.subVectors(n,e).cross(Ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(dl),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rp.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Cp=0;class Ys extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Aa,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rf,this.blendDst=Cf,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const bi=new U,pl=new U,gr=new U,xr=new U;class $0{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pl.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),xr.copy(this.origin).sub(pl);const a=t.distanceTo(e)*.5,r=-this.direction.dot(gr),o=xr.dot(this.direction),l=-xr.dot(gr),c=xr.lengthSq(),h=Math.abs(1-r*r);let u,f,d,p;if(h>0)if(u=r*l-o,f=r*o-l,p=a*h,u>=0)if(f>=-p)if(f<=p){const g=1/h;u*=g,f*=g,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pl).addScaledVector(gr,f),d}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);const n=bi.dot(this.direction),s=bi.dot(bi)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,g=e.y-r.y,m=e.z-r.z,x=n.x-r.x,M=n.y-r.y,w=n.z-r.z,_=Math.abs(l),S=Math.abs(c),v=Math.abs(h);let b,E,L,y,R,I,D,C,F,X,B,Y;if(_>=S&&_>=v?(L=l,I=u,F=p,Y=x,l>=0?(b=c,E=h,y=f,R=d,D=g,C=m,X=M,B=w):(b=h,E=c,y=d,R=f,D=m,C=g,X=w,B=M)):S>=v?(L=c,I=f,F=g,Y=M,c>=0?(b=h,E=l,y=d,R=u,D=m,C=p,X=w,B=x):(b=l,E=h,y=u,R=d,D=p,C=m,X=x,B=w)):(L=h,I=d,F=m,Y=w,h>=0?(b=l,E=c,y=u,R=f,D=p,C=g,X=x,B=M):(b=c,E=l,y=f,R=u,D=g,C=p,X=M,B=x)),L===0)return null;const $=b/L,tt=E/L,xt=1/L,wt=y-$*I,Xt=R-tt*I,W=D-$*F,rt=C-tt*F,ht=X-$*Y,St=B-tt*Y,lt=ht*rt-St*W,Lt=wt*St-Xt*ht,oe=W*Xt-rt*wt;if(s){if(lt<0||Lt<0||oe<0)return null}else if((lt<0||Lt<0||oe<0)&&(lt>0||Lt>0||oe>0))return null;const Rt=lt+Lt+oe;if(Rt===0)return null;const ne=xt*(lt*I+Lt*F+oe*Y);return(Rt>0?ne<0:ne>0)?null:this.at(ne/Rt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pp extends Ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=U0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qc=new Zt,ji=new $0,br=new Wi,jc=new U,_r=new U,Mr=new U,vr=new U,th=new U,eh=new U,nh=new U,wr=new Bt,yr=new Bt,Sr=new Bt,ml=new me,Er=new me,ih=new U,Tr=new U;class Te extends xn{constructor(t=new Pe,e=new Pp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(r&&l){Er.setScalar(0);for(let c=0,h=r.length;c<h;c++){const u=l[c];u!==0&&(ml.fromBufferAttribute(r[c],e),o?Er.addScaledVector(ml,u):Er.addScaledVector(ml.sub(n),u))}n.add(Er)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(a),ji.copy(t.ray).recast(t.near),!(br.containsPoint(ji.origin)===!1&&(ji.intersectSphere(br,jc)===null||ji.origin.distanceToSquared(jc)>(t.far-t.near)**2))&&(Qc.copy(a).invert(),ji.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,g=f.length;p<g;p++){const m=f[p],x=r[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,S=w;_<S;_+=3){const v=o.getX(_),b=o.getX(_+1),E=o.getX(_+2);s=Ar(this,x,t,n,c,h,u,v,b,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){const M=o.getX(m),w=o.getX(m+1),_=o.getX(m+2);s=Ar(this,r,t,n,c,h,u,M,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,g=f.length;p<g;p++){const m=f[p],x=r[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,S=w;_<S;_+=3){const v=_,b=_+1,E=_+2;s=Ar(this,x,t,n,c,h,u,v,b,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){const M=m,w=m+1,_=m+2;s=Ar(this,r,t,n,c,h,u,M,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Lp(i,t,e,n,s,a,r,o){let l;if(t.side===mn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===hs,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Tr);return c<e.near||c>e.far?null:{distance:c,point:Tr.clone(),object:i}}function Ar(i,t,e,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,_r),i.getVertexAttribute("position",l,Mr),i.getVertexAttribute("position",c,vr);const h=Lp(i,t,e,n,_r,Mr,vr,ih);if(h){const u=new U;Bi.getBarycoord(ih,_r,Mr,vr,u),s&&(i.getVertexAttribute("uv",o,wr),i.getVertexAttribute("uv",l,yr),i.getVertexAttribute("uv",c,Sr),h.uv=new Bt().addScaledVector(wr,u.x).addScaledVector(yr,u.y).addScaledVector(Sr,u.z)),a&&(i.getVertexAttribute("uv1",o,wr),i.getVertexAttribute("uv1",l,yr),i.getVertexAttribute("uv1",c,Sr),h.uv1=new Bt().addScaledVector(wr,u.x).addScaledVector(yr,u.y).addScaledVector(Sr,u.z)),r&&(i.getVertexAttribute("normal",o,th),i.getVertexAttribute("normal",l,eh),i.getVertexAttribute("normal",c,nh),h.normal=new U().addScaledVector(th,u.x).addScaledVector(eh,u.y).addScaledVector(nh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};Bi.getNormal(_r,Mr,vr,f.normal),h.face=f,h.barycoord=u}return h}const la=new me,sh=new me,ah=new me,rh=new me,ca=new me,Rr=new U,gl=new Wi,oh=new Zt,xl=new $0;class Ip extends Te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nc,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rr),this.boundingBox.expandByPoint(Rr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rr),this.boundingSphere.expandByPoint(Rr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gl.copy(this.boundingSphere),gl.applyMatrix4(s),t.ray.intersectsSphere(gl)!==!1&&(oh.copy(s).invert(),xl.copy(t.ray).applyMatrix4(oh),!(this.boundingBox!==null&&xl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xl)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ca.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ca),n.x=ca.x,n.y=ca.y,n.z=ca.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qd?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;sh.fromBufferAttribute(s.attributes.skinIndex,t),ah.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(la.copy(e),e.set(0,0,0,0)):(la.set(e.x,e.y,e.z,1),e.set(0,0,0)),la.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=ah.getComponent(a);if(r!==0){const o=sh.getComponent(a);rh.copy(la).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(rh,r)}}return e.isVector4&&(e.w=la.w),e.applyMatrix4(this.bindMatrixInverse)}}class Qf extends xn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class K0 extends gn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=ke,h=ke,u,f){super(null,r,o,l,c,h,s,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lh=new Zt,Dp=new Zt;class Z0{constructor(t=[],e=[]){this.uuid=qs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=t.length;a<r;a++){const o=t[a]?t[a].matrixWorld:Dp;lh.multiplyMatrices(o,e[a]),lh.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Z0(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new K0(e,t,t,Zn,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const a=t.bones[n];let r=e[a];r===void 0&&(zt("Skeleton: No bone found with UUID:",a),r=new Qf),this.bones.push(r),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,a=e.length;s<a;s++){const r=e[s];t.bones.push(r.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class y0 extends hi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ts=new Zt,ch=new Zt,Cr=[],hh=new Vi,kp=new Zt,ha=new Te,fa=new Wi;class jf extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new y0(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),hh.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(hh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),fa.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),t.ray.intersectsSphere(fa)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ts),ch.multiplyMatrices(n,Ts),ha.matrixWorld=ch,ha.raycast(t,Cr);for(let r=0,o=Cr.length;r<o;r++){const l=Cr[r];l.instanceId=a,l.object=this,e.push(l)}Cr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new y0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new K0(new Float32Array(s*this.count),s,this.count,B0,Cn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const ts=new Wi,Np=new Bt(.5,.5),Pr=new U;class Ha{constructor(t=new Ui,e=new Ui,n=new Ui,s=new Ui,a=new Ui,r=new Ui){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],p=a[8],g=a[9],m=a[10],x=a[11],M=a[12],w=a[13],_=a[14],S=a[15];if(s[0].setComponents(c-r,d-h,x-p,S-M).normalize(),s[1].setComponents(c+r,d+h,x+p,S+M).normalize(),s[2].setComponents(c+o,d+u,x+g,S+w).normalize(),s[3].setComponents(c-o,d-u,x-g,S-w).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,x-m,S-_).normalize();else if(s[4].setComponents(c-l,d-f,x-m,S-_).normalize(),e===Jn)s[5].setComponents(c+l,d+f,x+m,S+_).normalize();else if(e===Ga)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);const e=Np.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const fh=new Zt;class J0{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];fh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ha),n[s].setFromProjectionMatrix(fh,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ha),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new J0().copy(this)}}class Up extends Ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uh=new Zt,S0=new $0,Lr=new Wi,Ir=new U;class tu extends xn{constructor(t=new Pe,e=new Up){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=a,t.ray.intersectsSphere(Lr)===!1)return;uh.copy(s).invert(),S0.copy(t.ray).applyMatrix4(uh);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let p=f,g=d;p<g;p++){const m=c.getX(p);Ir.fromBufferAttribute(u,m),dh(Ir,m,l,s,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let p=f,g=d;p<g;p++)Ir.fromBufferAttribute(u,p),dh(Ir,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function dh(i,t,e,n,s,a,r){const o=S0.distanceSqToPoint(i);if(o<e){const l=new U;S0.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class eu extends gn{constructor(t=[],e=Hi,n,s,a,r,o,l,c,h){super(t,e,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hs extends gn{constructor(t,e,n=fi,s,a,r,o=ke,l=ke,c,h=Pi,u=1){if(h!==Pi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new X0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class nu extends Hs{constructor(t,e=fi,n=Hi,s,a,r=ke,o=ke,l,c=Pi){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class iu extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $s extends Pe{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,a,4),p("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(g,m,x,M,w,_,S,v,b,E,L){const y=_/b,R=S/E,I=_/2,D=S/2,C=v/2,F=b+1,X=E+1;let B=0,Y=0;const $=new U;for(let tt=0;tt<X;tt++){const xt=tt*R-D;for(let wt=0;wt<F;wt++){const Xt=wt*y-I;$[g]=Xt*M,$[m]=xt*w,$[x]=C,c.push($.x,$.y,$.z),$[g]=0,$[m]=0,$[x]=v>0?1:-1,h.push($.x,$.y,$.z),u.push(wt/b),u.push(1-tt/E),B+=1}}for(let tt=0;tt<E;tt++)for(let xt=0;xt<b;xt++){const wt=f+xt+F*tt,Xt=f+xt+F*(tt+1),W=f+(xt+1)+F*(tt+1),rt=f+(xt+1)+F*tt;l.push(wt,Xt,rt),l.push(Xt,W,rt),Y+=6}o.addGroup(d,Y,L),d+=Y,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class To extends Pe{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],f=[],d=[];let p=0;const g=[],m=n/2;let x=0;M(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function M(){const _=new U,S=new U;let v=0;const b=(e-t)/n;for(let E=0;E<=a;E++){const L=[],y=E/a,R=y*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,C=D*l+o,F=Math.sin(C),X=Math.cos(C);S.x=R*F,S.y=-y*n+m,S.z=R*X,u.push(S.x,S.y,S.z),_.set(F,b,X).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-y),L.push(p++)}g.push(L)}for(let E=0;E<s;E++)for(let L=0;L<a;L++){const y=g[L][E],R=g[L+1][E],I=g[L+1][E+1],D=g[L][E+1];(t>0||L!==0)&&(h.push(y,R,D),v+=3),(e>0||L!==a-1)&&(h.push(R,I,D),v+=3)}c.addGroup(x,v,0),x+=v}function w(_){const S=p,v=new Bt,b=new U;let E=0;const L=_===!0?t:e,y=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),p++;const R=p;for(let I=0;I<=s;I++){const C=I/s*l+o,F=Math.cos(C),X=Math.sin(C);b.x=L*X,b.y=m*y,b.z=L*F,u.push(b.x,b.y,b.z),f.push(0,y,0),v.x=F*.5+.5,v.y=X*.5*y+.5,d.push(v.x,v.y),p++}for(let I=0;I<s;I++){const D=S+I,C=R+I;_===!0?h.push(C,C+1,D):h.push(C+1,C,D),E+=3}c.addGroup(x,E,_===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ao extends To{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Ao(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ro extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(a.slice(),3)),this.setAttribute("uv",new Vt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const w=new U,_=new U,S=new U;for(let v=0;v<e.length;v+=3)d(e[v+0],w),d(e[v+1],_),d(e[v+2],S),l(w,_,S,M)}function l(M,w,_,S){const v=S+1,b=[];for(let E=0;E<=v;E++){b[E]=[];const L=M.clone().lerp(_,E/v),y=w.clone().lerp(_,E/v),R=v-E;for(let I=0;I<=R;I++)I===0&&E===v?b[E][I]=L:b[E][I]=L.clone().lerp(y,I/R)}for(let E=0;E<v;E++)for(let L=0;L<2*(v-E)-1;L++){const y=Math.floor(L/2);L%2===0?(f(b[E][y+1]),f(b[E+1][y]),f(b[E][y])):(f(b[E][y+1]),f(b[E+1][y+1]),f(b[E+1][y]))}}function c(M){const w=new U;for(let _=0;_<a.length;_+=3)w.x=a[_+0],w.y=a[_+1],w.z=a[_+2],w.normalize().multiplyScalar(M),a[_+0]=w.x,a[_+1]=w.y,a[_+2]=w.z}function h(){const M=new U;for(let w=0;w<a.length;w+=3){M.x=a[w+0],M.y=a[w+1],M.z=a[w+2];const _=m(M)/2/Math.PI+.5,S=x(M)/Math.PI+.5;r.push(_,1-S)}p(),u()}function u(){for(let M=0;M<r.length;M+=6){const w=r[M+0],_=r[M+2],S=r[M+4],v=Math.max(w,_,S),b=Math.min(w,_,S);v>.9&&b<.1&&(w<.2&&(r[M+0]+=1),_<.2&&(r[M+2]+=1),S<.2&&(r[M+4]+=1))}}function f(M){a.push(M.x,M.y,M.z)}function d(M,w){const _=M*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function p(){const M=new U,w=new U,_=new U,S=new U,v=new Bt,b=new Bt,E=new Bt;for(let L=0,y=0;L<a.length;L+=9,y+=6){M.set(a[L+0],a[L+1],a[L+2]),w.set(a[L+3],a[L+4],a[L+5]),_.set(a[L+6],a[L+7],a[L+8]),v.set(r[y+0],r[y+1]),b.set(r[y+2],r[y+3]),E.set(r[y+4],r[y+5]),S.copy(M).add(w).add(_).divideScalar(3);const R=m(S);g(v,y+0,M,R),g(b,y+2,w,R),g(E,y+4,_,R)}}function g(M,w,_,S){S<0&&M.x===1&&(r[w]=M.x-1),_.x===0&&_.z===0&&(r[w]=S/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.vertices,t.indices,t.radius,t.detail)}}class Q0 extends Ro{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Q0(t.radius,t.detail)}}class j0 extends Pe{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/e,u=new U,f=new Bt,d=new U,p=new U,g=new U;let m=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-m,d.z=x*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(p)}for(let M=0;M<=e;M++){const w=n+M*h*s,_=Math.sin(w),S=Math.cos(w);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*_,u.y=t[v].y,u.z=t[v].x*S,r.push(u.x,u.y,u.z),f.x=M/e,f.y=v/(t.length-1),o.push(f.x,f.y);const b=l[3*v+0]*_,E=l[3*v+1],L=l[3*v+0]*S;c.push(b,E,L)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){const _=w+M*t.length,S=_,v=_+t.length,b=_+t.length+1,E=_+1;a.push(S,v,E),a.push(b,E,v)}this.setIndex(a),this.setAttribute("position",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new j0(t.points,t.segments,t.phiStart,t.phiLength)}}class ja extends Ro{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ja(t.radius,t.detail)}}class ms extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){const M=x*f-r;for(let w=0;w<c;w++){const _=w*u-a;p.push(_,-M,0),g.push(0,0,1),m.push(w/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){const w=M+c*x,_=M+c*(x+1),S=M+1+c*(x+1),v=M+1+c*x;d.push(w,_,v),d.push(_,S,v)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(g,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.widthSegments,t.heightSegments)}}class tr extends Pe{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new U,f=new U,d=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){const M=[],w=x/n,_=r+w*o,S=t*Math.cos(_),v=Math.sqrt(t*t-S*S);let b=0;x===0&&r===0?b=.5/e:x===n&&l===Math.PI&&(b=-.5/e);for(let E=0;E<=e;E++){const L=E/e,y=s+L*a;u.x=-v*Math.cos(y),u.y=S,u.z=v*Math.sin(y),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(L+b,1-w),M.push(c++)}h.push(M)}for(let x=0;x<n;x++)for(let M=0;M<e;M++){const w=h[x][M+1],_=h[x][M],S=h[x+1][M],v=h[x+1][M+1];(x!==0||r>0)&&d.push(w,_,v),(x!==n-1||l<Math.PI)&&d.push(_,S,v)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(g,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class tc extends Pe{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let g=0;g<=n;g++){const m=r+g/n*o;for(let x=0;x<=s;x++){const M=x/s*a;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(x/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){const x=(s+1)*g+m-1,M=(s+1)*(g-1)+m-1,w=(s+1)*(g-1)+m,_=(s+1)*g+m;l.push(x,M,_),l.push(M,w,_)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ph(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ph(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){const t={};for(let e=0;e<i.length;e++){const n=Vs(i[e]);for(const s in n)t[s]=n[s]}return t}function ph(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Op={clone:Vs,merge:un};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends Ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Gp extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hp extends Ys{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=M0,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=U0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vp extends Ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wp extends Ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class au extends xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class mh extends au{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const bl=new Zt,gh=new U,xh=new U;class Xp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(gh),xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Ga||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Dr=new U,kr=new jn,ai=new U;class ru extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Dr,kr,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,kr,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Dr,kr,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,kr,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ni=new U,bh=new Bt,_h=new Bt;class On extends ru{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=v0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return v0*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,bh,_h),e.subVectors(_h,bh)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ou extends ru{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qp extends Xp{constructor(){super(new ou(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _l extends au{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new qp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const As=-90,Rs=1;class ec extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(As,Rs,t,e);s.layers=this.layers,this.add(s);const a=new On(As,Rs,t,e);a.layers=this.layers,this.add(a);const r=new On(As,Rs,t,e);r.layers=this.layers,this.add(r);const o=new On(As,Rs,t,e);o.layers=this.layers,this.add(o);const l=new On(As,Rs,t,e);l.layers=this.layers,this.add(l);const c=new On(As,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Yp extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Mh(i,t,e,n){const s=$p(n);switch(e){case Hf:return i*t;case B0:return i*t/s.components*s.byteLength;case G0:return i*t/s.components*s.byteLength;case us:return i*t*2/s.components*s.byteLength;case H0:return i*t*2/s.components*s.byteLength;case Vf:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case V0:return i*t*4/s.components*s.byteLength;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(i,8)*Math.max(t,8)/2;case $l:case Kl:case Jl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zl:case fo:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case t0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case e0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case n0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case i0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case s0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case a0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case r0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case o0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case l0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case c0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case h0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case f0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case u0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case d0:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case p0:case m0:case g0:return Math.ceil(i/4)*Math.ceil(t/4)*16;case x0:case b0:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uo:case _0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(i){switch(i){case Rn:case Of:return{byteLength:1,components:1};case Ba:case zf:case ui:return{byteLength:2,components:1};case O0:case z0:return{byteLength:2,components:4};case fi:case F0:case Cn:return{byteLength:4,components:1};case Bf:case Gf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:N0}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=N0);function lu(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Kp(i){const t=new WeakMap;function e(l,c){const h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){const u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){const g=f[d],m=f[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){const m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Gm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Ym=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,$m=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a1=`#if defined( USE_POINTS_UV )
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
#endif`,r1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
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
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,F1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,vg=`#define TOON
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
}`,wg=`#define TOON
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
}`,yg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Zp,alphahash_pars_fragment:Jp,alphamap_fragment:Qp,alphamap_pars_fragment:jp,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:am,begin_vertex:rm,beginnormal_vertex:om,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:fm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:bm,common:_m,defaultnormal_vertex:Mm,displacementmap_pars_vertex:vm,displacementmap_vertex:wm,emissivemap_fragment:ym,emissivemap_pars_fragment:Sm,colorspace_fragment:Em,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Gm,envmap_vertex:Lm,fog_vertex:Im,fog_pars_vertex:Dm,fog_fragment:km,fog_pars_fragment:Nm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Fm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:zm,lights_pars_begin:Bm,lights_toon_fragment:Hm,lights_toon_pars_fragment:Vm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:$m,lights_fragment_maps:Km,lights_fragment_end:Zm,lightprobes_pars_fragment:Jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:t1,logdepthbuf_vertex:e1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:a1,metalnessmap_fragment:r1,metalnessmap_pars_fragment:o1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:h1,morphtarget_pars_vertex:f1,morphtarget_vertex:u1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:x1,normalmap_pars_fragment:b1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:M1,clearcoat_pars_fragment:v1,iridescence_pars_fragment:w1,opaque_fragment:y1,packing:S1,premultiplied_alpha_fragment:E1,project_vertex:T1,dithering_fragment:A1,dithering_pars_fragment:R1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:I1,shadowmap_vertex:D1,shadowmask_pars_fragment:k1,skinbase_vertex:N1,skinning_pars_vertex:U1,skinning_vertex:F1,skinnormal_vertex:O1,specularmap_fragment:z1,specularmap_pars_fragment:B1,tonemapping_fragment:G1,tonemapping_pars_fragment:H1,transmission_fragment:V1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:q1,uv_vertex:Y1,worldpos_vertex:$1,background_vert:K1,background_frag:Z1,backgroundCube_vert:J1,backgroundCube_frag:Q1,cube_vert:j1,cube_frag:tg,depth_vert:eg,depth_frag:ng,distance_vert:ig,distance_frag:sg,equirect_vert:ag,equirect_frag:rg,linedashed_vert:og,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:fg,meshlambert_frag:ug,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:bg,meshphysical_vert:_g,meshphysical_frag:Mg,meshtoon_vert:vg,meshtoon_frag:wg,points_vert:yg,points_frag:Sg,shadow_vert:Eg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Rg};class nc extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $s(5,5,5),a=new hn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Us});a.uniforms.tEquirect.value=e;const r=new Te(s,a),o=e.minFilter;return e.minFilter===Bs&&(e.minFilter=_n),new ec(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}class cu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ec(1,10,null),this._boxMesh=new Te(new $s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hi||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function xo(i,t,e){return new nc(i,{minFilter:Bs,generateMipmaps:t,type:ui,colorSpace:po,depthBuffer:e})}function Ks(i,t,e){return new hn({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:mn,blending:Us,depthTest:!1,depthWrite:!1})}function vh(i){return Ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wh(i){return Ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Cg=256,yh=256,Pg=512;class Lg{constructor(t){this._cubeMapGenerator=new cu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(w0(6/a),16),Cg),o=Math.min(2*r,yh),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=xo(r,!1,!1),n.texture.minFilter=_n);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ig());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Hi||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(w0(s),yh),Pg);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xo(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ig(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Mt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},li={basic:{uniforms:un([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:un([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:un([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:un([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:un([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:un([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:un([Mt.points,Mt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:un([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:un([Mt.common,Mt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:un([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:un([Mt.sprite,Mt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:un([Mt.common,Mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:un([Mt.lights,Mt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};li.physical={uniforms:un([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Nr={r:0,b:0,g:0},Dg=new Zt,hu=new Ht;hu.set(-1,0,0,0,1,0,0,0,1);function kg(i,t,e,n,s,a){const r=new Nt(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function g(S){let v=S.isScene===!0?S.background:null;if(v&&v.isTexture){const b=v.mapping;(b===Hi||b===fs||b===Zr||b===Jr)&&S.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(S):v=t.get(v)}return v}function m(S){const v=S.background;let b=d.get(S);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(S,b));const E=S.backgroundBlurriness;if(b.texture!==v||b.version!==v.pmremVersion||b.blurriness!==E){const L=v.image;if(!(L&&(v.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Lg(i)),b.renderTarget=p.fromTexture(v,E,b.renderTarget),b.texture!==v&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),v.addEventListener("dispose",b.onTextureDispose),b.texture=v),b.version=v.pmremVersion,b.blurriness=E}return b.renderTarget.texture}function x(S){let v=!1;const b=g(S);b===null?w(r,o):b&&b.isColor&&(w(b,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,v){const b=g(v);b&&b.isCubeTexture?(c===void 0&&(c=new Te(new $s(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Vs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(v.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hu),c.material.toneMapped=re.getTransfer(b.colorSpace)!==de,(h!==b||u!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Te(new ms(2,2),new hn({name:"BackgroundMaterial",uniforms:Vs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=re.getTransfer(b.colorSpace)!==de,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function w(S,v){S.getRGB(Nr,su(i)),e.buffers.color.setClear(Nr.r,Nr.g,Nr.b,v,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(S,v=1){r.set(S),o=v,w(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,w(r,o)},render:x,addToRenderList:M,dispose:_}}function Ng(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,r=!1;function o(R,I,D,C,F){let X=!1;const B=u(R,C,D,I);a!==B&&(a=B,c(a.object)),X=d(R,C,D,F),X&&p(R,C,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,_(R,I,D,C),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,I,D,C){const F=C.wireframe===!0;let X=n[I.id];X===void 0&&(X={},n[I.id]=X);const B=R.isInstancedMesh===!0?R.id:0;let Y=X[B];Y===void 0&&(Y={},X[B]=Y);let $=Y[D.id];$===void 0&&($={},Y[D.id]=$);let tt=$[F];return tt===void 0&&(tt=f(l()),$[F]=tt),tt}function f(R){const I=[],D=[],C=[];for(let F=0;F<e;F++)I[F]=0,D[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:C,object:R,attributes:{},index:null}}function d(R,I,D,C){const F=a.attributes,X=I.attributes;let B=0;const Y=D.getAttributes();for(const $ in Y)if(Y[$].location>=0){const xt=F[$];let wt=X[$];if(wt===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(wt=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(wt=R.instanceColor)),xt===void 0||xt.attribute!==wt||wt&&xt.data!==wt.data)return!0;B++}return a.attributesNum!==B||a.index!==C}function p(R,I,D,C){const F={},X=I.attributes;let B=0;const Y=D.getAttributes();for(const $ in Y)if(Y[$].location>=0){let xt=X[$];xt===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(xt=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(xt=R.instanceColor));const wt={};wt.attribute=xt,xt&&xt.data&&(wt.data=xt.data),F[$]=wt,B++}a.attributes=F,a.attributesNum=B,a.index=C}function g(){const R=a.newAttributes;for(let I=0,D=R.length;I<D;I++)R[I]=0}function m(R){x(R,0)}function x(R,I){const D=a.newAttributes,C=a.enabledAttributes,F=a.attributeDivisors;D[R]=1,C[R]===0&&(i.enableVertexAttribArray(R),C[R]=1),F[R]!==I&&(i.vertexAttribDivisor(R,I),F[R]=I)}function M(){const R=a.newAttributes,I=a.enabledAttributes;for(let D=0,C=I.length;D<C;D++)I[D]!==R[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function w(R,I,D,C,F,X,B){B===!0?i.vertexAttribIPointer(R,I,D,F,X):i.vertexAttribPointer(R,I,D,C,F,X)}function _(R,I,D,C){g();const F=C.attributes,X=D.getAttributes(),B=I.defaultAttributeValues;for(const Y in X){const $=X[Y];if($.location>=0){let tt=F[Y];if(tt===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor)),tt!==void 0){const xt=tt.normalized,wt=tt.itemSize,Xt=t.get(tt);if(Xt===void 0)continue;const W=Xt.buffer,rt=Xt.type,ht=Xt.bytesPerElement,St=rt===i.INT||rt===i.UNSIGNED_INT||tt.gpuType===F0;if(tt.isInterleavedBufferAttribute){const lt=tt.data,Lt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,oe=tt.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Rt=0;Rt<$.locationSize;Rt++)x($.location+Rt,lt.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Rt=0;Rt<$.locationSize;Rt++)m($.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Rt=0;Rt<$.locationSize;Rt++)w($.location+Rt,wt/$.locationSize,rt,xt,Lt*ht,(oe+wt/$.locationSize*Rt)*ht,St)}else{if(tt.isInstancedBufferAttribute){for(let lt=0;lt<$.locationSize;lt++)x($.location+lt,tt.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let lt=0;lt<$.locationSize;lt++)m($.location+lt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let lt=0;lt<$.locationSize;lt++)w($.location+lt,wt/$.locationSize,rt,xt,wt*ht,wt/$.locationSize*lt*ht,St)}}else if(B!==void 0){const xt=B[Y];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv($.location,xt);break;case 3:i.vertexAttrib3fv($.location,xt);break;case 4:i.vertexAttrib4fv($.location,xt);break;default:i.vertexAttrib1fv($.location,xt)}}}}M()}function S(){L();for(const R in n){const I=n[R];for(const D in I){const C=I[D];for(const F in C){const X=C[F];for(const B in X)h(X[B].object),delete X[B];delete C[F]}}delete n[R]}}function v(R){if(n[R.id]===void 0)return;const I=n[R.id];for(const D in I){const C=I[D];for(const F in C){const X=C[F];for(const B in X)h(X[B].object),delete X[B];delete C[F]}}delete n[R.id]}function b(R){for(const I in n){const D=n[I];for(const C in D){const F=D[C];if(F[R.id]===void 0)continue;const X=F[R.id];for(const B in X)h(X[B].object),delete X[B];delete F[R.id]}}}function E(R){for(const I in n){const D=n[I],C=R.isInstancedMesh===!0?R.id:0,F=D[C];if(F!==void 0){for(const X in F){const B=F[X];for(const Y in B)h(B[Y].object),delete B[Y];delete F[X]}delete D[C],Object.keys(D).length===0&&delete n[I]}}}function L(){y(),r=!0,a!==s&&(a=s,c(a.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Ug(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Fg(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){return!(b!==Zn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const E=b===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Rn&&b!==Cn&&!E&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:_,maxSamples:S,samples:v}}function Og(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Ui,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||a&&!m)a?h(null):c();else{const M=a?0:n,w=M*4;let _=x.clippingState||null;l.value=_,_=h(p,f,w,d);for(let S=0;S!==w;++S)_[S]=e[S];x.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,p!==!0||m===null){const x=d+g*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,_=d;w!==g;++w,_+=4)r.copy(u[w]).applyMatrix4(M,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}const Sh=256,zg=3,Bg=20,fu=256,uu=16,Gg=3,Hg=new U,Vg=new Nt;class bo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=Hg}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Vg));const m=new ec(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sh,w0(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===fs?this._setSize(t.image.length===0?Sh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=xo(t,!1,!1),n=Math.log2(t)-zg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wg(),this._integrationMaterial=Xg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/uu);for(let r=0;r<=n;r++){const o=bo.lodToRoughness(r,n);if(r>n-Gg)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(fu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qg());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}}function Wg(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fu}u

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
	`)}function Xg(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uu}},`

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
	`)}function qg(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bg}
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
	`)}function Yg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?r(f):a(f)}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===Zr||d===Jr)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const g=new nc(p.height);return g.fromEquirectangularTexture(i,f),t.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Zr||d===Jr,g=d===Hi||d===fs;if(p||g){let m=e.get(f);const x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new bo(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const M=f.image;return p&&M&&M.height>0||g&&M&&l(M)?(n===null&&(n=new bo(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Zr?f.mapping=Hi:d===Jr&&(f.mapping=fs),f}function l(f){let d=0;const p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function $g(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function Kg(i,t,e,n){const s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);const g=a.get(p);g&&(t.remove(g),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),r.register(g,g.id,g),e.memory.geometries++),g}function h(p){const g=p.attributes;for(const m in g)t.update(g[m],i.ARRAY_BUFFER)}function u(p){const g=p.index,m=p.attributes.position;let x=0;if(m===void 0)return;const M=g!==null?g.count:m.count-1,w=m.count>=65535?Jf:Y0,_=new w(Math.ceil(M/3)*6,1),S=_.array;if(g!==null){const b=g.array;x=g.version;for(let E=0,L=0;E<M;E+=3){const y=b[E+0],R=b[E+1],I=b[E+2];S[L++]=y,S[L++]=R,S[L++]=R,S[L++]=I,S[L++]=I,S[L++]=y}}else{x=m.version;for(let b=0,E=0;b<M;b+=3){const L=b+0,y=b+1,R=b+2;S[E++]=L,S[E++]=y,S[E++]=y,S[E++]=R,S[E++]=R,S[E++]=L}}_.version=x;const v=a.get(p);v&&t.remove(v),a.set(p,_)}function f(p){const g=a.get(p);if(g){const m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return a.get(p)}function d(){for(const p in s){const g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Zg(i,t,e){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,f){i.drawElements(n,f,a,u*r),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,a,u*r,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:he("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qg(i,t,e){const n=new WeakMap,s=new me;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let L=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let w=0;d===!0&&(w=1),p===!0&&(w=2),g===!0&&(w=3);let _=o.attributes.position.count*w,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const v=new Float32Array(_*S*4*u),b=new $f(v,_,S,u);b.type=Cn,b.needsUpdate=!0;const E=w*4;for(let y=0;y<u;y++){const R=m[y],I=x[y],D=M[y],C=_*S*4*y;for(let F=0;F<R.count;F++){const X=F*E;d===!0&&(s.fromBufferAttribute(R,F),v[C+X+0]=s.x,v[C+X+1]=s.y,v[C+X+2]=s.z,v[C+X+3]=0),p===!0&&(s.fromBufferAttribute(I,F),v[C+X+4]=s.x,v[C+X+5]=s.y,v[C+X+6]=s.z,v[C+X+7]=0),g===!0&&(s.fromBufferAttribute(D,F),v[C+X+8]=s.x,v[C+X+9]=s.y,v[C+X+10]=s.z,v[C+X+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new Bt(_,S)},n.set(o,f),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function jg(i,t,e,n,s){let a=new WeakMap;function r(c){const h=s.render.frame,u=c.geometry,f=t.get(c,u);if(a.get(f)!==h&&(t.update(f),a.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return f}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const t2={[Pf]:"LINEAR_TONE_MAPPING",[Lf]:"REINHARD_TONE_MAPPING",[If]:"CINEON_TONE_MAPPING",[Df]:"ACES_FILMIC_TONE_MAPPING",[Nf]:"AGX_TONE_MAPPING",[Uf]:"NEUTRAL_TONE_MAPPING",[kf]:"CUSTOM_TONE_MAPPING"};function e2(i,t,e,n,s,a){const r=new ci(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Pe;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));const u=new Gp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(h,u),d=new ou(-1,1,1,-1,0,1);let p=null,g=null,m=!1,x,M=null,w=[],_=!1,S=performance.now();this.setSize=function(v,b){r.setSize(v,b),o!==null&&o.setSize(v,b),l!==null&&l.setSize(v,b);for(let E=0;E<w.length;E++){const L=w[E];L.setSize&&L.setSize(v,b)}},this.setEffects=function(v){w=v,_=w.length>0&&w[0].isRenderPass===!0;const b=r.width,E=r.height;w.length>0&&o===null&&(o=new ci(b,E,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new ci(b,E,{type:ui,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&w.some(y=>y.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&c===null&&(c=new Hs(b,E),a===!0&&(c.format=vi,c.type=Gs)),r.dispose(),r.depthTexture=L?c:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let y=0;y<w.length;y++){const R=w[y];R.setSize&&R.setSize(b,E),L&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(v,b){if(m||v.toneMapping===Ti&&w.length===0)return!1;if(M=b,b!==null){const E=b.width,L=b.height;(r.width!==E||r.height!==L)&&this.setSize(E,L)}return _===!1&&v.setRenderTarget(r),x=v.toneMapping,v.toneMapping=Ti,!0},this.hasRenderPass=function(){return _},this.end=function(v){v.toneMapping=x,m=!0;const b=performance.now(),E=(b-S)/1e3;S=b;let L=r,y=o;for(let R=0;R<w.length;R++){const I=w[R];I.enabled!==!1&&(I.render(v,y,L,E),I.needsSwap!==!1&&(L=y,y=y===o?l:o))}if(p!==v.outputColorSpace||g!==v.toneMapping){p=v.outputColorSpace,g=v.toneMapping,u.defines={},re.getTransfer(p)===de&&(u.defines.SRGB_TRANSFER="");const R=t2[g];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,v.setRenderTarget(M),v.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const du=new gn,pu=new Hs(1,1),mu=new nu(1),gu=new $f,xu=new mp,bu=new eu,Eh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Zs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Eh[s];if(a===void 0&&(a=new Float32Array(s),Eh[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Co(i,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function s2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function a2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function r2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Ke(e,n)}}function o2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Ke(e,n)}}function l2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Ah.set(n),i.uniformMatrix4fv(this.addr,!1,Ah),Ke(e,n)}}function c2(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function f2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function u2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function d2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function m2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function g2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Po(i){return i.version===0&&(i.compareFunction=qf,i.needsUpdate=!0),i}function x2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Po(pu):a=du,e.setTexture2D(t||a,s)}function b2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xu,s)}function _2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Po(mu):a=bu,e.setTextureCube(t||a,s)}function M2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gu,s)}function v2(i){switch(i){case 5126:return n2;case 35664:return i2;case 35665:return s2;case 35666:return a2;case 35674:return r2;case 35675:return o2;case 35676:return l2;case 5124:case 35670:return c2;case 35667:case 35671:return h2;case 35668:case 35672:return f2;case 35669:case 35673:return u2;case 5125:return d2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return M2}}function w2(i,t){i.uniform1fv(this.addr,t)}function y2(i,t){const e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function S2(i,t){const e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function E2(i,t){const e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function T2(i,t){const e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A2(i,t){const e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R2(i,t){const e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C2(i,t){i.uniform1iv(this.addr,t)}function P2(i,t){i.uniform2iv(this.addr,t)}function L2(i,t){i.uniform3iv(this.addr,t)}function I2(i,t){i.uniform4iv(this.addr,t)}function D2(i,t){i.uniform1uiv(this.addr,t)}function k2(i,t){i.uniform2uiv(this.addr,t)}function N2(i,t){i.uniform3uiv(this.addr,t)}function U2(i,t){i.uniform4uiv(this.addr,t)}function F2(i,t,e){const n=this.cache,s=t.length,a=Co(e,s);$e(n,a)||(i.uniform1iv(this.addr,a),Ke(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Po(pu):r=du;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function O2(i,t,e){const n=this.cache,s=t.length,a=Co(e,s);$e(n,a)||(i.uniform1iv(this.addr,a),Ke(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||xu,a[r])}function z2(i,t,e){const n=this.cache,s=t.length,a=Co(e,s);$e(n,a)||(i.uniform1iv(this.addr,a),Ke(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Po(mu):r=bu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function B2(i,t,e){const n=this.cache,s=t.length,a=Co(e,s);$e(n,a)||(i.uniform1iv(this.addr,a),Ke(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||gu,a[r])}function G2(i){switch(i){case 5126:return w2;case 35664:return y2;case 35665:return S2;case 35666:return E2;case 35674:return T2;case 35675:return A2;case 35676:return R2;case 5124:case 35670:return C2;case 35667:case 35671:return P2;case 35668:case 35672:return L2;case 35669:case 35673:return I2;case 5125:return D2;case 36294:return k2;case 36295:return N2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return B2}}class H2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v2(e.type)}}class V2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G2(e.type)}}class W2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Ml=/(\w+)(\])?(\[|\.)?/g;function Ph(i,t){i.seq.push(t),i.map[t.id]=t}function X2(i,t,e){const n=i.name,s=n.length;for(Ml.lastIndex=0;;){const a=Ml.exec(n),r=Ml.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Ph(e,c===void 0?new H2(o,i,t):new V2(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new W2(o),Ph(e,u)),e=u}}}class no{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);X2(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Lh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const q2=37297;let Y2=0;function $2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Ih=new Ht;function K2(i){re._getMatrix(Ih,re.workingColorSpace,i);const t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case mo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+$2(i.getShaderSource(t),o)}else return a}function Z2(i,t){const e=K2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const J2={[Pf]:"Linear",[Lf]:"Reinhard",[If]:"Cineon",[Df]:"ACESFilmic",[Nf]:"AgX",[Uf]:"Neutral",[kf]:"Custom"};function Q2(i,t){const e=J2[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ur=new U;function j2(){re.getLuminanceCoefficients(Ur);const i=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function ex(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Ma(i){return i!==""}function kh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function E0(i){return i.replace(ix,sx)}function sx(i,t){const e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return E0(e)}const ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(ax,rx)}function rx(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Fh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const ox={[Ta]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function lx(i){return ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cx={[fs]:"ENVMAP_MODE_REFRACTION"};function hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fx={[U0]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fx[i.combine]||"ENVMAP_BLENDING_NONE"}function dx(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=lx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hx(e),u=ux(e),f=tx(e),d=ex(a),p=s.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ma).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(g=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Q2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Z2("linearToOutputTexel",e.outputColorSpace),j2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),r=E0(r),r=kh(r,e),r=Nh(r,e),o=E0(o),o=kh(o,e),o=Nh(o,e),r=Uh(r),o=Uh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=x+g+r,w=x+m+o,_=Lh(s,s.VERTEX_SHADER,M),S=Lh(s,s.FRAGMENT_SHADER,w);s.attachShader(p,_),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(y){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(S)||"",C=R.trim(),F=I.trim(),X=D.trim();let B=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,S);else{const $=Dh(s,_,"vertex"),tt=Dh(s,S,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+C+`
`+$+`
`+tt)}else C!==""?zt("WebGLProgram: Program Info Log:",C):(F===""||X==="")&&(Y=!1);Y&&(y.diagnostics={runnable:B,programLog:C,vertexShader:{log:F,prefix:g},fragmentShader:{log:X,prefix:m}})}s.deleteShader(_),s.deleteShader(S),b=new no(s,p),E=nx(s,p)}let b;this.getUniforms=function(){return b===void 0&&v(this),b};let E;this.getAttributes=function(){return E===void 0&&v(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,q2)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}let px=0;class mx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new gx(t),e.set(t,n)),n}}class gx{constructor(t){this.id=px++,this.code=t,this.usedTimes=0}}function xx(i){return i===us||i===fo||i===uo}function bx(i,t,e,n,s,a){const r=new Kf,o=new mx,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,E,L,y,R,I){const D=y.fog,C=R.geometry,F=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?y.environment:null,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,B=t.get(b.envMap||F,X),Y=f[b.type];let $=n.precision;b.precision!==null&&($=n.getMaxPrecision(b.precision),$!==b.precision&&zt("WebGLProgram.getParameters:",b.precision,"not supported, using",$,"instead."));const tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,xt=tt!==void 0?tt.length:0;let wt=0;C.morphAttributes.position!==void 0&&(wt=1),C.morphAttributes.normal!==void 0&&(wt=2),C.morphAttributes.color!==void 0&&(wt=3);let Xt,W,rt,ht;if(Y){const _t=li[Y];Xt=_t.vertexShader,W=_t.fragmentShader}else{Xt=b.vertexShader,W=b.fragmentShader;const _t=o.getVertexShaderStage(b),Jt=o.getFragmentShaderStage(b);o.update(b,_t,Jt),rt=_t.id,ht=Jt.id}const St=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Lt=R.isInstancedMesh===!0,oe=R.isBatchedMesh===!0,Rt=!!b.map,ne=!!b.matcap,fe=!!B,jt=fe&&B.isPMREMTexture===!0,Fe=!!b.aoMap,qt=!!b.lightMap,Ge=!!b.bumpMap&&b.wireframe===!1,ue=!!b.normalMap,bn=!!b.displacementMap,He=!!b.emissiveMap,yn=!!b.metalnessMap,Dn=!!b.roughnessMap,kn=b.anisotropy>0,O=b.clearcoat>0,Nn=b.diffuseRoughness>0,Re=b.dispersion>0,Ce=b.retroreflectivity>0,ut=b.iridescence>0,Ve=b.sheen>0,Ut=b.transmission>0,Gt=kn&&!!b.anisotropyMap,P=O&&!!b.clearcoatMap,T=O&&!!b.clearcoatNormalMap,G=O&&!!b.clearcoatRoughnessMap,it=Nn&&!!b.diffuseRoughnessMap,j=ut&&!!b.iridescenceMap,ct=ut&&!!b.iridescenceThicknessMap,dt=Ve&&!!b.sheenColorMap,Z=Ve&&!!b.sheenRoughnessMap,J=!!b.specularMap,ft=!!b.specularColorMap,yt=!!b.specularIntensityMap,k=Ut&&!!b.transmissionMap,K=Ut&&!!b.thicknessMap,st=!!b.gradientMap,ot=!!b.alphaMap,gt=b.alphaTest>0,bt=!!b.alphaHash,Ft=!!b.extensions;let at=Ti;b.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(at=i.toneMapping);const Yt=jt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Pt={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:Xt,fragmentShader:W,defines:b.defines,customVertexShaderID:rt,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:$,batching:oe,batchingColor:oe&&R._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&R.instanceColor!==null,instancingMorph:Lt&&R.morphTexture!==null,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Rt,matcap:ne,envMap:fe,envMapMode:fe&&B.mapping,envMapPMREM:jt,envMapMaxLod:jt?Yt.length-1:null,envMapSize:jt?Yt[0].width:null,aoMap:Fe,lightMap:qt,bumpMap:Ge,normalMap:ue,displacementMap:bn,emissiveMap:He,normalMapObjectSpace:ue&&b.normalMapType===Kd,normalMapTangentSpace:ue&&b.normalMapType===M0,packedNormalMap:ue&&b.normalMapType===M0&&xx(b.normalMap.format),metalnessMap:yn,roughnessMap:Dn,anisotropy:kn,anisotropyMap:Gt,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Nn,diffuseRoughnessMap:it,dispersion:Re,retroreflection:Ce,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Ve,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ft,specularIntensityMap:yt,transmission:Ut,transmissionMap:k,thicknessMap:K,gradientMap:st,opaque:b.transparent===!1&&b.blending===Aa&&b.alphaToCoverage===!1,alphaMap:ot,alphaTest:gt,alphaHash:bt,combine:b.combine,mapUv:Rt&&d(b.map.channel),aoMapUv:Fe&&d(b.aoMap.channel),lightMapUv:qt&&d(b.lightMap.channel),bumpMapUv:Ge&&d(b.bumpMap.channel),normalMapUv:ue&&d(b.normalMap.channel),displacementMapUv:bn&&d(b.displacementMap.channel),emissiveMapUv:He&&d(b.emissiveMap.channel),metalnessMapUv:yn&&d(b.metalnessMap.channel),roughnessMapUv:Dn&&d(b.roughnessMap.channel),anisotropyMapUv:Gt&&d(b.anisotropyMap.channel),clearcoatMapUv:P&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(b.sheenRoughnessMap.channel),specularMapUv:J&&d(b.specularMap.channel),specularColorMapUv:ft&&d(b.specularColorMap.channel),specularIntensityMapUv:yt&&d(b.specularIntensityMap.channel),transmissionMapUv:k&&d(b.transmissionMap.channel),thicknessMapUv:K&&d(b.thicknessMap.channel),alphaMapUv:ot&&d(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ue||kn),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(Rt||ot),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&ue===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:wt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(_t=>_t.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Rt&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:He&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zn,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function g(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)E.push(L),E.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(m(E,b),x(E,b)),E.push(b.customProgramCacheKey),E.join()}function m(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function x(b,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function M(b){const E=f[b.type];let L;if(E){const y=li[E];L=Op.clone(y.uniforms)}else L=b.uniforms;return L}function w(b,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new dx(i,E,b,s),c.push(L),h.set(E,L)),L}function _(b){if(--b.usedTimes===0){const E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:M,acquireProgram:w,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:v}}function _x(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zh(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,g,m,x){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:p,materialVariant:r(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:x},i[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=p,M.materialVariant=r(f),M.groupOrder=g,M.renderOrder=f.renderOrder,M.z=m,M.group=x),t++,M}function l(f,d,p,g,m,x,M){M.reversedDepth===!0&&(m=-m);const w=o(f,d,p,g,m,x);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(f,d,p,g,m,x){const M=o(f,d,p,g,m,x);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||Mx),n.length>1&&n.sort(d||Oh),s.length>1&&s.sort(d||Oh)}function u(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function vx(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new zh,i.set(n,[r])):s>=a.length?(r=new zh,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function wx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Nt};break;case"SpotLight":e={position:new U,direction:new U,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function yx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Sx=0;function Ex(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tx(i){const t=new wx,e=yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,a=new Zt,r=new Zt;function o(c){let h=0,u=0,f=0,d=0,p=0,g=0,m=0,x=0,M=0,w=0,_=0,S=0,v=0,b=0,E=0,L=0;c.sort(Ex);for(let R=0,I=c.length;R<I;R++){const D=c[R],C=D.color,F=D.intensity,X=D.distance;let B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===us?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=C.r*F,u+=C.g*F,f+=C.b*F;else if(D.isSunLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,tt=e.get(D);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=B;const xt=$.getViewportCount();for(let wt=0;wt<xt;wt++)n.sunShadowMatrix[g+wt]=$.getMatrix(wt),n.sunShadowCascade[g+wt]=$._cascadeData[wt];g+=xt,p++}n.sun[d]=Y,d++}else if(D.isDirectionalLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,tt=e.get(D);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=D.shadow.matrix,S++}n.directional[m]=Y,m++}else if(D.isSpotLight){const Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(C).multiplyScalar(F),Y.distance=X,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[M]=Y;const $=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,$.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[M]=$.matrix,D.castShadow){const tt=e.get(D);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=B,b++}M++}else if(D.isRectAreaLight){const Y=t.get(D);Y.color.copy(C).multiplyScalar(F),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=Y,w++}else if(D.isPointLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const $=D.shadow,tt=e.get(D);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,tt.shadowCameraNear=$.camera.near,tt.shadowCameraFar=$.camera.far,n.pointShadow[x]=tt,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=D.shadow.matrix,v++}n.point[x]=Y,x++}else if(D.isHemisphereLight){const Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(F),Y.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[_]=Y,_++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const y=n.hash;(y.sunLength!==d||y.directionalLength!==m||y.pointLength!==x||y.spotLength!==M||y.rectAreaLength!==w||y.hemiLength!==_||y.numSunShadows!==p||y.numDirectionalShadows!==S||y.numPointShadows!==v||y.numSpotShadows!==b||y.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=x,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,y.sunLength=d,y.directionalLength=m,y.pointLength=x,y.spotLength=M,y.rectAreaLength=w,y.hemiLength=_,y.numSunShadows=p,y.numDirectionalShadows=S,y.numPointShadows=v,y.numSpotShadows=b,y.numSpotMaps=E,n.version=Sx++)}function l(c,h){let u=0,f=0,d=0,p=0,g=0,m=0;const x=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){const _=c[M];if(_.isSunLight){const S=n.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(x),u++}else if(_.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),f++}else if(_.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(_.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),r.identity(),a.copy(_.matrixWorld),a.premultiply(x),r.extractRotation(a),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){const S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Bh(i){const t=new Tx(i),e=[],n=[],s=[];function a(u){h.camera=u,e.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Ax(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Bh(i),t.set(s,[o])):a>=r.length?(o=new Bh(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Px=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Lx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Gh=new Zt,ua=new U,vl=new U;function Ix(i,t,e){let n=new Ha;const s=new Bt,a=new Bt,r=new me,o=new Vp,l=new Wp,c={},h=e.maxTextureSize,u={[hs]:mn,[mn]:hs,[zn]:zn},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Pe;p.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Te(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let x=this.type;this.render=function(v,b,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Ed&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ta);const L=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Us),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=x!==this.type;D&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=v.length;C<F;C++){const X=v[C],B=X.shadow;if(B===void 0){zt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Y=B.getFrameExtents();s.multiply(Y),a.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/Y.x),s.x=a.x*Y.x,B.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/Y.y),s.y=a.y*Y.y,B.mapSize.y=a.y));const $=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===_a){if(X.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ci(s.x,s.y,{format:us,type:ui,minFilter:_n,magFilter:_n,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Hs(s.x,s.y,Cn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Pi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke}else X.isPointLight?(B.map=new nc(s.x),B.map.depthTexture=new nu(s.x,fi)):(B.map=new ci(s.x,s.y),B.map.depthTexture=new Hs(s.x,s.y,fi)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Pi,this.type===Ta?(B.map.depthTexture.compareFunction=$?Xf:Wf,B.map.depthTexture.minFilter=_n,B.map.depthTexture.magFilter=_n):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,E);const xt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let wt=0;wt<tt;wt++){const Xt=B.getCamera(wt);if(X.isPointLight){const W=B.camera,rt=B.matrix,ht=X.distance||W.far;ht!==W.far&&(W.far=ht,W.updateProjectionMatrix()),ua.setFromMatrixPosition(X.matrixWorld),W.position.copy(ua),vl.copy(W.position),vl.add(Px[wt]),W.up.copy(Lx[wt]),W.lookAt(vl),W.updateMatrixWorld(),rt.makeTranslation(-ua.x,-ua.y,-ua.z),Gh.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Gh,W.coordinateSystem,W.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(B.map),i.clear());const W=B.getViewport(wt);r.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),I.viewport(r)}n=B.getFrustum(wt),_(b,E,Xt,X,xt,this.type)}B.isPointLightShadow!==!0&&this.type===_a&&M(B,E),B.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(L,y,R)};function M(v,b){const E=t.update(g);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new ci(s.x,s.y,{format:us,type:ui}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(b,null,E,f,g,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(b,null,E,d,g,null)}function w(v,b,E,L){let y=null;const R=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)y=R;else if(y=E.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const I=y.uuid,D=b.uuid;let C=c[I];C===void 0&&(C={},c[I]=C);let F=C[D];F===void 0&&(F=y.clone(),C[D]=F,b.addEventListener("dispose",S)),y=F}if(y.visible=b.visible,y.wireframe=b.wireframe,L===_a?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:u[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=E}return y}function _(v,b,E,L,y,R){if(v.visible===!1)return;if(v.layers.test(y)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&R===_a)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);const C=t.update(v),F=v.material;if(Array.isArray(F)){const X=C.groups;for(let B=0,Y=X.length;B<Y;B++){const $=X[B],tt=F[$.materialIndex];if(tt&&tt.visible){const xt=w(v,tt,L,R);v.onBeforeShadow(i,v,b,E,C,xt,$),i.renderBufferDirect(E,null,C,xt,v,$),v.onAfterShadow(i,v,b,E,C,xt,$)}}}else if(F.visible){const X=w(v,F,L,R);v.onBeforeShadow(i,v,b,E,C,X,null),i.renderBufferDirect(E,null,C,X,v,null),v.onAfterShadow(i,v,b,E,C,X,null)}}const D=v.children;for(let C=0,F=D.length;C<F;C++)_(D[C],b,E,L,y,R)}function S(v){v.target.removeEventListener("dispose",S);for(const E in c){const L=c[E],y=v.target.uuid;y in L&&(L[y].dispose(),delete L[y])}}}function Dx(i,t){function e(){let k=!1;const K=new me;let st=null;const ot=new me(0,0,0,0);return{setMask:function(gt){st!==gt&&!k&&(i.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){k=gt},setClear:function(gt,bt,Ft,at,Yt){Yt===!0&&(gt*=at,bt*=at,Ft*=at),K.set(gt,bt,Ft,at),ot.equals(K)===!1&&(i.clearColor(gt,bt,Ft,at),ot.copy(K))},reset:function(){k=!1,st=null,ot.set(-1,0,0,0)}}}function n(){let k=!1,K=!1,st=null,ot=null,gt=null;return{setReversed:function(bt){if(K!==bt){const Ft=t.get("EXT_clip_control");bt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),K=bt;const at=gt;gt=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(bt){bt?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(bt){st!==bt&&!k&&(i.depthMask(bt),st=bt)},setFunc:function(bt){if(K&&(bt=rp[bt]),ot!==bt){switch(bt){case Nl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case za:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=bt}},setLocked:function(bt){k=bt},setClear:function(bt){gt!==bt&&(gt=bt,K&&(bt=1-bt),i.clearDepth(bt))},reset:function(){k=!1,st=null,ot=null,gt=null,K=!1}}}function s(){let k=!1,K=null,st=null,ot=null,gt=null,bt=null,Ft=null,at=null,Yt=null;return{setTest:function(Pt){k||(Pt?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Pt){K!==Pt&&!k&&(i.stencilMask(Pt),K=Pt)},setFunc:function(Pt,_t,Jt){(st!==Pt||ot!==_t||gt!==Jt)&&(i.stencilFunc(Pt,_t,Jt),st=Pt,ot=_t,gt=Jt)},setOp:function(Pt,_t,Jt){(bt!==Pt||Ft!==_t||at!==Jt)&&(i.stencilOp(Pt,_t,Jt),bt=Pt,Ft=_t,at=Jt)},setLocked:function(Pt){k=Pt},setClear:function(Pt){Yt!==Pt&&(i.clearStencil(Pt),Yt=Pt)},reset:function(){k=!1,K=null,st=null,ot=null,gt=null,bt=null,Ft=null,at=null,Yt=null}}}const a=new e,r=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],g=null,m=!1,x=null,M=null,w=null,_=null,S=null,v=null,b=null,E=new Nt(0,0,0),L=0,y=!1,R=null,I=null,D=null,C=null,F=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),B=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=Y>=2);let tt=null,xt={};const wt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),W=new me().fromArray(wt),rt=new me().fromArray(Xt);function ht(k,K,st,ot){const gt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(k,bt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<st;Ft++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(K+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return bt}const St={};St[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),r.setFunc(za),ue(!1),bn(Ic),lt(i.CULL_FACE),qt(Us);function lt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Lt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function oe(k,K){return k===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[k]===K?!1:(i.bindFramebuffer(k,K),f[k]=K,!0)}function Rt(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),f[k]||null}function ne(k,K){let st=p,ot=!1;if(k){st=d.get(K),st===void 0&&(st=[],d.set(K,st));const gt=k.textures;if(st.length!==gt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Ft=gt.length;bt<Ft;bt++)st[bt]=i.COLOR_ATTACHMENT0+bt;st.length=gt.length,ot=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ot=!0);ot&&i.drawBuffers(st)}function fe(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const jt={[Ls]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};jt[Cd]=i.MIN,jt[Pd]=i.MAX;const Fe={[Ld]:i.ZERO,[Id]:i.ONE,[Dd]:i.SRC_COLOR,[Rf]:i.SRC_ALPHA,[zd]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[Cf]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[Gd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Vd]:i.ONE_MINUS_CONSTANT_ALPHA};function qt(k,K,st,ot,gt,bt,Ft,at,Yt,Pt){if(k===Us){m===!0&&(Lt(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),k!==Td){if(k!==x||Pt!==y){if((M!==Ls||S!==Ls)&&(i.blendEquation(i.FUNC_ADD),M=Ls,S=Ls),Pt)switch(k){case Aa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",k);break}else switch(k){case Aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",k);break}w=null,_=null,v=null,b=null,E.set(0,0,0),L=0,x=k,y=Pt}return}gt=gt||K,bt=bt||st,Ft=Ft||ot,(K!==M||gt!==S)&&(i.blendEquationSeparate(jt[K],jt[gt]),M=K,S=gt),(st!==w||ot!==_||bt!==v||Ft!==b)&&(i.blendFuncSeparate(Fe[st],Fe[ot],Fe[bt],Fe[Ft]),w=st,_=ot,v=bt,b=Ft),(at.equals(E)===!1||Yt!==L)&&(i.blendColor(at.r,at.g,at.b,Yt),E.copy(at),L=Yt),x=k,y=!1}function Ge(k,K){k.side===zn?Lt(i.CULL_FACE):lt(i.CULL_FACE);let st=k.side===mn;K&&(st=!st),ue(st),k.blending===Aa&&k.transparent===!1?qt(Us):qt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);const ot=k.stencilWrite;o.setTest(ot),ot&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),yn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(k){R!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),R=k)}function bn(k){k!==yd?(lt(i.CULL_FACE),k!==I&&(k===Ic?i.cullFace(i.BACK):k===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),I=k}function He(k){k!==D&&(B&&i.lineWidth(k),D=k)}function yn(k,K,st){k?(lt(i.POLYGON_OFFSET_FILL),(C!==K||F!==st)&&(C=K,F=st,r.getReversed()&&(K=-K,st=-st),i.polygonOffset(K,st))):Lt(i.POLYGON_OFFSET_FILL)}function Dn(k){k?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function kn(k){k===void 0&&(k=i.TEXTURE0+X-1),tt!==k&&(i.activeTexture(k),tt=k)}function O(k,K,st){st===void 0&&(tt===null?st=i.TEXTURE0+X-1:st=tt);let ot=xt[st];ot===void 0&&(ot={type:void 0,texture:void 0},xt[st]=ot),(ot.type!==k||ot.texture!==K)&&(tt!==st&&(i.activeTexture(st),tt=st),i.bindTexture(k,K||St[k]),ot.type=k,ot.texture=K)}function Nn(){const k=xt[tt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(k){he("WebGLState:",k)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(k){he("WebGLState:",k)}}function ut(){try{i.texSubImage2D(...arguments)}catch(k){he("WebGLState:",k)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(k){he("WebGLState:",k)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(k){he("WebGLState:",k)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){he("WebGLState:",k)}}function P(){try{i.texStorage2D(...arguments)}catch(k){he("WebGLState:",k)}}function T(){try{i.texStorage3D(...arguments)}catch(k){he("WebGLState:",k)}}function G(){try{i.texImage2D(...arguments)}catch(k){he("WebGLState:",k)}}function it(){try{i.texImage3D(...arguments)}catch(k){he("WebGLState:",k)}}function j(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function ct(k,K){u[k]!==K&&(i.pixelStorei(k,K),u[k]=K)}function dt(k){W.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function Z(k){rt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),rt.copy(k))}function J(k,K){let st=c.get(K);st===void 0&&(st=new WeakMap,c.set(K,st));let ot=st.get(k);ot===void 0&&(ot=i.getUniformBlockIndex(K,k.name),i.uniformBlockBinding(K,ot,ot),st.set(k,ot))}function ft(k,K,st){const gt=c.get(K).get(k);l[gt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,st),l[gt]=st)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,xt={},f={},l={},d=new WeakMap,p=[],g=null,m=!1,x=null,M=null,w=null,_=null,S=null,v=null,b=null,E=new Nt(0,0,0),L=0,y=!1,R=null,I=null,D=null,C=null,F=null,W.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:Lt,bindFramebuffer:oe,getBoundFramebuffer:Rt,drawBuffers:ne,useProgram:fe,setBlending:qt,setMaterial:Ge,setFlipSided:ue,setCullFace:bn,setLineWidth:He,setPolygonOffset:yn,setScissorTest:Dn,activeTexture:kn,bindTexture:O,unbindTexture:Nn,compressedTexImage2D:Re,compressedTexImage3D:Ce,texImage2D:G,texImage3D:it,pixelStorei:ct,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ft,texStorage2D:P,texStorage3D:T,texSubImage2D:ut,texSubImage3D:Ve,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Gt,scissor:dt,viewport:Z,reset:yt}}function kx(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,g=new FinalizationRegistry(P=>p.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return m?new OffscreenCanvas(P,T):go("canvas")}function M(P,T,G){let it=1;const j=Gt(P);if((j.width>G||j.height>G)&&(it=G/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ct=Math.floor(it*j.width),dt=Math.floor(it*j.height);f===void 0&&(f=x(ct,dt));const Z=T?x(ct,dt):f;return Z.width=ct,Z.height=dt,Z.getContext("2d").drawImage(P,0,0,ct,dt),zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+dt+")."),Z}else return"data"in P&&zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function w(P){return P.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,T,G,it,j,ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),G===i.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),T===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),G===i.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),G===i.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),T===i.RGBA){const J=ct?mo:re.getTransfer(j);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=J===de?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),G===i.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function b(P,T){let G;return P?T===null||T===fi||T===Gs?G=i.DEPTH24_STENCIL8:T===Cn?G=i.DEPTH32F_STENCIL8:T===Ba&&(G=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===Gs?G=i.DEPTH_COMPONENT24:T===Cn?G=i.DEPTH_COMPONENT32F:T===Ba&&(G=i.DEPTH_COMPONENT16),G}function E(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==ke&&P.minFilter!==_n?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){const T=new WeakRef(P);n.get(P).__ref=T,p.add(T),g.register(P,T,T)}function y(P){const T=n.get(P).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function R(P){D(P.target)}function I(P){C(P.target)}function D(P){P.removeEventListener("dispose",R),y(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function C(P){P.removeEventListener("dispose",I),y(P),Y(P)}function F(){for(const P of p){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):D(T))}p.clear(),u.clear()}function X(P){const T=n.get(P);if(T.__webglInit===void 0)return;const G=P.source,it=d.get(G);if(it){const j=it[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(P),Object.keys(it).length===0&&d.delete(G)}n.remove(P)}function B(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const G=P.source,it=d.get(G);delete it[T.__cacheKey],r.memory.textures--}function Y(P){const T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const G=P.depthTexture;if(G&&G.renderTarget===P&&D(G),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let ct=0;ct<T.__webglFramebuffer[j].length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[j][ct]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const it=P.textures;for(let j=0,ct=it.length;j<ct;j++){const dt=n.get(it[j]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),r.memory.textures--),n.remove(it[j])}n.remove(P)}let $=0;function tt(){$=0}function xt(){return $}function wt(P){$=P}function Xt(){const P=$;return P>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,P}function W(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function rt(P,T){const G=n.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const it=P.image;if(it===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{qt(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function ht(P,T){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){qt(G,P,T);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function St(P,T){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){qt(G,P,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function lt(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Ge(G,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}const Lt={[Hl]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},oe={[ke]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[Uc]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Yd]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},Rt={[Jd]:i.NEVER,[qf]:i.ALWAYS,[Qd]:i.LESS,[Wf]:i.LEQUAL,[jd]:i.EQUAL,[Xf]:i.GEQUAL,[tp]:i.GREATER,[ep]:i.NOTEQUAL};function ne(P,T){let G=T.magFilter,it=T.minFilter;if(T.type===Cn&&T.format!==Pi&&T.format!==vi&&t.has("OES_texture_float_linear")===!1&&((G!==ke||it!==ke&&it!==Wo)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ke,it=it!==ke&&it!==_n&&T.mipmaps.length>0?Wo:ke),i.texParameteri(P,i.TEXTURE_WRAP_S,Lt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Lt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Lt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,oe[G]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,oe[it]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Rt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ke||T.minFilter!==Uc&&T.minFilter!==Bs||T.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function fe(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",R),L(T));const it=T.source;let j=d.get(it);j===void 0&&(j={},d.set(it,j));const ct=W(T);if(ct!==P.__cacheKey){j[ct]===void 0&&(j[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),j[ct].usedTimes++;const dt=j[P.__cacheKey];dt!==void 0&&(j[P.__cacheKey].usedTimes--,dt.usedTimes===0&&B(T)),P.__cacheKey=ct,P.__webglTexture=j[ct].texture}return G}function jt(P,T,G){return Math.floor(Math.floor(P/G)/T)}function Fe(P,T,G,it){const ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,it,T.data);else{ct.sort((yt,k)=>yt.start-k.start);let dt=0;for(let yt=1;yt<ct.length;yt++){const k=ct[dt],K=ct[yt],st=k.start+k.count,ot=jt(K.start,T.width,4),gt=jt(k.start,T.width,4);K.start<=st+1&&ot===gt&&jt(K.start+K.count-1,T.width,4)===ot?k.count=Math.max(k.count,K.start+K.count-k.start):(++dt,ct[dt]=K)}ct.length=dt+1;const Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let yt=0,k=ct.length;yt<k;yt++){const K=ct[yt],st=Math.floor(K.start/4),ot=Math.ceil(K.count/4),gt=st%T.width,bt=Math.floor(st/T.width),Ft=ot,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,gt,bt,Ft,at,G,it,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function qt(P,T,G){let it=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=i.TEXTURE_3D);const j=fe(P,T),ct=T.source;e.bindTexture(it,P.__webglTexture,i.TEXTURE0+G);const dt=n.get(ct);if(ct.version!==dt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const at=re.getPrimaries(re.workingColorSpace),Yt=T.colorSpace===zi?null:re.getPrimaries(T.colorSpace),Pt=T.colorSpace===zi||at===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let J=M(T.image,!1,s.maxTextureSize);J=Ut(T,J);const ft=a.convert(T.format,T.colorSpace),yt=a.convert(T.type);let k=v(T.internalFormat,ft,yt,T.normalized,T.colorSpace,T.isVideoTexture);ne(it,T);let K;const st=T.mipmaps,ot=T.isVideoTexture!==!0,gt=dt.__version===void 0||j===!0,bt=ct.dataReady,Ft=E(T,J);if(T.isDepthTexture)k=b(T.format===vi,T.type),gt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,k,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,k,J.width,J.height,0,ft,yt,null));else if(T.isDataTexture)if(st.length>0){ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Ft,k,st[0].width,st[0].height);for(let at=0,Yt=st.length;at<Yt;at++)K=st[at],ot?bt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ft,yt,K.data):e.texImage2D(i.TEXTURE_2D,at,k,K.width,K.height,0,ft,yt,K.data);T.generateMipmaps=!1}else ot?(gt&&e.texStorage2D(i.TEXTURE_2D,Ft,k,J.width,J.height),bt&&Fe(T,J,ft,yt)):e.texImage2D(i.TEXTURE_2D,0,k,J.width,J.height,0,ft,yt,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ot&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,k,st[0].width,st[0].height,J.depth);for(let at=0,Yt=st.length;at<Yt;at++)if(K=st[at],T.format!==Zn)if(ft!==null)if(ot){if(bt)if(T.layerUpdates.size>0){const Pt=Mh(K.width,K.height,T.format,T.type);for(const _t of T.layerUpdates){const Jt=K.data.subarray(_t*Pt/K.data.BYTES_PER_ELEMENT,(_t+1)*Pt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,_t,K.width,K.height,1,ft,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,J.depth,ft,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,k,K.width,K.height,J.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,J.depth,ft,yt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,k,K.width,K.height,J.depth,0,ft,yt,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Ft,k,st[0].width,st[0].height);for(let at=0,Yt=st.length;at<Yt;at++)K=st[at],T.format!==Zn?ft!==null?ot?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ft,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,k,K.width,K.height,0,K.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?bt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ft,yt,K.data):e.texImage2D(i.TEXTURE_2D,at,k,K.width,K.height,0,ft,yt,K.data)}else if(T.isDataArrayTexture)if(ot){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,k,J.width,J.height,J.depth),bt)if(T.layerUpdates.size>0){const at=Mh(J.width,J.height,T.format,T.type);for(const Yt of T.layerUpdates){const Pt=J.data.subarray(Yt*at/J.data.BYTES_PER_ELEMENT,(Yt+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,J.width,J.height,1,ft,yt,Pt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ft,yt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,J.width,J.height,J.depth,0,ft,yt,J.data);else if(T.isData3DTexture)ot?(gt&&e.texStorage3D(i.TEXTURE_3D,Ft,k,J.width,J.height,J.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ft,yt,J.data)):e.texImage3D(i.TEXTURE_3D,0,k,J.width,J.height,J.depth,0,ft,yt,J.data);else if(T.isFramebufferTexture){if(gt)if(ot)e.texStorage2D(i.TEXTURE_2D,Ft,k,J.width,J.height);else{let at=J.width,Yt=J.height;for(let Pt=0;Pt<Ft;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,k,at,Yt,0,ft,yt,null),at>>=1,Yt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==at){at.appendChild(J),u.add(T),at.onpaint=Jt=>{const Oe=Jt.changedElements;for(const Bn of u)Oe.includes(Bn.image)&&(Bn.needsUpdate=!0)},at.requestPaint();return}let Yt;try{Yt=at.getElementImageDefaultSize(J)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;at.requestPaint();return}const Pt=Math.ceil(Yt.width),_t=Math.ceil(Yt.height);if(Pt===0||_t===0)return;(gt||P.__width!==Pt||P.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Pt,P.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Pt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ot&&gt){const at=Gt(st[0]);e.texStorage2D(i.TEXTURE_2D,Ft,k,at.width,at.height)}for(let at=0,Yt=st.length;at<Yt;at++)K=st[at],ot?bt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ft,yt,K):e.texImage2D(i.TEXTURE_2D,at,k,ft,yt,K);T.generateMipmaps=!1}else if(ot){if(gt){const at=Gt(J);e.texStorage2D(i.TEXTURE_2D,Ft,k,at.width,at.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,yt,J)}else e.texImage2D(i.TEXTURE_2D,0,k,ft,yt,J);w(T)&&T.mipmapsAutoUpdate===!0&&_(it),dt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ge(P,T,G){if(T.image.length!==6)return;const it=fe(P,T),j=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const ct=n.get(j);if(j.version!==ct.__version||it===!0){e.activeTexture(i.TEXTURE0+G);const dt=re.getPrimaries(re.workingColorSpace),Z=T.colorSpace===zi?null:re.getPrimaries(T.colorSpace),J=T.colorSpace===zi||dt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ft=T.isCompressedTexture||T.image[0].isCompressedTexture,yt=T.image[0]&&T.image[0].isDataTexture,k=[];for(let _t=0;_t<6;_t++)!ft&&!yt?k[_t]=M(T.image[_t],!0,s.maxCubemapSize):k[_t]=yt?T.image[_t].image:T.image[_t],k[_t]=Ut(T,k[_t]);const K=k[0],st=a.convert(T.format,T.colorSpace),ot=a.convert(T.type);let gt=v(T.internalFormat,st,ot,T.normalized,T.colorSpace);const bt=T.isVideoTexture!==!0,Ft=ct.__version===void 0||it===!0,at=j.dataReady;let Yt=E(T,K);ne(i.TEXTURE_CUBE_MAP,T);let Pt;if(T.isDepthTexture){if(gt=b(T.format===vi,T.type),Ft)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,K.width,K.height,0,st,ot,null)}else if(ft){bt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,K.width,K.height);for(let _t=0;_t<6;_t++){Pt=k[_t].mipmaps;for(let Jt=0;Jt<Pt.length;Jt++){const Oe=Pt[Jt];T.format!==Zn?st!==null?bt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Oe.width,Oe.height,st,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,gt,Oe.width,Oe.height,0,Oe.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Oe.width,Oe.height,st,ot,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,gt,Oe.width,Oe.height,0,st,ot,Oe.data)}}}else{if(Pt=T.mipmaps,bt&&Ft){Pt.length>0&&Yt++;const _t=Gt(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(yt){bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,k[_t].width,k[_t].height,st,ot,k[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,k[_t].width,k[_t].height,0,st,ot,k[_t].data);for(let Jt=0;Jt<Pt.length;Jt++){const Bn=Pt[Jt].image[_t].image;bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,Bn.width,Bn.height,st,ot,Bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,gt,Bn.width,Bn.height,0,st,ot,Bn.data)}}else{bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,st,ot,k[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,st,ot,k[_t]);for(let Jt=0;Jt<Pt.length;Jt++){const Oe=Pt[Jt];bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,st,ot,Oe.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,gt,st,ot,Oe.image[_t])}}}w(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ct.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ue(P,T,G,it,j,ct){const dt=a.convert(G.format,G.colorSpace),Z=a.convert(G.type),J=v(G.internalFormat,dt,Z,G.normalized,G.colorSpace),ft=n.get(T),yt=n.get(G);if(yt.__renderTarget=T,!ft.__hasExternalTextures){const k=Math.max(1,T.width>>ct),K=Math.max(1,T.height>>ct);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,J,k,K,T.depth,0,dt,Z,null):e.texImage2D(j,ct,J,k,K,0,dt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ut(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,j,yt.__webglTexture,0,Ce(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,j,yt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(P,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const it=T.depthTexture,j=it&&it.isDepthTexture?it.type:null,ct=b(T.stencilBuffer,j),dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(T),ct,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(T),ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,P)}else{const it=T.textures;for(let j=0;j<it.length;j++){const ct=it[j],dt=a.convert(ct.format,ct.colorSpace),Z=a.convert(ct.type),J=v(ct.internalFormat,dt,Z,ct.normalized,ct.colorSpace);ut(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(T),J,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(T),J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(P,T,G){const it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(T.depthTexture);j.__renderTarget=T;const ct=it?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),it?lt(T.depthTexture,0):rt(T.depthTexture,0);const dt=j.__webglTexture,Z=Ce(T),J=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ft=T.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Pi)ut(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ft,J,dt,0);else if(T.depthTexture.format===vi)ut(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ft,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(P){const T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const it=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){const j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=it}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)He(T.__webglFramebuffer[it],P,it);else P.texture.mipmaps.length>0?He(T.__webglFramebuffer[0],P,0):He(T.__webglFramebuffer,P,0);else if(G){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=i.createRenderbuffer(),bn(T.__webglDepthbuffer[it],P,!1);else{const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),bn(T.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(P,T,G){const it=n.get(P);T!==void 0&&ue(it.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&yn(P)}function kn(P){const T=P.texture,G=n.get(P),it=n.get(T);P.addEventListener("dispose",I),L(P);const j=P.textures,ct=P.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=T.version,r.memory.textures++),ct){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[Z][J]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Z=0,J=j.length;Z<J;Z++){const ft=n.get(j[Z]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&ut(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){const J=j[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);const ft=a.convert(J.format,J.colorSpace),yt=a.convert(J.type),k=v(J.internalFormat,ft,yt,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),K=Ce(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,k,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),bn(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ne(i.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)ue(G.__webglFramebuffer[Z][J],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ue(G.__webglFramebuffer[Z],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=j.length;Z<J;Z++){const ft=j[Z],yt=n.get(ft);let k=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,yt.__webglTexture),ne(k,ft),ue(G.__webglFramebuffer,P,ft,i.COLOR_ATTACHMENT0+Z,k,0),w(ft)&&_(k)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),ne(Z,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)ue(G.__webglFramebuffer[J],P,T,i.COLOR_ATTACHMENT0,Z,J);else ue(G.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Z,0);w(T)?_(Z):T.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&yn(P)}function O(P){const T=P.textures;for(let G=0,it=T.length;G<it;G++){const j=T[G];if(w(j)&&j.mipmapsAutoUpdate===!0){const ct=S(P),dt=n.get(j).__webglTexture;e.bindTexture(ct,dt),_(ct),e.unbindTexture()}}}const Nn=[];function Re(P){if(P.samples>0){if(ut(P)===!1){const T=P.textures,G=P.width,it=P.height;let j=i.COLOR_BUFFER_BIT;const ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(P),Z=T.length>1;if(Z)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);const yt=n.get(T[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,G,it,0,0,G,it,j,i.NEAREST),l===!0&&(Nn.length=0,Nn.push(i.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Nn.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);const yt=n.get(T[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ce(P){return Math.min(s.maxSamples,P.samples)}function ut(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ve(P){const T=r.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ut(P,T){const G=P.colorSpace,it=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==po&&G!==zi&&(re.getTransfer(G)===de?(it!==Zn||j!==Rn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",G)),T}function Gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=tt,this.getTextureUnits=xt,this.setTextureUnits=wt,this.setTexture2D=rt,this.setTexture2DArray=ht,this.setTexture3D=St,this.setTextureCube=lt,this.rebindTextures=Dn,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ut,this.dispose=F}function Nx(i,t){function e(n,s=zi){let a;const r=re.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===O0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===z0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Of)return i.BYTE;if(n===zf)return i.SHORT;if(n===Ba)return i.UNSIGNED_SHORT;if(n===F0)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Hf)return i.ALPHA;if(n===Vf)return i.RGB;if(n===Zn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===B0)return i.RED;if(n===G0)return i.RED_INTEGER;if(n===us)return i.RG;if(n===H0)return i.RG_INTEGER;if(n===V0)return i.RGBA_INTEGER;if(n===Qr||n===jr||n===to||n===eo)if(r===de)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Qr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Qr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Wl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Kl||n===Zl||n===Jl||n===Ql||n===fo||n===jl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===$l||n===Kl)return r===de?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Zl)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return a.COMPRESSED_R11_EAC;if(n===Ql)return a.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return a.COMPRESSED_RG11_EAC;if(n===jl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===t0||n===e0||n===n0||n===i0||n===s0||n===a0||n===r0||n===o0||n===l0||n===c0||n===h0||n===f0||n===u0||n===d0)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===t0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===e0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===n0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===i0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===s0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===a0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===r0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===o0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===l0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===c0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===h0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===f0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===u0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===d0)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===p0||n===m0||n===g0)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===p0)return r===de?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===m0)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===g0)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===x0||n===b0||n===uo||n===_0)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===x0)return a.COMPRESSED_RED_RGTC1_EXT;if(n===b0)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_0)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`;class Ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new iu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hn({vertexShader:Ux,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zx extends ps{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const g=typeof XRWebGLBinding<"u",m=new Ox,x={},M=e.getContextAttributes();let w=null,_=null;const S=[],v=[],b=new Bt;let E=null,L=null;const y=new On;y.viewport=new me;const R=new On;R.viewport=new me;const I=[y,R],D=new Yp;let C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rt=S[W];return rt===void 0&&(rt=new el,S[W]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(W){let rt=S[W];return rt===void 0&&(rt=new el,S[W]=rt),rt.getGripSpace()},this.getHand=function(W){let rt=S[W];return rt===void 0&&(rt=new el,S[W]=rt),rt.getHandSpace()};function X(W){const rt=v.indexOf(W.inputSource);if(rt===-1)return;const ht=S[rt];ht!==void 0&&(ht.update(W.inputSource,W.frame,c||r),ht.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let W=0;W<S.length;W++){const rt=v[W];rt!==null&&(v[W]=null,S[W].disconnect(rt))}C=null,F=null,m.reset();for(const W in x)delete x[W];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,_=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),L!==null){const W=L.camera;W.fov=L.fov,W.zoom=L.zoom,W.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,St=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=M.stencil?vi:Pi,St=M.stencil?Gs:fi);const Lt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(Lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ci(f.textureWidth,f.textureHeight,{format:Zn,type:Rn,depthTexture:new Hs(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ht={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ci(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(W){for(let rt=0;rt<W.removed.length;rt++){const ht=W.removed[rt],St=v.indexOf(ht);St>=0&&(v[St]=null,S[St].disconnect(ht))}for(let rt=0;rt<W.added.length;rt++){const ht=W.added[rt];let St=v.indexOf(ht);if(St===-1){for(let Lt=0;Lt<S.length;Lt++)if(Lt>=v.length){v.push(ht),St=Lt;break}else if(v[Lt]===null){v[Lt]=ht,St=Lt;break}if(St===-1)break}const lt=S[St];lt&&lt.connect(ht)}}function $(W,rt){rt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let rt=W.near,ht=W.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),D.near=R.near=y.near=rt,D.far=R.far=y.far=ht,(C!==D.near||F!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,F=D.far),D.layers.mask=W.layers.mask|6,y.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;const St=W.parent,lt=D.cameras;$(D,St);for(let Lt=0;Lt<lt.length;Lt++)$(lt[Lt],St);D.projectionMatrix.copy(y.projectionMatrix),D.projectionMatrixInverse.copy(y.projectionMatrixInverse),L===null&&W.isPerspectiveCamera&&(L={camera:W,fov:W.fov,zoom:W.zoom}),tt(W,D,St)};function tt(W,rt,ht){ht===null?W.matrix.copy(rt.matrixWorld):(W.matrix.copy(ht.matrixWorld),W.matrix.invert(),W.matrix.multiply(rt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=v0*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(W){return x[W]};let xt=null;function wt(W,rt){if(h=rt.getViewerPose(c||r),p=rt,h!==null){const ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let St=!1;ht.length!==D.cameras.length&&(D.cameras.length=0,St=!0);for(let Rt=0;Rt<ht.length;Rt++){const ne=ht[Rt];let fe=null;if(d!==null)fe=d.getViewport(ne);else{const Fe=u.getViewSubImage(f,ne);fe=Fe.viewport,Rt===0&&(t.setRenderTargetTextures(_,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(_))}let jt=I[Rt];jt===void 0&&(jt=new On,jt.layers.enable(Rt),jt.viewport=new me,I[Rt]=jt),jt.matrix.fromArray(ne.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ne.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(fe.x,fe.y,fe.width,fe.height),Rt===0&&(D.matrix.copy(jt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),St===!0&&D.cameras.push(jt)}const lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const Rt=u.getDepthInformation(ht[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(lt&&lt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Rt=0;Rt<ht.length;Rt++){const ne=ht[Rt].camera;if(ne){let fe=x[ne];fe||(fe=new iu,x[ne]=fe);const jt=u.getCameraImage(ne);fe.sourceTexture=jt}}}}for(let ht=0;ht<S.length;ht++){const St=v[ht],lt=S[ht];St!==null&&lt!==void 0&&lt.update(St,rt,c||r)}xt&&xt(W,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}const Xt=new lu;Xt.setAnimationLoop(wt),this.setAnimationLoop=function(W){xt=W},this.dispose=function(){}}}const Bx=new Zt,_u=new Ht;_u.set(-1,0,0,0,1,0,0,0,1);function Gx(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,su(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,w,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?a(m,x):x.isMeshLambertMaterial?(a(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(a(m,x),u(m,x)):x.isMeshPhongMaterial?(a(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(a(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,_)):x.isMeshMatcapMaterial?(a(m,x),p(m,x)):x.isMeshDepthMaterial?a(m,x):x.isMeshDistanceMaterial?(a(m,x),g(m,x)):x.isMeshNormalMaterial?a(m,x):x.isLineBasicMaterial?(r(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,M,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===mn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===mn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);const M=t.get(x),w=M.envMap,_=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_u),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function r(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===mn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){const M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hx(i,t,e,n){let s={},a={};function r(M,w){const _=w.program;n.uniformBlockBinding(M,_,s[M.id])}function o(M,w){let _=s[M.id];_===void 0&&(p(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",m));const S=w.program;n.updateUBOMapping(M,S);const v=t.render.frame;a[M.id]!==v&&(c(M),a[M.id]=v)}function l(M){const w=i.createBuffer(),_=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){const w=s[M.id],_=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,b=_.length;v<b;v++){const E=_[v];if(Array.isArray(E))for(let L=0,y=E.length;L<y;L++)h(E[L],v,L,S);else h(E,v,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,_,S){if(f(M,w,_,S)===!0){const v=M.__offset,b=M.value;if(Array.isArray(b)){let E=0;for(let L=0;L<b.length;L++){const y=b[L],R=g(y,!0);u(y,M.__data,E),E+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,M.__data)}}function u(M,w,_){typeof M=="number"||typeof M=="boolean"?w[_]=M:M.isMatrix3?(w[_]=M.elements[0],w[_+1]=M.elements[1],w[_+2]=M.elements[2],w[_+3]=0,w[_+4]=M.elements[3],w[_+5]=M.elements[4],w[_+6]=M.elements[5],w[_+7]=0,w[_+8]=M.elements[6],w[_+9]=M.elements[7],w[_+10]=M.elements[8],w[_+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-_),_):M.toArray(w,_)}function f(M,w,_,S){const v=M.value,b=w+"_"+_;if(Array.isArray(v)){S[b]===void 0&&(S[b]=[]);const E=S[b];let L=!1;for(let y=0;y<v.length;y++)d(v[y],E,y)===!0&&(L=!0);return L}return d(v,S,b)}function d(M,w,_){if(w[_]===void 0)return typeof M=="number"||typeof M=="boolean"?w[_]=M:ArrayBuffer.isView(M)?w[_]=M.slice():w[_]=M.clone(),!0;{const S=w[_];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return w[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function p(M){const w=M.uniforms;let _=0;const S=16;for(let b=0,E=w.length;b<E;b++){const L=Array.isArray(w[b])?w[b]:[w[b]];for(let y=0,R=L.length;y<R;y++){const I=L[y],D=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(w[b])||Array.isArray(I.value);let F=_;for(let B=0,Y=D.length;B<Y;B++){const $=D[B],tt=g($,C),xt=_%S,wt=xt%tt.boundary,Xt=xt+wt;_+=wt,Xt!==0&&S-Xt<tt.storage&&(_+=S-Xt),B===0&&(F=_),_+=tt.storage}const X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((_-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}const v=_%S;return v>0&&(_+=S-v),M.__size=_,M.__cache={},this}function g(M,w){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){const w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function x(){for(const M in s)i.deleteBuffer(s[M]);s={},a={}}return{bind:r,update:o,dispose:x}}const Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ri=null;function Wx(){return ri===null&&(ri=new K0(Vx,16,16,us,ui),ri.name="DFG_LUT",ri.minFilter=_n,ri.magFilter=_n,ri.wrapS=yi,ri.wrapT=yi,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}class Xx{constructor(t={}){const{canvas:e=sp(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Rn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=d,m=new Set([V0,H0,G0]),x=new Set([Rn,fi,Ba,Gs,O0,z0]),M=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]};let S=null,v=null;const b=[],E=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let R=!1,I=null,D=null,C=null,F=null;this._outputColorSpace=Fn;let X=0,B=0,Y=null,$=-1,tt=null;const xt=new me,wt=new me;let Xt=null;const W=new Nt(0);let rt=0,ht=e.width,St=e.height,lt=1,Lt=null,oe=null;const Rt=new me(0,0,ht,St),ne=new me(0,0,ht,St);let fe=!1;const jt=new Ha,Fe=new J0;let qt=!1,Ge=!1;const ue=new Zt,bn=new U,He=new me,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dn=!1;function kn(){return Y===null?lt:1}let O=n;function Nn(A,N){return e.getContext(A,N)}let Re,Ce,ut,Ve,Ut,Gt,P,T,G,it,j,ct,dt,Z,J,ft,yt,k,K,st,ot,gt,bt;try{const A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${N0}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),O===null){const N="webgl2";if(O=Nn(N,A),O===null)throw Nn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(A){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),he("WebGLRenderer: "+A.message),A}function Ft(){Re=new $g(O),Re.init(),ot=new Nx(O,Re),Ce=new Fg(O,Re,t,ot),ut=new Dx(O,Re),Ce.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),D=O.createFramebuffer(),C=O.createFramebuffer(),F=O.createFramebuffer(),Ve=new Jg(O),Ut=new _x,Gt=new kx(O,Re,ut,Ut,Ce,ot,Ve),P=new Yg(y),T=new Kp(O),gt=new Ng(O,T),G=new Kg(O,T,Ve,gt),it=new jg(O,G,T,gt,Ve),k=new Qg(O,Ce,Gt),J=new Og(Ut),j=new bx(y,P,Re,Ce,gt,J),ct=new Gx(y,Ut),dt=new vx,Z=new Ax(Re),yt=new kg(y,P,ut,it,p,l),ft=new Ix(y,it,Ce),bt=new Hx(O,Ve,Ce,ut),K=new Ug(O,Re,Ve),st=new Zg(O,Re,Ve),Ve.programs=j.programs,y.capabilities=Ce,y.extensions=Re,y.properties=Ut,y.renderLists=dt,y.shadowMap=ft,y.state=ut,y.info=Ve}g!==Rn&&(L=new e2(g,e.width,e.height,o,s,a));const at=new zx(y,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=Re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(A){A===void 0||A===lt||(lt=A,this.setSize(ht,St,!1))},this.getSize=function(A){return A.set(ht,St)},this.setSize=function(A,N,q=!0){if(at.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=A,St=N,e.width=Math.floor(A*lt),e.height=Math.floor(N*lt),q===!0&&(e.style.width=A+"px",e.style.height=N+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(ht*lt,St*lt).floor()},this.setDrawingBufferSize=function(A,N,q){ht=A,St=N,lt=q,e.width=Math.floor(A*q),e.height=Math.floor(N*q),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(g===Rn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(xt)},this.getViewport=function(A){return A.copy(Rt)},this.setViewport=function(A,N,q,H){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,N,q,H),ut.viewport(xt.copy(Rt).multiplyScalar(kn()).round())},this.getScissor=function(A){return A.copy(ne)},this.setScissor=function(A,N,q,H){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,N,q,H),ut.scissor(wt.copy(ne).multiplyScalar(kn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){ut.setScissorTest(fe=A)},this.setOpaqueSort=function(A){Lt=A},this.setTransparentSort=function(A){oe=A},this.getClearColor=function(A){return A.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,q=!0){let H=0;if(A){let V=!1;if(Y!==null){const pt=Y.texture.format;V=m.has(pt)}if(V){const pt=Y.texture.type,Et=x.has(pt),mt=yt.getClearColor(),vt=yt.getClearAlpha(),Dt=mt.r,Ot=mt.g,se=mt.b;Et?(M[0]=Dt,M[1]=Ot,M[2]=se,M[3]=vt,O.clearBufferuiv(O.COLOR,0,M)):(w[0]=Dt,w[1]=Ot,w[2]=se,w[3]=vt,O.clearBufferiv(O.COLOR,0,w))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),L!==null&&L.dispose(),yt.dispose(),dt.dispose(),Z.dispose(),Gt.dispose(),Ut.dispose(),P.dispose(),it.dispose(),G.dispose(),gt.dispose(),bt.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",wc),at.removeEventListener("sessionend",yc),Yi.stop()};function Yt(A){A.preventDefault(),zc("WebGLRenderer: Context Lost."),R=!0}function Pt(){zc("WebGLRenderer: Context Restored."),R=!1;const A=Ve.autoReset,N=ft.enabled,q=ft.autoUpdate,H=ft.needsUpdate,V=ft.type;Ft(),Ve.autoReset=A,ft.enabled=N,ft.autoUpdate=q,ft.needsUpdate=H,ft.type=V}function _t(A){he("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Jt(A){const N=A.target;N.removeEventListener("dispose",Jt),Oe(N)}function Oe(A){Bn(A),Ut.remove(A)}function Bn(A){const N=Ut.get(A).programs;N!==void 0&&(N.forEach(function(q){j.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,q,H,V,pt){N===null&&(N=yn);const Et=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=_d(A,N,q,H,V);ut.setMaterial(H,Et);let vt=q.index,Dt=1;if(H.wireframe===!0){if(vt=G.getWireframeAttribute(q),vt===void 0)return;Dt=2}const Ot=q.drawRange,se=q.attributes.position;let Ct=Ot.start*Dt,te=(Ot.start+Ot.count)*Dt;pt!==null&&(Ct=Math.max(Ct,pt.start*Dt),te=Math.min(te,(pt.start+pt.count)*Dt)),vt!==null?(Ct=Math.max(Ct,0),te=Math.min(te,vt.count)):se!=null&&(Ct=Math.max(Ct,0),te=Math.min(te,se.count));const Ie=te-Ct;if(Ie<0||Ie===1/0)return;gt.setup(V,H,mt,q,vt);let Se,ve=K;if(vt!==null&&(Se=T.get(vt),ve=st,ve.setIndex(Se)),V.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*kn()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(V.isLine){let an=H.linewidth;an===void 0&&(an=1),ut.setLineWidth(an*kn()),V.isLineSegments?ve.setMode(O.LINES):V.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else V.isPoints?ve.setMode(O.POINTS):V.isSprite&&ve.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const an=V._multiDrawStarts,Tt=V._multiDrawCounts,fn=V._multiDrawCount,ce=vt?T.get(vt).bytesPerElement:1,$i=Ut.get(H).currentProgram.getUniforms();for(let rn=0;rn<fn;rn++)$i.setValue(O,"_gl_DrawID",rn),ve.render(an[rn]/ce,Tt[rn])}else if(V.isInstancedMesh)ve.renderInstances(Ct,Ie,V.count);else if(q.isInstancedBufferGeometry){const an=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,an);ve.renderInstances(Ct,Ie,Tt)}else ve.render(Ct,Ie)};function vc(A,N,q,H){I!==null&&A.isNodeMaterial&&I.setObject(H,A),qt===!0&&J.setState(A,q,!1),A.transparent===!0&&A.side===zn&&A.forceSinglePass===!1?(A.side=mn,A.needsUpdate=!0,ia(A,N,H),A.side=hs,A.needsUpdate=!0,ia(A,N,H),A.side=zn):ia(A,N,H)}this.compile=function(A,N,q=null){q===null&&(q=A),I!==null&&I.renderStart(A,N,q),v=Z.get(q),v.init(N),E.push(v),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),A!==q&&A.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),v.setupLights(),I!==null&&I.updateLights(v.state.lightsArray),Ge=this.localClippingEnabled,qt=J.init(this.clippingPlanes,Ge),qt===!0&&J.setGlobalState(this.clippingPlanes,N),I!==null&&ft.render(v.state.shadowsArray,q,N);const H=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pt=V.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const mt=pt[Et];vc(mt,q,N,V),H.add(mt)}else vc(pt,q,N,V),H.add(pt)}),v=E.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(A,N,q=null){const H=this.compile(A,N,q);return new Promise(V=>{function pt(){if(H.forEach(function(Et){const vt=Ut.get(Et).currentProgram;(vt===void 0||vt.isReady())&&H.delete(Et)}),H.size===0){V(A);return}setTimeout(pt,10)}Re.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ho=null;function xd(A){Ho&&Ho(A)}function wc(){Yi.stop()}function yc(){Yi.start()}const Yi=new lu;Yi.setAnimationLoop(xd),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(A){Ho=A,at.setAnimationLoop(A),A===null?Yi.stop():Yi.start()},at.addEventListener("sessionstart",wc),at.addEventListener("sessionend",yc),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(A,N);const q=at.enabled===!0&&at.isPresenting===!0,H=L!==null&&(Y===null||q)&&L.begin(y,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,N,Y),v=Z.get(A,E.length),v.init(N),v.state.textureUnits=Gt.getTextureUnits(),E.push(v),ue.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Fe.setFromArrayCamera(N):jt.setFromProjectionMatrix(ue,Jn,N.reversedDepth),Ge=this.localClippingEnabled,qt=J.init(this.clippingPlanes,Ge),S=dt.get(A,b.length),S.init(),b.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const Et=y.xr.getDepthSensingMesh();Et!==null&&Vo(Et,N,-1/0,y.sortObjects)}Vo(A,N,0,y.sortObjects),S.finish(),I!==null&&I.updateLights(v.state.lightsArray),y.sortObjects===!0&&S.sort(Lt,oe),Dn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Dn&&yt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),qt===!0&&J.beginShadows();const V=v.state.shadowsArray;if(ft.render(V,A,N),qt===!0&&J.endShadows(),(H&&L.hasRenderPass())===!1){const Et=S.opaque,mt=S.transmissive;if(v.setupLights(),N.isArrayCamera){const vt=N.cameras;if(mt.length>0)for(let Dt=0,Ot=vt.length;Dt<Ot;Dt++){const se=vt[Dt];Ec(Et,mt,A,se)}Dn&&yt.render(A);for(let Dt=0,Ot=vt.length;Dt<Ot;Dt++){const se=vt[Dt];Sc(S,A,se,se.viewport)}}else mt.length>0&&Ec(Et,mt,A,N),Dn&&yt.render(A),Sc(S,A,N)}Y!==null&&B===0&&(Gt.updateMultisampleRenderTarget(Y),Gt.updateRenderTargetMipmap(Y)),H&&L.end(y),A.isScene===!0&&A.onAfterRender(y,A,N),gt.resetDefaultState(),$=-1,tt=null,E.pop(),E.length>0?(v=E[E.length-1],Gt.setTextureUnits(v.state.textureUnits),qt===!0&&J.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,I!==null&&I.renderEnd()};function Vo(A,N,q,H){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){const Et=N.isArrayCamera?Fe:jt;if(!A.frustumCulled||A.intersectsFrustum(Et)){H&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ue);const mt=it.update(A),vt=A.material;vt.visible&&S.push(A,mt,vt,q,He.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){const Et=N.isArrayCamera?Fe:jt;if(!A.frustumCulled||A.intersectsFrustum(Et)){const mt=it.update(A),vt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),He.copy(mt.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(ue)),Array.isArray(vt)){const Dt=mt.groups;for(let Ot=0,se=Dt.length;Ot<se;Ot++){const Ct=Dt[Ot],te=vt[Ct.materialIndex];te&&te.visible&&S.push(A,mt,te,q,He.z,Ct,N)}}else vt.visible&&S.push(A,mt,vt,q,He.z,null,N)}}}const pt=A.children;for(let Et=0,mt=pt.length;Et<mt;Et++)Vo(pt[Et],N,q,H)}function Sc(A,N,q,H){const{opaque:V,transmissive:pt,transparent:Et}=A;v.setupLightsView(q),qt===!0&&J.setGlobalState(y.clippingPlanes,q),H&&ut.viewport(xt.copy(H)),V.length>0&&rr(V,N,q),pt.length>0&&rr(pt,N,q),Et.length>0&&rr(Et,N,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ec(A,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[H.id]===void 0){const Ct=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[H.id]=new ci(1,1,{generateMipmaps:!0,type:Ct?ui:Rn,minFilter:Bs,samples:Math.max(4,Ce.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}const pt=v.state.transmissionRenderTarget[H.id],Et=H.viewport||xt;pt.setSize(Et.z*y.transmissionResolutionScale,Et.w*y.transmissionResolutionScale);const mt=y.getRenderTarget(),vt=y.getActiveCubeFace(),Dt=y.getActiveMipmapLevel();y.setRenderTarget(pt),y.getClearColor(W),rt=y.getClearAlpha(),rt<1&&y.setClearColor(16777215,.5),y.clear(),Dn&&yt.render(q);const Ot=y.toneMapping;y.toneMapping=Ti;const se=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),v.setupLightsView(H),qt===!0&&J.setGlobalState(y.clippingPlanes,H),rr(A,q,H),Gt.updateMultisampleRenderTarget(pt),Gt.updateRenderTargetMipmap(pt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let te=0,Ie=N.length;te<Ie;te++){const Se=N[te],{object:ve,geometry:an,material:Tt,group:fn}=Se;if(Tt.side===zn&&ve.layers.test(H.layers)){const ce=Tt.side;Tt.side=mn,Tt.needsUpdate=!0,Tc(ve,q,H,an,Tt,fn),Tt.side=ce,Tt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Gt.updateMultisampleRenderTarget(pt),Gt.updateRenderTargetMipmap(pt))}y.setRenderTarget(mt,vt,Dt),y.setClearColor(W,rt),se!==void 0&&(H.viewport=se),y.toneMapping=Ot}function rr(A,N,q){const H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,pt=A.length;V<pt;V++){const Et=A[V],{object:mt,geometry:vt,group:Dt}=Et;let Ot=Et.material;Ot.allowOverride===!0&&H!==null&&(Ot=H),mt.layers.test(q.layers)&&Tc(mt,N,q,vt,Ot,Dt)}}function Tc(A,N,q,H,V,pt){I!==null&&V.isNodeMaterial&&I.setObject(A,V),A.onBeforeRender(y,N,q,H,V,pt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(y,N,q,H,A,pt),V.transparent===!0&&V.side===zn&&V.forceSinglePass===!1?(V.side=mn,V.needsUpdate=!0,y.renderBufferDirect(q,N,H,V,A,pt),V.side=hs,V.needsUpdate=!0,y.renderBufferDirect(q,N,H,V,A,pt),V.side=zn):y.renderBufferDirect(q,N,H,V,A,pt),A.onAfterRender(y,N,q,H,V,pt)}function Ac(A){let N=0;for(const q of A)q.texture!==null&&N++;return N}function ia(A,N,q){N.isScene!==!0&&(N=yn);const H=Ut.get(A),V=v.state.lights,pt=v.state.shadowsArray,Et=V.state.version,mt=j.getParameters(A,V.state,pt,N,q,v.state.lightProbeGridArray),vt=j.getProgramCacheKey(mt);let Dt=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const Ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=P.get(A.envMap||H.environment,Ot),H.envMapRotation=H.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",Jt),Dt=new Map,H.programs=Dt,H.programVariants=new Map);let se=Dt.get(vt);if(se!==void 0){if(H.currentProgram===se&&H.lightsStateVersion===Et)return Cc(A,mt),se}else mt.uniforms=j.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,q,mt),A.onBeforeCompile(mt,y),se=j.acquireProgram(mt,vt),Dt.set(vt,se),H.uniforms=mt.uniforms;const Ct=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ct.clippingPlanes=J.uniform),Cc(A,mt),H.needsLights=vd(A),H.lightsStateVersion=Et,H.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Ac(v.state.lightProbeGridArray),H.currentProgram=se,H.uniformsList=null,se}function bd(A,N,q,H,V){const pt=Ut.get(A),Et=pt.currentProgram.id+","+H+","+V;let mt=pt.programVariants.get(Et);return mt===void 0?(mt=ia(A,N,q),pt.programVariants.set(Et,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=H,pt.toneMapping=V),mt}function Rc(A){if(A.uniformsList===null){const N=A.currentProgram.getUniforms();A.uniformsList=no.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function Cc(A,N){const q=Ut.get(A);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function _d(A,N,q,H,V){N.isScene!==!0&&(N=yn),Gt.resetTextureUnits();const pt=N.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,mt=Y===null?y.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:re.workingColorSpace,vt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Dt=P.get(H.envMap||Et,vt),Ot=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,se=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,Ie=!!q.morphAttributes.color;let Se=Ti;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Se=y.toneMapping);const ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,an=ve!==void 0?ve.length:0,Tt=Ut.get(H),fn=v.state.lights;if(qt===!0&&(Ge===!0||A!==tt)){const Ae=A===tt&&H.id===$;J.setState(H,A,Ae)}let ce=!1,$i=!1;H.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==fn.state.version||V.isBatchedMesh&&Tt.batching===!1||!V.isBatchedMesh&&Tt.batching===!0||V.isBatchedMesh&&Tt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Tt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Tt.instancing===!1||!V.isInstancedMesh&&Tt.instancing===!0||V.isSkinnedMesh&&Tt.skinning===!1||!V.isSkinnedMesh&&Tt.skinning===!0||V.isInstancedMesh&&Tt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Tt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Tt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Tt.instancingMorph===!1&&V.morphTexture!==null||Tt.envMap!==Dt||H.fog===!0&&Tt.fog!==pt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==se||Tt.morphTargets!==Ct||Tt.morphNormals!==te||Tt.morphColors!==Ie||Tt.morphTargetsCount!==an||Tt.numLightProbeGrids!==Ac(v.state.lightProbeGridArray)?ce=!0:(Tt.outputColorSpace!==mt||Tt.toneMapping!==Se)&&($i=!0):(ce=!0,Tt.__version=H.version);let rn=Tt.currentProgram;(ce===!0||$i===!0)&&(rn=$i===!0?bd(H,N,V,mt,Se):ia(H,N,V),I&&H.isNodeMaterial&&I.onUpdateProgram(H,rn,Tt));let or=!1,Li=!1,Ki=!1;const le=rn.getUniforms(),Ze=Tt.uniforms;if(ut.useProgram(rn.program)&&(or=!0,Li=!0,Ki=!0),H.id!==$&&($=H.id,Li=!0),or||tt!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),le.setValue(O,"projectionMatrix",A.projectionMatrix),le.setValue(O,"viewMatrix",A.matrixWorldInverse);const We=le.map.cameraPosition;We!==void 0&&We.setValue(O,bn.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&le.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,Li=!0,Ki=!0)}if(Tt.needsLights&&(fn.state.sunShadowMap.length>0&&le.setValue(O,"sunShadowMap",fn.state.sunShadowMap,Gt),fn.state.directionalShadowMap.length>0&&le.setValue(O,"directionalShadowMap",fn.state.directionalShadowMap,Gt),fn.state.spotShadowMap.length>0&&le.setValue(O,"spotShadowMap",fn.state.spotShadowMap,Gt),fn.state.pointShadowMap.length>0&&le.setValue(O,"pointShadowMap",fn.state.pointShadowMap,Gt)),V.isSkinnedMesh){le.setOptional(O,V,"bindMatrix"),le.setOptional(O,V,"bindMatrixInverse");const Ae=V.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),le.setValue(O,"boneTexture",Ae.boneTexture,Gt))}V.isBatchedMesh&&(le.setOptional(O,V,"batchingTexture"),le.setValue(O,"batchingTexture",V._matricesTexture,Gt),le.setOptional(O,V,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",V._indirectTexture,Gt),le.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",V._colorsTexture,Gt));const Gn=q.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&k.update(V,q,rn),(Li||Tt.receiveShadow!==V.receiveShadow)&&(Tt.receiveShadow=V.receiveShadow,le.setValue(O,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ze.envMapIntensity.value=N.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Wx()),Li){if(le.setValue(O,"toneMappingExposure",y.toneMappingExposure),Tt.needsLights&&Md(Ze,Ki),pt&&H.fog===!0&&ct.refreshFogUniforms(Ze,pt),ct.refreshMaterialUniforms(Ze,H,lt,St,v.state.transmissionRenderTarget[A.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){const Ae=_;let We=0;for(const ii of v.state.lightProbeGridArray)ii.texture!==null&&(Ae.textures[We]=ii.texture,Ae.min[We]=ii.boundingBox.min,Ae.max[We]=ii.boundingBox.max,Ae.resolution[We]=ii.resolution,Ae.intensity[We]=ii.intensity,We++);for(const ii in Ae)Ae[ii].length=We;Ze.probesSH.value=Ae.textures,Ze.probesMin.value=Ae.min,Ze.probesMax.value=Ae.max,Ze.probesResolution.value=Ae.resolution,Ze.probesIntensity.value=Ae.intensity}no.upload(O,Rc(Tt),Ze,Gt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(no.upload(O,Rc(Tt),Ze,Gt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&le.setValue(O,"center",V.center),le.setValue(O,"modelViewMatrix",V.modelViewMatrix),le.setValue(O,"normalMatrix",V.normalMatrix),le.setValue(O,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const Ae=H.uniformsGroups;for(let We=0,ii=Ae.length;We<ii;We++){const Lc=Ae[We];bt.update(Lc,rn),bt.bind(Lc,rn)}}return rn}function Md(A,N){A.ambientLightColor.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function vd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,N,q){const H=Ut.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ut.get(A.texture).__webglTexture=N,Ut.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){const q=Ut.get(A);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,q=0){Y=A,X=N,B=q;let H=null,V=!1,pt=!1;if(A){const mt=Ut.get(A);if(mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),xt.copy(A.viewport),wt.copy(A.scissor),Xt=A.scissorTest,ut.viewport(xt),ut.scissor(wt),ut.setScissorTest(Xt),$=-1;return}else if(mt.__webglFramebuffer===void 0)Gt.setupRenderTarget(A);else if(mt.__hasExternalTextures)Gt.rebindTextures(A,Ut.get(A.texture).__webglTexture,Ut.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ot=A.depthTexture;if(mt.__boundDepthTexture!==Ot){if(Ot!==null&&Ut.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(A)}}const vt=A.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(pt=!0);const Dt=Ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?H=Dt[N][q]:H=Dt[N],V=!0):A.samples>0&&Gt.useMultisampledRTT(A)===!1?H=Ut.get(A).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[q]:H=Dt,xt.copy(A.viewport),wt.copy(A.scissor),Xt=A.scissorTest}else xt.copy(Rt).multiplyScalar(lt).round(),wt.copy(ne).multiplyScalar(lt).round(),Xt=fe;if(q!==0&&(H=D),ut.bindFramebuffer(O.FRAMEBUFFER,H)&&ut.drawBuffers(A,H),ut.viewport(xt),ut.scissor(wt),ut.setScissorTest(Xt),V){const mt=Ut.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,q)}else if(pt){const mt=N;for(let vt=0;vt<A.textures.length;vt++){const Dt=Ut.get(A.textures[vt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+vt,Dt.__webglTexture,q,mt)}}else if(A!==null&&q!==0){const mt=Ut.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,q)}$=-1};function Pc(A){const N=Ut.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=Ce.textureFormatReadable(A.format),N.__typeReadable=Ce.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,q,H,V,pt,Et,mt=0){if(!(A&&A.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt){const Dt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,vt);try{const Ot=A.textures[mt],se=Ot.format,Ct=Ot.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);const te=Pc(Ot);if(te.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-H&&q>=0&&q<=A.height-V&&O.readPixels(N,q,H,V,ot.convert(se),ot.convert(Ct),pt)}finally{ut.bindFramebuffer(O.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(A,N,q,H,V,pt,Et,mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt)if(N>=0&&N<=A.width-H&&q>=0&&q<=A.height-V){const Dt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,vt);const Ot=A.textures[mt],se=Ot.format,Ct=Ot.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);const te=Pc(Ot);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),O.readPixels(N,q,H,V,ot.convert(se),ot.convert(Ct),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(O.READ_FRAMEBUFFER,Dt);const Se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ap(O,Se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ie),O.deleteSync(Se),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,q=0){const H=Math.pow(2,-q),V=Math.floor(A.image.width*H),pt=Math.floor(A.image.height*H),Et=N!==null?N.x:0,mt=N!==null?N.y:0;Gt.setTexture2D(A,0),ut.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Et,mt,V,pt),ut.unbindTexture()},this.copyTextureToTexture=function(A,N,q=null,H=null,V=0,pt=0){let Et,mt,vt,Dt,Ot,se,Ct,te,Ie;const Se=A.isCompressedTexture?A.mipmaps[pt]:A.image;if(q!==null)Et=q.max.x-q.min.x,mt=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Ot=q.min.y,se=q.isBox3?q.min.z:0;else{const le=Math.pow(2,-V);Et=Math.floor(A.width*le),mt=Math.floor(A.height*le),A.isDataArrayTexture?vt=Se.depth:A.isData3DTexture?vt=Math.floor(Se.depth*le):vt=1,Dt=0,Ot=0,se=0}H!==null?(Ct=H.x,te=H.y,Ie=H.z):(Ct=0,te=0,Ie=0);const ve=ot.convert(N.format),an=ot.convert(N.type);let Tt;N.isData3DTexture?(Gt.setTexture3D(N,0),Tt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),Tt=O.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),Tt=O.TEXTURE_2D),ut.activeTexture(O.TEXTURE0),ut.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const fn=ut.getParameter(O.UNPACK_ROW_LENGTH),ce=ut.getParameter(O.UNPACK_IMAGE_HEIGHT),$i=ut.getParameter(O.UNPACK_SKIP_PIXELS),rn=ut.getParameter(O.UNPACK_SKIP_ROWS),or=ut.getParameter(O.UNPACK_SKIP_IMAGES);ut.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Dt),ut.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,se);const Li=A.isDataArrayTexture||A.isData3DTexture,Ki=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){const le=Ut.get(A),Ze=Ut.get(N),Gn=Ut.get(le.__renderTarget),Ae=Ut.get(Ze.__renderTarget);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let We=0;We<vt;We++)Li&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(A).__webglTexture,V,se+We),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,pt,Ie+We)),O.blitFramebuffer(Dt,Ot,Dt+Et,Ot+mt,Ct,te,Ct+Et,te+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Ut.has(A)){const le=Ut.get(A),Ze=Ut.get(N);ut.bindFramebuffer(O.READ_FRAMEBUFFER,C),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let Gn=0;Gn<vt;Gn++)Li?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.__webglTexture,V,se+Gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,V),Ki?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ze.__webglTexture,pt,Ie+Gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ze.__webglTexture,pt),V!==0?O.blitFramebuffer(Dt,Ot,Dt+Et,Ot+mt,Ct,te,Ct+Et,te+mt,O.COLOR_BUFFER_BIT,O.NEAREST):Ki?O.copyTexSubImage3D(Tt,pt,Ct,te,Ie+Gn,Dt,Ot,Et,mt):O.copyTexSubImage2D(Tt,pt,Ct,te,Dt,Ot,Et,mt);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ki?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Tt,pt,Ct,te,Ie,Et,mt,vt,ve,an,Se.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Tt,pt,Ct,te,Ie,Se.width,Se.height,vt,ve,Se.data):O.texSubImage3D(Tt,pt,Ct,te,Ie,Et,mt,vt,ve,an,Se):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,Ct,te,Et,mt,ve,an,Se.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,Ct,te,Se.width,Se.height,ve,Se.data):O.texSubImage2D(O.TEXTURE_2D,pt,Ct,te,Et,mt,ve,an,Se);ut.pixelStorei(O.UNPACK_ROW_LENGTH,fn),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ce),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,$i),ut.pixelStorei(O.UNPACK_SKIP_ROWS,rn),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,or),pt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Tt),ut.unbindTexture()},this.initRenderTarget=function(A){Ut.get(A).__webglFramebuffer===void 0&&Gt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Gt.setTextureCube(A,0):A.isData3DTexture?Gt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Gt.setTexture2DArray(A,0):Gt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){X=0,B=0,Y=null,ut.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}Kt.colorspace_fragment=`
  { vec3 q = max(gl_FragColor.rgb, 0.0); q.g -= 0.36 * max(0.0, q.g - max(q.r, q.b)); q.b -= 0.2 * max(0.0, q.b - max(q.r, q.g)); float l = dot(q, vec3(0.2126, 0.7152, 0.0722)); q = mix(vec3(l), q, 0.78); q *= mix(vec3(0.9, 0.99, 1.1), vec3(1.05, 1.0, 0.92), smoothstep(0.02, 0.55, l));
    q *= 0.86; q = (q * (2.51 * q + 0.03)) / (q * (2.43 * q + 0.59) + 0.14); gl_FragColor.rgb = clamp(q, 0.0, 1.0); }
  gl_FragColor = linearToOutputTexel( gl_FragColor );`;const Ca=i=>{const t=new Nt(i);return[t.r,t.g,t.b]},Fr=(i,t,e)=>{const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};class qx{pos=[];nor=[];col=[];fx=[];add(t,e,n={}){const s=t.index?t.toNonIndexed():t,a=s.attributes.position,r=s.attributes.normal,o=a.count;s.computeBoundingBox();const{min:l,max:c}=s.boundingBox,h=n.rough??0,u=n.tint??(n.smooth?0:.05),f=typeof n.s=="number"?[n.s,n.s,n.s]:n.s??[1,1,1],d=new Zt().compose(new U(...n.p??[0,0,0]),new jn().setFromEuler(new vn(...n.r??[0,0,0])),new U(f[0],f[1],f[2])),p=new Ht().getNormalMatrix(d),g=Ca(e),m=n.up?Ca(n.up):null,x=n.cap?Ca(n.cap):null,M=[new U,new U,new U],w=new U,_=new U,S=new U,v=d.determinant()<0;for(let b=0;b<o;b+=3){const E=[0,0,0];for(let y=0;y<3;y++){const R=M[y].fromBufferAttribute(a,b+y);if(E[y]=(R.y-l.y)/(c.y-l.y||1),h){const I=[R.x,R.y,R.z].map(D=>Math.round(D*50)/50);R.x+=(Fr(I[0],I[1],I[2])-.5)*h*2,R.y+=(Fr(I[1],I[2],I[0])-.5)*h*2,R.z+=(Fr(I[2],I[0],I[1])-.5)*h*2}R.applyMatrix4(d)}S.crossVectors(_.subVectors(M[1],M[0]),w.subVectors(M[2],M[0])).normalize(),v&&S.negate();const L=1+(Fr(M[0].x+b,M[1].y,M[2].z)-.5)*2*u;for(const y of v?[0,2,1]:[0,1,2]){const R=M[y];this.pos.push(R.x,R.y,R.z),n.smooth?(w.fromBufferAttribute(r,b+y).applyMatrix3(p).normalize(),this.nor.push(w.x,w.y,w.z)):this.nor.push(S.x,S.y,S.z);const I=x&&S.y>(n.capAt??.55)?x:null,D=m?E[y]:0;for(let C=0;C<3;C++)this.col.push((I?I[C]:m?g[C]+(m[C]-g[C])*D:g[C])*L);this.fx.push(n.glow??0,(n.sway??0)*Math.max(0,R.y))}}return this}box(t,e,n,s,a){return this.add(new $s(t,e,n),s,a)}cone(t,e,n,s,a){return this.add(new Ao(t,e,n),s,a)}cyl(t,e,n,s,a,r){return this.add(new To(t,e,n,s),a,r)}rock(t,e,n,s=1){return this.add(new Q0(t,s),e,{rough:t*.12,...n})}ball(t,e,n,s=16){return this.add(new tr(t,s,Math.round(s*.7)),e,{smooth:!0,...n})}ring(t,e,n,s,a=Math.PI*2,r=16){return this.add(new tc(t,e,6,r,a),n,{smooth:!0,...s})}turned(t,e,n,s){return this.add(new j0(t.map(([a,r])=>new Bt(a,r)),e),n,s)}prism(t,e,n,s,a){const r=t/2,o=n/2,l=[[-r,0,o],[r,0,o],[0,e,o],[r,0,-o],[-r,0,-o],[0,e,-o],[r,0,o],[r,0,-o],[0,e,-o],[r,0,o],[0,e,-o],[0,e,o],[-r,0,-o],[-r,0,o],[0,e,o],[-r,0,-o],[0,e,o],[0,e,-o],[-r,0,-o],[r,0,-o],[r,0,o],[-r,0,-o],[r,0,o],[-r,0,o]],c=new Pe;return c.setAttribute("position",new Vt(l.flat(),3)),c.computeVertexNormals(),this.add(c,s,a)}flat(t,e,n){const s=[];for(let r=1;r<t.length-1;r++)s.push(t[0],t[r],t[r+1],t[0],t[r+1],t[r]);const a=new Pe;return a.setAttribute("position",new Vt(s.flat(),3)),a.computeVertexNormals(),this.add(a,e,n)}put(t,e){const n=t.attributes,s=new Zt().compose(new U(...e.p??[0,0,0]),new jn().setFromEuler(new vn(...e.r??[0,0,0])),typeof e.s=="object"?new U(...e.s):new U().setScalar(e.s??1)),a=new Ht().getNormalMatrix(s),r=new U;for(let o=0;o<n.position.count;o++)r.fromBufferAttribute(n.position,o).applyMatrix4(s),this.pos.push(r.x,r.y,r.z),r.fromBufferAttribute(n.normal,o).applyMatrix3(a).normalize(),this.nor.push(r.x,r.y,r.z),this.col.push(n.color.getX(o),n.color.getY(o),n.color.getZ(o)),this.fx.push(n.fx.getX(o),n.fx.getY(o));return this}done(t=!1){if(t){const n=(s,a)=>s.filter((r,o)=>this.nor[Math.floor(o/a/3)*9+1]>-.9);this.pos=n(this.pos,3),this.col=n(this.col,3),this.fx=n(this.fx,2),this.nor=n(this.nor,3)}const e=new Pe;return e.setAttribute("position",new Vt(this.pos,3)),e.setAttribute("normal",new Vt(this.nor,3)),e.setAttribute("color",new Vt(this.col,3)),e.setAttribute("fx",new Vt(this.fx,2)),e}}const z=()=>new qx,Yx=9,ei=(i,t)=>{const e=i.attributes.position,n=i.attributes.normal,s=e.count,a=new Map,r=c=>`${Math.round(e.getX(c)*200)},${Math.round(e.getY(c)*200)},${Math.round(e.getZ(c)*200)}`,o=Ca(t);for(let c=0;c<s;c++){const h=r(c),u=a.get(h)??[0,0,0];u[0]+=n.getX(c),u[1]+=n.getY(c),u[2]+=n.getZ(c),a.set(h,u)}const l={position:[],normal:[],color:[],fx:[]};for(let c=0;c<s;c+=3)for(const h of[0,2,1]){const u=c+h,f=a.get(r(u)),d=Math.hypot(...f)||1;l.position.push(e.getX(u),e.getY(u),e.getZ(u)),l.normal.push(f[0]/d,f[1]/d,f[2]/d),l.color.push(...o),l.fx.push(Yx,0)}for(const[c,h]of[["position",3],["normal",3],["color",3],["fx",2]])i.setAttribute(c,new Vt([...i.attributes[c].array,...l[c]],h));return i},Ee={uTime:{value:0},uBend:{value:new Bt(0,-.0011)},uGlow:{value:.4},uNear:{value:0},uTop:{value:4.4},uRim:{value:new Nt("#ffffff")},uFog:{value:new Nt("#ffffff")},uFogAt:{value:new Bt(40,150)}},Mu="mvPosition.xy += uBend * mvPosition.z * mvPosition.z;";function Pa(i="still"){const t=new Hp({vertexColors:!0});return i==="figure"&&(t.side=zn),t.customProgramCacheKey=()=>`marigold-${i}`,t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ee);const n="float sa = uTime * 2.4 - iw.x * 0.16 - iw.z * 0.16; mat2 sm = mat2(cos(sa), sin(sa), -sin(sa), cos(sa));";e.vertexShader=`attribute vec2 fx; uniform float uTime; uniform vec2 uBend; varying float vGlow, vUp;
`+e.vertexShader.replace("#include <beginnormal_vertex>",`
        #ifdef USE_INSTANCING
          vec3 iw = instanceMatrix[3].xyz;
        #else
          vec3 iw = modelMatrix[3].xyz;
        #endif
        #include <beginnormal_vertex>
        ${i==="spin"?`${n} objectNormal.xz = sm * objectNormal.xz;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vGlow = fx.x;
        ${i==="spin"?"transformed.xz = sm * transformed.xz; transformed.y += sin(uTime * 2.6 + iw.x + iw.z) * 0.07;":""}
        ${i==="still"?"float wave = uTime * 1.9 + iw.x * 0.35 + iw.z * 0.27 + position.x * 0.6 + position.z * 0.5; transformed.x += sin(wave) * fx.y; transformed.z += cos(wave * 0.83) * fx.y * 0.7;":""}
        vUp = transformed.y * ${i==="still"?"1.0":"0.0"};
        ${i==="still"?`#ifdef USE_INSTANCING
          if (fx.x > 8.0) transformed += objectNormal * clamp(0.035 - (modelViewMatrix * vec4(iw, 1.0)).z * 0.0042, 0.05, 0.24);
        #endif`:""}`).replace("#include <project_vertex>",`#include <project_vertex>
${Mu}
gl_Position = projectionMatrix * mvPosition;
        ${i==="still"?"if (fx.x > 8.0) { vec4 behind = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - 0.7, 1.0); gl_Position.z = behind.z / behind.w * gl_Position.w; }":""}`),e.fragmentShader=`varying float vGlow, vUp; uniform float uGlow, uNear, uTop; uniform vec3 uRim;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        ${i==="still"?`if (uNear > 0.0 && vUp > 0.45 && vUp < uTop) {
          // what the runner has just passed would hide the view, so it dissolves in front of the camera
          vec2 q = mod(gl_FragCoord.xy, 4.0); float grain = fract((floor(q.x) * 5.0 + floor(q.y) * 7.0 + floor(q.x) * floor(q.y) * 3.0) / 16.0 + 0.03);
          if (smoothstep(2.6, 5.6, vViewPosition.z) < grain * uNear) discard;
        }`:""}`).replace("#include <emissivemap_fragment>",`${i==="still"?"if (vGlow > 8.0) { totalEmissiveRadiance = diffuseColor.rgb; diffuseColor.rgb = vec3(0.0); } else":""} totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow;
        ${i==="spin"?"totalEmissiveRadiance += diffuseColor.rgb * 0.15;":""}
        ${i==="figure"?"float edge = 1.0 - max(dot(normalize(vViewPosition), normal), 0.0); totalEmissiveRadiance += uRim * edge * edge * edge * 0.24 * smoothstep(-0.15, 0.7, normal.y) + diffuseColor.rgb * 0.05;":""}`)},t}const wl=new Zt,$x=new jn,Kx=new vn,Zx=new U,da=new U;class Jx{constructor(t,e,n,s=!0,a=!1){this.cap=n,this.mesh=new jf(t,e,n),t.computeBoundingSphere();const r=t.boundingSphere;this.wide=r.radius+Math.hypot(r.center.x,r.center.z),this.mesh.instanceMatrix.setUsage(Ra),this.mesh.onBeforeShadow=()=>{this.mesh.count=Math.min(this.shade,this.list.length)},this.mesh.onBeforeRender=()=>{this.mesh.count=Math.min(this.seen,this.list.length)},this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=s,this.mesh.receiveShadow=a,this.mesh.visible=!1}cap;mesh;list=[];wide;add(t,e,n,s=0,a=1){this.list.length>=this.cap&&this.grow();const r={k:this.list.length,pool:this,x:t,z:n,r:0};return this.list.push(r),this.set(r,t,e,n,s,a),this.mesh.visible=!0,this.shade=this.seen=this.list.length,this.stale=!0,r}set(t,e,n,s,a=0,r=1,o=0,l=0){typeof r=="number"?da.setScalar(r):da.set(...r),t.x=e,t.z=s,t.r=this.wide*Math.max(da.x,da.z),this.mesh.setMatrixAt(t.k,wl.compose(Zx.set(e,n,s),$x.setFromEuler(Kx.set(o,a,l,"YXZ")),da)),this.mesh.instanceMatrix.needsUpdate=!0}drop(t){const e=this.list.pop();e!==t&&(this.mesh.getMatrixAt(e.k,wl),this.mesh.setMatrixAt(t.k,wl),e.k=t.k,this.list[t.k]=e),this.mesh.visible=this.list.length>0,this.mesh.instanceMatrix.needsUpdate=!0,t.k=-1,this.shade=this.seen=this.list.length,this.stale=!0}get size(){return this.list.length}grow(){this.mesh.dispatchEvent({type:"dispose"});const t=this.mesh.instanceMatrix,e=new y0(new Float32Array(this.cap*32),16);e.array.set(t.array),e.setUsage(Ra),this.mesh.instanceMatrix=e,this.cap*=2}shade=0;seen=0;stale=!1;swap(t,e){if(t===e)return;const n=this.mesh.instanceMatrix.array,s=this.list[t],a=this.list[e];for(let r=0,o=t*16,l=e*16;r<16;r++,o++,l++){const c=n[o];n[o]=n[l],n[l]=c}this.list[t]=a,this.list[e]=s,a.k=t,s.k=e,this.mesh.instanceMatrix.needsUpdate=!0}sort(t){let e=0;const n=this.list;if(this.mesh.castShadow)for(let a=0;a<n.length;a++)Math.abs(n[a].x-t.sx)<30+Math.min(n[a].r,14)&&Math.abs(n[a].z-t.sz)<30+Math.min(n[a].r,14)&&this.swap(a,e++);this.shade=e;for(let a=e;a<n.length;a++){const r=n[a].x-t.x,o=n[a].z-t.z,l=Math.hypot(r,o),c=n[a].r;(l<8+c||l-c<t.far&&(r*t.fx+o*t.fz+c*1.1)/l>t.cos)&&this.swap(a,e++)}this.seen=e,this.stale=!1}}const Qx=["#7a1f2b","#1d2433","#c9b48a","#2f5a4a"],Ri=[{id:"ponya",name:"Bir",kind:"Night courier from Kathmandu",cost:0,look:{skin:"#b07850",hair:"#14100f",coat:"#8b8a78",hem:"#7b7a69",vest:"#2b3546",legs:"#66665a",boots:"#3a291f",belt:"#8c2f22",scarf:"#8c2f22",hat:"topi",long:.2,arm:"khukuri",flame:!0}},{id:"hiun",name:"Maya",kind:"Mountain guide from Mustang",cost:400,look:{skin:"#bb835c",hair:"#120e0e",coat:"#7a2430",hem:"#5e1b26",legs:"#3a3f4d",boots:"#46342a",belt:"#c79a45",scarf:"#d9d2c2",hat:"band",hatTone:"#c79a45",wide:.88,tall:.96,long:.05,braid:!0,arm:"khukuri",flame:!0}},{id:"bhalu",name:"Karna",kind:"Porter from the high passes",cost:900,look:{skin:"#9a6440",hair:"#15110f",coat:"#5e4632",vest:"#8a7352",legs:"#4a423c",boots:"#33271f",belt:"#b98a3a",scarf:"#2f4a4a",hat:"none",wide:1.17,tall:1.04,beard:"#15110f",bare:!0,arm:"khukuri",flame:!0}},{id:"sano",name:"Dawa",kind:"Climber from Khumbu",cost:2e3,look:{skin:"#a8714b",hair:"#120f10",coat:"#b4531d",hem:"#9a4416",legs:"#333a44",boots:"#4b525c",belt:"#20242b",scarf:"#20242b",hat:"cap",hatTone:"#20242b",goggles:"#e0a23a",wide:1.06,pack:"#2c3a42",arm:"khukuri",flame:!0}}],io={thug:{skin:"#9c6845",hair:"#171213",coat:"#2b2a30",legs:"#24252b",boots:"#17130f",belt:"#6d5a3c",scarf:"#3c3a40",mask:"#3c3a40",hat:"none",bare:!0,arm:"staff"},knife:{skin:"#a8714b",hair:"#0f0c0d",coat:"#43303a",hem:"#372530",legs:"#1d1d22",boots:"#14110f",belt:"#9a8052",scarf:"#6a2430",mask:"#6a2430",hat:"hood",hatTone:"#2c1f28",wide:.93,long:.12,arm:"khukuri"},brute:{skin:"#8d5a3a",hair:"#0f0c0d",coat:"#3a2c22",vest:"#51402f",legs:"#2a2522",boots:"#14100e",belt:"#7a6238",scarf:"#1f1b1b",hat:"none",beard:"#0f0c0d",wide:1.3,tall:1.12,bare:!0,arm:"club"},captain:{skin:"#99663f",hair:"#0f0c0d",coat:"#20262e",hem:"#161a21",legs:"#1a1c22",boots:"#100e0d",belt:"#a5843f",scarf:"#54202a",hat:"cap",hatTone:"#6b727c",steel:"#6b727c",wide:1.1,tall:1.05,long:.16,arm:"sword"},lord:{skin:"#6f6a66",hair:"#0a0809",coat:"#15151b",hem:"#0f0f14",legs:"#101014",boots:"#0c0b0b",belt:"#8a6a2c",scarf:"#15151b",mask:"iron",hat:"hood",hatTone:"#101016",steel:"#3d4049",cloak:"#1b0f14",wide:1.18,tall:1.16,long:.3,arm:"sword"}},jx={skin:"#3f434a",hair:"#a9b2b9",coat:"#828b93",legs:"#777f87",boots:"#33363c",belt:"#828b93",beast:!0,wide:1.55,tall:1,arm:"none"},tb={skin:"#7c1d1c",hair:"#120d10",coat:"#8f1f22",hem:"#7a1a1e",legs:"#d9c79a",boots:"#7c1d1c",belt:"#c2932f",long:.34,wide:1.1,lakhe:!0,arm:"none"},va=[["hips","",0,.95,0],["belly","hips",0,1.06,0],["chest","belly",0,1.25,0],["neck","chest",0,1.49,0],["head","neck",0,1.57,0],["armL","chest",-.188,1.425,0],["foreL","armL",-.188,1.14,0],["handL","foreL",-.188,.89,0],["armR","chest",.188,1.425,0],["foreR","armR",.188,1.14,0],["handR","foreR",.188,.89,0],["legL","hips",-.1,.92,0],["shinL","legL",-.1,.5,0],["footL","shinL",-.1,.09,0],["legR","hips",.1,.92,0],["shinR","legR",.1,.5,0],["footR","shinR",.1,.09,0],["tail1","chest",.03,1.47,.1],["tail2","tail1",.03,1.47,.33],["tail3","tail2",.03,1.47,.56],["back1","chest",0,1.42,.12],["back2","back1",0,1.02,.14],["back3","back2",0,.62,.16],["weapon","handR",.188,.84,0],["lamp","handL",-.188,.83,0],["bow","handL",-.188,.83,0],["sheath","hips",0,1,.13]],Fi=Object.fromEntries(va.map(([i],t)=>[i,t])),eb=.42,nb=.41,T0=i=>{const t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)};class ib{pos=[];nor=[];col=[];fx=[];si=[];sw=[];loft(t,e,n,s={}){const a=s.n??12,r=s.blend??.055,o=s.square??1,l=s.arc??Math.PI*2,c=s.from??0,h=e.length,u=(p,g)=>{const[m,x,M,,w=0,_=0]=e[p],S=c+g/a*l,v=Math.cos(S),b=Math.sin(S),E=L=>Math.sign(L)*Math.pow(Math.abs(L),o);return[w+E(v)*x,m,_+E(b)*M]},f=(p,g)=>{const[,m,x]=e[p],M=c+g/a*l,w=e[Math.max(0,p-1)],_=e[Math.min(h-1,p+1)],S=w[0]-_[0]||.001,v=(w[1]+w[2]-_[1]-_[2])/2/S;let b=Math.cos(M)*Math.max(x,.001),E=Math.sin(M)*Math.max(m,.001);const L=Math.hypot(b,E)||1;b/=L,E/=L;const y=Math.hypot(1,v);return[b/y,-v/y,E/y]},d=p=>{let g=Fi[t[0][0]],m=g,x=0;for(let M=1;M<t.length;M++){const w=T0((t[M][1]+r-p)/(2*r));w>0&&(g=Fi[t[M-1][0]],m=Fi[t[M][0]],x=w)}return[g,m,x]};for(let p=0;p<h-1;p++)for(let g=0;g<a;g++)for(const[m,x]of[[p,g],[p,g+1],[p+1,g],[p,g+1],[p+1,g+1],[p+1,g]]){const M=e[m][3]??n,w=Ca(typeof M=="string"?M:M(m,g)),_=u(m,x);let[S,v,b]=d(_[1]);s.skirt&&_[1]<.93&&(S=Fi.hips,v=Fi[_[0]<0?"legL":"legR"],b=.62*T0((.93-_[1])/.13)*Math.min(1,Math.abs(_[0])/.045)),this.pos.push(..._),this.nor.push(...f(m,x)),this.col.push(...w),this.fx.push(s.glow??0,0),this.si.push(S,v,0,0),this.sw.push(1-b,b,0,0)}return this}piece(t,e){const n=e.done().attributes,s=n.position.count;for(let a=0;a<s;a++)this.pos.push(n.position.getX(a),n.position.getY(a),n.position.getZ(a)),this.nor.push(n.normal.getX(a),n.normal.getY(a),n.normal.getZ(a)),this.col.push(n.color.getX(a),n.color.getY(a),n.color.getZ(a)),this.fx.push(n.fx.getX(a),0),this.si.push(Fi[t],0,0,0),this.sw.push(1,0,0,0);return this}done(){const t=new Pe;for(const[e,n,s]of[["position",this.pos,3],["normal",this.nor,3],["color",this.col,3],["fx",this.fx,2],["skinWeight",this.sw,4]])t.setAttribute(e,new Vt(n,s));return t.setAttribute("skinIndex",new Y0(this.si,4)),t}}const Qe=(i,t)=>{const e=parseInt(i.slice(1),16),n=s=>Math.round(Math.min(255,s*t)).toString(16).padStart(2,"0");return`#${n(e>>16)}${n(e>>8&255)}${n(e&255)}`},sb=(i,t,e,n)=>{const s=[[0,.02],[-.02,-.02],[-.035,0],[-.1,.03],[-.2,.045],[-.3,.02],[-.37,-.04]],a=[[0,-.022],[-.02,-.03],[-.06,-.024],[-.12,-.03],[-.2,-.05],[-.3,-.075],[-.37,-.045]];i.cyl(.017,.02,.13,8,"#3a2417",{p:[t,e,n],smooth:!0}).cyl(.024,.024,.02,8,"#b98f45",{p:[t,e-.07,n]});for(let r=0;r<s.length-1;r++)for(const o of[-1,1]){const l=.006*o,c=[t+l,e-.08+s[r][0],n-s[r][1]],h=[t+l,e-.08+s[r+1][0],n-s[r+1][1]],u=[t+l*.2,e-.08+a[r+1][0],n-a[r+1][1]],f=[t+l*.2,e-.08+a[r][0],n-a[r][1]];i.flat([c,h,u,f],"#cfd6dc",{glow:.12,tint:.02})}return i},ab=(i,t)=>{if(i.arm==="khukuri"&&sb(t,.188,.84,0),i.arm==="staff"&&t.cyl(.019,.024,1.75,7,"#8a6b3c",{p:[.188,.84-.32,0],up:"#a98a52"}).cyl(.03,.03,.08,7,"#5a5048",{p:[.188,.84-1.18,0]}).cyl(.03,.03,.08,7,"#5a5048",{p:[.188,.84+.53,0]}),i.arm==="club"){t.cyl(.025,.075,.92,8,"#5a3b22",{p:[.188,.84-.42,0],up:"#3c2717"});for(let s=0;s<9;s++){const a=s*2.4;t.cone(.016,.07,5,"#8d9299",{p:[.188+Math.cos(a)*.08,.84-.6-s%5*.06,Math.sin(a)*.08],r:[Math.PI/2,0,Math.PI/2-a]})}}if(i.arm==="sword"){t.cyl(.018,.018,.17,8,"#2a1a14",{p:[.188,.84,0]}).box(.05,.03,.2,"#a5843f",{p:[.188,.84-.1,0]}).ball(.028,"#a5843f",{p:[.188,.84+.1,0]},8);for(const s of[-1,1])t.flat([[.188+.006*s,.84-.11,-.03],[.188+.005*s,.84-.75,-.075],[.188,.84-.97,-.12],[.188,.84-.75,-.02],[.188,.84-.11,.03]],"#c3cad1",{glow:.1,tint:.02})}return t};function rb(i){const t=new ib,e=i.wide??1,n=.1*(.6+.4*e),s=.55+.45*e,a=i.beast?.045:0,r=i.bare?i.skin:i.sleeve??i.coat,o=i.hem??i.coat,l=Qe(i.coat,.72),c=Qe(i.skin,.82),h=.93-(i.long??.02)-.07,u=1+(i.long??0)*(i.lakhe?2.4:.9);if(t.loft([["neck"],["chest",1.47]],[[1.6,.045,.05],[1.55,.05*s,.055*s],[1.49,.058*s+a,.06*s+a],[1.45,.085*s,.07*s]],i.skin),t.loft([["chest"],["belly",1.19],["hips",1]],[[1.5,.07*s+a,.066*s+a,l,0,.012],[1.485,.105*s+a,.078*s+a,null,0,.012],[1.462,.158*e+a,.088*s+a,null,0,.01],[1.435,.186*e+a,.104*s+a,null,0,.006],[1.38,.196*e+a,.123*s+a],[1.31,.189*e+a,.132*s+a,null,0,-.006],[1.22,.168*e+a,.122*s+a,null,0,-.004],[1.12,.15*e+a,.11*s+a],[1.05,.15*e+a,.112*s+a],[.98,.165*e+a,.125*s+a,o],[.92,.176*e+a,.135*s+a,o],...(i.long??0)>.1?[[(.92+h)/2,.177*e*(1+u)/2+a,.139*s*(1+u)/2+a,o]]:[],[h,.178*e*u+a,.142*s*u+a,o],[h-.005,.15*e,.11*s,Qe(o,.4)]],i.coat,{n:18,square:.88,skirt:!0}),t.loft([["belly"],["hips",1]],[[1.105,.156*e+a*.6,.116*s+a*.6],[1.1,.164*e,.124*s],[1.02,.166*e,.126*s],[1.012,.15*e,.115*s]],i.belt,{n:16,square:.88}),i.vest&&t.loft([["chest"],["belly",1.19]],[[1.485,.112*s,.086*s,null,0,.012],[1.46,.166*e,.096*s,null,0,.01],[1.435,.193*e,.112*s,null,0,.006],[1.38,.203*e,.131*s],[1.3,.196*e,.139*s,null,0,-.004],[1.18,.17*e,.129*s],[1.095,.162*e,.121*s]],i.vest,{n:16,square:.88,from:-Math.PI/2+.3,arc:Math.PI*2-.6}),i.scarf&&t.loft([["neck"],["chest",1.5]],[[1.555,.06*s,.065*s,null,0,-.004],[1.545,.088*s,.09*s],[1.505,.102*s,.1*s],[1.47,.092*s,.09*s],[1.46,.06*s,.06*s]],i.scarf,{n:12}),i.scarf&&!i.cloak&&t.piece("tail1",z().box(.085,.014,.24,i.scarf,{p:[.03,1.47,.21]})).piece("tail2",z().box(.09,.012,.24,i.scarf,{p:[.03,1.47,.44]})).piece("tail3",z().box(.095,.01,.24,Qe(i.scarf,.85),{p:[.03,1.47,.67]})),i.cloak){const f=i.cloak;t.loft([["back1"],["back2",1.02],["back3",.62]],[[1.47,.13*e,.07,null,0,.05],[1.42,.21*e,.1,null,0,.045],[1.2,.23*e,.09,null,0,.08],[.95,.25*e,.08,null,0,.1],[.6,.28*e,.075,null,0,.12],[.28,.31*e,.07,Qe(f,.7),0,.14]],f,{n:12,from:-.12,arc:Math.PI+.24,blend:.12})}i.pack&&t.piece("chest",z().box(.27,.4,.15,i.pack,{p:[0,1.27,.2],up:Qe(i.pack,1.3)}).cyl(.055,.055,.32,9,"#8c2f22",{p:[0,1.5,.2],r:[0,0,Math.PI/2]}).box(.2,.1,.05,Qe(i.pack,.7),{p:[0,1.2,.29]})),i.steel&&t.loft([["chest"],["belly",1.19]],[[1.43,.15*e,.115*s,null,0,0],[1.4,.2*e,.136*s],[1.3,.2*e,.148*s,null,0,-.008],[1.2,.176*e,.138*s],[1.12,.166*e,.126*s,Qe(i.steel,.6)]],i.steel,{n:14,square:.85});for(const[f,d]of[[-1,"L"],[1,"R"]]){const p=.188*f,g=s+(i.beast?.25:0);i.beast;const m=`arm${d}`,x=`fore${d}`,M=`hand${d}`;t.loft([[m],[x,1.14]],[[1.482,.012,.012,null,p*.8],[1.472,.05*g+a,.05*g+a,null,p*.86],[1.43,.066*g+a,.066*g+a,null,p*.95],[1.34,.058*g+a,.062*g+a,null,p],[1.24,.05*g+a,.053*g+a,null,p],[1.14,.043*g+a,.046*g+a,null,p],[1.08,.046*g+a,.049*g+a,null,p],[.98,.038*g+a,.041*g+a,null,p],[.915,.031*g+a,.034*g+a,null,p],[.905,.024,.026,null,p]],r,{n:10}),i.bare&&!i.beast&&t.loft([[m]],[[1.492,.03,.03,null,p*.78],[1.478,.06*g,.062*g,null,p*.85],[1.43,.074*g,.075*g,null,p*.94],[1.36,.071*g,.074*g,null,p],[1.355,.05*g,.05*g,l,p]],i.vest??i.coat,{n:10}).loft([[x]],[[1.06,.049*g,.052*g,null,p],[1.05,.053*g,.056*g,null,p],[.94,.039*g,.042*g,null,p],[.93,.03,.03,null,p]],i.steel??"#3a2a20",{n:10}),i.steel&&t.loft([[m]],[[1.51,.02,.02,null,p],[1.495,.07*g,.075*g,null,p],[1.43,.09*g,.09*g,null,p*1.02],[1.38,.088*g,.088*g,Qe(i.steel,.65),p*1.03]],i.steel,{n:10}).loft([[x]],[[1.09,.054*g,.057*g,null,p],[.95,.045*g,.048*g,null,p],[.94,.03,.03,null,p]],i.steel,{n:10}),i.lakhe&&t.loft([[x]],[[1.02,.045,.045,null,p],[.96,.075,.078,null,p],[.93,.05,.05,null,p]],"#d9c79a",{n:10}),t.piece(M,z().ball(.041*g,i.skin,{p:[p,.862,-.004],s:[.78,1.25,1.12]},10).ball(.018*g,c,{p:[p-f*.026,.868,-.036],s:[.9,1.5,.9]},7).box(.045*g,.012,.012,c,{p:[p,.842,-.046*g]}))}for(const[f,d]of[[-1,"L"],[1,"R"]]){const p=n*f,g=s+(i.beast?.12:0),m=`leg${d}`,x=`shin${d}`,M=`foot${d}`;t.loft([[m],[x,.5]],[[.965,.05,.06,null,p*.8],[.94,.088*g+a,.1*g+a,null,p*.95],[.84,.09*g+a,.098*g+a,null,p],[.7,.077*g+a,.083*g+a,null,p],[.56,.06*g+a,.066*g+a,null,p],[.5,.056*g+a,.062*g+a,null,p,-.004],[.42,.056*g+a,.064*g+a,null,p,.008],[.34,.057*g+a,.066*g+a,null,p,.012],[.22,.045*g+a,.05*g+a,null,p,.006],[.13,.039*g+a,.043*g+a,null,p]],i.legs,{n:11}),t.loft([[x],[M,.1]],[[.27,.052*g,.058*g,Qe(i.boots,.7),p,.006],[.262,.058*g,.063*g,null,p,.006],[.15,.049*g,.054*g,null,p,.002],[.09,.048*g,.062*g,null,p,-.004],[.05,.046*g,.07*g,null,p,-.008]],i.boots,{n:10,blend:.03}),t.piece(M,z().ball(.05*g,i.boots,{p:[p,.046,-.065],s:[.95,.84,2.15]},12).box(.082*g,.018,.2*g,Qe(i.boots,.55),{p:[p,.01,-.05]})),i.steel&&t.loft([[x]],[[.49,.05*g,.06*g,null,p,-.012],[.47,.062*g,.072*g,null,p,-.012],[.3,.063*g,.075*g,null,p],[.28,.05*g,.05*g,null,p]],i.steel,{n:10})}if(i.beast?lb(t,i):i.lakhe?cb(t):ob(t,i),i.beast){const f={},d=(m,x,M,w,_,S,v)=>(f[m]??=z()).cone(.042,S,5,v,{p:[x,M-S*.42,w],r:[Math.PI-Math.sin(_)*.16,0,Math.cos(_)*.16],s:[1.25,1,.7],tint:.03,smooth:!0});let p=7;const g=()=>(p=p*16807%2147483647,p/2147483647);for(let m=0;m<150;m++){const x=g()*6.283,M=.9+g()*.58,w=.27+Math.max(0,M-1.15)*.22;d(M>1.2?"chest":M>1?"belly":"hips",Math.cos(x)*w,M,Math.sin(x)*(.165+Math.max(0,M-1.1)*.06),x,.24+g()*.16,g()<.4?"#6d757d":"#8a939b")}for(const[m,x]of[[-1,"L"],[1,"R"]])for(let M=0;M<44;M++){const w=g()*6.283,_=.95+g()*.48;d(_>1.14?`arm${x}`:`fore${x}`,.188*m+Math.cos(w)*.09,_,Math.sin(w)*.095,w,.2+g()*.12,g()<.4?"#6d757d":"#8a939b");const S=g()*6.283,v=.2+g()*.6;d(v>.5?`leg${x}`:`shin${x}`,n*m+Math.cos(S)*.115,v,Math.sin(S)*.12,S,.18+g()*.1,g()<.4?"#666d75":"#7f8890")}for(const[m,x]of Object.entries(f))t.piece(m,x)}if(i.arm&&i.arm!=="none"&&t.piece("weapon",ab(i,z())),i.flame){t.piece("lamp",z().cyl(.055,.04,.025,8,"#a5782c",{p:[-.188,.655,0]}).cyl(.045,.045,.012,8,"#a5782c",{p:[-.188,.79,0]}).cone(.05,.04,8,"#8a6224",{p:[-.188,.812,0]}).ring(.028,.005,"#a5782c",{p:[-.188,.845,0]},Math.PI*2,10).cyl(.038,.034,.11,8,"#ffb24a",{p:[-.188,.725,0],glow:2.6,up:"#ffe6a0"}));for(let g=0;g<4;g++){const m=g/4*6.283+.4;t.piece("lamp",z().box(.007,.125,.007,"#8a6224",{p:[-.188+Math.cos(m)*.043,.725,Math.sin(m)*.043]}))}const f=z();for(let g=-6;g<6;g++){const m=g/6*1.05,x=(g+1)/6*1.05,M=.83,w=[Math.cos(m)*.62-.62,Math.sin(m)*.62],_=[Math.cos(x)*.62-.62,Math.sin(x)*.62],S=Math.hypot(_[0]-w[0],_[1]-w[1]);f.box(.028,S*1.08,.032-Math.abs(g+.5)*.003,"#5a3219",{p:[-.188,M+(w[1]+_[1])/2,-(w[0]+_[0])/2*-1-0],r:[Math.atan2(-(_[0]-w[0]),_[1]-w[1])*-1,0,0]})}const d=Math.cos(1.05)*.62-.62,p=Math.sin(1.05)*.62;f.box(.005,p*2,.005,"#e9dfc6",{p:[-.188,.83,-d*-1]}).cyl(.007,.007,.62,5,"#b98f5a",{p:[-.188,.83,0],r:[Math.PI/2,0,0]}).ball(.035,"#ff9a2e",{p:[-.188,.83,-.34],glow:2.6},8),t.piece("bow",f),t.piece("sheath",z().box(.27,.078,.034,"#1e1512",{p:[-.03,1.02,.148],r:[0,0,.24],up:"#33241b"}).box(.024,.085,.042,"#b98f45",{p:[.1,1.052,.148],r:[0,0,.24]}).cyl(.016,.019,.12,8,"#3a2417",{p:[.172,1.07,.148],r:[0,0,Math.PI/2+.24]}))}return t.done()}function ob(i,t){const e=t.skin,n=Qe(e,.78),s=t.mask==="iron",a=[["head"]];i.loft(a,[[1.804,.004,.004,null,0,.012],[1.79,.045,.058,null,0,.011],[1.76,.068,.086,null,0,.008],[1.72,.077,.098,null,0,.004],[1.685,.078,.099],[1.65,.075,.095,null,0,-.002],[1.615,.069,.087,null,0,-.008],[1.585,.058,.072,null,0,-.02],[1.56,.041,.052,n,0,-.034],[1.548,.006,.008,n,0,-.034]],e,{n:14});const r=z().cone(.019,.06,4,e,{p:[0,1.652,-.1],r:[-.32,Math.PI/4,0],smooth:!0,up:n}).ball(.015,n,{p:[0,1.632,-.103],s:[1.25,.75,.9]},7).ball(.026,Qe(e,.66),{p:[0,1.6,-.089],s:[1,.26,.5]},8);for(const o of[-1,1])r.ball(.0155,"#e9e2d6",{p:[o*.031,1.684,-.087],s:[1.15,.6,.6]},8).ball(.0082,"#1a0f0a",{p:[o*.031,1.684,-.0955],s:[1,1,.5]},7).box(.04,.0095,.014,t.hair,{p:[o*.032,1.707,-.092],r:[0,o*.22,o*-.12]}).ball(.02,n,{p:[o*.079,1.668,.006],s:[.5,1.45,.95]},7).ball(.032,e,{p:[o*.043,1.645,-.06],s:[.9,.85,.62]},9);if(i.piece("head",r),t.beard&&i.loft(a,[[1.625,.0735,.092,null,0,-.008],[1.6,.071,.089,null,0,-.014],[1.565,.052,.068,null,0,-.03],[1.52,.03,.04,null,0,-.05],[1.505,.003,.003,null,0,-.055]],t.beard,{n:12}).piece("head",z().box(.062,.012,.016,t.beard,{p:[0,1.616,-.1]})),s){const o="#4a4e57";i.loft(a,[[1.72,.084,.106,null,0,-.004],[1.68,.087,.112,null,0,-.006],[1.62,.078,.104,null,0,-.012],[1.57,.05,.07,null,0,-.032],[1.53,.012,.018,Qe(o,.6),0,-.05]],o,{n:14,from:Math.PI+.25,arc:Math.PI-.5});const l=z();for(const c of[-1,1])l.box(.036,.009,.01,"#ff5a1c",{p:[c*.033,1.684,-.112],r:[0,c*.25,c*.24],glow:3}).box(.006,.075,.008,"#23252b",{p:[c*.02,1.585,-.1],r:[.35,0,0]});l.box(.012,.15,.016,"#6d727c",{p:[0,1.65,-.116],r:[.1,0,0]}),i.piece("head",l)}else t.mask&&i.loft(a,[[1.655,.079,.101,null,0,-.004],[1.64,.083,.107,null,0,-.006],[1.6,.077,.1,null,0,-.012],[1.56,.066,.082,null,0,-.016],[1.5,.07,.078,null,0,-.01]],t.mask,{n:14});i.loft(a,[[1.822,.004,.004,null,0,.018],[1.808,.05,.064,null,0,.017],[1.775,.076,.094,null,0,.014],[1.735,.085,.106,null,0,.012],[1.72,.084,.104,null,0,.014]],t.hair,{n:14}),i.loft(a,[[1.735,.085,.106,null,0,.012],[1.68,.085,.108,null,0,.012],[1.63,.076,.1,null,0,.012],[1.6,.058,.08,null,0,.012]],t.hair,{n:12,from:.08,arc:Math.PI-.16}),t.hat==="topi"&&i.loft(a,[[1.85,.004,.004,null,-.016,.012],[1.846,.05,.072,null,-.013,.012],[1.828,.078,.099,null,-.006,.012],[1.78,.088,.109,null,0,.011],[1.735,.09,.112,null,0,.01],[1.73,.08,.1,"#1d2433",0,.01]].map(o=>o),(o,l)=>Qx[(o*5+l*3+o*l%3)%4],{n:18}),t.hat==="band"&&i.loft(a,[[1.748,.084,.106,null,0,.01],[1.745,.089,.112,null,0,.01],[1.718,.089,.112,null,0,.01],[1.715,.08,.1,null,0,.01]],t.hatTone,{n:14}),t.hat==="cap"&&i.loft(a,[[1.842,.004,.004,null,0,.014],[1.832,.05,.064,null,0,.014],[1.795,.081,.102,null,0,.013],[1.745,.092,.115,null,0,.011],[1.712,.093,.116,Qe(t.hatTone,.7),0,.01],[1.708,.08,.1,null,0,.01]],t.hatTone,{n:14}),t.hat==="hood"&&i.loft([["head"],["chest",1.5]],[[1.85,.005,.005,null,0,.03],[1.84,.05,.07,null,0,.026],[1.8,.088,.112,null,0,.018],[1.73,.103,.126,null,0,.014],[1.65,.104,.122,null,0,.02],[1.57,.108,.116,null,0,.026],[1.48,.15,.13,null,0,.02],[1.45,.17,.14,null,0,.012]],t.hatTone,{n:14,from:-Math.PI/2+.72,arc:Math.PI*2-1.44}),t.goggles&&i.loft(a,[[1.775,.09,.114,null,0,.006],[1.77,.098,.122,null,0,.004],[1.735,.098,.122,null,0,.004],[1.73,.09,.114,null,0,.004]],"#15181d",{n:14}).piece("head",z().ball(.03,t.goggles,{p:[-.036,1.752,-.112],s:[1.15,.8,.4],glow:.4},10).ball(.03,t.goggles,{p:[.036,1.752,-.112],s:[1.15,.8,.4],glow:.4},10)),t.braid&&i.loft([["head"],["back1",1.6]],[[1.7,.02,.02,null,0,.115],[1.66,.035,.035,null,0,.13],[1.6,.028,.028,null,0,.145],[1.56,.034,.034,null,0,.15],[1.5,.027,.027,null,0,.158],[1.45,.032,.032,null,0,.162],[1.38,.025,.025,null,0,.165],[1.33,.029,.029,null,0,.165],[1.26,.022,.022,t.belt,0,.165],[1.23,.018,.018,null,0,.165],[1.16,.004,.004,null,0,.165]],t.hair,{n:7})}function lb(i,t){const e=t.coat,n=t.skin,s=[["head"]];i.loft(s,[[1.86,.01,.01,null,0,.04],[1.83,.075,.09,null,0,.03],[1.77,.115,.14,null,0,.015],[1.7,.13,.155,null,0,.005],[1.62,.135,.15,null,0,0],[1.54,.13,.135,null,0,.01],[1.46,.15,.13,null,0,.02]],e,{n:14});const a=z().ball(.1,n,{p:[0,1.665,-.1],s:[1.02,1.05,.72],up:Qe(n,.8)},14).ball(.085,n,{p:[0,1.585,-.125],s:[1.12,.72,.85],up:Qe(n,1.15)},12).box(.19,.038,.06,Qe(n,.62),{p:[0,1.722,-.158],r:[.25,0,0]}).box(.115,.022,.03,"#170d10",{p:[0,1.572,-.185]}).ball(.022,"#23262c",{p:[0,1.632,-.19],s:[1.6,.8,.7]},8);for(const r of[-1,1]){a.ball(.0135,"#ffb347",{p:[r*.043,1.688,-.166],glow:2.6,s:[1.2,.8,.6]},8).cone(.0125,.055,6,"#efe6d2",{p:[r*.043,1.6,-.193]}).cone(.009,.03,6,"#efe6d2",{p:[r*.02,1.565,-.194],r:[Math.PI,0,0]});for(let o=0;o<5;o++)a.cone(.035,.2,4,o%2?"#6d757d":e,{p:[r*(.105+o*.008),1.62-o*.03,-.075+o*.05],r:[Math.PI,0,r*.35],tint:.1})}for(let r=0;r<5;r++)a.cone(.03,.15,4,r%2?"#6d757d":e,{p:[(r-2)*.036,1.5,-.11],r:[Math.PI-.15,0,0],tint:.1});i.piece("head",a)}function cb(i){const t="#a01f22",e="#c2932f",n=z();i.loft([["head"]],[[1.86,.02,.02,null,0,0],[1.84,.09,.1],[1.77,.125,.135],[1.68,.135,.145],[1.59,.12,.135,null,0,-.01],[1.53,.07,.09,null,0,-.025],[1.51,.01,.01,null,0,-.03]],t,{n:14}),n.box(.1,.026,.03,"#2a0a0c",{p:[0,1.583,-.138]}).cone(.03,.09,4,t,{p:[0,1.67,-.15],r:[-.3,Math.PI/4,0],smooth:!0}).ball(.022,"#e8d9a8",{p:[0,1.775,-.135],glow:.6},8);for(const s of[-1,1])n.ball(.036,"#efe8d8",{p:[s*.056,1.7,-.122],s:[1.15,.85,.55]},10).ball(.015,"#140b0c",{p:[s*.053,1.698,-.142],s:[1,1,.5]},8).box(.072,.016,.02,"#120d10",{p:[s*.058,1.744,-.132],r:[0,s*.2,s*.4]}).cone(.011,.065,6,"#efe6d2",{p:[s*.045,1.615,-.142],r:[0,0,s*.12]}).cone(.045,.1,5,e,{p:[s*.075,1.89,-.085],r:[0,0,-s*.2]});n.cone(.055,.15,5,e,{p:[0,1.915,-.1],glow:.15}).ring(.125,.018,e,{p:[0,1.82,0],r:[Math.PI/2,0,0],s:[1,1.08,1],glow:.1},Math.PI*2,18);for(let s=0;s<26;s++){const a=.15+s/25*(Math.PI-.3),r=s%3;n.cone(.04,.5+r*.07,5,r?"#120d10":"#241a20",{p:[Math.cos(a)*.15,1.62-r*.02,Math.sin(a)*.15+.01],r:[Math.PI+Math.sin(a)*.16,0,Math.cos(a)*.22]})}i.piece("head",n)}const A0=["tilt","lean","spin","go","rise","bx","by","bz","hx","hy","aLx","aLy","aLz","eL","aRx","aRy","aRz","eR","w","tLx","tLz","kL","tRx","tRz","kR"],hb={aLx:.05,aRx:.05,aLz:.12,aRz:.12,eL:.22,eR:.22,tLz:.05,tRz:.05,kL:.04,kR:.04},cn={spin:-.5,bx:-.16,by:-.12,hx:.12,hy:.55,aLx:1.05,aLz:-.05,eL:1.25,aRx:.5,aRz:.3,eR:1.95,w:.5,tLx:.62,kL:.82,tRx:-.28,kR:.62,tLz:.1,tRz:.18},$t=i=>({...cn,...i}),Hh={guard:[[0,cn]],cut:[[0,$t({by:-.75,aRx:2.35,aRz:.5,eR:1.5,w:.2})],[.34,$t({go:.42,spin:.1,by:.75,bx:-.35,aRx:1,aRz:-.55,eR:.2,w:1.2,tLx:.95,kL:.9,tRx:-.7,kR:.3})],[.6,$t({go:.36,spin:0,by:.7,bx:-.3,aRx:.7,aRz:-.65,eR:.5,w:1.1,tLx:.9,kL:.95,tRx:-.65,kR:.4})],[1,cn]],back:[[0,$t({by:.85,aRx:1.35,aRz:-.75,eR:1.5,w:.8})],[.34,$t({go:.45,spin:-.75,by:-.6,bx:-.2,aRx:1.35,aRz:.85,eR:.1,w:1.35,tLx:.9,kL:.85,tRx:-.65,kR:.3})],[.6,$t({go:.38,spin:-.75,by:-.65,aRx:1.25,aRz:1,eR:.3,w:1.2,tLx:.85,kL:.9,tRx:-.6,kR:.4})],[1,cn]],kick:[[0,$t({spin:-.2,bx:.1,tRx:1.5,kR:2.1,tLx:.15,kL:.35,aLx:1.2,aRx:.7})],[.36,$t({go:.5,spin:.1,bx:.42,tRx:1.72,kR:.08,tLx:-.12,kL:.2,aLx:.9,aLz:.5,aRx:.2,aRz:.7,eR:1.2})],[.55,$t({go:.45,spin:.1,bx:.35,tRx:1.6,kR:.3,tLx:-.1,kL:.25})],[1,cn]],chopUp:[[0,cn],[1,$t({go:-.15,spin:-.25,bx:.32,by:-.15,hx:-.1,hy:.25,aRx:2.95,aRz:.12,eR:1.05,w:.1,aLx:2.6,aLz:-.1,eL:1.3,tLx:.35,kL:.5,tRx:-.35,kR:.5})]],chop:[[0,$t({spin:-.25,bx:.3,aRx:2.9,aRz:.1,eR:.9,aLx:2.5,eL:1.2})],[.3,$t({go:.85,spin:-.1,bx:-.75,by:.1,hx:.4,hy:.1,aRx:.95,aRz:-.12,eR:.12,w:1.3,aLx:.9,aLz:-.35,eL:.5,tLx:1.2,kL:1.15,tRx:-.75,kR:.35})],[1,$t({go:.8,spin:-.1,bx:-.8,hx:.35,hy:.1,aRx:.7,aRz:-.1,eR:.2,w:1.2,aLx:.7,aLz:-.3,eL:.5,tLx:1.2,kL:1.25,tRx:-.75,kR:.45})]],swingUp:[[0,cn],[1,$t({go:-.05,spin:-1.05,by:-.75,hy:1.4,aRx:1.45,aRz:1.15,eR:.75,w:1,aLx:1.2,aLz:-.6,eL:1.5,tLx:.5,kL:.75,tRx:-.4,kR:.6})]],swing:[[0,$t({spin:-1,by:-.7,hy:1.3,aRx:1.5,aRz:1.1,eR:.6,w:1.1})],[.32,$t({go:.7,spin:.35,by:.75,hy:-.6,aRx:1.62,aRz:-.35,eR:.06,w:1.45,aLx:.5,aLz:.9,eL:.9,tLx:.95,kL:.9,tRx:-.6,kR:.35})],[1,$t({go:.65,spin:.55,by:.95,hy:-.8,aRx:1.4,aRz:-.6,eR:.35,w:1.3,aLx:.4,aLz:.9,eL:.9,tLx:.95,kL:1,tRx:-.6,kR:.45})]],sweepUp:[[0,cn],[1,$t({spin:-.95,bx:-.45,by:-.7,hx:.5,hy:1.3,aRx:.75,aRz:.95,eR:.5,w:.7,aLx:.9,eL:1.3,tLx:1.35,kL:1.9,tRx:.35,kR:1.7,tLz:.3,tRz:.35})]],sweep:[[0,$t({spin:-.9,bx:-.5,by:-.7,hx:.5,aRx:.75,aRz:.9,eR:.4,tLx:1.35,kL:1.9,tRx:.35,kR:1.7})],[.32,$t({go:.7,spin:.4,bx:-.75,by:.7,hx:.7,hy:-.4,aRx:.72,aRz:-.3,eR:.05,w:1,aLx:.6,aLz:.9,tLx:1.5,kL:1.9,tRx:.2,kR:1.6,tLz:.35,tRz:.4})],[1,$t({go:.65,spin:.55,bx:-.8,by:.85,hx:.6,hy:-.6,aRx:.7,aRz:-.6,eR:.3,tLx:1.5,kL:1.95,tRx:.2,kR:1.65,tLz:.35,tRz:.4})]],open:[[0,{spin:-.2,bx:-.62,hx:-.15,hy:.1,aLx:.35,aLz:.3,eL:.5,aRx:.3,aRz:.25,eR:.3,w:.2,tLx:.75,kL:1.05,tRx:-.2,kR:.75,tLz:.2,tRz:.22}]],hurt:[[0,$t({go:-.1,bx:.3,hx:.5,hy:.7,aLx:.6,aLz:.8,eL:.6,aRx:.4,aRz:.9,eR:.7,tLx:.2,kL:.4})],[.3,$t({go:-.35,spin:.15,bx:.42,by:.35,hx:.55,hy:-.4,aLx:.5,aLz:.9,eL:.5,aRx:.3,aRz:.95,eR:.6,tLx:.45,kL:.4,tRx:-.55,kR:.5})],[1,cn]],hurt2:[[0,$t({bx:-.2,by:-.7,hx:.1,hy:-.7,aLx:.4,aLz:.6,aRz:.8,aRx:.3,eR:.8})],[.3,$t({go:-.3,spin:-.8,bx:-.35,by:-.85,hx:-.2,hy:-.7,aLx:.3,aLz:.7,eL:.8,aRx:.2,aRz:.8,eR:.7,tLx:.7,kL:.9,tRx:-.5,kR:.6})],[1,cn]],block:[[0,$t({go:-.08,bx:.05,aLx:1.5,aLz:-.45,eL:1.75,aRx:1.55,aRz:-.4,eR:1.6,w:.9})],[.5,$t({go:-.16,bx:.1,aLx:1.55,aLz:-.45,eL:1.7,aRx:1.6,aRz:-.4,eR:1.55,w:.9})],[1,cn]],parry:[[0,$t({by:-.3,aRx:1.7,aRz:-.3,eR:1.3,w:1.6})],[.4,$t({go:.2,by:.45,aRx:2.1,aRz:.5,eR:.7,w:1.7,aLx:.8})],[1,cn]],duck:[[0,$t({bx:-.5,tLx:1.2,kL:1.7,tRx:.3,kR:1.5})],[.3,$t({spin:-.25,bx:-.8,hx:.7,aLx:1.5,eL:1.7,aRx:.9,eR:1.9,tLx:1.65,kL:2.35,tRx:.75,kR:2.25,tLz:.3,tRz:.3})],[.75,$t({spin:-.25,bx:-.8,hx:.7,aLx:1.5,eL:1.7,aRx:.9,eR:1.9,tLx:1.65,kL:2.35,tRx:.75,kR:2.25,tLz:.3,tRz:.3})],[1,cn]],hop:[[0,$t({tLx:1,kL:1.5,tRx:.4,kR:1.2})],[.3,$t({bx:-.3,aLx:1.5,aLz:.6,eL:.8,aRx:1.2,aRz:.8,eR:1,tLx:1.65,kL:2.1,tRx:1.15,kR:2.1})],[.7,$t({bx:-.3,aLx:1.4,aLz:.6,eL:.8,aRx:1.1,aRz:.8,eR:1,tLx:1.5,kL:1.9,tRx:1,kR:1.9})],[1,cn]],stepL:[[0,$t({lean:.18,tLz:.5})],[.35,$t({lean:.34,bz:.15,tLz:.62,tRz:-.1,tLx:.75,kL:1.1,aLz:.5})],[1,cn]],stepR:[[0,$t({lean:-.18,tRz:.5})],[.35,$t({lean:-.34,bz:-.15,tRz:.62,tLz:-.1,kL:1,aRz:.7})],[1,cn]],fallen:[[0,$t({bx:.4,hx:.6,aLx:1.2,aLz:1.1,aRx:1,aRz:1.2,eL:.4,eR:.4})],[.3,{tilt:.75,go:-.9,rise:.32,bx:.15,hx:-.35,aLx:1.9,aLz:.7,aRx:1.7,aRz:.8,eL:.4,eR:.5,tLx:.9,kL:.5,tRx:.5,kR:.8}],[.55,{tilt:1.5,go:-1.5,bx:0,hx:-.2,aLx:1.2,aLz:1.2,aRx:.8,aRz:1.35,eL:.4,eR:.5,tLx:.5,kL:.7,tRx:.15,kR:.3,tLz:.25,tRz:.25}],[1,{tilt:1.54,go:-1.55,aLx:.5,aLz:1.2,aRx:.2,aRz:1.4,eL:.4,eR:.5,tLx:.2,kL:.45,tRx:.03,kR:.1,tLz:.25,tRz:.25}]],slash:[[0,{by:-.5,aRx:2.3,aRz:.6,eR:1.4,w:.3}],[.4,{by:.7,bx:-.2,aRx:1.1,aRz:-.5,eR:.15,w:1.2}],[1,{by:.55,aRx:.6,aRz:-.4,eR:.7,w:.9}]]},fb=["by","aRx","aRz","eR","w"],Vh=(i,t)=>{const e=Hh[i]??Hh.guard;let n=0;for(;n<e.length-1&&e[n+1][0]<=t;)n++;if(n>=e.length-1)return e[e.length-1][1];const[s,a]=e[n],[r,o]=e[n+1],l=T0((t-s)/(r-s)),c={};for(const h of A0){const u=a[h]??0,f=o[h]??0;(u||f)&&(c[h]=u+(f-u)*l)}return c},Wh=new Map;class La{root=new qe;body;bones;N=Object.fromEntries(A0.map(t=>[t,0]));look;t=Math.random()*9;phase=0;flip=0;kick=0;arm=0;cut=0;height=1;armed=!1;pose;drawn=!1;clip=["guard",0];scale=1;constructor(t,e){const n=this.look=t==="yeti"?jx:t==="lakhe"?tb:t;let s=Wh.get(n);s||Wh.set(n,s=rb(n));const a=va.map(([l])=>{const c=new Qf;return c.name=l,c});this.bones=Object.fromEntries(a.map(l=>[l.name,l]));const r=.1*(.6+.4*(n.wide??1));va.forEach(([l,c,h,u,f],d)=>{const p=va[Fi[c]],g=(m,x)=>/^(leg|shin|foot)/.test(m)?Math.sign(x)*r:x;a[d].position.set(g(l,h)-(p?g(p[0],p[2]):0),u-(p?p[3]:0),f-(p?p[4]:0)),p&&a[Fi[c]].add(a[d])});const o=va.map(([l,,c,h,u])=>new Zt().makeTranslation(-(/^(leg|shin|foot)/.test(l)?Math.sign(c)*r:c),-h,-u));this.body=new Ip(s,e),this.body.add(a[0]),this.body.bind(new Z0(a,o),new Zt),this.body.castShadow=!0,this.body.frustumCulled=!1,this.root.add(this.body),this.height=n.tall??1,this.show(),n.beast&&(this.bones.armL.scale.y=this.bones.armR.scale.y=1.3,this.height=1.12)}show(){const t=this.look,e=this.bones,n=(a,r)=>e[a].scale.setScalar(r?1:1e-4),s=!!t.flame;n("weapon",!s||this.drawn&&!this.armed),n("sheath",s&&!(this.drawn&&!this.armed)),n("lamp",s&&!this.armed&&!this.drawn),n("bow",s&&this.armed)}somersault(){this.flip=1}recoil(){this.kick=1}throw(){this.arm=1}slash(){this.cut=1}get cutting(){return this.cut>0}move(t,e,n=0,s=0){this.t+=e;const a=this.t,r=this.N,o=this.bones,l=this.look;this.phase+=e*Math.min(21,7.5+n*.5);const c=this.phase,h=Math.sin(c),u=Math.cos(c);let f=16,d={...hb},p=!0,g=0;const m=C=>Object.assign(d,C),x=Math.sin(a*1.7);if(t==="run"||t==="dash"||t==="chase"){const C=t==="dash"?1.18:1,F=X=>.28+1.55*Math.pow(Math.max(0,Math.sin(X)),1.3);f=45,g=Math.max(0,Math.abs(u)-.35)*.09,m({tilt:-.17*C,bx:-.14*C,by:h*.28,hx:.2,hy:-h*.2,spin:-h*.12,tLx:.3+h*.92*C,kL:F(c+2.05),tRx:.3-h*.92*C,kR:F(c+2.05+Math.PI),tLz:.02,tRz:.02,aLx:.15-h*.85,aLz:.14,eL:1.55-h*.25,aRx:.15+h*.85,aRz:.14,eR:1.55+h*.25}),l.flame&&!this.drawn&&m({aLx:.55-h*.16,eL:1.35,aLz:.24}),t==="dash"&&m({tilt:-.34,aLx:-.7,aRx:-.8,eL:.35,eR:.35,aLz:.4,aRz:.4,hx:.42}),t==="chase"&&m({tilt:-.3,bx:-.35,hx:.5,aLx:.9-h*.9,aRx:.9+h*.9,eL:.7,eR:.7,aLz:.25,aRz:.25})}else if(t==="jump")p=!1,m({tilt:-.12,bx:-.12,hx:.12,tLx:1.35,kL:1.25,tRx:-.35,kR:.95,aLx:1.2,aLz:.45,eL:.9,aRx:-.4,aRz:.55,eR:1.1});else if(t==="slide")m({tilt:1.02,bx:-.62,hx:-.35,tLx:.52,kL:.12,tRx:.95,kR:1.75,aLx:1.5,aLz:.35,eL:.5,aRx:-.5,aRz:.8,eR:.4}),f=26;else if(t==="fly")p=!1,m({tilt:-.55+x*.05,bx:.1,hx:.45,aLx:2.85,aLz:.42,eL:.35,aRx:2.85,aRz:.42,eR:.35,tLx:-.2+Math.sin(a*3)*.12,kL:.35,tRx:-.35-Math.sin(a*3)*.12,kR:.5}),f=9;else if(t==="fall"){p=!1;const C=Math.sin(a*17);m({bx:.1,aLx:2.3+C*.6,aRx:2.3-C*.6,aLz:.9,aRz:.9,eL:.5,eR:.5,tLx:.5+C*.6,tRx:.5-C*.6,kL:1,kR:1})}else if(t==="crash")m({tilt:-1.42,bx:.15,hx:.5,hy:.6,aLx:2.4,aLz:.5,eL:.9,aRx:1.2,aRz:.9,eR:1.2,tLx:.1,kL:.5,tRx:.5,kR:.9,tLz:.15,tRz:.15}),f=10;else if(t==="held"){p=!1;const C=Math.sin(a*11);m({bx:.15,hx:.3,aLx:1.2+C*.3,aRx:1.2-C*.3,eL:1.2,eR:1.2,aLz:.5,aRz:.5,tLx:.4+C*.45,tRx:.4-C*.45,kL:.7,kR:.7})}else if(t==="ride")m({tilt:-.05,bx:-.18,hx:.16,tLx:1.35,tRx:1.35,kL:1.35,kR:1.35,tLz:.35,tRz:.35,aLx:.85,aRx:.85,eL:.7,eR:.7}),g=Math.abs(h)*.03,p=!1,f=12;else if(t==="taunt"){this.arm=Math.max(0,this.arm-e/.55);const C=this.arm;m({bx:C>.5?-.55:.12,hx:.2,tLx:.35+h*.25,kL:.6,tRx:-.1-h*.25,kR:.6,tLz:.25,tRz:.25,aLx:.7+h*.2,aLz:.5,eL:1.1,aRx:C>.5?.9:2.7,aRz:.3,eR:C>.5?.2:1.2,by:C>.5?.5:-.4}),f=24}else if(t==="ready"){const C=Math.sin(a*5)*.04;m($t({kL:.85+C,kR:.65+C,bx:-.2+C})),m({lean:-s*.25,tLz:.14+Math.max(0,-s)*.4,tRz:.2+Math.max(0,s)*.4})}else if(t==="dance"){const C=this.pose,F=Math.sin(a*7.5),X=.45+Math.abs(Math.sin(a*3.75))*.25;m({bx:-.08,by:F*.2,spin:F*.12,tLx:.35,kL:X+.2,tRx:.35,kR:X+.2,tLz:.32,tRz:.32,aLx:.9+F*.2,aRx:.9-F*.2,aLz:.75,aRz:.75,eL:1.3,eR:1.3}),f=24,C==="left"&&m({lean:.2,by:.5,aLx:1.5,aLz:1.45,eL:.1,aRx:1.5,aRz:-.3,eR:1.6,tLx:.9,kL:.9,hy:.6}),C==="right"&&m({lean:-.2,by:-.5,aRx:1.5,aRz:1.45,eR:.1,aLx:1.5,aLz:-.3,eL:1.6,tRx:.9,kR:.9,hy:-.6}),C==="up"&&(m({aLx:2.9,aRx:2.9,aLz:.35,aRz:.35,eL:.35,eR:.35,bx:.15,hx:.2,tLx:1.3,kL:1.7}),g=.12),C==="down"&&m({bx:-.45,tLx:1.35,kL:2.05,tRx:1.35,kR:2.05,tLz:.6,tRz:.6,aLx:.8,aRx:.8,aLz:1.1,aRz:1.1,eL:.5,eR:.5})}else if(t==="steer")m({bx:-.22,by:-.3,tLx:.5,kL:.75,tRx:-.15,kR:.65,tLz:.15,tRz:.2,aLx:1.3,aLz:-.2,eL:.9,aRx:.8+s*.3,aRz:.2,eR:1.1,lean:-s*.15});else if(t==="cheer"){const C=Math.sin(a*5);m({bx:.12,hx:.25,aRx:2.75+C*.12,aRz:.22,eR:.35,aLx:.3,aLz:.35,eL:1.5,tLz:.14,tRz:.14}),f=9}else if(t==="sad")m({bx:-.55,hx:-.4,aLx:.75,eL:.4,aRx:.75,eR:.4,tLx:.6,kL:.8,tRx:.45,kR:.8,tLz:.15,tRz:.15}),f=6;else if(t==="hug")m({bx:-.3+Math.sin(a*6)*.03,hx:.25,aLx:1.3,aRx:1.3,aLz:-.12,aRz:-.12,eL:1.05,eR:1.05,tLz:.2,tRz:.2,tLx:.25,kL:.4,tRx:.1,kR:.4});else if(t==="clip"){d={...Vh(this.clip[0],this.clip[1])},f=34;const C=Math.sin(a*4.2)*.03;(this.clip[0]==="guard"||this.clip[0]==="open")&&(d.kL=(d.kL??0)+C,d.kR=(d.kR??0)+C,d.bx=(d.bx??0)+C*(this.clip[0]==="open"?2.5:1)),p=!(d.rise||(d.tilt??0)>.5||this.clip[0]==="hop")}else m({bx:Math.sin(a*1.6)*.018,hx:.03,hy:Math.sin(a*.5)*.35,by:Math.sin(a*.5)*.08,tLx:.06,tRx:-.05,kL:.08,tLz:.09,tRz:.09,aLx:.35,eL:1.05,aLz:.2,aRx:.02,aRz:.17,eR:.35}),f=6;if(this.kick=Math.max(0,this.kick-e*6),this.armed&&t!=="slide"&&t!=="cheer"&&m({aLx:1.5,aLz:-.12,eL:.05,aRx:1.45,aRz:.35+this.kick*.3,eR:1.9-this.kick*.5,by:-.25}),this.cut>0){const C=Vh("slash",1-this.cut);for(const F of fb)d[F]=C[F]??0;this.cut=Math.max(0,this.cut-e/.34),f=50}const M=1-Math.exp(-e*f);for(const C of A0)r[C]+=((d[C]??0)-r[C])*M;this.flip=t==="jump"&&this.flip>0?Math.max(0,this.flip-e/.56):0;const w=this.flip?1-this.flip:0,_=w*w*(3-2*w)*Math.PI*2,S=(C,F,X)=>(eb*Math.cos(C)+nb*Math.cos(C-X))*Math.cos(F),v=Math.max(S(r.tLx,r.tLz,r.kL),S(r.tRx,r.tRz,r.kR))+.12,b=Math.min(1,Math.abs(r.tilt)/1.4),E=o.hips,L=p||t==="clip"?(v-0)*(1-b)+.2*b:.92,y=t==="ride"?.62:L+r.rise+g;this.sit+=(y-this.sit)*(1-Math.exp(-e*30)),E.position.set(0,this.sit,-r.go),E.rotation.set(r.tilt-_,r.spin,r.lean-s*.2*(t==="run"?1:0),"YXZ"),o.belly.rotation.set(r.bx*.45,r.by*.4,r.bz*.5),o.chest.rotation.set(r.bx*.55,r.by*.6,r.bz*.5),o.neck.rotation.set(r.hx*.4,r.hy*.4,0),o.head.rotation.set(r.hx*.6,r.hy*.6-s*.2,0),o.armL.rotation.set(r.aLx,0,-r.aLz,"XYZ"),o.armR.rotation.set(r.aRx,0,r.aRz,"XYZ"),o.foreL.rotation.x=r.eL,o.foreR.rotation.x=r.eR,o.handR.rotation.x=0,o.weapon.rotation.x=1.35-r.w*.9+(l.arm==="staff"?.1:0),o.legL.rotation.set(r.tLx,0,-r.tLz),o.legR.rotation.set(r.tRx,0,r.tRz),o.shinL.rotation.x=-r.kL,o.shinR.rotation.x=-r.kR,o.footL.rotation.x=Math.max(-.5,Math.min(.6,(r.kL-r.tLx)*(p?.75:.3)-(p?r.tilt:0))),o.footR.rotation.x=Math.max(-.5,Math.min(.6,(r.kR-r.tRx)*(p?.75:.3)-(p?r.tilt:0)));const R=Math.min(1,n/13),I=C=>Math.sin(a*(9+R*7)-C*1.4)*(.08+R*.17),D=-r.tilt-r.bx;o.lamp.rotation.x=-r.aLx-r.eL-r.tilt-r.bx+h*.15*R,o.bow.rotation.x=-r.aLx-r.eL-r.tilt-r.bx,o.tail1.rotation.set(1.35-R*1.25+D*.6+I(0),I(3)*.6,0),o.tail2.rotation.set(I(1)+.05,I(4)*.5,0),o.tail3.rotation.set(I(2),0,0),o.back1.rotation.x=Math.max(-.1,D)*(1-R*.7)-R*.45+I(0)*.2,o.back2.rotation.x=-R*.25+I(1)*.35,o.back3.rotation.x=-R*.15+I(2)*.45,this.show(),this.body.scale.setScalar(this.height*this.scale)}sit=.95;dispose(){this.body.skeleton.dispose(),this.root.removeFromParent()}}const Va=i=>{let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},It=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),qn=2.6,De=4,ae=4,Ds=2,ye=8,di=["Swayambhunath","Bandipur","Muktinath","Basantapur","Sauraha","Patan","Pashupatinath","Pokhara Lakeside","Swayambhunath at night","Bandipur in the mist","Muktinath under the stars","Basantapur at Holi","Sauraha after the rain","Patan at dusk","Pashupatinath at Shivaratri","Pokhara by moonlight"],vu=["स्वयम्भूनाथ","बन्दीपुर","मुक्तिनाथ","बसन्तपुर","सौराहा","पाटन","पशुपतिनाथ","पोखरा लेकसाइड"],Xh=["Kathmandu","Tanahun","Mustang","Kathmandu","Chitwan","Lalitpur","Kathmandu","Kaski"],je=i=>Math.min(34,12.5+13.5*(1-Math.exp(-i/1500))+i*9e-4),Ia=i=>.76-.12*It((i-12)/12)-.07*It((i-24)/10),ub=i=>i*.8+4,An={low:{lo:0,hi:.8,len:.8,half:.95},bar:{lo:0,hi:.8,len:.7,half:9},high:{lo:1.1,hi:3,len:.6,half:1.05},beam:{lo:1.1,hi:3,len:.7,half:9},block:{lo:0,hi:3,len:1.5,half:1},roll:{lo:0,hi:1.45,len:1.2,half:.85},yak:{lo:0,hi:1.9,len:1.1,half:1.1},ball:{lo:0,hi:1.4,len:.9,half:.85},man:{lo:0,hi:2.1,len:.8,half:.8}},Js=["blast","giant","bowl","bubble","kite","momo","drum","ride","chilli","tea"],qh={blast:60,giant:300,ride:700,chilli:1500,tea:2300},so={rails:1.16,chute:1.3,pier:1},_o=15,_i=i=>i===0?[0,-1]:[i,0],is=i=>i===0?[1,0]:[0,i],we=(i,t,e)=>{const n=_i(i.h),s=is(i.h);return[i.ox+n[0]*t+s[0]*e,i.oz+n[1]*t+s[1]*e]},wu=i=>[0,2,6].includes(i%ye),ee=i=>(i-1)*qn,db=(i,t)=>{const e=[];return{segs:e,at(s){for(;e.length<=s;){const a=e.length;e.push({i:a,h:0,ox:0,oz:-a*96,len:96,s0:a*96,turn:0,world:i%ye,look:i,river:t,bare:!0,obs:[],flowers:[],items:[],holes:[],cuts:t?[]:[{a:-40,b:136,bridge:!1}],hints:[]})}return e[s]}}},pb=(i=[])=>({bag:[],met:new Set(i)});class mb{constructor(t,e,n=!1,s={bag:[],met:new Set}){this.leg=e,this.lesson=n,this.luck=s,this.r=Va(t),this.nextItem=e.from+(n?175:60),this.nextPearl=e.from+150,this.plan=e.acts.map((a,r,o)=>({act:a,at:e.from+e.len*(.22+.62*r/o.length)}))}leg;lesson;luck;segs=[];end=0;r;lane=1;nextItem;nextPearl;plan;at(t){for(;this.segs.length<=t;)this.grow();return this.segs[t]}mixed(t){const e=[...t];for(let n=e.length-1;n>0;n--){const s=Math.floor(this.r()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}grow(){const t=this.r,e=this.segs[this.segs.length-1],{from:n,len:s,look:a}=this.leg,r=e?e.s0+e.len:n,o=je(r),l=e?e.h+e.turn:0,[c,h]=e?we(e,e.len,0):[0,0],u=!!e&&!e.last&&!e.beyond&&r>n+s-o*3,f=!!e&&(e.last||e.beyond),d=e&&!u&&!f&&!e.act&&r>(this.plan[0]?.at??1e9)?this.plan.shift().act:void 0,p=d?{boulder:12,shower:7,crumble:10,duel:13,herd:11,rails:12,chute:11.5,pier:10,ambush:11}[d]:6-It((r-n)/4e3)+t()*4,g=f?80:u?ae*Math.round((o*1.5+64)/ae):e?ae*Math.round(o*p*(so[d]??1)/ae):this.lesson?168:96,m={i:this.segs.length,h:l,ox:c,oz:h,len:g,s0:r,turn:u||f?0:l?-l:t()<.5?-1:1,world:a%ye,look:a,act:d,obs:[],flowers:[],items:[],holes:[],cuts:[],hints:[]};if(u&&(m.last=!0,this.end=r+g-_o),f&&(m.beyond=!0),this.segs.push(m),!f)if(u){const x=Math.max(2,o*.135);for(let M=De+o*.4;M<g-_o-6;M+=x)for(const w of[0,1,2])(M>g*.4||w===this.lane)&&m.flowers.push({s:M,x:ee(w),y:.9})}else d?this.moment(m,o,d):this.fill(m,o)}power(t,e=[]){const n=Js.filter(l=>t>=(qh[l]??0)&&!e.includes(l)),{met:s}=this.luck,a=n.find(l=>qh[l]&&!s.has(l)),r=this.luck.bag;!a&&!r.some(l=>!e.includes(l))&&r.push(...this.mixed([...n,"blast"]));const o=a??r.splice(r.findLastIndex(l=>!e.includes(l)),1)[0];return s.add(o),o}moment(t,e,n){const s=this.r,a=It(t.s0/4200),r=Math.max(2.1,e*.13),o=t.len-(e*.95+5),l=d=>Math.ceil(d/ae)*ae,c=(d,p,g=1,m=0)=>t.obs.push({kind:d,s:p,lane:g,side:m,seed:s()}),h=(d,p,g=!1)=>d<t.len-De&&t.flowers.push({s:d,x:p,y:.9,rare:g}),u=(d,p,g)=>{for(let m=d;m<=p;m+=r)h(m,ee(g))},f=()=>this.lane===1?s()<.5?0:2:1;if(n!=="duel"&&n!=="shower"&&t.s0>this.nextItem-e*3&&(t.items.push({s:De+e*.55,lane:this.lane,type:this.power(t.s0,["kite","ride","tea"])}),this.nextItem=t.s0+e*(6+s()*3)),n==="shower"){let d=0;for(let p=De+6;p<t.len-9;p+=2.7)for(const g of[0,1,2])h(p,ee(g),++d===41);t.items.push({s:t.len*.6,lane:1,type:"pearl"})}else if(n==="crumble"){const d=l(e*1.15),p=Math.floor((t.len-e*.9-8)/ae)*ae,g=ae*Math.round(e*.92/ae),m=ae*Math.ceil(e*.3/ae);t.cuts.push({a:d,b:p,bridge:!1});let x=d+ae;for(u(e*.5,d,this.lane);x+g<p;){const M=this.lane;this.lane=f();const w=s()<.5-.3*a?[0,1,2].filter(_=>_!==this.lane)[Math.floor(s()*2)]:-1;t.holes.push({a:x,b:x+g,mask:[0,1,2].reduce((_,S)=>S===this.lane||S===w?_:_|1<<S,0)});for(let _=x-m;_<=x+g;_+=r)h(_,_<x-m/2?ee(M):ee(this.lane));x+=g+m}}else if(n==="duel"){let d=0;for(let p=e*2.3;p<t.len-e*2.5;p+=e*(1.22-.28*a),d++)c("ball",p,1),d>2&&s()<.25+.4*a&&c("ball",p,1,s()<.5?1:-1),s()<.8&&u(p-e*.75,p-e*.45,Math.floor(s()*3));for(const p of[0,1,2])u(t.len-e*1.9,t.len-e*.5,p);t.items.push({s:t.len-e*1.2,lane:1,type:"pearl"})}else if(n==="herd")for(let d=e*1.9;d<o;d+=e*(1.3-.22*a+s()*.15)){const p=f();this.lane=p;for(const g of[0,1,2])g!==p&&(s()<.75+.25*a||g===1)&&c("yak",d,g,g===0?-1:g===2||p===0?1:-1);u(d-e*.35,d+e*.2,p)}else if(n==="ambush"){let d=0;for(let p=e*1.9;p<o;p+=e*(1.24-.24*a+s()*.2),d++)if(d%3===2){for(const g of[0,1,2])c("man",p,g);u(p+3,p+e*.35,this.lane)}else{const g=f();for(const m of[0,1,2])m!==g&&(d||m===this.lane)&&c(m===this.lane||s()<.4+.4*a?"man":"block",p,m);s()<.6&&(this.lane=g),u(p-e*.3,p+r,this.lane)}for(const p of[0,1,2])u(t.len-e*.9,t.len-e*.4,p);t.items.push({s:t.len-e*.7,lane:1,type:"pearl"})}else if(n==="pier"){const d=ae*3,p=t.len-ae*4;t.cuts.push({a:d,b:p,bridge:!0,lake:!0});let g=l(e*1.3),m=-1;for(u(De+e*.4,g-e*.3,this.lane);;){let x=Math.floor(s()*3);x===m&&(x=(x+1)%3),m=x;const M=x===1?ae*(e>28?3:e>19?2:1):ae*Math.round(e*(x?.75:1.1)/ae),w=l(e*(x===1?.95:.62-.1*a));if(g+M+e*.9>p)break;const _=this.lane;if(x===1){t.holes.push({a:g,b:g+M,mask:7});const S=Ia(e)*e;for(let v=-2;v<=2;v++){const b=v/5.2;t.flowers.push({s:g+M/2+b*S,x:ee(this.lane),y:.9+Ds*(1-4*b*b),rare:!v&&s()<.18})}}else{this.lane=f();const S=x===2||s()>.5+.4*a?[0,1,2].filter(v=>v!==this.lane)[Math.floor(s()*2)]:-1;t.holes.push({a:g,b:g+M,mask:[0,1,2].reduce((v,b)=>b===this.lane||b===S?v:v|1<<b,0)}),u(g-e*.2,g+M,this.lane),x===2&&c("low",g+M/2,this.lane===1?S:this.lane)}g+=M+w,x===1&&u(g-w*.45,g-w*.15,_)}t.items.push({s:t.len-e*.9,lane:this.lane,type:"pearl"})}else if(n==="rails"){const d=e*so.rails,p=ae*3,g=t.len-ae*4;t.cuts.push({a:p,b:g,bridge:!0});let m=-1;u(De+e*.4,d,this.lane);for(let x=d*1.5;x<t.len-d*1.15-6;x+=d*(1.2-.18*a+s()*.3)){let M=Math.floor(s()*4);if(M===m&&(M=(M+1)%4),m=M,M===0){const w=f();this.lane=w;for(const _ of[0,1,2])_!==w&&c("block",x,_);u(x-d*.35,x+r,w)}else if(M===1){const w=ae*(e>24?2:1),_=l(x-w/2);t.holes.push({a:_,b:_+w,mask:7});const S=Ia(d)*d;for(let v=-2;v<=2;v++){const b=v/5.2;h(_+w/2+b*S,ee(this.lane)),t.flowers[t.flowers.length-1].y=.9+Ds*(1-4*b*b)}}else if(M===2)c("beam",x),u(x-d*.4,x+r,this.lane);else{const w=l(x),_=ae*Math.round(d*.6/ae);this.lane=f(),t.holes.push({a:w,b:w+_,mask:7&~(1<<this.lane)}),u(w-d*.15,w+_,this.lane),x+=_*.8}}}else if(n==="chute"){const d=e*so.chute;let p=s()*6;for(let g=De+6,m=0;g<t.len-10;g+=2.4)p+=.13+.05*Math.sin(g*.02),h(g,Math.sin(p)*qn,++m===34);for(let g=d*1.5;g<t.len-d*1.1-6;g+=d*(1.12-.16*a+s()*.3)){const m=s(),x=f();if(this.lane=x,m<.34)c("bar",g);else for(const M of[0,1,2])M!==x&&(m>.6||M===1)&&c(m>.8?"low":"block",g,M)}t.items.push({s:t.len*.72,lane:1,type:"pearl"})}else{let d=-1;for(let p=e*1.7;p<o;p+=e*(1.28-.2*a+s()*.4)){let g=Math.floor(s()*4);if(g===d&&(g=(g+1)%4),d=g,g===0){const m=f();this.lane=m;for(const x of[0,1,2])x!==m&&c("block",p,x);u(p-e*.4,p+r,m)}else if(g===1)c("bar",p),u(p-e*.75,p-e*.4,this.lane);else if(g===2)c("beam",p),u(p-e*.4,p+r,this.lane);else{const m=this.lane,x=f();c("low",p,m),c("block",p,[0,1,2].find(M=>M!==m&&M!==x)),this.lane=x,u(p-e*.4,p+r,x)}}}}fill(t,e){const n=this.r,s=It(t.s0/3600),a=It((t.s0-3600)/7e3),r=Ia(e)*e,o=Math.max(2,e*.135),l=t.len-(e*.95+5);let c=t.i?e*1.1+5:44,h=t.i?De+e*.4:16;const u=(_,S,v=1,b=0)=>t.obs.push({kind:_,s:S,lane:v,side:b,seed:n()}),f=(_,S,v=.9,b=!1)=>_<t.len-De&&t.flowers.push({s:_,x:S,y:v,rare:b}),d=(_,S,v)=>{for(let b=_;b<=S;b+=o)f(b,ee(v))},p=(_,S)=>{const v=t.s0+_,b=v>this.nextPearl,E=!b&&v>300&&n()<.13;b&&(t.items.push({s:_,lane:S,type:"pearl",y:.9+Ds}),this.nextPearl=v+95+n()*70);for(let L=-2;L<=2;L++){const y=L/5.2;(L||!b)&&f(_+y*r,ee(S),.9+Ds*(1-4*y*y),!L&&E)}},g=_=>{const S=[0,1,2].filter(v=>!_.includes(v));return S[Math.floor(n()*S.length)]},m=_=>{const S=h,v=_-e*.42;v-S>e*.3&&t.s0+S>this.nextItem?(t.items.push({s:(S+v)/2,lane:this.lane,type:this.power(t.s0+S)}),this.nextItem=t.s0+S+e*(4.5+n()*3.5)):v-S>e*.3&&t.s0+S>this.nextPearl+50?(t.items.push({s:(S+v)/2,lane:this.lane,type:"pearl"}),this.nextPearl=t.s0+S+95+n()*70):n()<.72&&d(Math.max(S,v-o*7),v,this.lane)},x=_=>Math.ceil(_/ae)*ae,M=()=>e*(1.3-.38*s-.17*a+n()*(.5-.2*a));if(this.lesson&&t.i===0){u("block",46,1),d(26,48,0),t.hints.push({s:46,what:"lane"}),u("bar",80),p(80,0),p(80,1),p(80,2),t.hints.push({s:80,what:"jump"}),u("beam",114),d(104,122,0),d(104,122,1),d(104,122,2),t.hints.push({s:114,what:"slide"}),t.hints.push({s:t.len,what:"turn"});return}let w="";for(;c<l;){const _=t.s0+c,S=[["low",3],["pair",3],["bar",3],["beam",3],["hole",_>120?2.2:0],["mix",_>250?2.6:0],["roll",_>330?2:0],["yak",_>200?1.6:0],["narrow",_>420?1.8:0],["bridge",_>60?1.1:0],["tunnel",_>500?1.5:0],["slalom",_>800?1.4+s:0],["combo",_>900?1.2+s:0],["wall",_>300?1.6:0],["garden",.7],["men",_>260&&!wu(this.leg.look)?1.7:0],["stones",_>1300?1.5+a:0],["mixes",_>1900?1.5+a:0],["zigzag",_>2500?1.8+a:0]];let v=0;for(const y of S)y[0]===w&&(y[1]=0),v+=y[1];let b=n()*v,E="low";for(const[y,R]of S)if(b-=R,R&&b<=0){E=y;break}w=E;let L=0;if(E==="low"){const y=Math.floor(n()*3),R=n()<.35+.3*s,I=R?g([y]):-1;u("low",c,y),R&&u("low",c,I),n()<.45?(this.lane=y,m(c),p(c,y)):(this.lane=g([y,I]),m(c))}else if(E==="pair"){this.lane=Math.floor(n()*3),m(c);for(const y of[0,1,2])y!==this.lane&&u("block",c,y);d(c-o,c+o,this.lane)}else if(E==="bar")this.lane=g([]),m(c),u("bar",c),n()<.75&&p(c,this.lane);else if(E==="beam")this.lane=g([]),m(c),u("beam",c),d(c-o,c+o,this.lane);else if(E==="hole"){const y=x(c),R=e>28?12:e>19?8:4;if(y+R+6>l)break;this.lane=g([]),m(y),t.holes.push({a:y,b:y+R,mask:7}),t.cuts.push({a:y,b:y+R,bridge:!1}),p(y+R/2,this.lane),c=y+R}else if(E==="mix"){const y=[0,1,2].sort(()=>n()-.5);u("low",c,y[0]),u("high",c,y[1]),u("block",c,y[2]);const R=n()<.5;this.lane=R?y[0]:y[1],m(c),R?p(c,y[0]):d(c-o,c+o,y[1])}else if(E==="roll"){const y=Math.floor(n()*3),R=n()<s,I=R?g([y]):-1;this.lane=g([y,I]),m(c),u("roll",c,y),R&&u("roll",c,I),L=14+e*.1}else if(E==="yak"){const y=Math.floor(n()*3);this.lane=g([y]),m(c),u("yak",c,y,n()<.5?-1:1),s>.25&&n()<.5&&u("low",c,g([y,this.lane]))}else if(E==="narrow"){const y=x(c),R=y+ae*(3+Math.floor(n()*3));if(R+4>l)break;this.lane=Math.floor(n()*3),m(y);const I=n()<.45?g([this.lane]):-1,D=[0,1,2].reduce((C,F)=>F===this.lane||F===I?C:C|1<<F,0);t.holes.push({a:y,b:R,mask:D}),t.cuts.push({a:y,b:R,bridge:!0}),d(y,R,this.lane),c=R}else if(E==="bridge"){const y=x(c),R=y+ae*(5+Math.floor(n()*3));if(R+4>l)break;t.cuts.push({a:y,b:R,bridge:!0});const I=g([this.lane]),D=this.lane;for(let C=y-o;C<=R;C+=o){const F=It((C-y)/(R-y));f(C,ee(D)+(ee(I)-ee(D))*(.5-Math.cos(Math.PI*F)/2))}this.lane=I,c=R-e*.4}else if(E==="men"){const y=Math.floor(n()*3),R=n()<.3+.4*s,I=R?g([y]):-1;this.lane=n()<.5?y:g([y,I]),m(c),u("man",c,y),R&&u("man",c,I),d(c+3,c+3+o*2,this.lane)}else if(E==="tunnel"){this.lane=Math.floor(n()*3),m(c);for(const y of[0,1,2])u(y===this.lane?"high":"block",c,y);d(c-o,c+o,this.lane)}else if(E==="slalom"){const y=3+(n()<s?1:0),R=e*(.86-.1*s);if(c+y*R>l)w="",E="low",u("low",c,1),this.lane=0,m(c);else for(let I=0;I<y;I++){const D=this.lane===1?n()<.5?0:2:1;this.lane=D,I||m(c);for(const C of[0,1,2])C!==D&&u("block",c,C);d(c-o,c+o,D),I<y-1&&(c+=R)}}else if(E==="combo"){const y=n()<.5;this.lane=g([]),m(c),u(y?"bar":"beam",c),y&&p(c,this.lane),c+=e*(1.02-.1*s),c<l&&(u(y?"beam":"bar",c),y||p(c,this.lane))}else if(E==="wall"){const y=Math.floor(n()*3),R=4+Math.floor(e/10);if(c+R*2>l)u("low",c,y),this.lane=g([y]),m(c);else{this.lane=g([y]),m(c);for(let I=0;I<R;I++)u("block",c+I*1.9,y);d(c,c+R*1.9,this.lane),n()<.6&&u(n()<.5?"low":"high",c+3,g([y,this.lane])),c+=R*1.9}}else if(E==="stones"){const y=e>28?12:e>19?8:4,R=ae*Math.ceil(e*.62/ae),I=x(c);if(I+3*y+2*R+6>l)break;this.lane=g([]),m(I);for(let D=0;D<3;D++){const C=I+D*(y+R);t.holes.push({a:C,b:C+y,mask:7}),t.cuts.push({a:C,b:C+y,bridge:!1}),p(C+y/2,this.lane)}c=I+3*y+2*R}else if(E==="mixes")for(let y=0;y<2&&c<l;y++){const R=[0,1,2].sort(()=>n()-.5),I=n()<.5;Math.abs(R[I?0:1]-this.lane)>1&&R.reverse(),u("low",c,R[0]),u("high",c,R[1]),u("block",c,R[2]),this.lane=I?R[0]:R[1],y||m(c),I?p(c,R[0]):d(c-o,c+o,R[1]),y||(c+=e*(1.2-.12*a))}else if(E==="zigzag"){const y=ae*Math.round(e*.72/ae),R=ae*Math.ceil(e*.32/ae),I=x(c),D=I+3*y+2*R;if(D+4>l)break;this.lane=Math.floor(n()*3),m(I),t.cuts.push({a:I,b:D,bridge:!0});for(let C=0;C<3;C++){const F=I+C*(y+R);C&&(this.lane=this.lane===1?n()<.5?0:2:1),t.holes.push({a:F,b:F+y,mask:7&~(1<<this.lane)}),d(F-(C?R/2:0),F+y,this.lane)}c=D}else{for(const y of[0,1,2])d(c-e*.2,c+e*.35,y);c+=e*.1}h=c+e*.45,c+=Math.max(M(),L)}t.len-De-h>e*.8&&n()<.6&&d(h,h+o*5,this.lane)}}const gb=[3,6,0,5,4,1,7,2],xb=[["fight","raft","crows","dance","fight","kites","kalo","yeti"],["golem","crows","kites","fight","raft","fight","kalo","yeti"],["fight","raft","dance","golem","fight","kites","kalo","yeti"]],bb=[50,54,57,60,62,64,66,68],Yh=["chute","rails","chute","chute","pier","pier","pier","pier","chute","rails","rails","pier","rails","chute","pier","rails"],Or=["boulder","herd","crumble","duel","shower"],Oi=[0],yu=i=>{const t=bb[i%ye];let e=Oi[i];for(let n=0;n<t;n+=.5)e+=je(e)*.5;return Math.round(e-Oi[i])},_b=i=>{for(;Oi.length<=i;)Oi.push(Oi[Oi.length-1]+yu(Oi.length-1));return Oi[i]},Lo=(i,t=0)=>{const e=Math.floor(i/ye),n=i%ye,s=gb[n],a=s+(e%2?ye:0),r=i+t,o=Or.length,l=i?[Yh[a],wu(a)?Or[(r+2)%o]:"ambush",Or[r%o],...n>3||e?[Or[(r+3)%o]]:[]]:[Yh[a],"ambush"];return r%2&&i&&([l[0],l[1]]=[l[1],l[0]]),{n:i,round:e,look:a,from:_b(i),len:yu(i),acts:l,place:di[a],trial:xb[e%3][n],level:i}},Mb=["Tihar, the festival of lights. From Basantapur to Muktinath, eight great lamps show people the way home.","This year Andhakar, a warlord from the high passes, has put them out. In the dark, his men take whatever they want.","One flame is left, and you carry it. Run across Nepal, get past his men, and light every lamp again."],ic={fight:{title:"Man to man",why:"Andhakar’s men guard this lamp. There is no way around them.",touch:"Watch his weapon. From above: swipe left or right. At your head: swipe down. At your feet: swipe up. Then tap to strike back.",keys:"Watch his weapon. From above: ← or →. At your head: ↓. At your feet: ↑. Then press F to strike back.",won:"The way is free. The lamp takes the flame.",lost:"You are thrown out of the square."},kalo:{title:"Andhakar",why:"The warlord himself. He put out the lamps with his own hands.",touch:"Dodge his blade, then tap to strike back. A tap just before his blow lands turns it aside.",keys:"Dodge his blade, then press F to strike back. F just before his blow lands turns it aside.",won:"Andhakar is on his knees. Tonight the lake is full of light.",lost:"Andhakar turns away. He does not think you will come back."},crows:{title:"Day of the crows",why:"On the first day of Tihar people feed the crows. This year nobody has, and they tear the flames from the lamp.",touch:"Tap each crow before it gets away",keys:"Click the crows, or press F to throw and ← → to choose",won:"The crows are fed, and the flames come back to the lamp.",lost:"Too many flames are gone."},raft:{title:"Lights on the water",why:"The lights of this lamp were thrown into the river. Bring them back before they go out.",touch:"Hold and drag to steer. Swipe up to jump over logs",keys:"← and → steer, ↑ jumps over logs",won:"You carried enough fire out of the river for the great lamp.",lost:"The river kept the lights."},dance:{title:"The Lakhe",why:"The masked dancer guards this lamp, as he has for centuries. Keep up with him, and he will let you pass.",touch:"Swipe the way each arrow points when it reaches the ring",keys:"Press each arrow key when it reaches the ring",won:"The Lakhe bows and steps aside.",lost:"The Lakhe shakes his head. Not yet."},golem:{title:"The stone guardian",why:"Older than the city, and Andhakar has woken it.",touch:"Dodge what it throws. When it is tired, tap fast to shoot",keys:"Dodge what it throws. When it is tired, press F to shoot",won:"The stones fall apart and lie still.",lost:"The guardian stands where it always stood."},kites:{title:"The cliff",why:"No path leads up to this lamp. There is only the wind.",touch:"Swipe any way to fly through the rings. Keep away from the black kites",keys:"Arrow keys fly through the rings. Keep away from the black kites",won:"You land beside the lamp, with the flame still burning.",lost:"The wind threw you back down."},yeti:{title:"The beast",why:"It has followed you since Basantapur. Here the road ends, and it stops hiding.",touch:"Dodge the ice. When it is tired, tap fast to shoot",keys:"Dodge the ice. When it is tired, press F to shoot",won:"It sinks into the snow, looks at the flame for a long time, and walks away.",lost:"The beast roars, and the mountain answers."}},vb=["All eight lamps are burning, and people find the way home.","But Andhakar has more men in the passes. The next round is harder."],Su="marigold-pass",wb=()=>({best:0,far:0,bank:0,runs:0,levels:Object.fromEntries([...Js,"dragon"].map(i=>[i,0])),mine:["ponya"],who:"ponya",done:[],totals:{},music:!0,sound:!0,taught:!1,known:[],places:[],second:!1,stage:0,at:0,tale:!1}),pa=(i,t=1e9)=>Number.isFinite(i)?Math.min(t,Math.max(0,Math.floor(i))):0,yb=()=>{const i=wb();try{const t=JSON.parse(localStorage.getItem(Su)??"{}")??{};for(const e of["best","far","bank","runs"])i[e]=pa(t[e]);for(const e of[...Js,"dragon"])i.levels[e]=pa(t.levels?.[e],5);i.stage=pa(t.stage,9999),i.at=Math.min(i.stage,pa(t.at,9999)),Array.isArray(t.mine)&&(i.mine=["ponya",...Ri.map(e=>e.id).filter(e=>e!=="ponya"&&t.mine.includes(e))]),i.mine.includes(t.who)&&(i.who=t.who),Array.isArray(t.known)&&(i.known=t.known.filter(e=>typeof e=="string").slice(0,80)),Array.isArray(t.places)&&(i.places=[...new Set(t.places.filter(e=>Number.isInteger(e)&&e>=0&&e<di.length))]),Array.isArray(t.done)&&(i.done=Ws.map(e=>e.id).filter(e=>t.done.includes(e)));for(const e of Ws)i.totals[e.of]=pa(t.totals?.[e.of]);for(const e of["music","sound","taught","second","tale"])typeof t[e]=="boolean"&&(i[e]=t[e])}catch{}return i},Sb=i=>{try{localStorage.setItem(Su,JSON.stringify(i))}catch{}},Eb=[60,150,350,700,1200],Ws=[{id:"f50",text:"Collect 50 marigolds in one run",of:"flowers",n:50},{id:"d500",text:"Run 500 m in one run",of:"dist",n:500},{id:"b1",text:"Outrun the giant boulder",of:"boulder",n:1,all:!0},{id:"p2",text:"Use 2 power-ups in one run",of:"items",n:2},{id:"w2",text:"Reach the second place",of:"worlds",n:2},{id:"g1",text:"Ride the dragon",of:"dragons",n:1,all:!0},{id:"j25",text:"Jump 25 times",of:"jumps",n:25,all:!0},{id:"s25",text:"Slide 25 times",of:"slides",n:25,all:!0},{id:"d1000",text:"Run 1,000 m in one run",of:"dist",n:1e3},{id:"c3",text:"Have 3 close calls in one run",of:"close",n:3},{id:"f500",text:"Collect 500 marigolds",of:"flowers",n:500,all:!0},{id:"k3",text:"Fly 3 times",of:"kites",n:3,all:!0},{id:"o10",text:"Pick 10 blue poppies",of:"poppies",n:10,all:!0},{id:"y1",text:"Dodge everything the beast throws",of:"duel",n:1,all:!0},{id:"n600",text:"Run 600 m without a stumble",of:"clean",n:600},{id:"m5",text:"Smash 5 things in one run",of:"smash",n:5},{id:"w4",text:"See 4 places in one run",of:"worlds",n:4},{id:"t40",text:"Take 40 corners",of:"turns",n:40,all:!0},{id:"r3",text:"Ride 3 times",of:"rides",n:3,all:!0},{id:"f200",text:"Collect 200 marigolds in one run",of:"flowers",n:200},{id:"d2000",text:"Run 2,000 m in one run",of:"dist",n:2e3},{id:"q2",text:"Cross the breaking path twice",of:"crumble",n:2,all:!0},{id:"c8",text:"Have 8 close calls in one run",of:"close",n:8},{id:"h10",text:"Burn 10 things with fire breath",of:"burnt",n:10,all:!0},{id:"p8",text:"Use 8 power-ups in one run",of:"items",n:8},{id:"n1500",text:"Run 1,500 m without a stumble",of:"clean",n:1500},{id:"w6",text:"See 6 places in one run",of:"worlds",n:6},{id:"f3000",text:"Collect 3,000 marigolds",of:"flowers",n:3e3,all:!0},{id:"a5",text:"Get through 5 big moments in one run",of:"acts",n:5},{id:"m10",text:"Smash 10 things in one run",of:"smash",n:10},{id:"d3500",text:"Run 3,500 m in one run",of:"dist",n:3500},{id:"f500r",text:"Collect 500 marigolds in one run",of:"flowers",n:500},{id:"g3",text:"Ride the dragon 3 times in one run",of:"dragons",n:3},{id:"t150",text:"Take 150 corners",of:"turns",n:150,all:!0},{id:"d5000",text:"Run 5,000 m in one run",of:"dist",n:5e3},{id:"w9",text:"See 9 places in one run",of:"worlds",n:9},{id:"o100",text:"Pick 40 blue poppies",of:"poppies",n:40,all:!0},{id:"a30",text:"Get through 30 big moments",of:"acts",n:30,all:!0},{id:"f1200",text:"Collect 1,200 marigolds in one run",of:"flowers",n:1200},{id:"d7500",text:"Run 7,500 m in one run",of:"dist",n:7500},{id:"l1",text:"Light a great lamp",of:"lamps",n:1,all:!0},{id:"x10",text:"Shoot 10 things out of the way",of:"blasted",n:10,all:!0},{id:"i1",text:"Become a giant",of:"giants",n:1,all:!0},{id:"l3",text:"Light 3 lamps in one run",of:"lamps",n:3},{id:"u3",text:"Slide down 3 slides",of:"chute",n:3,all:!0},{id:"l8",text:"Light all eight lamps",of:"lamps",n:8,all:!0},{id:"v3",text:"Cross 3 hanging bridges",of:"rails",n:3,all:!0},{id:"x100",text:"Shoot 100 things out of the way",of:"blasted",n:100,all:!0},{id:"i10",text:"Become a giant 10 times",of:"giants",n:10,all:!0},{id:"l24",text:"Light 24 lamps",of:"lamps",n:24,all:!0},{id:"z10",text:"Cut down 10 of Andhakar’s men",of:"cut",n:10,all:!0},{id:"z15",text:"Cut down 15 men in one run",of:"cut",n:15},{id:"z100",text:"Cut down 100 men",of:"cut",n:100,all:!0},{id:"e3",text:"Get through 3 ambushes unhurt",of:"ambush",n:3,all:!0}],sc=i=>{const t=Ws.filter(n=>!i.done.includes(n.id)),e=t.findIndex(n=>n.of==="lamps");return e>2?[t[0],t[1],t[e]]:t.slice(0,3)},ac=(i,t,e,n)=>Math.min(t.n,Math.floor((t.all?(i.totals[t.of]??0)-(n?.[t.of]??0):0)+(e?.[t.of]??0))),ss=1/120,$h={blast:[8,10,12,14,17,20],giant:[6,7,8,9,10.5,12],bowl:[8,10,12,14,17,20],bubble:[15,19,23,28,34,40],kite:[5,6,7,8,9,10],momo:[3.5,4.2,5,5.8,6.6,7.5],drum:[10,12,14,17,20,24],ride:[12,14,17,20,24,28],chilli:[6,7,8,9.5,11,13],tea:[5,6,7,8,9,10],dragon:[7.5,8.5,9.5,10.5,12,14]},zr=[...Js,"dragon"],Kh=6.2,Br=8.8,Tb=[4,6],rc=2,Ab=3,Zh=[17,20,23,26,29,32],oc=()=>({dist:0,flowers:0,jumps:0,slides:0,turns:0,close:0,smash:0,items:0,kites:0,clean:0,worlds:1,trips:0,poppies:0,dragons:0,rides:0,burnt:0,acts:0,boulder:0,shower:0,crumble:0,duel:0,herd:0,rails:0,chute:0,pier:0,ambush:0,cut:0,blasted:0,giants:0,lamps:0});class Rb{course;i=0;s=6;x=0;y=0;lane=1;t=0;dist=0;points=0;flowers=0;speed=5;vy=0;air=!1;slide=0;state="run";since=0;power=Object.fromEntries(zr.map(t=>[t,0]));full=Object.fromEntries(zr.map(t=>[t,1]));shots=[];cool=0;pearls=0;hearts=0;miles=0;mount=0;flown=!1;neat=!0;fast=0;breath=0;chase=3.2;safe=0;slow=0;turning=!1;turned=99;mult;events=[];stats=oc();levels;wantJump=0;solid=0;back=1;changed=9;from;before=0;luck;skyTo=0;seen=new Set;grace=0;cleanFrom=0;hinted=new Set;constructor(t){const e=t.after;for(this.luck=e?.luck??pb(t.known),this.from=t.leg.from,this.dist=t.leg.from,this.course=new mb(t.seed,t.leg,t.lesson,this.luck),this.mult=t.mult??1,this.levels=t.levels??{};je(this.dist)>=Zh[this.fast];)this.fast++;e&&(this.before=e.ran,this.points=e.points,this.flowers=e.flowers,this.stats=e.stats,this.pearls=e.pearls,this.hearts=e.hearts,this.miles=e.miles,this.mult=e.mult,this.seen=e.seen,this.cleanFrom=e.cleanFrom),this.seen.add(this.seg.look),this.stats.worlds=this.seen.size}get ran(){return this.before+this.dist-this.from}get done(){const t=this.course.end||this.from+this.course.leg.len;return It((this.dist-this.from)/(t-this.from))}get seg(){return this.course.at(this.i)}get auto(){return this.flying||this.held}get held(){return this.power.momo>0||this.power.giant>0}get giant(){return this.power.giant>0}get flying(){return this.power.kite>0||this.power.dragon>0}get act(){return this.flown?void 0:this.seg.act}get places(){return[...this.seen]}get pearlsFor(){return Tb[this.stats.dragons?1:0]}get gap(){return 13+je(this.dist)*.32}get foe(){const t=this.s+this.gap,e=this.seg.len+1.8,n=It((t-e+9)/9);return{s:Math.min(t,e),x:Math.sin(this.t*1.15)*2.2*(1-n)-this.seg.turn*2.6*n,there:n>=1}}at(){const[t,e]=we(this.seg,this.s,this.x);return[t,this.y,e]}say(t){this.events.push(t)}press(t){if(this.state!=="run")return;const e=this.seg;if(t==="left"||t==="right"){const n=t==="left"?-1:1;if(!this.turning&&n===e.turn&&e.len-this.s<ub(this.speed)&&!this.auto){this.turning=!0;return}const s=It(this.lane+n,0,2);if(s===this.lane)return;if(!this.flying){for(const a of this.seg.obs)if(!a.hit&&!a.gone&&!a.past&&An[a.kind].half<2){const[r,o]=this.where(a),l=r-An[a.kind].len/2-this.s;l>0&&l<this.speed*.45&&Math.abs(o-ee(this.lane))<.5&&(a.late=!0)}}this.back=this.lane,this.lane=s,this.changed=0,this.say({is:"lane",dir:n})}else{if(this.flying)return;t==="up"?this.wantJump=.16:this.air?(this.vy=Math.min(this.vy,-17),this.slide=.62,this.say({is:"dive"})):(this.slide=.62,this.stats.slides++,this.say({is:"slide"}))}}jump(){const t=Ia(this.speed/(this.power.momo>0?1.8:1));this.vy=4*Ds/t,this.air=!0,this.slide=0,this.wantJump=0,this.stats.jumps++,this.say({is:"jump"})}get g(){const t=Ia(this.speed/(this.power.momo>0?1.8:1));return 8*Ds/(t*t)}hole(t=this.s,e=It(Math.round(this.x/qn)+1,0,2)){return this.seg.holes.find(n=>n.mask&1<<e&&t>n.a+.35&&t<n.b-.35)}where(t){const e=ee(t.lane),n=t.s-this.s;if(t.kind==="ball"){const s=je(this.dist),a=It(n/(s*.95));return t.from===void 0?[t.s,e,-9]:[this.s+(n>0?this.gap*a:n),e+(t.from-e)*a,.62+a*2.6+Math.abs(Math.sin((1-a)*Math.PI*1.5))*1.5*a]}if(t.kind==="roll")return[t.s+It(n,-30,45)*.38,e];if(t.kind==="yak"){const s=je(this.dist),a=It((s*2.3-n)/(s*1.3));return[t.s,e+t.side*(1-a)*7+(t.shoo===void 0?0:(t.side||1)*(this.t-t.shoo)*17)]}return[t.s,e]}turn(){const t=this.seg,e=t.turn*(t.len-this.s),n=t.turn*this.x;this.i++,this.s=n,this.x=It(e,-qn*1.1,qn*1.1),Math.abs(e-ee(this.lane))>qn*.6&&(this.lane=It(Math.round(e/qn)+1,0,2)),this.turning=!1,this.turned=0,this.stats.turns++,this.say({is:"turn"}),t.act&&!this.flown&&(this.stats.acts++,this.neat&&this.stats[t.act]++,this.points+=150*this.mult,this.say({is:"passed",what:t.act,clean:this.neat}));const s=this.seg;this.flown=this.flying,this.neat=!0,this.shots=[],s.act&&!this.flown&&(this.say({is:"act",what:s.act}),(s.act==="boulder"||s.act==="duel")&&(this.chase=0))}lose(t,e){this.state=t,this.since=0,this.say(e)}saved(){return this.power.ride>0?(this.power.ride=0,this.safe=1.6,this.neat=!1,this.say({is:"thrown"}),!0):this.power.bubble<=0?!1:(this.neat=!1,this.power.bubble=0,this.safe=1.6,this.say({is:"pop"}),!0)}trip(t){if(this.stats.trips++,this.cleanFrom=this.ran,this.slow=.7,this.neat=!1,this.act==="boulder")return this.say({is:"squash"}),this.lose("crash",{is:"crash",ob:t});if(this.chase>0&&this.t>4)return this.lose("caught",{is:"caught"});this.chase=7,this.grace=.5,this.say({is:"trip",ob:t})}clear(t,e){for(let n=0,s=-this.s;n<4&&s<e;n++){const a=this.course.at(this.i+n);for(const r of a.obs)s+r.s>t&&s+r.s<e&&(r.gone=!0);s+=a.len}}firm(t){const e=this.seg;return!e.holes.some(n=>n.b>this.s-1&&n.a<this.s+t)&&e.len-this.s>t*.7&&this.s>2}strike(t){t.kind==="yak"?t.shoo===void 0&&(t.shoo=this.t,this.say({is:"shoo",ob:t})):t.gone=!0}fire(){if(this.state!=="run"||this.power.blast<=0||this.flying||this.cool>0)return!1;const t=24+this.speed*1.15;let e;this.cool=.14;for(const n of this.seg.obs){if(n.gone||n.hit||n.past||n.aimed||n.shoo!==void 0||n.kind==="ball"&&n.from===void 0)continue;const[s,a]=this.where(n),r=s-this.s;r>1&&r<t&&(An[n.kind].half>2||Math.abs(a-ee(this.lane))<1.5)&&(!e||n.s<e.s)&&(e=n)}return e&&(e.aimed=!0,this.power.blast--),this.shots.push({s:this.s+1,x:this.x,y:this.y+(this.giant?3.2:1.1),v:this.speed+62,far:this.s+t+14,ob:e}),this.say({is:"shot",ob:e}),!0}learn=!1;blade=0;rest=0;own=!0;slash(t=!0){this.state!=="run"||this.flying||this.rest>0||(this.rest=.26,this.blade=.2,this.own=t,this.say({is:"slash"}))}cutting(t){if(this.rest=Math.max(0,this.rest-t),this.blade<=0&&!this.learn)return;const e=this.blade<=0;this.blade-=t;const n=e?1.6+this.speed*.07:3+this.speed*.2;for(const s of this.seg.obs)if(s.kind==="man"&&!s.gone&&!s.hit&&s.s-this.s>-.6&&s.s-this.s<n&&Math.abs(ee(s.lane)-this.x)<1.6){if(e){if(this.power.giant>0||this.power.momo>0)return;this.rest=0,this.slash(!1)}this.blade=0,s.gone=!0,this.stats.cut++,this.points+=25*this.mult,this.flowers+=this.power.drum>0?6:3,this.say({is:"cut",ob:s,own:this.own});return}}fly(t){this.cool=Math.max(0,this.cool-t),this.shots.length&&(this.shots=this.shots.filter(e=>{e.s+=e.v*t;const n=e.ob;if(!n||n.gone||n.hit)return e.s<e.far&&e.s<this.seg.len+5;const[s,a]=this.where(n),r=Math.max(.02,(s-e.s)/e.v);return e.x+=((An[n.kind].half>2?e.x:a)-e.x)*Math.min(1,t/r),e.y+=(.9-e.y)*Math.min(1,t/r),e.s<s-An[n.kind].len/2?!0:(this.strike(n),this.stats.blasted++,this.points+=15*this.mult,this.say({is:"blast",ob:n}),this.power.blast<=0&&(this.power.blast=0,this.say({is:"end",type:"blast"})),!1)}))}take(t){const e=$h[t][this.levels[t]??0];this.power[t]=this.full[t]=e,this.stats.items++,this.say({is:"item",type:t}),t==="kite"?(this.stats.kites++,this.power.momo=this.power.giant=0,this.soar(e,je(this.dist),Kh)):t==="dragon"?(this.stats.dragons++,this.power.kite=this.power.momo=this.power.giant=0,this.soar(e,this.gallop,Br)):t==="momo"?this.power.giant=0:t==="giant"?(this.stats.giants++,this.power.momo=this.power.ride=0,this.slide=0,this.chase=0):t==="ride"&&(this.stats.rides++,this.mount=this.seg.world)}get gallop(){return Math.min(52,Math.max(38,je(this.dist)*1.7))}dragon(t=$h.dragon[this.levels.dragon??0],e=!1){e?this.stats.dragons--:this.pearls=0,this.power.dragon=this.full.dragon=t,this.stats.dragons++,this.power.kite=this.power.momo=this.power.giant=0,this.soar(t,this.gallop,Br),this.say({is:"item",type:"dragon"})}soar(t,e,n){this.air=!1,this.vy=0,this.slide=0,this.flown=!0;const s=n===Br,a=s?3:2.3,r=this.dist+e*(t-(s?.8:.4));let o=this.dist+e*1.1,l=this.lane,c=0;o<this.skyTo&&!s&&(o=this.skyTo),this.skyTo=r;for(let h=0,u=o,f=ee(l);u<r;u+=a,h++){++c>7&&(c=0,l=l===1?h%2?0:2:1),f+=It(ee(l)-f,-.9,.9);let d=this.i;for(;this.course.at(d).s0+this.course.at(d).len<=u;)d++;const p=this.course.at(d),g=u-p.s0;g<3||g>p.len-3||(p.flowers.push({s:g,x:f,y:n+.9,rare:s&&h%9===4}),s&&h%2&&p.flowers.push({s:g,x:f>.5?f-qn:f+qn,y:n+.9}))}}revive(){this.flown=!0;for(const n of this.seg.obs)n.kind==="ball"&&(n.gone=!0);const t=this.seg,e=t.holes.find(n=>this.s>n.a-1&&this.s<n.b+.5);e&&(this.s=e.b+.6),this.s>t.len-De-1&&(this.s=Math.min(this.s,t.len+2),this.x=0,this.lane=1,this.turn(),this.x=0,this.lane=1,this.s=3),this.state="run",this.y=0,this.vy=0,this.air=!1,this.slide=0,this.safe=2.2,this.chase=0,this.slow=0,this.speed=6,this.since=0,this.turning=!1,this.clear(-4,je(this.dist)*2.4),this.say({is:"revive"})}step(t=ss){if(this.state==="over")return;if(this.t+=t,this.state==="goal"){this.since+=t;const u=this.seg.len-_o-this.s;this.speed=Math.max(0,u*1.75),this.s+=this.speed*t,this.x+=(0-this.x)*Math.min(1,t*5),this.lane=1,this.slide=0,(this.air||this.y>0)&&(this.air=!0,this.vy-=24*t,this.y+=this.vy*t,this.y<=0&&(this.y=0,this.vy=0,this.air=!1));return}if(this.state!=="run"){this.since+=t,this.state==="fall"&&(this.vy-=30*t,this.y+=this.vy*t,this.s+=this.speed*.45*t),this.since>(this.state==="caught"?1.9:1.25)&&(this.state="over",this.say({is:"over"}));return}const e=this.power,n=this.flying;for(const u of zr)if(!(e[u]<=0||u==="blast")&&(e[u]-=t,this.seg.last&&(u==="kite"||u==="dragon")&&(e[u]=Math.min(e[u],.005)),!(e[u]>0))){if((u==="kite"||u==="momo"||u==="giant"||u==="dragon")&&!this.firm(je(this.dist)*(u==="momo"||u==="giant"?.9:u==="kite"?1.5:1.8))){e[u]=.01;continue}e[u]=0,this.say({is:"end",type:u}),(u==="kite"||u==="dragon")&&(this.air=!0,this.vy=0,this.safe=u==="kite"?1.1:1.5,this.clear(-2,je(this.dist)*(u==="kite"?2.1:2.8))),(u==="momo"||u==="giant")&&(this.safe=.7,this.clear(-2,je(this.dist)*1.5))}for(const u of["safe","slow","slide","wantJump","grace","chase"])this[u]=Math.max(0,this[u]-t);if(this.changed+=t,this.turned+=t,this.flying&&(this.flown=!0),this.seg.last&&this.s>this.seg.len-_o-Math.max(8,this.speed/1.75)){this.state="goal",this.since=0;for(const u of zr)e[u]>0&&(e[u]=0,this.say({is:"end",type:u}));this.shots=[],this.turning=!1,this.vy=Math.min(this.vy,0),this.say({is:"goal"});return}const s=e.dragon>0?this.gallop:je(this.dist)*(e.momo>0?1.8:e.giant>0?1.15:so[this.act]??(e.ride>0||this.act==="boulder"?1.12:1))*(this.slow>0?.74:1);this.speed+=(s-this.speed)*Math.min(1,t*(this.t<2?3:5));const a=this.speed*t,r=this.s;this.s+=a,this.dist+=a,this.points+=a*this.mult*(e.drum>0?2:1),this.ran>=(this.miles+1)*1e3&&(this.miles++,this.mult++,this.flowers+=20+this.miles*5,this.say({is:"mile",n:this.miles})),je(this.dist)>=Zh[this.fast]&&this.say({is:"faster",n:++this.fast});const o=this.seg,l=o.len-o.turn*this.x;if(this.auto&&o.len-this.s<3.2&&(this.turning=!0),this.turning&&this.s>=l)return this.turn(),this.after();if(this.s>o.len+De-.7)return this.safe>0||this.saved()?(this.turn(),this.after()):this.lose("crash",{is:"wall"});const c=ee(this.lane),h=qn/(.17-.045*It((this.speed-14)/18))*t;if(this.x=Math.abs(c-this.x)<=h?c:this.x+Math.sign(c-this.x)*h,this.flying)this.y+=((e.dragon>0?Br:Kh)-this.y)*Math.min(1,t*(e.dragon>0?3.4:4.5));else{const u=this.hole(),f=this.safe>0||this.held;if(!this.air&&!u?this.solid=.09:this.solid-=t,this.wantJump>0&&!this.air&&(!u||this.solid>0||f)&&this.jump(),this.air&&(this.vy-=(n?20:this.g)*t,this.y+=this.vy*t,this.y<=0&&(!u||f)&&(this.y=0,this.vy=0,this.air=!1,this.say({is:"land"}),this.slide>0&&this.stats.slides++)),u&&!f&&this.y<=0&&this.solid<=0)if(this.saved())this.jump(),this.safe=1.6;else return this.vy=-2,this.lose("fall",{is:"fall"})}this.act2(t),this.fly(t),this.cutting(t),this.meet(r),this.after()}act2(t){const e=je(this.dist),n=this.seg;if(n.act==="duel"){for(const r of n.obs)if(!(r.kind!=="ball"||r.from!==void 0||r.gone||r.s-this.s>e*1.45)){if(this.flown){r.gone=!0;continue}r.lane=r.side?(this.lane+(r.side>0?1:2))%3:this.lane,r.from=this.foe.x,this.say({is:"throw",ob:r})}}if(this.power.chilli<=0||this.flying||(this.breath-=t)>0)return;const s=e*.7+7;let a;for(const r of n.obs){const[o,l]=this.where(r),c=o-this.s;!r.gone&&!r.hit&&r.shoo===void 0&&c>.5&&c<s&&(r.kind!=="ball"||r.from!==void 0)&&(An[r.kind].half>2||Math.abs(l-this.x)<1.3)&&(!a||r.s<a.s)&&(a=r)}a&&(this.strike(a),this.breath=.22,this.stats.burnt++,this.points+=10*this.mult,this.say({is:"burn",ob:a}))}meet(t){const e=this.seg,n=this.power,s=this.y,a=this.y+(this.slide>0&&!this.air?.85:1.55);if(!this.flying)for(const r of e.obs){if(r.gone||r.hit||r.shoo!==void 0||r.s-this.s>30||this.s-r.s>6)continue;const o=An[r.kind],[l,c]=this.where(r),h=l-o.len/2-.3,u=l+o.len/2+.3,f=Math.abs(c-this.x);if(n.giant>0){this.s>h-1.2&&this.s<u&&f<o.half+2.4&&(this.strike(r),r.gone&&(this.stats.smash++,this.points+=15*this.mult,this.say({is:"smash",ob:r})));continue}if(this.s>h&&this.s<u&&f<o.half+.38&&s<o.hi-.06&&a>o.lo){if(n.momo>0||n.ride>0&&(r.kind==="low"||r.kind==="bar")){this.strike(r),this.stats.smash++,this.points+=15*this.mult,r.gone&&this.say({is:"smash",ob:r});continue}if(this.safe>0)continue;if(this.saved()){this.strike(r),r.gone&&this.say({is:"smash",ob:r});continue}r.hit=!0;const d=t>h+.5&&this.changed<.25&&o.half<2;if(d&&(this.lane=this.back,this.changed=9),d||r.kind==="low"||r.kind==="bar"||r.kind==="man"){if(this.grace||this.trip(r),this.state!=="run")return;continue}return this.lose("crash",{is:"crash",ob:r})}if(!r.past&&this.s>u){r.past=!0;const d=this.air&&f<o.half&&o.hi<2&&this.y<o.hi+.45;(r.late||d)&&!this.auto&&this.safe<=0&&(this.stats.close++,this.points+=20*this.mult,this.say({is:"close"}))}}for(const r of e.flowers){if(r.got)continue;const o=r.s-this.s;o>16||o<-3||(n.bowl>0&&!r.pull&&o<11&&Math.abs(r.y-this.y)<4.5&&(r.pull=this.t),(r.pull&&this.t-r.pull>.26||Math.abs(o)<.85&&Math.abs(r.x-this.x)<(n.giant>0?3:1.05)&&r.y>this.y-.4&&r.y<this.y+(n.giant>0?5:2.1))&&(r.got=!0,this.points+=2*this.mult,r.rare?(this.stats.poppies++,this.hearts=Math.min(rc,this.hearts+1),this.say({is:"poppy"})):(this.flowers+=n.drum>0?2:1,this.say({is:"flower"}))))}for(const r of e.items){const o=r.type==="pearl"&&n.bowl>0&&!this.flying||n.giant>0;if(r.got||Math.abs(r.s-this.s)>1.1||!o&&(Math.abs(ee(r.lane)-this.x)>1.25||(r.y?Math.abs(r.y-this.y-.9)>1.25:this.y>2.2)))continue;if(r.got=!0,r.type!=="pearl"){this.take(r.type);continue}const l=this.pearlsFor;this.pearls=Math.min(l,this.pearls+1),this.say({is:"pearl",n:this.pearls,of:l}),this.chase=0,this.flying||this.clear(0,8+je(this.dist)*1.9),this.pearls>=l&&this.dragon()}}after(){const t=this.seg;for(const e of t.hints)e.s-this.s<this.speed*1.7&&e.s>this.s&&!this.hinted.has(e.what)&&(this.hinted.add(e.what),this.say({is:"hint",what:e.what}));this.stats.dist=this.ran,this.stats.flowers=this.flowers,this.stats.clean=Math.max(this.stats.clean,this.ran-this.cleanFrom)}}const yl=[{root:146.8,scale:[0,3,5,7,10],line:[0,2,4,2,5,4,2,4,3,2,0,2,4,3,2,1],drum:"D..tD.t.D.tkD.t.",flute:1},{root:130.8,scale:[0,2,3,7,9],line:[4,3,2,3,4,6,5,4,2,3,4,2,1,2,0,0],drum:"D.t.D.tkD.t.DDt.",flute:1},{root:164.8,scale:[0,3,5,7,10],line:[0,2,3,4,3,2,3,0,2,4,5,4,3,2,1,0],drum:"D...t.k.D..t..k.",flute:2},{root:138.6,scale:[0,2,3,7,8],line:[4,5,4,3,2,3,4,2,0,1,2,4,3,2,3,0],drum:"D.tkD.tkDDt.DtkD",flute:1},{root:130.8,scale:[0,3,5,7,10],line:[2,4,2,1,2,4,5,4,5,4,2,1,2,1,0,0],drum:"D.tkt.D.tkD.ttk.",flute:1},{root:146.8,scale:[0,1,5,7,8],line:[4,3,2,1,2,3,2,0,1,2,4,5,4,2,1,0],drum:"D..kD.t.D.kkD.tk",flute:1},{root:155.6,scale:[0,2,3,7,10],line:[0,4,3,4,5,3,2,1,0,3,4,2,1,2,0,0],drum:"D....tk.D..t..t.",flute:2},{root:174.6,scale:[0,2,3,7,10],line:[4,2,3,5,4,3,2,4,1,2,3,4,5,6,4,4],drum:"D.t.t.D.t.tkD.t.",flute:1}];class Cb{constructor(t,e,n=()=>new AudioContext){this.music=t,this.sound=e,this.make=n}music;sound;make;c;out;tune;fx;echo;hiss;strings=new Map;step=0;next=0;timer=0;world=0;pace=0;calm=!0;streak=0;lastFlower=0;danger=!1;wake(){if(!this.c){try{this.c=this.make()}catch{return}const t=this.c,e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=9,this.out=t.createGain(),this.out.gain.value=.8,this.out.connect(e).connect(t.destination),this.tune=t.createGain(),this.fx=t.createGain(),this.tune.connect(this.out),this.fx.connect(this.out),this.tune.gain.value=this.music?.5:0,this.fx.gain.value=this.sound?2:0,this.hiss=t.createBuffer(1,t.sampleRate,t.sampleRate);const n=this.hiss.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;const s=t.createBuffer(2,t.sampleRate*1.7,t.sampleRate);for(let r=0;r<2;r++){const o=s.getChannelData(r);for(let l=0;l<o.length;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/o.length,3.2)}this.echo=t.createConvolver(),this.echo.buffer=s;const a=t.createGain();a.gain.value=.22,this.echo.connect(a).connect(this.out),this.next=t.currentTime+.1}this.c.state!=="running"&&this.c.resume?.().catch(()=>{}),!this.timer&&typeof window<"u"&&(this.timer=window.setInterval(()=>this.ahead(),45))}rest(){clearInterval(this.timer),this.timer=0,this.c?.suspend?.().catch(()=>{})}set(t,e){if(this.music=t,this.sound=e,!this.c)return;const n=this.c.currentTime;this.tune.gain.setTargetAtTime(t?.5:0,n,.08),this.fx.gain.setTargetAtTime(e?2:0,n,.03)}mood(t,e,n,s=!1){this.danger=s,t!==this.world&&(this.world=t,this.step=0),this.pace=e,this.calm=n}env(t,e,n,s,a){t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(s,e+n),t.gain.setTargetAtTime(1e-4,e+n,a/3.2)}tone(t,e,n,s,a,r,o,l=.005){const c=this.c,h=c.createOscillator(),u=c.createGain();return h.type=n,h.frequency.setValueAtTime(s,e),a!==s&&h.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+o),this.env(u,e,l,r,o),h.connect(u).connect(t),h.start(e),h.stop(e+l+o*1.8+.05),u}noise(t,e,n,s,a,r,o,l=1,c=.005){const h=this.c,u=h.createBufferSource(),f=h.createBiquadFilter(),d=h.createGain();u.buffer=this.hiss,u.loop=!0,f.type=n,f.Q.value=l,f.frequency.setValueAtTime(s,e),f.frequency.exponentialRampToValueAtTime(a,e+o),this.env(d,e,c,r,o),u.connect(f).connect(d).connect(t),u.start(e,Math.random()*.8),u.stop(e+c+o*1.8+.05)}string(t){const e=Math.round(t*10);let n=this.strings.get(e);if(n)return n;const s=this.c,a=Math.floor(s.sampleRate*1.1),r=Math.round(s.sampleRate/t);n=s.createBuffer(1,a,s.sampleRate);const o=n.getChannelData(0);let l=0;for(let c=0;c<r;c++){const h=Math.random()*2-1;l=l*.45+h*.55,o[c]=l}for(let c=r;c<a;c++)o[c]=(o[c-r]*.5+o[Math.max(0,c-r-1)]*.5)*.9965;return this.strings.set(e,n),n}pluck(t,e,n){const s=this.c,a=s.createBufferSource(),r=s.createGain();a.buffer=this.string(e),r.gain.setValueAtTime(n,t),r.gain.exponentialRampToValueAtTime(1e-4,t+1),a.connect(r),r.connect(this.tune),a.start(t),a.stop(t+1.05)}flute(t,e,n,s){const a=this.c,r=a.createOscillator(),o=a.createOscillator(),l=a.createGain(),c=a.createGain(),h=a.createOscillator(),u=a.createGain();r.frequency.setValueAtTime(e*.94,t),r.frequency.exponentialRampToValueAtTime(e,t+.07),o.frequency.value=e*2,c.gain.value=.16,h.frequency.value=5.3,u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(e*.009,t+s*.6),h.connect(u).connect(r.frequency),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.07),l.gain.setTargetAtTime(n*.7,t+.1,.2),l.gain.setTargetAtTime(1e-4,t+s,.07),r.connect(l),o.connect(c).connect(l),l.connect(this.tune);const f=a.createGain();f.gain.value=this.music?.8:0,l.connect(f).connect(this.echo);for(const d of[r,o,h])d.start(t),d.stop(t+s+.5);this.noise(this.tune,t,"bandpass",e*2.2,e*2,n*.13,s,3,.04)}drum(t,e,n){e==="D"?(this.tone(this.tune,t,"sine",128,58,n,.26),this.noise(this.tune,t,"lowpass",900,200,n*.25,.04)):e==="t"?(this.tone(this.tune,t,"sine",370,300,n*.42,.1),this.noise(this.tune,t,"bandpass",2100,1500,n*.28,.035,2)):e==="k"&&this.noise(this.tune,t,"bandpass",3300,2400,n*.32,.03,3)}kick(t,e,n){e==="D"?(this.tone(this.fx,t,"sine",128,58,n,.26),this.noise(this.fx,t,"lowpass",900,200,n*.25,.04)):e==="t"?(this.tone(this.fx,t,"sine",370,300,n*.42,.1),this.noise(this.fx,t,"bandpass",2100,1500,n*.28,.035,2)):e==="k"&&this.noise(this.fx,t,"bandpass",3300,2400,n*.32,.03,3)}bell(t=this.c?.currentTime??0,e=392,n=.22){this.c&&[[1,1,2.6],[2.76,.5,1.7],[5.4,.28,1],[8.93,.12,.5]].forEach(([s,a,r])=>{const o=this.tone(this.fx,t,"sine",e*s,e*s,n*a,r);this.sound&&o.connect(this.echo)})}ahead(){const t=this.c;if(!(!t||t.state!=="running"))for(this.next<t.currentTime&&(this.next=t.currentTime+.05);this.next<t.currentTime+.16;)this.next+=this.beat(this.next)}beat(t){const e=yl[this.world%yl.length],n=this.world<yl.length?1:.8909,s=this.step++,a=s%16,r=Math.floor(s/16),o=60/(this.calm?92:112+this.pace*44)/4,l=(u,f=0)=>e.root*n*Math.pow(2,(e.scale[(u%5+5)%5]+12*(Math.floor(u/5)+f))/12);if(!this.music||this.quiet)return o;const c=[0,0,-1,1][(r>>1)%4],h=r%8;if(a%2===0){const u=[0,2,4,2,5,4,2,1][a/2]+c;this.pluck(t,l(u,(this.calm,0)),(a%8?.2:.3)*(this.calm?.9:1)),!this.calm&&a%4===2&&this.pluck(t+o*.02,l(u+2,1),.09)}if(a%8===0&&this.tone(this.tune,t,"triangle",l(c,-1),l(c,-1),.26,o*6,.01),a===0&&!this.calm&&this.tone(this.tune,t,"sine",l(0,-2),l(0,-2),.3,o*15,.12),this.calm||(this.drum(t,e.drum[a],h===7&&a>11?.7:.55),a%2===0&&this.noise(this.tune,t,"highpass",7e3,6500,a%4?.045:.025,.035),this.pace>.35&&a%4===2&&this.drum(t+o,"k",.4),this.danger&&(a%4===0&&this.tone(this.tune,t,"sine",82,44,.7,.3),a%8===6&&this.tone(this.tune,t,"triangle",l(0,-1),l(1,-1),.3,o*2))),h>=4&&a%4===0&&(!this.calm||h<6)){const u=h%4*4+a/4,f=e.line[u%16];(a%8===0||u%3)&&this.flute(t,l(f,e.flute),.15,o*(a%8===0?3.6:2.6))}return o}hush(t){this.quiet=t}quiet=!1;play(t){const e=this.c;if(!e||!this.sound||e.state!=="running"&&!(e instanceof(globalThis.OfflineAudioContext??class{})))return;const n=e.currentTime+.005,s=this.fx,a=r=>440*Math.pow(2,[0,3,5,7,10,12,15,17,19,22,24][r]/12);switch(t){case"flower":{this.streak=n-this.lastFlower<.55?Math.min(10,this.streak+1):0,this.lastFlower=n;const r=a(this.streak);this.tone(s,n,"sine",r,r,.17,.16),this.tone(s,n+.045,"triangle",r*1.5,r*1.5,.08,.13);break}case"jump":this.tone(s,n,"sine",300,620,.2,.17),this.noise(s,n,"bandpass",700,1700,.09,.16);break;case"land":this.tone(s,n,"sine",130,62,.28,.1),this.noise(s,n,"lowpass",900,260,.13,.08);break;case"slide":case"dive":this.noise(s,n,"bandpass",1500,520,.24,.36,1.3,.03);break;case"lane":this.noise(s,n,"bandpass",900,1700,.26,.13,1.2,.02);break;case"turn":this.noise(s,n,"bandpass",500,2100,.2,.26,1.2,.05);break;case"item":[0,2,3,5].forEach((r,o)=>this.tone(s,n+o*.07,"triangle",a(r),a(r),.2,.26)),this.bell(n+.2,1318,.05);break;case"end":this.tone(s,n,"triangle",660,660,.12,.14),this.tone(s,n+.12,"triangle",494,494,.12,.2);break;case"close":this.tone(s,n,"sine",990,1980,.11,.16),this.tone(s,n+.07,"sine",1485,2970,.07,.16);break;case"smash":this.noise(s,n,"lowpass",2600,300,.42,.2),this.tone(s,n,"square",190,70,.12,.13);break;case"pop":this.tone(s,n,"sine",420,1500,.24,.12),this.noise(s,n,"highpass",2500,5e3,.16,.22);break;case"trip":this.tone(s,n,"sine",210,70,.4,.18),this.noise(s,n,"lowpass",1400,300,.26,.14),this.growl(n+.18,.2);break;case"crash":case"wall":this.tone(s,n,"sine",170,42,.5,.42),this.noise(s,n,"lowpass",3200,180,.4,.34),[523,415,330,262].forEach((r,o)=>this.tone(s,n+.28+o*.13,"triangle",r,r*.97,.15,.2));break;case"fall":this.tone(s,n,"sine",1150,170,.2,.95),this.noise(s,n,"bandpass",2e3,400,.08,.9);break;case"caught":this.growl(n,.26),[392,494,587,784].forEach((r,o)=>this.tone(s,n+.5+o*.1,"triangle",r,r,.15,.22));break;case"growl":this.growl(n,.24);break;case"world":this.bell(n,392,.12),this.bell(n+.34,588,.07);break;case"best":[0,2,4,5,7,8].forEach((r,o)=>this.tone(s,n+o*.09,"triangle",a(r),a(r),.18,.32));break;case"buy":[5,7,10].forEach((r,o)=>this.tone(s,n+o*.06,"sine",a(r),a(r),.17,.22));break;case"no":this.tone(s,n,"triangle",294,262,.26,.16);break;case"poppy":[0,1,2,3].forEach(r=>{const o=a(4+r*2);this.tone(s,n+r*.05,"sine",o,o,.15,.2)});break;case"pearl":[2,4,7].forEach((r,o)=>this.tone(s,n+o*.09,"sine",a(r),a(r),.2,.4)),this.bell(n+.1,988,.08);break;case"dragon":this.growl(n,.3,1.9),this.noise(s,n,"bandpass",300,1800,.3,.9,.8,.25),[0,2,4,7,9].forEach((r,o)=>this.tone(s,n+.35+o*.1,"triangle",a(r),a(r),.2,.4));break;case"act-boulder":this.rumble(n,1.6,.34),this.tone(s,n+.5,"sine",95,34,.42,.5);break;case"act-chute":this.noise(s,n,"bandpass",380,2600,.24,.9);for(let r=0;r<6;r++)this.tone(s,n+r*.07,"triangle",392*2**(r/6),440*2**(r/6),.14,.16);break;case"act-rails":this.noise(s,n,"bandpass",900,420,.13,1.3);for(let r=0;r<5;r++)this.tone(s,n+r*.19,"square",r%2?190:240,r%2?170:215,.045,.07);for(let r=0;r<3;r++)this.tone(s,n+.1+r*.22,"sine",1240+r*180,1230+r*180,.07,.6);break;case"act-pier":this.noise(s,n,"lowpass",1500,300,.2,.7),this.noise(s,n+.45,"lowpass",1200,260,.15,.8);for(let r=0;r<4;r++)this.tone(s,n+r*.12,"sine",210+r*12,120,.22,.09);break;case"act-herd":for(let r=0;r<9;r++)this.tone(s,n+r*.11+r%2*.03,"sine",120,55,.3,.1);this.moo(n+.3);break;case"act-crumble":this.rumble(n,1.1,.5);for(let r=0;r<6;r++)this.noise(s,n+.1+r*.13,"bandpass",900+r*140,400,.2,.08,2);break;case"act-duel":this.growl(n,.26,1.5),this.growl(n+.55,.2,1.8);break;case"act-shower":[0,2,4,5,7,9,10].forEach((r,o)=>this.tone(s,n+o*.07,"sine",a(r),a(r),.13,.4));break;case"passed":[4,5,7,9].forEach((r,o)=>this.tone(s,n+o*.08,"triangle",a(r),a(r),.17,.24));break;case"mile":this.bell(n,523,.14),[0,2,4,5,7].forEach((r,o)=>this.tone(s,n+o*.08,"triangle",a(r),a(r),.18,.3));for(let r=0;r<4;r++)this.noise(s,n+.4+r*.38,"lowpass",2400,300,.22,.25);break;case"faster":this.noise(s,n,"bandpass",400,3200,.32,.55,1.1,.2),this.tone(s,n,"triangle",330,880,.12,.35);break;case"burn":this.noise(s,n,"lowpass",500,2600,.42,.32,.8,.05);break;case"throw":this.noise(s,n,"bandpass",1500,600,.2,.3,1.6,.06);break;case"thrown":this.tone(s,n,"sine",240,90,.36,.2),this.noise(s,n,"lowpass",1600,300,.28,.16);break;case"squash":this.tone(s,n,"sine",110,30,.6,.4),this.rumble(n,.7,.35);break;case"thunder":this.rumble(n+.35,2.4,.42);break;case"shot":case"t-shot":this.tone(s,n,"sine",780,210,.2,.12),this.noise(s,n,"bandpass",2600,900,.14,.07,1.4);break;case"blast":case"shoo":case"t-hit":this.tone(s,n,"triangle",420,90,.3,.18),this.noise(s,n,"lowpass",3400,300,.32,.24),this.tone(s,n+.03,"sine",a(4),a(7),.12,.2);break;case"stomp":this.tone(s,n,"sine",92,34,.5,.24),this.noise(s,n,"lowpass",300,80,.24,.2);break;case"goal":case"meet":this.bell(n,330,.16),this.bell(n+.22,494,.1);break;case"lamp":this.noise(s,n,"lowpass",300,2600,.36,.7,.8,.25),[0,2,4,5,7,9,10].forEach((r,o)=>this.tone(s,n+.25+o*.1,"triangle",a(r),a(r),.19,.45)),this.bell(n+.9,660,.16);for(let r=0;r<6;r++)this.noise(s,n+1+r*.3,"lowpass",2400,300,.2,.25);break;case"t-won":[4,5,7,9,10].forEach((r,o)=>this.tone(s,n+o*.08,"triangle",a(r),a(r),.19,.3));break;case"t-lost":[523,440,370,294].forEach((r,o)=>this.tone(s,n+o*.16,"triangle",r,r*.97,.18,.26));break;case"t-lane":this.noise(s,n,"bandpass",900,1700,.26,.13,1.2,.02);break;case"t-jump":this.tone(s,n,"sine",300,620,.2,.17);break;case"t-slide":this.noise(s,n,"bandpass",1500,520,.24,.36,1.3,.03);break;case"t-land":this.tone(s,n,"sine",130,62,.28,.1);break;case"t-splash":this.noise(s,n,"bandpass",700,2600,.3,.35,.8,.02);break;case"t-got":{this.streak=n-this.lastFlower<.9?Math.min(10,this.streak+1):0,this.lastFlower=n,this.tone(s,n,"sine",a(this.streak),a(this.streak),.2,.24),this.bell(n,a(this.streak),.04);break}case"t-good":{this.streak=n-this.lastFlower<1.6?Math.min(10,this.streak+1):0,this.lastFlower=n,this.pluck(n,a(this.streak)/2,.34),this.pluck(n+.01,a(this.streak),.2),this.tone(s,n,"triangle",a(this.streak),a(this.streak),.14,.2);break}case"t-miss":this.tone(s,n,"triangle",208,170,.18,.14);break;case"t-hurt":this.tone(s,n,"sine",210,70,.42,.2),this.noise(s,n,"lowpass",1500,300,.3,.16);break;case"t-bounce":this.steel(n,.12),this.tone(s,n,"square",320,260,.08,.06);break;case"t-open":[7,9,10].forEach((r,o)=>this.tone(s,n+o*.07,"triangle",a(r),a(r),.17,.2));break;case"t-blow":this.tone(s,n,"sine",120,45,.34,.2),this.noise(s,n,"lowpass",1800,200,.24,.2);break;case"aim-lane":this.noise(s,n,"bandpass",700,1500,.16,.24,1.6,.06);break;case"aim-low":case"aim-high":this.rumble(n,.7,.2);break;case"aim-crow":case"gone-crow":case"crow":for(let r=0;r<(t==="aim-crow"?1:2);r++)this.noise(s,n+r*.15,"bandpass",1500,900,t==="aim-crow"?.08:.22,.13,5,.02),this.tone(s,n+r*.15,"sawtooth",560,380,t==="aim-crow"?.02:.05,.12,.02);break;case"beat-one":this.kick(n,"D",.62),this.kick(n,"k",.4);break;case"beat":this.kick(n,"t",.6);break;case"beat-off":this.kick(n,"k",.3);break;case"slash":this.noise(s,n,"bandpass",1300,4200,.6,.13,1.6,.03);break;case"cut":this.steel(n,.12),this.tone(s,n,"sine",150,48,.42,.18),this.noise(s,n,"lowpass",2200,260,.34,.14);break;case"t-swish":this.noise(s,n,"bandpass",1100,3600,.5,.14,1.6,.04);break;case"b-hit":this.tone(s,n,"sine",160,52,.46,.15),this.noise(s,n,"lowpass",2600,300,.36,.1);break;case"b-kick":this.tone(s,n,"sine",120,36,.62,.24),this.noise(s,n,"lowpass",1700,200,.44,.17);break;case"b-hurt":this.tone(s,n,"sine",140,40,.55,.24),this.noise(s,n,"lowpass",1900,240,.4,.16);break;case"b-blow":this.noise(s,n,"bandpass",700,2500,.3,.17,1.3,.04);break;case"b-open":this.tone(s,n,"sine",330,330,.3,.2);break;case"t-clash":this.steel(n,.2);break;case"t-parry":this.steel(n,.3),this.steel(n+.05,.14,1.34),this.tone(s,n,"sine",110,44,.36,.3);break;case"t-dodge":this.noise(s,n,"bandpass",500,1500,.5,.17,1.1,.04);break;case"t-ko":this.tone(s,n,"sine",105,28,.7,.5),this.noise(s,n,"lowpass",1500,120,.44,.34),this.bell(n+.12,220,.12);break;case"t-next":this.kick(n,"D",.34),this.kick(n+.16,"D",.26),this.kick(n+.32,"D",.4);break;case"t-heal":case"heal":[2,5].forEach((r,o)=>this.tone(s,n+o*.09,"sine",a(r),a(r),.14,.3));break;case"aim-chop":this.tone(s,n,"triangle",392,392,.22,.12),this.noise(s,n,"bandpass",500,900,.1,.2,1.4,.08);break;case"aim-swing":this.tone(s,n,"triangle",294,294,.23,.12),this.noise(s,n,"bandpass",420,760,.1,.2,1.4,.08);break;case"aim-sweep":this.tone(s,n,"triangle",196,196,.28,.14),this.noise(s,n,"bandpass",320,560,.1,.2,1.4,.08);break;case"act-ambush":this.kick(n,"D",.38),this.kick(n+.18,"D",.3),this.kick(n+.36,"D",.44),this.steel(n+.4,.1);break;case"tick":this.tone(s,n,"triangle",720,720,.24,.09);break}}steel(t,e,n=1){for(const[s,a,r]of[[1,1,.5],[1.47,.7,.38],[2.09,.5,.26],[2.56,.34,.2]])this.tone(this.fx,t,"triangle",1380*s*n,1370*s*n,e*a*.5,r,.002);this.noise(this.fx,t,"highpass",4200,6e3,e*.9,.05)}rumble(t,e,n){this.noise(this.fx,t,"lowpass",260,60,n,e,.7,.08),this.tone(this.fx,t,"triangle",52,38,n*.5,e*.7,.06)}moo(t){this.tone(this.fx,t,"sawtooth",150,118,.05,.6,.1)}growl(t,e,n=1){const s=this.c,a=s.createOscillator(),r=s.createOscillator(),o=s.createGain(),l=s.createBiquadFilter(),c=s.createGain();a.type="sawtooth",a.frequency.setValueAtTime(95*n,t),a.frequency.linearRampToValueAtTime(72*n,t+.55),r.frequency.value=27,o.gain.value=24,r.connect(o).connect(a.frequency),l.type="bandpass",l.Q.value=2.4,l.frequency.setValueAtTime(330,t),l.frequency.linearRampToValueAtTime(720,t+.2),l.frequency.linearRampToValueAtTime(280,t+.6),this.env(c,t,.07,e*2.6,.55),a.connect(l).connect(c).connect(this.fx);for(const h of[a,r])h.start(t),h.stop(t+.75)}}const Eu=[{top:"#1d3554",mid:"#5f8296",low:"#e7b48c",sun:"#ffc58a",sunAt:[.75,.3],sunPower:3.3,sky:"#a9bccb",ground:"#4d4a38",fill:1.2,near:30,far:150,glow:.7,stars:0,cloud:"#d99a7e",clouds:.7,rock:"#46586e",snow:"#f0c6a8",snowline:104,rim:"#ffd0a0",air:["#ffd9a8","#e9c0a0"],fall:.25,size:.09,drift:.8,lit:1},{top:"#2b2f5a",mid:"#b9593a",low:"#f2a55c",sun:"#ffab5e",sunAt:[-.6,.24],sunPower:3.6,sky:"#c9a08e",ground:"#5a4028",fill:1.12,near:38,far:156,glow:.8,stars:.1,cloud:"#e07a4c",clouds:.8,rock:"#4c3350",snow:"#f2a57e",snowline:116,rim:"#ffb45e",air:["#ffe28a","#ffc04a"],fall:-.12,size:.1,drift:.7,lit:1},{top:"#18222f",mid:"#4c6076",low:"#a9b8c6",sun:"#e4ecf5",sunAt:[.45,.42],sunPower:2.1,sky:"#a9bdd2",ground:"#5d6068",fill:1.3,near:24,far:132,glow:.8,stars:0,cloud:"#6c7c8e",clouds:.95,rock:"#3c4452",snow:"#cfdbe6",snowline:58,rim:"#dfeaf5",air:["#ffffff","#cfdde9"],fall:3.6,size:.12,drift:4.2,peaks:1.15,lit:1},{top:"#060916",mid:"#1a1c3e",low:"#5c3a4e",sun:"#93a9e6",sunAt:[.5,.7],sunPower:1.3,sky:"#6f74b4",ground:"#5a3226",fill:1.35,near:36,far:146,glow:1.3,stars:1,cloud:"#3a3560",clouds:.4,rock:"#23264a",snow:"#7f88b8",snowline:100,rim:"#ffa64a",air:["#ffd257","#ff9f43"],fall:-.45,size:.12,drift:.8,lit:1},{top:"#223036",mid:"#4d6660",low:"#93a596",sun:"#cfd9c4",sunAt:[.5,.7],sunPower:1.5,sky:"#8fa59a",ground:"#3c4630",fill:1.45,near:20,far:120,glow:.9,stars:0,cloud:"#6d7f7a",clouds:.95,rock:"#3d544f",snow:"#8fa39a",snowline:150,rim:"#d6e6cf",air:["#dbe9ef","#a9c0c8"],fall:17,size:.42,drift:.3,rain:1,peaks:.36,lit:1},{top:"#3a5068",mid:"#a58a72",low:"#eabd84",sun:"#ffc27a",sunAt:[.7,.32],sunPower:3.4,sky:"#c0aa98",ground:"#6b4532",fill:1.15,near:34,far:150,glow:.7,stars:0,cloud:"#e3b48a",clouds:.65,rock:"#5a5560",snow:"#eecba6",snowline:92,rim:"#ffcb8a",air:["#ffdca8","#f0c890"],fall:.2,size:.08,drift:1.8,peaks:.85,lit:1},{top:"#141a38",mid:"#54415f",low:"#d98a62",sun:"#ffb27a",sunAt:[.55,.26],sunPower:2.4,sky:"#a08db0",ground:"#5a4436",fill:1.25,near:36,far:150,glow:1.15,stars:.4,cloud:"#b06a58",clouds:.7,rock:"#383350",snow:"#d99a7e",snowline:120,rim:"#ffbf7a",air:["#ffd257","#ff9f43"],fall:-.3,size:.12,drift:.7,lit:1,peaks:.5},{top:"#16202c",mid:"#3f5a70",low:"#d9b283",sun:"#ffd29a",sunAt:[.6,.3],sunPower:2.8,sky:"#93a9ba",ground:"#4c5a48",fill:1.2,near:40,far:170,glow:.85,stars:0,cloud:"#4d5a68",clouds:.9,rock:"#3a4c5c",snow:"#e8cfae",snowline:74,rim:"#ffdca8",air:["#ffffff","#ffe2b0"],fall:.4,size:.1,drift:1.4,peaks:.42,fish:.52,lit:1},{top:"#050c17",mid:"#0f2836",low:"#2c5654",sun:"#a0c8e4",sunAt:[.35,.5],sunPower:1.35,sky:"#6f9fae",ground:"#2a4a3c",fill:1.4,near:26,far:132,glow:1.25,stars:1,cloud:"#24505c",clouds:.35,rock:"#163440",snow:"#6fa4a8",snowline:104,rim:"#c9ff9a",air:["#e6ff7a","#a9ff8a"],fall:-.15,size:.32,drift:1.1,lit:1},{top:"#5a6a7e",mid:"#a39c9e",low:"#d6c4ae",sun:"#ffdcb4",sunAt:[-.5,.4],sunPower:1.9,sky:"#cfc6bc",ground:"#6c5c4a",fill:1.45,near:12,far:104,glow:.9,stars:0,cloud:"#cfc4bc",clouds:.5,rock:"#7d7684",snow:"#d9c8b8",snowline:110,rim:"#ffffff",air:["#ffffff","#ffeedd"],fall:-.05,size:.24,drift:.9,lit:1},{top:"#040818",mid:"#102244",low:"#46608c",sun:"#c0d6fa",sunAt:[.4,.6],sunPower:1.6,sky:"#8ba8d8",ground:"#525a80",fill:1.35,near:32,far:146,glow:1.1,stars:1,cloud:"#2a406a",clouds:.15,rock:"#202e50",snow:"#a4bce0",snowline:48,rim:"#cfe6ff",air:["#ffffff","#bfe6ff"],fall:1.2,size:.11,drift:1.5,peaks:1.15},{top:"#3c6a8c",mid:"#b89aa0",low:"#f0c49a",sun:"#ffcf96",sunAt:[.5,.36],sunPower:3.2,sky:"#ccb4ae",ground:"#7c5444",fill:1.2,near:26,far:136,glow:.7,stars:0,cloud:"#e8b8a4",clouds:.6,rock:"#6c6480",snow:"#ecd0bc",snowline:95,rim:"#ffd6a8",air:["#e0407a","#e8a23a"],fall:.7,size:.22,drift:2.2,peaks:.9},{top:"#3f6478",mid:"#a8b08e",low:"#f0d49c",sun:"#ffd996",sunAt:[.7,.3],sunPower:3.2,sky:"#b9c4a4",ground:"#4f5c30",fill:1.2,near:22,far:132,glow:.6,stars:0,cloud:"#e8d2a4",clouds:.5,rock:"#4c665c",snow:"#e6dcb8",snowline:130,rim:"#ffeab0",air:["#fff0c0","#e8d090"],fall:.4,size:.16,drift:1.8,bow:.55,peaks:.34},{top:"#07081c",mid:"#2c1c48",low:"#a5546a",sun:"#ffb8b0",sunAt:[-.5,.45],sunPower:1.7,sky:"#9a80c0",ground:"#6a3a4c",fill:1.3,near:36,far:148,glow:1.25,stars:1,cloud:"#5a3060",clouds:.4,rock:"#352546",snow:"#c98a98",snowline:92,rim:"#ffb0d0",air:["#ffd0f0","#ffd257"],fall:-.2,size:.09,drift:1,lit:1,peaks:.8},{top:"#050914",mid:"#151c3a",low:"#54404e",sun:"#9fb4ea",sunAt:[.4,.7],sunPower:1.4,sky:"#7a80bc",ground:"#5c3a2c",fill:1.35,near:34,far:146,glow:1.35,stars:1,cloud:"#2c2c50",clouds:.25,rock:"#1f2444",snow:"#7c88b4",snowline:116,rim:"#ffb45e",air:["#ffb03a","#ff7a1a"],fall:-1.2,size:.12,drift:1,lit:1,peaks:.5},{top:"#080c24",mid:"#1c3060",low:"#6678b0",sun:"#f4ead0",sunAt:[.26,.19],sunPower:1.7,sky:"#93a4dc",ground:"#42587c",fill:1.35,near:40,far:166,glow:1.2,stars:1,cloud:"#4c5a9c",clouds:.35,rock:"#27345f",snow:"#b4c2e0",snowline:62,rim:"#fff0c0",air:["#fff6c0","#ffd257"],fall:-.25,size:.12,drift:.8,lit:1,moon:1,peaks:.38,fish:.5}],R0=["top","mid","low","sun","sky","ground","cloud","rock","snow","rim"],Tu=["sunPower","fill","near","far","glow","stars","clouds","snowline","peaks","bow","moon","fish"],Jh=Eu.map(i=>({...Object.fromEntries(R0.map(t=>[t,new Nt(i[t])])),...Object.fromEntries(Tu.map(t=>[t,i[t]??(t==="peaks"?1:0)])),dir:new U(Math.sin(i.sunAt[0])*Math.cos(i.sunAt[1]),Math.sin(i.sunAt[1]),-Math.cos(i.sunAt[0])*Math.cos(i.sunAt[1]))}));class Pb{group=new qe;now;dome;far;range;fish;constructor(t){const e=Jh[t];this.now={...e,dir:e.dir.clone()};for(const o of R0)this.now[o]=e[o].clone();const n=this.now,s={top:{value:n.top},mid:{value:n.mid},low:{value:n.low},sun:{value:n.sun},cloud:{value:n.cloud},dir:{value:n.dir},stars:{value:0},clouds:{value:0},bow:{value:0},moon:{value:0},rock:{value:n.rock},snow:{value:n.snow},snowline:{value:60},uTime:Ee.uTime};this.dome=new hn({uniforms:s,side:mn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top, mid, low, sun, cloud, dir; uniform float stars, clouds, bow, moon, uTime; varying vec3 v;
        float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
        void main() {
          vec3 d = normalize(v); float h = d.y, near = max(dot(d, dir), 0.0);
          vec3 c = mix(low, mid, smoothstep(0.02, 0.26, h)); c = mix(c, top, smoothstep(0.16, 0.72, h));
          c += sun * (pow(near, 6.0) * 0.16 + pow(near, 60.0) * 0.3);
          if (stars > 0.01 && h > 0.0) { vec2 g = vec2(atan(d.x, d.z) * 46.0, h * 62.0), i = floor(g); float r = hash(i); vec2 o = fract(g) - 0.5 - (vec2(hash(i + 3.1), hash(i + 7.7)) - 0.5) * 0.6; c += stars * step(0.86, r) * smoothstep(0.11, 0.0, length(o)) * (0.6 + 0.4 * sin(uTime * 2.0 + r * 90.0)) * smoothstep(0.02, 0.2, h); }
          if (bow > 0.01 && h > 0.0) { float r = (acos(dot(d, normalize(vec3(0.16, -0.16, -1.0)))) - 0.42) / 0.085; if (r > 0.0 && r < 1.0) { vec3 b = clamp(abs(mod(r * 4.7 + vec3(1.2, 5.2, 3.2), 6.0) - 3.0) - 1.0, 0.0, 1.0); c = mix(c, b * 0.75 + 0.25, bow * 0.62 * smoothstep(0.0, 0.14, r) * smoothstep(1.0, 0.86, r) * smoothstep(0.0, 0.08, h)); } }
          float wide = mix(0.9975, 0.9905, moon); vec3 disc = sun * (1.15 - moon * 0.17 * smoothstep(0.45, 0.62, noise(d.xy * 34.0) * 0.6 + noise(d.xy * 71.0) * 0.4)); c += sun * moon * smoothstep(0.95, 1.0, near) * 0.22; c = mix(c, disc, smoothstep(wide, wide + 0.0007, near));
          if (h > 0.015) { vec2 p = d.xz / (h + 0.16) * 1.35 + vec2(uTime * 0.006, 0.0); float f = noise(p) * 0.55 + noise(p * 2.1 + 4.0) * 0.28 + noise(p * 4.3 + 9.0) * 0.17; float a = smoothstep(0.52, 0.7, f) * clouds * smoothstep(0.02, 0.16, h); c = mix(c, mix(cloud, sun, 0.25 * near), a * 0.9); }
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`});const a=new Te(new tr(700,32,20),this.dome);a.renderOrder=5,a.frustumCulled=!1,this.far=new hn({uniforms:s,fog:!1,side:zn,vertexShader:"attribute float haze; varying vec3 n, at; varying float y, z; void main() { n = normal; at = position; y = position.y; z = haze; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 rock, snow, low, mid, sun, dir; uniform float snowline; varying vec3 n, at; varying float y, z;
        void main() {
          // every mountain has a bright and a dark side, from wherever it is seen
          vec3 m = normalize(n), side = normalize(vec3(-at.z, 0.0, at.x)); float light = clamp(0.5 + 0.62 * dot(m, side) + 0.22 * m.y, 0.0, 1.0);
          float jag = sin(at.x * 0.21 + at.z * 0.17) * 9.0 + sin(at.x * 0.07 - at.z * 0.11) * 13.0, cap = smoothstep(-3.0, 3.0, y + jag + m.y * 40.0 - snowline);
          vec3 c = mix(rock * mix(0.62, 1.12, light), snow * mix(mix(rock, vec3(1.0), 0.55), vec3(1.0), light), cap) * mix(vec3(1.0), sun, 0.35);
          c = mix(low, c, smoothstep(-6.0, 96.0, y) * (1.0 - z)); gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`});const r=this.range=new Te(this.mountains(),this.far);r.frustumCulled=!1,r.renderOrder=4,this.fish=new Te(this.tail(),this.far),this.fish.frustumCulled=!1,this.fish.renderOrder=4,this.fish.visible=!1,this.group.add(r,this.fish,a)}tail(){const t=[],e=[],n=[],s=new U,a=new U,r=new U,o=new U,l=new U,c=-390,h=-88,u=(m,x,M,w)=>{s.set(m[0],m[1],m[2]),a.set(x[0],x[1],x[2]),r.set(M[0],M[1],M[2]),o.crossVectors(l.subVectors(a,s),r.clone().sub(s)).normalize();const _=o.z<0;_&&o.negate();for(const S of _?[s,r,a]:[s,a,r])t.push(S.x*.66+h,S.y,S.z+c),e.push(o.x,o.y,o.z),n.push(w)},f=[[-13,234,0],[-26,180,2],[-46,128,0],[-60,118,5],[-92,78,4],[-134,52,8],[-190,-20,12]],d=[[15,224,0],[32,172,-2],[44,136,2],[66,104,0],[98,86,4],[138,46,6],[196,-20,10]],p=[[2,200,5],[-5,168,20],[7,124,36],[-4,92,50],[12,58,66],[-6,20,82],[4,-20,96]];for(const[m,x]of[[f,.02],[d,.02]])for(let M=0;M<6;M++){const w=[0,1,2].map(_=>(m[M+1][_]+p[M+1][_])/2+(_===2?M%2?16:-9:_?M%2?6:-5:0));u(m[M],p[M],w,x),u(m[M],w,m[M+1],x),u(p[M],p[M+1],w,x),u(p[M+1],m[M+1],w,x)}const g=new Pe;return g.setAttribute("position",new Vt(t,3)),g.setAttribute("normal",new Vt(e,3)),g.setAttribute("haze",new Vt(n,1)),g}mountains(){const t=Va(11),e=[],n=[],s=[],a=new U,r=new U,o=new U,l=new U,c=new U,h=(f,d,p,g,m)=>{const w=Math.sin(f)*d,_=Math.cos(f)*d,S=t()*6,v=[];for(let b=0;b<=5;b++){const E=b/5,L=[];for(let y=0;y<9;y++){const R=S+y/9*Math.PI*2,I=y%2?.72:1.12,D=E*g*(I+(t()-.5)*.35);L.push(new U(w+Math.sin(R)*D,p*(1-Math.pow(E,.82))+(b&&b<5?(t()-.5)*p*.13:0)-(b===5?20:0),_+Math.cos(R)*D))}v.push(L)}for(let b=0;b<5;b++)for(let E=0;E<9;E++){const L=v[b][E],y=v[b][(E+1)%9],R=v[b+1][E],I=v[b+1][(E+1)%9];for(const[D,C,F]of b?[[L,R,I],[L,I,y]]:[[L,R,I]]){a.copy(D),r.copy(C),o.copy(F),c.crossVectors(l.subVectors(r,a),o.clone().sub(a)).normalize();for(const X of[a,r,o])e.push(X.x,X.y,X.z),n.push(c.x,c.y,c.z),s.push(m)}}};for(let f=0;f<30;f++)h(f/30*6.283+t()*.12,520+t()*50,120+t()*85+(f%6===0?45:0),82+t()*40,.3);for(let f=0;f<34;f++)h(f/34*6.283+t()*.15,400+t()*40,46+t()*48,58+t()*30,.12);const u=new Pe;return u.setAttribute("position",new Vt(e,3)),u.setAttribute("normal",new Vt(n,3)),u.setAttribute("haze",new Vt(s,1)),u}toward(t,e){const n=this.now,s=Jh[t];for(const a of R0)n[a].lerp(s[a],e);for(const a of Tu)n[a]+=(s[a]-n[a])*e;n.dir.lerp(s.dir,e).normalize(),this.dome.uniforms.stars.value=n.stars,this.dome.uniforms.clouds.value=n.clouds,this.far.uniforms.snowline.value=n.snowline;for(const a of["bow","moon"])this.dome.uniforms[a].value=n[a];this.range.scale.y=Math.max(.01,n.peaks),this.range.visible=n.peaks>.03,this.fish.scale.y=Math.max(.01,n.fish),this.fish.visible=n.fish>.03,Ee.uGlow.value=n.glow,Ee.uRim.value.copy(n.rim)}}const Qs=i=>`uniform vec2 uBend; ${i.replace("/*bend*/",Mu)}`;class Lb{points;m;world=-1;next=-1;fade=0;constructor(t=240){const e=new Pe,n=new Float32Array(t*3),s=new Float32Array(t*2);for(let a=0;a<t;a++)n.set([Math.random(),Math.random(),Math.random()],a*3),s.set([Math.random(),Math.random()],a*2);e.setAttribute("position",new Vt(n,3)),e.setAttribute("q",new Vt(s,2)),this.m=new hn({transparent:!0,depthWrite:!1,uniforms:{...Ee,eye:{value:new U},a:{value:new Nt},b:{value:new Nt},fall:{value:1},size:{value:.1},drift:{value:1},fade:{value:0},scale:{value:600},lit:{value:0},rain:{value:0}},vertexShader:Qs(`attribute vec2 q; uniform float uTime, fall, size, drift, scale; uniform vec3 eye, a, b; varying vec3 c; varying float far, tw;
        void main() { vec3 box = vec3(46.0, 17.0, 46.0); vec3 w = position * box + vec3(sin(uTime * 0.7 + q.x * 40.0) * drift + uTime * drift * 0.5, -uTime * fall * (0.7 + q.y * 0.6), cos(uTime * 0.6 + q.y * 40.0) * drift);
          w = mod(w - eye + box * 0.5, box) - box * 0.5 + eye; c = mix(a, b, q.x); tw = 0.55 + 0.45 * sin(uTime * (2.0 + q.x * 3.0) + q.y * 60.0);
          vec4 mvPosition = modelViewMatrix * vec4(w, 1.0); /*bend*/ far = smoothstep(23.0, 14.0, -mvPosition.z) * smoothstep(1.0, 3.0, -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition; gl_PointSize = size * (0.6 + q.y * 0.8) * scale / max(1.0, -mvPosition.z); }`),fragmentShader:`uniform float fade, lit, rain; varying vec3 c; varying float far, tw; void main() { vec2 at = gl_PointCoord - 0.5; at.x *= 1.0 + rain * 17.0; float d = length(at); float s = smoothstep(0.5, mix(0.36, 0.0, lit), d); gl_FragColor = vec4(c, s * far * fade * mix(0.9, tw, lit) * (1.0 - rain * 0.35));
        #include <colorspace_fragment>
      }`}),this.points=new tu(e,this.m),this.points.frustumCulled=!1,this.points.renderOrder=8}update(t,e,n,s){const a=this.m.uniforms;if(e!==this.next&&(this.next=e),this.world!==this.next){if(this.fade-=t*1.4,this.fade<=0){this.world=e;const r=Eu[e];a.a.value.set(r.air[0]),a.b.value.set(r.air[1]),a.fall.value=r.fall,a.size.value=r.size,a.drift.value=r.drift,a.lit.value=r.lit??0,a.rain.value=r.rain??0,this.m.blending=r.lit?ho:1,this.fade=0}}else this.fade=Math.min(1,this.fade+t);a.fade.value=this.fade,a.eye.value.copy(n),a.scale.value=s}}class Ib{points;n=420;i=0;p;v;c;s;life;full;drag;size;m;col=new Nt;busy=0;constructor(){const t=this.n,e=new Pe;this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.c=new Float32Array(t*3),this.s=new Float32Array(t),this.size=new Float32Array(t),this.life=new Float32Array(t),this.full=new Float32Array(t).fill(1),this.drag=new Float32Array(t),e.setAttribute("position",new Vt(this.p,3).setUsage(Ra)),e.setAttribute("tone",new Vt(this.c,3).setUsage(Ra)),e.setAttribute("size",new Vt(this.s,1).setUsage(Ra)),this.p=e.attributes.position.array,this.c=e.attributes.tone.array,this.s=e.attributes.size.array,this.m=new hn({transparent:!0,depthWrite:!1,uniforms:{...Ee,scale:{value:600}},vertexShader:Qs("attribute vec3 tone; attribute float size; uniform float scale; varying vec3 c; void main() { c = tone; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); /*bend*/ gl_Position = projectionMatrix * mvPosition; gl_PointSize = size * scale / max(0.5, -mvPosition.z); }"),fragmentShader:`varying vec3 c; void main() { float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(c, smoothstep(0.5, 0.34, d));
        #include <colorspace_fragment>
      }`}),this.points=new tu(e,this.m),this.points.frustumCulled=!1,this.points.renderOrder=9}burst(t,e,n,s,a,r={}){const{speed:o=4,up:l=3,size:c=.16,life:h=.6,drag:u=9,spread:f=.2,push:d=[0,0]}=r;for(let p=0;p<s;p++){const g=this.i,m=g*3,x=Math.random()*6.283,M=Math.random();this.i=(g+1)%this.n,this.p[m]=t+(Math.random()-.5)*f,this.p[m+1]=e+(Math.random()-.5)*f,this.p[m+2]=n+(Math.random()-.5)*f,this.v[m]=Math.cos(x)*o*M+d[0],this.v[m+1]=l*(.4+Math.random()),this.v[m+2]=Math.sin(x)*o*M+d[1],this.col.set(a[p%a.length]),this.c[m]=this.col.r,this.c[m+1]=this.col.g,this.c[m+2]=this.col.b,this.life[g]=this.full[g]=h*(.6+Math.random()*.7),this.size[g]=c*(.6+Math.random()*.8),this.drag[g]=u}this.busy=2}update(t,e){if(this.m.uniforms.scale.value=e,this.points.visible=this.busy>0,!(this.busy<=0)){this.busy-=t;for(let n=0;n<this.n;n++){if(this.life[n]<=0){this.s[n]=0;continue}const s=n*3;this.life[n]-=t,this.v[s+1]-=this.drag[n]*t,this.p[s]+=this.v[s]*t,this.p[s+1]=Math.max(.05,this.p[s+1]+this.v[s+1]*t),this.p[s+2]+=this.v[s+2]*t,this.s[n]=this.size[n]*Math.min(1,Math.max(0,this.life[n]/this.full[n])*1.8)}for(const n of["position","tone","size"])this.points.geometry.attributes[n].needsUpdate=!0}}}class Db{mesh;m;constructor(t=46){const e=[],n=[];for(let a=0;a<t;a++){const r=Math.random()*6.283,o=2.3+Math.random()*2.4,l=Math.cos(r)*o,c=Math.sin(r)*o,h=.012+Math.random()*.014,u=-Math.sin(r)*h,f=Math.cos(r)*h,d=Math.random();for(const[p,g]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])e.push(l+u*p,c+f*p,g),n.push(d,g)}const s=new Pe;s.setAttribute("position",new Vt(e,3)),s.setAttribute("q",new Vt(n,2)),this.m=new hn({transparent:!0,depthWrite:!1,depthTest:!1,side:2,uniforms:{uTime:Ee.uTime,power:{value:0}},vertexShader:"attribute vec2 q; uniform float uTime; varying float e; void main() { float z = -22.0 + fract(q.x + uTime * (1.6 + q.x)) * 24.0; e = q.y * (1.0 - q.y) * 4.0 + 0.25; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, z + position.z * 3.4, 1.0); }",fragmentShader:"uniform float power; varying float e; void main() { gl_FragColor = vec4(1.0, 0.97, 0.88, 0.5 * power * e); }"}),this.mesh=new Te(s,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,this.mesh.visible=!1}set(t){this.m.uniforms.power.value=t,this.mesh.visible=t>.02}}const Gr=(i,t,e)=>new hn({transparent:!0,depthWrite:!1,blending:ho,uniforms:{...Ee,c:{value:new Nt(t)},k:{value:e}},vertexShader:Qs(`varying vec2 p; varying float far; void main() { p = position.xy * 2.0; ${i?"vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position.x, 0.0, position.y, 1.0);":"vec4 mvPosition = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0); mvPosition.xy += position.xy * length(instanceMatrix[0].xyz); mvPosition.z -= 0.35;"} /*bend*/ far = smoothstep(120.0, 60.0, -mvPosition.z); gl_Position = projectionMatrix * mvPosition; }`),fragmentShader:`uniform vec3 c; uniform float k, uGlow; varying vec2 p; varying float far; void main() { float d = max(0.0, 1.0 - length(p)); gl_FragColor = vec4(c * d * d * k * min(1.0, uGlow) * far, 1.0);
    #include <colorspace_fragment>
  }`}),Hr=()=>new ms(1,1),kb=()=>new hn({transparent:!0,side:zn,uniforms:{...Ee,tone:{value:new Nt("#4db4d6")},flow:{value:1}},vertexShader:Qs("varying vec2 w; varying float far; void main() { vec4 at = instanceMatrix * vec4(position.x, 0.0, position.y, 1.0); w = at.xz; vec4 mvPosition = modelViewMatrix * at; far = -mvPosition.z; /*bend*/ gl_Position = projectionMatrix * mvPosition; }"),fragmentShader:`uniform vec3 tone, uFog; uniform vec2 uFogAt; uniform float uTime, flow, uGlow; varying vec2 w; varying float far;
    float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
    void main() { vec2 p = w * vec2(0.55, 0.32) + vec2(0.0, -uTime * 1.5 * flow); float a = n(p + n(p * 1.7 + uTime * 0.3) * 1.4), b = n(p * 2.3 - uTime * 0.4), k = a * 0.7 + b * 0.3;
      vec3 c = mix(tone * 0.62, tone * 1.12 + 0.03, smoothstep(0.25, 0.75, k)); float line = smoothstep(0.035, 0.0, abs(k - 0.56)) * smoothstep(70.0, 12.0, far); c = mix(c, vec3(1.0), line * 0.6 + smoothstep(0.8, 0.9, k) * 0.5);
      c = mix(c, uFog, smoothstep(uFogAt.x, uFogAt.y, far)); gl_FragColor = vec4(c, 0.93);
      #include <colorspace_fragment>
    }`}),Qh=()=>{const i=new hn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{...Ee,k:{value:.4}},vertexShader:Qs("varying vec2 p; void main() { p = position.xy * 2.0; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); /*bend*/ gl_Position = projectionMatrix * mvPosition; }"),fragmentShader:"uniform float k; varying vec2 p; void main() { float d = max(0.0, 1.0 - length(p)); gl_FragColor = vec4(0.05, 0.03, 0.1, smoothstep(0.0, 0.7, d) * k); }"}),t=new Te(new ms(1,1),i);return t.rotation.x=-Math.PI/2,t.renderOrder=1,t},Nb=()=>new hn({transparent:!0,depthWrite:!1,uniforms:{...Ee,k:{value:1}},vertexShader:Qs("varying vec3 n, e, p; void main() { p = position; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); /*bend*/ n = normalize(normalMatrix * normal); e = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition; }"),fragmentShader:`uniform float k, uTime; varying vec3 n, e, p; void main() { float f = pow(1.0 - max(dot(n, e), 0.0), 3.2), band = pow(max(0.0, 1.0 - abs(fract(p.y * 0.45 - uTime * 0.55) - 0.5) * 9.0), 2.0); vec3 c = mix(vec3(1.0, 0.62, 0.18), vec3(1.0, 0.9, 0.62), f); gl_FragColor = vec4(c, k * (f * 0.7 + band * (0.08 + f * 0.4) + 0.02));
    #include <colorspace_fragment>
  }`}),js=["#3f7fd0","#f4f1ea","#d6453d","#3f9d5a","#f2c23d"],en="#ff9416",nn="#ffc928",lc="#6b4a2f",Sl="#3a2618",Le=(i,t,e=0)=>Array.from({length:i},(n,s)=>{const a=s/i*Math.PI*2+e;return[Math.cos(a)*t,Math.sin(a)*t,a]}),ta=(i,t,e,n,s)=>{for(let a=0;a<=n;a++){const r=a/n;s([i[0]+(t[0]-i[0])*r,i[1]+(t[1]-i[1])*r-e*4*r*(1-r),i[2]+(t[2]-i[2])*r],a,r)}},Ub=(i,t)=>{const e=new vn().setFromQuaternion(new jn().setFromEuler(new vn(i,t,0,"YXZ")));return[e.x,e.y,e.z]},Wa=(i,t,e,n,s=.03,a="#8a6a45",r=8)=>{let o=null;ta(t,e,n,r,l=>{if(o){const c=l[0]-o[0],h=l[1]-o[1],u=l[2]-o[2],f=Math.hypot(c,h,u);i.box(s,s,f,a,{p:[(l[0]+o[0])/2,(l[1]+o[1])/2,(l[2]+o[2])/2],r:Ub(-Math.asin(h/f),Math.atan2(c,u))})}o=l})},Pn=(i,t,e,n,s,a=.13)=>ta(t,e,n,s,(r,o)=>ni(i,a,o%3?en:nn,r,.5,o)),Mn=(i,t,e,n,s,a=.42)=>{Wa(i,t,e,n,.025,"#cfc6b4");const r=e[0]-t[0],o=e[2]-t[2],l=Math.hypot(r,o),c=r/l,h=o/l;ta(t,e,n,s,(u,f)=>{if(f===s)return;const d=l/s*.82,p=u[0],g=u[2],m=u[1]-.02,x=(f+.82)/s,M=t[1]+(e[1]-t[1])*x-n*4*x*(1-x)-.02;i.flat([[p,m,g],[p+c*d,M,g+h*d],[p+c*d*.96,M-a,g+h*d*.96+.05],[p+c*d*.04,m-a,g+h*d*.04+.05]],js[f%5],{sway:.014,glow:.12})})},Io=()=>new Ao(1.414,1,4),ni=(i,t,e,n,s,a=0)=>i.add(new ja(t*1.15,0),e,{p:n,glow:s,r:[a,a*2,0]}),Mo=(i,t,e,n,s)=>{const a=Math.max(2,Math.round((e-t)/.52)),r=(e-t)/a;for(let o=0;o<a;o++){const l=t+(o+.5)*r;i.box(r*.98,1.2,.1,o%2?n:s,{p:[l,2,0],glow:.22}).cone(r*.46,.3,4,nn,{p:[l,1.27,0],r:[Math.PI,Math.PI/4,0],s:[1,1,.35],glow:.4})}},Xa="#0f9f94",Os="#5fe0c0",vo="#e8443a",wi="#ffc93a",Au="#ffe7b0",Da=(i,t,e,n,s=vo,a="#ff9a3c")=>i.cone(n*.3,n,5,s,{p:t,r:e,up:a,s:[.45,1,1],glow:.35}),Ru=()=>{const i=z();i.ball(.92,Xa,{p:[0,0,.1],s:[1,.86,1.15],up:Os,glow:.12},18).ball(.66,Xa,{p:[0,-.1,-1.05],s:[.95,.66,1.35],up:Os,glow:.12},16).ball(.6,Au,{p:[0,-.42,-.85],s:[.95,.42,1.5],glow:.15},14).ball(.52,vo,{p:[0,-.33,-1.2],s:[.9,.2,1.1],glow:.2},12);for(const t of[-1,1]){i.ball(.2,Os,{p:[t*.3,.2,-1.75]},10).ball(.08,"#0b3a38",{p:[t*.32,.24,-1.92]},7),i.ball(.27,"#ffffff",{p:[t*.5,.52,-.52],glow:.5},12).ball(.15,"#1b1014",{p:[t*.55,.55,-.72]},10).ball(.05,"#ffffff",{p:[t*.58,.62,-.84],glow:1},6).box(.5,.13,.32,vo,{p:[t*.52,.82,-.56],r:[.2,0,t*-.35],glow:.25}),i.cyl(.07,.12,.95,7,wi,{p:[t*.45,1.1,.45],r:[.7,0,-t*.35],glow:.35}).cyl(.05,.07,.55,6,wi,{p:[t*.68,1.5,.6],r:[-.3,0,-t*.7],glow:.35}).cyl(.03,.07,.6,6,wi,{p:[t*.6,1.6,1],r:[1,0,-t*.25],glow:.35}),Da(i,[t*.95,.1,.55],[1.2,0,-t*.9],.95),Da(i,[t*.9,-.35,.6],[1.5,0,-t*1.1],.75,"#ff7a2e",wi),i.cone(.08,.26,5,"#ffffff",{p:[t*.34,-.42,-1.55],r:[Math.PI,0,0]});let e=[t*.45,0,-1.75];for(let n=0;n<6;n++){const s=[e[0]+t*.2,e[1]+[.1,0,-.08,-.05,.05,.14][n],e[2]+.27],a=s.map((o,l)=>o-e[l]),r=Math.hypot(...a);i.box(.055-n*.004,.055-n*.004,r*1.12,wi,{p:[(e[0]+s[0])/2,(e[1]+s[1])/2,(e[2]+s[2])/2],r:[-Math.asin(a[1]/r),Math.atan2(a[0],a[2]),0],glow:.5}),e=s}}for(let t=0;t<4;t++)Da(i,[0,.95-t*.1,.35+t*.32],[.75,0,0],.8-t*.05);return i.ball(.3,"#fff6fb",{p:[0,-.62,-1.85],glow:1,up:"#ffd3ea"},12).done()},Fb=()=>{const i=z().ball(.74,Xa,{s:[1,.95,1.25],up:Os,glow:.12},14).ball(.64,Au,{p:[0,-.24,0],s:[.9,.75,1.28],glow:.12},12);Da(i,[0,.82,.1],[.6,0,0],.62);for(const t of[-1,1])i.ring(.2,.05,wi,{p:[t*.64,.18,0],r:[0,Math.PI/2,t*.3],glow:.4},Math.PI*2,8);return i.done()},Ob=()=>{const i=z();for(const t of[-1,1]){i.cyl(.2,.14,.75,7,Xa,{p:[t*.8,-.45,.15],r:[.5,0,t*.7],up:Os}).ball(.2,wi,{p:[t*1.05,-.75,-.02],glow:.3},8);for(let e=-1;e<2;e++)i.cone(.06,.24,5,"#fff6e2",{p:[t*1.05+e*.13,-.8,-.24],r:[-1.6,0,0]})}return i.done()},zb=()=>{const i=z().cone(.5,1.9,9,Xa,{p:[0,0,.7],r:[Math.PI/2,0,0],up:Os,glow:.12,smooth:!0});for(let t=0;t<7;t++)Da(i,[Math.sin(t*.9-2.7)*.3,Math.cos(t*.9-2.7)*.3,1.9],[1.57+Math.cos(t*.9-2.7)*-.5,Math.sin(t*.9-2.7)*.5,0],1.1,t%2?vo:"#ff7a2e",wi);return i.done()},Cu=(i,t,e,n,s)=>i.box(t,.1,.75,n,{p:[0,e,.05],glow:.15}).box(t*1.02,.06,.45,s,{p:[0,e+.04,.05],glow:.2}),Bb=()=>{const i=z(),t="#3a2822",e="#5a4034";i.rock(.66,t,{p:[0,.78,.1],s:[.86,.78,1.5],up:e,rough:.06},2).rock(.42,t,{p:[0,.95,-.98],s:[.9,.95,.95],up:e,rough:.05},2).ball(.24,"#e9d6c0",{p:[0,.8,-1.32],s:[1,.8,.8]},10),Cu(i,1.12,1.24,"#d6304a","#ffc93a");for(const n of[-1,1]){i.cone(.09,.55,7,"#f0e2c6",{p:[n*.45,1.3,-1],r:[0,0,-n*.75]}).ball(.06,"#120b08",{p:[n*.24,1.02,-1.32]},7).cone(.12,.26,5,e,{p:[n*.44,1.08,-.86],r:[0,0,-n*1.6]});for(const s of[-.5,.75])i.cyl(.13,.12,.55,6,t,{p:[n*.34,.27,s]});for(let s=0;s<6;s++)i.cone(.17,.55,4,s%2?t:e,{p:[n*.5,.45,-.6+s*.27],r:[Math.PI,0,0]}).box(.05,.16,.11,js[s%5],{p:[n*.58,1.04,-.3+s*.14],glow:.3})}return i.cone(.16,.8,5,e,{p:[0,.75,1.15],r:[2.7,0,0]}).done()},Gb=()=>{const i=z();for(const t of[-.45,.45]){i.box(.09,.1,2.3,"#c2352f",{p:[t,.1,.1],glow:.1}).ring(.32,.055,"#c2352f",{p:[t,.42,-1.05],r:[0,Math.PI/2,0],glow:.1},Math.PI*1.1,10);for(const e of[-.55,.65])i.box(.08,.6,.08,"#8a5a38",{p:[t,.42,e]})}for(let t=0;t<5;t++)i.box(1.15,.09,.34,t%2?"#d99a5b":"#c4824a",{p:[0,.76,-.75+t*.4]});return i.rock(.42,"#e8573f",{p:[0,.95,.75],s:[1.25,.6,.8],up:"#ff9a7a"}).box(1,.09,.9,"#35a7d8",{p:[0,.84,-.1],glow:.15}).box(1.02,.1,.2,"#fff3dc",{p:[0,.84,-.1],glow:.15}).done()},Hb=()=>{const i=z(),t="#8d8f9c",e="#b4b6c2";i.rock(.66,t,{p:[0,.82,.12],s:[.98,.86,1.25],up:e,rough:.03},2).rock(.5,t,{p:[0,1.05,-.85],s:[1,1,.92],up:e,rough:.025},2),Cu(i,1.05,1.3,"#2f9a5a","#ffe08a");for(const a of[-1,1]){i.cyl(.42,.42,.07,12,"#a3a5b2",{p:[a*.68,1.1,-.7],r:[0,0,Math.PI/2-a*.25]}).ball(.07,"#17121a",{p:[a*.27,1.16,-1.24]},7);for(const r of[-.42,.68])i.cyl(.2,.22,.55,8,"#767886",{p:[a*.38,.27,r]})}let n=.95,s=-1.3;for(let a=0;a<6;a++){const r=[.3,0,-.5,-1.1,-1.7,-2.1][a];i.cyl(.14-a*.012,.155-a*.012,.26,7,a%2?t:"#767886",{p:[0,n,s],r:[r,0,0]}),n-=Math.cos(r)*.2,s-=Math.abs(Math.sin(r))*.2+.03}return i.box(.4,.42,.05,"#ffc93a",{p:[0,1.45,-1.18],r:[-.4,0,0],glow:.3}).done()},jh=(i,t,e,n=.13)=>i.cyl(e,e,n,14,"#2a2622",{p:[0,e,t],r:[0,0,Math.PI/2]}).cyl(e*.55,e*.55,n+.03,10,"#d9d4c8",{p:[0,e,t],r:[0,0,Math.PI/2]}),Vb=()=>{const i=z(),t="#e8453a",e="#ff8a6a";jh(i,-.85,.32),jh(i,.7,.32),i.box(.5,.13,.85,t,{p:[0,.38,-.1],up:e}).ball(.42,t,{p:[0,.66,.6],s:[.75,.75,1.25],up:e},14).box(.48,.14,.95,"#3a2a22",{p:[0,.99,.45]}).box(.62,.85,.1,t,{p:[0,.75,-.62],r:[-.18,0,0],up:e}).ball(.24,t,{p:[0,.6,-.86],s:[.62,.6,1.2],up:e},10).cyl(.06,.06,.4,7,"#d9d4c8",{p:[0,1.25,-.72]}).box(.95,.07,.07,"#3a3a44",{p:[0,1.42,-.7]}).ball(.15,"#fff3c0",{p:[0,1.38,-.83],glow:.9},9).box(.32,.18,.05,"#ffffff",{p:[0,.72,1.08]}).ball(.08,"#ff3d3d",{p:[0,.88,1.08],glow:.8},6);for(const n of[-.42,.42])i.cyl(.02,.02,.3,4,"#d9d4c8",{p:[n,1.55,-.7]}).ball(.09,"#bfe6f2",{p:[n,1.72,-.7],s:[1.2,.9,.4]},7);for(let n=0;n<9;n++)i.rock(.08,n%2?"#ff9416":"#ffc928",{p:[(n-4)*.085,1.32-Math.abs(4-n)*-.02-.1*Math.cos((n-4)*.38),-.78],rough:0,glow:.4},0);return i.done()},Wb=()=>{const i=z(),t="#2b9ad6",e="#d9d4c8";for(const n of[-.85,.75]){i.ring(.43,.045,"#2a2622",{p:[0,.45,n],r:[0,Math.PI/2,0]},Math.PI*2,18).cyl(.07,.07,.14,7,e,{p:[0,.45,n],r:[0,0,Math.PI/2]});for(let s=0;s<4;s++)i.box(.02,.84,.02,e,{p:[0,.45,n],r:[s*.785,0,0]})}i.box(.07,.07,1.05,t,{p:[0,.92,-.15],r:[.1,0,0],glow:.1}).box(.07,.07,.95,t,{p:[0,.62,-.3],r:[-.62,0,0],glow:.1}).box(.07,.62,.07,t,{p:[0,.68,.24],r:[-.18,0,0]}).box(.06,.06,.62,t,{p:[0,.43,.5]}).box(.07,.95,.07,t,{p:[0,.85,-.76],r:[.2,0,0]}).box(.8,.06,.06,"#3a3a44",{p:[0,1.32,-.66]}).box(.28,.1,.42,"#3a2a22",{p:[0,1,.3]}).box(.4,.05,.5,e,{p:[0,.94,.8]}),i.cyl(.24,.19,.3,9,"#b98a4a",{p:[0,1.12,-1.05],up:"#dcae68"});for(let n=0;n<6;n++)i.rock(.1,n%2?"#ff9416":"#ffc928",{p:[Math.cos(n*1.05)*.13,1.32,-1.05+Math.sin(n*1.05)*.13],rough:0,glow:.4},0);return i.done()},Xb=()=>{const i=z();i.box(1.35,.14,2.1,"#1f8a7a",{p:[0,.78,0]}).box(1.45,.1,.14,"#ffc93a",{p:[0,.88,-1.02],glow:.15}).box(1.45,.1,.14,"#ffc93a",{p:[0,.88,1.02],glow:.15}).box(1,.1,.95,"#d6303a",{p:[0,.9,0],glow:.12});for(const t of[-.7,.7]){i.box(.1,.18,2.1,"#ffc93a",{p:[t,.92,0],glow:.15});for(const e of[-.65,.65])i.cyl(.36,.36,.1,14,"#2a2622",{p:[t,.36,e],r:[0,0,Math.PI/2]}).cyl(.24,.24,.13,10,"#e8573f",{p:[t,.36,e],r:[0,0,Math.PI/2]});for(let e=0;e<5;e++)i.box(.12,.13,.2,js[e],{p:[t*1.03,.76,-.8+e*.4],glow:.2})}return i.done()},Pu={yak:Bb,sledge:Gb,calf:Hb,cart:Xb,scooter:Vb,bike:Wb},qb=["scooter","scooter","yak","scooter","calf","scooter","bike","bike"],Yb=["cart","cart","sledge","cart","cart","cart","cart","cart"],$b=(i,t,e)=>{const n=z().rock(1,i,{rough:.11,tint:.13,up:e},2);for(let s=0;s<9;s++){const a=1-(s+.5)/9*2,r=Math.sqrt(1-a*a),o=s*2.4;n.rock(.24,s%2?t:e,{p:[Math.cos(o)*r*.86,a*.86,Math.sin(o)*r*.86],rough:.06},0)}return n.done()},Kb=()=>{const i=z();for(const t of[1,-1]){for(let e=0;e<5;e++){const n=e/5*6.283+(t<0?.6:0);i.ball(.27,"#2f7ef0",{p:[Math.sin(n)*.32,Math.cos(n)*.32,.03*t],s:[1,1.05,.24],up:"#8fd0ff",glow:.55},9)}i.ball(.15,"#ffd23e",{p:[0,0,.09*t],s:[1,1,.6],glow:.8},8)}return i.ring(.66,.035,"#e6f6ff",{glow:1},Math.PI*2,20).done()},Zb=()=>{const i=z().ball(.4,"#fff4fa",{up:"#ffd0e8",glow:.7},18);for(const[t,e,n]of Le(6,.56))i.cone(.13,.36,4,"#ff7a2e",{p:[t,e,0],r:[0,0,n-Math.PI/2+.6],up:wi,glow:.7,s:[1,1,.5]});return i.done()},Jb={ride:()=>z().turned([[.1,.42],[.24,.36],[.32,.1],[.36,-.14],[.5,-.3],[.44,-.32],[.3,-.16],[.02,.1]],18,"#d98a1f",{up:"#ffe08a",smooth:!0,glow:.4}).ball(.13,"#8a4a28",{p:[0,-.34,0]},9).ring(.13,.05,"#ffe08a",{p:[0,.52,0],glow:.4}).box(.62,.17,.12,"#e23d4c",{p:[0,.4,.2],glow:.4}).box(.16,.42,.06,"#e23d4c",{p:[-.22,.17,.3],r:[.2,0,-.3],glow:.4}).box(.16,.42,.06,"#e23d4c",{p:[.22,.17,.3],r:[.2,0,.3],glow:.4}).ball(.12,"#ffc93a",{p:[0,.4,.28],glow:.5},8).done(),chilli:()=>{const i=z();for(const[t,e,n]of[[-.24,.5,1],[.3,-.55,.85]]){let s=[t,.34,0],a=-e;for(let r=0;r<12;r++){const o=.19*n*(1-(r/12)**1.6*.86);i.ball(o,"#d81420",{p:s,up:"#ff5038",glow:.5},9),a+=e*.16,s=[s[0]+Math.sin(a)*.085*n,s[1]-Math.cos(a)*.085*n,0]}i.cone(.15*n,.16,7,"#3f9d3a",{p:[t,.5,0],glow:.3}).cyl(.03,.045,.3,5,"#3f9d3a",{p:[t+.05,.66,0],r:[0,0,-.35],glow:.3})}return i.done()},tea:()=>{const i=z().turned([[.02,-.42],[.26,-.42],[.2,-.32],[.42,-.1],[.5,.2],[.45,.2],[.36,-.06],[.05,-.2]],18,"#f4ead6",{smooth:!0,glow:.35}).cyl(.44,.42,.05,16,"#c98a4a",{p:[0,.12,0],glow:.3}).ring(.47,.035,"#1f73ad",{p:[0,.2,0],r:[Math.PI/2,0,0],glow:.4}).ring(.42,.03,"#1f73ad",{p:[0,-.08,0],r:[Math.PI/2,0,0],glow:.4}).ball(.12,"#ffe58a",{p:[.08,.16,.05],s:[1,.5,1],glow:.5},8);for(const t of[-.16,.12])for(let e=0;e<3;e++)i.ball(.085-e*.015,"#ffffff",{p:[t+Math.sin(e*1.7)*.07,.36+e*.15,0],glow:.8},7);return i.done()},dragon:()=>z().put(Ru(),{r:[.1,2.65,0],s:.42,p:[0,-.1,0]}).done()},Qb={head:Ru,joint:Fb,legs:Ob,tail:zb},Xi="#ff2f56",cc="#ffd60a",Lu="#19d3ff",jb=(i,t,e,n,s=.12)=>{for(const[a,r,o,l]of t)i.rock(l,e,{p:[a,r,o],up:n,rough:l*.06,tint:.02,glow:s,s:[1,.82,1]},2)},t3=()=>{const i=z();for(let t=0;t<8;t++)i.cyl(.2,.2,3.5-Math.abs(t-3.5)*.14,8,t%2?"#d9b45a":"#c79f45",{p:[-1.26+t*.36,0,0],r:[Math.PI/2,0,0]});for(const t of[-1.1,0,1.1])i.box(2.9,.12,.16,"#8a5a32",{p:[0,.2,t]});i.cyl(.05,.07,2.3,6,"#8a5a32",{p:[-1.1,1.2,-1.2]}).flat([[-1.1,2.3,-1.2],[-.2,2.05,-1.1],[-1.1,1.75,-1.2]],"#e23d4c",{glow:.3,sway:.03}).cyl(.045,.045,2.9,6,"#8a5a32",{p:[.95,.62,1.6],r:[-1,0,0]}).box(.36,.75,.06,"#a8713f",{p:[.95,-.12,2.75],r:[-1,0,0]});for(let t=0;t<22;t++){const e=t/21;ni(i,.12,t%3?en:nn,[-1.42+2.84*e,.3-Math.abs(Math.sin(e*9.4))*.16,-1.72],.5,t)}return i.done()},e3=()=>{const i=z();for(const[t,e,n]of Le(8,.34))i.cone(.2,.5,4,"#ff8fb8",{p:[t,.08,e],r:[Math.PI/2,0,-n+Math.PI/2+Math.PI,0].slice(0,3),s:[1,1,.35],up:"#ffe0ec",glow:.45});return i.cyl(.3,.2,.16,10,"#c4682e",{p:[0,.12,0],glow:.3}).cone(.14,.5,7,"#ffd257",{p:[0,.45,0],glow:2.4,sway:.05}).cone(.08,.32,6,"#fff6cf",{p:[0,.38,.03],glow:2.6}),i.done()},n3=()=>ei(z().rock(1.35,"#6f7885",{p:[0,.1,0],s:[1,.85,1],up:"#a9b3bf",rough:.16}).rock(.75,"#7d8794",{p:[.75,-.05,.5],up:"#a9b3bf"}).done(),Xi),i3=()=>{const i=z().cyl(.44,.5,14.5,9,"#8a5a34",{p:[0,.12,0],r:[0,0,Math.PI/2],rough:.05,tint:.12});for(const t of[-7.25,7.25])i.cyl(.38,.38,.05,9,"#e0b67c",{p:[t,.12,0],r:[0,0,Math.PI/2]});for(const[t,e]of[[-3.6,.5],[1.4,-.4],[4.4,.7]])i.cyl(.08,.13,.8,5,"#8a5a34",{p:[t,.62,0],r:[e,0,e]});return ei(i.done(),cc)},s3=()=>{const i=z(),t="#7a8a3e",e="#a9b85c";i.ball(.62,t,{p:[.4,.05,0],s:[1.7,.6,.9],up:e},12).ball(.4,t,{p:[-.95,.12,0],s:[1.1,.75,.95],up:e},10).box(1.3,.16,.24,t,{p:[-1.85,.06,0],up:e}).ball(.17,t,{p:[-2.5,.12,0],up:e},8).cone(.4,1.8,6,t,{p:[2.1,0,0],r:[0,0,-Math.PI/2],s:[.55,1,1],up:e});for(const n of[-.2,.2])i.ball(.12,"#ffe066",{p:[-1.02,.44,n],glow:.3},7).ball(.06,"#17121a",{p:[-1.12,.47,n]},6);for(let n=0;n<8;n++)i.cone(.1,.22,4,"#5a6a2c",{p:[-.4+n*.36,.46-n*.03,0]});for(let n=0;n<6;n++)for(const s of[-.13,.13])i.cone(.03,.1,4,"#ffffff",{p:[-1.45-n*.18,.02,s],r:[Math.PI,0,0]});return ei(i.done(),Xi)},ka=(i,t,e=10)=>{const n=z(),s=a=>{const r=a/e*2-1;return[r*2.6,r*r*.46,.64*Math.sqrt(1-r*r*.97)]};for(let a=0;a<e;a++){const[r,o,l]=s(a),[c,h,u]=s(a+1),f=(r+c)/2,d=(o+h)/2,p=(l+u)/2,g=Math.atan2(h-o,c-r);for(const m of[-1,1]){const x=Math.hypot(c-r,h-o,u-l)+.05,M=-m*Math.atan2(u-l,c-r);n.box(x,.44,.08,i,{p:[f,.27+d,m*p*.94],r:[m*.3,M,g]}).box(x,.1,.14,t,{p:[f,.5+d,m*(p+.05)],r:[0,M,g],glow:.15})}n.box(c-r+.03,.07,p*1.7,"#7a4a28",{p:[f,.1+d,0],r:[0,0,g]})}for(const a of[-1.1,0,1.1])n.box(.3,.06,1.15,t,{p:[a,.44,0]});return n},a3=()=>{const i=z().ring(1.62,.1,"#e8a62a",{up:"#ffe08a",glow:.7},Math.PI*2,34);for(let t=0;t<34;t++){const e=t/34*Math.PI*2;ni(i,.2,t%3?en:nn,[Math.cos(e)*1.62,Math.sin(e)*1.62,0],.85,t)}return i.done()},r3=()=>{const i=z(),t="#2a2138",e="#4a3a62";i.flat([[0,1.05,0],[.95,.1,.05],[0,.1,-.12]],e).flat([[0,1.05,0],[-.95,.1,.05],[0,.1,-.12]],t).flat([[0,-.95,0],[.95,.1,.05],[0,.1,-.12]],t).flat([[0,-.95,0],[-.95,.1,.05],[0,.1,-.12]],e);for(const n of[-.3,.3])i.ball(.12,"#ff3d5a",{p:[n,.25,.08],s:[1.2,.8,.5],r:[0,0,n>0?.4:-.4],glow:1.6},7);for(let n=0;n<4;n++)i.cone(.13,.26,4,n%2?"#ff3d5a":t,{p:[n%2*.2-.1,-1.1-n*.27,0],glow:.4});return ei(i.done(),Xi)},o3=()=>{const i=z();jb(i,[[-.75,0,0,.8],[.75,0,0,.8],[0,.32,0,.95],[0,-.22,.2,.75]],"#3a3458","#6f67a0");for(const t of[-.5,.45])i.flat([[t,-.5,.35],[t+.32,-.5,.35],[t+.06,-1.25,.35]],"#ffe066",{glow:1.6});return ei(i.done(),Xi)},Cs=(i,t)=>{const e=z(),n=t==="big"?"#4a2350":"#2c2540",s=t==="big"?"#7a3f86":"#4d4470",a=i?.75:-.5;e.ball(.42,n,{s:[.8,.8,1.35],up:s},12).ball(.3,n,{p:[0,.22,.5],up:s},10).cone(.11,.4,6,"#ffb21a",{p:[0,.18,.88],r:[Math.PI/2,0,0],glow:.3}).cone(.26,.6,4,n,{p:[0,.02,-.75],r:[-Math.PI/2,0,0],s:[1,1,.3]});for(const r of[-1,1])e.flat([[r*.25,.1,.35],[r*1.35,a,.2],[r*1.05,a*.8,-.35],[r*.25,.05,-.4]],s,{glow:.05}).flat([[r*.9,a*.66,.22],[r*1.7,a*.85,-.1],[r*1,a*.72,-.4]],n).ball(.085,t==="diver"?"#ff3d5a":"#ffffff",{p:[r*.15,.32,.72],glow:t==="diver"?1.6:.8},7).ball(.04,"#17121a",{p:[r*.16,.32,.79]},5);return t!=="diver"&&e.cyl(.16,.1,.12,8,"#b5562f",{p:[0,-.62,.1]}).cone(.13,.42,7,"#ffd257",{p:[0,-.36,.1],glow:2.4}),ei(e.done(),t==="diver"?Xi:"#fff0c8")},l3=()=>ei(z().rock(.72,"#8a7f73",{rough:.12,up:"#b5aa9a"},1).rock(.3,"#6f665c",{p:[.45,.3,.2]},0).done(),Xi),tf=(i,t)=>{const e=z();for(let n=0;n<11;n++)e.rock(.52+n%3*.05,i,{p:[-4.3+n*.86,.12,n%2*.12],s:[1,.95,.8],r:[0,n,0],up:t,glow:.12,rough:.07},1);return ei(e.done(),cc)},ef=(i,t,e)=>{const n=z();{n.cyl(.42,.42,9.6,9,i,{p:[0,1.95,0],r:[0,0,Math.PI/2],up:t,rough:.05,tint:.1});for(let s=0;s<12;s++)n.cone(.15,.4,4,t,{p:[-4+s*.73,1.5,0],r:[Math.PI,0,0]})}return ei(n.done(),Lu)},El=i=>{const t=z(),e=i==="up"?cc:i==="down"?Lu:Xi,n=(s,a,r)=>{const o=Math.cos(r),l=Math.sin(r);t.box(.34,.12,.05,e,{p:[s-o*.1,a-l*.1,0],r:[0,0,r],glow:.95});for(const c of[2.36,-2.36])t.box(.3,.12,.05,e,{p:[s+o*.12+Math.cos(r+c)*.1,a+l*.12+Math.sin(r+c)*.1,0],r:[0,0,r+c],glow:.95})};return i==="side"?(n(-.34,0,Math.PI),n(.34,0,0)):n(0,0,i==="up"?Math.PI/2:-Math.PI/2),t.done()},c3=()=>z().cyl(.018,.018,.95,5,"#c79a5a",{r:[Math.PI/2,0,0],glow:.4}).ball(.12,"#ff8a1c",{p:[0,0,-.5],s:[1,1,1.7],glow:2.6},9).ball(.065,"#fff3c4",{p:[0,0,-.55],s:[1,1,1.5],glow:3.2},8).cone(.05,.4,6,"#ff5a1c",{p:[0,0,-.2],r:[Math.PI/2,0,0],glow:2}).done(),h3={raft:{make:t3,cap:1,cast:!0},floating:{make:e3,cap:40},stone:{make:n3,cap:40,cast:!0},trunk:{make:i3,cap:8,cast:!0},croc:{make:s3,cap:8,cast:!0},adrift:{make:()=>ei(ka("#1f73c4","#ffd23e").done(),Xi),cap:8,cast:!0},ring:{make:a3,cap:10},blackkite:{make:r3,cap:24,cast:!0},stormcloud:{make:o3,cap:12,cast:!0},thiefU:{make:()=>Cs(!0,"thief"),cap:12,cast:!0},thiefD:{make:()=>Cs(!1,"thief"),cap:12,cast:!0},diverU:{make:()=>Cs(!0,"diver"),cap:6,cast:!0},diverD:{make:()=>Cs(!1,"diver"),cap:6,cast:!0},bigU:{make:()=>Cs(!0,"big"),cap:4,cast:!0},bigD:{make:()=>Cs(!1,"big"),cap:4,cast:!0},boulder:{make:l3,cap:6,cast:!0},waveStone:{make:()=>tf("#8a7f73","#c9bca8"),cap:3,cast:!0},waveSnow:{make:()=>tf("#cfe2f5","#ffffff"),cap:3,cast:!0},sweepLog:{make:()=>ef("#7a5236","#6d9a4a"),cap:3,cast:!0},sweepIce:{make:()=>ef("#8ccaf0","#f6fbff"),cap:3,cast:!0},tellUp:{make:()=>El("up"),cap:1},tellDown:{make:()=>El("down"),cap:1},tellSide:{make:()=>El("side"),cap:1},shot:{make:c3,cap:24}};class f3{root=new qe;body=new qe;head=new qe;arms=[new qe,new qe];flowers=[];lids=[];t=0;swing=0;side=0;constructor(t){const e=(l,c)=>{const h=new Te(l.done(),t);return h.castShadow=!0,c.add(h),h},n="#8a8172",s="#6f6759",a="#a89d8a",r="#6fa04a";e(z().rock(1.75,n,{p:[0,2.1,0],s:[1.2,1,.9],cap:r,capAt:.6,rough:.18},1).rock(1.1,s,{p:[-1.5,3,0],cap:r,rough:.1},1).rock(1.1,s,{p:[1.5,3,0],cap:r,rough:.1},1).rock(.9,s,{p:[-.85,.55,.1],rough:.1},1).rock(.9,s,{p:[.85,.55,.1],rough:.1},1),this.body);const o=z().rock(1,a,{s:[1.15,.9,1],cap:r,capAt:.7,rough:.1},1).rock(.5,s,{p:[0,.28,.72],s:[2,.42,.7],rough:.05},1).box(.75,.13,.1,"#4a4238",{p:[0,-.42,.88]}).rock(.24,a,{p:[0,-.1,.98]},0);for(const l of[-.42,.42])o.ball(.2,"#ffd257",{p:[l,.02,.86],s:[1,.85,.5],glow:1.8},9);e(o,this.head),this.head.position.set(0,4.15,.25);for(const l of[-.42,.42]){const c=e(z().ball(.25,a,{p:[l,.04,.86],s:[1,.95,.6]},8),this.head);c.visible=!1,this.lids.push(c)}this.arms.forEach((l,c)=>{const h=c?1:-1;l.position.set(h*2.1,3.1,0),e(z().rock(.6,n,{p:[h*.2,-.65,.1],s:[.9,1.2,.9]},1).rock(.85,s,{p:[h*.3,-1.75,.25],rough:.12},1),l)});for(let l=0;l<18;l++){const c=l*2.4,h=1.2+l%6*.55,u=1.72-Math.abs(h-2.3)*.26,f=z();for(const[g,m,x]of Le(7,.2))f.cone(.14,.34,4,l%2?"#ff8d14":["#ff5d8f","#ffd257","#8fd0ff"][l%3],{p:[g,m,0],r:[0,0,x-Math.PI/2],s:[1,1,.5],glow:.5});f.ball(.12,"#fff3a8",{glow:.8},6);const d=e(f,this.body),p=Math.sin(c)*1.15;d.position.set(Math.sin(p)*u*1.22,h,Math.cos(p)*u*.98+.12),d.rotation.y=p,d.scale.setScalar(0),this.flowers.push(d)}this.root.add(this.body),this.body.add(this.head,...this.arms)}throw(t){this.swing=1,this.side=t}move(t,e){this.t+=t;const n=this.t,s=1-Math.exp(-t*8);this.swing=Math.max(0,this.swing-t*1.7);const a=e.open||e.done,r=Math.sin((1-this.swing)*Math.PI)*(this.swing?1:0);this.head.rotation.x+=((a?.35:0)-this.head.rotation.x)*s,this.head.rotation.z=a?Math.sin(n*3)*.12:0,this.head.position.y+=((a?3.85:4.15)-this.head.position.y)*s,this.arms.forEach((l,c)=>{const h=this.side===0||this.side>0==!!c,u=e.done?-2.6+Math.sin(n*6+c)*.2:a?.15:h&&this.swing?-2.7*r:-.35+Math.sin(n*2+c*3)*.12;l.rotation.x+=(u-l.rotation.x)*(1-Math.exp(-t*16))});const o=Math.max(0,1-e.hit*5);this.body.scale.set(1+o*.06,1-o*.07+Math.sin(n*(a?5:2.4))*.02,1),this.body.position.z=-o*.25;for(const l of this.lids)l.visible=e.done===!0||a===!0&&n%1.4<.7;this.flowers.forEach((l,c)=>{const h=c<e.share*this.flowers.length?1.5:0;l.scale.setScalar(l.scale.x+(h-l.scale.x)*s)})}}const u3="#a34a38",pn="#4a2c20",hc="#8a4436",fc="#b8614a",ge="#e8a92c",pe="#ffdc7a",ti="#ffb44d",Iu="#8f8371",Do=Math.PI/4,Ln=(i,t,e,n={},s=0,a=0)=>{const{wall:r=u3,roof:o=hc,up:l=fc,trim:c="#d9a441",strut:h="#6a3a28",frame:u=pn,lit:f=.7,top:d=ge,pins:p=1}=n;for(const[g,m]of e.entries()){i.box(m.w,m.h,m.w,r,{p:[s,t+m.h/2,a],tint:.03}).box(m.w+.2,.18,m.w+.2,u,{p:[s,t+m.h*.12,a]}).box(m.w+.16,.2,m.w+.16,u,{p:[s,t+m.h-.12,a]});const x=Math.max(1,Math.round(m.h/2.7)),M=Math.max(1,Math.round(m.w/2.1)),w=t+m.h-.05,_=(m.roof-m.w)/2;for(let v=0;v<4;v++){const b=v*Math.PI/2,E=Math.cos(b),L=Math.sin(b),y=(I,D,C)=>[s+I*E+C*L,D,a-I*L+C*E];for(let I=0;I<x;I++)for(let D=0;D<M;D++){const C=(D-(M-1)/2)*(m.w/(M+.25)),F=t+m.h/x*(I+.52),X=Math.min(1.5,m.h/x*.52),B=Math.min(1.15,m.w/M*.58);i.box(B+.34,X+.3,.14,u,{p:y(C,F,m.w/2+.04),r:[0,b,0]}).box(B,X,.12,f?ti:"#2c1a16",{p:y(C,F,m.w/2+.1),r:[0,b,0],glow:f}).box(.09,X,.12,u,{p:y(C,F,m.w/2+.14),r:[0,b,0]}).box(B,.08,.12,u,{p:y(C,F,m.w/2+.14),r:[0,b,0]})}const R=Math.max(2,Math.round(m.w/1.5));for(let I=0;I<=R;I++){const D=(I/R-.5)*m.w,C=Math.hypot(_*.82,1.1);i.box(.17,C,.17,h,{p:y(D,w-.5,m.w/2+_*.4),r:[Math.atan2(_*.82,1.1),b,0]})}}i.add(Io(),o,{p:[s,w+m.rise/2,a],s:[m.roof/2,m.rise,m.roof/2],r:[0,Do,0],up:l,tint:.05}).box(m.roof*.985,.16,m.roof*.985,u,{p:[s,w-.02,a]}).box(m.roof*1.005,.08,m.roof*1.005,c,{p:[s,w-.1,a],glow:.18});const S=e[g+1];t=S?w+m.rise*(1-S.w/m.roof)-.25:w+m.rise}for(let g=0;g<p;g++){const m=s+(g-(p-1)/2)*.95,x=g===(p-1)/2?1:.7;i.turned([[.34,0],[.4,.18],[.16,.4],[.3,.72],[.1,1.05],[.05,1.7],[0,1.9]].map(([M,w])=>[M*x,w*x]),9,d,{p:[m,t-.35,a],up:pe,glow:.45,smooth:!0})}return t},er=(i,t,e,n=.55,s="#9a5a48",a="#86493b",r=.95)=>{for(let l=0;l<e;l++)i.box(t-l*r*2,n,t-l*r*2,l%2?a:s,{p:[0,n*(l+.5),0],tint:.03});const o=e*r;for(let l=0;l<e*2;l++)i.box(2.2,e*n*(l+1)/(e*2),r/2+.02,"#b98a74",{p:[0,e*n*(l+1)/(e*4),t/2+o*0+r*.9-l*r/2]});return e*n},d3=()=>{const i=z().box(25,.5,13,"#8a6a5a",{p:[0,.2,0]});for(const t of[-1,1]){i.box(8,6.4,7.6,t<0?"#a8503c":"#9c4836",{p:[t*8.2,3.6,0],tint:.03}).prism(11,1.9,9.4,hc,{p:[t*8.3,6.75,0],r:[0,Math.PI/2,0],up:fc,tint:.05}).box(9.4,.14,11.1,pn,{p:[t*8.3,6.72,0]});for(const e of[-1,1])for(let n=0;n<2;n++)for(let s=0;s<3;s++){const a=t*8.2+(s-1)*2.35;i.box(1.5,1.75,.14,pn,{p:[a,2.2+n*2.7,e*3.84]}).box(1.1,1.35,.14,ti,{p:[a,2.2+n*2.7,e*3.9],glow:(s+n)%3?.8:.1}).box(.09,1.35,.16,pn,{p:[a,2.2+n*2.7,e*3.94]})}}Ln(i,.4,[{w:8.6,h:9.4,roof:13.2,rise:2.4},{w:6.6,h:3.6,roof:10.4,rise:2},{w:5.3,h:3,roof:8.6,rise:1.8},{w:4.1,h:2.5,roof:7,rise:2.1}],{pins:3});for(const t of[-1,1])i.box(3.4,2.3,.7,pn,{p:[0,7,t*4.5]}).box(2.7,1.5,.74,ti,{p:[0,7,t*4.52],glow:.9}).box(3.8,.24,1,"#6a3a28",{p:[0,5.8,t*4.55]}).box(3.8,.24,1,"#6a3a28",{p:[0,8.2,t*4.55]});return i.done()},p3=()=>{const i=z(),t="#f4f1e8",e="#d9d4c6";i.box(19,2.3,8,e,{p:[0,1.1,0]}).box(18,9,6.4,t,{p:[0,6.6,-.5]}).box(19.4,.5,8.4,t,{p:[0,2.4,0]}).box(19.2,1,8,t,{p:[0,11.3,0]}).box(19.9,.35,8.7,e,{p:[0,11.9,0]}).box(18.6,.9,7.6,t,{p:[0,12.5,0]});for(const n of[1,-1]){for(let s=0;s<8;s++){const a=[-8.6,-7.2,-4.4,-1.5,1.5,4.4,7.2,8.6][s];i.cyl(.42,.5,7.9,10,"#fffdf6",{p:[a,6.7,n*3.35]}).box(1.3,.4,1.3,t,{p:[a,2.8,n*3.35]}).box(1.25,.5,1.25,t,{p:[a,10.6,n*3.35]})}for(const s of[-2.95,0,2.95])i.box(1.7,4.6,.3,"#3f6a5e",{p:[s,5.1,n*2.75]}).cyl(.85,.85,.3,14,"#3f6a5e",{p:[s,7.4,n*2.75],r:[Math.PI/2,0,0]}).box(.1,5.2,.36,t,{p:[s,5.2,n*2.76]});for(const s of[-5.8,5.8])i.box(1.4,2.6,.3,"#3f6a5e",{p:[s,5,n*2.75]}).box(1.8,.3,.5,t,{p:[s,6.5,n*2.8]});for(let s=0;s<17;s++)i.box(.32,.8,.3,t,{p:[-8.6+s*1.075,3,n*4]});i.box(18.6,.2,.45,t,{p:[0,3.45,n*4]})}for(const n of[-8.8,-5.8,5.8,8.8])i.turned([[.35,0],[.5,.4],[.2,.8],[.42,1.2],[0,1.6]],9,t,{p:[n,12.9,3.2],smooth:!0});return i.done()},m3=()=>{const i=z(),t=er(i,16.4,6,.62);return Ln(i,t,[{w:5.2,h:4,roof:10,rise:2.1},{w:3.9,h:2.7,roof:7.4,rise:1.8},{w:2.7,h:2.1,roof:5,rise:2.1}]),i.done()},g3=()=>{const i=z(),t=er(i,17,5,.85,"#8a4a3c","#7a3f33");return Ln(i,t,[{w:5.8,h:4.2,roof:10.6,rise:2.2},{w:4.4,h:2.9,roof:8,rise:1.9},{w:3.2,h:2.3,roof:5.8,rise:2.4}],{roof:"#c98a26",up:"#ffcf62",pins:3}),i.done()},x3=()=>{const i=z().box(14,.7,14,"#9a5a48",{p:[0,.3,0]}).box(8.4,3.6,8.4,"#3a2018",{p:[0,2.4,0]});for(let t=0;t<6;t++)for(const e of[-1,1]){const n=-5+t*2;i.box(.34,3.5,.34,"#6a3a28",{p:[n,2.3,e*5.6]}).box(.34,3.5,.34,"#6a3a28",{p:[e*5.6,2.3,n]})}return i.box(8.4,1.3,8.5,ti,{p:[0,2.6,0],glow:.5}),Ln(i,4,[{w:11.4,h:.5,roof:16.4,rise:3.6},{w:7.4,h:2.4,roof:10.8,rise:2.4},{w:4.4,h:1.9,roof:7,rise:2.4}]),i.done()},b3=()=>{const i=z(),t={glow:.15,tint:0};for(const e of[-1,1]){const n=e*.98;for(let s=0;s<9;s++){const a=s/8-.5;i.box(.21,.16,.08,"#1d2a6b",{p:[n+a*1.5,.72-a*a*.9+e*a*.12,.03],r:[0,0,-a*1.5],...t}).box(.21,.13,.08,"#8f1d22",{p:[n+a*1.42,.29-a*a*.95,.035],r:[0,0,-a*1.6],...t}).box(.2,.09,.08,"#1d2a6b",{p:[n+a*1.42,-.17+a*a*.72,.03],r:[0,0,a*1.2],...t})}i.ball(.46,"#ffffff",{p:[n,.05,0],s:[1.42,.5,.12],...t},12).ball(.24,"#2f66c8",{p:[n,.09,.05],s:[1,.95,.2],...t},10).ball(.11,"#10142e",{p:[n,.1,.1],...t},8)}for(let e=0;e<15;e++){const n=e*.52,s=.09+e*.022;e<11?i.box(.13,.1,.08,"#8f1d22",{p:[Math.cos(n)*s,-.78+Math.sin(n)*s,.03],r:[0,0,n],...t}):i.box(.11,.13,.08,"#8f1d22",{p:[.06,-.44+(e-11)*.12,.03],...t})}return i.ball(.12,"#8f1d22",{p:[0,.55,.02],...t},8).done()},_3=(i,t,e)=>{i.box(4.1*e,.4*e,4.1*e,pe,{p:[0,t+.2*e,0],glow:.3}).box(3.7*e,2.7*e,3.7*e,"#f2b632",{p:[0,t+1.7*e,0],glow:.25,tint:.01}).box(4.2*e,.4*e,4.2*e,"#d6303a",{p:[0,t+3.15*e,0],glow:.2}).box(4.4*e,.22*e,4.4*e,pe,{p:[0,t+3.42*e,0],glow:.35});for(let n=0;n<4;n++){const s=n*Math.PI/2,a=Math.cos(s),r=Math.sin(s);i.put(b3(),{p:[r*1.88*e,t+1.7*e,a*1.88*e],r:[0,s,0],s:e}).flat([[-1.7,0,0],[1.7,0,0],[0,2.4,0]].map(([o,l])=>[o*e*a+r*2*e,t+(3.5+l)*e,-o*e*r+a*2*e]),"#f7c64a",{glow:.35})}for(let n=0;n<13;n++)i.cyl((1.42-n*.082)*e,(1.5-n*.082)*e,.3*e,14,n%2?"#c98a1c":"#ffcf4f",{p:[0,t+(3.8+n*.36)*e,0],glow:.3});return i.cyl(1.25*e,1.15*e,.3*e,14,pe,{p:[0,t+8.7*e,0],glow:.4}).turned([[1.1,8.8],[.7,9.4],[.25,9.7],[.34,10.1],[.08,10.5],[0,11.1]].map(([n,s])=>[n*e,t+s*e]),12,ge,{up:pe,glow:.45,smooth:!0}),t+10.4*e},M3=()=>{const i=z().cyl(12.4,12.8,.8,28,"#c9bfae",{p:[0,.4,0]}).cyl(11.4,11.8,1,28,"#f1ece0",{p:[0,1.2,0]}),t=10.2,e=.72,n=1.4;i.ball(t,"#fffdf7",{p:[0,n,0],s:[1,e,1],glow:.08,tint:.01},32);for(let a=0;a<16;a++)for(let r=0;r<7;r++){const o=(a+r/6*1)/16*Math.PI*2,l=.62+Math.sin(r/6*Math.PI)*.2,c=Math.cos(l)*t*1.004;i.box(.62,.05,.22,"#f2b64a",{p:[Math.cos(o)*c,n+Math.sin(l)*t*e*1.006,Math.sin(o)*c],r:[0,Math.PI/2-o,0],glow:.15})}for(let a=0;a<44;a++){const r=a/44*Math.PI*2;i.cyl(.24,.24,.62,7,"#c98a1c",{p:[Math.cos(r)*12,1.35,Math.sin(r)*12],glow:.3})}for(const[a,r,o]of Le(4,10.7,Math.PI/2))i.box(2.7,2.9,1.2,"#d9a02c",{p:[a,3,r],r:[0,Math.PI/2-o,0],glow:.25}).add(Io(),ge,{p:[a,5.1,r],s:[1.7,1.3,1.1],r:[0,Do+Math.PI/2-o,0],up:pe,glow:.3}).box(1.5,1.9,1.3,"#5a2f22",{p:[a*1.01,2.8,r*1.01],r:[0,Math.PI/2-o,0]});const s=_3(i,n+t*e-.5,1.12);for(const[a,r]of Le(6,16.5,.26))Mn(i,[0,s-1,0],[a,1.6,r],1.1,22,.55);return i.done()},v3=()=>{const i=z(),t="#8f8a80",e="#b5afa2";i.box(1.5,.3,1.5,t,{p:[0,.15,0]}).box(1.2,.5,1.2,t,{p:[0,.55,0],up:e}).box(1.36,.14,1.36,e,{p:[0,.85,0]}).cyl(.48,.58,.3,12,t,{p:[0,1.05,0]}).ball(.55,t,{p:[0,1.28,0],s:[1,.85,1],up:e},12).box(.42,.3,.42,e,{p:[0,1.85,0]}).cone(.26,.85,8,t,{p:[0,2.4,0],up:e}).ball(.07,ge,{p:[0,2.85,0],glow:.5},6);for(let n=0;n<9;n++)ni(i,.09,n%3?en:nn,[Math.cos(n*.7)*.56,1.16,Math.sin(n*.7)*.56],.5,n);return i.done()},zs=(i=z(),t=0,e=0,n=1,s=0)=>{const a="#8f7048",r="#c2a06c",o="#e39a84",l=z();l.ball(.4,a,{p:[0,.48,.08],s:[.95,1.15,.9],up:r},8).ball(.3,"#dcc9a6",{p:[0,.46,-.13],s:[.78,1,.72]},7).ball(.31,a,{p:[0,1.1,-.04],s:[1.05,.98,.95],up:r},9).ball(.21,o,{p:[0,1.07,-.21],s:[.98,.86,.66]},7).ball(.13,"#f0b8a2",{p:[0,.99,-.34],s:[1.15,.78,.85]},6).box(.13,.016,.02,"#8a4a40",{p:[0,.96,-.45]});for(const c of[-1,1])l.ball(.1,o,{p:[c*.32,1.12,-.02],s:[.5,1,.9]},5).ball(.036,"#17121a",{p:[c*.085,1.13,-.35]},5).box(.13,.035,.05,a,{p:[c*.09,1.2,-.32],r:[0,0,c*-.12]}).cyl(.095,.075,.62,5,a,{p:[c*.34,.56,-.17],r:[-.55,0,c*.3],up:r}).ball(.18,a,{p:[c*.27,.2,-.18],s:[.9,.85,1.7],up:r},6).ball(.08,o,{p:[c*.28,.07,-.48],s:[.9,.6,1.4]},5);for(let c=0;c<3;c++)l.cyl(.045,.055,.34,5,a,{p:[.16+c*.25,.1+c*c*.05,.44+c*.03],r:[0,0,-1.35+c*.32]});return i.put(l.done(),{p:[t,0,e],s:n,r:[0,s,0]})},w3=()=>{const i=z(),t="#f7f2e6",e="#ddd3bf";i.box(6.4,.6,6.4,e,{p:[0,.3,0]}).box(5.4,.6,5.4,e,{p:[0,.9,0]}).box(4,3,4,t,{p:[0,2.7,0]}).box(4.6,.3,4.6,e,{p:[0,4.3,0]}).turned([[1.95,4.4],[2.1,5.6],[2,7],[1.65,8.4],[1.1,9.6],[.7,10.2]],8,t,{up:"#ffffff"}).cyl(.95,.8,.4,12,ge,{p:[0,10.4,0],glow:.35}).cone(.5,1.7,10,ge,{p:[0,11.4,0],up:pe,glow:.4});for(let n=0;n<4;n++){const s=n*Math.PI/2,a=Math.sin(s),r=Math.cos(s);i.box(1.3,2.1,.2,ge,{p:[a*2.02,2.4,r*2.02],r:[0,s,0],glow:.3}).box(.9,1.7,.24,"#5a2f22",{p:[a*2.03,2.25,r*2.03],r:[0,s,0]}).box(.6,4.6,.3,e,{p:[a*1.96,6.7,r*1.96],r:[0,s,0]})}return i.done()},y3=()=>{const i=z(),t=er(i,9.6,2,.5,"#a89c8a","#948873");return Ln(i,t,[{w:5,h:3.8,roof:8.6,rise:1.8},{w:3.4,h:2.4,roof:6,rise:2.3}],{roof:"#c98a26",up:"#ffcf62",trim:pe}),i.box(2,2.6,.3,ge,{p:[0,2.5,2.55],glow:.35}).box(1.3,2,.34,"#5a2f22",{p:[0,2.2,2.57]}),i.done()},S3=(i,t,e,n,s,a,r)=>{i.box(1.5*s,.18*s,1.5*s,a,{p:[t,e,n]});for(const[o,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.cyl(.09*s,.11*s,1.1*s,6,a,{p:[t+o*.55*s,e+.6*s,n+l*.55*s]});i.box(1.6*s,.2*s,1.6*s,r,{p:[t,e+1.22*s,n]}).ball(.72*s,a,{p:[t,e+1.35*s,n],s:[1,.9,1],up:r},10).cone(.16*s,.6*s,7,r,{p:[t,e+2.15*s,n]})},E3=()=>{const i=z(),t="#8d7f6c",e="#b8a88f",n="#6d6152";[[12.6,.6],[11.4,.6],[10.2,.6],[9.2,.5]].forEach(([r,o],l)=>i.box(r,o,r,l%2?t:n,{p:[0,.3+l*.58,0],up:l%2?e:t}));let s=2.4;for(const[r,o,l,c]of[[8.2,2.9,6,5.2],[6,2.3,5,3.8],[4,1.7,4,2.6]]){i.box(c,o,c,n,{p:[0,s+o/2,0]}).box(r+.6,.34,r+.6,e,{p:[0,s+o+.1,0]}).box(r+.2,.34,r+.2,t,{p:[0,s+o-.2,0]});for(let f=0;f<4;f++){const d=f*Math.PI/2;for(let p=0;p<l;p++){const g=(p/(l-1)-.5)*(r-.4),m=g*Math.cos(d)+(r/2-.2)*Math.sin(d),x=-g*Math.sin(d)+(r/2-.2)*Math.cos(d);i.cyl(.16,.2,o-.35,7,t,{p:[m,s+o/2-.15,x],up:e}).box(.5,.26,.5,e,{p:[m,s+o-.42,x]})}}const h=s+o+.36,u=r/2-.5;for(const[f,d]of[[-1,-1],[1,-1],[-1,1],[1,1],...r>5?[[0,1],[0,-1],[1,0],[-1,0]]:[]])S3(i,f*u,h,d*u,r>7?.92:r>5?.74:.5,t,e);s=h}const a=[[1.5,0],[1.62,.9],[1.6,1.9],[1.42,3],[1.1,4.1],[.7,4.9],[.5,5.2]];i.turned(a.map(([r,o])=>[r,s+o]),12,t,{up:e});for(const[r,o]of Le(8,1,0))for(let l=0;l<6;l++){const[c,h]=a[l];i.box(.34,.95,.34,e,{p:[r*c,s+h+.45,o*c],r:[0,-Math.atan2(o,r),0]})}i.cyl(.85,.75,.35,14,e,{p:[0,s+5.35,0]}).turned([[.5,s+5.5],[.62,s+5.9],[.2,s+6.2],[.3,s+6.6],[0,s+7.5]],10,ge,{up:pe,glow:.45,smooth:!0});for(const r of[-3.2,3.2])Wa(i,[r,5.2,4.3],[r*.2,5.2,4.3],.3,.05,"#ffb01e");return i.done()},T3=()=>{const i=z().box(2.6,.5,2.6,Iu,{p:[0,.25,0]}).box(1.9,.6,1.9,"#a3967f",{p:[0,.8,0]}).box(.95,7.4,.95,"#8a7d6a",{p:[0,4.7,0],up:"#a3967f"}).cyl(1.25,.6,.8,12,"#a3967f",{p:[0,8.7,0]}).cyl(1.35,1.25,.25,12,ge,{p:[0,9.2,0],glow:.3});i.ball(.6,ge,{p:[0,9.75,0],s:[1.15,.7,1.1],up:pe,glow:.3},12).ball(.42,ge,{p:[0,10.4,0],s:[.9,1.2,.75],up:pe,glow:.3},12).ball(.27,ge,{p:[0,11.1,.02],up:pe,glow:.3},10).cone(.27,.5,8,pe,{p:[0,11.5,0],glow:.4});for(let t=0;t<9;t++){const e=t/8,n=e*1.5;i.ball(.17+(t>5?.16:0),"#c98a1c",{p:[0,9.6+Math.sin(n)*2.6,-.7+(t>5?(t-5)*.2:0)],s:[t>5?2.2:1,1,.7],up:pe,glow:.3},8)}return i.ball(.16,pe,{p:[0,12.65,-.05],s:[.8,.9,1.4],glow:.4},7).cone(.06,.2,5,pe,{p:[0,12.72,.24],r:[Math.PI/2,0,0],glow:.4}),i.done()},A3=()=>{const i=z(),t=er(i,11.5,2,.6);return Ln(i,t,[{w:6.6,h:4.4,roof:10.6,rise:2},{w:5,h:2.8,roof:8,rise:1.8},{w:3.6,h:2.2,roof:6,rise:2.4}],{top:ge}),i.box(3.6,1.9,1,pn,{p:[0,4,3.6]}).box(3,1.2,1.04,ge,{p:[0,4.1,3.62],glow:.3}).box(.7,6.4,.08,ge,{p:[0,8.2,4.4],r:[-.12,0,0],glow:.4}),i.done()},R3=()=>{const i=z().box(26,.5,9,"#8a6a5a",{p:[0,.2,0]}).box(25,7.4,7,"#a8503c",{p:[0,4,0],tint:.03}).prism(10.6,2.4,26.6,hc,{p:[0,7.7,0],r:[0,Math.PI/2,0],up:fc,tint:.05}).box(26.7,.16,10.7,pn,{p:[0,7.66,0]});for(const t of[1,-1]){for(let e=0;e<2;e++)for(let n=0;n<9;n++){if(e===0&&n===4)continue;const s=(n-4)*2.75;i.box(1.6,e?1.7:1.5,.16,pn,{p:[s,2.3+e*3,t*3.55]}).box(1.15,e?1.25:1.05,.16,e?ti:"#2c1a16",{p:[s,2.3+e*3,t*3.61],glow:e?.7:0}).box(.09,1.3,.18,pn,{p:[s,2.3+e*3,t*3.65]})}i.box(2.6,3.9,.4,ge,{p:[0,2.3,t*3.6],glow:.3}).box(1.5,2.7,.44,"#7a3a1c",{p:[0,1.8,t*3.62]}).cyl(1.3,1.3,.42,16,pe,{p:[0,4.3,t*3.6],r:[Math.PI/2,0,0],glow:.4}).box(3.4,.3,1.2,ge,{p:[0,5.55,t*3.9],glow:.35})}return Ln(i,9.4,[{w:5.6,h:2.6,roof:8.8,rise:1.9},{w:4.2,h:2.2,roof:6.8,rise:1.7},{w:3,h:1.8,roof:5,rise:2}],{},-6.5,0),Ln(i,9.2,[{w:3.2,h:1.4,roof:5.2,rise:1.9}],{roof:"#c98a26",up:"#ffcf62"},6.5,0),i.done()},C3=()=>{const i=z(),t="#f1ece0";i.box(24,2.6,15,t,{p:[0,1.2,0]}).box(24.4,.3,15.4,"#a8402c",{p:[0,2.6,0]});for(const e of[1,-1])for(let n=0;n<9;n++)n!==4&&i.box(1.3,1.5,.12,"#7a3a2a",{p:[-10+n*2.5,1.3,e*7.55]}).box(1.05,1.25,.14,ti,{p:[-10+n*2.5,1.3,e*7.57],glow:.55});for(const e of[1,-1])for(let n=0;n<7;n++)i.box(4,.38*(7-n),.62,"#b5aa98",{p:[0,.19*(7-n),e*(7.6+n*.6)]});Ln(i,2.7,[{w:7.4,h:4.4,roof:13,rise:3},{w:5,h:2.6,roof:8.8,rise:3.2}],{wall:"#e6d6a4",roof:"#d9971f",up:"#ffd764",trim:pe,strut:"#b56a1c",frame:"#7a4a24",top:pe});for(const e of[-8.6,8.6]){i.cyl(.12,.16,9,7,ge,{p:[e,7,3.4],glow:.3}).box(1.7,.18,.18,pe,{p:[e,10.6,3.4],glow:.4});for(const n of[-.8,0,.8])i.cone(.15,n?1.3:1.9,5,pe,{p:[e+n,n?11.2:11.6,3.4],glow:.4});i.flat([[e,9.9,3.4],[e+1.4,9.5,3.4],[e,9,3.4]],"#ff7a1c",{glow:.3,sway:.03})}for(const e of[-9.2,9.2])Ln(i,2.7,[{w:2.4,h:1.7,roof:4.4,rise:1.5}],{wall:t,roof:"#7a8088",up:"#a8b0b8"},e,-3.6);return i.done()},P3=()=>{const i=z();for(const t of[-1,1])for(let e=0;e<7;e++)i.box(.9,.5,8,e%2?"#a89c8a":"#bdb19d",{p:[t*(4.85+e*.82),-.3-e*.24,0],tint:.04}).box(.07,.03,8,"#8a7d6b",{p:[t*(5.27+e*.82),-.04-e*.24,0]});return i.done()},L3=()=>{const i=z(),t="#e9e3d4",e="#c4bba8";i.box(2.5,.5,2.5,e,{p:[0,.2,0]}).box(1.9,1.9,1.9,t,{p:[0,1.35,0]}).box(2.2,.22,2.2,e,{p:[0,2.35,0]});for(const n of[1,-1])i.box(.95,1.2,.1,"#5a4636",{p:[0,1.15,n*.96]}).box(.7,.95,.12,ti,{p:[0,1.05,n*.97],glow:.8});return i.turned([[.95,2.4],[1.02,2.9],[.85,3.5],[.45,4],[.2,4.2]],8,t,{up:"#ffffff"}).cone(.14,.7,7,ge,{p:[0,4.5,0],glow:.4}),Pn(i,[-.9,2.2,1.05],[.9,2.2,1.05],.3,9,.1),i.done()},I3=()=>{const i=z().cyl(.36,.46,.2,10,ge,{p:[0,.1,0]}).cyl(.06,.09,2.4,8,"#c98a1c",{p:[0,1.3,0],up:pe});for(let t=0;t<4;t++){const e=.62-t*.13,n=.95+t*.42;i.cyl(e,e*.75,.07,14,ge,{p:[0,n,0],glow:.3});for(const[s,a]of Le(9-t*2,e*.88,t))i.cone(.055,.24,5,"#ffd257",{p:[s,n+.16,a],glow:2.4,sway:.03})}return i.cone(.09,.4,6,"#ffdf7a",{p:[0,2.7,0],glow:2.4,sway:.03}).done()},Tl=i=>{const t=[6,5,6.8][i],e=[3,3,2][i],n=5,s=2.6,a=["#b5614a","#f0e2c8","#c27a52"][i],r=z().box(t+.6,.4,n+1.8,"#8d8a84",{p:[0,.15,.5]});r.box(t,s,n-1,i===1?"#a8563f":"#8a4636",{p:[0,.35+s/2,-.5]});for(let l=0;l<4;l++)r.box(.24,s,.24,pn,{p:[(l-1.5)*(t/3.2),.35+s/2,n/2+.2]});for(let l=0;l<3;l++)r.box(t/4.4,2,.12,l===1?"#3f6f86":"#6a3a28",{p:[(l-1)*(t/3.2),1.4,n/2-.95]});for(let l=1;l<e;l++){const c=.35+l*s;r.box(t,s,n,a,{p:[0,c+s/2,0],tint:.03}).box(t+.3,.2,n+.5,pn,{p:[0,c,0]});for(let h=0;h<3;h++){const u=(h-1)*(t/3.1);for(const f of[1,-1])r.box(1.25,1.65,.16,pn,{p:[u,c+1.35,f*(n/2+.04)]}).box(.9,1.25,.18,(h+l+i)%3?"#2c1a16":ti,{p:[u,c+1.35,f*(n/2+.07)],glow:(h+l+i)%3?0:.7}).box(.08,1.25,.2,pn,{p:[u,c+1.35,f*(n/2+.1)]})}if(l===1){r.box(t+.2,.14,1.1,pn,{p:[0,c+.1,n/2+.6]}).box(t+.2,.12,.12,"#6a3a28",{p:[0,c+.95,n/2+1.1]});for(let h=0;h<12;h++)r.box(.08,.85,.08,"#6a3a28",{p:[-t/2+(h+.5)*(t/12),c+.55,n/2+1.1]});for(let h=0;h<4;h++)r.rock(.27,"#4f9440",{p:[(h-1.5)*(t/4.2),c+1.1,n/2+1.16],up:["#ff5d8f","#ffb01e","#ff5d8f","#e8456b"][h],glow:.15,rough:.05},0);if(i!==2)for(let h=0;h<5;h++)r.rock(.5-h*.04,h%2?"#d62f8f":"#e85aa8",{p:[t/2-.35-h%2*.35,c+.2+h*.55,n/2+.75],up:"#ff9ad0",rough:.12,glow:.12,sway:.004},0)}}const o=.35+e*s;r.prism(n+3,1.9,t+1.2,"#6f7884",{p:[0,o-.05,.1],r:[0,Math.PI/2,0],up:"#98a3ae",tint:.08}).box(t+1.3,.14,n+3.1,pn,{p:[0,o-.08,.1]});for(let l=0;l<4;l++)for(const c of[1,-1])r.box(.13,1.5,.13,"#6a3a28",{p:[(l-1.5)*(t/3.4),o-.62,c*(n/2+.55)],r:[c*.75,0,0]});return r.done()},D3=()=>{const i=z(),t=er(i,11,3,.55,"#9a958c","#86817a");Ln(i,t,[{w:5.4,h:3.8,roof:9.4,rise:2},{w:3.7,h:2.5,roof:6.6,rise:2.5}],{wall:"#9a5140",roof:"#6f7884",up:"#a3adb8",trim:pe,strut:"#2f6a5a"});for(const e of[-4.2,4.2])i.box(.9,.7,.9,Iu,{p:[e,.35,5.4]}).ball(.45,ge,{p:[e,1.15,5.4],s:[.9,1.1,1.2],up:pe,glow:.2},9).ball(.3,ge,{p:[e,1.65,5.7],up:pe,glow:.2},8);return i.done()},Vr=(i="#d6453d")=>{const t=z().cyl(.06,.06,2.8,6,"#6a4a32",{p:[0,1.4,0]}).cyl(.62,.62,.08,12,"#8a5a38",{p:[0,.95,0]});for(let e=0;e<8;e++){const n=e/8*Math.PI*2,s=n+Math.PI/4;t.flat([[0,3.05,0],[Math.cos(n)*1.7,2.45,Math.sin(n)*1.7],[Math.cos(s)*1.7,2.45,Math.sin(s)*1.7]],e%2?"#fff6e4":i,{glow:.12}).flat([[0,3.03,0],[Math.cos(s)*1.7,2.43,Math.sin(s)*1.7],[Math.cos(n)*1.7,2.43,Math.sin(n)*1.7]],e%2?"#e8dcc4":i)}for(const[e,n]of Le(3,1.15))t.cyl(.28,.24,.5,8,"#a8733f",{p:[e,.25,n]});return t.cyl(.07,.05,.16,7,"#ffffff",{p:[.2,1.05,.1]}).cyl(.07,.05,.16,7,"#ffffff",{p:[-.25,1.05,-.1]}).done()},k3=()=>{const i=z(),t=7.2,e=4.6;i.box(t+1.6,.4,e+2.2,"#b58a5a",{p:[0,.12,0]}).box(t,2.5,e,"#d9a56a",{p:[0,1.5,0],tint:.03}).box(t+.05,.75,e+.05,"#a8623c",{p:[0,.7,0]}).prism(e+3.6,2.5,t+2.4,"#b99a55",{p:[0,2.65,0],r:[0,Math.PI/2,0],up:"#d9bd78",tint:.12}).prism(1.9,.75,t+2.6,"#9a7d40",{p:[0,4.62,0],r:[0,Math.PI/2,0],tint:.1});for(const n of[-3.6,-1.2,1.2,3.6])for(const s of[1,-1])i.cyl(.1,.13,2.6,6,"#7a5636",{p:[n,1.3,s*3.4]});for(const n of[1,-1]){i.box(1.15,1.9,.1,"#5a3a26",{p:[0,1.35,n*2.33]});const s=n*2.33,a="#fff6e4",r={glow:.1,tint:0};for(const o of[-1,1]){const l=o*2.2;if(o<0)i.box(.95,.55,.06,a,{p:[l,1.85,s],...r}).box(.42,.42,.06,a,{p:[l+.62,2,s],...r}).box(.13,.55,.06,a,{p:[l+.86,1.68,s],...r}).box(.15,.4,.06,a,{p:[l-.33,1.45,s],...r}).box(.15,.4,.06,a,{p:[l+.28,1.45,s],...r});else{for(let c=0;c<7;c++){const h=.5+c*.36;i.box(.12,.62,.06,c%2?"#2f8f9a":a,{p:[l+Math.cos(h)*.45,1.6+Math.sin(h)*.45,s],r:[0,0,h-Math.PI/2],...r}).ball(.08,"#d6453d",{p:[l+Math.cos(h)*.76,1.6+Math.sin(h)*.76,s],...r},6)}i.box(.24,.42,.07,"#1f73ad",{p:[l,1.6,s],...r})}}for(let o=0;o<12;o++)i.box(.2,.2,.05,o%2?a:"#7a3a24",{p:[-3.2+o*.58,.75,s],r:[0,0,Do],...r})}for(let n=0;n<7;n++)i.cone(.09,.4,5,"#ffc02e",{p:[-2.4+n*.8,2.6,3.45],r:[Math.PI,0,0],sway:.004});return i.done()},N3=()=>{const i=z(),t="#8a6a42";for(const[e,n]of[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]])i.cyl(.13,.17,8.4,6,t,{p:[e*1.1,4.1,n*1.1]});for(const e of[2,4])for(const n of[-1,1])i.box(3.5,.13,.13,t,{p:[0,e,n*1.65],r:[0,0,n*.45]}).box(.13,.13,3.5,t,{p:[n*1.65,e,0],r:[n*.45,0,0]});i.box(4.2,.22,4.2,"#a5834f",{p:[0,5.4,0]});for(const e of[-1,1])i.box(4.2,.1,.1,t,{p:[0,6.3,e*2]}).box(.1,.1,4.2,t,{p:[e*2,6.3,0]});i.add(Io(),"#b99a55",{p:[0,9.1,0],s:[2.8,1.8,2.8],r:[0,Do,0],up:"#d9bd78",rough:.06,tint:.1});for(let e=0;e<11;e++)i.box(.8,.09,.12,t,{p:[0,.5+e*.46,1.75+(10-e)*.05]});return i.done()},U3=()=>{const i=z(),t="#5a7a3a";i.box(1.9,.7,4,t,{p:[0,.95,0],up:"#7a9a4f"}).box(1.8,.35,1.2,t,{p:[0,1.42,-1.35],up:"#7a9a4f"}).box(1.7,.7,.07,"#bfe6f2",{p:[0,1.85,-.7],r:[-.2,0,0],glow:.2});for(const e of[.1,1.1])i.box(1.6,.5,.5,"#8a5a38",{p:[0,1.5,e]});for(const e of[-.85,.85]){for(const n of[-.6,1.8])i.cyl(.05,.05,1.5,5,"#3a3a34",{p:[e,2.05,n]});for(const n of[-1.25,1.25])i.cyl(.45,.45,.32,12,"#2a2622",{p:[e*1.12,.45,n],r:[0,0,Math.PI/2]}).cyl(.2,.2,.36,8,"#c9c4b8",{p:[e*1.12,.45,n],r:[0,0,Math.PI/2]});i.ball(.15,"#fff3c0",{p:[e*.75,1.3,-1.98],glow:.8},8)}return i.box(1.9,.08,2.6,"#4a6a30",{p:[0,2.82,.6]}).done()},F3=()=>{const i=z();for(let t=0;t<15;t++){const e=t*2.4,n=.1+t%5*.17,s=2+t%4*.45,a=Math.cos(e)*n,r=Math.sin(e)*n,o=Math.cos(e)*.45,l=Math.sin(e)*.45;i.flat([[a-.07,0,r],[a+.07,0,r+.03],[a+o,s,r+l]],t%3?"#a9b85a":"#c9c06a",{up:"#ddd58a",sway:.05}),t%3===0&&i.cone(.12,.75,5,"#f4ead2",{p:[a+o,s+.25,r+l],r:[l*.5,0,-o*.5],sway:.06})}return i.done()},O3=()=>{const i=z().cyl(.45,.8,10,8,"#9a8f80",{p:[0,5,0],rough:.05,up:"#b5aa98"});for(const[t,e,n]of[[5.6,5,4],[7.6,5,3.2],[9.4,4,2.2]])for(const[,,s]of Le(e,1,t)){const a=Math.cos(s),r=Math.sin(s);i.cyl(.1,.2,n,4,"#9a8f80",{p:[a*n*.46,t+n*.14,r*n*.46],r:[r*1.25,0,-a*1.25]});for(let o=0;o<4;o++){const l=.45+o*.18;i.add(new ja(.4,0),"#d8352a",{r:[o,l*9,0],p:[a*n*l+(o%2?.25:-.25)*r,t+.2+n*.29*l,r*n*l-(o%2?.25:-.25)*a],up:"#ff7a5a",glow:.2,sway:.004})}}return i.done()},z3=()=>{const i=z().cyl(.26,.42,11,8,"#7a6552",{p:[0,5.5,0],up:"#94806a"});for(const[t,e,n,s]of[[0,12,0,2],[1.3,10.4,.4,1.5],[-1.3,10.6,-.3,1.5],[.2,9.4,1.2,1.3],[-.2,9.2,-1.2,1.25],[.3,13.4,.1,1.3]]){const a=s<1.4;i.rock(a?s*1.15:s,"#2f7a3a",{p:[t,e,n],r:[t,n*2,0],s:[1,.85,1],up:"#7cb84a",rough:a?.06:.2,tint:.08,sway:.003},a?0:1)}return i.done()},B3=()=>{const i=z().cyl(11,11.8,1.6,22,"#a89a84",{p:[0,.2,0]}).cyl(10.8,10.8,.3,22,"#7fae58",{p:[0,1.05,0]});for(const[t,e]of Le(22,10.7))i.box(.12,.9,.12,"#f4f1ea",{p:[t,1.6,e]});i.box(7.4,.5,7.4,"#b5614a",{p:[0,1.3,0]}),Ln(i,1.5,[{w:3.7,h:3.2,roof:7.6,rise:1.8},{w:2.4,h:2,roof:5,rise:2.2}],{wall:"#8a3f30",roof:"#5f666e",up:"#8d959d",trim:"#f4f1ea"});for(const[t,e,n]of Le(9,8.2,.3)){const s=3+Math.round(n*7)%3*.8;i.cyl(.24,.36,s,6,"#6b4a36",{p:[t,1+s/2,e]}).rock(2,"#3f7f3a",{p:[t,1.4+s,e],up:"#86bd4f",rough:.24,s:[1.15,.85,1.15],tint:.06,sway:.003})}return i.done()},G3=()=>{const i=z(),t="#ffffff",e="#e6e4dc";i.cyl(13,13.6,1.6,30,e,{p:[0,.8,0]}).cyl(10,10.6,2.2,30,t,{p:[0,2.6,0]}).cyl(10.4,10.4,.3,30,e,{p:[0,3.8,0]}).cyl(7.2,7.6,1.6,28,t,{p:[0,4.6,0]}).ball(6.6,t,{p:[0,5.2,0],s:[1,.86,1],glow:.06,tint:0},30).box(2.6,1.3,2.6,t,{p:[0,11.2,0]}).box(3,.3,3,ge,{p:[0,11.95,0],glow:.3}).turned([[.8,12],[.55,13],[.75,13.2],[.4,14.4],[.5,14.6],[.1,16],[0,17]],12,ge,{up:pe,glow:.4,smooth:!0});for(const[n,s,a]of Le(4,6.9))i.box(2.6,3.6,1.3,e,{p:[n,5.6,s],r:[0,Math.PI/2-a,0]}).box(1.7,2.5,1.4,ge,{p:[n*1.02,5.5,s*1.02],r:[0,Math.PI/2-a,0],glow:.35});for(const[n,s]of Le(26,12.4))i.box(.5,.8,.5,t,{p:[n,2,s]});return i.done()},H3=()=>{const i=z();for(const t of[-.8,.8])i.cyl(.36,.36,4,9,"#e9edf0",{p:[t,.1,0],r:[Math.PI/2,0,0]});i.box(2.3,.16,3.8,"#1f73c4",{p:[0,.48,0]}).box(2.6,.1,3.7,"#f7f4ea",{p:[0,2.3,0]}).box(2.7,.26,3.8,"#2b9ad6",{p:[0,2.18,0]});for(const t of[-1.05,1.05])for(const e of[-1.6,1.6])i.cyl(.05,.05,1.7,5,"#e9edf0",{p:[t,1.35,e]});for(const t of[-.8,.8])i.box(1.8,.4,.5,"#ffb01e",{p:[0,.75,t]});return i.done()},Al=(i,t)=>{const e=z(),n=11;for(let s=0;s<n;s++){const a=(s+.5)/n-.5,r=a*2.3,o=Math.sin(r)*4.2,l=Math.cos(r)*4.2-1.2;e.box(.95,.24,2.1-Math.abs(a)*1.6,s%3?i:t,{p:[o,l,0],r:[.06,0,-r],glow:.2}),s%2===0&&e.flat([[o-.02,l,0],[o+.02,l,0],[0,-1.7,0]],"#4a4a55").flat([[o+.02,l,0],[o-.02,l,0],[0,-1.7,0]],"#4a4a55")}return e.box(.5,.75,.6,"#3a4a6a",{p:[0,-1.95,0]}).ball(.24,"#ffb01e",{p:[0,-1.4,0]},9).box(.2,.2,.85,"#3a4a6a",{p:[0,-2.2,-.5]}).done()},nf=i=>{const t=[7,5.6][i],e=[3,4][i],n=["#f4c9a0","#a8d3d9"][i],s=z().box(t+1,.3,7,"#c4b9a8",{p:[0,.1,0]});for(let a=0;a<e;a++){const r=.25+a*2.7;s.box(t,2.7,5,a%2?n:"#fbf3e2",{p:[0,r+1.35,0]}).box(t+.6,.18,6.6,"#ffffff",{p:[0,r+2.7,.3]});for(const o of[1,-1])for(let l=0;l<3;l++)s.box(1.3,1.5,.12,"#3f6f86",{p:[(l-1)*(t/3.2),r+1.3,o*2.52]}).box(1,1.2,.14,(l+a)%2?"#bfe6f2":ti,{p:[(l-1)*(t/3.2),r+1.3,o*2.54],glow:(l+a)%2?.1:.7});if(a){s.box(t+.5,.1,.1,"#7a5a42",{p:[0,r+1,3.5]});for(let o=0;o<9;o++)s.box(.07,.8,.07,"#7a5a42",{p:[-t/2+o*(t/8),r+.6,3.5]})}}s.box(t*.7,.8,.14,["#1f9a8a","#d6453d"][i],{p:[0,2.7,3.65],glow:.35});for(let a=0;a<5;a++)s.rock(.3,"#4f9440",{p:[-t/2+.7+a*(t/5.4),e*2.7+.5,2.9],up:a%2?"#ff5d8f":"#c45ad6",glow:.15},0);return s.done()},V3=()=>{const i=z(),t="#f4f3ee",e="#2a2422",n={wall:t,roof:"#54505a",up:"#f6fbff",trim:"#c4392c",strut:e,frame:e,lit:.6,top:ge};i.box(18,.5,12,"#8d929a",{p:[0,.15,0],up:"#eef5fb"});for(const s of[-1,1])i.box(6.2,3,6,t,{p:[s*6,1.8,0],tint:.02}).box(6.3,.5,6.1,"#b8402c",{p:[s*6,.6,0]}).prism(7.6,1.3,6.9,"#54505a",{p:[s*6,3.25,0],r:[0,Math.PI/2,0],up:"#f6fbff",tint:.04}).box(7,.14,7.7,e,{p:[s*6,3.24,0]});for(const s of[-1,1])for(const a of[1,-1])i.box(1.5,1.4,.14,e,{p:[s*6,1.9,a*3.04]}).box(1.05,1,.16,ti,{p:[s*6,1.9,a*3.06],glow:.7}).box(.09,1,.18,e,{p:[s*6,1.9,a*3.08]});Ln(i,.35,[{w:5.8,h:4.6,roof:9.8,rise:1.9},{w:4,h:2.5,roof:7,rise:1.7},{w:2.6,h:2,roof:4.8,rise:2.2}],n);for(const s of[1,-1])i.box(2,2.9,.3,"#b8402c",{p:[0,1.75,s*3]}).box(1.4,2.4,.34,"#3a1c14",{p:[0,1.5,s*3.02]}).box(2.4,.3,.6,ge,{p:[0,3.35,s*3.05],glow:.3});return Mn(i,[0,11.8,0],[-10,2.6,5],.9,16,.42),Mn(i,[0,11.8,0],[10,2.6,5],.9,16,.42),Mn(i,[0,11.8,0],[-10,2.6,-5],.9,16,.42),Mn(i,[0,11.8,0],[10,2.6,-5],.9,16,.42),i.done()},W3=()=>{const i=z(),t=27,e=10;for(let n=0;n<t;n++){const s=Math.PI*(.04+.92*n/(t-1)),a=Math.cos(s),r=-Math.sin(s),o=-Math.PI/2-Math.atan2(r,a),l=(c,h)=>[a*c,h,r*c+5];i.box(1.2,3.2,.8,n%2?"#8f959d":"#7d838c",{p:l(e,1.5),r:[0,o,0],cap:"#f2f8ff",tint:.06}).box(1.3,.3,1.1,"#5f666f",{p:l(e,.1),r:[0,o,0]}).ball(.24,"#c98a2c",{p:l(e-.55,2.2),s:[.9,.9,1.3],r:[0,o,0],up:pe,glow:.2},8).cone(.05,.24,5,pe,{p:[l(e-.55,2.45)[0]-r*.17,2.45,l(e-.55,2.4)[2]+a*.17]}).cone(.05,.24,5,pe,{p:[l(e-.55,2.45)[0]+r*.17,2.45,l(e-.55,2.4)[2]-a*.17]}).cyl(.045,.11,1.95,5,"#d4f3ff",{p:l(e-1.05,1.15),r:[0,0,0],glow:.5,sway:.01})}for(const n of[-3.2,3.2])i.box(5.4,.5,4.4,"#9aa0a8",{p:[n,.1,5.4]}).box(4.7,.1,3.7,"#4fb4dc",{p:[n,.36,5.4],glow:.2});return i.done()},X3=()=>{const i=z().cyl(.1,.26,7,6,"#9a8878",{p:[0,3.4,0],up:"#b8a898"});for(let t=0;t<13;t++){const e=t*2.4,n=1.9+t*.4,s=2.7-t*.13;i.cyl(.025,.075,s,4,"#8f7d6d",{p:[Math.cos(e)*s*.17,n+s*.45,Math.sin(e)*s*.17],r:[Math.sin(e)*.38,0,-Math.cos(e)*.38],cap:"#ffffff",capAt:.95})}return i.done()},q3=()=>{const i=z(),t=(e,n,s,a,r,o)=>{i.box(a,r,o,"#f2ede2",{p:[e,n+r/2,s],tint:.03}).box(a+.1,.55,o+.1,"#b0452f",{p:[e,n+r-.35,s]}).box(a+.4,.16,o+.4,"#8a6a4c",{p:[e,n+r,s]});for(let l=0;l<a/.42;l++)for(const c of[-1,1])i.cyl(.14,.14,.75,5,l%2?"#8a6040":"#a37450",{p:[e-a/2+.2+l*.42,n+r+.2,s+c*(o/2-.2)],r:[Math.PI/2,0,0],cap:"#ffffff",capAt:.6});for(const l of[-1,1])for(let c=0;c<Math.floor(a/1.8);c++)i.box(.85,.95,.1,"#3a1c14",{p:[e-a/2+1.1+c*1.8,n+r*.48,s+l*(o/2+.02)]}).box(.55,.65,.12,ti,{p:[e-a/2+1.1+c*1.8,n+r*.46,s+l*(o/2+.03)],glow:c%2?.7:.1})};t(0,0,0,6.6,2.7,5),t(-1.2,2.7,-.4,3.8,2.3,3.6);for(const e of[-2.9,.4])i.cyl(.04,.05,2.6,5,"#7a5636",{p:[e,6,-.4]});return Mn(i,[-2.9,7.1,-.4],[.4,7.1,-.4],.3,8,.36),Mn(i,[.4,7.1,-.4],[3.2,3,2.2],.4,8,.36),i.done()},Y3={nautale:d3,gaddi:p3,majudega:m3,taleju:g3,kastha:x3,stupa:M3,chaitya:v3,krishna:E3,pillar:T3,bhimsen:A3,palace:R3,pashupati:C3,ghat:P3,shrine:L3,aarti:I3,town0:()=>Tl(0),town1:()=>Tl(1),town2:()=>Tl(2),bindabasini:D3,cafe0:()=>Vr(),cafe1:()=>Vr("#1f86c9"),cafe2:()=>{const i=z();return i.put(Vr("#2f9a5a"),{p:[-1.9,0,.4]}).put(Vr("#d6453d"),{p:[1.7,0,-.5]}),i.done()},shikhara:w3,harati:y3,tharu:k3,machan:N3,jeep:U3,tallgrass:F3,simal:O3,saltree:z3,island:B3,peace:G3,roofboat:H3,glider0:()=>Al("#ff5d3d","#ffe066"),glider1:()=>Al("#2b9ad6","#ffffff"),glider2:()=>Al("#7fcf3f","#fff3a8"),lake0:()=>nf(0),lake1:()=>nf(1),mukti:V3,spouts:W3,poplar:X3,mustang:q3},$3=[["#8a7a4f","#a9c05e"],["#8a5a48","#c9a58a"],["#a89c8a","#d6ccb8"],["#a39a86","#8fc463"]],Du=[["#8a6a42","#5f4a2c","#b99a55"],["#a4523f","#4a2c20","#8a4436"],["#ece6d8","#b8402c","#e8a92c"],["#8a6a48","#2b7fb0","#d6453d"]],K3=(i,t,e,n,s,a="#4f8f3a")=>{i.cyl(.05,.03,s,4,a,{p:[t,e-s/2,n],sway:.012});for(let r=1;r<4;r++)i.cone(.2,.34,3,"#7fc04a",{p:[t+(r%2-.5)*.22,e-s*r/4,n],r:[Math.PI,r,0],sway:.012})},Z3=()=>{const i=z();let t=0,e=0;for(let n=0;n<7;n++){const s=n*.055;i.cyl(.17,.21,1.05,7,n%2?"#8f7350":"#7d6343",{p:[t+.5*Math.sin(s),e+.5,0],r:[0,0,-s],sway:.003}),t+=Math.sin(s),e+=Math.cos(s)}for(let n=0;n<10;n++){const s=n*.628+.2,a=n%2?.2:-.12,r=Math.cos(s),o=Math.sin(s),l=[-o*.3,0,r*.3],c=(f,d)=>[t+r*f,e+d,o*f],h=c(1.3,.55+a),u=c(2.9,-.75+a);i.flat([c(.1,.1),[h[0]+l[0],h[1]-.12,h[2]+l[2]],u,[h[0]-l[0],h[1]-.12,h[2]-l[2]]],n%2?"#2f8f45":"#54ad4b",{up:"#a5d95e",sway:.012})}for(let n=0;n<3;n++)i.ball(.17,"#d98a2b",{p:[t+Math.cos(n*2.1)*.25,e-.2,Math.sin(n*2.1)*.25]},7);return i.done()},J3=()=>{const i=z().cyl(.12,.2,1.3,6,"#7f9a4a",{p:[0,.6,0]});for(let t=0;t<7;t++){const e=t*2.4,n=Math.cos(e),s=Math.sin(e),a=1.7+t%3*.35,r=.36,o=(l,c,h)=>[n*l-s*h,c,s*l+n*h];i.flat([o(.1,1.1,0),o(a*.4,1.9+t%2*.4,r),o(a*.85,1.75+t%2*.4,r*.8),o(a*1.15,1.2+t%2*.35,0),o(a*.85,1.75+t%2*.4,-r*.8),o(a*.4,1.9+t%2*.4,-r)],t%2?"#3f9a44":"#2c8450",{up:"#9fd65a",sway:.03,tint:.06})}return i.done()},Q3=()=>{const i=z();for(let t=0;t<9;t++){const e=t*.698,n=Math.cos(e),s=Math.sin(e),a=1.15+t%3*.2,r=.15;i.flat([[0,.05,0],[n*a*.55-s*r,.62,s*a*.55+n*r],[n*a,.2,s*a],[n*a*.55+s*r,.62,s*a*.55-n*r]],"#257a4a",{up:"#7fd05e",sway:.06})}return i.done()},j3=()=>{const i=z(),t="#8d8f9c",e="#767886";i.rock(1.45,t,{p:[0,2.35,0],s:[1.3,.98,.95],up:"#a9abb8",rough:.05},2);for(const a of[-1.05,1])for(const r of[-.6,.6])i.cyl(.36,.42,1.9,8,e,{p:[a,.95,r]}).cyl(.44,.44,.16,8,"#e8dcc6",{p:[a,.08,r]});i.rock(.95,t,{p:[1.95,3.05,0],s:[.95,1.05,.95],up:"#b4b6c2",rough:.04},2);for(const a of[-1,1])i.cyl(.78,.78,.09,12,e,{p:[1.62,3.05,a*1.05],r:[Math.PI/2,0,a*.2],s:[.85,1,1.15],sway:.006}).cone(.1,.95,7,"#fff6e2",{p:[2.75,2.35,a*.36],r:[0,0,-2.2]}).ball(.08,"#17121a",{p:[2.68,3.25,a*.55]},7);let n=2.75,s=2.7;for(let a=0;a<7;a++){const r=-.15+a*.16;i.cyl(.27-a*.025,.3-a*.025,.46,7,a%2?t:e,{p:[n,s-.2,0],r:[0,0,r],sway:.008}),n+=Math.sin(r)*.4,s-=Math.cos(r)*.37}i.box(1.7,.1,2.75,"#d6304a",{p:[-.05,3.72,0],glow:.12}).box(1.72,1.1,.1,"#d6304a",{p:[-.05,3.1,1.4],glow:.12}).box(1.72,1.1,.1,"#d6304a",{p:[-.05,3.1,-1.4],glow:.12});for(const a of[-1.47,1.47])for(let r=0;r<6;r++)i.cone(.13,.26,4,"#ffc93a",{p:[-.8+r*.3,2.45,a],r:[Math.PI,0,0],glow:.35}).box(.16,.16,.06,js[r%5],{p:[-.8+r*.3,2.95,a],r:[0,0,.78],glow:.3});return i.box(.6,.75,.06,"#ffc93a",{p:[2.55,3.7,0],r:[0,Math.PI/2,0],glow:.3}).ball(.13,"#d6304a",{p:[2.62,3.75,0],glow:.4},7),i.done()},t_=()=>{const i=z();for(const t of[-6.6,6.6])i.cyl(.42,.85,7.4,8,"#6d5a41",{p:[t,3.4,0],rough:.09,cap:"#77a94c"});ta([-6.8,6.6,0],[6.8,6.6,0],-.55,10,(t,e)=>{e<10&&i.cyl(.33,.36,1.45,7,"#6d5a41",{p:[t[0]+.68,t[1]+(e<5?.12:-.12),0],r:[0,0,Math.PI/2+(4.5-e)*-.035],cap:"#77a94c",capAt:.5})});for(let t=0;t<9;t++){const e=-5.4+t*1.35;K3(i,e,7-Math.abs(e)*.06,.15*(t%2?1:-1),1.3+t%3*.6),t%2&&i.rock(.3,"#ff5d8f",{p:[e,5.2,.2],up:"#ffc0d6",glow:.35,rough:.05},0)}return i.done()},e_=()=>{const i=z();for(let t=0;t<11;t++){const e=t*2.4,n=.12+t%4*.1;i.cone(.09,.7+t%3*.2,3,"#7f8a4f",{p:[Math.cos(e)*n,.33,Math.sin(e)*n],r:[Math.sin(e)*.5,e,-Math.cos(e)*.5],up:t%3?"#c9c06a":"#e58ab0",sway:.05})}return i.done()},n_=()=>{const i=z().box(8.4,.5,3,"#a8674a",{p:[0,.2,0],rough:.04});return["#b8402c","#f7f0e4","#7f8794"].forEach((t,e)=>{const n=(e-1)*2.7;i.box(2.1,.9,2.1,t,{p:[n,.85,0]}).box(1.6,.6,1.6,t,{p:[n,1.6,0],up:"#fff"}).box(2.2,.14,2.2,"#5a2a1c",{p:[n,1.33,0]}).ball(.82,t,{p:[n,2.35,0],s:[1,.95,1]},12).box(.6,.45,.6,"#f0b93a",{p:[n,3.25,0],glow:.15}).cone(.3,1.25,8,"#f0b93a",{p:[n,4.1,0],glow:.15});for(const s of[-1,1])i.box(.5,.55,.1,"#3a1a12",{p:[n,.9,s*1.06]})}),Mn(i,[-4,.6,1.2],[0,4.7,0],.25,10,.3),Mn(i,[0,4.7,0],[4,.6,1.2],.25,10,.3),i.done()},i_=()=>{const i=z().box(3.8,.9,1,"#a84f2c",{p:[0,.4,0],rough:.06,cap:"#ecc08a"}).box(4.1,.16,1.3,"#5a2a1c",{p:[0,2.05,0]}).prism(1.7,.45,4.4,"#8c3a24",{p:[0,2.1,0],r:[0,Math.PI/2,0]});for(const t of[-1.85,1.85])i.box(.2,1.3,.5,"#f4ebdf",{p:[t,1.4,0]});for(let t=0;t<4;t++)i.cyl(.33,.33,.85,10,"#e3a02e",{p:[-1.2+t*.8,1.42,0],glow:.25}).cyl(.35,.35,.1,10,"#b8402c",{p:[-1.2+t*.8,1.42,0],glow:.1});return i.done()},s_=()=>{const i=z().box(4.6,.7,1.1,"#e9e3d4",{p:[0,.3,0]}).box(4.9,.14,1.5,"#8a3f30",{p:[0,2.35,0]}).prism(1.9,.6,5.1,"#8a4436",{p:[0,2.4,0],r:[0,Math.PI/2,0],up:"#b8614a"});for(const t of[-2.2,2.2])i.box(.24,1.7,.5,"#b8402c",{p:[t,1.5,0]});for(let t=0;t<5;t++)i.cyl(.33,.33,.95,12,"#e3a02e",{p:[-1.6+t*.8,1.45,0],glow:.3}).cyl(.35,.35,.1,12,"#b8402c",{p:[-1.6+t*.8,1.7,0]}).cyl(.35,.35,.1,12,"#b8402c",{p:[-1.6+t*.8,1.2,0]});return i.done()},a_=()=>{const i=z();return zs(i,0,0,1.15,.4),zs(i,.95,.35,.85,-.6),zs(i,-.85,.5,.7,1.5),i.done()},r_=(i,t,e,n,s)=>{const a=z().ball(.24,s,{p:[0,.34,0],s:[.75,.8,1.35],r:[.35,0,0],up:"#dfe5f2"},5).ball(.13,"#4f8a86",{p:[0,.6,-.24],up:"#8f9ac0"},5).cone(.05,.14,3,"#ffb01e",{p:[0,.6,-.41],r:[-Math.PI/2,0,0]}).box(.16,.04,.3,"#3f4656",{p:[0,.27,.38],r:[.2,0,0]}).box(.16,.2,.03,"#e0584a",{p:[0,.1,0]});i.put(a.done(),{p:[t,0,e],r:[0,n,0]})},o_=()=>{const i=z();for(let t=0;t<6;t++)r_(i,Math.cos(t*2.4)*(.4+t*.2),Math.sin(t*2.4)*(.4+t*.2),t*1.7,["#7a88ac","#a8b4d0","#ffffff"][t%3]);return i.done()},l_=()=>{const i=z(),t="#c98545",e="#e2a866";i.ball(.5,t,{p:[0,1.15,0],s:[.72,.75,1.35],up:e},12).cyl(.13,.2,.85,7,t,{p:[0,1.65,-.68],r:[-.5,0,0],up:e}).ball(.2,t,{p:[0,2.05,-.95],s:[.8,.85,1.35],up:e},9).ball(.08,"#2a1b15",{p:[0,2,-1.22]},6).ball(.13,"#fff6e4",{p:[0,1.3,.68]},7);for(const n of[-1,1]){for(const s of[-.45,.45])i.cyl(.05,.06,.95,5,t,{p:[n*.2,.45,s]});i.cone(.08,.26,4,e,{p:[n*.2,2.2,-.85],r:[0,0,-n*1.1]}).cyl(.025,.04,.6,5,"#7a5636",{p:[n*.17,2.45,-.8],r:[.3,0,-n*.4]}).cyl(.02,.03,.32,4,"#7a5636",{p:[n*.32,2.7,-.85],r:[-.6,0,-n*.3]});for(let s=0;s<5;s++)i.ball(.05,"#fff6e4",{p:[n*.34,1.28+s%2*.12,-.4+s*.2]},5)}return i.done()},c_=()=>{const i=z().cyl(.55,.4,.75,10,"#b5614a",{p:[0,.37,0],up:"#d08058"});return[[0,1.5,0,.8],[.6,2.1,.1,.65],[-.5,2.2,-.1,.7],[.1,2.9,0,.6],[.5,1.2,.4,.45]].forEach(([t,e,n,s],a)=>i.rock(s,"#3f7f3a",{p:[t,e-.12,n],rough:.12,sway:.008},0).rock(s,a%2?"#e0368a":"#c42fa0",{p:[t,e+.08,n],up:"#ff8ac8",rough:.2,glow:.15,sway:.008,tint:.1})),i.done()},h_=()=>{const i=z().cyl(.15,.3,2.2,6,"#6a5246",{p:[0,1.1,0]}).cyl(.09,.15,1.5,5,"#6a5246",{p:[.5,2.5,0],r:[0,0,-.7]}).cyl(.09,.15,1.5,5,"#6a5246",{p:[-.5,2.4,.2],r:[.2,0,.7]});return[[0,3.7,0,1.3],[1.3,3.2,.2,1],[-1.3,3.1,.3,1],[.2,3.2,-1.15,.95],[-.2,3.1,1.2,.9],[.3,4.6,.1,.8]].forEach(([t,e,n,s],a)=>i.rock(s,"#8456d8",{p:[t,e,n],up:"#c3a2ff",s:[1.08,.72,1.08],rough:.2,sway:.008,r:[a,a*1.7,0],tint:.12,glow:.12})),i.done()},f_=()=>{const i=z().turned([[0,.04],[.34,.06],[.5,.2],[.44,.2],[.3,.1]],9,"#4f8a3c",{up:"#8fc463"}).cone(.09,.34,6,"#ffd257",{p:[0,.34,0],glow:2.4,sway:.03});for(let t=0;t<6;t++)ni(i,.1,t%2?en:nn,[Math.cos(t*1.05)*.27,.18,Math.sin(t*1.05)*.27],.6,t);return i.done()},u_=()=>{const i=z();for(let t=0;t<6;t++){const e=t*2.4,n=.35+t*.16;if(i.cyl(.34+t%3*.07,.34,.04,9,t%2?"#3f8a44":"#5fa84a",{p:[Math.cos(e)*n,.05,Math.sin(e)*n]}),t%3===0)for(let s=0;s<7;s++)i.cone(.07,.3,3,"#ff9ccb",{p:[Math.cos(e)*n+Math.cos(s*.9)*.12,.2,Math.sin(e)*n+Math.sin(s*.9)*.12],r:[Math.sin(s*.9)*.6,0,-Math.cos(s*.9)*.6],up:"#fff0f8",glow:.25})}return i.done()},sf=(i,t)=>{const e=z();for(let n=0;n<10;n++){const s=n/10*Math.PI*2,a=Math.PI/5,r=[[.35,0],[1.15,1.2],[1.6,2.5],[1.35,3.6],[.7,4.25],[0,4.45]];for(let o=0;o<5;o++){const[l,c]=r[o],[h,u]=r[o+1];e.flat([[Math.cos(s)*l,c,Math.sin(s)*l],[Math.cos(s)*h,u,Math.sin(s)*h],[Math.cos(s+a)*h,u,Math.sin(s+a)*h],[Math.cos(s+a)*l,c,Math.sin(s+a)*l]].slice(0,h?4:3).concat(h?[]:[[Math.cos(s+a)*l,c,Math.sin(s+a)*l]]),n%2?i:t,{glow:.3,tint:.02})}}for(const[n,s]of Le(4,.32))e.cyl(.02,.02,.95,4,"#7a5a3a",{p:[n,-.4,s]});return e.box(.72,.55,.72,"#b07a45",{p:[0,-1.1,0],up:"#d9a866"}).done()},af=(i,t,e,n,s,a)=>{const r=z().ball(.42,s,{p:[0,.82,0],s:[1.35,.85,.78],up:a},12).cyl(.13,.2,.5,7,s,{p:[-.55,1.1,0],r:[0,0,.7],up:a}).ball(.2,s,{p:[-.78,1.32,0],s:[1.3,.85,.8],up:a},9).cone(.07,.28,5,"#fff6e4",{p:[-.92,1.08,0],r:[Math.PI,0,0]}).cone(.07,.28,5,s,{p:[.6,1.05,0],r:[0,0,-.7]});for(const o of[-1,1]){for(const l of[-.32,.35])r.cyl(.055,.05,.6,5,"#3a2a22",{p:[l,.3,o*.17]});r.cone(.055,.4,6,"#d9c9a5",{p:[-.62,1.6,o*.1],r:[o*.2,0,-.6]}).cone(.07,.26,4,a,{p:[-.68,1.3,o*.24],r:[o*1.7,0,0]}).ball(.035,"#120b08",{p:[-.9,1.37,o*.13]},5)}for(let o=0;o<6;o++)ni(r,.07,o%2?en:nn,[-.6+Math.sin(o)*.04,1.02+Math.cos(o*1.05)*.18,Math.sin(o*1.05)*.18],.4,o);i.put(r.done(),{p:[t,0,e],s:n})},rf=()=>{const i=z();return af(i,-.05,-.18,1.12,"#f1ebe0","#ffffff"),af(i,.35,.42,.86,"#8a5436","#b5764a"),i.done()},of=(i,t,e,n)=>{i.ring(n,.05,"#2a2622",{p:[t,n,e]},Math.PI*2,14).cyl(.07,.07,.12,7,"#d9d4c8",{p:[t,n,e],r:[Math.PI/2,0,0]});for(let s=0;s<4;s++)i.box(n*1.9,.025,.025,"#d9d4c8",{p:[t,n,e],r:[0,0,s*.785]})},ku=()=>{const i=z(),t="#d6303a",e="#ffc93a";for(const n of[-.42,.42])of(i,.55,n,.42);of(i,-.95,0,.4),i.box(.95,.12,.8,"#1f73ad",{p:[.5,.62,0]}).box(.6,.18,.72,e,{p:[.55,.85,0],glow:.1}).box(.14,.62,.74,"#1f73ad",{p:[.92,1.05,0],r:[0,0,-.15]}).box(1.4,.06,.06,"#3a3a44",{p:[-.35,.72,0],r:[0,0,.12]}).box(.06,.75,.06,"#3a3a44",{p:[-.9,.85,0],r:[0,0,.18]}).box(.05,.05,.6,"#d9d4c8",{p:[-.82,1.2,0]}).box(.28,.08,.2,"#2a2622",{p:[-.3,.98,0]}).box(.05,.3,.05,"#3a3a44",{p:[-.3,.82,0]});for(let n=0;n<6;n++){const s=-.35+n*.36,a=[t,e,"#2f9a5a",t,e,"#2f9a5a"][n];i.box(.09,.34,.86,a,{p:[.55+Math.cos(s)*.52,1.18+Math.sin(s)*.55,0],r:[0,0,s],glow:.12})}for(let n=0;n<5;n++)for(const s of[-.44,.44])i.cone(.06,.16,4,js[n],{p:[.12+n*.13,1.44,s],r:[Math.PI,0,0],glow:.3});return i.done()},d_=()=>{const i=z(),t="#86838c",e="#66636e",n="#a5a2ab";i.rock(.82,t,{p:[.15,1.05,0],s:[1.3,.84,.78],rough:.04,up:n},2).rock(.55,t,{p:[-.62,1.12,0],s:[.8,1.02,.92],rough:.03,up:n}).rock(.44,t,{p:[-1.08,.98,0],s:[1.2,.8,.78],rough:.03,up:n}).cone(.13,.5,7,"#4a4650",{p:[-1.52,1.42,0],r:[0,0,.3]});for(const s of[-.45,.35,.85])i.ring(.66,.045,e,{p:[s,1.05,0],r:[0,Math.PI/2,0],s:[.98,1.04,1]},Math.PI*2,14);for(const s of[-.5,.75])for(const a of[-.32,.32])i.cyl(.19,.18,.72,7,e,{p:[s,.36,a]});for(const s of[-1,1])i.cone(.13,.32,5,e,{p:[-.85,1.6,s*.26],r:[s*.3,0,0]}).ball(.05,"#120b08",{p:[-1.24,1.16,s*.33]},6);return i.cyl(.04,.05,.6,5,e,{p:[1.2,.95,0],r:[0,0,.2]}).done()},p_=()=>{const i=z(),t="#34313a",e="#57525f";i.rock(.78,t,{p:[.15,1.08,0],s:[1.35,.8,.78],rough:.04,up:e},2).rock(.42,t,{p:[-.98,1.2,0],s:[1.2,.88,.8],rough:.03,up:e}).ball(.2,"#7d7480",{p:[-1.38,1.08,0],s:[.9,.8,1]},9);for(const n of[-.5,.75])for(const s of[-.3,.3])i.cyl(.13,.11,.75,6,t,{p:[n,.37,s]});for(const n of[-1,1]){for(let s=0;s<6;s++){const a=s*.3;i.cyl(.085-s*.012,.1-s*.012,.24,6,"#c9bda5",{p:[-.9+s*s*.022,1.52+Math.sin(a)*.32,n*(.24+Math.sin(a*1.1)*.55)],r:[n*(1.25-a),0,0]})}i.cone(.09,.28,5,e,{p:[-.85,1.32,n*.42],r:[n*1.7,0,0]}).ball(.05,"#f4e8c8",{p:[-1.2,1.32,n*.27]},6)}for(let n=0;n<7;n++)ni(i,.1,n%2?en:nn,[-.62,1.1+Math.cos(n*.9)*.44,Math.sin(n*.9)*.42],.4,n);return i.cone(.07,.8,5,t,{p:[1.2,.95,0],r:[Math.PI,0,.2]}).done()},Nu=()=>{const i=z();return zs(i,-.55,0,1.22,2.8),zs(i,.55,.05,1.05,3.6),zs(i,.02,.5,.72,3.1),i.done()},Rl=["#6d5a41","#4a2c20","#b5803a","#9a7a4f"],lf=[["#2f9a5a","#ffe08a"],["#b3264a","#ffd9a0"],["#ff7a1c","#fff0cf"],["#1f86c9","#ffffff"]],m_=(i,t,e=3.3)=>{for(const n of[-4.4,4.4])i.cyl(.13,.17,e,7,t,{p:[n,e/2,0]});i.cyl(.13,.13,9.2,7,t,{p:[0,2.75,0],r:[0,0,Math.PI/2]})},ao=(i,t,e,n,s,a="#d6862f",r="#ffc766")=>i.turned([[.16,0],[.4,.14],[.44,.34],[.22,.52],[.18,.62],[.3,.7]].map(([o,l])=>[o*s,l*s]),12,a,{p:[t,e,n],up:r,smooth:!0,glow:.2}),Cl=(i,t,e,n,s,a,r=0)=>{i.box(s,s*.78,s*.86,a,{p:[t,e+s*.39,n],r:[0,r,0]});for(const o of[.1,.68])i.box(s*1.06,s*.1,s*.92,"#6b4026",{p:[t,e+s*o,n],r:[0,r,0]})},Uu=i=>{Cl(i,-.42,0,0,.92,"#b98a4a",.1),Cl(i,.5,0,.05,.86,"#a8733f",-.12),Cl(i,.02,.76,0,.9,"#c4954f",.2),ao(i,0,1.48,0,1.15);for(let t=0;t<9;t++)i.rock(.13,t%3?en:nn,{p:[Math.cos(t*2.4)*.18,2.32+t%3*.06,Math.sin(t*2.4)*.18],rough:0,glow:.4},0);return i},g_={low:i=>{const t=z();if(i===4){t.rock(.72,"#4d7a3a",{p:[0,.3,0],s:[1,.68,1.1],up:"#a3c65a",rough:.06,tint:.16}).cyl(.76,.8,.14,10,"#d9b86a",{p:[0,.16,0]}).ball(.2,"#b9a35a",{p:[0,.3,.92],s:[.9,.85,1.2]},9).ball(.035,"#17121a",{p:[-.12,.38,1.08]},5).ball(.035,"#17121a",{p:[.12,.38,1.08]},5);for(const[e,n]of Le(4,.72,.78))t.ball(.18,"#b9a35a",{p:[e,.1,n],s:[1,.7,1.2]},7);for(let e=0;e<7;e++)t.cyl(.14,.16,.05,6,"#2f5a30",{p:[Math.cos(e*1.05)*(e===6?0:.36),e===6?.79:.69,Math.sin(e*1.05)*(e===6?0:.38)],r:[Math.sin(e*1.05)*.5,0,-Math.cos(e*1.05)*.5]})}if(i===5&&(ao(t,-.5,0,0,1,"#c2603a","#e8936a"),ao(t,.46,0,.08,1.05,"#a84f30","#d97a50"),ao(t,0,0,.5,.8,"#d9743c","#f4a878")),i===6)for(const[e,n,s,a]of[[-.48,0,1,en],[.5,.05,.95,"#e8456b"],[0,.45,.8,nn]]){t.cyl(.42*s,.28*s,.42*s,10,"#b98a4a",{p:[e,.21*s,n],up:"#dcae68"});for(let r=0;r<9;r++){const o=.32*s*Math.sqrt((r+.4)/9);t.rock(.13,a,{p:[e+Math.cos(r*2.4)*o,.56*s-o*o*.6,n+Math.sin(r*2.4)*o],rough:0,glow:.4},0)}}if(i===7){t.ring(.4,.15,"#ff5a2a",{p:[-.42,.36,.1],r:[-.4,.2,0],glow:.2},Math.PI*2,16);for(let e=0;e<4;e++)t.box(.12,.34,.34,"#ffffff",{p:[-.42+Math.cos(e*1.57+.4)*.4,.36+Math.sin(e*1.57+.4)*.38,.1-Math.sin(e*1.57+.4)*.14],r:[-.4,0,e*1.57+.4],glow:.15});t.rock(.42,"#2b7fc4",{p:[.48,.38,0],s:[.9,1,.75],up:"#5fb0ec",rough:.03},2).box(.5,.26,.2,"#ffc93a",{p:[.48,.3,.32]}).cyl(.13,.13,.85,8,"#2f9a5a",{p:[.48,.76,0],r:[0,0,Math.PI/2]})}return t.done()},bar:i=>{const t=z();if(i===4){ta([-4.2,.34,0],[4.2,.34,0],0,18,(e,n)=>t.ball(.35-Math.max(0,n-14)*.035-Math.max(0,2-n)*.02,n%3?"#e2b534":"#4c7a2c",{p:[e[0],.33,Math.sin(n*.8)*.28],s:[1,.95,1],up:n%3?"#f7dc7a":"#7fae44"},9)),t.ball(.42,"#e2b534",{p:[-4.35,.42,.25],s:[1.25,.7,1],up:"#f7dc7a"},10);for(const e of[.02,.5])t.ball(.07,"#17121a",{p:[-4.6,.62,e]},6)}if(i===5){for(const e of[-3.6,-1.2,1.2,3.6])t.box(.7,.36,.6,"#b5614a",{p:[e,.18,0]});t.box(8.3,.34,.5,"#5a3222",{p:[0,.54,0]});for(let e=0;e<9;e++)t.box(.32,.32,.54,"#d9a441",{p:[-3.8+e*.95,.54,0],r:[0,0,.785],s:[.7,.7,1],glow:.15})}if(i===6){for(let e=0;e<8;e++)t.box(1,.58,.62,e%2?"#cfc4ae":"#b9ad96",{p:[-3.55+e*1.02,.29,0],rough:.03,tint:.05});Pn(t,[-4,.62,.34],[0,.62,.34],.28,18,.1),Pn(t,[0,.62,.34],[4,.62,.34],.28,18,.1)}return i===7&&t.put(ka("#1f73c4","#ffc93a").done(),{r:[0,Math.PI/2,0],s:[1.15,.8,1.75],p:[0,.18,0]}),t.done()},high:i=>{const t=z(),e=i-4;for(const n of[-1.2,1.2])t.cyl(.1,.13,2.9,6,Rl[e],{p:[n,1.45,0]});if(t.cyl(.11,.11,2.9,6,Rl[e],{p:[0,2.72,0],r:[0,0,Math.PI/2]}),Mo(t,-1.08,1.08,...lf[e]),i===4)for(const n of[-1.1,0,1.1])t.rock(.2,"#ff5d8f",{p:[n,2.78,.1],up:"#ffc0d6",glow:.3},0);return t.done()},beam:i=>{const t=z();if(i===4){t.cyl(.5,.62,9.6,9,"#5f5138",{p:[0,2.15,0],r:[0,0,Math.PI/2-.03],rough:.08,cap:"#77a94c",capAt:.4,tint:.1});for(const e of[-4.9,4.9])t.cyl(.6,1,3,8,"#5f5138",{p:[e,1.4,0],rough:.09,cap:"#77a94c"});for(let e=0;e<16;e++)t.cone(.17,.5+e%3*.14,4,"#3f8a44",{p:[-3.9+e*.52,1.42,.18*(e%2*2-1)],r:[Math.PI,0,0],up:"#8fd05a"});for(let e=0;e<5;e++)t.rock(.24,"#ff5d8f",{p:[-3.3+e*1.65,1.75,.5],up:"#ffc0d6",glow:.35},0)}else m_(t,Rl[i-4]),Mo(t,-4.2,4.2,...lf[i-4]),Pn(t,[-4.4,3.1,.15],[4.4,3.1,.15],.3,30,.12);if(i===6)for(let e=0;e<7;e++)t.turned([[.04,.3],[.13,.24],[.17,.05],[.25,0]],9,"#d98a1f",{p:[-3.6+e*1.2,2.72,.24],up:"#ffe08a",glow:.4});return t.done()},block:i=>{const t=z();if(i===4)for(const[e,n,s,a]of[[0,0,.72,2.7],[.55,.15,.42,1.7],[-.52,.1,.46,1.9],[.1,.42,.36,1.15],[-.15,-.35,.4,2.1]])t.cone(s,a,7,"#b5703f",{p:[e,a/2,n],rough:.12,up:"#dc9c62",tint:.1});if(i===5&&Uu(t),i===6)for(const[e,n,s,a,r,o]of[[-.44,0,0,1,en,.12],[.46,.04,0,.98,nn,-.1],[0,0,.72,1.02,"#e8456b",.05],[.04,0,1.46,.86,en,-.06]]){t.cyl(.47*a,.35*a,.58*a,11,"#a8743c",{p:[e,s+.29*a,n],r:[0,o,0],up:"#d9a860"}).ring(.47*a,.05,"#e0b26a",{p:[e,s+.56*a,n],r:[Math.PI/2,0,0]},Math.PI*2,12);for(let l=0;l<9;l++){const c=l*.7+o,h=l>6?.1:.3*a;ni(t,.16*a,r,[e+Math.cos(c)*h,s+(l>6?.72:.62)*a,n+Math.sin(c)*h],.45,l)}}if(i===7){for(const[e,n,s]of[[-.62,"#e8452f","#ff8a6a"],[0,"#ffb01e","#ffe08a"],[.62,"#2b9ad6","#8fd4f8"]])t.ball(1,n,{p:[e,1.45,0],s:[.29,1.45,.3],up:s},12).ball(.3,"#2a2a34",{p:[e,1.5,.22],s:[.6,1.2,.5]},9);t.box(2,.13,.2,"#8a5a38",{p:[0,.75,.32]}).box(2,.13,.2,"#8a5a38",{p:[0,2.15,.28]}).box(2,.22,1,"#8a5a38",{p:[0,.1,0]})}return t.done()},roll:i=>{const t=z(),e={r:[0,0,Math.PI/2]};if(i===4){t.ball(.7,"#8fa83c",{s:[1.15,1,1],up:"#c3d45c"},12);for(let n=0;n<26;n++){const s=1-n/25*2,a=Math.sqrt(1-s*s),r=n*2.4;t.cone(.1,.18,4,"#6d8a2e",{p:[Math.cos(r)*a*.82,s*.72,Math.sin(r)*a*.72],r:[Math.sin(r)*Math.acos(s),0,-Math.cos(r)*Math.acos(s)]})}}if(i===5||i===6){const n=i===5?"#c2352f":"#d9741c";t.cyl(.7,.7,1.15,14,n,{...e,tint:.05});for(const s of[-.6,.6])t.cyl(.71,.71,.1,14,"#fff0d2",{...e,p:[s,0,0],glow:.1}).cyl(.3,.3,.12,10,"#2c1a14",{...e,p:[s,0,0]});for(const[s,a,r]of Le(12,.72))t.box(1.15,.05,.05,"#ffd873",{p:[0,s,a],r:[r,0,0],glow:.3})}return i===7&&t.ball(.74,"#ff6a2a",{up:"#ff9a5a",glow:.1},14).cyl(.75,.75,.34,16,"#ffffff",{...e,glow:.1}).cyl(.16,.16,1.62,8,"#3a3a44",e),t.done()},yak:i=>(i===4?d_:i===5?ku:i===6?Nu:p_)()},x_={palm:Z3,banana:J3,frond:Q3,elephant:j3,vinegate:t_,shrub:e_,chortens:n_,mani:i_,wheels:s_,monkeys:a_,pigeons:o_,deer:l_,bougain:c_,jaca:h_,lampboat:f_,lilies:u_,balloon0:()=>sf("#ff5d7d","#fff1d6"),balloon1:()=>sf("#3f8fe0","#ffd45c")},Pl=(i=!1,t=0)=>{const e=z().cyl(.16,.28,1.6,6,"#5b3b26",{p:[0,.8,0]}),n=4;for(let s=0;s<n;s++){const a=1.9-s*.4,r=2.1-s*.2;e.cone(a,r,8,i?"#2f6b62":["#1f6b3f","#2a7a3e"][t],{p:[0,2+s*1.25,0],r:[0,s*.8,0],up:i?"#4d8c80":["#4f9a48","#6fae4a"][t],rough:.13,sway:.006,...i?{cap:"#f4faff",capAt:.42}:{}})}return e.done()},Ll=i=>{const t=[["#d92b55","#ff6b8f"],["#e84f86","#ffa0bf"],["#c81f3f","#f4516a"]][i],e=z().cyl(.13,.26,1.7,6,"#6a4630",{p:[0,.8,0],r:[0,0,.08]}).cyl(.08,.14,1.3,5,"#6a4630",{p:[.45,1.9,0],r:[0,0,-.7]}).cyl(.08,.14,1.3,5,"#6a4630",{p:[-.45,1.8,.2],r:[.2,0,.7]});return[[0,2.9,0,1.25],[1.05,2.5,.2,.92],[-1.05,2.4,.3,.95],[.2,2.45,-.95,.9],[-.2,2.3,1,.85],[.35,3.65,.1,.78]].forEach(([s,a,r,o],l)=>{e.rock(o*.96,"#2f7040",{p:[s,a-.18,r],up:"#4f9446",rough:.1,sway:.008},0),e.rock(o,t[0],{p:[s,a+.12,r],up:t[1],s:[1.02,.86,1.02],rough:.17,sway:.008,r:[l,l*1.7,0],tint:.12,glow:.1})}),e.done()},Il=(i,t,e)=>z().rock(1,i,{s:[1.2,.8,1],p:[0,.35,0],r:[e,e*2,0],cap:t,rough:.2,tint:.1}).rock(.5,i,{p:[1.05,.15,.4],r:[e*2,1,0],cap:t,rough:.1}).done(),b_=()=>{const i=z();for(let t=0;t<6;t++){const e=t*2.4,n=Math.cos(e)*.55,s=Math.sin(e)*.55,a=5+t%3*.9,r=.1+t%2*.05;for(let o=0;o<4;o++)i.cyl(.075,.085,a/4-.03,6,o%2?"#8fb84e":"#7aa843",{p:[n+Math.cos(e)*r*o*.9,a/4*(o+.5),s+Math.sin(e)*r*o*.9],r:[Math.sin(e)*r,0,-Math.cos(e)*r],sway:.012});for(let o=0;o<7;o++){const l=o*1.9+t,c=a*(.45+o*.085);i.cone(.13,1.1,3,"#5c9a3c",{p:[n*1.7+Math.cos(l)*.5,c,s*1.7+Math.sin(l)*.5],r:[Math.sin(l)*1.9,0,-Math.cos(l)*1.9],up:"#a8d062",sway:.014})}}return i.done()},cf=(i,t,e=7,n=.75)=>{const s=z();for(let a=0;a<e;a++){const r=a*2.4,o=.1+a%3*.12;s.cone(.07,n*(.7+a%3*.22),3,i,{p:[Math.cos(r)*o,n*.36,Math.sin(r)*o],r:[Math.sin(r)*.35,r,-Math.cos(r)*.35],up:t,sway:.09})}return s.done()},hf=(i,t,e=0)=>{const n=z().rock(.6,i,{p:[0,.35,0],s:[1.15,.8,1.1],rough:.12,up:"#5fa348"}).rock(.42,i,{p:[.55,.25,.25],rough:.05},0);for(let s=0;s<12;s++){const a=s*2.4,r=.62*Math.sqrt((s+.6)/12);ni(n,.14,t[s%t.length],[Math.cos(a)*r*1.1,.82-r*r*.75,Math.sin(a)*r],e,s)}return n.done()},__=(i,t)=>{const e=z().cyl(.22,.42,2.4,7,"#6d4c33",{p:[0,1.2,0]}).cyl(.1,.18,1.5,5,"#6d4c33",{p:[.6,2.6,0],r:[0,0,-.7]});return[[0,4.1,0,1.7],[1.4,3.5,.3,1.15],[-1.3,3.6,-.2,1.25],[.2,3.5,1.3,1.1],[0,3.6,-1.3,1.1],[.4,5.1,.1,1.05]].forEach(([n,s,a,r],o)=>e.rock(r*(o>2?1.12:1),i,{p:[n,s,a],up:t,rough:o>2?.05:.17,r:[o,o*2,0],s:[1,.85,1],sway:.005,tint:.09},o>2?0:1)),e.done()},ff=i=>{const n=["#b5532c","#c26a35"][i],s=z();s.box(5.2+1,.4,4+1.4,"#8d6a4a",{p:[0,.1,0]}).box(5.2,1.7,4,n,{p:[0,1.1,0]}).box(5.2,1.6,4,"#f5e6c8",{p:[0,2.7,0]}),s.prism(6,1.9,5.2+1.3,"#d29a45",{p:[0,3.45,0],r:[0,Math.PI/2,0],up:"#eec06a",tint:.1}).box(5.2+1.4,.16,.2,"#a87430",{p:[0,5.32,0]});for(const a of[4/2+.03,-4/2-.03]){s.box(.95,1.5,.1,Sl,{p:[-.9,.95,a]}).box(1.15,.12,.16,"#3f7f9a",{p:[-.9,1.75,a]});for(const r of[-1.5,0,1.5])s.box(.8,.75,.1,"#3f7f9a",{p:[r,2.75,a]}).box(.6,.55,.12,Sl,{p:[r,2.75,a]});s.box(.8,.7,.1,"#3f7f9a",{p:[1.2,1.25,a]}).box(.6,.5,.12,Sl,{p:[1.2,1.25,a]});for(let r=0;r<9;r++)s.cone(.09,.42,5,"#ffc02e",{p:[-2+r*.5,3.35,a*1.17],r:[Math.PI,0,0],sway:.004})}return s.done()},Fu=()=>z().cyl(.95,1.1,1.3,11,"#d9a23c",{p:[0,.65,0],up:"#ecc063",rough:.08,tint:.12}).cone(1.35,1.5,11,"#e0ad45",{p:[0,1.95,0],up:"#f8d680",rough:.09,tint:.12}).cyl(.05,.05,1,5,lc,{p:[0,2.8,0]}).done(),M_=()=>{const i=z();for(const[t,e]of[[-1.7,1.5],[1.7,1.5],[-1.7,-1.5],[1.7,-1.5]]){const n=Math.hypot(t,7.4,e);i.cyl(.07,.11,n,6,"#9db04c",{p:[t/2,3.7,e/2],r:[-Math.atan2(e,7.4),0,Math.atan2(t,7.4)]})}return i.box(.05,5.4,.05,"#c9b48a",{p:[-.35,4.4,0]}).box(.05,5.4,.05,"#c9b48a",{p:[.35,4.4,0]}).box(1,.08,.35,lc,{p:[0,1.7,0]}),Pn(i,[-.9,6.2,.75],[.9,6.2,.75],.5,8),i.done()},v_=()=>{const i=z();return[.62,.5,.4,.3,.2].forEach((t,e)=>i.rock(t,["#8b93a3","#a3a9b5","#7e8797"][e%3],{p:[e%2*.08,.2+e*.42-e*e*.02,0],s:[1.15,.55,1.05],r:[0,e*2,0],rough:.05})),i.done()},w_=()=>{const i=z().box(4,.7,4,"#f3f1ec",{p:[0,.3,0]}).box(3.2,.6,3.2,"#fbfaf6",{p:[0,.95,0]}).box(2.5,.5,2.5,"#f3f1ec",{p:[0,1.5,0]});i.ball(1.2,"#fffdf8",{p:[0,2.2,0],s:[1,.85,1]},18).box(.85,.7,.85,"#f0b93a",{p:[0,3.4,0],glow:.2}).cone(.42,1.9,10,"#f0b93a",{p:[0,4.7,0],glow:.2}).ball(.15,"#ffe28a",{p:[0,5.75,0],glow:.4},8);for(const[t,e]of Le(4,4.2,Math.PI/4))Mn(i,[0,5.5,0],[t,.7,e],.5,10,.3);return i.done()},y_=()=>{const i=z();for(const t of[-6.4,6.4])i.cyl(.07,.11,6.4,6,"#8a5a38",{p:[t,2.7,0]}).ball(.13,"#f0b93a",{p:[t,5.95,0]},8);return Mn(i,[-6.4,5.75,0],[6.4,5.75,0],.75,20,.5),i.done()},es=(i,t=!1)=>{const e=[5.4,4.6,6,5,5.6][i],n=4.6,s=[3,4,2,3,3][i],a=["#a8452f","#8f3b2c","#b55a3a","#efe2c8","#c4704e"][i],r=2.5,o=z();o.box(e+.5,.3,n+.5,"#77605a",{p:[0,.1,0]});for(let c=0;c<s;c++){const h=.25+c*r;o.box(e,r,n,a,{p:[0,h+r/2,0],tint:.03}).box(e+.18,.16,n+.18,"#5a2f22",{p:[0,h+r,0]});for(const u of t?[n/2,-n/2]:[n/2])for(let f=0;f<3;f++){const d=(f-1)*(e/3.1),p=(f*7+c*5+i*3)%4!==0,g=u>0?.05:-.05;if(t){o.box(1.15,1.35,.1,"#3b2015",{p:[d,h+1.35,u]}).box(.85,1.05,.16,p?"#ffb44d":"#2c1c22",{p:[d,h+1.35,u+g*.5],glow:p?1:0});continue}if(c===0&&f===1){o.box(1.15,1.9,.12,"#3b2015",{p:[d,h+.95,u+g]}).box(.85,1.65,.16,"#ffb44d",{p:[d,h+.85,u+g],glow:.9}).box(.08,1.7,.2,"#3b2015",{p:[d,h+.85,u+g]});continue}o.box(1.1,1.3,.14,"#3b2015",{p:[d,h+1.35,u+g]}).box(.8,1,.18,p?"#ffb44d":"#2c1c22",{p:[d,h+1.35,u+g],glow:p?1:0}),o.box(.07,1,.22,"#3b2015",{p:[d,h+1.35,u+g]}).box(.8,.07,.22,"#3b2015",{p:[d,h+1.35,u+g]}).box(1.4,.1,.3,"#5a3323",{p:[d,h+.65,u+g*2]})}}const l=.25+s*r;return o.prism(n+2.2,1.6,e+1.4,"#7a3b2e",{p:[0,l-.05,0],r:[0,Math.PI/2,0],up:"#a4553d",tint:.09}),t||Pn(o,[-e/2,l-.3,n/2+.35],[e/2,l-.3,n/2+.35],.45,16,.12),o.done()},S_=()=>{const i=z();return[6.6,5.6,4.6].forEach((t,e)=>i.box(t,.5,t,["#8a4a38","#9a5540","#8a4a38"][e],{p:[0,.25+e*.5,0]})),[[3,3.3,6.4],[2.2,2.4,4.8],[1.4,1.8,3.3]].forEach(([t,e,n],s)=>{const a=[1.5,5.5,8.7][s];i.box(t,e,t,"#8f3b2c",{p:[0,a+e/2,0]});for(const[r,o]of[[0,1],[0,-1],[1,0],[-1,0]])i.box(r?.1:t*.5,e*.55,o?.1:t*.5,"#ffb44d",{p:[r*t/2,a+e*.42,o*t/2],glow:1});i.add(Io(),"#6e3329",{p:[0,a+e+.55,0],s:[n/2,1.25,n/2],up:s===2?"#e9ab35":"#a4553d",r:[0,Math.PI/4,0]}).box(n*.98,.1,n*.98,"#e0a436",{p:[0,a+e-.06,0],glow:.35})}),i.cone(.22,1.5,8,"#f3bf45",{p:[0,12.3,0],glow:.5}).ball(.26,"#ffd76a",{p:[0,11.7,0],glow:.5},10),i.done()},E_=()=>{const i=z().cyl(.06,.1,3.4,6,"#2f2438",{p:[0,1.7,0]}).box(.7,.06,.06,"#2f2438",{p:[.3,3.35,0]});return i.cyl(.2,.15,.42,6,"#ffc35a",{p:[.6,3,0],glow:1.5}).cone(.27,.2,6,"#8a2f3a",{p:[.6,3.3,0]}),i.done()},T_=()=>{const i=z();for(let t=0;t<3;t++){const e=-1.33+t*1.33;i.cyl(.17,.09,.12,8,"#b5562f",{p:[0,.07,e]}).cone(.065,.24,6,"#ffd257",{p:[0,.25,e],glow:2.2,sway:.03})}return i.done()},A_=()=>{const i=z();for(const t of[-6,6])i.cyl(.06,.09,6.4,6,"#2f2438",{p:[t,2.8,0]});return Pn(i,[-6,5.9,0],[6,5.9,0],.9,44,.13),Wa(i,[-6,5.4,.1],[6,5.4,.1],.7,.02,"#2f2438",10),ta([-6,5.4,.1],[6,5.4,.1],.7,14,(t,e)=>ni(i,.1,["#ffd257","#ff7f6b","#7fd6ff","#ffb0e0"][e%4],[t[0],t[1]-.12,t[2]],1.6)),i.done()},R_=()=>{const i=z().box(2.6,.9,1.1,"#6b4026",{p:[0,.45,0]});for(const[t,e]of[[-1.25,.5],[1.25,.5],[-1.25,-.5],[1.25,-.5]])i.box(.08,2.3,.08,"#4a2a18",{p:[t,1.15,e]});for(let t=0;t<6;t++)i.box(.45,.08,1.7,t%2?"#f7ead2":"#d2433f",{p:[-1.12+t*.45,2.35,.1],r:[.16,0,0],glow:.15});for(let t=0;t<3;t++){i.cyl(.34,.26,.25,9,"#b98a4a",{p:[-.85+t*.85,1.02,0]});for(let e=0;e<7;e++)i.rock(.12,[en,nn,"#e8456b"][t],{p:[-.85+t*.85+Math.cos(e*2.4)*.17,1.2,Math.sin(e*2.4)*.17],rough:0,glow:.35},0)}return i.done()},C_=()=>z().cyl(.42,.3,.85,8,"#ffa94a",{up:"#ff7a3c",glow:1.5}).ball(.42,"#ff8a42",{p:[0,.42,0],s:[1,.35,1],glow:1.4},8).done(),P_=()=>{const i=z();for(const[t,e,n]of Le(8,.55))i.rock(.16,"#8d8a8a",{p:[t,.08,e],r:[n,n,0]},0);for(let t=0;t<3;t++)i.cyl(.07,.07,.9,5,lc,{p:[0,.14,0],r:[Math.PI/2-.2,t*1.05,0]});return i.cone(.24,.8,6,"#ff7a1c",{p:[0,.5,0],glow:2,sway:.12}).cone(.14,.55,6,"#ffe07a",{p:[.03,.42,.05],glow:2.4,sway:.14}),i.done()},L_=()=>{const i=z().cyl(.42,.27,.62,10,"#c08a45",{p:[0,.31,0],up:"#dcae68",tint:.14}).ring(.42,.04,"#9b6b31",{p:[0,.62,0],r:[Math.PI/2,0,0]});for(let t=0;t<15;t++){const e=.34*Math.sqrt((t+.4)/15),n=t*2.4;i.rock(.14,t%3?en:nn,{p:[Math.cos(n)*e,.78-e*e,Math.sin(n)*e],rough:0,r:[t,t,0],glow:.2},0)}return i.done()},ea=[["#dccdb0","#7a6a50","#fffaf0"],["#aab0c8","#5d6180","#ffffff"],["#54658a","#33415f","#ffd24a"],["#e0b98c","#6d4638","#fff0c8"],["#dcc99a","#5f5a3c","#fffaf0"],["#dfe6ee","#7d6a72","#ffffff"],["#e2deff","#4a4384","#8ff0ff"],["#f0d8b4","#8f6f50","#ffffff"],["#c3c7b4","#3f5450","#fff3b8"],["#9094c2","#4a4c70","#fffaf0"],["#3f5288","#263560","#8ff5dc"],["#5c7f9c","#3a566e","#ffffff"],["#e8d6a6","#6f6a40","#fffaf0"],["#eec6b4","#6b3a5c","#ffe9a8"],["#f4dcb4","#5a4038","#ffc24a"],["#f2e3cd","#7a6a9a","#ffd65c"]],ro=(i,t)=>`#${new Nt(i).offsetHSL(0,0,t).getHexString()}`,uc=ea.map(([i])=>[i,ro(i,.035),ro(i,-.035),ro(i,.015)]),I_=ea.map(i=>i[1]),D_=i=>{const t=z();for(const e of[-3.98,3.98])for(let n=0;n<2;n++)t.box(.3,.2,1.93,ea[i][2],{p:[e,.02,-1+n*2],glow:.32,tint:.02});return t.done(!0)},k_=(i,t)=>{const e=i%8,n=z(),s=2.62,a=4,r=[3,3,3,5,3,3,4,2][e],o=2;n.box(s,.5,a,I_[i],{p:[0,-.31,0]});let l=t*7;for(let c=0;c<r;c++){const h=e===3?c%2*.5:0,u=[0];for(let f=1;f<o;f++)u.push(f/o+(e===3?c%2?.16:-.16:((l=(l*13+7)%31)/31-.5)*.3));u.push(1);for(let f=0;f<o;f++){const d=u[f]*s-s/2,p=u[f+1]*s-s/2,g=e===1?.025:.06;l=(l*13+11)%97;const m=p-d-g,x=a/r-g,M=(l%5-2)*.008;n.box(m,.12,x,uc[i][l%4],{p:[(d+p)/2+h*.02,-.06+M,-a/2+(c+.5)*(a/r)],r:[0,e===3||e===1?0:(l%7-3)*.012,0],tint:.03})}}return n.done(!0)},N_=()=>{const i=z();for(let t=0;t<7;t++)i.box(2.6,.12,.47,["#9a6b40","#86592f","#ab7a4b"][t*5%3],{p:[0,-.06,-1.72+t*.573],r:[0,(t%3-1)*.02,0]});for(const t of[-1,1])i.box(.12,.14,4,"#5f3d22",{p:[t,-.2,0]});return i.done(!0)},U_=()=>{const i=z();for(let t=0;t<9;t++)i.box(2.35,.1,.27,t%2?"#aeb8c4":"#c3ccd6",{p:[0,-.05,-1.78+t*.445],glow:.08});for(const t of[-1.05,0,1.05])i.box(.1,.14,4,"#6b7686",{p:[t,-.14,0]});for(const t of[-1.2,1.2])i.box(.12,.1,4,"#ffd24a",{p:[t,.02,0],glow:.25});return i.done(!0)},F_=()=>{const i=z();for(const t of[-4.1,4.1]){for(const e of[-1.5,-.5,.5,1.5])i.cyl(.03,.03,1.75,4,"#8a93a3",{p:[t,.8,e]});i.cyl(.075,.075,4,6,"#5f6a7a",{p:[t,1.65,0],r:[Math.PI/2,0,0]}).cyl(.045,.045,4,5,"#5f6a7a",{p:[t,.8,0],r:[Math.PI/2,0,0]}).cyl(.09,.09,4,6,"#5f6a7a",{p:[t,-.12,0],r:[Math.PI/2,0,0]}),Mn(i,[t,1.6,-2],[t,1.6,2],.1,7,.34)}return i.done()},O_=i=>{const t=z(),e=ea[i];t.box(2.62,.4,4,ro(e[0],.05),{p:[0,-.2,0],tint:0});for(const n of[-1,1])t.flat([[0,.02,-.9],[n*.8,.02,-.2],[n*.8,.02,.35],[0,.02,-.35]],e[2],{glow:.4,tint:0});for(const n of[-1.27,1.27])t.box(.06,.02,4,e[1],{p:[n,.01,0]});return t.done(!0)},z_=i=>{const t=z(),e=ea[i];for(const n of[-1,1])t.cyl(.36,.36,4,10,e[2],{p:[n*4.22,.3,0],r:[Math.PI/2,0,0],glow:.3,smooth:!0}).box(.5,.6,4,e[1],{p:[n*4.2,0,0]});return t.done()},B_=5.35,G_=i=>{const t=Du[i-4],e=t?.[0]??["#a5a596","#c0683a","#a9b6cc","#a04a36"][i],n=t?.[1]??["#6b4a2f","#7a4a26","#5a6a86","#3b2015"][i],s=z(),a="#e3a02c",r="#ffd97a";[[3.4,.5],[2.6,.5],[1.9,.5]].forEach(([o,l],c)=>s.cyl(o,o+.12,l,8,c%2?n:e,{p:[0,.25+c*.5,0],tint:.05})),s.cyl(.62,.85,1.1,8,e,{p:[0,2,0]}).turned([[.5,2.5],[.62,2.75],[.3,3.05],[.24,3.5],[.42,3.75],[.24,3.95],[.3,4.2]],14,a,{up:r,smooth:!0,glow:.25}),s.turned([[.3,4.15],[1.05,4.4],[1.75,4.95],[1.85,5.2],[1.62,5.18],[1.1,4.85],[0,4.78]],20,a,{up:r,smooth:!0,glow:.3}).cyl(1.5,1.4,.06,18,"#6a3410",{p:[0,5,0]}).cyl(.07,.09,.5,6,"#3a2618",{p:[0,5.2,0]});for(const[o,l,c]of Le(5,1.82,.3))s.cone(.22,.42,4,r,{p:[o,5.2,l],r:[0,-c,-Math.PI/2],glow:.35});for(let o=0;o<26;o++){const l=o/26*Math.PI*2;ni(s,.15,o%3?en:nn,[Math.cos(l)*.98,2.62+Math.sin(l*5)*.09,Math.sin(l)*.98],.5,o)}for(const[o,l]of Le(8,3,Math.PI/8))s.cyl(.2,.11,.14,8,"#b5562f",{p:[o,.58,l]}).cone(.07,.26,6,"#ffd257",{p:[o,.78,l],glow:2});return s.done()},H_=i=>{const t=z(),e=ea[i];t.cyl(8.6,8.6,.3,28,e[2],{p:[0,-.1,0],glow:.25,tint:0}).cyl(8.2,8.2,.32,28,e[1],{p:[0,-.1,0],tint:0});for(const[n,s,a]of[[7.1,26,0],[5.2,19,1],[3.7,13,2]])for(const[r,o,l]of Le(s,n))t.box(1.62-a*.05,.12,n===7.1?1.95:1.4,uc[i][(Math.round(l*9)+a)%4],{p:[r,.02,o],r:[0,Math.PI/2-l,0],tint:.03});return t.done(!0)},V_=()=>{const i=z();for(const t of[-4.05,4.05])i.cyl(.08,.1,1.7,6,"#6e4627",{p:[t,.55,-2]}),Wa(i,[t,1.3,-2],[t,1.3,2],.18,.055,"#b4935f",5),Wa(i,[t,.7,-2],[t,.7,2],.12,.04,"#b4935f",4);return Mn(i,[-4.08,1.22,-2],[-4.08,1.22,2],.18,6,.3),Mn(i,[4.08,1.22,-2],[4.08,1.22,2],.18,6,.3),i.done()},W_=i=>{const t=z(),e=[["#8f8f7a","#7da05a"],["#9a8f88","#c9bda8"],["#8f8378","#f2f8ff"],["#7d6a72","#9b8790"],...$3][i];for(const n of[-4.12,4.12])for(let s=0;s<3;s++)t.rock(.24,e[0],{p:[n+(s%2-.5)*.08,0,-1.35+s*1.33],s:[.9,.75,1.5+s%2*.5],cap:e[1],r:[0,s,0],rough:.05},0);return t.done(!0)},uf=i=>{const t=z();for(const e of[-1.5,1.5])t.cyl(.11,.14,3.2,6,"#5a3a22",{p:[e,1.6,0]});t.box(4.2,1.7,.2,"#8a5a32",{p:[0,2.6,0]}).box(4.4,.14,.28,"#5a3a22",{p:[0,3.48,0]}).box(4.4,.14,.28,"#5a3a22",{p:[0,1.72,0]});for(const e of[.12,-.12])for(let n=0;n<3;n++){const s=(n-1)*1.15*i;t.flat([[s-.32*i,3.2,e],[s+.06*i,3.2,e],[s+.46*i,2.6,e],[s+.06*i,2,e],[s-.32*i,2,e],[s+.08*i,2.6,e]].map(a=>a).slice(0,3).concat([[s+.08*i,2.6,e]]),"#ffc23d",{glow:1.1}),t.flat([[s+.08*i,2.6,e],[s+.46*i,2.6,e],[s+.06*i,2,e],[s-.32*i,2,e]],"#ffc23d",{glow:1.1})}return Pn(t,[-2.1,3.5,.2],[2.1,3.5,.2],.35,14,.12),t.done()},X_=i=>{const t=z(),e=i%8;for(let n=0;n<6;n++)for(let s=0;s<2;s++)t.box(1.4,.48,.65,uc[i][(n*3+s)%4],{p:[-3.6+n*1.44+(s?.1:-.1),.22+s*.48,0],rough:.03,...e===2?{cap:"#f2f8ff"}:e===0||e===4?{cap:"#7da05a"}:{}});return t.done()},q_=i=>{const t=Du[i-4],e=t?.[0]??["#efe9da","#b5532c","#f2ede2","#8f3b2c"][i],n=t?.[1]??["#b8402c","#4a2c20","#b0452f","#3b2015"][i],s=z();for(const a of[-5.3,5.3]){s.box(1.7,.8,1.7,e,{p:[a,.2,0]}).box(1.2,7.2,1.2,e,{p:[a,4,0],tint:.05}).box(1.6,.3,1.6,n,{p:[a,7.6,0]});for(let r=0;r<3;r++)s.box(1.3,.12,1.3,n,{p:[a,1.8+r*1.9,0]})}return s.box(12.6,.7,1.3,n,{p:[0,8.05,0]}).prism(2.8,1.2,14,t?.[2]??["#e0a42e","#8d969f","#6a5a52","#a4553d"][i],{p:[0,8.4,0],r:[0,Math.PI/2,0]}).ball(.35,"#f3bf45",{p:[0,9.8,0],glow:.6},10),Pn(s,[-4.6,7.6,.7],[0,7.6,.7],1.1,22,.17),Pn(s,[0,7.6,.7],[4.6,7.6,.7],1.1,22,.17),s.done()},Y_={low:i=>{const t=z();if(i===0&&t.cyl(.62,.78,.72,9,"#7a5236",{p:[0,.36,0],rough:.05,cap:"#e3bd86"}).cyl(.4,.4,.02,9,"#c4935a",{p:[0,.75,0]}).cone(.2,.18,8,"#e5483f",{p:[.72,.42,.4]}).cyl(.06,.07,.36,6,"#fff1dc",{p:[.72,.18,.4]}).cone(.15,.14,8,"#e5483f",{p:[-.7,.3,.45]}).cyl(.045,.05,.25,6,"#fff1dc",{p:[-.7,.12,.45]}),i===1&&[[-.5,.36,0,.42],[.42,.38,.05,.45],[-.02,.28,.42,.3]].forEach(([e,n,s,a],r)=>{for(let o=0;o<6;o++)t.ball(a*.64,["#f08a24","#e87817"][o%2],{p:[e+Math.cos(o*1.047)*a*.48,n,s+Math.sin(o*1.047)*a*.48],s:[.86,1,.86]},7);t.cyl(.04,.06,.2,5,"#5c7d3c",{p:[e,n+a*.68,s],r:[0,0,.3-r*.2]})}),i===2&&t.rock(.62,"#7fc0ea",{p:[-.2,.32,0],up:"#dff4ff",glow:.15,rough:.1},0).rock(.45,"#8fcbef",{p:[.55,.24,.1],up:"#eefaff",glow:.15,r:[1,2,0]},0).rock(.3,"#a9d9f5",{p:[0,.2,.5],r:[2,1,0],glow:.15},0),i===3)for(const[e,n,s]of[[-.5,0,0],[.5,.05,1],[0,.35,2]]){t.turned([[.2,0],[.38,.14],[.4,.32],[.2,.5],[.27,.6]],10,"#d6862f",{p:[e,0,n],up:"#f4b85a",smooth:!0,glow:.25});for(let a=0;a<5;a++)t.rock(.11,[en,nn,"#e8456b"][s],{p:[e+Math.cos(a*1.26)*.13,.66,n+Math.sin(a*1.26)*.13],rough:0,glow:.5},0)}return t.done()},bar:i=>{const t=z();if(i===0){t.cyl(.4,.44,8.2,9,"#75502f",{p:[0,.4,0],r:[0,0,Math.PI/2],rough:.05,cap:"#6d9a4a",capAt:.75,tint:.1});for(const e of[-4.12,4.12])t.cyl(.36,.36,.04,9,"#e0b67c",{p:[e,.4,0],r:[0,0,Math.PI/2]});t.cyl(.08,.13,.6,5,"#75502f",{p:[1.6,.8,.1],r:[.3,0,-.5]})}if(i===1){for(let e=0;e<5;e++)for(const n of[-.5,.5])t.cyl(.05,.06,1.15,6,"#b9a24c",{p:[-3.8+e*1.9,.45,0],r:[n,0,0]});for(const e of[.42,.74])t.cyl(.075,.075,8.2,7,"#d3bd62",{p:[0,e,0],r:[0,0,Math.PI/2]});Pn(t,[-4,.74,.12],[0,.74,.12],.25,16,.1),Pn(t,[0,.74,.12],[4,.74,.12],.25,16,.1)}if(i===2)for(let e=0;e<8;e++)t.rock(.62,e%2?"#8ccaf0":"#a8daf6",{p:[-3.7+e*1.05,.26,0],s:[1,.85,.75],cap:"#f6fbff",r:[0,e,0],rough:.1,glow:.12});if(i===3){for(let e=0;e<8;e++)for(let n=0;n<2;n++)t.box(.98,.3,.55,["#a34e3b","#ad5642","#994636","#b26049"][(e+n)%4],{p:[-3.55+e*1.02+(n?.12:-.12),.16+n*.31,0]});t.box(8.3,.1,.7,"#5a2f22",{p:[0,.67,0]});for(let e=0;e<6;e++)t.cyl(.13,.07,.08,7,"#d9743c",{p:[-3.4+e*1.36,.75,0]}).cone(.05,.17,5,"#ffd257",{p:[-3.4+e*1.36,.86,0],glow:2.2})}return t.done()},high:i=>{const t=z(),e=[["#c2352f","#f4e6cc"],["#e07b1f","#fff0cf"],["#2f6fca","#f4f8ff"],["#b3264a","#ffd9a0"]][i];for(const n of[-1.2,1.2])t.cyl(.09,.12,2.9,6,["#6b4a2f","#b9a24c","#5f4a3a","#3b2015"][i],{p:[n,1.45,0]});return t.cyl(.1,.1,2.9,6,["#6b4a2f","#b9a24c","#5f4a3a","#3b2015"][i],{p:[0,2.72,0],r:[0,0,Math.PI/2]}),Mo(t,-1.08,1.08,e[0],e[1]),t.done()},beam:i=>{const t=z();if(i===0){t.cyl(.55,.66,9.6,9,"#6d4a2c",{p:[0,1.88,0],r:[0,0,Math.PI/2+.03],rough:.07,cap:"#6d9a4a",capAt:.6,tint:.1}).rock(1.15,"#8f8f7a",{p:[-4.9,.6,0],cap:"#7da05a"}).rock(1.15,"#8f8f7a",{p:[4.9,.6,0],cap:"#7da05a"});for(let e=0;e<15;e++)t.cone(.16,.42+e%3*.12,4,"#4f8a3c",{p:[-3.8+e*.54,1.32,.16*(e%2*2-1)],r:[Math.PI,0,0],up:"#8abf52"})}else if(i===2){t.cyl(.5,.5,9.4,7,"#8ccaf0",{p:[0,2.35,0],r:[0,0,Math.PI/2],rough:.09,cap:"#f6fbff",capAt:.4,glow:.12});for(const e of[-4.7,4.7])t.cyl(.5,.9,2.7,7,"#7fc0ea",{p:[e,1.2,0],cap:"#f6fbff",rough:.08,glow:.12});for(let e=0;e<17;e++)t.cone(.17,.62+e%3*.16,5,"#bfe6fb",{p:[-4+e*.5,1.62-e%3*.06,0],r:[Math.PI,0,0],glow:.3})}else{const e=i===1?"#b9a24c":"#3b2015",n=i===1?["#e07b1f","#fff0cf"]:["#b3264a","#ffd9a0"];for(const s of[-4.4,4.4])t.cyl(.13,.17,3.3,7,e,{p:[s,1.65,0]});t.cyl(.13,.13,9.2,7,e,{p:[0,2.75,0],r:[0,0,Math.PI/2]}),Mo(t,-4.2,4.2,n[0],n[1]),Pn(t,[-4.4,3.1,.15],[4.4,3.1,.15],.3,30,.12)}return t.done()},block:i=>{const t=z();return i===0&&t.rock(1.18,"#8d8672",{p:[0,1,0],s:[.95,1.25,.8],cap:"#74a04e",capAt:.4,rough:.2,tint:.1}).rock(.6,"#9a927d",{p:[.55,.35,.45],cap:"#74a04e",rough:.1}).rock(.45,"#857d69",{p:[-.6,.3,.45],rough:.08}),i===1?z().add(Fu(),"#e0ad45",{s:[.86,.95,.86]}).done():(i===2&&t.ball(.92,"#f7fbff",{p:[0,.72,0],up:"#ffffff"},14).ball(.66,"#f7fbff",{p:[0,1.82,0]},14).ball(.46,"#ffffff",{p:[0,2.62,0]},14).cone(.09,.5,6,"#f08a24",{p:[0,2.62,.6],r:[Math.PI/2,0,0]}).ball(.06,"#26202a",{p:[-.16,2.75,.42]},6).ball(.06,"#26202a",{p:[.16,2.75,.42]},6).ring(.5,.13,"#d6453d",{p:[0,2.28,0],r:[Math.PI/2,0,0]}).box(.2,.7,.1,"#d6453d",{p:[.28,1.95,.56],r:[-.2,0,.1]}).cyl(.32,.36,.42,9,"#3d6fb5",{p:[0,3.05,0]}).ball(.12,"#ffffff",{p:[0,3.32,0]},7),i===3&&Uu(t),t.done())},roll:i=>{const t=z(),e={r:[0,0,Math.PI/2]};if(i===0&&t.cyl(.72,.72,1.7,11,"#75502f",{...e,rough:.04,tint:.12}).cyl(.6,.6,1.74,11,"#e0b67c",e).cyl(.36,.36,1.78,9,"#c4935a",e).cyl(.14,.14,1.8,7,"#e0b67c",e),i===1&&t.cyl(.74,.74,1.6,13,"#dba83f",{...e,rough:.05,tint:.16}).cyl(.5,.5,1.64,11,"#c08f30",e).cyl(.26,.26,1.68,9,"#eac56a",e).cyl(.76,.76,.1,13,"#8a5a32",{...e,p:[.4,0,0]}).cyl(.76,.76,.1,13,"#8a5a32",{...e,p:[-.4,0,0]}),i===2&&t.rock(.86,"#e9f3fc",{rough:.09,tint:.06},2).rock(.3,"#b7d6ee",{p:[.5,.45,.3]},0).rock(.26,"#b7d6ee",{p:[-.45,-.4,.45]},0).rock(.26,"#b7d6ee",{p:[.1,.5,-.6]},0),i===3){t.cyl(.6,.6,1.6,12,"#8a5230",{...e,tint:.14}).cyl(.73,.73,.7,12,"#9a5e38",{...e,tint:.14});for(const n of[-.62,-.3,.3,.62])t.cyl(.75-Math.abs(n)*.14,.75-Math.abs(n)*.14,.08,12,"#e0a436",{...e,p:[n,0,0],glow:.2})}return t.done()},yak:i=>{if(i!==2)return[Nu,rf,rf,ku][i]();const t=z(),e="#4b3328",n="#38251d";t.rock(.75,e,{p:[.1,1.15,0],s:[1.35,.9,.78],rough:.09,up:"#6a4a3a"}).rock(.5,e,{p:[-.55,1.45,0],s:[1,1,.9],rough:.06,up:"#6a4a3a"});for(let s=0;s<9;s++)for(const a of[-.5,.5])t.cone(.17,.75,4,n,{p:[-.75+s*.2,.68,a],r:[Math.PI,s,0]});for(const s of[-.5,.65])for(const a of[-.28,.28])t.cyl(.12,.1,.7,6,"#2a1b15",{p:[s,.35,a]});t.rock(.36,e,{p:[-1.15,1.25,0],s:[1.15,.95,.9],rough:.04}).ball(.2,"#d9c3ae",{p:[-1.48,1.12,0],s:[.8,.8,1]},8).ball(.05,"#120b08",{p:[-1.32,1.36,.27]},6).ball(.05,"#120b08",{p:[-1.32,1.36,-.27]},6);for(const s of[-1,1])t.cone(.08,.5,6,"#efe3cb",{p:[-1.08,1.6,s*.42],r:[s*.95,0,0]}).cone(.055,.35,6,"#efe3cb",{p:[-1.12,1.88,s*.6],r:[s*-.15,0,0]}).cone(.1,.1,4,"#d6453d",{p:[-.95,1.32,s*.36],r:[0,0,0]});t.box(.75,.08,1.06,"#d6453d",{p:[.15,1.82,0],glow:.1}).box(.5,.1,1.1,"#f2c23d",{p:[.15,1.83,0],glow:.1}).cone(.16,.9,5,n,{p:[1.15,1.05,0],r:[Math.PI,0,.25]}).ball(.1,"#f0b93a",{p:[-.85,.88,0],glow:.3},8);for(let s=0;s<7;s++)t.rock(.1,s%2?en:nn,{p:[-.86,1.05+Math.abs(s-3)*.12,(s-3)*.14],rough:0,glow:.3},0);return t.done()}},$_=(i,t)=>ei(i==="ball"?J_():t<4?Y_[i](t):g_[i](t),zu[Ou[i]]),Ou={low:"up",bar:"up",high:"down",beam:"down",block:"no",roll:"no",yak:"no",ball:"no",man:"no"},zu={up:"#ffd60a",down:"#19d3ff",no:"#ff2f56"},K_=()=>{const i=z(),t="#ff3b2f",e={glow:.85,tint:0};for(let n=0;n<12;n++){const s=n/12*Math.PI*2;i.box(.46,.02,.09,t,{...e,p:[Math.sin(s)*.86,.04,Math.cos(s)*.86],r:[0,s,0]})}return i.cone(.3,.62,4,t,{...e,p:[0,2.9,0],r:[Math.PI,0,0]}),i.done()},Z_=i=>{const t=z(),e=zu[i],n=.035,s={glow:.75,tint:0};if(i==="no")for(let a=0;a<5;a++){const r=-1.12+a*.46;t.flat([[r,n,.28],[r+.26,n,.28],[r+.5,n,-.28],[r+.24,n,-.28]],e,s)}else for(const a of[.32,-.22])for(const r of[-1,1]){const o=i==="up"?-1:1;t.flat([[0,n,a+.34*o],[r*.95,n,a-.1*o],[r*.95,n,a-.4*o],[0,n,a+.02*o]],e,s)}return t.done(!0)},J_=()=>z().rock(.62,"#f4f9ff",{rough:.05,tint:.04,glow:.25},2).rock(.2,"#cfe2f3",{p:[.4,.35,.2],glow:.2},0).rock(.18,"#cfe2f3",{p:[-.35,-.2,.4],glow:.2},0).done(),Q_=()=>{const i=z(),t=(e,n)=>[[0,0,0],[n*.5,e*.42,0],[n*.44,e*.8,0],[n*.16,e,0],[-n*.16,e,0],[-n*.44,e*.8,0],[-n*.5,e*.42,0]];for(const[e,n,s,a,r,o]of[[9,.5,.36,0,"#ee6408","#ff8d14"],[8,.37,.29,.05,"#ff8f12","#ffac24"],[6,.24,.23,.1,"#ffb01e","#ffd34d"]])for(let l=0;l<e;l++)for(const c of a?[1,-1]:[1])i.flat(t(n,s),r,{p:[0,0,a*c],r:[c*(a?.32:0),0,l/e*6.283+a*6],up:o,glow:.42,tint:.05});for(const e of[1,-1])i.add(new ja(.085,0),"#fff0a0",{p:[0,0,.12*e],s:[1,1,.6],glow:.6});return i.done()},Bu=()=>{const i=z(),t=.95,e=1.05;for(let a=-7;a<7;a++){const r=a/7*e,o=(a+1)/7*e,l=Math.sin(r)*t,c=Math.sin(o)*t,h=t-Math.cos(r)*t,u=t-Math.cos(o)*t;i.box(.09,Math.hypot(c-l,u-h)*1.1,.12-Math.abs(a+.5)*.008,a===-1||a===0?"#c2932f":"#7a4522",{p:[0,(l+c)/2,(h+u)/2-.3],r:[Math.atan2(u-h,c-l),0,0],glow:.25})}const n=Math.sin(e)*t,s=t-Math.cos(e)*t-.3;return i.box(.018,n*2,.018,"#f0e6cc",{p:[0,0,s],glow:.5}).cyl(.032,.032,1.15,6,"#e6c68a",{p:[0,0,-.22],r:[Math.PI/2,0,0],glow:.3}).ball(.2,"#ff8a1c",{p:[0,0,-.86],s:[1,1,1.35],glow:2.2},10).ball(.11,"#fff0b0",{p:[0,0,-.95],glow:3},8).done()},j_=()=>{const i=z();i.ring(.44,.17,"#d9821f",{up:"#ffc65a",glow:.4},Math.PI*2,30);for(let t=0;t<20;t++){const e=t*2.4;i.ball(.035,t%3?"#ffe9b0":"#a85a14",{p:[Math.cos(e)*(.44+.07*Math.sin(t*5)),Math.sin(e)*(.44+.07*Math.cos(t*3)),t%2?.16:-.16],glow:.6},5)}for(const t of[.3,1.87,3.44,5.01])i.cone(.1,.26,4,"#fff3c4",{p:[Math.cos(t)*.84,Math.sin(t)*.84,0],r:[0,0,t-Math.PI/2],s:[1,1,.5],glow:1});return i.done()},tM={blast:()=>z().put(Bu(),{r:[.2,-1.25,.35],s:.78}).done(),giant:j_,...Jb,pearl:Zb,bowl:()=>z().turned([[.12,0],[.32,.06],[.52,.28],[.56,.5],[.5,.5],[.45,.3],[.1,.1]],20,"#d98a1f",{p:[0,-.32,0],up:"#ffd873",smooth:!0,glow:.4}).ring(.54,.035,"#fff0b8",{p:[0,.18,0],r:[Math.PI/2,0,0],glow:.8}).cyl(.05,.05,.85,7,"#8a4a28",{p:[.36,.3,0],r:[0,0,-.75]}).cyl(.08,.08,.3,7,"#c2352f",{p:[.56,.49,0],r:[0,0,-.75]}).done(),bubble:()=>{const i=z();i.turned([[0,.16],[.2,.15],[.42,.08],[.56,-.04],[.54,-.07],[0,.02]],24,"#8c3b26",{r:[Math.PI/2-.2,0,0],up:"#b8553a",smooth:!0,glow:.7}).ring(.555,.04,"#d9a83e",{r:[.2,0,0],p:[0,.01,-.03],glow:.7},Math.PI*2,28).ball(.13,"#f0c866",{p:[0,.03,.17],s:[1,1,.6],glow:.9},12);for(let t=0;t<4;t++){const e=t*1.571+.785;i.ball(.07,"#f0c866",{p:[Math.cos(e)*.3,Math.sin(e)*.3+.02,.13-Math.sin(e)*.06],s:[1,1,.6],glow:.9},9)}return i.done()},kite:()=>{const i=z();i.flat([[0,.72,0],[.52,.05,0],[0,.05,0]],"#e23d4c",{glow:.5}).flat([[0,.72,0],[-.52,.05,0],[0,.05,0]],"#ffc928",{glow:.5}).flat([[0,-.6,0],[.52,.05,0],[0,.05,0]],"#35a7d8",{glow:.5}).flat([[0,-.6,0],[-.52,.05,0],[0,.05,0]],"#e23d4c",{glow:.5}).box(.04,1.32,.04,"#7a4a26",{p:[0,.06,0]}).box(1.04,.04,.04,"#7a4a26",{p:[0,.05,0]});for(let t=0;t<3;t++)i.cone(.09,.16,4,js[(t+2)%5],{p:[t%2*.12-.06,-.68-t*.14,0],glow:.5});return i.done()},momo:()=>{const i=z().ball(.5,"#fff3dc",{s:[1,.72,1],p:[0,-.05,0],glow:.35},18);for(const[t,e,n]of Le(12,.3))i.ball(.13,"#ffe9c4",{p:[t,.17,e],s:[.55,1.35,1.1],r:[0,-n,0],glow:.3},8);return i.ball(.15,"#ffe2b0",{p:[0,.36,0],glow:.35},8).turned([[.2,-.45],[.66,-.4],[.72,-.3],[.6,-.32]],18,"#c2352f",{smooth:!0,glow:.3}),i.done()},drum:()=>{const i=z(),t=[0,0,Math.PI/2];i.cyl(.3,.42,.55,14,"#c2352f",{p:[-.27,0,0],r:t,smooth:!0,glow:.35}).cyl(.42,.3,.55,14,"#c2352f",{p:[.27,0,0],r:t,smooth:!0,glow:.35});for(const e of[-1,1])i.cyl(.31,.31,.05,14,"#fff0d2",{p:[e*.56,0,0],r:t,glow:.4}).cyl(.14,.14,.06,10,"#2c1a14",{p:[e*.57,0,0],r:t});for(const[e,n,s]of Le(8,.36))i.box(1.1,.035,.035,"#ffd873",{p:[0,e,n],r:[s,0,0],glow:.5});return i.done()}},df=(i,t)=>{const e=z();for(const n of[-4.7,4.7]){e.cyl(.06,.08,4.4,6,"#fff3dc",{p:[n,2.2,0]});const s=-Math.sign(n);for(let a=0;a<3;a++)for(let r=0;r<4;r++)e.box(.36,.32,.04,(a+r)%2?i:t,{p:[n+s*(.24+r*.36),4.1-a*.32,0],sway:.01,glow:.4})}return e.done()},Be={pine0:()=>Pl(!1,0),pine1:()=>Pl(!1,1),rhodo0:()=>Ll(0),rhodo1:()=>Ll(1),rhodo2:()=>Ll(2),rock0:()=>Il("#8d8672","#74a04e",1),bamboo:b_,grass:()=>cf("#4f9440","#a4d65e"),fern:()=>hf("#3b7d3a",["#ffd9e6","#ff8fb0"]),village0:()=>ff(0),village1:()=>ff(1),hay:Fu,tree1:()=>__("#5a8f35","#a5bf4b"),wheat:()=>cf("#c98f2c","#ffdf7d",9,1),marigolds:()=>hf("#4d8736",[en,nn,"#ff7a1c"],.15),swing:M_,rock1:()=>Il("#b5835a","#d9b06a",2),snowpine:()=>Pl(!0),rock2:()=>Il("#8f8078","#f4faff",3),cairn:v_,chorten:w_,flagline:y_,house0:()=>es(0),house1:()=>es(1),house2:()=>es(2),home0:()=>es(0,!0),home1:()=>es(1,!0),patan0:()=>es(3),patan1:()=>es(4),pagoda:S_,hang:F_,boat0:()=>ka("#1f73c4","#ffc93a",5).done(),boat1:()=>ka("#d6353a","#ffffff",5).done(),boat2:()=>ka("#2f9a5a","#ffb01e",5).done(),lamp:E_,diyos:T_,lights:A_,stall:R_,skylamp:C_,camp:P_,basket:L_,planks:N_,rail:V_,signL:()=>uf(-1),signR:()=>uf(1),marigold:Q_,best:()=>df("#ff9416","#fff3dc"),friend:()=>df("#2f8fd0","#ffffff"),poppy:Kb,aim:()=>z().ring(.92,.1,"#ff3d5a",{r:[Math.PI/2,0,0],glow:1},Math.PI*2,22).ring(.45,.07,"#ff3d5a",{r:[Math.PI/2,0,0],glow:1},Math.PI*2,16).done(),...x_,...Y3,mark:Z_,foe:K_,blaster:Bu,track:U_,chute:O_,chuteside:z_,beacon:G_,plaza:H_,slab:k_,edge:D_,curb:W_,wall:X_,gate:q_,thing:$_,gift:tM,giant:$b,mounts:Pu,dragon:Qb},eM=[["#7d766a","#57524a","#a39c8c"],["#8a5a3a","#643d26","#b98556"],["#8fb0d6","#6f8fb8","#ffffff"],["#6d4a5e","#4a3044","#c98a4a"],["#6f6a5e","#4c5a3c","#96907e"],["#9a5a44","#6b3a2c","#c98a6a"],["#8f8676","#6a6256","#c4b9a4"],["#7f8a86","#5a6664","#aab8b0"]],Wr=2.2,Xr=13;class nM{constructor(t){this.mat=t;const e=(r,o)=>(r.castShadow=!0,o.add(r),r),n=Be.dragon,s=n.joint(),a=n.legs();this.parts.push(e(new Te(n.head(),t),this.dragon));for(let r=0;r<Xr;r++){const o=e(new Te(s,t),this.dragon);(r===1||r===8)&&o.add(new Te(a,t)),this.parts.push(o)}this.parts.push(e(new Te(n.tail(),t),this.dragon));for(const[r,o]of Object.entries(Pu)){const l=e(new Te(o(),t),this.mount);l.visible=!1,this.steeds[r]=l}eM.forEach(r=>{const o=e(new Te(Be.giant(...r),t),this.ball);o.scale.setScalar(Wr),o.visible=!1,this.rocks.push(o)}),this.dragon.visible=this.mount.visible=this.ball.visible=!1,this.group.add(this.dragon,this.mount,this.ball)}mat;group=new qe;dragon=new qe;parts=[];here=0;leaving=!1;mount=new qe;steeds={};seat=0;gone=0;ball=new qe;rocks=[];gap=30;roll=0;away=0;drop=0;dir=[0,-1];t=0;rolling=!1;reset(){this.here=this.gone=this.away=0,this.rolling=!1,this.gap=30,this.dragon.visible=this.mount.visible=this.ball.visible=!1}get height(){return this.seat}spot(t,e,n,s){const a=t[t.length-1];if(n<=0)return[a[0]+Math.sin(s)*n,a[1],a[2]+Math.cos(s)*n];const r=e-n;for(let c=t.length-1;c>0;c--){const h=t[c-1],u=t[c];if(h[4]<=r){const f=It((r-h[4])/Math.max(1e-4,u[4]-h[4]));return[h[0]+(u[0]-h[0])*f,h[1]+(u[1]-h[1])*f,h[2]+(u[2]-h[2])*f]}}const o=t[0],l=o[4]-r;return[o[0]+Math.sin(o[3])*l,o[1],o[2]+Math.cos(o[3])*l]}update(t,e,n,s,a){this.t+=s;const r=this.t,o=t.state==="run"&&t.power.dragon>0;if(!e.length)return;if(o?(this.leaving=!1,this.here=Math.min(1,this.here+s/.55)):this.here>0&&(this.leaving=!0,this.here=Math.max(0,this.here-s/1.3)),this.dragon.visible=this.here>0,this.dragon.visible){const d=1-this.here,p=d*d,g=this.leaving?p*46:-p*34,m=this.leaving?p*13+(1-Math.pow(1-d,3))*5:-p*7,x=this.leaving?8.4:Math.max(e[e.length-1][1],o?3:0),M=a?.4:1;let w=0,_=0,S=0;this.parts.forEach((v,b)=>{const E=(b?-2.05+(b-1)*1.02:-3.35)-g,[L,,y]=this.spot(e,t.dist,E,n),R=Math.min(1,Math.abs(b-3)/4)*M,I=Math.sin(r*3.4-b*.45)*.5*R,D=x-.28+m+Math.sin(r*4.6-b*.55)*.42*R+(b?0:.42),C=L+Math.cos(n)*I,F=y-Math.sin(n)*I;if(v.position.set(C,D,F),b){const X=Math.atan2(w-C,S-F);v.rotation.set(0,X+Math.PI,0,"YXZ"),v.rotation.x=Math.atan2(_-(b===1?.42:0)-D,Math.hypot(w-C,S-F))}else v.rotation.set(Math.sin(r*4.6+.8)*-.1*M,n+Math.sin(r*3.4)*.1*M,0,"YXZ");b>Xr-4&&v.scale.setScalar(b>Xr?.8:1-(b-Xr+4)*.08),w=C,_=D,S=F})}const l=t.act==="chute"&&!t.air,c=t.state==="run"&&(t.power.ride>0||t.act==="chute")&&!t.flying,h=e[e.length-1],u=t.act==="chute"?Yb[t.seg.world]:qb[t.mount];if(c&&(this.gone=1e-4),this.seat+=((c?t.slide>0&&!t.air?.3:.55:0)-this.seat)*(1-Math.exp(-s*18)),c||this.gone>0){for(const[m,x]of Object.entries(this.steeds))x.visible=m===u;this.mount.visible=!0;const d=u==="yak"||u==="calf",p=r*(d?15:24),g=Math.abs(Math.sin(p))*(d?.15:l?.05:.03);if(c){this.mount.position.set(h[0],h[1]+g,h[2]);const m=t.slide>0&&!t.air?.55:1;this.mount.scale.y+=(m-this.mount.scale.y)*(1-Math.exp(-s*20)),this.mount.rotation.set(d?Math.sin(p)*.1:t.air?.12:0,n,0,"YXZ"),this.dir=_i(t.seg.h)}else{this.gone+=s;const m=Math.min(1,this.gone*3);this.mount.position.x+=(this.dir[0]*13-this.dir[1]*9*m)*s,this.mount.position.z+=(this.dir[1]*13+this.dir[0]*9*m)*s,this.mount.position.y=Math.max(0,this.mount.position.y-s*9)+(d?Math.abs(Math.sin(p))*.02:0),this.mount.rotation.y-=s*1.4,this.gone>1.3&&(this.gone=0,this.mount.visible=!1)}}else this.mount.visible=!1;const f=t.state==="run"&&t.act==="boulder";if(f&&!this.rolling&&(this.rolling=!0,this.away=0,this.drop=1,this.gap=11,this.rocks.forEach((d,p)=>d.visible=p===t.seg.world),this.ball.visible=!0),!f&&this.rolling&&(this.rolling=!1,this.away=1e-4),this.rolling){this.drop=Math.max(0,this.drop-s/.6),this.gap+=(5.8-this.gap)*(1-Math.exp(-s*1.6));const[d,,p]=this.spot(e,t.dist,this.gap,n),g=_i(t.seg.h);this.dir=g,this.ball.position.set(d,Wr*.94+this.drop*this.drop*17+(a?0:Math.abs(Math.sin(r*7))*.12),p),this.ball.rotation.y=n,this.roll-=t.speed*s/Wr}else if(this.away>0){this.away+=s;const d=27,p=Math.max(0,this.away-.35);this.ball.position.x+=this.dir[0]*d*s,this.ball.position.z+=this.dir[1]*d*s,this.ball.position.y+=(p?9-p*34:0)*s,this.roll-=d*s/Wr,this.away>2&&(this.away=0,this.ball.visible=!1)}for(const d of this.rocks)d.visible&&(d.rotation.x=this.roll);return this.rolling}}const dc=4,qr=80;class iM{times=[];bad=0;before=0;from=0;wait=0;settled=!1;late=0;mid=0;see(t,e){if(t>250||t<=0)return this.times=[],e;if(this.wait>0)return this.wait--,e;if(this.times.push(t),this.times.length<qr)return e;const n=this.times.sort((r,o)=>r-o),s=Math.max(7,n[qr>>3]);return this.mid=n[qr>>1],this.times=[],this.late=n.filter(r=>r>s*1.45).length/qr,this.mid>21||this.late>.12&&this.mid>9.5?++this.bad<2||this.settled?e:(this.bad=0,e>=dc?(this.settled=!0,this.before&&this.mid>this.before*.88?(this.wait=20,Math.min(2,this.from)):e):(this.before||(this.before=this.mid,this.from=e),this.wait=20,e+1)):(this.bad=0,e)}}const wa=(i,t)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},tn=(i,t)=>{const e=Math.floor(i),n=Math.floor(t),s=i-e,a=t-n,r=s*s*(3-2*s),o=a*a*(3-2*a);return(wa(e,n)*(1-r)+wa(e+1,n)*r)*(1-o)+(wa(e,n+1)*(1-r)+wa(e+1,n+1)*r)*o},be=(i,t,e)=>{const n=It((e-i)/(t-i));return n*n*(3-2*n)},Gu=[["#5fa440","#90c055","#55893c","#8a7358","#4db4d6"],["#86bd48","#e6c250","#a9713f","#b07a48","#5fb0c0"],["#f1f5fb","#cdb698","#a48c74","#8f8a8c","#7fcdf0"],["#5d3c56","#6d4760","#4d3150","#3d2846","#33407f"],["#86ad48","#c9bf62","#7f7040","#6a5a3a","#6fae92"],["#b5705a","#c4826a","#96573f","#7a4a3a","#3f9a8a"],["#5d7a4a","#7f8f58","#7a6f62","#5f5a58","#4f7f9a"],["#6fae48","#a5cb5c","#8a8a5a","#7a8a6a","#2b9fd6"],["#2f7a5c","#4f9a68","#2a5f56","#3a4a58","#3f8fd0"],["#a5c08a","#d9cfa0","#a08a78","#9a8a7c","#a9c8cc"],["#a9c0e6","#7d88b4","#66709c","#5d74ad","#4f9fe0"],["#c9a06a","#d9b684","#a87850","#8a5a44","#4fa7c8"],["#4fb04a","#9fd84f","#5d8a3a","#7a6238","#4fc4e0"],["#7a4a6a","#8f5a78","#5f3658","#4a2750","#4f6fd0"],["#38483f","#4a5548","#3a3a44","#2c2f3a","#2f4f86"],["#3f6a72","#5a8a82","#3f5a6a","#33486a","#2f4fa8"]],ma={6:-1.45,7:-.8},sM=(i,t,e,n)=>{if(i===0)return be(4,34,n)*(3+7*tn(t*.035,e*.035))+tn(t*.22,e*.22)*be(3,9,n)*.9;if(i===1){const s=(tn(t*.02+40,e*.02)*2-.85)*13*be(13,38,n)+.7,a=s/1.4,r=a-Math.floor(a);return(Math.floor(a)+be(.78,1,r))*1.4-.05}if(i===2)return be(9,62,n)*(13+15*tn(t*.028+9,e*.028))+(tn(t*.09,e*.09)-.3)*3*be(6,20,n)+tn(t*.25,e*.25)*be(3,8,n)*.6;if(i===4)return tn(t*.05,e*.05+3)*be(5,22,n)*1.5+tn(t*.3,e*.3)*be(3,8,n)*.5;if(i===6)return-be(4.6,11,n)*3.1+be(22.5,26.5,n)*3.5+be(38,90,n)*(9+9*tn(t*.03,e*.03));if(i===7){const s=tn(t*.016+11,e*.016+4)+be(60,130,n)*.12;return be(.46,.56,s)*(3.4*be(6,14,n))+be(.6,.85,s)*15*be(26,70,n)-be(6.2,12,n)*3+tn(t*.2,e*.2)*be(4,9,n)*.5}return be(26,70,n)*6*tn(t*.03,e*.03)},pf=[{n:40,list:[{m:"rhodo0",w:1.4,min:7.4,max:70,size:[.85,1.5],r:1.9,tall:!0},{m:"jaca",w:2.2,min:7.6,max:60,size:[1,1.7],r:1.9,tall:!0},{m:"pine0",w:3,min:10,max:99,size:[.9,1.9],r:1.7,tall:!0},{m:"pine1",w:3,min:9,max:99,size:[.8,1.6],r:1.6,tall:!0},{m:"tree1",w:2,min:10,max:90,size:[.9,1.5],r:2.4,tall:!0},{m:"bamboo",w:.8,min:7,max:30,size:[.8,1.25],r:1,tall:!0},{m:"chaitya",w:2.8,min:5.9,max:26,size:[.85,1.7],r:1.1,straight:!0},{m:"monkeys",w:1.5,min:5.8,max:16,size:[.9,1.1],r:1},{m:"wheels",w:.9,min:7.4,max:15,size:[.9,1.1],r:2.4,straight:!0},{m:"rock0",w:1.2,min:5.8,max:50,size:[.5,1.5],r:1.2},{m:"grass",w:7,min:4.7,max:22,size:[.7,1.3],r:.3},{m:"fern",w:3.2,min:5.1,max:24,size:[.7,1.4],r:.7}]},{n:40,list:[{m:"tree1",w:1.6,min:14,max:80,size:[.8,1.4],r:2.4,tall:!0},{m:"village0",w:.7,min:18,max:70,size:[.95,1.2],r:4.6,tall:!0,straight:!0},{m:"village1",w:.7,min:18,max:70,size:[.95,1.2],r:4.6,tall:!0,straight:!0},{m:"pine1",w:1,min:24,max:99,size:[.8,1.5],r:1.6,tall:!0},{m:"hay",w:1.4,min:12,max:50,size:[.8,1.35],r:1.4},{m:"wheat",w:10,min:11,max:40,size:[.8,1.4],r:.35},{m:"marigolds",w:4,min:5.1,max:30,size:[.7,1.2],r:.8},{m:"rock1",w:.8,min:12,max:40,size:[.5,1.1],r:1.2},{m:"swing",w:.3,min:14,max:40,size:[1,1.2],r:2.6,tall:!0}]},{n:26,list:[{m:"poplar",w:4,min:7.6,max:46,size:[.9,1.5],r:1,tall:!0},{m:"rock2",w:4,min:6,max:70,size:[.6,2.4],r:1.3},{m:"shrub",w:5,min:5,max:40,size:[.7,1.4],r:.5},{m:"mustang",w:1.1,min:13,max:60,size:[1,1.3],r:4.6,tall:!0,straight:!0},{m:"cairn",w:1.4,min:5.7,max:20,size:[.8,1.3],r:.8},{m:"chortens",w:.7,min:11,max:34,size:[.9,1.2],r:4.6,straight:!0},{m:"mani",w:1,min:7.6,max:20,size:[.9,1.1],r:2.4,straight:!0},{m:"snowpine",w:1,min:16,max:60,size:[.6,1.1],r:1.7,tall:!0}]},{n:22,list:[{m:"home0",w:1.5,min:21,max:90,size:[1,1.35],r:4.6,tall:!0,straight:!0},{m:"home1",w:1.5,min:21,max:90,size:[1,1.4],r:4.4,tall:!0,straight:!0},{m:"pagoda",w:.6,min:22,max:80,size:[1.1,1.6],r:5.2,tall:!0},{m:"marigolds",w:2.4,min:5.2,max:6.8,size:[.6,.9],r:.7},{m:"pigeons",w:1.6,min:5.4,max:8,size:[.9,1.1],r:1.2},{m:"tree1",w:1,min:20,max:80,size:[.7,1],r:2.3,tall:!0}]},{n:46,list:[{m:"saltree",w:4,min:9,max:99,size:[.85,1.3],r:1.9,tall:!0},{m:"simal",w:1.1,min:10,max:80,size:[.9,1.4],r:3,tall:!0},{m:"tallgrass",w:14,min:5.2,max:60,size:[.8,1.35],r:.7},{m:"banana",w:1.6,min:7,max:30,size:[.9,1.4],r:1.5,tall:!0},{m:"palm",w:.6,min:9,max:60,size:[.9,1.3],r:1.6,tall:!0},{m:"frond",w:4,min:4.9,max:24,size:[.7,1.3],r:.7},{m:"tharu",w:.7,min:15,max:50,size:[.95,1.1],r:5.6,tall:!0,straight:!0},{m:"elephant",w:.35,min:8.8,max:24,size:[.9,1.1],r:3.2},{m:"yak4",w:.5,min:10,max:30,size:[1.1,1.4],r:2},{m:"deer",w:.9,min:9,max:30,size:[.9,1.1],r:1.6},{m:"hay",w:.5,min:14,max:40,size:[.8,1.1],r:1.4}]},{n:22,list:[{m:"home0",w:1.8,min:21,max:90,size:[1,1.3],r:4.6,tall:!0,straight:!0},{m:"home1",w:1.5,min:21,max:90,size:[1,1.3],r:4.4,tall:!0,straight:!0},{m:"pagoda",w:.8,min:22,max:80,size:[1.1,1.6],r:5.2,tall:!0},{m:"marigolds",w:2,min:5.2,max:6.8,size:[.6,.9],r:.7},{m:"pigeons",w:1.8,min:5.4,max:8,size:[.9,1.1],r:1.2},{m:"tree1",w:.8,min:20,max:80,size:[.7,1],r:2.3,tall:!0}]},{n:30,list:[{m:"tree1",w:4,min:36,max:99,size:[1,1.9],r:2.6,tall:!0},{m:"pine1",w:1.4,min:38,max:99,size:[.9,1.6],r:1.6,tall:!0},{m:"pagoda",w:.35,min:36,max:70,size:[.9,1.2],r:5,tall:!0},{m:"shrine",w:1.2,min:33,max:60,size:[1.1,1.6],r:1.9,straight:!0},{m:"lampboat",w:5,min:12.5,max:20.5,size:[.9,1.3],r:.7,wet:!0}]},{n:30,list:[{m:"boat0",w:1.5,min:9.5,max:60,size:[1,1.15],r:2.2,wet:!0},{m:"boat1",w:1.5,min:9.5,max:60,size:[1,1.15],r:2.2,wet:!0},{m:"boat2",w:1.2,min:9.5,max:60,size:[1,1.15],r:2.2,wet:!0},{m:"roofboat",w:1,min:12,max:70,size:[1,1.1],r:2.8,wet:!0},{m:"lilies",w:3,min:8,max:26,size:[.8,1.4],r:1.3,wet:!0},{m:"tree1",w:3,min:13,max:90,size:[.9,1.5],r:2.4,tall:!0},{m:"pine1",w:2,min:30,max:99,size:[.8,1.4],r:1.6,tall:!0},{m:"lake0",w:.5,min:17,max:60,size:[.95,1.1],r:4.8,tall:!0,straight:!0},{m:"palm",w:.7,min:8,max:30,size:[.9,1.2],r:1.6,tall:!0},{m:"grass",w:6,min:4.7,max:24,size:[.7,1.3],r:.3},{m:"marigolds",w:2,min:5.1,max:20,size:[.7,1.1],r:.8}]}],aM={3:{m:["skylamp"],n:2,low:9,high:35,size:1.2,up:!0},7:{m:["glider0","glider1","glider2","glider0","balloon0","glider1","balloon1"],n:.7,low:15,high:38,size:1},15:{m:["skylamp"],n:1.4,low:9,high:35,size:1.2,up:!0}},rM=[{gate:[{m:"stupa",x:-25,s:54,r:16,y:.6},{m:"shikhara",x:13,s:42,r:4.5}],way:[{m:"harati",x:-15,r:7},{m:"chorten",x:14,r:6,size:1.2},{m:"shikhara",x:-14,r:4.5}],lamp:[{m:"stupa",x:0,s:35,r:22,size:1.35,y:.6},{m:"shikhara",x:-21,s:13,r:5},{m:"shikhara",x:21,s:13,r:5}]},{gate:[],way:[{m:"bindabasini",x:16,r:8},{m:"cafe2",x:-9,r:4},{m:"swing",x:15,r:5,size:1.3}],lamp:[{m:"bindabasini",x:0,s:27,r:10,size:1.45},{m:"town0",x:-16,s:17,r:5,turn:.6},{m:"town1",x:16,s:17,r:5,turn:-.6},{m:"town2",x:-24,s:26,r:5,turn:.4},{m:"town0",x:24,s:26,r:5,turn:-.4}]},{gate:[{m:"mukti",x:-19,s:50,r:11},{m:"spouts",x:20,s:46,r:11}],way:[{m:"chortens",x:-13,r:5,size:1.2},{m:"mustang",x:14,r:6,size:1.3},{m:"mani",x:-9,r:3}],lamp:[{m:"mukti",x:0,s:30,r:15,size:1.35},{m:"spouts",x:-25,s:22,r:11,turn:.6},{m:"chortens",x:20,s:17,r:6,turn:-.5}]},{gate:[{m:"nautale",x:-20,s:62,r:13},{m:"gaddi",x:17,s:44,r:9},{m:"stall",x:-7,s:30,r:2},{m:"majudega",x:-17,s:28,r:9}],way:[{m:"kastha",x:-18,r:9},{m:"majudega",x:19,r:10},{m:"taleju",x:-20,r:10},{m:"gaddi",x:18,r:9}],lamp:[{m:"nautale",x:0,s:34,r:17,size:1.3},{m:"majudega",x:-25,s:20,r:10,turn:.5},{m:"gaddi",x:25,s:20,r:10,turn:-.6}]},{gate:[{m:"tharu",x:-14,s:42,r:6},{m:"machan",x:12,s:48,r:4},{m:"elephant",x:10,s:33,r:3.4,turn:1.2}],way:[{m:"jeep",x:8,r:3},{m:"tharu",x:14,r:6},{m:"machan",x:-12,r:4},{m:"jeep",x:-8,r:3}],lamp:[{m:"tharu",x:0,s:25,r:8,size:1.4},{m:"machan",x:15,s:19,r:4,size:1.2},{m:"elephant",x:-13,s:12,r:4,size:1.2,turn:-.5},{m:"tharu",x:-20,s:24,r:7,turn:.5}]},{gate:[{m:"krishna",x:-15,s:46,r:8},{m:"palace",x:17,s:46,r:13},{m:"bhimsen",x:-17,s:70,r:7},{m:"pillar",x:-7.5,s:28,r:1.6}],way:[{m:"bhimsen",x:17,r:8},{m:"pillar",x:-8,r:2},{m:"majudega",x:-19,r:10}],lamp:[{m:"krishna",x:0,s:29,r:11,size:1.45},{m:"pillar",x:-10,s:11,r:2},{m:"bhimsen",x:21,s:20,r:8,turn:-.5},{m:"palace",x:-27,s:22,r:14,turn:.8}]},{gate:[{m:"pashupati",x:-38,s:60,r:13,y:.8,b:4,size:1.1}],way:[{m:"harati",x:-34,r:7,y:.6,b:4},{m:"pashupati",x:38,r:13,y:.8,b:4}],lamp:[{m:"pashupati",x:0,s:43,r:17,y:1,b:5,size:1.45},{m:"harati",x:-30,s:42,r:7,y:.6,b:4},{m:"shikhara",x:27,s:38,r:4,y:.6,b:4}]},{gate:[{m:"island",x:-34,s:64,r:12,wet:!0},{m:"boat0",x:9.5,s:38,r:3,wet:!0,turn:.7},{m:"boat1",x:12.5,s:41,r:3,wet:!0,turn:.9},{m:"boat2",x:-9.5,s:36,r:3,wet:!0,turn:-.7}],way:[{m:"peace",x:-66,r:17,y:17,b:34},{m:"island",x:36,r:12,wet:!0},{m:"peace",x:66,r:17,y:17,b:34}],lamp:[{m:"island",x:0,s:42,r:15,size:1.4,wet:!0},{m:"boat0",x:-12,s:16,r:3,wet:!0,turn:.8},{m:"boat1",x:-16,s:13,r:3,wet:!0,turn:1.1},{m:"boat2",x:13,s:17,r:3,wet:!0,turn:-.6},{m:"roofboat",x:19,s:24,r:3.5,wet:!0,turn:-.9}]}],oM={1:{m:[["town0",7.4],["town1",6.4],["town2",8.2]],x:9.6,gaps:.12,fill:["cafe0","cafe1","bougain"],every:3},3:{m:[["house0",6.8],["house1",6],["house2",7.4]],x:10,gaps:.07,fill:["stall"],open:74},5:{m:[["house0",6.8],["patan0",6.4],["house2",7.4],["patan1",7]],x:10,gaps:.1,fill:["stall","bougain"],open:72},7:{m:[["lake0",9],["lake1",7.6]],x:12.4,gaps:.3,fill:["cafe0","cafe1","bougain"]}},mf=[["flagline"],["lights","flagline"],["flagline"],["lights"],["vinegate"],["lights","flagline"],["lights"],["flagline","lights"],["lights","flagline"],["flagline"],["flagline"],["flagline"],["vinegate"],["lights"],["lights"],["lights"]],lM=new Set([3,6,11,14]),cM=new Set([3,11,13,15]),Je=32,ya=2,Yr=172,Tn=Je/ya,gf=Gu.map(i=>i.map(t=>new Nt(t))),ga=Gu.length,oo=["#ff3d8f","#ffb21a","#21b8e8","#3fcf6a","#a04fe8"],hM={grass:420,wheat:460,fern:200,marigolds:260,pine0:200,pine1:220,rock0:130,bamboo:90,rhodo0:130,jaca:130,tree1:170,hay:120,diyos:170,planks:260,rail:60,hang:60,marigold:520,house0:50,house1:50,house2:50,patan0:40,patan1:40,home0:110,home1:110,lamp:60,snowpine:90,rock2:150,skylamp:60,palm:80,banana:90,frond:200,shrub:260,tallgrass:520,saltree:200,simal:70,poplar:150,chaitya:130,shrine:150,ghat:90,town0:50,town1:50,town2:50,lampboat:130,boat0:60,boat1:60,boat2:60,lilies:90,poppy:60,aim:8},fM=new Set(["nautale","gaddi","majudega","taleju","kastha","stupa","krishna","pillar","bhimsen","palace","pashupati","bindabasini","island","peace","mukti","spouts","machan","jeep"]),uM=new Set(["planks","diyos","grass","wheat","frond","shrub","poppy","aim","lilies","tallgrass","track"]);class dM{group=new qe;still=Pa("still");spin=Pa("spin");ground=Pa("ground");wet=kb();pools=new Map;views=new Map;patches=new Map;spare=[];course;queue=[];marks=[];t=0;onGone;*prepare(){const t=(e,n,s,a,r=!0,o=!1)=>{const l=new Jx(n,s,a,r,o);this.pools.set(e,l),this.group.add(l.mesh)};for(const[e,n]of Object.entries(Be)){if(typeof n!="function"||["mark","foe","blaster","chute","chuteside","beacon","plaza","slab","edge","curb","wall","gate","thing","giant"].includes(e))continue;const s=e==="marigold"||e==="poppy";t(e,n(),s?this.spin:this.still,hM[e]??(fM.has(e)?4:30),!uM.has(e)&&!s&&e!=="skylamp",e==="planks"||e==="track"),yield}for(const e of["up","down","no"])t(`mark-${e}`,Be.mark(e),this.still,90,!1);t("foe",Be.foe(),this.still,40,!1);for(let e=0;e<ga;e++){for(let n=0;n<3;n++)t(`slab${e}-${n}`,Be.slab(e,n+1),this.still,200,!1,!0);t(`edge${e}`,Be.edge(e),this.still,90,!1,!0),t(`wall${e}`,Be.wall(e),this.still,12,!0,!0),t(`chute${e}`,Be.chute(e),this.still,150,!1,!0),t(`chuteside${e}`,Be.chuteside(e),this.still,50,!1),t(`plaza${e}`,Be.plaza(e),this.still,2,!1,!0),yield}for(let e=0;e<ye;e++){t(`curb${e}`,Be.curb(e),this.still,200,!1,!0),t(`gate${e}`,Be.gate(e),this.still,6),t(`beacon${e}`,Be.beacon(e),this.still,2),yield;for(const n of Object.keys(An))n==="man"||n==="ball"&&e||(t(`${n}${e}`,Be.thing(n,e),this.still,60),yield)}for(const[e,n]of Object.entries(Be.gift))t(`gift-${e}`,n(),this.spin,8),yield;t("halo",Hr(),Gr(!1,"#ffa23e",.6),420,!1),t("pool",Hr(),Gr(!0,"#ff9a3c",.6),160,!1),t("shine",Hr(),Gr(!1,"#ffe9a0",.75),12,!1),t("gleam",Hr(),Gr(!1,"#5fd0ff",.5),160,!1),t("water",new ms(1,1,36,36),this.wet,6,!1),this.pools.get("water").mesh.renderOrder=2;for(const e of["halo","pool","shine","gleam"])this.pools.get(e).mesh.renderOrder=7}warm(t){for(const e of this.pools.values())t?e.w=e.add(0,-500,0):e.drop(e.w)}work;half;stop(){this.half&&(this.half.visible=!1,this.spare.push(this.half)),this.work=this.half=void 0}at(t){return this.course.at(t)}reset(t){for(const e of[...this.views.keys()])this.unview(e);for(const e of[...this.patches.keys()])this.unpatch(e);this.stop(),this.lake&&(this.lake.pool.drop(this.lake),this.lake=null),this.course=t,this.queue=[],this.found.clear(),this.wet.uniforms.tone.value.copy(gf[t.at(0).look][4]),this.wet.uniforms.flow.value=t.at(0).river?1:.15}found=new Map;lake=null;sights(t){const e=this.found.get(t.i);if(e)return e;const n=rM[t.world],s=[];if(this.found.set(t.i,s),t.beyond||t.bare&&!t.river)return s;!t.bare&&!t.last&&this.course.at(t.i+1);const a=(r,o,l)=>{const[c,h]=we(t,o,l);return!t.last&&this.course.segs.some(u=>u!==t&&!u.beyond&&Math.abs(u.i-t.i)<3&&this.away(u,c,h)<r.r+4)?!1:(s.push({...r,x:c,z:h,at:l,s:o,b:r.b??9,y:r.y??0}),!0)};if(t.river)return t.world===6&&t.i%3===1?a({...n.gate[0]},t.len/2,t.river+24):t.world===4&&t.i%3===1&&a({...n.gate[0]},t.len/2,-t.river-13),s;if(t.last)for(const r of n.lamp)a(r,t.len+3+r.s,r.x);else if(t.i){const r=n.way[t.i-1];if(r&&!t.act?.match(/chute/)){const o=t.len*.42;(!t.cuts.some(l=>l.a<o+r.r&&l.b>o-r.r)||r.wet||Math.abs(r.x)>40)&&(a(r,o,r.x)||a(r,o,-r.x))}}else for(const r of n.gate)a(r,r.s,r.x);return s}taken(t,e,n,s){return t.some(a=>this.sights(a).some(r=>Math.hypot(r.x-e,r.z-n)<r.r+s))}away(t,e,n){const s=e-t.ox,a=n-t.oz,r=t.h?s*t.h:-a,o=t.h?a*t.h:s,l=t.i?-De:-28,c=t.beyond?6:t.len;return Math.hypot(Math.max(l-r,0,r-c-De),Math.max(Math.abs(o)-(t.river??(t.bare?9:De)),0))}near(t,e,n){const s=Math.max(0,Math.min(...this.views.keys(),1e9)-1),a=[];for(let r=Number.isFinite(s)&&s<1e8?s:0;r<this.course.segs.length;r++)this.away(this.course.segs[r],t,e)<n&&a.push(this.course.segs[r]);return a}mix=new Array(ga).fill(0);height(t,e,n){let s=1e9,a=0;const r=this.mix;r.fill(0);for(const h of n){const u=this.away(h,t,e),f=1/(1+u*u*u*.02+u);r[h.look]+=f,a+=f,u<s&&(s=u)}let o=0;for(let h=0;h<ga;h++)r[h]&&(r[h]/=a,o+=r[h]*sM(h%ye,t,e,s+De+(h%ye===6&&n[0]?.river?22:0)));for(const h of n)for(const u of this.sights(h)){const f=Math.hypot(t-u.x,e-u.z);if(f<u.r+u.b){const d=be(u.r+u.b,u.r,f);o=o*(1-d)+(u.wet?-3:u.y)*d}}if(o-=s>0?.1:.32,n[0]?.river){this.d=s,this.cut=0;const h=be(5,0,s);return o*(1-h)+(s>0?.3:-2.2)*h}let l=0,c=11;for(const h of n)for(const u of h.cuts){const f=t-h.ox,d=e-h.oz,p=h.h?f*h.h:-d,g=Math.abs(h.h?d*h.h:f);p>u.a&&p<u.b&&g<46&&(l=Math.max(l,1-(h.bare?be(8,26,g):be(20,46,g))),(u.lake||h.world===3||h.world===5)&&(c=2.4))}return this.d=s,this.cut=l,l?o*(1-l)-c*l:o}d=0;cut=0;*patch(t,e){const n=`${t},${e}`,s=(t+.5)*Je,a=(e+.5)*Je,r=this.near(s,a,125);if(this.patches.has(n)||!r.length)return;const o=this.half=this.spare.pop()??this.blank(),l=o.geometry.attributes.position,c=o.geometry.attributes.normal,h=o.geometry.attributes.color,u=[],f=[],d=[],p=t*Je,g=e*Je;for(let y=0;y<=Tn;y++)for(let R=0;R<=Tn;R++)u.push(this.height(p+R*ya,g+y*ya,r)),f.push(this.cut),d.push([...this.mix]),R===Tn&&y===Tn/2&&(yield);yield;const m=r.some(y=>y.world===3||y.world===5||y.cuts.some(R=>R.lake)),x=l.array,M=c.array,w=h.array,_=o.geometry.attributes.fx;let S=0;const v=new Nt,b=new Nt,E=new Nt;for(let y=0;y<Tn;y++)for(let R=0;R<Tn;R++){!R&&y===Tn/2&&(yield);const I=y*(Tn+1)+R,D=I+1,C=I+Tn+1,F=C+1,X=(R+y)%2;for(const B of X?[[I,C,D],[D,C,F]]:[[I,C,F],[I,F,D]]){const Y=B.map(qt=>[qt%(Tn+1)*ya,u[qt],Math.floor(qt/(Tn+1))*ya]),$=Y[1][0]-Y[0][0],tt=Y[1][1]-Y[0][1],xt=Y[1][2]-Y[0][2],wt=Y[2][0]-Y[0][0],Xt=Y[2][1]-Y[0][1],W=Y[2][2]-Y[0][2];let rt=tt*W-xt*Xt,ht=xt*wt-$*W,St=$*Xt-tt*wt;const lt=Math.hypot(rt,ht,St)||1;rt/=lt,ht/=lt,St/=lt;const Lt=p+(Y[0][0]+Y[1][0]+Y[2][0])/3,oe=g+(Y[0][2]+Y[1][2]+Y[2][2])/3,Rt=(Y[0][1]+Y[1][1]+Y[2][1])/3,ne=Math.max(f[B[0]],f[B[1]],f[B[2]]),fe=d[B[0]];v.setRGB(0,0,0);const jt=tn(Lt*.09+31,oe*.09);for(let qt=0;qt<ga;qt++)if(fe[qt]>.02){const Ge=gf[qt],ue=qt%ye,bn=tn(Lt*.11,oe*.11);if(b.copy(Ge[0]).lerp(Ge[1],ue===2?be(.42,.62,tn(Lt*.07,oe*.07)*.75+bn*.25):ue===1?It((Math.floor(Rt/1.4+.3)&1?.05:.6)+be(.35,.7,tn(Lt*.05+7,oe*.05))*.75-.2):be(.3,.75,bn)),b.lerp(Ge[2],be(.93,.72,ht)),ma[ue]!==void 0&&!ne&&Rt<ma[ue]+.55&&b.lerp(Ge[3],.8),qt===11&&!ne&&jt<.38&&b.lerp(E.set(oo[Math.floor(tn(Lt*.14+80,oe*.14)*4.99)]),.7),ne>.1){const He=m?Rt<-1:Rt<-8.2;b.lerp(He?Ge[4]:E.copy(Ge[3]),Math.min(1,ne*1.3))}v.r+=b.r*fe[qt],v.g+=b.g*fe[qt],v.b+=b.b*fe[qt]}const Fe=.95+wa(Math.round(Lt*9),Math.round(oe*9))*.1;for(let qt=0;qt<3;qt++,S+=3)_.setX(S/3,0),x[S]=Y[qt][0],x[S+1]=Y[qt][1],x[S+2]=Y[qt][2],M[S]=rt,M[S+1]=ht,M[S+2]=St,w[S]=v.r*Fe,w[S+1]=v.g*Fe,w[S+2]=v.b*Fe}}l.needsUpdate=c.needsUpdate=h.needsUpdate=_.needsUpdate=!0,o.geometry.computeBoundingSphere(),o.geometry.boundingSphere.radius+=14,o.position.set(p,0,g);const L={mesh:o,copies:[],x:s,z:a,ups:[]};yield,o.visible=!0,this.half=void 0,this.patches.set(n,L),this.scatter(L,p,g,r)}blank(){const t=new Pe,e=Tn*Tn*6;for(const s of["position","normal","color"])t.setAttribute(s,new hi(new Float32Array(e*3),3));t.setAttribute("fx",new hi(new Float32Array(e*2),2));const n=new Te(t,this.ground);return n.receiveShadow=!0,this.group.add(n),n}scatter(t,e,n,s){const a=Va(Math.imul(e+7,73856093)^Math.imul(n+3,19349663)),r=[];this.height(t.x,t.z,s);const o=h=>{let u=0;for(;u<ga-1&&h>this.mix[u];u++)h-=this.mix[u];return u},l=o(a())%ye;for(let h=0;h<pf[l].n;h++){const u=e+a()*Je,f=n+a()*Je,d=this.height(u,f,s),p=this.d+De,g=a(),m=a(),x=o(a())%ye,M=ma[x],w=M!==void 0&&d<M-.7,_=pf[x].list.filter(y=>p>=y.min&&p<=y.max&&(M===void 0||(y.wet?w:d>M+.35)));if(!_.length||this.cut>.02)continue;let S=a()*_.reduce((y,R)=>y+R.w,0),v=_[0];for(const y of _)if(S-=y.w,S<=0){v=y;break}const b=v.size[0]+(v.size[1]-v.size[0])*m,E=v.r*b;if(p<v.min+(b-1)*v.r*.7||this.taken(s,u,f,E+1)||r.some(([y,R,I])=>Math.hypot(y-u,R-f)<I+E)||v.tall&&s.some(y=>{const[R,I]=we(y,y.len,0);return Math.hypot(R-u,I-f)<14+E}))continue;r.push([u,f,E]);const L=v.straight?Math.round(g*4)*(Math.PI/2)+(g-.5)*.25:g*6.283;t.copies.push(this.pools.get(v.m).add(u,v.wet?M:d-.12*b,f,L,b))}const c=aM[s[0]?.look];if(c)for(let h=0;h<Math.ceil(c.n);h++){const u=e+a()*Je,f=n+a()*Je,d=c.low+a()*(c.high-c.low),p=c.m[a()*c.m.length|0];if(a()>c.n/Math.ceil(c.n)||s.some(m=>this.away(m,u,f)<6))continue;const g=this.pools.get(p).add(u,d,f,c.up?0:a()*6,c.size);t.copies.push(g),c.up&&t.ups.push({c:g,x:u,y:d,z:f,v:.4+a()*.6})}}unpatch(t){const e=this.patches.get(t);for(const n of e.copies)n.pool.drop(n);e.mesh.visible=!1,this.spare.push(e.mesh),this.patches.delete(t)}view(t){const e={g:t,marks:[],falls:[],aims:[],copies:[],obs:[],flowers:[],items:[]},n=-t.h*Math.PI/2,s=t.world,a=Va(t.i*977+5);this.views.set(t.i,e);const r=(f,d,p,g=0,m=0,x=1)=>{const[M,w]=we(t,d,p),_=this.pools.get(f).add(M,g,w,n+m,x);_&&e.copies.push(_)},o=(f,d)=>t.cuts.find(p=>p.a<d&&p.b>f);for(const f of this.sights(t)){const d=this.pools.get(f.m).add(f.x,f.wet?ma[s]??0:f.y,f.z,n+(t.last?f.turn??0:(f.turn??0)+(Math.abs(f.at)<1?0:-Math.sign(f.at)*(t.bare?1.57:1.05))),f.size??1);e.copies.push(d)}if(t.river&&s===6)for(let f=3;f<t.len;f+=6)for(const d of[-1,1]){const[p,g]=we(t,f,d*(t.river+8.4));this.taken([t],p,g,2)||r("shrine",f,d*(t.river+8.4),.1,-d*Math.PI/2,1.4)}if(t.bare){t.river&&r("water",t.len/2,0,-.55,0,[t.river*2+5,1,t.len+.4]);return}if(t.beyond)return;for(const f of t.cuts)(f.lake||s===3||s===5)&&r("water",(f.a+f.b)/2,0,-.95,0,[94,1,f.b-f.a]);t.last&&(r(`plaza${t.look}`,t.len+3,0),r(`beacon${s}`,t.len+3,0));const l=t.i?De:-28;for(let f=l;f<t.len+(t.last?-De:De);f+=ae){const d=f<t.len-De?o(f,f+ae):void 0,p=!t.last&&f>=t.len-De;for(let g=0;g<3;g++){if(t.holes.some(m=>m.mask&1<<g&&m.a<f+ae&&m.b>f)){if(t.act==="crumble"){const[m,x]=we(t,f+2,ee(g));e.falls.push({c:this.pools.get(`slab${t.look}-${a()*3|0}`).add(m,0,x,n),s:f,l:g,k:a()})}continue}r(d?.bridge?t.act==="rails"?"track":"planks":t.act==="chute"&&!p?`chute${t.look}`:`slab${t.look}-${a()*3|0}`,f+2,ee(g),0,a()<.5?Math.PI:0)}if(d?.bridge&&r(t.act==="rails"?"hang":"rail",f+2,0),t.act==="chute"&&!p){r(`chuteside${t.look}`,f+2,0);continue}if(!p){if(!d)r(`edge${t.look}`,f+2,0);else continue;if(lM.has(t.look))for(const g of[-4.35,4.35])r("diyos",f+2,g),r("halo",f+2,g,.34,0,1.5);else r(`curb${s}`,f+2,0,-.05)}}t.last||(r(t.turn<0?"signL":"signR",t.len+5.4,0),r(`wall${t.look}`,t.len+4.6,0,-.1),r(`wall${t.look}`,t.len,-t.turn*4.6,-.1,Math.PI/2)),!t.i&&s!==7&&r(`gate${s}`,23,0);const c=(f,d=3)=>f>14&&f<t.len-12&&!o(f-d,f+d)&&t.act!=="chute";for(let f=26+a()*14;f<t.len-(t.last?56:16);f+=(s===3?27:52)+a()*22)if(c(f)){const d=mf[t.look][a()*mf[t.look].length|0];r(d,f,0,0,0,d==="vinegate"?[1.05,1.3,1.2]:1)}if(cM.has(t.look)){for(let f=12,d=0;f<t.len-10;f+=13,d++)if(c(f,1)){const p=d%2?5:-5;r("lamp",f,p,0,d%2?Math.PI:0);const g=p-Math.sign(p)*.6;r("halo",f,g,3,0,3.6),r("pool",f,g,.05,0,[9,1,9])}}const h=(f,d,p)=>{const[g,m]=we(t,f,d);return!o(f-p/2-1,f+p/2+1)&&!this.course.segs.some(x=>x!==t&&Math.abs(x.i-t.i)<3&&this.away(x,g,m)<7)&&!this.taken(this.course.segs.slice(Math.max(0,t.i-1),t.i+2),g,m,p*.45)};if(s===6)for(const f of[-1,1]){for(let d=8;d<t.len-9;d+=8)h(d,f*6,3)&&r("ghat",d,0,0,f>0?0:Math.PI);for(let d=14+f*4;d<t.len-12;d+=16)h(d,f*5.5,1)&&(r("aarti",d,f*5.2,-.1),r("halo",d,f*5.2,1.9,0,3));for(let d=8;d<t.len-6;d+=4.7){const p=f*28.6,[g,m]=we(t,d,p);a()<.8&&h(d,p,4)&&r("shrine",d,p,this.height(g,m,this.near(g,m,60))-.15,-f*Math.PI/2,1.35+a()*.3)}}const u=oM[s];if(u&&!(u.every&&t.i%u.every===u.every-1))for(const f of[-1,1])for(let d=!t.i&&u.open?u.open:13+a()*3;d<t.len-(t.last&&u.open?30:13);){const[p,g]=u.m[a()*u.m.length|0],m=d+g/2,x=f*(u.x+a()*.7),M=f>0?-Math.PI/2:Math.PI/2,[w,_]=we(t,m,x);if(d+=g+a()*1.2,a()<u.gaps||!h(m,x,g)){h(m,f*6.6,2)&&a()<.8&&r(u.fill[a()*u.fill.length|0],m,f*6.7,0,M);continue}s===7&&this.height(w,_,this.near(w,_,60))<.3||r(p,m,x,0,M)}t.i||(r("camp",7.4,2.9),r("halo",7.4,2.9,.6,0,3),r("basket",6.6,-2.3),r("basket",7.7,-2.7,0,1,.8));for(const f of this.marks)f.d>t.s0+12&&f.d<t.s0+t.len-10&&r(f.m,f.d-t.s0,0);for(const f of t.obs){if(f.kind==="man"){e.obs.push(null);continue}const[d,p]=we(t,f.s,An[f.kind].half>2?0:ee(f.lane));e.obs.push(this.pools.get(f.kind==="ball"?"ball0":f.kind+s).add(d,f.kind==="roll"?.74:f.kind==="ball"?-40:0,p,n+(An[f.kind].half>2||f.kind==="high"||f.kind==="yak"?0:(f.seed-.5)*.7)))}for(const f of t.obs){const d=An[f.kind].half>2,p=f.s-An[f.kind].len/2-1.15;if(f.kind==="man"){const[g,m]=we(t,f.s,ee(f.lane));e.marks.push([this.pools.get("foe").add(g,0,m,n)]);continue}e.marks.push(f.kind==="roll"||f.kind==="ball"||f.kind==="yak"||p<4?[]:(d?[0,1,2]:[f.lane]).map(g=>{const[m,x]=we(t,p,ee(g));return this.pools.get(`mark-${Ou[f.kind]}`).add(m,0,x,n)}))}this.more(e);for(const f of t.items){const[d,p]=we(t,f.s,ee(f.lane));e.items.push({a:this.pools.get(`gift-${f.type}`).add(d,f.y??1.15,p,n,f.type==="pearl"?.95:1.25),b:this.pools.get("shine").add(d,f.y??1.2,p,0,f.type==="pearl"?2.2:3)})}}more(t){for(let e=t.flowers.length;e<t.g.flowers.length;e++){const n=t.g.flowers[e],[s,a]=we(t.g,n.s,n.x);t.flowers.push(n.got?null:this.pools.get(n.rare?"poppy":"marigold").add(s,n.y,a))}}unview(t){const e=this.views.get(t),n=s=>s&&s.k>=0&&s.pool.drop(s);e.copies.forEach(n),e.falls.forEach(s=>n(s.c)),e.aims.forEach(n),e.marks.forEach(s=>s.forEach(n)),e.obs.forEach(n),e.flowers.forEach(n),e.items.forEach(s=>{n(s?.a),n(s?.b)}),this.views.delete(t)}update(t,e,n,s,a,r=!1){this.t+=e;const o=t.seg.river?void 0:ma[t.seg.world];o!==void 0&&(this.lake??=this.pools.get("water").add(n,o,a,0,430),this.lake.pool.set(this.lake,n,o,a,0,[430,1,430]));let l=-t.s,c=t.i,h=!1;for(let p=t.i;l<Yr;p++){const g=this.course.at(p);c=p,!this.views.has(p)&&(r||!h||l<Yr-60)&&(this.view(g),h=!0),l+=g.len}this.course.at(c+2);for(const p of this.views.keys())(p<t.i-1||p<t.i&&t.s>34)&&this.unview(p);const u=Math.floor(n/Je),f=Math.floor(a/Je),d=Math.ceil(210/Je);if(r||!this.queue.length){this.queue=[];for(let p=-d;p<=d;p++)for(let g=-d;g<=d;g++){const m=u+g,x=f+p;if(this.patches.has(`${m},${x}`))continue;const M=(m+.5)*Je,w=(x+.5)*Je;this.keep(t,M,w,n,a,0)&&this.queue.push([m,x])}this.queue.sort((p,g)=>Math.hypot(g[0]-n/Je+.5,g[1]-a/Je+.5)-Math.hypot(p[0]-n/Je+.5,p[1]-a/Je+.5))}if(r)for(this.stop();this.queue.length;){const[p,g]=this.queue.pop();for(const m of this.patch(p,g));}else if(e)for(let p=h?1:2;p;p--){if(!this.work){const g=this.queue.pop();if(!g)break;this.work=this.patch(...g)}this.work.next().done&&(this.work=void 0)}for(const[p,g]of this.patches)this.keep(t,g.x,g.z,n,a,26)||this.unpatch(p);for(const p of this.patches.values())for(const g of p.ups)g.y+=g.v*e,g.y>42&&(g.y=7),g.c.pool.set(g.c,g.x+Math.sin(this.t*.5+g.z)*.8,g.y,g.z,0,1.2);for(let p=Math.max(0,t.i-1);p<=t.i+1;p++){const g=this.views.get(p);if(!g)continue;const m=g.g,x=-m.h*Math.PI/2,M=p===t.i;if(g.flowers.length<m.flowers.length&&this.more(g),M)for(const w of g.falls){if(!w.c)continue;const _=(w.s-t.s)/Math.max(12,t.speed)-1.25-w.k*.3;if(_>.75)continue;const[S,v]=we(m,w.s+2,ee(w.l));if(_>0)w.c.pool.set(w.c,S+Math.sin(this.t*55+w.k*9)*.05,Math.sin(this.t*47+w.k*20)*.05,v,x,1,0,Math.sin(this.t*40+w.k*30)*.02);else{const b=-26*_*_;b<-13?(w.c.pool.drop(w.c),w.c=null):w.c.pool.set(w.c,S,b,v,x,1,_*(w.k-.5)*3,_*(w.k*7%1-.5)*3)}}m.obs.forEach((w,_)=>{if(w.kind==="man"&&(w.gone||w.hit||M&&w.s<t.s-1)){for(const I of g.marks[_])I.pool.drop(I);g.marks[_]=[]}const S=g.obs[_];if(!S)return;const[v,b,E]=M?t.where(w):[w.s,ee(w.lane)],L=An[w.kind].half>2,[y,R]=we(m,v,L?0:b);if(w.gone||w.hit&&(w.kind==="low"||w.kind==="roll"||w.kind==="ball")){S.pool.drop(S),g.obs[_]=null;for(const D of g.marks[_])D.pool.drop(D);g.marks[_]=[];const I=g.aims[_];if(I&&(I.pool.drop(I),g.aims[_]=null),w.kind==="ball"&&w.from===void 0)return;M&&Math.abs(w.s-t.s)<40&&this.onGone?.(w,y,.7,R,m.world);return}if(w.kind==="ball"){if(w.from===void 0)return;if(!g.aims[_]){const[I,D]=we(m,w.s,ee(w.lane));g.aims[_]=this.pools.get("aim").add(I,.06,D,x)}if(S.pool.set(S,y,E??.6,R,this.t*5,1.15,this.t*-9),v<t.s-1){S.pool.drop(S),g.obs[_]=null;const I=g.aims[_];I&&(I.pool.drop(I),g.aims[_]=null)}return}if(w.kind==="roll")S.pool.set(S,y,.74,R,x,1,(w.s-v+0)*-1.35);else if(w.kind==="yak"&&M){const I=Math.abs(b-ee(w.lane))>.02;S.pool.set(S,y,I?Math.abs(Math.sin(this.t*9))*.09:0,R,x+(w.side<0?Math.PI:0),1,0,I?Math.sin(this.t*9)*.05:0)}}),m.flowers.forEach((w,_)=>{const S=g.flowers[_];if(S){if(w.got)S.pool.drop(S),g.flowers[_]=null;else if(w.pull){const v=It((t.t-w.pull)/.26),[b,E]=we(m,w.s,w.x),L=v*v;S.pool.set(S,b+(n-b)*L,w.y+(s+.9-w.y)*L,E+(a-E)*L,0,1-.4*L)}else if(m===t.seg&&t.s-w.s>.5){const v=1-(t.s-w.s-.5)/1.3,[b,E]=we(m,w.s,w.x);v>.02?S.pool.set(S,b,w.y,E,0,v):(S.pool.drop(S),g.flowers[_]=null)}}}),m.items.forEach((w,_)=>{const S=g.items[_];w.got&&S&&(S.a&&S.a.pool.drop(S.a),S.b&&S.b.pool.drop(S.b),g.items[_]=null)})}}keep(t,e,n,s,a,r){if(Math.hypot(e-s,n-a)<78+r)return!0;let o=-t.s;for(let l=t.i;o<Yr;l++){const c=this.course.at(l),h=Math.max(0,l===t.i?t.s-20:0),u=Math.min(c.len,Yr-o-(l===t.i,0)),f=e-c.ox,d=n-c.oz,p=c.h?f*c.h:-d,g=c.h?d*c.h:f;if(Math.hypot(Math.max(h-p,0,p-u),g)<100+r)return!0;o+=c.len}return!1}sort(t,e){for(const n of this.pools.values())n.size&&(e||n.stale)&&n.sort(t)}count(){const t={};for(const[e,n]of this.pools)n.size&&(t[e]=`${n.size}/${n.cap}`);return{patches:this.patches.size,spare:this.spare.length,views:this.views.size,pools:t}}}const pM={fight:.8,kalo:.55,dance:.62,crows:.5,kites:1.1,golem:1.3,yeti:1.35,raft:1.35};class nr{constructor(t,e,n=0,s=1){this.kind=t,this.level=e,this.ease=n,this.r=Va(s);const a=e*pM[t];this.hard=1-Math.exp(-(a+1.8)/8),this.pace=Math.max(.78,1+this.hard*.5+a*.008-Math.min(n,3)*.1),this.lives=this.most=3+Math.min(n,2)}kind;level;ease;t=0;since=0;state="play";events=[];lives=3;most=3;have=0;need=1;x=0;y=0;s=0;speed=0;shots=[];safe=0;cool=0;r;hard;pace;won=!1;gift(t){this.lives+=t,this.most+=t}get rate(){return 1}say(t){this.events.push(t)}press(t){}steer(t){}hold(t){}fire(){}tap(t,e){}look;always(t){}end(t){this.state==="play"&&(this.state=t,this.won=t==="won",this.since=0,this.say({is:t}))}hurt(t=""){this.safe>0||this.state!=="play"||(this.lives--,this.safe=1.3,this.say({is:"hurt",kind:t}),this.lives<=0&&this.end("lost"))}shoot(t,e,n=.2){this.cool=.12,this.shots.push({x:this.x+.3,y:this.y+1.1,z:.7,k:0,long:n,to:t,end:e}),this.say({is:"shot"})}step(t){if(this.state!=="over"){this.cool=Math.max(0,this.cool-t),this.safe=Math.max(0,this.safe-t);for(const e of this.shots)(e.k+=t/e.long)>=1&&e.end();this.shots=this.shots.filter(e=>e.k<1),this.t+=t,this.state==="play"?this.run(t):(this.since+=t)>2.1&&(this.state="over",this.say({is:"over"})),this.always(t)}}}class Kn extends nr{lane=1;air=!1;slide=0;open=0;blows=[];hurtAt=-9;foe={x:0,z:15};round=0;vy=0;want=0;plan=[];quota=0;rest=1.2;tired=!1;constructor(t,e,n,s){super(t,e,n,s),this.need=12+3*Math.round(this.hard*3)-Math.min(2,n)*3}press(t){if(this.state==="play")if(t==="left"||t==="right"){const e=It(this.lane+(t==="left"?-1:1),0,2);e!==this.lane&&(this.lane=e,this.say({is:"lane",dir:t}))}else t==="up"?this.want=.16:this.air?(this.vy=Math.min(this.vy,-17),this.slide=.85):(this.slide=.7,this.say({is:"slide"}))}fire(){this.state!=="play"||this.cool>0||this.shoot(()=>[this.foe.x,this.kind==="kalo"?4.2:2.4,this.foe.z],()=>{if(this.open<=0||this.state!=="play"){this.say({is:"bounce"});return}this.have++,this.quota--,this.hurtAt=this.t,this.say({is:"hit",n:this.have}),this.have>=this.need?this.end("won"):this.quota<=0&&(this.open=.001)})}volley(){const t=4+Math.min(3,this.round)+Math.round(this.hard*9),e=this.kind==="yeti"?1:0,n=Math.max(.5,(1-.09*e-.34*this.hard-.05*Math.min(4,this.round))/this.pace),s=(1.36-.24*this.hard)/Math.sqrt(this.pace);let a=this.t+s+.35,r="";const o={golem:[.45,.76],yeti:[.48,.76]}[this.kind]??[.6,.8];for(let l=0;l<t;l++){const c=this.r();let h=c<o[0]?"lane":c<o[1]?"low":"high";h!=="lane"&&h===r&&(h="lane"),r=h,this.plan.push({kind:h,lane:-1,born:a-s,at:a,from:0}),h==="lane"&&this.r()<.15+.12*e+.7*this.hard+.1*this.round&&this.plan.push({kind:h,lane:-2,born:a-s,at:a,from:0}),a+=n*(h==="lane"?1:1.12)}this.round++,this.tired=!1}run(t){const e=this.open>0?.3:1;for(this.foe.x+=(Math.sin(this.t*.9)*2.3*e-this.foe.x)*Math.min(1,t*4),this.open>0?(this.open-=t)<=0&&(this.open=0,this.rest=.75,this.say({is:"shut"})):!this.plan.length&&!this.blows.length&&(this.round&&!this.tired?(this.tired=!0,this.open=3.2-.9*this.hard+.3*Math.min(3,this.ease),this.quota=Math.ceil(this.need/3),this.say({is:"open"})):(this.rest-=t)<=0&&this.volley());this.plan.length&&this.plan[0].born<=this.t;){const n=this.plan.shift(),s=this.blows.find(a=>a.at===n.at);n.kind==="lane"&&(n.lane=s?(s.lane+(this.r()<.5?1:2))%3:this.r()<.88?this.lane:Math.floor(this.r()*3)),n.from=this.foe.x,this.blows.push(n),this.say({is:"aim",kind:n.kind})}for(const n of this.blows)n.at<=this.t&&(n.done=!0,this.say({is:"blow",kind:n.kind,x:n.lane<0?0:ee(n.lane)}),(n.kind==="lane"?Math.abs(this.x-ee(n.lane))<1.25&&this.y<1.25:n.kind==="low"?this.y<.55:!(this.slide>0&&this.y<.4))&&this.hurt(n.kind));this.blows=this.blows.filter(n=>!n.done)}always(t){const e=ee(this.lane),n=qn/.15*t;this.x=Math.abs(e-this.x)<=n?e:this.x+Math.sign(e-this.x)*n,this.slide=Math.max(0,this.slide-t),this.want=Math.max(0,this.want-t);const s=.74;this.want>0&&!this.air&&(this.air=!0,this.vy=8/s,this.want=this.slide=0,this.say({is:"jump"})),this.air&&(this.vy-=16/(s*s)*t,this.y+=this.vy*t,this.y<=0&&(this.y=0,this.air=!1,this.say({is:"land"})))}}const xf=1.8,mM={left:"right",right:"left",up:"down",down:"up"};class Qn extends nr{notes=[];beat;last;doneAt=-9;row=0;n=-1;late;constructor(t,e,n,s){super(t,e,n,s),this.beat=60/(100*(.96+.42*this.hard-.07*Math.min(n,3))),this.late=.28-.07*this.hard,this.lives=this.most=6-Math.round(2*this.hard)+Math.min(n,3);const a=["left","right","up","down"],r=8+Math.round(4*this.hard);let o=0;for(let l=0;l<r;l++)for(let c=0;c<4;c++){if(c===3&&this.r()>.2+.7*this.hard)continue;const h=this.beat*(5+l*4+c);if(this.r()<.74){const u=[0,1,2,3].filter(f=>f!==o);o=u[Math.floor(this.r()*u.length)]}this.notes.push({at:h,dir:a[o],flip:e>6&&l>1&&this.r()<.07+.13*this.hard}),l>2&&c<3&&this.r()<.4*this.hard&&this.notes.push({at:h+this.beat/2,dir:a[o],flip:this.notes[this.notes.length-1].flip})}this.need=this.notes.length}press(t){if(this.state!=="play")return;const e=this.notes.find(s=>!s.done&&Math.abs(s.at-this.t)<this.late+.03);if(!e)return;const n=Math.abs(e.at-this.t);if((e.flip?mM[e.dir]:e.dir)!==t){n<.2&&this.miss(e);return}e.done="hit",this.last=e,this.doneAt=this.t,this.row++,this.say({is:"good",dir:t,n:n<.09?1:0}),this.row%12===0&&this.lives<this.most&&(this.lives++,this.say({is:"heal"})),this.count()}count(){this.have=this.notes.filter(t=>t.done).length,this.have>=this.need&&this.end("won")}miss(t){t.done="miss",this.last=t,this.doneAt=this.t,this.row=0,this.lives--,this.say({is:"miss"}),this.lives<=0?this.end("lost"):this.count()}run(){const t=Math.floor(this.t/(this.beat/2));t!==this.n&&(this.n=t,this.say({is:"beat",n:t}));for(const e of this.notes)!e.done&&this.t>e.at+this.late&&this.state==="play"&&this.miss(e)}}class Hu extends nr{things=[];length=0;put(t,e,n,s=0){this.things.push({kind:t,s:e,x:n,y:s,seed:this.r()})}get wag(){return .95+.5*this.hard}at(t){if(t.kind==="croc")return[t.x+Math.sin(this.t*this.wag+t.seed*6)*2,0];const e=this.t*1.3+t.seed*6;return t.kind==="light"&&!t.y?[It(t.x+Math.sin(e)*1.7*this.hard,-dn,dn),0]:t.kind==="crow"?[t.x+Math.sin(e)*1.5*this.hard,t.y+Math.cos(e*1.2)*.9*this.hard]:[t.x,t.y]}finish(){this.have>=this.need?this.end("won"):this.s>this.length&&this.end("lost")}}const dn=6;class Yn extends Hu{air=!1;to=0;push=0;vy=0;want=0;constructor(t,e,n,s){super(t,e,n,s),this.speed=14*this.pace;const a=this.r,r=this.speed;let o=r*2.6,l=0,c=-1;const h=(f,d,p=0)=>{this.put("light",f,It(d,-dn,dn),p)},u=1.02-.27*this.hard;for(;o<r*34;){let f=Math.floor(a()*4);if(f===c&&(f=(f+1)%4),c=f,f===0){const d=It(l+(a()<.5?-1:1)*(3+a()*3),-dn+1,dn-1);for(let p=0;p<4;p++)h(o+p*r*.36,l+(d-l)*(.5-Math.cos(Math.PI*p/3)/2));a()<this.hard*.5&&this.put("rock",o+r*.7,d>0?d-4.4:d+4.4),l=d,o+=r*1.8*u}else if(f===1){const d=It(l+(a()-.5)*9,-dn+1,dn-1);for(let p=-dn;p<=dn;p+=2.4)Math.abs(p-d)>2.7&&a()<.75+.15*this.hard&&this.put("rock",o,p+(a()-.5)*.5);h(o,d),h(o+r*.35,d),l=d,o+=r*1.5*u}else if(f===2){if(this.put("log",o,0),h(o,l,1.9),h(o+r*.5,l),a()<this.hard*.6){const d=l>0?-1:1;this.put("rock",o+r*.62,l),h(o+r*.85,l+d*4),l+=d*4,o+=r*.35}o+=r*1.5*u}else{const d=l>0?-2.6:2.6;this.put("croc",o,d),h(o,-d*1.7),a()<.6&&h(o+r*.4,-d*1.4),l=-d*1.5,o+=r*1.5*u}}this.length=o,this.need=Math.round(this.reach*(.72+.17*this.hard))-3*Math.min(n,3),this.hard>.93&&(this.lives--,this.most--)}get reach(){const t=this.things.filter(e=>e.kind==="light").sort((e,n)=>e.s-n.s).map(e=>(this.t=e.s/this.speed,{t:this.t,x:this.at(e)[0],n:1}));return this.t=0,t.forEach((e,n)=>{for(let s=Math.max(0,n-9);s<n;s++){const a=t[s];Math.abs(e.x-a.x)<.9+8.5*(e.t-a.t)&&(e.n=Math.max(e.n,a.n+1))}}),Math.max(...t.map(e=>e.n))}steer(t){this.to=It(this.to+t,-dn,dn)}hold(t){this.push=t}press(t){t==="up"&&(this.want=.16)}run(t){this.s+=this.speed*t;for(const e of this.things){const n=e.s-this.s;if(e.got||e.past||n>3)continue;const[s]=this.at(e),a=Math.abs(s-this.x);e.kind==="light"?Math.abs(n)<1.2&&a<1.7&&Math.abs(e.y-this.y)<1.7&&(e.got=!0,this.have++,this.say({is:"got",x:s,y:e.y})):Math.abs(n)<(e.kind==="log"?.8:1.3)&&(e.kind==="log"?this.y<.6:a<(e.kind==="croc"?2:1.75)&&this.y<1.15)&&(e.past=!0,this.hurt(e.kind)),n<-2&&(e.past=!0)}this.finish()}always(t){this.push?this.to=It(this.x+this.push*2.2,-dn,dn):Math.abs(this.to-this.x)>7&&(this.to=this.x+Math.sign(this.to-this.x)*7);const e=10.5*t;this.x=Math.abs(this.to-this.x)<=e?this.to:this.x+Math.sign(this.to-this.x)*e,this.want=Math.max(0,this.want-t),this.want>0&&!this.air&&(this.air=!0,this.want=0,this.vy=8/.78,this.say({is:"jump"})),this.air&&(this.vy-=16/(.78*.78)*t,this.y+=this.vy*t,this.y<=0&&(this.y=0,this.air=!1,this.say({is:"splash"}))),this.state!=="play"&&(this.s+=this.speed*t*Math.max(0,1-this.since/1.8))}}const oi=[3.3,2.7,3];class Mi extends Hu{col=1;row=1;y=oi[2]+oi[1];constructor(t,e,n,s){super(t,e,n,s),this.speed=15.5*this.pace;const a=this.r,r=this.speed;let o=1,l=1,c=0,h=r*2.6;const u=d=>(d-1)*oi[0],f=d=>oi[2]+d*oi[1];for(;c<25;h+=r*(1.22-.4*this.hard+a()*.1),c++){const d=a()<.2+.4*this.hard,p=[];for(let m=0;m<3;m++)for(let x=0;x<3;x++)Math.abs(m-o)+Math.abs(x-l)===(d?2:1)&&p.push([m,x]);[o,l]=p[Math.floor(a()*p.length)],this.put("ring",h,u(o),f(l));const g=a();if(!(c<3))if(g<.22)for(let m=0;m<3;m++)m!==o&&this.put("cloud",h,u(m),f(l));else if(g<.42)for(let m=0;m<3;m++)m!==l&&this.put("cloud",h,u(o),f(m));else for(let m=0,x=1+Math.floor(a()*(1.6+2.4*this.hard));m<x;m++){const M=Math.floor(a()*3),w=Math.floor(a()*3);(M!==o||w!==l)&&!this.things.some(_=>_.s===h&&_.x===u(M)&&_.y===f(w))&&this.put("crow",h,u(M),f(w))}}this.length=h,this.need=Math.round(18+4.2*this.hard-2*Math.min(n,3))}press(t){if(this.state!=="play")return;const e=It(this.col+(t==="left"?-1:t==="right"?1:0),0,2),n=It(this.row+(t==="down"?-1:t==="up"?1:0),0,2);(e!==this.col||n!==this.row)&&(this.col=e,this.row=n,this.say({is:"lane",dir:t}))}run(t){this.s+=this.speed*t;for(const e of this.things){const n=e.s-this.s;if(e.got||e.past||n>.4)continue;const[s,a]=this.at(e),r=Math.abs(s-this.x),o=Math.abs(a-this.y);e.past=!0,e.kind==="ring"?r<1.75&&o<1.6?(e.got=!0,this.have++,this.say({is:"got",x:e.x,y:e.y})):this.say({is:"miss"}):r<1.45&&o<1.25&&this.hurt(e.kind)}this.finish()}always(t){const e=(n,s,a)=>Math.abs(s-n)<=a*t?s:n+Math.sign(s-n)*a*t;this.x=e(this.x,(this.col-1)*oi[0],oi[0]/.2),this.y=e(this.y,oi[2]+this.row*oi[1],oi[1]/.2),this.state!=="play"&&(this.s+=this.speed*t*Math.max(.2,1-this.since/2.4))}}class rs extends nr{crows=[];pick=-1;next=1.4;n=0;constructor(t,e,n,s){super(t,e,n,s),this.lives=this.most=5-Math.round(this.hard*2)+Math.min(n,2),this.need=Math.round(13+13*this.hard-2*Math.min(n,3))}at(t,e=this.t){const n=It((e-t.born)/t.long),s=Math.sin(e*2.2+t.seed*9)*.5;if(t.kind==="diver"){const a=n*n;return[t.side*9*(1-n)+s*(1-n),9.5*(1-a)+1.4*a+Math.sin(n*3.1)*1.5,27*(1-n)+1.2]}return[t.side*(n*7.5+Math.sin(n*5+t.seed*6)*1.6),3.4+Math.sin(n*2.6)*(3.4+t.seed*2.4)+s,15-n*2+t.seed*3]}hit(t,e){if(this.state!=="play"||this.cool>0)return;const n=e??[0,8,22];if(!t){this.shoot(()=>n,()=>{},.3);return}t.aimed++,this.shoot(()=>this.at(t),()=>{if(t.gone)return;if(t.hp--,t.aimed--,t.hp>0){this.say({is:"bounce"});return}t.gone="hit",this.have++;const[s,a,r]=this.at(t);this.say({is:"hit",n:this.have,x:s,y:a,z:r}),this.have>=this.need&&this.end("won")},.17)}get list(){return this.crows.filter(t=>!t.gone&&t.hp>t.aimed)}tap(t,e){let n,s=.28;if(this.look)for(const a of this.list){const[r,o]=this.look(...this.at(a)),l=Math.hypot(r-t,o-e);l<s&&(s=l,n=a)}this.hit(n,[t*9,5+e*6,20])}fire(){this.hit(this.chosen())}chosen(){const t=this.list;let e=t.find(n=>n.n===this.pick);return e||(e=t.sort((n,s)=>n.born+n.long-s.born-s.long)[0],this.pick=e?.n??-1),e}press(t){if(t==="up"){this.fire();return}if(t==="down")return;const e=this.list.sort((s,a)=>this.at(s)[0]-this.at(a)[0]),n=e.findIndex(s=>s.n===this.pick);e.length&&(this.pick=e[It(n+(t==="left"?-1:1),0,e.length-1)].n)}run(t){if((this.next-=t)<0){const e=this.r(),n=this.n>3&&e<.18+.14*this.hard?"diver":this.n>6&&e>.86?"big":"thief";this.crows.push({n:this.n++,kind:n,side:this.r()<.5?-1:1,born:this.t,long:(n==="big"?5.4:n==="diver"?3.4:4.1)/this.pace,hp:n==="big"?3:1,seed:this.r(),aimed:0}),this.say({is:"aim",kind:n}),this.next=(1.04-.36*this.hard-.25*It(this.t/24))/Math.sqrt(this.pace)*(.8+this.r()*.4)}for(const e of this.crows)!e.gone&&this.t>e.born+e.long&&(e.gone="away",this.lives--,this.say({is:e.kind==="diver"?"hurt":"gone",kind:e.kind}),this.lives<=0&&this.end("lost"));this.crows=this.crows.filter(e=>!e.gone)}}const gM={thug:{name:"Stick fighter",hp:92,quick:.94,hit:18,mind:[.5,.85],combo:1,trick:0},knife:{name:"Knife fighter",hp:76,quick:1.16,hit:16,mind:[.34,.76],combo:2,trick:.12},brute:{name:"Ogre of the gate",hp:104,quick:.82,hit:32,mind:[.44,.62],combo:1,trick:.05},captain:{name:"Captain",hp:88,quick:1.08,hit:22,mind:[.36,.7],combo:2,trick:.18},lord:{name:"Andhakar",hp:140,quick:1.04,hit:22,mind:[.38,.7],combo:3,trick:.2}},bf=[["thug"],["thug","knife"],["knife","thug"],["brute","knife"],["knife","captain"],["brute","captain"],["thug","knife","captain"],["knife","captain","brute"],["captain","brute","captain"]],Vu=(i,t)=>i==="kalo"?t>9?t>17?["captain","knife","lord"]:["captain","lord"]:["lord"]:bf[Math.min(bf.length-1,Math.floor(t<3?t/2:1+t/3.2))],xM=.4,bM=.13,_M=.52,MM={chop:["stepL","stepR"],swing:["duck"],sweep:["hop"]};class Xe extends nr{men;n=0;me={act:"guard",t:0,long:1};him={act:"enter",t:0,long:1.1};next;hitAt=-9;sharp=!1;row=0;rest=0;plan=[];slow=0;want=0;wish;wishFor=0;landed=!0;turned=!1;angry=!1;rows=0;fresh=!0;constructor(t,e,n,s){super(t,e,n,s),this.lives=this.most=100;const a=Vu(t,e),r=1+.6*this.hard-.08*Math.min(n,3);this.men=a.map(o=>{const l=gM[o],c=Math.round(l.hp*r);return{...l,look:o,hp:c,most:c}}),this.need=this.men.length}gift(t){this.lives+=t*25,this.most+=t*25}get man(){return this.men[Math.min(this.n,this.men.length-1)]}get rate(){return this.slow>0?.32:1}get near(){return this.him.act.endsWith("Up")?It(this.him.t/this.him.long):0}i(t,e){this.me={act:t,t:0,long:e}}he(t,e){this.him={act:t,t:0,long:e}}get busy(){return this.me.act==="hurt"?this.me.t<.3:["cut","back","kick"].includes(this.me.act)?this.me.t<.2:!1}press(t){this.state==="play"&&(this.wish=t,this.wishFor=.18,this.want=0)}fire(){this.state==="play"&&(this.want=.24)}wind(t){const e=this.man,n=this.next=this.plan.shift();this.turned=!1,this.he(`${n}Up`,Math.max(t?.76:.66,(t?1.14:.98)*(1+.07*Math.min(4,this.ease))/(e.quick*this.pace*(this.angry?1.12:1)))),this.say({is:"aim",kind:n})}attack(){const t=this.man,e=1+Math.floor(this.r()*(t.combo+(this.angry?1:0)+.3+this.hard*1.5)),n=()=>{const s=this.r();return s<t.mind[0]?"chop":s<t.mind[1]?"swing":"sweep"};this.plan=[];for(let s=0;s<Math.min(4,e);s++){let a=n();a===this.plan[s-1]&&this.r()<.6&&(a=n()),this.plan.push(a)}this.level<2&&!this.n&&this.rows<3&&(this.plan=[["chop","swing","sweep"][this.rows]]),this.rows++,this.wind(!0)}struck(){const t=this.man,e=this.him,n=this.row;if(this.landed=!0,e.act==="open"||e.act==="hurt"){const s=this.me.act==="kick",a=(s?21:14)*(this.sharp?1.6:1);if(t.hp=Math.max(0,t.hp-a),this.hitAt=this.t,this.row=n+1,this.say({is:"hit",n:Math.round(a),kind:s?"kick":"cut"}),t.hp<=0){this.he("fallen",1.25),this.slow=.42,this.have=this.n+1,this.say({is:"ko",n:this.need-this.have});return}if(!this.angry&&t.look==="lord"&&t.hp<t.most/2){this.angry=!0,this.he("hurt",.7),this.rest=.5,this.sharp=!1,this.say({is:"next",kind:"angry"});return}s?(this.he("hurt",.5),this.rest=.45,this.sharp=!1,this.row=0):e.act==="open"&&(e.long=Math.max(e.long,e.t+.3))}else e.act.endsWith("Up")&&e.long-e.t<.2?(this.i("parry",.4),this.he("open",1.5-.35*this.hard),this.plan=[],this.sharp=!0,this.slow=.12,this.row=0,this.say({is:"parry"})):e.act.endsWith("Up")?(t.hp=Math.max(1,t.hp-3),this.hitAt=this.t,this.row=0,this.say({is:"bounce"})):(e.act==="guard"||e.act==="block")&&(this.he("block",.32),this.rest=.02,this.row=0,this.say({is:"clash"}))}run(t){const e=this.man,n=this.me,s=this.him;if(this.slow=Math.max(0,this.slow-t),n.t+=t,s.t+=t,this.wishFor=Math.max(0,this.wishFor-t),this.want=Math.max(0,this.want-t),this.wish&&this.wishFor>0&&!this.busy){const o={left:"stepL",right:"stepR",up:"hop",down:"duck"}[this.wish];n.act===o&&n.t<.3||(this.i(o,_M),this.say({is:this.wish==="up"?"jump":this.wish==="down"?"slide":"lane",dir:this.wish})),this.wish=void 0,this.landed=!0}const a=["stepL","stepR","hop","duck"].includes(n.act)&&n.t<.26;this.want>0&&!this.busy&&!a&&s.act!=="fallen"&&s.act!=="enter"&&(this.want=0,this.t-this.hitAt>.75&&(this.row=0),this.i(["cut","back","kick"][this.row%3],xM),this.landed=!1,this.say({is:"swish"})),!this.landed&&this.me.t>=bM&&["cut","back","kick"].includes(this.me.act)&&this.struck(),this.me.act!=="guard"&&this.me.t>=this.me.long&&this.i("guard",1);const r=this.him;if(!(r!==s&&r.t===0))if(r.act==="enter")r.t>=r.long&&(this.he("guard",9),this.rest=this.fresh?.8:.5,this.fresh=!1);else if(r.act==="guard")(this.rest-=t)<=0&&this.attack();else if(r.act==="block"||r.act==="hurt")r.t>=r.long&&this.he("guard",9);else if(r.act==="open")r.t>=r.long&&(this.he("guard",9),this.sharp=!1,this.rest=(.5+this.r()*.7)/this.pace);else if(r.act.endsWith("Up")){if(!this.turned&&r.t>r.long*.45&&(this.turned=!0,this.r()<e.trick+.36*Math.max(0,this.hard-.12))){const o=["chop","swing","sweep"].filter(l=>l!==this.next);this.next=o[Math.floor(this.r()*2)],this.him={act:`${this.next}Up`,t:r.long*.42,long:r.long+.1},this.say({is:"aim",kind:this.next});return}if(r.t>=r.long){const o=this.next,l=MM[o].includes(this.me.act)&&this.me.t<.46,c=!this.plan.length;if(this.say({is:"blow",kind:o}),l){const h=this.me.t<.2;this.sharp=this.sharp||h&&c,h&&(this.slow=.1),this.say({is:"dodge",n:h?1:0})}else{const h=Math.round(e.hit*(1.4+.12*this.hard));if(this.lives=Math.max(0,this.lives-h),this.i("hurt",.5),this.row=0,this.sharp=!1,this.say({is:"hurt",kind:o,n:h}),this.lives<=0){this.he(o,.5),this.end("lost");return}}this.after=c?l?"open":"guard":"wind",this.he(o,c?.3:.2)}}else if(r.act==="fallen"){if(r.t>=r.long){if(this.n+1>=this.men.length){this.end("won");return}this.n++,this.angry=!1;const o=this.lives;this.lives=Math.min(this.most,this.lives+12),this.lives>o&&this.say({is:"heal"}),this.he("enter",1),this.say({is:"next",kind:this.man.name})}}else r.t>=r.long&&(this.after==="wind"?this.wind(!1):this.after==="open"?(this.he("open",1.32-.42*this.hard+(this.sharp?.3:0)+.12*Math.min(3,this.ease)),this.say({is:"open"})):(this.he("guard",9),this.rest=(.6+this.r()*.6)/this.pace))}after="guard";always(t){const e=this.me.act,n=e==="stepL"?-.75:e==="stepR"?.75:0,s=this.me.t>.34;this.x+=((s?0:n)-this.x)*(1-Math.exp(-t*(s?9:17))),this.state!=="play"&&(this.me.t+=t,this.him.t+=t)}}const vM=(i,t,e=0,n=1)=>new{crows:rs,raft:Yn,dance:Qn,kites:Mi,golem:Kn,yeti:Kn,fight:Xe,kalo:Xe}[i](i,t,e,n),wM=new vn,yM=new jn,SM=new Zt,EM=new U,TM=new U;class AM{group=new qe;all={};constructor(t){const e=()=>z().ring(.98,.1,"#ff2f56",{r:[Math.PI/2,0,0],glow:1.5},Math.PI*2,26).cyl(.42,.42,.03,16,"#ff2f56",{glow:1.2}).done(),n=()=>z().ring(1.15,.07,"#ffd60a",{glow:1.6},Math.PI*2,26).done();for(const[s,a]of Object.entries({...h3,pad:{make:e,cap:4},pick:{make:n,cap:1},snowball:{make:()=>Be.thing("ball",0),cap:6,cast:!0}})){const r=new jf(a.make(),t,a.cap);r.count=0,r.frustumCulled=!1,r.castShadow=!!a.cast,this.all[s]=r,this.group.add(r)}}clear(){for(const t of Object.values(this.all))t.count=0}put(t,[e,n,s],a=0,r=1,o=0,l=0){const c=this.all[t];c.count>=c.instanceMatrix.count||c.setMatrixAt(c.count++,SM.compose(EM.set(e,n,s),yM.setFromEuler(wM.set(o,a,l,"YXZ")),TM.setScalar(r)))}done(){for(const t of Object.values(this.all))t.visible=t.count>0,t.count&&(t.instanceMatrix.needsUpdate=!0)}warm(t){if(this.clear(),t)for(const e of Object.keys(this.all))this.put(e,[0,-500,0]);for(const e of Object.values(this.all))e.visible=t;t&&this.done()}}class RM{group=new qe;pile;golem;lakhe;men;first="thug";body="";bodyAt=9;flame=new qe;lit=0;on=!1;t=0;arrive=0;who="";swing=1;constructor(t,e,n){this.pile=new AM(t),this.golem=new f3(e),this.lakhe=new La("lakhe",n),this.men=Object.fromEntries(Object.keys(io).map(s=>[s,new La(io[s],n)]));for(const[s,a,r,o]of[[.95,3.2,"#ff7a1c",0],[.68,2.6,"#ffb52e",.05],[.4,1.8,"#fff0a8",.1]]){const l=new Te(z().cone(s,a,9,r,{p:[0,a/2,0],glow:2.2,sway:.09}).ball(s*.98,r,{p:[0,.1,0],s:[1,.6,1],glow:2.2},10).done(),t);l.position.y=o,this.flame.add(l)}this.group.add(this.pile.group,this.golem.root,this.lakhe.root,this.flame,...Object.values(this.men).map(s=>s.root)),this.hide()}hide(){this.who="",this.golem.root.visible=this.lakhe.root.visible=this.flame.visible=!1;for(const t of Object.values(this.men))t.root.visible=!1;this.body="",this.lit=0,this.on=!1,this.pile.clear(),this.pile.done()}meet(t,e="thug"){this.arrive=0,this.who=t,this.first=e,this.body="";for(const n of Object.values(this.men))n.root.visible=!1;this.lit=0,this.on=!1}lamp(t,e){if(this.t+=e,this.lit+=((this.on?1:0)-this.lit)*(1-Math.exp(-e*3.2)),this.flame.visible=this.lit>.02,!this.flame.visible)return;const[n,s,a]=t(0,B_-.1,18);this.flame.position.set(n,s,a),this.flame.children.forEach((r,o)=>{const l=this.lit*(1+Math.sin(this.t*(9+o*3)+o)*.07);r.scale.set(this.lit*(1+Math.sin(this.t*7+o*2)*.05),l,this.lit)})}draw(t,e,n,s,a,r){this.arrive=Math.min(1,this.arrive+s/.7);const o=t,l=1-this.arrive,c=l*l,h=this.pile,u=n+Math.PI;h.clear();const f=o instanceof Kn?o:void 0,d=f?.foe??{x:0,z:13.5},p=f?f.have/f.need:r==="won"?1:0,g=!!f&&f.open>0&&f.state==="play",m=f?f.t-f.hurtAt:9,x=r==="won"?5.4:0;this.golem.root.visible=this.who==="golem",this.lakhe.root.visible=this.who==="dance",this.swing+=((r==="won"?1:0)-this.swing)*(1-Math.exp(-s*3));const M=this.swing*x;if(this.who==="golem"&&(this.golem.root.position.set(...e(d.x*(1-this.swing)+M,-c*6,d.z)),this.golem.root.rotation.y=u+Math.PI,this.golem.move(s,{open:g,share:p,hit:m,done:r==="won"})),(this.who==="fight"||this.who==="kalo")&&this.fighters(o instanceof Xe?o:void 0,e,u,s,r,c),this.who==="yeti"){const _=a.root;_.visible=!0,_.position.set(...e(d.x*(1-this.swing)+M*.62,c*14,d.z-this.swing*6)),_.scale.setScalar(2.7),_.rotation.y=u,a.move(r==="won"?"cheer":r==="lost"?"dance":g?"sad":"taunt",s,0,0)}if(this.who==="dance"){const _=this.lakhe,S=o instanceof Qn?o:void 0;_.root.scale.setScalar(1.12),_.root.position.set(...e(S||r?1.75+this.swing*.8:1.2,c*10,S||r?1.6:7)),_.root.rotation.y=u+(S?0:.1);const v=S?.notes.find(b=>b.at>S.t-.1);_.pose=S&&v&&v.at-S.t<S.beat*.8?v.dir==="left"?"right":v.dir==="right"?"left":v.dir:void 0,_.move(r==="won"?"cheer":S?"dance":"idle",s,0,0)}const w=(_,S,v)=>e(_,S,v);if(f)for(const _ of f.blows){const S=_.at-_.born,v=It((f.t-_.born)/S),b=d.z*(1-v);if(_.kind==="lane"){const E=ee(_.lane);h.put("pad",w(E,.06,0),n,1.5-.5*v);{const L=It((v-.12)/.88);L>0&&h.put(f.kind==="yeti"?"snowball":"boulder",w(_.from+(E-_.from)*L,3.4*(1-L)+.6+Math.sin(L*Math.PI)*3.4,d.z*(1-L)),n+f.t*3,f.kind==="yeti"?1.2:1.05,f.t*7)}}else h.put((_.kind==="low"?{golem:"waveStone",yeti:"waveSnow"}:{golem:"sweepLog",yeti:"sweepIce"})[f.kind],w(0,_.kind==="low"?Math.sin(f.t*22)*.05:0,b),n)}if(o instanceof rs)for(const _ of o.crows){const[S,v,b]=o.at(_),[E,,L]=o.at(_,o.t+.12),y=Math.sin(o.t*15+_.seed*20)>0,R=_.kind==="thief"?"thief":_.kind==="diver"?"diver":"big",I=Math.atan2(E-S,-(L-b));h.put(R+(y?"U":"D"),w(S,v+(y?-.06:.1),b),n-I+Math.PI,_.kind==="big"?1.75:1.2),this.keys&&o.pick===_.n&&h.put("pick",w(S,v,b),n,_.kind==="big"?1.6:1.1)}if(o instanceof Yn){h.put("raft",w(o.x,o.y-.42+Math.sin(o.t*2.6)*.05,0),n,1,Math.sin(o.t*2.1)*.03+(o.air?.12:0),Math.sin(o.t*1.7)*.03);for(const _ of o.things){const S=_.s-o.s;if(_.got||S<-9||S>130)continue;const[v]=o.at(_),b=Math.sin(o.t*2+_.seed*20)*.07;if(_.kind==="light")h.put("floating",w(v,_.y-.4+b,S),_.seed*6,1.25);else if(_.kind==="rock")h.put("stone",w(v,-.5,S),_.seed*6,1.05+_.seed*.2);else if(_.kind==="log")h.put("trunk",w(0,-.4+b,S),n);else{const E=Math.cos(o.t*o.wag+_.seed*6)>0;h.put(this.crocs?"croc":"adrift",w(v,-.45+b,S),n+(E?Math.PI:0))}}}if(o instanceof Mi)for(const _ of o.things){const S=_.s-o.s;if(S<-7||S>130||_.got&&S<.5)continue;const[v,b]=o.at(_);h.put(_.kind==="ring"?"ring":_.kind==="crow"?"blackkite":"stormcloud",w(v,b+(_.kind==="ring"?.6:.6+Math.sin(o.t*3+_.seed*9)*.12),S),n,1,0,_.kind==="crow"?Math.sin(o.t*2.4+_.seed*9)*.25:0)}if(o)for(const _ of o.shots){const[S,v,b]=_.to(),E=It(_.k);h.put("shot",w(_.x+(S-_.x)*E,_.y+(v-_.y)*E+Math.sin(E*Math.PI)*.5,_.z+(b-_.z)*E),n,1.1,0,o.t*16)}h.done()}keys=!1;crocs=!1;blow(t,e){this.who==="golem"&&this.golem.throw(t==="lane"?Math.sign(e)||1:0)}fighters(t,e,n,s,a,r){const o=t?t.man.look:this.first,l=this.men[o];for(const[d,p]of Object.entries(this.men))p.root.visible=d===o||d===this.body;if(this.bodyAt+=s,!t){this.body="",l.root.visible=a!=="won",l.root.position.set(...e(a?.3:r*5,0,a?3.2:6.5)),l.root.rotation.y=n,l.move(r>.02?"run":"idle",s,1.5);return}const c=t.him,h=It(c.t/c.long),u=c.act==="enter"?2.3+(1-h)*5:2.3,f=n+Math.atan2(t.x*.8,2.3);if(c.act==="fallen"&&h>.8&&(this.body=o,this.bodyAt=0),l.root.position.set(...e(0,0,u)),l.root.rotation.y=f,l.clip=[c.act==="hurt"&&t.row%2?"hurt2":c.act,h],l.move(c.act==="enter"?"run":"clip",s,c.act==="enter"?1.5:0),this.body&&this.body!==o){const d=this.men[this.body];d.root.position.set(...e(.9,0,2.9)),d.clip=["fallen",1],d.move("clip",s),this.bodyAt>6&&(this.body="")}else this.body===o&&c.act!=="fallen"&&(this.body="");if(c.act.endsWith("Up")){const d=io[o],p=t.near;this.pile.put(t.next==="chop"?"tellSide":t.next==="swing"?"tellDown":"tellUp",e(0,2.12*(d.tall??1)+.18,u-.1),n+Math.PI,.72+p*.5)}}}const ns=[["#d9c7a0","#b7a57e"],["#e8c48a","#d2a266"],["#ffffff","#dfeefb"],["#b98a86","#8d6470"],["#d2c48a","#a89a68"],["#d9a58a","#b07a62"],["#d6cbb4","#a89c86"],["#d9cfae","#a8b088"]],CM=[["#8d8672","#7a5236","#f08a24"],["#e0ad45","#7a5236","#f08a24"],["#bfe3f8","#8ccaf0"],["#b98a4a","#d6862f"],["#b5703f","#77a94c"],["#b98a4a","#d6862f"],["#d6862f","#b9ad96"],["#1f73c4","#ffb01e"]],xa=(i,t)=>{let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},_f=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;class PM{renderer;scene=new Zc;camera=new On(60,1,.25,1500);world=new dM;sky=new Pb(0);figures=Pa("figure");people=Pa("figure");hero;yeti;sun=new _l("#fff",3);fill=new mh("#fff","#888",1.5);key=new _l("#fff4e2",.9);air=new Lb;specks=new Ib;streaks=new Db;guests=new nM(this.figures);spots=[Qh(),Qh()];bubble;yaw=0;heroYaw=Math.PI;off=new U;fov=60;shake=0;lift=0;trail=[];gap=9;stepped=0;last=new U;side=0;tq=0;pop=0;show=new RM(this.world.still,this.figures,this.people);trial;there=!1;won="";cam=0;tall=0;lampAt;intro=1;going=!1;quality=0;slowFor=0;frames=[];w=1;h=1;a=new U;b=new U;c=new U;e=new U;constructor(t){this.renderer=new Xx({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ta,this.renderer.shadowMap.autoUpdate=!1,this.scene.fog=new q0("#fff",40,150),this.sun.castShadow=!0;const e=this.sun.shadow.camera;e.left=e.bottom=-27,e.right=e.top=27,e.near=1,e.far=130,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.sun.shadow.intensity=.62,this.bubble=new Te(new tr(1.12,28,18),Nb()),this.bubble.renderOrder=10,this.bubble.visible=!1,this.yeti=new La("yeti",this.people),this.yeti.root.visible=!1,this.camera.add(this.streaks.mesh);for(let n=0;n<9;n++){const s=new La(io[n%2?"knife":"thug"],this.people);s.root.visible=!1,this.idle.push(s),this.scene.add(s.root)}this.scene.add(this.sky.group,this.world.group,this.guests.group,this.sun,this.sun.target,this.key,this.key.target,this.fill,this.air.points,this.specks.points,this.yeti.root,this.bubble,this.camera,this.show.group,...this.spots),this.world.onGone=(n,s,a,r,o)=>this.specks.burst(s,a,r,26,n.kind==="ball"?["#ffffff","#dfeefb"]:[...ns[o],...CM[o]],{speed:8,up:6,size:.34,life:.8,drag:15,spread:1}),this.wear("ponya")}wear(t){const e=this.hero?.root.position.clone();this.hero?.dispose(),this.hero=new La((Ri.find(n=>n.id===t)??Ri[0]).look,this.people),e&&this.hero.root.position.copy(e),this.hero.root.rotation.y=this.heroYaw,this.scene.add(this.hero.root)}setQuality(t){this.quality=It(t,0,dc);const e=this.quality,n=Math.min(devicePixelRatio||1,[2,1.5,1.3,1.1,.85][e]);this.renderer.setPixelRatio(n);const s=[2048,1536,1024,1024,512][e];this.sun.shadow.mapSize.x!==s&&(this.sun.shadow.mapSize.set(s,s),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.size(this.w,this.h)}portraits(){const t=this.renderer,e={},n=new Zc,s=new On(30,1,.1,50),a=160,r=Ee.uBend.value.y,o=t.getPixelRatio(),l=new _l("#fff4dc",2.6);l.position.set(2,4,5),n.add(l,new mh("#ffffff","#b99a8a",2)),t.setPixelRatio(1),t.setSize(a,a,!1),t.setClearColor(0,0),Ee.uBend.value.y=0,t.shadowMap.enabled=!1;const c=h=>{t.render(n,s),e[h]=t.domElement.toDataURL("image/png")};for(const[h,u]of[...Object.entries(Be.gift),["flower",Be.marigold],["poppy",Be.poppy]]){const f=new Te(u(),this.figures);n.add(f);const d=h==="flower"?.64:h==="poppy"?.8:1;s.position.set(.55*d,.8*d,3.1*d),s.lookAt(0,0,0),c(h),f.removeFromParent(),f.geometry.dispose()}return Ee.uBend.value.y=r,t.shadowMap.enabled=!0,t.setClearColor(0,1),t.setPixelRatio(o),this.size(this.w,this.h),e}size(t,e){this.w=t,this.h=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}begin(t){this.trial=void 0,this.there=!1,this.won="",this.cam=this.tall=0,this.show.hide(),this.world.reset(t.course),this.trail=[],this.gap=9,this.yaw=0,this.heroYaw=Math.PI,this.off.set(0,0,0),this.lift=0,this.shake=0,this.side=0,this.pop=0,this.high=this.surge=this.flash=this.flat=this.stay=0,this.sparks=[],this.guests.reset(),this.dismiss(),this.yeti.root.visible=!1,this.foe=!1;const[e,n,s]=t.at();this.last.set(e,n,s),this.sky.toward(t.seg.look,1),this.world.update(t,0,e,n,s,!0)}react(t,e){const n=this.hero.root.position,s=_i(e.seg.h),a=is(e.seg.h),r=ns[e.seg.world],o=[s[0]*e.speed*.8,s[1]*e.speed*.8];if(t.is==="flower"&&this.specks.burst(n.x+s[0]*.7,n.y+1,n.z+s[1]*.7,4,["#ffd257","#ff9416","#fff3c4"],{speed:3,up:2.6,size:.08,life:.4,push:[s[0]*e.speed*.8,s[1]*e.speed*.8]}),t.is==="jump"&&(this.specks.burst(n.x,.1,n.z,9,r,{speed:2.6,up:1.2,size:.3,life:.45,drag:2}),e.stats.jumps%3===0&&this.hero.somersault()),t.is==="land"&&(this.specks.burst(n.x,.1,n.z,12,r,{speed:3.8,up:1.4,size:.34,life:.5,drag:2}),this.shake=Math.max(this.shake,.1)),(t.is==="trip"||t.is==="crash"||t.is==="wall")&&(this.shake=t.is==="trip"?.55:1,this.specks.burst(n.x+s[0]*.5,.9,n.z+s[1]*.5,18,["#fff3c4","#ffd257",...r],{speed:6,up:4,size:.24,life:.6})),t.is==="smash"&&(this.shake=Math.max(this.shake,.35)),t.is==="pop"&&(this.pop=1,this.shake=.5,this.specks.burst(n.x,1,n.z,30,["#ffe2a8","#ffffff","#ffb52e"],{speed:8,up:5,size:.12,life:.7})),t.is==="item"&&this.specks.burst(n.x+s[0],1.2,n.z+s[1],14,["#fff3c4","#ffd257","#ff9416"],{speed:6,up:4,size:.1,life:.5,push:[s[0]*e.speed*.8,s[1]*e.speed*.8]}),t.is==="slash"&&this.hero.slash(),t.is==="cut"&&(this.shake=Math.max(this.shake,.2)),t.is==="caught"&&this.specks.burst(n.x,2.2,n.z,12,["#c9bca8","#ffffff"],{speed:2,up:2.4,size:.3,life:1.3,drag:3}),t.is==="poppy"&&this.specks.burst(n.x+s[0]*.7,n.y+1,n.z+s[1]*.7,10,["#8fd0ff","#2f7ef0","#ffffff"],{speed:5,up:4,size:.1,life:.6,push:o}),t.is==="pearl"&&this.specks.burst(n.x+s[0]*.7,n.y+1,n.z+s[1]*.7,14,["#ffffff","#ffe2a8","#ffc93a"],{speed:7,up:4,size:.11,life:.8,push:o}),t.is==="burn"&&t.ob){const[l,c]=e.where(t.ob),[h,u]=we(e.seg,l,c);this.specks.burst(h,.9,u,30,["#ffdf5a","#ff8a1c","#ff3d1c","#6a5a5a"],{speed:6,up:7,size:.42,life:.7,drag:4,spread:1.4})}if(t.is==="throw"&&this.yeti.throw(),t.is==="shot"&&(this.hero.recoil(),this.specks.burst(n.x+s[0]*1.2+a[0]*.3,n.y+1.15,n.z+s[1]*1.2+a[1]*.3,6,["#fff3c4","#ffd257","#ff9416"],{speed:2.6,up:1.4,size:.22,life:.25,push:o})),(t.is==="blast"||t.is==="shoo")&&t.ob){const[l,c]=e.where(t.ob),[h,u]=we(e.seg,l,c);this.specks.burst(h,1.1,u,30,["#ff9416","#ffd257","#5a4a44","#fff3c4","#ff5a1c"],{speed:8,up:7,size:.32,life:.8,drag:10,spread:1.2}),this.shake=Math.max(this.shake,.25)}if(t.is==="thrown"&&(this.shake=.6,this.specks.burst(n.x,1,n.z,24,["#fff3c4",...r],{speed:7,up:5,size:.26,life:.7})),t.is==="squash"&&(this.flat=1),t.is==="act"&&(t.what==="boulder"&&(this.shake=.9),(t.what==="herd"||t.what==="crumble")&&(this.shake=.6),t.what==="duel"&&(this.foe=!1)),t.is==="passed"&&t.what==="duel"&&(this.stay=1.4),t.is==="faster"&&(this.surge=1),t.is==="mile"||t.is==="passed"&&t.clean)for(let l=0;l<(t.is==="mile"?10:4);l++){const c=e.speed*(.9+l*.17)+20,h=(l%2?1:-1)*(3+Math.random()*7);this.sparks.push([l*.2,n.x+s[0]*c+a[0]*h,8+Math.random()*6,n.z+s[1]*c+a[1]*h])}t.is==="revive"&&(this.flat=0,this.foe=!1,this.trail=[],this.gap=9,this.last.set(...e.at()))}squash=1;high=0;surge=0;flash=0;flat=0;stay=0;sparks=[];storm=6;puff=0;foe=!1;fall=0;rush=0;rushed=0;onThunder;onStep;steps=0;run(){this.going=!0}home(){this.going=!1}draw(t,e,n,s=!1){if(this.there){this.play(t,e,s);return}Ee.uTime.value+=e,Ee.uNear.value=this.intro>.4?0:1-this.round,Ee.uTop.value=this.lift>2||this.high>.2||this.tall>.1?40:4.4,this.tq+=e;const[a,r,o]=t.at(),l=this.a.set(this.last.x+(a-this.last.x)*n,this.last.y+(r-this.last.y)*n,this.last.z+(o-this.last.z)*n),c=t.seg,h=_f(),u=W=>1-Math.exp(-e*W),f=It((1.15-this.camera.aspect)/.6);this.intro=It(this.intro+(this.going?-e/1.05:e/.8));const d=this.intro*this.intro*(3-2*this.intro),p=-c.h*Math.PI/2,g=t.state!=="run"&&t.state!=="goal",m=t.power.momo>0,x=g?0:It((ee(t.lane)-t.x)/1.6,-1,1);this.side+=(x-this.side)*u(16),this.heroYaw+=xa(this.heroYaw,this.going?p-this.side*.4:Math.PI+(this.camera.aspect>1?.35:.12))*u(this.going?this.intro>0?7:18:8),g?t.state!=="fall"&&t.y>-1&&(t.state==="caught"||t.since>.7)&&(this.hug=!0):this.hug=!1;let M=this.going?t.state==="fall"?"fall":t.state==="caught"?"held":g?t.stats.dist&&t.state==="crash"?"crash":t.y<-1?"fall":this.gap<2?"held":"crash":t.flying?"fly":t.air?"jump":t.slide>0?"slide":m?"dash":"run":"idle";const w=!g&&this.going&&!t.flying&&t.power.ride>0,_=!g&&this.going&&t.power.dragon>0;(_||w&&!(t.slide>0&&!t.air))&&(M="ride"),this.hug&&(M="held"),t.state==="goal"&&this.going&&(M=t.speed>3?"run":"idle"),this.tall+=((this.going&&!g&&t.giant?1:0)-this.tall)*u(6),!t.giant&&this.tall<.004&&(this.tall=0);const S=1+(Ab-1)*this.tall;this.hero.armed=this.going&&!g&&t.power.blast>0,this.hero.drawn=this.hero.cutting;const v=this.show;if(v.pile.clear(),t.shots.length)for(const W of t.shots){const[rt,ht]=we(c,W.s,W.x);v.pile.put("shot",[rt,W.y,ht],p,1.15,0,this.tq*16)}v.pile.done(),this.going&&v.lamp((W,rt,ht)=>{const[St,lt]=we(c,t.s+ht,W);return[St,rt,lt]},0),this.hero.move(M,s?0:e,g?0:t.speed,this.side);const b=this.hero.root;if(b.position.copy(l),b.position.y+=this.guests.height,this.hug&&(b.position.y=.95),this.hug&&(this.flat=0),this.squash+=((this.flat?.16:1)-this.squash)*u(22),b.scale.set(1+(1-this.squash)*.5,this.squash,1+(1-this.squash)*.5).multiplyScalar(S),this.flat&&(b.position.y=.04),b.rotation.y=this.heroYaw+(this.hug?Math.PI:0),this.tall>.5&&!s&&!t.air&&(this.steps+=t.speed*e,this.steps>4.6&&(this.steps=0,this.shake=Math.max(this.shake,.3),this.specks.burst(l.x,.1,l.z,9,ns[c.world],{speed:6,up:2,size:.45,life:.5,drag:2,spread:1.6}),this.onStep?.())),this.going&&!g&&!s){this.stepped+=t.speed*e;const W=_i(c.h);for(!t.air&&!t.flying&&!(w&&t.mount===7)&&this.stepped>(m?.7:t.slide>0?.5:1.7)&&(this.stepped=0,this.specks.burst(l.x-W[0]*.3,.1,l.z-W[1]*.3,m||t.slide>0?4:2,m?["#ffd257","#ff7a1c","#fff3c4"]:ns[c.world],{speed:1.4,up:m?3:1.5,size:m?.26:.24,life:.45,drag:2})),t.flying&&this.stepped>(_?2.6:1.4)&&(this.stepped=0,this.specks.burst(l.x,l.y+.6,l.z,1,["#ffffff","#ffd257"],{speed:.6,up:.4,size:.18,life:.9,drag:.5})),this.trail.push([l.x,Math.max(0,l.y),l.z,p,t.dist]);this.trail.length>2&&t.dist-this.trail[1][4]>24;)this.trail.shift();this.scenery(t,e,l,h)}this.going&&this.guards(t,s?0:e),this.guests.update(t,this.trail,this.heroYaw,s?0:e,h),this.now=t.x;const E=this.going&&!g&&t.act==="duel";this.stay>0&&(this.stay-=s?0:e),E||this.stay>0&&!g?this.duel(t,e,E,s):this.foe=!1;const L=this.yeti.root,y=this.going&&!t.flying&&(t.chase>0||t.state==="caught"||g&&t.state!=="fall"&&t.y>-1),R=this.hug?.55:g?1.9:y?1.9+(t.chase<1.5?2:0):11;if(this.gap+=(R-this.gap)*u(this.hug?14:y?4.5:1.1),this.foe||(L.visible=this.going&&this.gap<7.5&&!t.flying&&this.trail.length>1&&!(t.y<-1)),L.visible&&!this.foe){L.scale.setScalar(1.3);const W=t.dist-this.gap;let rt=this.trail[0];for(const Rt of this.trail){if(Rt[4]>W)break;rt=Rt}const ht=is(c.h),St=this.swing+=((this.hug?0:g?.7:t.lane===1?this.swing<0?-2.1:2.1:t.lane?t.x-2.9-this.at(rt,c.h):t.x+2.9-this.at(rt,c.h))-this.swing)*u(5),lt=St+(g?0:Math.sign(St)*Math.max(0,this.gap-2)*1.15),Lt=rt[0]+ht[0]*lt,oe=rt[2]+ht[1]*lt;this.wasHidden&&L.position.set(Lt,0,oe),L.position.x+=(Lt-L.position.x)*u(24),L.position.z+=(oe-L.position.z)*u(24),L.position.y+=(Math.min(rt[1],2)-L.position.y)*u(16),L.rotation.y+=xa(L.rotation.y,rt[3])*u(9),this.yeti.move(this.hug?"hug":g&&this.gap<2.3?"idle":"chase",s?0:e,t.speed,0)}this.wasHidden=!L.visible,[b,L].forEach((W,rt)=>{const ht=this.spots[rt];ht.visible=W.visible&&W.position.y>-.2,ht.position.set(W.position.x,.035,W.position.z),ht.scale.setScalar((rt?2.4:1.35*S)*(1-It(W.position.y/14,0,.6))),ht.material.uniforms.k.value=It(.5-W.position.y*.045,.16,.5)});const I=this.bubble,D=t.power.bubble>0&&!g;this.pop=Math.max(0,this.pop-e*4),I.visible=D||this.pop>0,I.position.set(l.x,l.y+.85*S,l.z),I.scale.setScalar(S*(D?1+Math.sin(this.tq*5)*.025:1+(1-this.pop)*1.4)),I.material.uniforms.k.value=D?t.power.bubble<3?.55+.45*Math.sin(this.tq*16):1:this.pop,this.mood(c.look,e),this.world.update(t,s?0:e,l.x,l.y,l.z),h?Ee.uBend.value.x=0:Ee.uBend.value.x+=((this.going?Math.sin(t.dist*.006)*55e-5:0)-Ee.uBend.value.x)*u(1),this.yaw+=xa(this.yaw,p)*u(6.5);const C=-Math.sin(this.yaw),F=-Math.cos(this.yaw),X=is(c.h);this.e.set(X[0]*t.x,0,X[1]*t.x).multiplyScalar(-.34),this.off.lerp(this.e,u(7)),this.lift+=(Math.max(0,l.y)*(t.flying||l.y>3?.95:.3)-this.lift)*u(t.flying?5:8),this.high+=((t.act==="boulder"&&!g?1:0)-this.high)*u(3.2),this.fall+=((_?1:0)-this.fall)*u(3);const B=this.high,Y=(5.5+f*1.7+(m?-.5:0)+(t.flying?1:0)+this.fall*2.6+(w?.7:0))*(1-B)+(10.2+f*2)*B+this.tall*(4.6+f),$=(3.35+f*1.25+(L.visible&&!this.foe?.35:0)+this.fall*.5+(w?.45:0))*(1-B)+(8.9+f*2)*B+this.tall*3,tt=l.x+this.off.x,xt=l.z+this.off.z;if(this.b.set(tt-C*Y,$+this.lift,xt-F*Y),this.c.set(tt+C*(7-B*1.8),1.05+this.lift*.95-B*.6+this.tall*1.6,xt+F*(7-B*1.8)),this.round=this.hug?Math.min(1,this.round+e*.9):0,this.round>0){const W=this.round*this.round*(3-2*this.round),rt=.92*W,ht=6.3+(4.9+f*1.2-6.3)*W,St=Math.sin(rt)*ht*(t.x>.5?-1:1),lt=Math.cos(rt)*ht,Lt=1-f;this.b.set(l.x-C*lt+X[0]*St,$+(1.75-$)*W,l.z-F*lt+X[1]*St),this.e.set(l.x-C*.3*W,1.35-1.05*f*W,l.z-F*.3*W);const oe=this.e.x-this.b.x,Rt=this.e.z-this.b.z,ne=Math.hypot(oe,Rt)||1;this.e.x+=Rt/ne*1.55*Lt*W,this.e.z-=oe/ne*1.55*Lt*W,this.c.lerp(this.e,Math.min(1,W*1.6))}if(d>0){const W=1-f,rt=h?0:Math.sin(this.tq*.35)*.22;this.e.set(l.x+rt,1.32+f*.35,l.z+4.3+f*1.7),this.b.lerp(this.e,d),this.e.set(l.x-1.22*W,1.12+f*.06,l.z-.2),this.c.lerp(this.e,d)}this.shake=Math.max(0,this.shake-e*2.1);const wt=h?0:this.shake*this.shake*.42;this.b.x+=Math.sin(this.tq*61)*wt,this.b.y+=Math.sin(this.tq*73)*wt,this.camera.position.copy(this.b),this.camera.lookAt(this.c),h||this.camera.rotateZ(-this.side*.022*(1-d));const Xt=(54+f*14+(h?It((t.speed-11)*.4,0,6):It((t.speed-11)*.62,0,13)+this.surge*5)*(this.going?1:0)+(m&&!h?8:0)+(h?0:this.rushed*9))*(1-d)+d*(40+f*8);this.fov+=(Xt-this.fov)*u(d>0?30:5),this.camera.fov=this.fov,this.camera.updateProjectionMatrix(),this.rushed+=(this.rush-this.rushed)*u(6),this.streaks.set(h||!this.going||g?0:m||_||this.rush?1:It((t.speed-17)/19+this.surge*.7)),this.surge=Math.max(0,this.surge-e/1.5),this.finish(c.look,e,s,l,_i(c.h),d)}mood(t,e,n=0){this.sky.toward(t,1-Math.exp(-e*1.7));const s=this.sky.now,a=this.scene.fog;a.color.copy(s.low),a.near=s.near,a.far=s.far,Ee.uFog.value.copy(s.low),Ee.uFogAt.value.set(s.near,s.far),this.sun.color.copy(s.sun),this.sun.intensity=s.sunPower*(1-n*.5),this.fill.color.copy(s.sky),this.fill.groundColor.copy(s.ground),this.fill.intensity=s.fill*(1+this.flash*1.5)*(1-n*.18),this.flash=Math.max(0,this.flash-e*2.6)}finish(t,e,n,s,a,r){this.sky.group.position.set(this.camera.position.x,0,this.camera.position.z);const o=this.sky.now,l=this.scene.fog,c=this.h*this.renderer.getPixelRatio()/(2*Math.tan(this.fov*Math.PI/360));this.air.update(e,t,this.camera.position,c),this.specks.update(n?0:e,c);const h=1.7;this.e.set(Math.round((s.x+a[0]*13)/h)*h,0,Math.round((s.z+a[1]*13)/h)*h),this.sun.target.position.copy(this.e),this.b.copy(o.dir),this.b.y=Math.max(this.b.y,.42),this.sun.position.copy(this.e).addScaledVector(this.b.normalize(),62),this.key.target.position.copy(s),this.key.position.copy(this.camera.position),this.key.position.y+=5,this.key.intensity=.75+.75*r+(this.trial instanceof Xe?.9:0);const u=this.camera.getWorldDirection(this.c),f=Math.hypot(u.x,u.z)||1,d=Math.atan(Math.tan(this.fov*Math.PI/360)*Math.max(1,this.camera.aspect))+.3,p=Math.atan2(u.x,u.z),g=++this.turnSort%3===0||Math.abs(xa(this.sorted,p))>.05||r>0||this.round>0;g&&(this.sorted=p),this.world.sort({x:this.camera.position.x,z:this.camera.position.z,fx:u.x/f,fz:u.z/f,cos:Math.cos(d),far:l.far+12,sx:this.e.x,sz:this.e.z},g),this.renderer.shadowMap.needsUpdate=!this.quality||++this.turnShade%(this.quality<3?2:3)===0||r>0,this.renderer.render(this.scene,this.camera)}turnShade=0;warm(t){this.world.warm(!0),t(),this.show.pile.warm(!0);const e=[];this.scene.traverse(n=>{n.visible||(e.push(n),n.visible=!0)}),this.renderer.shadowMap.needsUpdate=!0,this.renderer.render(this.scene,this.camera);for(const n of e)n.visible=!1;this.world.warm(!1),this.show.pile.warm(!1)}idle=[];men=new Map;dismiss(){for(const[,t]of this.men)t.f.root.visible=!1,this.idle.push(t.f);this.men.clear()}guards(t,e){const n=t.seg,s=n.last?void 0:t.course.at(n.i+1),a=(r,o)=>r===n?o.s-t.s:n.len-t.s+o.s;for(const r of[n,s])if(r){for(const o of r.obs)if(o.kind==="man"&&!o.gone&&!this.men.has(o)&&this.idle.length){const l=a(r,o);if(l<62&&l>-1){const c=this.idle.findIndex((d,p)=>(p+Math.floor(o.seed*7))%2===0),h=this.idle.splice(Math.max(0,c),1)[0],[u,f]=we(r,o.s,ee(o.lane));this.men.set(o,{f:h,g:r,down:0,x:u,z:f}),h.root.visible=!0,h.root.position.set(u,0,f),h.root.rotation.y=-r.h*Math.PI/2+Math.PI,h.clip=["guard",0],h.move("clip",.5)}}}for(const[r,o]of this.men){const l=o.g.i<n.i?-99:a(o.g,r),c=_i(o.g.h),h=is(o.g.h);if(l<-7||o.down>1.1){o.f.root.visible=!1,this.idle.push(o.f),this.men.delete(r);continue}if(r.gone){o.down||this.specks.burst(o.x,1.1,o.z,16,["#fff3c4","#ffb52e","#c9bca8",...ns[o.g.world]],{speed:6,up:4,size:.24,life:.5,push:[c[0]*t.speed*.6,c[1]*t.speed*.6]}),o.down+=e;const f=t.speed*.55*Math.max(0,1-o.down*1.5),d=(r.lane===0?-1:r.lane===2?1:r.seed<.5?-1:1)*2.4*Math.max(0,1-o.down*1.8);o.x+=(c[0]*f+h[0]*d)*e,o.z+=(c[1]*f+h[1]*d)*e,o.f.root.position.set(o.x,0,o.z),o.f.clip=["fallen",It(o.down/.62)],o.f.move("clip",e)}else{const f=l/Math.max(8,t.speed);o.f.clip=f<.1?["chop",It(1-f/.1)]:f<.75?["chopUp",It((.75-f)/.4)]:["guard",0],(l<30||this.turnShade%2)&&o.f.move("clip",l<30?e:e*2)}}}meet(t,e=0){this.there=!0,this.won="",this.cam=0,this.trial=void 0,this.show.meet(t,t==="fight"||t==="kalo"?Vu(t,e)[0]:void 0),this.yeti.root.visible=!1,this.guests.reset(),this.dismiss()}enter(t,e,n){this.trial=t,this.won="",this.cam=0,this.show.keys=n,this.show.crocs=e.seg.world===4,this.yeti.root.visible=!1,(t instanceof Yn||t instanceof Mi)&&(this.world.reset(db(e.seg.look,t instanceof Yn?dn+3.4:void 0)),this.world.update(this.going_on(t),0,0,0,0,!0)),t instanceof rs&&(t.look=(s,a,r)=>(this.c.set(...this.spot(e,s,a,r)).project(this.camera),this.c.z>1?[9,9]:[this.c.x,this.c.y]))}leave(t,e){const n=this.trial;if(this.trial=void 0,this.won=e?"won":"lost",this.show.on=e,this.cam=0,n instanceof Yn||n instanceof Mi){this.world.reset(t.course);const[s,,a]=t.at();this.world.update(t,0,s,0,a,!0)}if(e)for(let s=0;s<9;s++){const[a,,r]=this.spot(t,(s%2?1:-1)*(3+Math.random()*8),0,20+Math.random()*12);this.sparks.push([.5+s*.24,a,8+Math.random()*6,r])}}going_on(t){const e=Math.max(0,t.s)+20,n=Math.floor(e/96);return{i:n,s:e-n*96,seg:this.world.at(n),speed:t.speed,t:t.t,where:s=>[s.s,0]}}spot(t,e,n,s){if(this.trial instanceof Yn||this.trial instanceof Mi)return[e,n,-(this.trial.s+20+s)];const[a,r]=we(t.seg,t.s+s,e);return[a,n,r]}play(t,e,n){const s=this.trial,a=s instanceof Yn||s instanceof Mi,r=a?0:t.seg.h,o=_i(r),l=-r*Math.PI/2,c=n?0:e,h=_f(),u=It((1.15-this.camera.aspect)/.6),f=this.hero.root,d=C=>1-Math.exp(-e*C);Ee.uTime.value+=e,this.tq+=c,this.cam=Math.min(1,this.cam+e/.9),Ee.uNear.value=0;const p=(C,F,X)=>this.spot(t,C,F,X),g=s?s.x:t.x*(1-this.cam),m=s?s.y:0,x=!!s&&s.state!=="play",M=this.won==="won"||x&&s.state==="won",w=this.a.set(...p(g,m,0));let _=this.won?M?"cheer":"sad":"idle",S=l,v=0;const b=s?It((s.x-this.now)/Math.max(.001,c)/9,-1,1):0;if(s&&(this.now=s.x),c&&(this.side+=(b-this.side)*d(14)),s instanceof Kn&&(_=x?M?"cheer":"sad":s.air?"jump":s.slide>0?"slide":"ready",S-=this.side*.35),s instanceof rs&&(_=x?M?"cheer":"sad":"ready"),s instanceof Qn&&(_=x?M?"cheer":"sad":"dance",S+=Math.PI,w.set(...p(-1.5,0,1.2)),this.hero.pose=s.last?.done==="hit"&&s.t-s.doneAt<.34?s.last.dir==="left"?"right":s.last.dir==="right"?"left":s.last.dir:void 0),s instanceof Yn&&(_=x?M?"cheer":"sad":s.air?"jump":"steer",v=-.18+Math.sin(s.t*2.6)*.05,S-=this.side*.3),s instanceof Mi&&(_="fly",S-=this.side*.3),s instanceof Xe){_=x?M?"cheer":"crash":"clip",x?S=l:S+=Math.atan2(s.x,2.3);const C=s.me;this.hero.clip=[C.act==="hurt"&&s.next==="swing"?"hurt2":C.act,It(C.t/C.long)]}if(this.hero.drawn=s instanceof Xe,this.heroYaw+=xa(this.heroYaw,S)*d(12),this.hero.armed=(s instanceof Kn||s instanceof rs)&&!x,this.hero.move(_,c,s&&!x?9:0,this.side),f.visible=!(s&&s.safe>0&&!x&&Math.floor(this.tq*14)%2===0&&!h),f.position.copy(w),f.position.y+=v,f.scale.setScalar(1),f.rotation.y=this.heroYaw,this.bubble.visible=!1,this.streaks.set(0),this.show.draw(s,p,l,c,this.yeti,this.won||(x?s.state==="won"||M?"won":"lost":"")),a?this.show.flame.visible=!1:this.show.lamp(p,c),[f,s instanceof Xe?this.show.men[s.man.look].root:this.yeti.root].forEach((C,F)=>{const X=this.spots[F];X.visible=!a&&C.visible,X.position.set(C.position.x,.035,C.position.z),X.scale.setScalar(F&&!(s instanceof Xe)?3.4:1.35),X.material.uniforms.k.value=It(.5-C.position.y*.045,.16,.5)}),a?this.world.update(this.going_on(s),c,w.x,w.y,w.z):this.world.update(t,c,w.x,w.y,w.z),this.mood(t.seg.look,e,s instanceof Xe&&s.kind==="kalo"&&!M?.7:0),h||(Ee.uBend.value.x+=-Ee.uBend.value.x*d(1)),c){const C=Math.random;for(const F of this.sparks)if((F[0]-=e)<=0){const X=oo[C()*5|0];this.specks.burst(F[1],F[2],F[3],26,[X,"#fff3c4","#ffd257"],{speed:11,up:5,size:.42,life:1,drag:6,spread:.3})}if(this.sparks=this.sparks.filter(F=>F[0]>0),M&&!a&&this.show.lit>.5&&C()<.3){const[F,X,B]=p(0,7.2,18);this.specks.burst(F,X,B,1,["#ffd257","#ff9416"],{speed:1.6,up:3,size:.3,life:1.2,drag:-.5,spread:1.4})}}const E=1-u;let L=[2.5*E+.9*u,2.5+u*.5,-6-u*1.4],y=[-.4*E,3.1-u*.4,12],R=50+u*16;if(s instanceof Kn&&(L=[s.x*.45,4.3+u*.9,-7.9-u*.9],y=[s.x*.25,1.6,12]),s instanceof Xe){const C=u;L=[2.5-.6*C+s.x*(.25+C*.35),1.85+C*.3,-2.3-C*1.35],y=[.15*E+.02+s.x*(.2+C*.3),1.2+C*.12,1.4],R=46+C*11,s.him.act==="fallen"&&(L[0]+=.5,L[2]+=.5,R-=5)}s instanceof rs&&(L=[0,2.3,-6.6-u*1.2],y=[0,4.7,12],R+=4),s instanceof Qn&&(L=[0,2.1+u*.4,-5.6-u*2.6],y=[0,1.75-u*.2,4],R=46+u*10),s instanceof Yn&&(L=[s.x*.62,4.9+u*1.1,-8.4-u*1.6],y=[s.x*.7,.4,10]),s instanceof Mi&&(L=[s.x*.55,s.y*.55+4.2,-8.6-u*2.4],y=[s.x*.6,s.y*.72+1.7,10]),this.b.set(...p(...L)),this.c.set(...p(...y));const I=!s&&!this.won&&this.cam<1?d(3.4):s||this.won?this.cam<.02&&a?1:d(7):1;this.eye.lerp(this.b,I),this.aimAt.lerp(this.c,I),a&&(this.eye.copy(this.b),this.aimAt.copy(this.c)),this.shake=Math.max(0,this.shake-e*2.1);const D=h?0:this.shake*this.shake*.42;this.camera.position.copy(this.eye),this.camera.position.x+=Math.sin(this.tq*61)*D,this.camera.position.y+=Math.sin(this.tq*73)*D,this.camera.lookAt(this.aimAt),this.fov+=(R-this.fov)*d(6),this.camera.fov=this.fov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.finish(t.seg.look,e,n,w,o,0)}eye=new U;aimAt=new U;feel(t,e){const n=this.trial;if(!n)return;const s=(l,c,h)=>this.spot(e,l,c,h),a=this.a.set(...s(n.x,n.y,0)),r=this.specks,o=n instanceof Yn;if(t.is==="shot"){this.hero.recoil();const[l,c,h]=s(n.x+.35,n.y+1.15,.9);r.burst(l,c,h,5,["#fff3c4","#ffd257","#ff9416"],{speed:2.4,up:1.4,size:.2,life:.25})}if(t.is==="hit"){const[l,c,h]=t.z!==void 0?s(t.x,t.y,t.z):s(n instanceof Kn?n.foe.x:0,2.6,13.8);n instanceof Xe||r.burst(l,c,h,24,["#ff9416","#ffd257","#5a4a44","#fff3c4"],{speed:7,up:5,size:.3,life:.7}),this.shake=Math.max(this.shake,.22)}if(t.is==="bounce"&&n instanceof Kn){const[l,c,h]=s(n.foe.x,2.6,13.4);r.burst(l,c,h,6,["#c9bca8","#ffffff"],{speed:4,up:3,size:.22,life:.4})}if(t.is==="aim"&&n instanceof Kn&&(this.show.blow(t.kind??"",0),n.kind==="yeti"&&this.yeti.throw()),n instanceof Xe)this.strike(t,n,s);else if(t.is==="blow"){const[l,c,h]=s(t.x??0,.2,0);this.shake=Math.max(this.shake,.35),r.burst(l,c,h,14,n.kind==="yeti"?["#ffffff","#dfeefb"]:["#8a7f73","#c9bca8"],{speed:6,up:5,size:.32,life:.5,spread:t.kind==="lane"?.5:5})}if(t.is==="hurt"&&!(n instanceof Xe)&&(this.shake=.8,r.burst(a.x,a.y+1,a.z,20,o?["#c9f0ff","#ffffff"]:["#fff3c4","#c9bca8"],{speed:6,up:5,size:.2,life:.6})),t.is==="got"){const[l,c,h]=s(t.x??n.x,(t.y??0)+.6,.6);r.burst(l,c,h,14,["#ffd257","#ff9416","#fff3c4"],{speed:4.5,up:4,size:.13,life:.5,push:[0,-n.speed*.7]})}if((t.is==="splash"||t.is==="jump"&&o)&&r.burst(a.x,0,a.z,18,["#c9f0ff","#ffffff"],{speed:5,up:4,size:.26,life:.5,spread:2,push:[0,-n.speed*.6]}),t.is==="good"){const[l,c,h]=s(-1.5,1.6,.9);r.burst(l,c,h,t.n?12:5,["#ffd257","#ff9416","#ffffff"],{speed:5,up:4,size:.1,life:.5})}if(t.is==="gone"&&(this.shake=Math.max(this.shake,.3)),t.is==="won"){this.shake=.3;for(let l=0;l<5;l++){const[c,,h]=s((l-2)*4,0,14+l%2*6);this.sparks.push([l*.22,c,7+l%3*2.4,h])}}}strike(t,e,n){const s=this.specks,a=["#c9bca8","#9c8f7c"],r=["#ffffff","#ffe9a8","#ffb52e"];if(t.is==="hit"){const[o,l,c]=n(0,t.kind==="kick"?1.15:1.35,1.95);s.burst(o,l,c,t.kind==="kick"?16:10,t.kind==="kick"?[...a,"#ffffff"]:["#ffffff","#ffd9a0",...a],{speed:4.6,up:2.4,size:.13,life:.32}),this.shake=Math.max(this.shake,t.kind==="kick"?.42:.28)}if(t.is==="clash"||t.is==="parry"){const[o,l,c]=n(.1,1.45,1.3);s.burst(o,l,c,t.is==="parry"?26:12,r,{speed:t.is==="parry"?7:5,up:3,size:.1,life:.36}),this.shake=Math.max(this.shake,t.is==="parry"?.4:.2)}if(t.is==="blow"&&t.kind==="chop"){const[o,l,c]=n(0,.1,.9);s.burst(o,l,c,10,a,{speed:3,up:2,size:.22,life:.45}),this.shake=Math.max(this.shake,.24)}if(t.is==="dodge"){const[o,l,c]=n(e.x,.08,0);s.burst(o,l,c,7,a,{speed:2.4,up:1,size:.2,life:.4})}if(t.is==="hurt"){const[o,l,c]=n(e.x,1.2,.3);this.shake=.7,s.burst(o,l,c,12,["#ffffff","#ffd9a0",...a],{speed:4,up:2.4,size:.15,life:.35})}if(t.is==="ko"){const[o,l,c]=n(0,.15,3.6);this.shake=.6,s.burst(o,l,c,22,a,{speed:5,up:2,size:.34,life:.8,drag:3})}}scenery(t,e,n,s){const a=t.seg,r=_i(a.h),o=is(a.h),l=Math.random,c=(h,u)=>[n.x+r[0]*h+o[0]*(u-t.x),n.z+r[1]*h+o[1]*(u-t.x)];if(this.puff-=e,t.act==="shower")for(let h=0;h<2;h++){const[u,f]=c(8+l()*22,(l()-.5)*14);this.specks.burst(u,6+l()*3,f,1,["#ff9416","#ffd257","#ff7a1c","#fff3c4"],{speed:1,up:-2,size:.3,life:1.3,drag:2})}if(t.power.chilli>0&&!t.flying){const[h,u]=c(.9,t.x);this.specks.burst(h,n.y+1+this.guests.height,u,5,["#ffb52e","#ff6a14","#d92f10"],{speed:3,up:1.1,size:.3,life:.36,drag:-1,spread:.4,push:[r[0]*(t.speed+19),r[1]*(t.speed+19)]})}if(this.puff<0){if(this.puff=.14,t.act==="crumble"){const h=t.s+t.speed*1.15,u=a.holes.find(d=>d.a<h&&d.b>h),f=l()*3|0;if(u&&u.mask&1<<f){const[d,p]=c(h-t.s,ee(f));this.specks.burst(d,.1,p,7,ns[a.world],{speed:4,up:3,size:.4,life:.6}),this.shake=Math.max(this.shake,.22)}}if((t.act==="herd"||t.act==="boulder")&&(this.shake=Math.max(this.shake,.2)),a.look===3+ye&&l()<.4){const[h,u]=c(16+l()*20,(l()<.5?-1:1)*(5+l()*2)),f=oo[l()*5|0];this.specks.burst(h,1.5+l()*3,u,14,[f],{speed:5,up:3,size:.7,life:1,drag:4,spread:.6})}}for(const h of this.sparks)if((h[0]-=e)<=0){const u=oo[l()*5|0];this.specks.burst(h[1],h[2],h[3],26,[u,"#fff3c4","#ffd257"],{speed:11,up:5,size:.42,life:1,drag:6,spread:.3})}this.sparks=this.sparks.filter(h=>h[0]>0),a.look===4&&!s&&(this.storm-=e)<0&&(this.storm=8+l()*8,this.flash=1,this.onThunder?.())}duel(t,e,n,s){const a=this.yeti.root,r=t.seg;if(a.visible=!0,n){const o=t.foe,[l,c]=we(r,o.s,o.x);this.foe||(this.foe=!0,this.drop=1,a.position.set(l,12,c),this.gap=11);const h=this.drop;this.drop=Math.max(0,this.drop-e/.5),h&&!this.drop&&(this.shake=.5,this.specks.burst(l,.2,c,24,ns[r.world],{speed:7,up:3,size:.4,life:.7})),a.position.set(l,this.drop*this.drop*12,c),a.scale.setScalar(1.5),a.rotation.y=-r.h*Math.PI/2+Math.PI,this.yeti.move(o.there?"idle":"taunt",s?0:e,t.speed,0)}else this.yeti.move("held",s?0:e,0,0)}drop=0;at(t,e){const n=is(e),s=this.a;return this.now-((s.x-t[0])*n[0]+(s.z-t[2])*n[1])}swing=2;now=0;hug=!1;round=0;turnSort=0;sorted=9;wasHidden=!0;before(t){this.last.set(...t.at())}steady=new iM;watch(t){const e=this.steady.see(t,this.quality);e!==this.quality&&(this.setQuality(e),this.onQuality?.(e))}onQuality}const Q=i=>document.querySelector(i),Ne=new Intl.NumberFormat("en"),wn=matchMedia("(pointer: coarse)").matches,ks={blast:["Fire bow",wn?"Double tap to shoot":"Press F to shoot","Bow",""],giant:["Giant","Nothing can stop you","Giant","sel roti"],bowl:["Magnet","Pulls marigolds to you","Magnet","singing bowl"],bubble:["Shield","Takes one hit for you","Shield","dhal"],kite:["Flight","Over everything","Flight","kite"],momo:["Dash","Smashes straight through","Dash","momo"],drum:["Double","Marigolds and score ×2","Double","madal"],ride:["Ride","Takes one hit for you","Ride",""],chilli:["Fire breath","Burns what is ahead","Fire","dalle chilli"],tea:["Slow motion","More time for you","Slow","butter tea"],dragon:["Dragon","Hold on","Dragon",""]},ko=[...Js,"dragon"],LM=["Monkeys on the road","Goats on the road","Yaks on the road","Rickshaw jam","Rhinos on the road","Rickshaw jam","Monkeys on the road","Buffaloes on the road"],IM=["Down the 365 steps","Sledge ride","Sledge ride","Rickshaw ride, hold tight","Sledge ride","Rickshaw ride, hold tight","Sledge ride","Sledge ride"],ba={boulder:["Rockfall! Do not stumble","You outran it"],shower:["Marigold rain",""],crumble:["The road is breaking","Solid ground again"],duel:["The beast is ahead of you","It never hit you"],herd:[LM,"Right through"],rails:["Hanging bridge, mind the gaps","Across the bridge"],chute:[IM,""],pier:["Planks over the water","Across the water"],ambush:[wn?"Ambush! Tap to cut them down":"Ambush! Press F to cut them down","You broke through"]},Ye=Q("#game"),Mf=Q("#view"),et=yb(),Wt=new Cb(et.music,et.sound),ls=Math.min(99999,Math.floor(Number(new URLSearchParams(location.search).get("beat"))||0));let Qt,nt,kt="load",qa={},lo=0,$n=0,Ya=1,No=0,Xs=0,Na=0,$a={best:0,far:0},Sa={best:!1,friend:!1},Ns=[],In=0;const Ue=i=>{kt=i,Ye.dataset.at=i,i!=="run"&&(Q(".lift").hidden=Q(".hint").hidden=!0),i!=="run"&&i!=="pause"&&i!=="fight"&&Q(".toasts").replaceChildren(),i!=="run"&&Mc();for(const t of document.querySelectorAll("[data-page]"))t.hidden=!t.dataset.page.split(" ").includes(i)},_e=(i,t="",e="")=>{const n=document.createElement("p");if(n.textContent=i,n.className=`toast ${t}`,e){const a=document.createElement("small");a.lang="ne",a.textContent=e,n.append(a)}const s=Q(".toasts");for(;s.children.length>1;)s.firstChild.remove();s.append(n),setTimeout(()=>n.remove(),2200)},co=(i,t,e)=>{const n=document.createElement("p"),s=new Image,a=document.createElement("b"),r=document.createElement("span"),o=Q(".toasts");s.src=qa[i],s.alt="",a.textContent=t,r.textContent=e,n.className="toast prize",n.append(s,a,r);for(const l of o.querySelectorAll(".prize"))l.remove();for(;o.children.length>1;)o.firstChild.remove();o.append(n),setTimeout(()=>n.remove(),2200)},Gi=i=>{i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump")},sn=()=>Sb(et),Wu=()=>1+et.done.length;let Me=Lo(0),ir=0,Ka=0,At,C0,Ci={flowers:0,stats:oc()},Xu="run";const qu=()=>Math.random()*2**31|0,vf=i=>i&&{ran:i.ran,points:i.points,flowers:i.flowers,stats:{...i.stats},pearls:i.pearls,hearts:i.hearts,miles:i.miles,mult:i.mult,seen:new Set(i.seen),cleanFrom:i.cleanFrom,luck:{bag:[...i.luck.bag],met:new Set(i.luck.met)}};function na(i){Me=Lo(et.at,ir),C0=vf(i),nt=new Rb({seed:qu(),leg:Me,lesson:!et.taught&&!et.at,mult:Wu(),levels:et.levels,known:et.known.filter(n=>Js.includes(n)),after:vf(C0)}),nt.learn=!et.known.includes("cut");const t=n=>nt.from+n-nt.ran,e=n=>n>60&&t(n)>nt.from+20;Qt.world.marks=[...e(et.far)?[{d:t(et.far),m:"best"}]:[],...e(ls)&&Math.abs(ls-et.far)>6?[{d:t(ls),m:"friend"}]:[]],Qt.begin(nt)}function pc(){const i=nt.stats;for(const t of new Set(Ws.filter(e=>e.all).map(e=>e.of)))et.totals[t]=Math.max(0,(et.totals[t]??0)+i[t]-Ci.stats[t]);et.bank=Math.max(0,et.bank+nt.flowers-Ci.flowers-Xs),Xs=0,Ci={flowers:nt.flowers,stats:{...i}},et.places=[...new Set([...et.places,...nt.places])],et.best=Math.max(et.best,Math.floor(nt.points)),et.far=Math.max(et.far,Math.floor(nt.ran)),sn()}const Za=()=>et.bank+nt.flowers-Ci.flowers-Xs,mc=i=>({flowers:i?.flowers??0,stats:i?{...i.stats}:oc()});function wo(){clearTimeout(In),At=void 0,na(),Qt.home(),Qt.wear(et.who),_c(),Wt.mood(nt.seg.look,0,!0),Wt.hush(!1),Ue("home")}function ds(i=!1){if(!et.tale){Yu();return}clearTimeout(In),(i||nt.t)&&(ir++,na(),Qt.intro=.35),No=Xs=0,Ci=mc(),Ns=[],Sa={best:!1,friend:!1},$a={best:et.best,far:et.far},gc(),Wt.play("growl");const t=Q(".lift");clearTimeout(wf),t.hidden=et.far<600||et.bank<ju,t.hidden||(wf=window.setTimeout(()=>t.hidden=!0,5500))}function gc(){At=void 0,$n=0,Ya=1,as={score:-1,flowers:-1,far:-1},Ea=1,Q(".hint").hidden=!0,Oo(),P0(nt.pearls),Qu(),Q(".toasts").replaceChildren(),Q(".mult").textContent=`×${nt.mult}`,Qt.run(),Wt.hush(!1),Ue("run"),bc(!0),_e(di[Me.look],"place",vu[Me.look%ye])}function Yu(){Q(".tale-lines").replaceChildren(...Mb.map(i=>{const t=document.createElement("p");return t.textContent=i,t})),Ue("tale"),Q(".tale-go").focus({preventScroll:!0})}const DM=i=>{const t=document.createDocumentFragment();for(let e=0;e<ye;e++){const n=document.createElement("i");n.classList.toggle("on",e<i),t.append(n)}return t};function $u(){const i=ic[Me.trial];Oo(),Qt.meet(Me.trial,Me.level),Q(".trial-number").textContent=`Challenge ${et.at+1}`,Q(".trial-title").textContent=i.title,Q(".trial-why").textContent=i.why,Q(".trial-how").textContent=wn?i.touch:i.keys,Wt.play("meet"),Ue("trial"),sr(500),Q(".fight").focus({preventScroll:!0})}function Uo(){qi()||(At=vM(Me.trial,Me.level,Ka,qu()),At.gift(nt.hearts),$n=0,Fo(),Qt.enter(At,nt,!wn),performance.now(),Q(".duty").dataset.kind=Me.trial,Q(".track").toggleAttribute("data-on",At instanceof Qn),Q(".duty").toggleAttribute("data-bout",At instanceof Xe),Wt.hush(At instanceof Qn),Wt.mood(Me.look,.7,!1,At instanceof Kn||At instanceof Xe),Ue("fight"),pd(!0),Q(".fight").blur(),_e(wn?{fight:"Swipe to dodge, tap to strike",kalo:"Swipe to dodge, tap to strike",crows:"Tap the crows",raft:"Hold and drag to steer",dance:"Swipe with the arrows",golem:"Swipe to dodge",yeti:"Swipe to dodge",kites:"Swipe through the rings"}[Me.trial]:{fight:"Arrows to dodge, F to strike",kalo:"Arrows to dodge, F to strike",crows:"Click the crows",raft:"Steer with ← and →",dance:"Press the arrows",golem:"Dodge with the arrows",yeti:"Dodge with the arrows",kites:"Fly with the arrows"}[Me.trial],"goal"),At instanceof Qn&&Me.level>6&&_e("Black arrows: the other way round","warn"),nt.hearts&&co("poppy",`+${nt.hearts} ${nt.hearts>1?"hearts":"heart"}`,"from your blue poppies"))}const kM={chop:["From above: swipe left or right","From above: ← or →"],swing:["At your head: swipe down","At your head: ↓"],sweep:["At your feet: swipe up","At your feet: ↑"]};function NM(i,t){const e=Me.level<3&&i.t<40;t.is==="aim"&&e&&_e(kM[t.kind][wn?0:1],"warn"),t.is==="open"&&(e||Me.level<9)&&_e(wn?"Now strike! Tap, tap, tap":"Now strike! F, F, F","goal"),t.is==="clash"&&e&&_e("He blocked it. Dodge first","small"),t.is==="dodge"&&t.n&&_e("Perfect dodge","small"),t.is==="parry"&&_e("Turned aside! Strike","goal"),t.is==="next"&&_e(t.kind==="angry"?"Now he is angry":t.kind,"warn")}function Fo(){const i=Q(".veil");i.hidden=!1,i.style.animation="none",i.offsetWidth,i.style.animation="",setTimeout(()=>i.hidden=!0,700)}function UM(i){if(At&&(Qt.feel(i,nt),Wt.play(i.is==="beat"?(i.n??0)%2?"beat-off":(i.n??0)%8?"beat":"beat-one":i.is==="hit"&&At.kind==="crows"?"crow":i.is==="aim"||i.is==="gone"?`${i.is}-${At.kind==="crows"?"crow":i.kind}`:i.is==="lane"&&At instanceof Mi?"turn":At instanceof Xe&&(i.is==="hit"||i.is==="hurt"||i.is==="blow"||i.is==="open")?`b-${i.kind==="kick"?"kick":i.is}`:`t-${i.is}`),(i.is==="hurt"||i.is==="miss"&&At instanceof Qn)&&(navigator.vibrate?.(60),Gi(Q(".hearts"))),At instanceof Xe?NM(At,i):(i.is==="open"&&_e(wn?"Now! Tap fast":"Now! Press F","goal"),i.is==="good"&&i.n&&_e("Perfect","small"),i.is==="heal"&&_e("One heart back","small")),i.is==="over")){const t=At.won;Fo(),Qt.leave(nt,t),At=void 0,Wt.hush(!1),t?Ku():FM()}}function Ku(i=!1){!i&&(Me.trial==="fight"||Me.trial==="kalo")&&fd();const t=ic[Me.trial],e=et.at%ye,n=Math.floor(et.at/ye),s=e===ye-1;i||(nt.stats.lamps++,nt.points+=400*nt.mult),nt.stats.dist=nt.ran,zo(),pc(),et.at++,et.stage=Math.max(et.stage,et.at),ir=Ka=nt.hearts=0,sn();const a=Lo(et.at);Q(".won-title").textContent=`The lamp of ${di[Me.look].replace(/ (at|in|under|after|by) .*| Lakeside/,"")} is burning`,Q(".won-text").textContent=i?"The beast has watched long enough. It drives them off, and nobody stops you from lighting the lamp.":n&&t.again?t.again:t.won,Q(".won-row").replaceChildren(DM(e+1)),Q(".won-row").setAttribute("aria-label",`${e+1} of 8 lamps are burning`),Q(".won-end").textContent=s?vb.join(" "):"",Q(".won-end").hidden=!s,Q(".onward").textContent=s?"Begin the next round":`On to ${di[a.look]}`,Wt.play("lamp"),Wt.mood(Me.look,0,!0),Ue("won"),sr(900),Q(".onward").focus({preventScroll:!0})}function FM(){Ka++;const i=ic[Me.trial];Q(".lost-text").textContent=i.lost,Q(".retry-cost").textContent=Ne.format(Ua);const t=Q(".retry");t.dataset.short=String(Za()<Ua),Q(".helped").hidden=Ka<3,Wt.play("no"),Wt.mood(Me.look,0,!0),Ue("lost"),sr(900),Q(".rerun").focus({preventScroll:!0})}const Ua=40;function OM(){if(!qi()){if(Za()<Ua){Wt.play("no"),_e(`${Ne.format(Ua-Za())} more marigolds needed`,"small");return}Xs+=Ua,Wt.play("buy"),Qt.meet(Me.trial,Me.level),Fa=0,Uo()}}function Zu(){if(qi())return;pc();const i=C0;ir++,Fo(),na(i),Ci=mc(i),Qt.intro=.2,gc()}function Ju(){if(qi())return;const i=nt;Fo(),na(i),Ci=mc(i),Qt.intro=0,gc()}let Ps=0;function xc(i=0){const t=Math.floor(et.stage/ye);Ps=Math.min(t,Math.max(0,(i?Ps:Math.floor(et.at/ye))+i)),Q(".map-round").textContent=`Round ${Ps+1}`,Q(".rounds").hidden=!t,Q(".map-less").disabled=!Ps,Q(".map-more").disabled=Ps===t,Q(".places").replaceChildren(...Array.from({length:ye},(e,n)=>{const s=Ps*ye+n,a=Lo(s),r=document.createElement("li"),o=document.createElement("button"),l=document.createElement("i"),c=document.createElement("b"),h=document.createElement("span"),u=document.createElement("small");return l.classList.toggle("on",s<et.stage),c.textContent=di[a.look],u.lang="ne",u.textContent=vu[a.look%ye],h.textContent=Xh[a.look%ye],o.type="button",o.append(l,c,u,h),o.disabled=s>et.stage,s===et.at&&o.setAttribute("aria-current","step"),o.setAttribute("aria-label",`${di[a.look]}, ${Xh[a.look%ye]}${s<et.stage?", lamp burning":s>et.stage?", not reached yet":""}`),o.onclick=()=>{Wt.wake(),et.at=s,ir=Ka=0,sn(),na(),ds()},r.append(o),r}))}const Qu=()=>{const i=Q(".poppies");i.hidden=!nt.hearts,i.replaceChildren(...Array.from({length:nt.hearts},()=>document.createElement("i"))),i.setAttribute("aria-label",`${nt.hearts} more hearts for the next challenge`)},ju=100;let wf=0,Ea=1;function td(){kt!=="run"||Q(".lift").hidden||nt.flying||nt.dist-nt.from<5||(Q(".lift").hidden=!0,et.bank-=ju,sn(),Wt.play("buy"),nt.dragon(11,!0))}const Oo=()=>{for(const i of ko)Q(`[data-power=${i}]`).hidden=!0;delete Ye.dataset.tea},P0=(i=0,t=nt.pearlsFor)=>{const e=Q(".pearls");e.hidden=!i,e.setAttribute("aria-label",`${i} of ${t} dragon pearls`),e.replaceChildren(...Array.from({length:t},(n,s)=>{const a=document.createElement("i");return a.classList.toggle("on",s<i),a})),i&&Gi(e)},yf={lane:["side","Swipe left or right to change lanes","Press ← or → to change lanes"],jump:["up","Swipe up to jump","Press ↑ or Space to jump"],slide:["down","Swipe down to slide","Press ↓ to slide"],turn:["corner","",""]};function zM(i){const t=Q(".hint"),e=nt.seg.turn<0;t.dataset.way=i==="turn"?e?"left":"right":yf[i][0],Q(".hint b").textContent=i==="turn"?wn?`Swipe ${e?"left":"right"} at the corner`:`Press ${e?"←":"→"} at the corner`:yf[i][wn?1:2],t.hidden=!1,clearTimeout(In),In=window.setTimeout(()=>t.hidden=!0,i==="turn"?2600:2300)}function BM(i){switch(Qt.react(i,nt),i.is!=="over"&&i.is!=="hint"&&i.is!=="revive"&&Wt.play(i.is==="act"?`act-${i.what}`:i.is==="item"&&i.type==="dragon"?"dragon":i.is),i.is){case"cut":nt.learn&&i.own&&++VM>=3&&fd();break;case"hint":zM(i.what);break;case"goal":Q(".lift").hidden=Q(".hint").hidden=!0,Oo(),_e("The great lamp","goal");break;case"turn":et.taught?lv():(et.taught=!0,sn(),Q(".hint").hidden=!0);break;case"item":{const t=Q(`[data-power=${i.type}]`);t.hidden=!1,Gi(t),i.type==="dragon"&&P0(),i.type==="tea"&&(Ye.dataset.tea=""),co(i.type,ks[i.type][0],ks[i.type][1]),et.known.includes(i.type)||(et.known.push(i.type),sn());break}case"pearl":P0(i.n,i.of),i.n<i.of&&co("pearl","Dragon pearl",`Road cleared. ${i.of-i.n} more for the dragon`);break;case"poppy":Qu(),Gi(Q(".poppies")),co("poppy","Blue poppy",nt.hearts<rc?"+1 heart at the lamp":"All the hearts you can carry");break;case"act":_e(typeof ba[i.what][0]=="string"?ba[i.what][0]:ba[i.what][0][nt.seg.world],i.what==="shower"||i.what==="chute"?"goal":"warn");break;case"passed":i.clean&&ba[i.what][1]&&_e(ba[i.what][1],"goal");break;case"mile":_e(`${Ne.format(i.n*1e3)} m. Score ×${nt.mult}`,"goal"),Q(".mult").textContent=`×${nt.mult}`,Gi(Q(".mult"));break;case"blast":case"shoo":nt.power.blast>0&&bc();break;case"faster":_e("Faster","small");break;case"thrown":Q("[data-power=ride]").hidden=!0,_e("Your ride took the hit","small");break;case"end":Q(`[data-power=${i.type}]`).hidden=!0,i.type==="tea"&&delete Ye.dataset.tea;break;case"pop":Q("[data-power=bubble]").hidden=!0;break;case"close":_e("Close call","small");break;case"trip":navigator.vibrate?.(40),_e(nt.act==="duel"?"Hit! One more and it has you":"It is right behind you","warn");break;case"crash":case"wall":case"caught":navigator.vibrate?.(110),Ya=.45,Mc(),Q(".hint").hidden=!0,Q(".lift").hidden=!0;break;case"fall":Q(".hint").hidden=!0;break;case"over":GM();break}}const L0=()=>30*2**No;function GM(){if(Ya=1,Oo(),No<3&&nt.ran>150&&Za()>=L0()){Q(".cost").textContent=Ne.format(L0()),Q(".have").textContent=Ne.format(Za()),Ue("offer"),sr(450);const i=Q(".ring");i.style.animation="none",i.offsetWidth,i.style.animation="",clearTimeout(In),In=window.setTimeout(yo,5e3),Q(".continue").focus({preventScroll:!0})}else yo()}function HM(){qi()||(clearTimeout(In),Xs+=L0(),No++,Wt.play("buy"),nt.revive(),nt.events.length=0,Qt.react({is:"revive"},nt),$n=0,Ue("run"))}function yo(){clearTimeout(In);const i=nt.stats,t=Math.floor(nt.points),e=Math.floor(nt.ran);for(let o=-1;o<Ns.length;)o=Ns.length,zo();const n=et.places.length;et.runs++,et.second=!0,pc(),Q(".end-score").textContent=Ne.format(t),Q(".end-far").textContent=`${Ne.format(e)} m`,Q(".end-flowers").textContent=Ne.format(nt.flowers),Q(".end-best").textContent=Ne.format(et.best),Q(".end-places").textContent=`${et.places.length} of ${di.length}`,Q(".end-new").textContent=n&&et.places.length>n?`${et.places.length-n} new`:"";const s=t>$a.best&&$a.best>0;Q(".end-title").textContent=s?"New best":nt.state==="over"&&I0==="caught"?"The beast has you":I0==="fall"?"A long way down":ed?"Under the rocks":"The run is over",Q(".over").classList.toggle("top",s);const a=Ns.map(o=>Ws.find(l=>l.id===o).text),r=a.length>3?a.length-2:0;Q(".end-goals").replaceChildren(...(r?[...a.slice(-2),`${r} more goals reached`]:a).map(o=>{const l=document.createElement("li");return l.className="done",l.textContent=o,l}),...sc(et).slice(0,Math.max(1,3-Ns.length)).map(o=>id(o.text,ac(et,o,i,Ci.stats),o.n))),s&&Wt.play("best"),Wt.mood(nt.seg.look,0,!0),Ue("over"),sr(450),Q(".end-stage").textContent=`You start again in ${di[Me.look]}`,Q(".again").focus({preventScroll:!0})}let I0="",ed=!1,Fa=0,nd=0;const sr=i=>{const t=performance.now();Fa=t+i,nd=t+1200};function qi(){const i=performance.now();return i>=Fa?!1:(Fa=Math.min(nd,Math.max(Fa,i+420)),!0)}function zo(){for(const i of sc(et))ac(et,i,nt.stats,Ci.stats)>=i.n&&(et.done.push(i.id),Ns.push(i.id),(kt==="run"||kt==="fight")&&(_e(`Goal reached: ${i.text}`,"goal"),Wt.play("buy")))}let as={score:-1,flowers:-1,far:-1},Is=0,VM=0;function bc(i=!1){const t=Math.floor(nt.points),e=Math.floor(nt.ran);if(t!==as.score&&(as.score=t,$M.textContent=Ne.format(t)),nt.flowers!==as.flowers&&(as.flowers=nt.flowers,KM.textContent=Ne.format(nt.flowers),i||Gi(JM)),e!==as.far&&(as.far=e,ZM.textContent=`${Ne.format(e)} m`),Is%8===0){const s=Math.round(nt.speed*3.6);s!==Sf&&(YM.textContent=`${Sf=s} km/h`)}Is%6===0&&XM.style.setProperty("--k",nt.done.toFixed(3));const n=Math.ceil(nt.power.blast);if(n&&n!==Ef&&(qM.textContent=String(Ef=n)),Is%3===0)for(const s of ko)nt.power[s]>0&&QM[s].style.setProperty("--left",String(Math.round(nt.power[s]/nt.full[s]*100)/100));nt.learn&&Is%4===0&&Q(".hint").hidden&&nt.seg.obs.some(s=>s.kind==="man"&&!s.gone&&s.s>nt.s&&s.s-nt.s<nt.speed*1.25)&&ud("tap",wn?"Tap to cut him down":"Press F to cut him down"),!(++Is%20)&&(zo(),Wt.mood(nt.seg.look,WM(),!1,!!nt.act&&nt.act!=="shower"),!Sa.best&&$a.far>60&&nt.ran>$a.far&&(Sa.best=!0,_e("Further than ever","goal"),Wt.play("best")),!Sa.friend&&ls>60&&nt.ran>ls&&(Sa.friend=!0,_e("You passed your friend","goal"),Wt.play("best")))}const WM=()=>Math.min(1.35,Math.max(0,(je(nt.dist)-12.5)/19)*(nt.power.tea>0?.4:1)+(Ei>1.3?.45:0));let Sf=0,Ef=0;const XM=Q(".way"),qM=Q(".ammo"),YM=Q(".kmh"),$M=Q(".score"),KM=Q(".flowers"),ZM=Q(".far"),JM=Q(".purse"),QM=Object.fromEntries(ko.map(i=>[i,Q(`[data-power=${i}]`)])),id=(i,t,e)=>{const n=document.createElement("li"),s=document.createElement("span"),a=document.createElement("i"),r=document.createElement("small");return s.textContent=i,r.textContent=`${Ne.format(t)} / ${Ne.format(e)}`,a.style.setProperty("--k",String(t/e)),n.append(s,r,a),n};function _c(){for(const t of document.querySelectorAll(".bank"))t.textContent=Ne.format(et.bank);Q(".best").textContent=Ne.format(et.best),Q(".record").hidden=!et.best,Q(".next-place").textContent=di[Me.look],Q(".next-lamp").textContent=et.at?`Lamp ${et.at%ye+1} of 8`:"";const i=Q(".dare");i.hidden=ls<1,i.textContent=`A friend ran ${Ne.format(ls)} m. Can you go further?`}function ar(i=0){Na=(Na+i+Ri.length)%Ri.length;const t=Ri[Na],e=et.mine.includes(t.id);Qt.wear(t.id),Q(".who").textContent=t.name,Q(".what").textContent=t.kind;const n=Q(".take");n.replaceChildren(),n.classList.toggle("plain",e&&et.who===t.id),e?n.textContent=et.who===t.id?"Chosen":"Choose":(n.append("Unlock for "),n.append(sd(),Ne.format(t.cost))),n.dataset.short=String(!e&&et.bank<t.cost),_c()}const sd=()=>{const i=new Image;return i.src=qa.flower,i.alt="",i.className="bloom",i};function jM(){const i=Ri[Na];if(et.mine.includes(i.id))Wt.play("tick");else{if(et.bank<i.cost){Wt.play("no"),_e(`${Ne.format(i.cost-et.bank)} more marigolds needed`,"small");return}et.bank-=i.cost,et.mine.push(i.id),Wt.play("buy")}et.who=i.id,sn(),ar()}function ad(){const i=(t,e,n,s)=>{const a=document.createElement("li"),r=new Image,o=document.createElement("div"),l=document.createElement("b"),c=document.createElement("small"),h=document.createElement("span");return r.src=qa[t],r.alt="",l.textContent=e,c.textContent=n,l.append(" ",c),h.textContent=s,o.append(l,h),a.append(r,o),[a,o]};Q(".shelf").replaceChildren(...ko.map((t,e)=>{const[n,s]=i(t,ks[t][0],ks[t][3],t==="dragon"?"Collect its pearls and it carries you":ks[t][1]),a=document.createElement("i"),r=document.createElement("button"),o=et.levels[t],l=Eb[o];a.className="pips",a.setAttribute("role","img"),a.setAttribute("aria-label",`Level ${o} of 5`);for(let c=0;c<5;c++){const h=document.createElement("em");h.classList.toggle("on",c<o),a.append(h)}return s.append(a),r.className="btn",r.type="button",l===void 0?(r.textContent="Full",r.disabled=!0):(r.append(sd(),Ne.format(l)),r.setAttribute("aria-label",`Make ${ks[t][0]} last longer for ${l} marigolds`),r.dataset.short=String(et.bank<l),r.onclick=()=>{if(et.bank<l){Wt.play("no"),_e(`${Ne.format(l-et.bank)} more marigolds needed`,"small");return}et.bank-=l,et.levels[t]++,sn(),Wt.play("buy"),ad(),Q(`.shelf li:nth-child(${e+1}) button`).focus({preventScroll:!0})}),n.append(r),n}),i("pearl","Dragon pearl","","Clears the road ahead. Four of them call the dragon")[0],i("poppy","Blue poppy","",`One more heart in the next challenge, up to ${rc}`)[0],i("flower","Marigold","","Your money: upgrades, runners and second chances")[0]),_c()}function tv(){Q(".now-mult").textContent=`×${Wu()}`;const i=sc(et);Q(".aims").replaceChildren(...i.map(t=>id(t.text,ac(et,t),t.n))),Q(".all-done").hidden=i.length>0,Q(".reached").textContent=`${et.done.length} of ${Ws.length} reached`}function Bo(){for(const[i,t]of[["music",".music"],["sound",".sounds"]])for(const e of document.querySelectorAll(t))e.setAttribute("aria-pressed",String(et[i]));Wt.set(et.music,et.sound)}function Ja(){kt!=="run"&&kt!=="fight"||(Xu=kt,clearTimeout(In),Ue("pause"),Q(".resume").focus({preventScroll:!0}))}function D0(){Ue("ready");let i=3;const t=Q(".count"),e=()=>{if(kt==="ready"){if(!i){$n=0,Ue(Xu);return}t.textContent=String(i--),Gi(t),Wt.play("tick"),In=window.setTimeout(e,480)}};e()}async function ev(){const i=Math.floor(nt.ran),t=`${location.origin}/game/?beat=${i}`,e=`I ran ${Ne.format(i)} m in Diyo Daud. Can you go further?`;try{navigator.share&&wn?await navigator.share({title:"Diyo Daud",text:e,url:t}):(await navigator.clipboard.writeText(`${e} ${t}`),_e("Copied. Paste it to a friend","small"))}catch(n){n.name!=="AbortError"&&_e(t,"small")}}const rd={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",Space:"up",ArrowDown:"down",KeyS:"down"},od={runners:()=>{Qt.wear(et.who),Ue("home")},upgrades:()=>Ue("home"),goals:()=>Ue("home"),map:()=>Ue("home")},Qa=new Set,ld=()=>At?.hold((Qa.has("right")?1:0)-(Qa.has("left")?1:0));addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey||kt==="load")return;Wt.wake();const t=rd[i.code],e=i.target.closest?.("button, a"),n=i.code==="KeyF"||i.code==="KeyX";if(kt==="run")t?(i.preventDefault(),i.repeat||nt.press(t)):n?(i.preventDefault(),i.repeat||(nt.power.blast>0&&nt.fire(),nt.slash())):i.key==="Shift"?Go=!0:i.code==="Enter"&&!e?(i.preventDefault(),i.repeat||td()):(i.code==="Escape"||i.code==="KeyP")&&(i.preventDefault(),Ja());else if(kt==="fight"&&At)t?(i.preventDefault(),(t==="left"||t==="right")&&(Qa.add(t),ld()),i.repeat||(Qt.show.keys=!0,At.press(t))):n||i.code==="Enter"?(i.preventDefault(),i.repeat||At.fire()):(i.code==="Escape"||i.code==="KeyP")&&(i.preventDefault(),Ja());else if(i.code==="Escape")i.preventDefault(),kt==="pause"?D0():kt==="over"||kt==="won"||kt==="lost"||kt==="tale"?wo():od[kt]?.();else if(kt==="runners"&&(t==="left"||t==="right"))i.preventDefault(),Wt.play("tick"),ar(t==="left"?-1:1);else if(!e&&(i.code==="Space"||i.code==="Enter")){if(i.preventDefault(),i.repeat)return;kt==="home"?ds():kt==="over"?qi()||ds(!0):kt==="pause"?D0():kt==="trial"?Uo():kt==="won"?Ju():kt==="lost"?Zu():kt==="tale"&&dd()}if(i.code==="KeyM"&&!i.repeat){const s=et.music||et.sound;et.music=et.sound=!s,sn(),Bo()}});addEventListener("keyup",i=>{i.key==="Shift"&&(Go=!1);const t=rd[i.code];t&&(Qa.delete(t),ld())});const cs=new Map;let Oa=!1,Go=!1,Ei=1,So=-1e9,os=0;const nv=330,iv=1100,cd=300;let hd=-1e9,k0=null;Ye.addEventListener("click",i=>{performance.now()-hd<400&&k0&&i.target.closest("button")===k0&&(i.preventDefault(),i.stopImmediatePropagation())},!0);function Mc(){cs.clear(),Oa=Go=!1,Qa.clear(),os=0,Ye.classList.remove("fast")}const sv=()=>15/Math.min(Ye.clientWidth,620);Ye.addEventListener("pointerdown",i=>{const t=!!i.target.closest("button");if(Wt.wake(),kt!=="run"&&kt!=="fight"||i.pointerType==="mouse"&&i.button)return;const e=i.timeStamp;if(cs.set(i.pointerId,{button:t,x:i.clientX,y:i.clientY,lx:i.clientX,at:e,used:"",still:performance.now(),far:0,rx:i.clientX,ry:i.clientY,rest:i.timeStamp}),!t){if(kt==="fight"&&At){At instanceof rs?(Qt.show.keys=!1,At.tap(i.clientX/Ye.clientWidth*2-1,1-i.clientY/Ye.clientHeight*2)):At instanceof Kn&&At.open>0&&At.fire();return}e-So<cd&&os&&(os++,So=e,av())}});function av(){nt.power.blast>0&&nt.fire()}Ye.addEventListener("pointermove",i=>{const t=i.getCoalescedEvents?.()??[];for(const e of t.length?t:[i])rv(i.pointerId,e.clientX,e.clientY,e.timeStamp)});function rv(i,t,e,n){const s=cs.get(i);if(!s||kt!=="run"&&kt!=="fight")return;const a=kt==="fight"&&At instanceof Yn?At:void 0;Math.hypot(t-s.rx,e-s.ry)>5&&(s.used&&n-s.rest>200&&!a&&(s.used="",s.x=s.rx,s.y=s.ry),s.rx=t,s.ry=e,s.rest=n);const r=t-s.x,o=e-s.y,l=Math.max(Math.abs(r),Math.abs(o));if(s.far=Math.max(s.far,l),l>14&&(s.still=performance.now()),a){a.steer((t-s.lx)*sv()*1.25),s.lx=t,o<-34&&Math.abs(o)>Math.abs(r)*1.2?(s.used!=="up"&&a.press("up"),s.used="up",s.x=t,s.y=e):o>12&&(s.used="",s.y=e);return}if(l<(s.used?46:22))return;const c=Math.abs(r)>Math.abs(o)?r<0?"left":"right":o<0?"up":"down";s.x=t,s.y=e,s.still=performance.now(),c!==s.used&&(s.used=c,kt==="fight"?At?.press(c):nt.press(c))}for(const i of["pointerup","pointercancel"])addEventListener(i,t=>{const e=cs.get(t.pointerId);if(!e)return;cs.delete(t.pointerId);const n=t.timeStamp;e.button?e.far>=14&&(hd=performance.now(),k0=t.target.closest("button")):i==="pointerup"&&n-e.at<240&&e.far<14?(n-So>cd&&(os=0),os||(os=1),So=n,kt==="run"?nt.slash():kt==="fight"&&At instanceof Xe&&At.fire()):e.used&&(os=0),cs.size||(Oa=!1)});function ov(i,t){if(kt==="run"&&!Oa)for(const n of cs.values())!n.button&&i-n.still>(n.far>=22?iv:nv)&&(Oa=!0);const e=kt==="run"&&(nt.state==="run"||nt.state==="goal")&&(Oa||Go);e!==Ye.classList.contains("fast")&&(Ye.classList.toggle("fast",e),e&&(Wt.play("faster"),et.known.includes("boost")||(et.known.push("boost"),sn()))),Ei+=((e?2:1)-Ei)*Math.min(1,t*9),Math.abs(Ei-(e?2:1))<.01&&(Ei=e?2:1),Qt.rush=e?1:0}function lv(){nt.seg.act||et.known.includes("boost")||et.known.includes("told-boost")||(et.known.push("told-boost"),sn(),ud("hold",wn?"Hold the screen to go twice as fast":"Hold Shift, or the mouse button, to go twice as fast"))}function fd(){nt.learn=!1,et.known.includes("cut")||(et.known.push("cut"),sn())}function ud(i,t){const e=Q(".hint");e.dataset.way=i,Q(".hint b").textContent=t,e.hidden=!1,clearTimeout(In),In=window.setTimeout(()=>e.hidden=!0,3e3)}for(const i of["contextmenu","gesturestart","dblclick"])Ye.addEventListener(i,t=>t.preventDefault());Ye.addEventListener("touchmove",i=>{(kt==="run"||kt==="fight"||!i.target.closest(".panel"))&&i.preventDefault()},{passive:!1});document.addEventListener("visibilitychange",()=>{document.hidden?(kt==="ready"&&(clearTimeout(In),Ue("pause")),Ja(),Wt.rest()):(lo=0,Wt.wake())});addEventListener("blur",()=>{Mc(),Ja()});addEventListener("pagehide",sn);const xe=(i,t,e=!0)=>{for(const n of document.querySelectorAll(i))n.addEventListener("click",()=>{Wt.wake(),e&&Wt.play("tick"),t()})};xe(".play",()=>ds(),!1);xe(".again",()=>qi()||ds(!0),!1);xe(".to-home",wo);xe(".pause-btn",Ja);xe(".resume",D0);xe(".continue",HM,!1);xe(".lift",td,!1);xe(".no-thanks",yo);xe(".fight",Uo,!1);xe(".onward",Ju);xe(".rerun",Zu);xe(".retry",OM,!1);xe(".helped",()=>{qi()||(Qt.leave(nt,!0),Ku(!0))},!1);xe(".tale-go",dd);xe(".open-map",()=>{Ue("map"),xc()});xe(".map-less",()=>xc(-1));xe(".map-more",()=>xc(1));xe(".open-tale",Yu);xe(".share",ev);xe(".open-runners",()=>{Na=Ri.findIndex(i=>i.id===et.who),Ue("runners"),ar()});xe(".prev",()=>ar(-1));xe(".next",()=>ar(1));xe(".take",jM,!1);xe(".open-upgrades",()=>{Ue("upgrades"),ad()});xe(".open-goals",()=>{Ue("goals"),tv()});xe(".close",()=>od[kt]?.());xe(".music",()=>{et.music=!et.music,sn(),Bo()});xe(".sounds",()=>{et.sound=!et.sound,sn(),Bo(),Wt.play("tick")},!1);const cv=document.fullscreenEnabled;for(const i of document.querySelectorAll(".full"))i.hidden=!cv;xe(".full",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})});function dd(){et.tale=!0,sn(),ds()}let Tf="";const Dl=[];function pd(i=!1){if(!At)return;const t=At instanceof Xe?At:void 0,e=t?`${t.lives} ${t.man.hp} ${t.n}`:`${At.lives} ${At.have}`;if(i||e!==Tf)if(Tf=e,Q(".hearts").hidden=Q(".meter").hidden=!!t,Q(".bouts").hidden=!t,t){const n=t.man;Q(".mine i").style.setProperty("--k",String(t.lives/t.most)),Q(".his i").style.setProperty("--k",String(n.hp/n.most)),Q(".mine b").textContent=Ri.find(s=>s.id===et.who).name,Q(".his b").textContent=n.name,Q(".left").replaceChildren(...Array.from({length:t.need>1?t.need:0},(s,a)=>{const r=document.createElement("em");return r.classList.toggle("on",a>=t.have),r}))}else Q(".hearts").replaceChildren(...Array.from({length:At.most},(n,s)=>{const a=document.createElement("i");return a.classList.toggle("on",s<At.lives),a})),Q(".hearts").setAttribute("aria-label",`${At.lives} of ${At.most} hearts`),Q(".have-now").textContent=At instanceof Qn?"":`${Math.min(At.have,At.need)} / ${At.need}`,Q(".duty").style.setProperty("--k",String(Math.min(1,At.have/At.need))),!i&&!(At instanceof Qn)&&Gi(Q(".have-now"));if(At instanceof Qn){const n=At.t,s=Q(".track").clientWidth,a=56,r=At.notes.filter(o=>o.at>n-.45&&o.at<n+xf);for(;Dl.length<r.length;){const o=document.createElement("span");o.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24h30M25 10l14 14-14 14" /></svg>',Q(".track").append(o),Dl.push(o)}Dl.forEach((o,l)=>{const c=r[l];if(o.hidden=!c,!c)return;o.dataset.dir=c.dir,o.toggleAttribute("data-flip",!!c.flip),o.dataset.done=c.done??"";const h=(c.at-n)/xf;o.style.transform=`translateX(${c.done==="hit"?a:a+h*(s-a-30)}px)`})}}let kl=!1;const Eo=new URLSearchParams(location.search).has("fps")?Object.assign(document.createElement("p"),{className:"fps"}):null;Eo&&Ye.append(Eo);let $r=[],Kr=1;function hv(i){if($r.push(i),$r.length<60)return;const t=$r.sort((n,s)=>n-s),e=t.reduce((n,s)=>n+s,0);Eo.textContent=`${Math.round(6e4/e)} pictures a second, slowest ${Math.round(t[59])} ms, picture ${Qt.quality}${Ei>1.01?", 2×":""}`,$r=[]}function md(i){requestAnimationFrame(md);const t=lo?i-lo:16;lo=i;const e=Math.min(.1,t/1e3);if(kt==="run"){for(ov(i,e),Ea+=((nt.power.tea>0?.62:1)-Ea)*Math.min(1,e*6),$n+=e*Ya*Ea*Ei;$n>=ss&&kt==="run";)if($n-=ss,Qt.before(nt),nt.step(),nt.events.length){const s=nt.events;nt.events=[];for(const a of s)(a.is==="caught"||a.is==="fall"||a.is==="crash"||a.is==="wall")&&(I0=a.is,ed=kl,kl=!1),a.is==="squash"&&(kl=!0),BM(a)}bc(),Qt.watch(t),nt.state==="goal"&&nt.since>1.15&&$u()}else if(kt==="fight"&&At){for(Kr+=(At.rate-Kr)*Math.min(1,e*22),$n+=e*Kr;$n>=ss&&At;)if($n-=ss,At.step(ss),At.events.length){const s=At.events;At.events=[];for(const a of s)UM(a)}pd(),++Is%20===0&&zo(),Qt.watch(t)}else kt==="home"&&Qt.intro===1&&Qt.watch(t);Eo&&hv(t);const n=kt==="pause"||kt==="ready";Qt.draw(nt,n?0:e*(kt==="run"?Ya*Ea*Ei:kt==="fight"?Kr:1),kt==="run"?$n/ss:1,n)}const gd="diyo-daud-picture",fv=()=>{const i=wn?1:0;try{const[t,e]=(localStorage.getItem(gd)??"").split(" ").map(Number);if(e)return Math.min(dc,Math.max(i,t-(Date.now()-e>7*864e5?1:0)))}catch{}return i},Af=()=>Qt.size(Ye.clientWidth,Ye.clientHeight),uv=204;async function dv(){const i=Q(".bar"),t=()=>new Promise(s=>setTimeout(s));try{Qt=new PM(Mf)}catch{Q(".loading").hidden=!0,Q(".sorry").hidden=!1;return}Qt.onThunder=()=>Wt.play("thunder"),Qt.onStep=()=>Wt.play("stomp");let e=0,n=performance.now();for(const s of Qt.world.prepare())e++,performance.now()-n>24&&(i.style.setProperty("--k",String(Math.min(.94,e/uv))),await t(),n=performance.now());qa=Qt.portraits();for(const s of document.querySelectorAll("img[data-pic]"))s.src=qa[s.dataset.pic];Qt.setQuality(fv()),Qt.onQuality=s=>{try{localStorage.setItem(gd,`${s} ${Date.now()}`)}catch{}},Af(),na(),Qt.warm(()=>Qt.draw(nt,.016,1)),i.style.setProperty("--k","1"),await t(),new ResizeObserver(Af).observe(Ye),Mf.addEventListener("webglcontextlost",s=>{s.preventDefault(),sn(),location.reload()}),Bo(),wo(),requestAnimationFrame(md),document.documentElement.classList.add("ready"),location.hostname==="127.0.0.1"&&Object.assign(window,{game:{get sim(){return nt},stage:Qt,save:et,sound:Wt,get where(){return kt},finish:yo,start:ds,home:wo,arrive:$u,enter:Uo,get fight(){return At},get leg(){return Me},get fast(){return Ei},built:e}})}dv();wd();
