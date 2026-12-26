import{c as af}from"./count.Bm9-uJrM.js";const Wo="188",of=0,Al=1,lf=2,gs=1,cf=2,fs=3,yi=0,He=1,An=2,Hi=0,_s=1,Tr=2,Rl=3,Cl=4,hf=5,Gi=100,ff=101,uf=102,df=103,pf=104,mf=200,gf=201,_f=202,xf=203,qc=204,Yc=205,vf=206,Mf=207,Sf=208,yf=209,bf=210,Ef=211,wf=212,Tf=213,Af=214,Wa=0,Xa=1,qa=2,Ms=3,Ya=4,$a=5,Ka=6,Za=7,Xo=0,Rf=1,Cf=2,Wn=0,$c=1,Kc=2,Zc=3,Jc=4,Qc=5,jc=6,th=7,eh=300,ai=301,bi=302,ur=303,dr=304,Ja=1e3,Hn=1001,Qa=1002,ge=1003,ia=1004,Pl=1005,Ye=1006,Pf=1007,Wi=1008,Qe=1009,nh=1010,ih=1011,Ss=1012,qo=1013,Ln=1014,ln=1015,Dn=1016,Yo=1017,$o=1018,Xi=1020,sh=35902,rh=35899,ah=1021,oh=1022,Rn=1023,Yn=1026,Gn=1027,Ko=1028,Zo=1029,Ei=1030,Jo=1031,Qo=1033,pr=33776,mr=33777,gr=33778,_r=33779,ja=35840,to=35841,eo=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,Ar=37490,lo=37491,co=37808,ho=37809,fo=37810,uo=37811,po=37812,mo=37813,go=37814,_o=37815,xo=37816,vo=37817,Mo=37818,So=37819,yo=37820,bo=37821,Eo=36492,wo=36494,To=36495,Ao=36283,Ro=36284,Rr=36285,Co=36286,Lf=3200,Po=0,Df=1,ii="",an="srgb",Cr="srgb-linear",Pr="linear",ne="srgb",sa=7680,If=519,Nf=512,Uf=513,Ff=514,lh=515,Of=516,Bf=517,ch=518,hh=519,zf=35044,xs=35048,Ll="300 es",xn=2e3,ys=2001;function kf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){const i=Lr("canvas");return i.style.display="block",i}const Dl={};function Il(...i){const t="THREE."+i.shift();console.log(t,...i)}function fh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=fh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=fh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vn(...i){const t=i.join(" ");t in Dl||(Dl[t]=!0,Bt(...i))}function Hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Vf={[Wa]:Wa,[qa]:Ka,[Ya]:Ya,[Ms]:$a,[Xa]:Xa,[Ka]:qa,[Za]:Za,[$a]:Ms};class Ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ra=Math.PI/180,Lo=180/Math.PI;function Rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Wf(i,t){return(i%t+t)%t}function aa(i,t,e){return(1-e)*i+e*t}function Do(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}class zt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class li{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==_){let g=l*f+c*d+h*_+u*x;g<0&&(f=-f,d=-d,_=-_,x=-x,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+f*o,c=c*m+d*o,h=h*m+_*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+_*o,u=u*m+x*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*d-c*f,t[e+1]=l*_+h*f+c*u-o*d,t[e+2]=c*_+h*d+o*f-l*u,t[e+3]=h*_-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oa=new F,Nl=new li;class kt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],x=s[0],g=s[3],m=s[6],v=s[1],T=s[4],S=s[7],R=s[2],b=s[5],p=s[8];return r[0]=a*x+o*v+l*R,r[3]=a*g+o*T+l*b,r[6]=a*m+o*S+l*p,r[1]=c*x+h*v+u*R,r[4]=c*g+h*T+u*b,r[7]=c*m+h*S+u*p,r[2]=f*x+d*v+_*R,r[5]=f*g+d*T+_*b,r[8]=f*m+d*S+_*p,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,_=e*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(la.makeScale(t,e)),this}rotate(t){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(la.makeRotation(-t)),this}translate(t,e){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const la=new kt,Ul=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){const i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const Zt=Yf();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ri;class $f{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=Lr("canvas")),Ri.width=t.width,Ri.height=t.height;const s=Ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kf=0;class tl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ca(s[a].image)):r.push(ca(s[a]))}else r=ca(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$f.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}let Zf=0;const ha=new F;class Ve extends Ti{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Hn,s=Hn,r=Ye,a=Wi,o=Rn,l=Qe,c=Ve.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Rs(),this.name="",this.source=new tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ha).x}get height(){return this.source.getSize(ha).y}get depth(){return this.source.getSize(ha).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ja:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ja:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=eh;Ve.DEFAULT_ANISOTROPY=1;class pe{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=$t(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,S=(d+1)/2,R=(m+1)/2,b=(h+f)/4,p=(u+x)/4,E=(_+g)/4;return T>S&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=p/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-_)*(g-_)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jf extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new tl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends Jf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class uh extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qf extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ie{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,_,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,_,x,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,_,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ci.setFromMatrixColumn(t,0).length(),r=1/Ci.setFromMatrixColumn(t,1).length(),a=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,_=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+_*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,_=c*h,x=c*u;e[0]=f+x*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-_,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,_=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,_=o*h,x=o*u;e[0]=l*h,e[4]=_*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=_*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+_,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jf,t,tu)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Jn.crossVectors(n,Ze),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Jn.crossVectors(n,Ze)),Jn.normalize(),Us.crossVectors(Ze,Jn),s[0]=Jn.x,s[4]=Us.x,s[8]=Ze.x,s[1]=Jn.y,s[5]=Us.y,s[9]=Ze.y,s[2]=Jn.z,s[6]=Us.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],x=n[6],g=n[10],m=n[14],v=n[3],T=n[7],S=n[11],R=n[15],b=s[0],p=s[4],E=s[8],w=s[12],A=s[1],L=s[5],N=s[9],D=s[13],O=s[2],H=s[6],X=s[10],B=s[14],J=s[3],W=s[7],Q=s[11],dt=s[15];return r[0]=a*b+o*A+l*O+c*J,r[4]=a*p+o*L+l*H+c*W,r[8]=a*E+o*N+l*X+c*Q,r[12]=a*w+o*D+l*B+c*dt,r[1]=h*b+u*A+f*O+d*J,r[5]=h*p+u*L+f*H+d*W,r[9]=h*E+u*N+f*X+d*Q,r[13]=h*w+u*D+f*B+d*dt,r[2]=_*b+x*A+g*O+m*J,r[6]=_*p+x*L+g*H+m*W,r[10]=_*E+x*N+g*X+m*Q,r[14]=_*w+x*D+g*B+m*dt,r[3]=v*b+T*A+S*O+R*J,r[7]=v*p+T*L+S*H+R*W,r[11]=v*E+T*N+S*X+R*Q,r[15]=v*w+T*D+S*B+R*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],_=t[3],x=t[7],g=t[11],m=t[15],v=l*d-c*f,T=o*d-c*u,S=o*f-l*u,R=a*d-c*h,b=a*f-l*h,p=a*u-o*h;return e*(x*v-g*T+m*S)-n*(_*v-g*R+m*b)+s*(_*T-x*R+m*p)-r*(_*S-x*b+g*p)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],_=t[12],x=t[13],g=t[14],m=t[15],v=e*o-n*a,T=e*l-s*a,S=e*c-r*a,R=n*l-s*o,b=n*c-r*o,p=s*c-r*l,E=h*x-u*_,w=h*g-f*_,A=h*m-d*_,L=u*g-f*x,N=u*m-d*x,D=f*m-d*g,O=v*D-T*N+S*L+R*A-b*w+p*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/O;return t[0]=(o*D-l*N+c*L)*H,t[1]=(s*N-n*D-r*L)*H,t[2]=(x*p-g*b+m*R)*H,t[3]=(f*b-u*p-d*R)*H,t[4]=(l*A-a*D-c*w)*H,t[5]=(e*D-s*A+r*w)*H,t[6]=(g*S-_*p-m*T)*H,t[7]=(h*p-f*S+d*T)*H,t[8]=(a*N-o*A+c*E)*H,t[9]=(n*A-e*N-r*E)*H,t[10]=(_*b-x*S+m*v)*H,t[11]=(u*S-h*b-d*v)*H,t[12]=(o*w-a*L-l*E)*H,t[13]=(e*L-n*w+s*E)*H,t[14]=(x*T-_*R-g*v)*H,t[15]=(h*R-u*T+f*v)*H,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,_=r*u,x=a*h,g=a*u,m=o*u,v=l*c,T=l*h,S=l*u,R=n.x,b=n.y,p=n.z;return s[0]=(1-(x+m))*R,s[1]=(d+S)*R,s[2]=(_-T)*R,s[3]=0,s[4]=(d-S)*b,s[5]=(1-(f+m))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(_+T)*p,s[9]=(g-v)*p,s[10]=(1-(f+x))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ci.set(s[0],s[1],s[2]).length();const o=Ci.set(s[4],s[5],s[6]).length(),l=Ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);const c=1/a,h=1/o,u=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=xn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let _,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===xn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ys)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=xn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let _,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===xn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===ys)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ci=new F,dn=new ie,jf=new F(0,0,0),tu=new F(1,1,1),Jn=new F,Us=new F,Ze=new F,Ol=new ie,Bl=new li;class In{constructor(t=0,e=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ol,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class dh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let eu=0;const zl=new F,Pi=new li,Nn=new ie,Fs=new F,is=new F,nu=new F,iu=new li,kl=new F(1,0,0),Gl=new F(0,1,0),Hl=new F(0,0,1),Vl={type:"added"},su={type:"removed"},Li={type:"childadded",child:null},fa={type:"childremoved",child:null};let ua=!0,da=!0;class $e extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new F,e=new In,n=new li,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new kt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=ua,this.matrixWorldAutoUpdate=da,this.matrixWorldNeedsUpdate=!1,this.layers=new dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Hl,t)}translateOnAxis(t,e){return zl.copy(t).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(is,Fs,this.up):Nn.lookAt(Fs,is,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vl),Li.child=t,this.dispatchEvent(Li),Li.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(su),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vl),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,nu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),da}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),da=t}}$e.DEFAULT_UP=new F(0,1,0);class Pe extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ru={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ru)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},ui={h:0,s:0,l:0};function ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Wf(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ma(a,r,t+1/3),this.g=ma(a,r,t),this.b=ma(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const n=ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Zt.workingToColorSpace(ze.copy(this),t),Math.round($t(ze.r*255,0,255))*65536+Math.round($t(ze.g*255,0,255))*256+Math.round($t(ze.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=an){Zt.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL(ui),pn.s===0&&(pn.h=ui.h),ui.s===0&&(ui.h=pn.h);const n=aa(pn.h,ui.h,e),s=aa(pn.s,ui.s,e),r=aa(pn.l,ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Ut;Ut.NAMES=ph;class el{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new el(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Wl extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const mn=new F,Un=new F,ga=new F,Fn=new F,Di=new F,Ii=new F,Xl=new F,_a=new F,xa=new F,va=new F,Ma=new pe,Sa=new pe,ya=new pe;class si{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Un.subVectors(n,e),ga.subVectors(t,e);const a=mn.dot(mn),o=mn.dot(Un),l=mn.dot(ga),c=Un.dot(Un),h=Un.dot(ga),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ma.setScalar(0),Sa.setScalar(0),ya.setScalar(0),Ma.fromBufferAttribute(t,e),Sa.fromBufferAttribute(t,n),ya.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ma,r.x),a.addScaledVector(Sa,r.y),a.addScaledVector(ya,r.z),a}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Un.subVectors(t,e),mn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),mn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return si.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Di.subVectors(s,n),Ii.subVectors(r,n),_a.subVectors(t,n);const l=Di.dot(_a),c=Ii.dot(_a);if(l<=0&&c<=0)return e.copy(n);xa.subVectors(t,s);const h=Di.dot(xa),u=Ii.dot(xa);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Di,a);va.subVectors(t,r);const d=Di.dot(va),_=Ii.dot(va);if(_>=0&&d<=_)return e.copy(r);const x=d*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ii,o);const g=h*_-d*u;if(g<=0&&u-h>=0&&d-_>=0)return Xl.subVectors(r,s),o=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(Xl,o);const m=1/(g+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Di,a).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ai{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(t.matrixWorld),this.union(Os)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ss),Bs.subVectors(this.max,ss),Ni.subVectors(t.a,ss),Ui.subVectors(t.b,ss),Fi.subVectors(t.c,ss),!ba(au,Ni,Ui,Fi,Bs)))return!1;Qn.subVectors(Ui,Ni),jn.subVectors(Fi,Ui),di.subVectors(Ni,Fi);let e=[0,-Qn.z,Qn.y,0,-jn.z,jn.y,0,-di.z,di.y,Qn.z,0,-Qn.x,jn.z,0,-jn.x,di.z,0,-di.x,-Qn.y,Qn.x,0,-jn.y,jn.x,0,-di.y,di.x,0];return ba(e,Ni,Ui,Fi,Bs)?(zs.crossVectors(Qn,jn),e=[zs.x,zs.y,zs.z],ba(e,Ni,Ui,Fi,Bs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const On=[new F,new F,new F,new F,new F,new F,new F,new F],gn=new F,Os=new Ai,Ni=new F,Ui=new F,Fi=new F,Qn=new F,jn=new F,di=new F,ss=new F,Bs=new F,zs=new F,pi=new F,au=[1,0,0,0,1,0,0,0,1];function ba(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);const o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Se=new F,ks=new zt;let ou=0;class Pn extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ou++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zf,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=t!==void 0?jo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(t),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):qf(t,this.array)}}class mh extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gh extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const lu=new Ai,rs=new F,Ea=new F;class Zi{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):lu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);const e=rs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(Ea)),this.expandByPoint(rs.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let cu=0;const sn=new ie,wa=new $e,Oi=new F,Je=new Ai,as=new Ai,Sn=new F,Gs=new F,Hs=new F;class ve extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kf(t)?gh:mh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return wa.lookAt(t),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Gs.addVectors(this.boundingBox.min,Je.min),Hs.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Gs),this.boundingBox.expandByPoint(Hs)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];as.setFromBufferAttribute(o),this.morphTargetsRelative?(Gs.addVectors(Je.min,as.min),Hs.addVectors(Je.max,as.max),Je.expandByPoint(Gs),Je.expandByPoint(Hs)):(Je.expandByPoint(as.min),Je.expandByPoint(as.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Sn.fromBufferAttribute(o,c),l&&(Oi.fromBufferAttribute(t,c),Sn.add(Oi)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new F,l[w]=new F;const h=new F,u=new F,f=new F,d=new zt,_=new zt,x=new zt,g=new F,m=new F;function v(w,A,L){c[w]=c[A]=c[L]=1,h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,w),_.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),_.sub(d),x.sub(d);const N=1/(_.x*x.y-x.x*_.y);isFinite(N)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-_.y).multiplyScalar(N),m.copy(f).multiplyScalar(_.x).addScaledVector(u,-x.x).multiplyScalar(N),o[w].add(g),o[A].add(g),o[L].add(g),l[w].add(m),l[A].add(m),l[L].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let w=0,A=T.length;w<A;++w){const L=T[w],N=L.start,D=L.count;for(let O=N,H=Math.min(t.count,N+D);O<H;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new F,R=new F,b=new F,p=new F;function E(w){b.fromBufferAttribute(s,w),p.copy(b);const A=o[w];S.copy(A),S.sub(b.multiplyScalar(b.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),R.crossVectors(p,A);const N=R.dot(l[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,N)}for(let w=0,A=n.count;w<A;++w)c[w]&&E(w);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){const _=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,_=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[_++]=c[d++]}return new Pn(f,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ta=new F,hu=new F,fu=new kt;class ei{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ta.subVectors(n,e).cross(hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ta),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fu.getNormalMatrix(t),s=this.coplanarPoint(Ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let uu=0;class Ji extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=_s,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Bn=new F,Aa=new F,Vs=new F,Ws=new F;class _h{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Aa.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),Ws.copy(this.origin).sub(Aa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Vs),o=Ws.dot(this.direction),l=-Ws.dot(Vs),c=Ws.lengthSq(),h=Math.abs(1-a*a);let u,f,d,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Aa).addScaledVector(Vs,f),d}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,_=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,T=n.z-a.z,S=Math.abs(l),R=Math.abs(c),b=Math.abs(h);let p,E,w,A,L,N,D,O,H,X,B,J;if(S>=R&&S>=b?(w=l,N=u,H=_,J=m,l>=0?(p=c,E=h,A=f,L=d,D=x,O=g,X=v,B=T):(p=h,E=c,A=d,L=f,D=g,O=x,X=T,B=v)):R>=b?(w=c,N=f,H=x,J=v,c>=0?(p=h,E=l,A=d,L=u,D=g,O=_,X=T,B=m):(p=l,E=h,A=u,L=d,D=_,O=g,X=m,B=T)):(w=h,N=d,H=g,J=T,h>=0?(p=l,E=c,A=u,L=f,D=_,O=x,X=m,B=v):(p=c,E=l,A=f,L=u,D=x,O=_,X=v,B=m)),w===0)return null;const W=p/w,Q=E/w,dt=1/w,xt=A-W*N,Ft=L-Q*N,Y=D-W*H,at=O-Q*H,vt=X-W*J,ot=B-Q*J,nt=vt*at-ot*Y,At=xt*ot-Ft*vt,ee=Y*Ft-at*xt;if(s){if(nt<0||At<0||ee<0)return null}else if((nt<0||At<0||ee<0)&&(nt>0||At>0||ee>0))return null;const Rt=nt+At+ee;if(Rt===0)return null;const Vt=dt*(nt*N+At*H+ee*J);return(Rt>0?Vt<0:Vt>0)?null:this.at(Vt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class du extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ql=new ie,mi=new _h,Xs=new Zi,Yl=new F,qs=new F,Ys=new F,$s=new F,$l=new F,Kl=new F,Zl=new F,Ks=new zt,Zs=new zt,Js=new zt,Ra=new pe,Qs=new pe,Jl=new F,js=new F;class Ie extends $e{constructor(t=new ve,e=new du){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){Qs.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(Ra.fromBufferAttribute(a[c],e),o?Qs.addScaledVector(Ra,u):Qs.addScaledVector(Ra.sub(n),u))}n.add(Qs)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(Xs.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Xs,Yl)===null||mi.origin.distanceToSquared(Yl)>(t.far-t.near)**2))&&(ql.copy(r).invert(),mi.copy(t.ray).applyMatrix4(ql),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const g=f[_],m=a[g.materialIndex],v=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,R=T;S<R;S+=3){const b=o.getX(S),p=o.getX(S+1),E=o.getX(S+2);s=tr(this,m,t,n,c,h,u,b,p,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=_,m=x;g<m;g+=3){const v=o.getX(g),T=o.getX(g+1),S=o.getX(g+2);s=tr(this,a,t,n,c,h,u,v,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const g=f[_],m=a[g.materialIndex],v=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,R=T;S<R;S+=3){const b=S,p=S+1,E=S+2;s=tr(this,m,t,n,c,h,u,b,p,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=_,m=x;g<m;g+=3){const v=g,T=g+1,S=g+2;s=tr(this,a,t,n,c,h,u,v,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function pu(i,t,e,n,s,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===yi,o),l===null)return null;js.copy(o),js.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(js);return c<e.near||c>e.far?null:{distance:c,point:js.clone(),object:i}}function tr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,qs),i.getVertexAttribute("position",l,Ys),i.getVertexAttribute("position",c,$s);const h=pu(i,t,e,n,qs,Ys,$s,Jl);if(h){const u=new F;si.getBarycoord(Jl,qs,Ys,$s,u),s&&(i.getVertexAttribute("uv",o,Ks),i.getVertexAttribute("uv",l,Zs),i.getVertexAttribute("uv",c,Js),h.uv=new zt().addScaledVector(Ks,u.x).addScaledVector(Zs,u.y).addScaledVector(Js,u.z)),r&&(i.getVertexAttribute("uv1",o,Ks),i.getVertexAttribute("uv1",l,Zs),i.getVertexAttribute("uv1",c,Js),h.uv1=new zt().addScaledVector(Ks,u.x).addScaledVector(Zs,u.y).addScaledVector(Js,u.z)),a&&(i.getVertexAttribute("normal",o,$l),i.getVertexAttribute("normal",l,Kl),i.getVertexAttribute("normal",c,Zl),h.normal=new F().addScaledVector($l,u.x).addScaledVector(Kl,u.y).addScaledVector(Zl,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};si.getNormal(qs,Ys,$s,f.normal),h.face=f,h.barycoord=u}return h}class xh extends Ve{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ge,h=ge,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Io extends Pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new ie,Ql=new ie,er=[],jl=new Ai,mu=new ie,os=new Ie,ls=new Zi;class gu extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),jl.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ls.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(n),t.ray.intersectsSphere(ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),Ql.multiplyMatrices(n,Bi),os.matrixWorld=Ql,os.raycast(t,er);for(let a=0,o=er.length;a<o;a++){const l=er[a];l.instanceId=r,l.object=this,e.push(l)}er.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xh(new Float32Array(s*this.count),s,this.count,Ko,ln));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const gi=new Zi,_u=new zt(.5,.5),nr=new F;class bs{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],x=r[9],g=r[10],m=r[11],v=r[12],T=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,m-_,R-v).normalize(),s[1].setComponents(c+a,d+h,m+_,R+v).normalize(),s[2].setComponents(c+o,d+u,m+x,R+T).normalize(),s[3].setComponents(c-o,d-u,m-x,R-T).normalize(),n)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,d-f,m-g,R-S).normalize();else if(s[4].setComponents(c-l,d-f,m-g,R-S).normalize(),e===xn)s[5].setComponents(c+l,d+f,m+g,R+S).normalize();else if(e===ys)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);const e=_u.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tc=new ie;class nl{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new nl().copy(this)}}class xu extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ec=new ie,No=new _h,ir=new Zi,sr=new F;class vh extends $e{constructor(t=new ve,e=new xu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,t.ray.intersectsSphere(ir)===!1)return;ec.copy(s).invert(),No.copy(t.ray).applyMatrix4(ec);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,x=d;_<x;_++){const g=c.getX(_);sr.fromBufferAttribute(u,g),nc(sr,g,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=f,x=d;_<x;_++)sr.fromBufferAttribute(u,_),nc(sr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function nc(i,t,e,n,s,r,a){const o=No.distanceSqToPoint(i);if(o<e){const l=new F;No.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Mh extends Ve{constructor(t=[],e=ai,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qi extends Ve{constructor(t,e,n=Ln,s,r,a,o=ge,l=ge,c,h=Yn,u=1){if(h!==Yn&&h!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Sh extends qi{constructor(t,e=Ln,n=ai,s,r,a=ge,o=ge,l,c=Yn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class yh extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qi extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function _(x,g,m,v,T,S,R,b,p,E,w){const A=S/p,L=R/E,N=S/2,D=R/2,O=b/2,H=p+1,X=E+1;let B=0,J=0;const W=new F;for(let Q=0;Q<X;Q++){const dt=Q*L-D;for(let xt=0;xt<H;xt++){const Ft=xt*A-N;W[x]=Ft*v,W[g]=dt*T,W[m]=O,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(xt/p),u.push(1-Q/E),B+=1}}for(let Q=0;Q<E;Q++)for(let dt=0;dt<p;dt++){const xt=f+dt+H*Q,Ft=f+dt+H*(Q+1),Y=f+(dt+1)+H*(Q+1),at=f+(dt+1)+H*Q;l.push(xt,Ft,at),l.push(Ft,Y,at),J+=6}o.addGroup(d,J,w),d+=J,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Wr extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let _=0;const x=[],g=n/2;let m=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function v(){const S=new F,R=new F;let b=0;const p=(e-t)/n;for(let E=0;E<=r;E++){const w=[],A=E/r,L=A*(e-t)+t;for(let N=0;N<=s;N++){const D=N/s,O=D*l+o,H=Math.sin(O),X=Math.cos(O);R.x=L*H,R.y=-A*n+g,R.z=L*X,u.push(R.x,R.y,R.z),S.set(H,p,X).normalize(),f.push(S.x,S.y,S.z),d.push(D,1-A),w.push(_++)}x.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){const A=x[w][E],L=x[w+1][E],N=x[w+1][E+1],D=x[w][E+1];(t>0||w!==0)&&(h.push(A,L,D),b+=3),(e>0||w!==r-1)&&(h.push(L,N,D),b+=3)}c.addGroup(m,b,0),m+=b}function T(S){const R=_,b=new zt,p=new F;let E=0;const w=S===!0?t:e,A=S===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),_++;const L=_;for(let N=0;N<=s;N++){const O=N/s*l+o,H=Math.cos(O),X=Math.sin(O);p.x=w*X,p.y=g*A,p.z=w*H,u.push(p.x,p.y,p.z),f.push(0,A,0),b.x=H*.5+.5,b.y=X*.5*A+.5,d.push(b.x,b.y),_++}for(let N=0;N<s;N++){const D=R+N,O=L+N;S===!0?h.push(O,O+1,D):h.push(O+1,O,D),E+=3}c.addGroup(m,E,S===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xr extends Wr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qr extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const T=new F,S=new F,R=new F;for(let b=0;b<e.length;b+=3)d(e[b+0],T),d(e[b+1],S),d(e[b+2],R),l(T,S,R,v)}function l(v,T,S,R){const b=R+1,p=[];for(let E=0;E<=b;E++){p[E]=[];const w=v.clone().lerp(S,E/b),A=T.clone().lerp(S,E/b),L=b-E;for(let N=0;N<=L;N++)N===0&&E===b?p[E][N]=w:p[E][N]=w.clone().lerp(A,N/L)}for(let E=0;E<b;E++)for(let w=0;w<2*(b-E)-1;w++){const A=Math.floor(w/2);w%2===0?(f(p[E][A+1]),f(p[E+1][A]),f(p[E][A])):(f(p[E][A+1]),f(p[E+1][A+1]),f(p[E+1][A]))}}function c(v){const T=new F;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(v),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){const v=new F;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];const S=g(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;a.push(S,1-R)}_(),u()}function u(){for(let v=0;v<a.length;v+=6){const T=a[v+0],S=a[v+2],R=a[v+4],b=Math.max(T,S,R),p=Math.min(T,S,R);b>.9&&p<.1&&(T<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,T){const S=v*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function _(){const v=new F,T=new F,S=new F,R=new F,b=new zt,p=new zt,E=new zt;for(let w=0,A=0;w<r.length;w+=9,A+=6){v.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),b.set(a[A+0],a[A+1]),p.set(a[A+2],a[A+3]),E.set(a[A+4],a[A+5]),R.copy(v).add(T).add(S).divideScalar(3);const L=g(R);x(b,A+0,v,L),x(p,A+2,T,L),x(E,A+4,S,L)}}function x(v,T,S,R){R<0&&v.x===1&&(a[T]=v.x-1),S.x===0&&S.z===0&&(a[T]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.vertices,t.indices,t.radius,t.detail)}}class il extends qr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new il(t.radius,t.detail)}}class sl extends ve{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,f=new zt,d=new F,_=new F,x=new F;let g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(_)}for(let v=0;v<=e;v++){const T=n+v*h*s,S=Math.sin(T),R=Math.cos(T);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*S,u.y=t[b].y,u.z=t[b].x*R,a.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),o.push(f.x,f.y);const p=l[3*b+0]*S,E=l[3*b+1],w=l[3*b+0]*R;c.push(p,E,w)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){const S=T+v*t.length,R=S,b=S+t.length,p=S+t.length+1,E=S+1;r.push(R,b,E),r.push(p,E,b)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sl(t.points,t.segments,t.phiStart,t.phiLength)}}class Yr extends qr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yr(t.radius,t.detail)}}class ji extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],_=[],x=[],g=[];for(let m=0;m<h;m++){const v=m*f-a;for(let T=0;T<c;T++){const S=T*u-r;_.push(S,-v,0),x.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const T=v+c*m,S=v+c*(m+1),R=v+1+c*(m+1),b=v+1+c*m;d.push(T,S,b),d.push(S,R,b)}this.setIndex(d),this.setAttribute("position",new qt(_,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.width,t.height,t.widthSegments,t.heightSegments)}}class Cs extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,f=new F,d=[],_=[],x=[],g=[];for(let m=0;m<=n;m++){const v=[],T=m/n,S=a+T*o,R=t*Math.cos(S),b=Math.sqrt(t*t-R*R);let p=0;m===0&&a===0?p=.5/e:m===n&&l===Math.PI&&(p=-.5/e);for(let E=0;E<=e;E++){const w=E/e,A=s+w*r;u.x=-b*Math.cos(A),u.y=R,u.z=b*Math.sin(A),_.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(w+p,1-T),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const T=h[m][v+1],S=h[m][v],R=h[m+1][v],b=h[m+1][v+1];(m!==0||a>0)&&d.push(T,S,b),(m!==n-1||l<Math.PI)&&d.push(S,R,b)}this.setIndex(d),this.setAttribute("position",new qt(_,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rl extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new F,d=new F,_=new F;for(let x=0;x<=n;x++){const g=a+x/n*o;for(let m=0;m<=s;m++){const v=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){const m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,T=(s+1)*(x-1)+g,S=(s+1)*x+g;l.push(m,v,S),l.push(v,T,S)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Yi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ic(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ic(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=Yi(i[e]);for(const s in n)t[s]=n[s]}return t}function ic(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Mu={clone:Yi,merge:Ge};var Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xe extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=vu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class bu extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Eu extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wu extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tu extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Eh extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class sc extends Eh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ca=new ie,rc=new F,ac=new F;class Au{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(rc),ac.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ac),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ca,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const rr=new F,ar=new li,yn=new F;class wh extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rr,ar,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(rr,ar,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ti=new F,oc=new zt,lc=new zt;class on extends wh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,oc,lc),e.subVectors(lc,oc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Th extends wh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ru extends Au{constructor(){super(new Th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pa extends Eh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const zi=-90,ki=1;class al extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(zi,ki,t,e);s.layers=this.layers,this.add(s);const r=new on(zi,ki,t,e);r.layers=this.layers,this.add(r);const a=new on(zi,ki,t,e);a.layers=this.layers,this.add(a);const o=new on(zi,ki,t,e);o.layers=this.layers,this.add(o);const l=new on(zi,ki,t,e);l.layers=this.layers,this.add(l);const c=new on(zi,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Cu extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function cc(i,t,e,n){const s=Pu(n);switch(e){case ah:return i*t;case Ko:return i*t/s.components*s.byteLength;case Zo:return i*t/s.components*s.byteLength;case Ei:return i*t*2/s.components*s.byteLength;case Jo:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case Qo:return i*t*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:case no:return Math.max(i,16)*Math.max(t,8)/4;case ja:case eo:return Math.max(i,8)*Math.max(t,8)/2;case io:case so:case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case Ar:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eo:case wo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pu(i){switch(i){case Qe:case nh:return{byteLength:1,components:1};case Ss:case ih:case Dn:return{byteLength:2,components:1};case Yo:case $o:return{byteLength:2,components:4};case Ln:case qo:case ln:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);function Ah(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lu(i){const t=new WeakMap;function e(l,c){const h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){const u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let _=1;_<f.length;_++){const x=f[d],g=f[_];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let _=0,x=f.length;_<x;_++){const g=f[_];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iu=`#ifdef USE_ALPHAHASH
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
#endif`,Nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ou=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bu=`#ifdef USE_AOMAP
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
#endif`,zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ku=`#ifdef USE_BATCHING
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
#endif`,Gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xu=`#ifdef USE_IRIDESCENCE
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
#endif`,qu=`#ifdef USE_BUMPMAP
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ed=`#define PI 3.141592653589793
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
} // validated`,nd=`vec3 transformedNormal = objectNormal;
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
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,od="gl_FragColor = linearToOutputTexel( gl_FragColor );",ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xd=`#ifdef USE_GRADIENTMAP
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
}`,vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bd=`#ifdef USE_ANISOTROPY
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
#endif`,Ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Td=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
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
#endif`,Cd=`uniform sampler2D dfgLUT;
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
}`,Pd=`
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Id=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Nd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ud=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gd=`#if defined( USE_POINTS_UV )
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
#endif`,Hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xd=`#if defined( USE_MORPHCOLORS )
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
#endif`,qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`#ifdef USE_MORPHTARGETS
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
#endif`,$d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform float backgroundBlurriness;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Zp=`#define MATCAP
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
}`,Jp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Du,alphahash_pars_fragment:Iu,alphamap_fragment:Nu,alphamap_pars_fragment:Uu,alphatest_fragment:Fu,alphatest_pars_fragment:Ou,aomap_fragment:Bu,aomap_pars_fragment:zu,batching_pars_vertex:ku,batching_vertex:Gu,begin_vertex:Hu,beginnormal_vertex:Vu,bsdfs:Wu,iridescence_fragment:Xu,bumpmap_pars_fragment:qu,clipping_planes_fragment:Yu,clipping_planes_pars_fragment:$u,clipping_planes_pars_vertex:Ku,clipping_planes_vertex:Zu,color_fragment:Ju,color_pars_fragment:Qu,color_pars_vertex:ju,color_vertex:td,common:ed,defaultnormal_vertex:nd,displacementmap_pars_vertex:id,displacementmap_vertex:sd,emissivemap_fragment:rd,emissivemap_pars_fragment:ad,colorspace_fragment:od,colorspace_pars_fragment:ld,envmap_fragment:cd,envmap_common_pars_fragment:hd,envmap_pars_fragment:fd,envmap_pars_vertex:ud,envmap_physical_pars_fragment:bd,envmap_vertex:dd,fog_vertex:pd,fog_pars_vertex:md,fog_fragment:gd,fog_pars_fragment:_d,gradientmap_pars_fragment:xd,lightmap_pars_fragment:vd,lights_lambert_fragment:Md,lights_lambert_pars_fragment:Sd,lights_pars_begin:yd,lights_toon_fragment:Ed,lights_toon_pars_fragment:wd,lights_phong_fragment:Td,lights_phong_pars_fragment:Ad,lights_physical_fragment:Rd,lights_physical_pars_fragment:Cd,lights_fragment_begin:Pd,lights_fragment_maps:Ld,lights_fragment_end:Dd,lightprobes_pars_fragment:Id,logdepthbuf_fragment:Nd,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Fd,logdepthbuf_vertex:Od,map_fragment:Bd,map_pars_fragment:zd,map_particle_fragment:kd,map_particle_pars_fragment:Gd,metalnessmap_fragment:Hd,metalnessmap_pars_fragment:Vd,morphinstance_vertex:Wd,morphcolor_vertex:Xd,morphnormal_vertex:qd,morphtarget_pars_vertex:Yd,morphtarget_vertex:$d,normal_fragment_begin:Kd,normal_fragment_maps:Zd,normal_pars_fragment:Jd,normal_pars_vertex:Qd,normal_vertex:jd,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:ap,premultiplied_alpha_fragment:op,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:up,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:_p,skinning_pars_vertex:xp,skinning_vertex:vp,skinnormal_vertex:Mp,specularmap_fragment:Sp,specularmap_pars_fragment:yp,tonemapping_fragment:bp,tonemapping_pars_fragment:Ep,transmission_fragment:wp,transmission_pars_fragment:Tp,uv_pars_fragment:Ap,uv_pars_vertex:Rp,uv_vertex:Cp,worldpos_vertex:Pp,background_vert:Lp,background_frag:Dp,backgroundCube_vert:Ip,backgroundCube_frag:Np,cube_vert:Up,cube_frag:Fp,depth_vert:Op,depth_frag:Bp,distance_vert:zp,distance_frag:kp,equirect_vert:Gp,equirect_frag:Hp,linedashed_vert:Vp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:$p,meshmatcap_vert:Kp,meshmatcap_frag:Zp,meshnormal_vert:Jp,meshnormal_frag:Qp,meshphong_vert:jp,meshphong_frag:t0,meshphysical_vert:e0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0};class ol extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Hi});r.uniforms.tEquirect.value=e;const a=new Ie(s,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Ye),new al(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Rh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new al(1,10,null),this._boxMesh=new Ie(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ai||t.mapping===bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=fc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Dr(i,t,e){return new ol(i,{minFilter:Wi,generateMipmaps:t,type:Dn,colorSpace:Cr,depthBuffer:e})}function ts(i,t,e){return new Xe({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:He,blending:Hi,depthTest:!1,depthWrite:!1})}function hc(i){return ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fc(i){return ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const f0=256,uc=256,u0=512;class d0{constructor(t){this._cubeMapGenerator=new Rh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Do(6/r),16),f0),o=Math.min(2*a,uc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dr(a,!1,!1),n.texture.minFilter=Ye);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p0());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===ai||t.mapping===bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Do(s),uc),u0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function p0(){return ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const gt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ge([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ge([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ge([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ge([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ge([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ge([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ge([gt.points,gt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ge([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ge([gt.common,gt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ge([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ge([gt.sprite,gt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Ge([gt.common,gt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Ge([gt.lights,gt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Tn.physical={uniforms:Ge([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const or={r:0,b:0,g:0},m0=new ie,Ch=new kt;Ch.set(-1,0,0,0,1,0,0,0,1);function g0(i,t,e,n,s,r){const a=new Ut(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,_=null;function x(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){const p=b.mapping;(p===ai||p===bi||p===ur||p===dr)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(R):b=t.get(b)}return b}function g(R){const b=R.background;let p=d.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(R,p));const E=R.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==E){const w=b.image;if(!(w&&(b.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;_===null&&(_=new d0(i)),p.renderTarget=_.fromTexture(b,E,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function m(R){let b=!1;const p=x(R);p===null?T(a,o):p&&p.isColor&&(T(p,1),b=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,b){const p=x(b);p&&p.isCubeTexture?(c===void 0&&(c=new Ie(new Qi(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Yi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ch),c.material.toneMapped=Zt.getTransfer(p.colorSpace)!==ne,(h!==p||u!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ie(new ji(2,2),new Xe({name:"BackgroundMaterial",uniforms:Yi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(p.colorSpace)!==ne,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,b){R.getRGB(or,bh(i)),e.buffers.color.setClear(or.r,or.g,or.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:m,addToRenderList:v,dispose:S}}function _0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(L,N,D,O,H){let X=!1;const B=u(L,O,D,N);r!==B&&(r=B,c(r.object)),X=d(L,O,D,H),X&&_(L,O,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(L,N,D,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,N,D,O){const H=O.wireframe===!0;let X=n[N.id];X===void 0&&(X={},n[N.id]=X);const B=L.isInstancedMesh===!0?L.id:0;let J=X[B];J===void 0&&(J={},X[B]=J);let W=J[D.id];W===void 0&&(W={},J[D.id]=W);let Q=W[H];return Q===void 0&&(Q=f(l()),W[H]=Q),Q}function f(L){const N=[],D=[],O=[];for(let H=0;H<e;H++)N[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,N,D,O){const H=r.attributes,X=N.attributes;let B=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){const dt=H[W];let xt=X[W];if(xt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(xt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(xt=L.instanceColor)),dt===void 0||dt.attribute!==xt||xt&&dt.data!==xt.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function _(L,N,D,O){const H={},X=N.attributes;let B=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){let dt=X[W];dt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor));const xt={};xt.attribute=dt,dt&&dt.data&&(xt.data=dt.data),H[W]=xt,B++}r.attributes=H,r.attributesNum=B,r.index=O}function x(){const L=r.newAttributes;for(let N=0,D=L.length;N<D;N++)L[N]=0}function g(L){m(L,0)}function m(L,N){const D=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;D[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),H[L]!==N&&(i.vertexAttribDivisor(L,N),H[L]=N)}function v(){const L=r.newAttributes,N=r.enabledAttributes;for(let D=0,O=N.length;D<O;D++)N[D]!==L[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function T(L,N,D,O,H,X,B){B===!0?i.vertexAttribIPointer(L,N,D,H,X):i.vertexAttribPointer(L,N,D,O,H,X)}function S(L,N,D,O){x();const H=O.attributes,X=D.getAttributes(),B=N.defaultAttributeValues;for(const J in X){const W=X[J];if(W.location>=0){let Q=H[J];if(Q===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){const dt=Q.normalized,xt=Q.itemSize,Ft=t.get(Q);if(Ft===void 0)continue;const Y=Ft.buffer,at=Ft.type,vt=Ft.bytesPerElement,ot=at===i.INT||at===i.UNSIGNED_INT||Q.gpuType===qo;if(Q.isInterleavedBufferAttribute){const nt=Q.data,At=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,ee=Q.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)m(W.location+Rt,nt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Rt=0;Rt<W.locationSize;Rt++)T(W.location+Rt,xt/W.locationSize,at,dt,At*vt,(ee+xt/W.locationSize*Rt)*vt,ot)}else{if(Q.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)m(W.location+nt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let nt=0;nt<W.locationSize;nt++)g(W.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let nt=0;nt<W.locationSize;nt++)T(W.location+nt,xt/W.locationSize,at,dt,xt*vt,xt/W.locationSize*nt*vt,ot)}}else if(B!==void 0){const dt=B[J];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(W.location,dt);break;case 3:i.vertexAttrib3fv(W.location,dt);break;case 4:i.vertexAttrib4fv(W.location,dt);break;default:i.vertexAttrib1fv(W.location,dt)}}}}v()}function R(){w();for(const L in n){const N=n[L];for(const D in N){const O=N[D];for(const H in O){const X=O[H];for(const B in X)h(X[B].object),delete X[B];delete O[H]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;const N=n[L.id];for(const D in N){const O=N[D];for(const H in O){const X=O[H];for(const B in X)h(X[B].object),delete X[B];delete O[H]}}delete n[L.id]}function p(L){for(const N in n){const D=n[N];for(const O in D){const H=D[O];if(H[L.id]===void 0)continue;const X=H[L.id];for(const B in X)h(X[B].object),delete X[B];delete H[L.id]}}}function E(L){for(const N in n){const D=n[N],O=L.isInstancedMesh===!0?L.id:0,H=D[O];if(H!==void 0){for(const X in H){const B=H[X];for(const J in B)h(B[J].object),delete B[J];delete H[X]}delete D[O],Object.keys(D).length===0&&delete n[N]}}}function w(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function x0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Rn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const E=p===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Qe&&p!==ln&&!E&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:b}}function M0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ei,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const _=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{const v=r?0:n,T=v*4;let S=m.clippingState||null;l.value=S,S=h(_,f,T,d);for(let R=0;R!==T;++R)S[R]=e[R];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,_){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const m=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,S=d;T!==x;++T,S+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}const dc=256,S0=3,y0=20,Ph=256,Lh=16,b0=3,E0=new F,w0=new Ut;class Ir{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=E0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(w0));const g=new al(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dc,Do(t))}_fromTexture(t,e){t.mapping===ai||t.mapping===bi?this._setSize(t.image.length===0?dc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Dr(t,!1,!1),n=Math.log2(t)-S0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T0(),this._integrationMaterial=A0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lh);for(let a=0;a<=n;a++){const o=Ir.lodToRoughness(a,n);if(a>n-b0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Ph*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function T0(){return ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ph}u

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
	`)}function A0(){return ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lh}},`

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
	`)}function R0(){return ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y0}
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
	`)}function C0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===ur||d===dr)if(t.has(f)){const _=t.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const x=new ol(_.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,_=d===ur||d===dr,x=d===ai||d===bi;if(_||x){let g=e.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ir(i)),g=_?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return _&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ir(i)),g=_?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===ur?f.mapping=ai:d===dr&&(f.mapping=bi),f}function l(f){let d=0;const _=6;for(let x=0;x<_;x++)f[x]!==void 0&&d++;return d===_}function c(f){const d=f.target;d.removeEventListener("dispose",c);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function P0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function L0(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(_){const x=_.attributes;for(const g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(_){const x=_.index,g=_.attributes.position;let m=0;if(g===void 0)return;const v=x!==null?x.count:g.count-1,T=g.count>=65535?gh:mh,S=new T(Math.ceil(v/3)*6,1),R=S.array;if(x!==null){const p=x.array;m=x.version;for(let E=0,w=0;E<v;E+=3){const A=p[E+0],L=p[E+1],N=p[E+2];R[w++]=A,R[w++]=L,R[w++]=L,R[w++]=N,R[w++]=N,R[w++]=A}}else{m=g.version;for(let p=0,E=0;p<v;p+=3){const w=p+0,A=p+1,L=p+2;R[E++]=w,R[E++]=A,R[E++]=A,R[E++]=L,R[E++]=L,R[E++]=w}}S.version=m;const b=r.get(_);b&&t.remove(b),r.set(_,S)}function f(_){const x=r.get(_);if(x){const g=_.index;g!==null&&x.version<g.version&&u(_)}else u(_);return r.get(_)}function d(){for(const _ in s){const x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function D0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function I0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function N0(i,t,e){const n=new WeakMap,s=new pe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let T=0;d===!0&&(T=1),_===!0&&(T=2),x===!0&&(T=3);let S=o.attributes.position.count*T,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const b=new Float32Array(S*R*4*u),p=new uh(b,S,R,u);p.type=ln,p.needsUpdate=!0;const E=T*4;for(let A=0;A<u;A++){const L=g[A],N=m[A],D=v[A],O=S*R*4*A;for(let H=0;H<L.count;H++){const X=H*E;d===!0&&(s.fromBufferAttribute(L,H),b[O+X+0]=s.x,b[O+X+1]=s.y,b[O+X+2]=s.z,b[O+X+3]=0),_===!0&&(s.fromBufferAttribute(N,H),b[O+X+4]=s.x,b[O+X+5]=s.y,b[O+X+6]=s.z,b[O+X+7]=0),x===!0&&(s.fromBufferAttribute(D,H),b[O+X+8]=s.x,b[O+X+9]=s.y,b[O+X+10]=s.z,b[O+X+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new zt(S,R)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function U0(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const F0={[$c]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function O0(i,t,e,n,s,r){const a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ve;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));const u=new bu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ie(h,u),d=new Th(-1,1,1,-1,0,1);let _=null,x=null,g=!1,m,v=null,T=[],S=!1,R=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),l!==null&&l.setSize(b,p);for(let E=0;E<T.length;E++){const w=T[E];w.setSize&&w.setSize(b,p)}},this.setEffects=function(b){T=b,S=T.length>0&&T[0].isRenderPass===!0;const p=a.width,E=a.height;T.length>0&&o===null&&(o=new Cn(p,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(p,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&T.some(A=>A.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new qi(p,E),r===!0&&(c.format=Gn,c.type=Xi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let A=0;A<T.length;A++){const L=T[A];L.setSize&&L.setSize(p,E),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,p){if(g||b.toneMapping===Wn&&T.length===0)return!1;if(v=p,p!==null){const E=p.width,w=p.height;(a.width!==E||a.height!==w)&&this.setSize(E,w)}return S===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Wn,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=m,g=!0;const p=performance.now(),E=(p-R)/1e3;R=p;let w=a,A=o;for(let L=0;L<T.length;L++){const N=T[L];N.enabled!==!1&&(N.render(b,A,w,E),N.needsSwap!==!1&&(w=A,A=A===o?l:o))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,u.defines={},Zt.getTransfer(_)===ne&&(u.defines.SRGB_TRANSFER="");const L=F0[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,b.setRenderTarget(v),b.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Dh=new Ve,Ih=new qi(1,1),Nh=new Sh(1),Uh=new uh,Fh=new Qf,Oh=new Mh,pc=[],mc=[],gc=new Float32Array(16),_c=new Float32Array(9),xc=new Float32Array(4);function es(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=pc[s];if(r===void 0&&(r=new Float32Array(s),pc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $r(i,t){let e=mc[t];e===void 0&&(e=new Int32Array(t),mc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function G0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function H0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;xc.set(n),i.uniformMatrix2fv(this.addr,!1,xc),Ae(e,n)}}function V0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;_c.set(n),i.uniformMatrix3fv(this.addr,!1,_c),Ae(e,n)}}function W0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;gc.set(n),i.uniformMatrix4fv(this.addr,!1,gc),Ae(e,n)}}function X0(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function K0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function Kr(i){return i.version===0&&(i.compareFunction=hh,i.needsUpdate=!0),i}function j0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kr(Ih):r=Dh,e.setTexture2D(t||r,s)}function tm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fh,s)}function em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kr(Nh):r=Oh,e.setTextureCube(t||r,s)}function nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uh,s)}function im(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return k0;case 35666:return G0;case 35674:return H0;case 35675:return V0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return Z0;case 36295:return J0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return nm}}function sm(i,t){i.uniform1fv(this.addr,t)}function rm(i,t){const e=es(t,this.size,2);i.uniform2fv(this.addr,e)}function am(i,t){const e=es(t,this.size,3);i.uniform3fv(this.addr,e)}function om(i,t){const e=es(t,this.size,4);i.uniform4fv(this.addr,e)}function lm(i,t){const e=es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cm(i,t){const e=es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hm(i,t){const e=es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fm(i,t){i.uniform1iv(this.addr,t)}function um(i,t){i.uniform2iv(this.addr,t)}function dm(i,t){i.uniform3iv(this.addr,t)}function pm(i,t){i.uniform4iv(this.addr,t)}function mm(i,t){i.uniform1uiv(this.addr,t)}function gm(i,t){i.uniform2uiv(this.addr,t)}function _m(i,t){i.uniform3uiv(this.addr,t)}function xm(i,t){i.uniform4uiv(this.addr,t)}function vm(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kr(Ih):a=Dh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Mm(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fh,r[a])}function Sm(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kr(Nh):a=Oh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ym(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Uh,r[a])}function bm(i){switch(i){case 5126:return sm;case 35664:return rm;case 35665:return am;case 35666:return om;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return fm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return ym}}class Em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=im(e.type)}}class wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bm(e.type)}}class Tm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const La=/(\w+)(\])?(\[|\.)?/g;function vc(i,t){i.seq.push(t),i.map[t.id]=t}function Am(i,t,e){const n=i.name,s=n.length;for(La.lastIndex=0;;){const r=La.exec(n),a=La.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vc(e,c===void 0?new Em(o,i,t):new wm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Tm(o),vc(e,u)),e=u}}}class xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Am(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Mc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Rm=37297;let Cm=0;function Pm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Sc=new kt;function Lm(i){Zt._getMatrix(Sc,Zt.workingColorSpace,i);const t=`mat3( ${Sc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Pm(i.getShaderSource(t),o)}else return r}function Dm(i,t){const e=Lm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Im={[$c]:"Linear",[Kc]:"Reinhard",[Zc]:"Cineon",[Jc]:"ACESFilmic",[jc]:"AgX",[th]:"Neutral",[Qc]:"Custom"};function Nm(i,t){const e=Im[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const lr=new F;function Um(){Zt.getLuminanceCoefficients(lr);const i=lr.x.toFixed(4),t=lr.y.toFixed(4),e=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function Om(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function us(i){return i!==""}function bc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ec(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(i){return i.replace(zm,km)}function km(i,t){const e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uo(e)}const Gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(i){return i.replace(Gm,Hm)}function Hm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Vm={[gs]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function Wm(i){return Vm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Xm={[bi]:"ENVMAP_MODE_REFRACTION"};function qm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ym={[Xo]:"ENVMAP_BLENDING_MULTIPLY",[Rf]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function $m(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ym[i.combine]||"ENVMAP_BLENDING_NONE"}function Km(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Wm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qm(e),u=$m(e),f=Fm(e),d=Om(r),_=s.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(us).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(us).join(`
`),g.length>0&&(g+=`
`)):(x=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),g=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?Nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Dm("linearToOutputTexel",e.outputColorSpace),Um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(us).join(`
`)),a=Uo(a),a=bc(a,e),a=Ec(a,e),o=Uo(o),o=bc(o,e),o=Ec(o,e),a=wc(a),o=wc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+x+a,T=m+g+o,S=Mc(s,s.VERTEX_SHADER,v),R=Mc(s,s.FRAGMENT_SHADER,T);s.attachShader(_,S),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(A){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(R)||"",O=L.trim(),H=N.trim(),X=D.trim();let B=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,R);else{const W=yc(s,S,"vertex"),Q=yc(s,R,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+Q)}else O!==""?Bt("WebGLProgram: Program Info Log:",O):(H===""||X==="")&&(J=!1);J&&(A.diagnostics={runnable:B,programLog:O,vertexShader:{log:H,prefix:x},fragmentShader:{log:X,prefix:g}})}s.deleteShader(S),s.deleteShader(R),p=new xr(s,_),E=Bm(s,_)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Rm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=R,this}let Zm=0;class Jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Qm(t),e.set(t,n)),n}}class Qm{constructor(t){this.id=Zm++,this.code=t,this.usedTimes=0}}function jm(i){return i===Ei||i===Ar||i===Rr}function tg(i,t,e,n,s,r){const a=new dh,o=new Jm,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,E,w,A,L,N){const D=A.fog,O=L.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=t.get(p.envMap||H,X),J=f[p.type];let W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Bt("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));const Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,dt=Q!==void 0?Q.length:0;let xt=0;O.morphAttributes.position!==void 0&&(xt=1),O.morphAttributes.normal!==void 0&&(xt=2),O.morphAttributes.color!==void 0&&(xt=3);let Ft,Y,at,vt;if(J){const mt=Tn[J];Ft=mt.vertexShader,Y=mt.fragmentShader}else{Ft=p.vertexShader,Y=p.fragmentShader;const mt=o.getVertexShaderStage(p),Wt=o.getFragmentShaderStage(p);o.update(p,mt,Wt),at=mt.id,vt=Wt.id}const ot=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),At=L.isInstancedMesh===!0,ee=L.isBatchedMesh===!0,Rt=!!p.map,Vt=!!p.matcap,Jt=!!B,Et=Jt&&B.isPMREMTexture===!0,ae=!!p.aoMap,he=!!p.lightMap,je=!!p.bumpMap&&p.wireframe===!1,fe=!!p.normalMap,hn=!!p.displacementMap,Ue=!!p.emissiveMap,Ke=!!p.metalnessMap,tn=!!p.roughnessMap,en=p.anisotropy>0,U=p.clearcoat>0,nn=p.diffuseRoughness>0,ue=p.dispersion>0,de=p.retroreflectivity>0,lt=p.iridescence>0,be=p.sheen>0,Dt=p.transmission>0,Ot=en&&!!p.anisotropyMap,C=U&&!!p.clearcoatMap,M=U&&!!p.clearcoatNormalMap,z=U&&!!p.clearcoatRoughnessMap,j=nn&&!!p.diffuseRoughnessMap,Z=lt&&!!p.iridescenceMap,st=lt&&!!p.iridescenceThicknessMap,ct=be&&!!p.sheenColorMap,$=be&&!!p.sheenRoughnessMap,K=!!p.specularMap,rt=!!p.specularColorMap,St=!!p.specularIntensityMap,P=Dt&&!!p.transmissionMap,q=Dt&&!!p.thicknessMap,tt=!!p.gradientMap,it=!!p.alphaMap,ut=p.alphaTest>0,pt=!!p.alphaHash,It=!!p.extensions;let et=Wn;p.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(et=i.toneMapping);const Ht=Et?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Tt={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:Ft,fragmentShader:Y,defines:p.defines,customVertexShaderID:at,customFragmentShaderID:vt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:ee,batchingColor:ee&&L._colorsTexture!==null,instancing:At,instancingColor:At&&L.instanceColor!==null,instancingMorph:At&&L.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Rt,matcap:Vt,envMap:Jt,envMapMode:Jt&&B.mapping,envMapPMREM:Et,envMapMaxLod:Et?Ht.length-1:null,envMapSize:Et?Ht[0].width:null,aoMap:ae,lightMap:he,bumpMap:je,normalMap:fe,displacementMap:hn,emissiveMap:Ue,normalMapObjectSpace:fe&&p.normalMapType===Df,normalMapTangentSpace:fe&&p.normalMapType===Po,packedNormalMap:fe&&p.normalMapType===Po&&jm(p.normalMap.format),metalnessMap:Ke,roughnessMap:tn,anisotropy:en,anisotropyMap:Ot,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:nn,diffuseRoughnessMap:j,dispersion:ue,retroreflection:de,iridescence:lt,iridescenceMap:Z,iridescenceThicknessMap:st,sheen:be,sheenColorMap:ct,sheenRoughnessMap:$,specularMap:K,specularColorMap:rt,specularIntensityMap:St,transmission:Dt,transmissionMap:P,thicknessMap:q,gradientMap:tt,opaque:p.transparent===!1&&p.blending===_s&&p.alphaToCoverage===!1,alphaMap:it,alphaTest:ut,alphaHash:pt,combine:p.combine,mapUv:Rt&&d(p.map.channel),aoMapUv:ae&&d(p.aoMap.channel),lightMapUv:he&&d(p.lightMap.channel),bumpMapUv:je&&d(p.bumpMap.channel),normalMapUv:fe&&d(p.normalMap.channel),displacementMapUv:hn&&d(p.displacementMap.channel),emissiveMapUv:Ue&&d(p.emissiveMap.channel),metalnessMapUv:Ke&&d(p.metalnessMap.channel),roughnessMapUv:tn&&d(p.roughnessMap.channel),anisotropyMapUv:Ot&&d(p.anisotropyMap.channel),clearcoatMapUv:C&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(p.sheenRoughnessMap.channel),specularMapUv:K&&d(p.specularMap.channel),specularColorMapUv:rt&&d(p.specularColorMap.channel),specularIntensityMapUv:St&&d(p.specularIntensityMap.channel),transmissionMapUv:P&&d(p.transmissionMap.channel),thicknessMapUv:q&&d(p.thicknessMap.channel),alphaMapUv:it&&d(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(fe||en),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Rt||it),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&fe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:xt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Rt&&p.map.isVideoTexture===!0&&Zt.getTransfer(p.map.colorSpace)===ne,decodeVideoTextureEmissive:Ue&&p.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(p.emissiveMap.colorSpace)===ne,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===An,flipSided:p.side===He,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:It&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&p.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function x(p){const E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(const w in p.defines)E.push(w),E.push(p.defines[w]);return p.isRawShaderMaterial===!1&&(g(E,p),m(E,p)),E.push(p.customProgramCacheKey),E.join()}function g(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function m(p,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){const E=f[p.type];let w;if(E){const A=Tn[E];w=Mu.clone(A.uniforms)}else w=p.uniforms;return w}function T(p,E){let w=h.get(E);return w!==void 0?++w.usedTimes:(w=new Km(i,E,p,s),c.push(w),h.set(E,w)),w}function S(p){if(--p.usedTimes===0){const E=c.indexOf(p);c[E]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:b}}function eg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ac(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,x,g,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=_,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,d,_,x,g,m,v){v.reversedDepth===!0&&(g=-g);const T=o(f,d,_,x,g,m);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):e.push(T)}function c(f,d,_,x,g,m){const v=o(f,d,_,x,g,m);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||ng),n.length>1&&n.sort(d||Ac),s.length>1&&s.sort(d||Ac)}function u(){for(let f=t,d=i.length;f<d;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ig(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Rc,i.set(n,[a])):s>=r.length?(a=new Rc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function sg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ut};break;case"SpotLight":e={position:new F,direction:new F,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ag=0;function og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lg(i){const t=new sg,e=rg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ie,a=new ie;function o(c){let h=0,u=0,f=0,d=0,_=0,x=0,g=0,m=0,v=0,T=0,S=0,R=0,b=0,p=0,E=0,w=0;c.sort(og);for(let L=0,N=c.length;L<N;L++){const D=c[L],O=D.color,H=D.intensity,X=D.distance;let B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ei?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*H,u+=O.g*H,f+=O.b*H;else if(D.isSunLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=B;const dt=W.getViewportCount();for(let xt=0;xt<dt;xt++)n.sunShadowMatrix[x+xt]=W.getMatrix(xt),n.sunShadowCascade[x+xt]=W._cascadeData[xt];x+=dt,_++}n.sun[d]=J,d++}else if(D.isDirectionalLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=D.shadow.matrix,R++}n.directional[g]=J,g++}else if(D.isSpotLight){const J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(O).multiplyScalar(H),J.distance=X,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[v]=J;const W=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,W.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[v]=W.matrix,D.castShadow){const Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=B,p++}v++}else if(D.isRectAreaLight){const J=t.get(D);J.color.copy(O).multiplyScalar(H),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=J,T++}else if(D.isPointLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=J,m++}else if(D.isHemisphereLight){const J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(H),J.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[S]=J,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==S||A.numSunShadows!==_||A.numDirectionalShadows!==R||A.numPointShadows!==b||A.numSpotShadows!==p||A.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=m,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=S,A.numSunShadows=_,A.numDirectionalShadows=R,A.numPointShadows=b,A.numSpotShadows=p,A.numSpotMaps=E,n.version=ag++)}function l(c,h){let u=0,f=0,d=0,_=0,x=0,g=0;const m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){const S=c[v];if(S.isSunLight){const R=n.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),u++}else if(S.isDirectionalLight){const R=n.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),f++}else if(S.isSpotLight){const R=n.spot[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),_++}else if(S.isRectAreaLight){const R=n.rectArea[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const R=n.point[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const R=n.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Cc(i){const t=new lg(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Cc(i),t.set(s,[o])):r>=a.length?(o=new Cc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`,ug=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],dg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Pc=new ie,cs=new F,Da=new F;function pg(i,t,e){let n=new bs;const s=new zt,r=new zt,a=new pe,o=new wu,l=new Tu,c={},h=e.maxTextureSize,u={[yi]:He,[He]:yi,[An]:An},f=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:hg,fragmentShader:fg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new ve;_.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ie(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let m=this.type;this.render=function(b,p,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===cf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);const w=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Hi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=m!==this.type;D&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=b.length;O<H;O++){const X=b[O],B=X.shadow;if(B===void 0){Bt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===fs){if(X.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Cn(s.x,s.y,{format:Ei,type:Dn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new qi(s.x,s.y,ln),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Yn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ge,B.map.depthTexture.magFilter=ge}else X.isPointLight?(B.map=new ol(s.x),B.map.depthTexture=new Sh(s.x,Ln)):(B.map=new Cn(s.x,s.y),B.map.depthTexture=new qi(s.x,s.y,Ln)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Yn,this.type===gs?(B.map.depthTexture.compareFunction=W?ch:lh,B.map.depthTexture.minFilter=Ye,B.map.depthTexture.magFilter=Ye):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ge,B.map.depthTexture.magFilter=ge);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,E);const dt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let xt=0;xt<Q;xt++){const Ft=B.getCamera(xt);if(X.isPointLight){const Y=B.camera,at=B.matrix,vt=X.distance||Y.far;vt!==Y.far&&(Y.far=vt,Y.updateProjectionMatrix()),cs.setFromMatrixPosition(X.matrixWorld),Y.position.copy(cs),Da.copy(Y.position),Da.add(ug[xt]),Y.up.copy(dg[xt]),Y.lookAt(Da),Y.updateMatrixWorld(),at.makeTranslation(-cs.x,-cs.y,-cs.z),Pc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Pc,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(B.map),i.clear());const Y=B.getViewport(xt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}n=B.getFrustum(xt),S(p,E,Ft,X,dt,this.type)}B.isPointLightShadow!==!0&&this.type===fs&&v(B,E),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,A,L)};function v(b,p){const E=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Cn(s.x,s.y,{format:Ei,type:Dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,E,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,E,d,x,null)}function T(b,p,E,w){let A=null;const L=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=E.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const N=A.uuid,D=p.uuid;let O=c[N];O===void 0&&(O={},c[N]=O);let H=O[D];H===void 0&&(H=A.clone(),O[D]=H,p.addEventListener("dispose",R)),A=H}if(A.visible=p.visible,A.wireframe=p.wireframe,w===fs?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:u[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=i.properties.get(A);N.light=E}return A}function S(b,p,E,w,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===fs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const O=t.update(b),H=b.material;if(Array.isArray(H)){const X=O.groups;for(let B=0,J=X.length;B<J;B++){const W=X[B],Q=H[W.materialIndex];if(Q&&Q.visible){const dt=T(b,Q,w,L);b.onBeforeShadow(i,b,p,E,O,dt,W),i.renderBufferDirect(E,null,O,dt,b,W),b.onAfterShadow(i,b,p,E,O,dt,W)}}}else if(H.visible){const X=T(b,H,w,L);b.onBeforeShadow(i,b,p,E,O,X,null),i.renderBufferDirect(E,null,O,X,b,null),b.onAfterShadow(i,b,p,E,O,X,null)}}const D=b.children;for(let O=0,H=D.length;O<H;O++)S(D[O],p,E,w,A,L)}function R(b){b.target.removeEventListener("dispose",R);for(const E in c){const w=c[E],A=b.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function mg(i,t){function e(){let P=!1;const q=new pe;let tt=null;const it=new pe(0,0,0,0);return{setMask:function(ut){tt!==ut&&!P&&(i.colorMask(ut,ut,ut,ut),tt=ut)},setLocked:function(ut){P=ut},setClear:function(ut,pt,It,et,Ht){Ht===!0&&(ut*=et,pt*=et,It*=et),q.set(ut,pt,It,et),it.equals(q)===!1&&(i.clearColor(ut,pt,It,et),it.copy(q))},reset:function(){P=!1,tt=null,it.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,tt=null,it=null,ut=null;return{setReversed:function(pt){if(q!==pt){const It=t.get("EXT_clip_control");pt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),q=pt;const et=ut;ut=null,this.setClear(et)}},getReversed:function(){return q},setTest:function(pt){pt?nt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(pt){tt!==pt&&!P&&(i.depthMask(pt),tt=pt)},setFunc:function(pt){if(q&&(pt=Vf[pt]),it!==pt){switch(pt){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=pt}},setLocked:function(pt){P=pt},setClear:function(pt){ut!==pt&&(ut=pt,q&&(pt=1-pt),i.clearDepth(pt))},reset:function(){P=!1,tt=null,it=null,ut=null,q=!1}}}function s(){let P=!1,q=null,tt=null,it=null,ut=null,pt=null,It=null,et=null,Ht=null;return{setTest:function(Tt){P||(Tt?nt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Tt){q!==Tt&&!P&&(i.stencilMask(Tt),q=Tt)},setFunc:function(Tt,mt,Wt){(tt!==Tt||it!==mt||ut!==Wt)&&(i.stencilFunc(Tt,mt,Wt),tt=Tt,it=mt,ut=Wt)},setOp:function(Tt,mt,Wt){(pt!==Tt||It!==mt||et!==Wt)&&(i.stencilOp(Tt,mt,Wt),pt=Tt,It=mt,et=Wt)},setLocked:function(Tt){P=Tt},setClear:function(Tt){Ht!==Tt&&(i.clearStencil(Tt),Ht=Tt)},reset:function(){P=!1,q=null,tt=null,it=null,ut=null,pt=null,It=null,et=null,Ht=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,_=[],x=null,g=!1,m=null,v=null,T=null,S=null,R=null,b=null,p=null,E=new Ut(0,0,0),w=0,A=!1,L=null,N=null,D=null,O=null,H=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,J=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let Q=null,dt={};const xt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Y=new pe().fromArray(xt),at=new pe().fromArray(Ft);function vt(P,q,tt,it){const ut=new Uint8Array(4),pt=i.createTexture();i.bindTexture(P,pt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<tt;It++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(q+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return pt}const ot={};ot[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Ms),fe(!1),hn(Al),nt(i.CULL_FACE),he(Hi);function nt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function At(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ee(P,q){return P===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===q&&f[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),f[i.DRAW_FRAMEBUFFER]=q,f[i.READ_FRAMEBUFFER]=q,!0):f[P]===q?!1:(i.bindFramebuffer(P,q),f[P]=q,!0)}function Rt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),f[P]||null}function Vt(P,q){let tt=_,it=!1;if(P){tt=d.get(q),tt===void 0&&(tt=[],d.set(q,tt));const ut=P.textures;if(tt.length!==ut.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,It=ut.length;pt<It;pt++)tt[pt]=i.COLOR_ATTACHMENT0+pt;tt.length=ut.length,it=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,it=!0);it&&i.drawBuffers(tt)}function Jt(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const Et={[Gi]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};Et[df]=i.MIN,Et[pf]=i.MAX;const ae={[mf]:i.ZERO,[gf]:i.ONE,[_f]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[vf]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[Mf]:i.ONE_MINUS_DST_ALPHA,[Ef]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function he(P,q,tt,it,ut,pt,It,et,Ht,Tt){if(P===Hi){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(nt(i.BLEND),g=!0),P!==hf){if(P!==m||Tt!==A){if((v!==Gi||R!==Gi)&&(i.blendEquation(i.FUNC_ADD),v=Gi,R=Gi),Tt)switch(P){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tr:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",P);break}else switch(P){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rl:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",P);break}T=null,S=null,b=null,p=null,E.set(0,0,0),w=0,m=P,A=Tt}return}ut=ut||q,pt=pt||tt,It=It||it,(q!==v||ut!==R)&&(i.blendEquationSeparate(Et[q],Et[ut]),v=q,R=ut),(tt!==T||it!==S||pt!==b||It!==p)&&(i.blendFuncSeparate(ae[tt],ae[it],ae[pt],ae[It]),T=tt,S=it,b=pt,p=It),(et.equals(E)===!1||Ht!==w)&&(i.blendColor(et.r,et.g,et.b,Ht),E.copy(et),w=Ht),m=P,A=!1}function je(P,q){P.side===An?At(i.CULL_FACE):nt(i.CULL_FACE);let tt=P.side===He;q&&(tt=!tt),fe(tt),P.blending===_s&&P.transparent===!1?he(Hi):he(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const it=P.stencilWrite;o.setTest(it),it&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ke(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function hn(P){P!==of?(nt(i.CULL_FACE),P!==N&&(P===Al?i.cullFace(i.BACK):P===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),N=P}function Ue(P){P!==D&&(B&&i.lineWidth(P),D=P)}function Ke(P,q,tt){P?(nt(i.POLYGON_OFFSET_FILL),(O!==q||H!==tt)&&(O=q,H=tt,a.getReversed()&&(q=-q,tt=-tt),i.polygonOffset(q,tt))):At(i.POLYGON_OFFSET_FILL)}function tn(P){P?nt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function en(P){P===void 0&&(P=i.TEXTURE0+X-1),Q!==P&&(i.activeTexture(P),Q=P)}function U(P,q,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+X-1:tt=Q);let it=dt[tt];it===void 0&&(it={type:void 0,texture:void 0},dt[tt]=it),(it.type!==P||it.texture!==q)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(P,q||ot[P]),it.type=P,it.texture=q)}function nn(){const P=dt[Q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function lt(){try{i.texSubImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function be(){try{i.texSubImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){te("WebGLState:",P)}}function M(){try{i.texStorage3D(...arguments)}catch(P){te("WebGLState:",P)}}function z(){try{i.texImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function j(){try{i.texImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function Z(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function st(P,q){u[P]!==q&&(i.pixelStorei(P,q),u[P]=q)}function ct(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function $(P){at.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),at.copy(P))}function K(P,q){let tt=c.get(q);tt===void 0&&(tt=new WeakMap,c.set(q,tt));let it=tt.get(P);it===void 0&&(it=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,it,it),tt.set(P,it))}function rt(P,q,tt){const ut=c.get(q).get(P);l[ut]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,tt),l[ut]=tt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,dt={},f={},l={},d=new WeakMap,_=[],x=null,g=!1,m=null,v=null,T=null,S=null,R=null,b=null,p=null,E=new Ut(0,0,0),w=0,A=!1,L=null,N=null,D=null,O=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:At,bindFramebuffer:ee,getBoundFramebuffer:Rt,drawBuffers:Vt,useProgram:Jt,setBlending:he,setMaterial:je,setFlipSided:fe,setCullFace:hn,setLineWidth:Ue,setPolygonOffset:Ke,setScissorTest:tn,activeTexture:en,bindTexture:U,unbindTexture:nn,compressedTexImage2D:ue,compressedTexImage3D:de,texImage2D:z,texImage3D:j,pixelStorei:st,getParameter:Z,updateUBOMapping:K,uniformBlockBinding:rt,texStorage2D:C,texStorage3D:M,texSubImage2D:lt,texSubImage3D:be,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ot,scissor:ct,viewport:$,reset:St}}function gg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,u=new Set;let f;const d=new WeakMap,_=new Set,x=new FinalizationRegistry(C=>_.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return g?new OffscreenCanvas(C,M):Lr("canvas")}function v(C,M,z){let j=1;const Z=Ot(C);if((Z.width>z||Z.height>z)&&(j=z/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const st=Math.floor(j*Z.width),ct=Math.floor(j*Z.height);f===void 0&&(f=m(st,ct));const $=M?m(st,ct):f;return $.width=st,$.height=ct,$.getContext("2d").drawImage(C,0,0,st,ct),Bt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+st+"x"+ct+")."),$}else return"data"in C&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function T(C){return C.type===ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,M,z,j,Z,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ct;j&&(ct=t.get("EXT_texture_norm16"),ct||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8),z===i.UNSIGNED_SHORT&&ct&&($=ct.R16_EXT),z===i.SHORT&&ct&&($=ct.R16_SNORM_EXT)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),M===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8),z===i.UNSIGNED_SHORT&&ct&&($=ct.RG16_EXT),z===i.SHORT&&ct&&($=ct.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_SHORT&&ct&&($=ct.RGB16_EXT),z===i.SHORT&&ct&&($=ct.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),M===i.RGBA){const K=st?Pr:Zt.getTransfer(Z);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=K===ne?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ct&&($=ct.RGBA16_EXT),z===i.SHORT&&ct&&($=ct.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function p(C,M){let z;return C?M===null||M===Ln||M===Xi?z=i.DEPTH24_STENCIL8:M===ln?z=i.DEPTH32F_STENCIL8:M===Ss&&(z=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ln||M===Xi?z=i.DEPTH_COMPONENT24:M===ln?z=i.DEPTH_COMPONENT32F:M===Ss&&(z=i.DEPTH_COMPONENT16),z}function E(C,M){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==ge&&C.minFilter!==Ye?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){const M=new WeakRef(C);n.get(C).__ref=M,_.add(M),x.register(C,M,M)}function A(C){const M=n.get(C).__ref;M!==void 0&&(_.delete(M),x.unregister(M))}function L(C){D(C.target)}function N(C){O(C.target)}function D(C){C.removeEventListener("dispose",L),A(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function O(C){C.removeEventListener("dispose",N),A(C),J(C)}function H(){for(const C of _){const M=C.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):D(M))}_.clear(),u.clear()}function X(C){const M=n.get(C);if(M.__webglInit===void 0)return;const z=C.source,j=d.get(z);if(j){const Z=j[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&B(C),Object.keys(j).length===0&&d.delete(z)}n.remove(C)}function B(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const z=C.source,j=d.get(z);delete j[M.__cacheKey],a.memory.textures--}function J(C){const M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();const z=C.depthTexture;if(z&&z.renderTarget===C&&D(z),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let st=0;st<M.__webglFramebuffer[Z].length;st++)i.deleteFramebuffer(M.__webglFramebuffer[Z][st]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const j=C.textures;for(let Z=0,st=j.length;Z<st;Z++){const ct=n.get(j[Z]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(j[Z])}n.remove(C)}let W=0;function Q(){W=0}function dt(){return W}function xt(C){W=C}function Ft(){const C=W;return C>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function Y(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function at(C,M){const z=n.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const j=C.image;if(j===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(z,C,M);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function vt(C,M){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){he(z,C,M);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function ot(C,M){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){he(z,C,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function nt(C,M){const z=n.get(C);if(C.version>0&&z.__version!==C.version){je(z,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}const At={[Ja]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},ee={[ge]:i.NEAREST,[ia]:i.NEAREST_MIPMAP_NEAREST,[Pl]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Pf]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Rt={[Nf]:i.NEVER,[hh]:i.ALWAYS,[Uf]:i.LESS,[lh]:i.LEQUAL,[Ff]:i.EQUAL,[ch]:i.GEQUAL,[Of]:i.GREATER,[Bf]:i.NOTEQUAL};function Vt(C,M){let z=M.magFilter,j=M.minFilter;if(M.type===ln&&M.format!==Yn&&M.format!==Gn&&t.has("OES_texture_float_linear")===!1&&((z!==ge||j!==ge&&j!==ia)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ge,j=j!==ge&&j!==Ye&&M.mipmaps.length>0?ia:ge),i.texParameteri(C,i.TEXTURE_WRAP_S,At[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,At[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,At[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ee[z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ee[j]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ge||M.minFilter!==Pl&&M.minFilter!==Wi||M.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Jt(C,M){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",L),w(M));const j=M.source;let Z=d.get(j);Z===void 0&&(Z={},d.set(j,Z));const st=Y(M);if(st!==C.__cacheKey){Z[st]===void 0&&(Z[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[st].usedTimes++;const ct=Z[C.__cacheKey];ct!==void 0&&(Z[C.__cacheKey].usedTimes--,ct.usedTimes===0&&B(M)),C.__cacheKey=st,C.__webglTexture=Z[st].texture}return z}function Et(C,M,z){return Math.floor(Math.floor(C/z)/M)}function ae(C,M,z,j){const st=C.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,j,M.data);else{st.sort((St,P)=>St.start-P.start);let ct=0;for(let St=1;St<st.length;St++){const P=st[ct],q=st[St],tt=P.start+P.count,it=Et(q.start,M.width,4),ut=Et(P.start,M.width,4);q.start<=tt+1&&it===ut&&Et(q.start+q.count-1,M.width,4)===it?P.count=Math.max(P.count,q.start+q.count-P.start):(++ct,st[ct]=q)}st.length=ct+1;const $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let St=0,P=st.length;St<P;St++){const q=st[St],tt=Math.floor(q.start/4),it=Math.ceil(q.count/4),ut=tt%M.width,pt=Math.floor(tt/M.width),It=it,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,ut,pt,It,et,z,j,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function he(C,M,z){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);const Z=Jt(C,M),st=M.source;e.bindTexture(j,C.__webglTexture,i.TEXTURE0+z);const ct=n.get(st);if(st.version!==ct.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const et=Zt.getPrimaries(Zt.workingColorSpace),Ht=M.colorSpace===ii?null:Zt.getPrimaries(M.colorSpace),Tt=M.colorSpace===ii||et===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=v(M.image,!1,s.maxTextureSize);K=Dt(M,K);const rt=r.convert(M.format,M.colorSpace),St=r.convert(M.type);let P=b(M.internalFormat,rt,St,M.normalized,M.colorSpace,M.isVideoTexture);Vt(j,M);let q;const tt=M.mipmaps,it=M.isVideoTexture!==!0,ut=ct.__version===void 0||Z===!0,pt=st.dataReady,It=E(M,K);if(M.isDepthTexture)P=p(M.format===Gn,M.type),ut&&(it?e.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,rt,St,null));else if(M.isDataTexture)if(tt.length>0){it&&ut&&e.texStorage2D(i.TEXTURE_2D,It,P,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)q=tt[et],it?pt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,rt,St,q.data):e.texImage2D(i.TEXTURE_2D,et,P,q.width,q.height,0,rt,St,q.data);M.generateMipmaps=!1}else it?(ut&&e.texStorage2D(i.TEXTURE_2D,It,P,K.width,K.height),pt&&ae(M,K,rt,St)):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,rt,St,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){it&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,P,tt[0].width,tt[0].height,K.depth);for(let et=0,Ht=tt.length;et<Ht;et++)if(q=tt[et],M.format!==Rn)if(rt!==null)if(it){if(pt)if(M.layerUpdates.size>0){const Tt=cc(q.width,q.height,M.format,M.type);for(const mt of M.layerUpdates){const Wt=q.data.subarray(mt*Tt/q.data.BYTES_PER_ELEMENT,(mt+1)*Tt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,mt,q.width,q.height,1,rt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,K.depth,rt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,P,q.width,q.height,K.depth,0,q.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,K.depth,rt,St,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,P,q.width,q.height,K.depth,0,rt,St,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{it&&ut&&e.texStorage2D(i.TEXTURE_2D,It,P,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)q=tt[et],M.format!==Rn?rt!==null?it?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,et,P,q.width,q.height,0,q.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?pt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,rt,St,q.data):e.texImage2D(i.TEXTURE_2D,et,P,q.width,q.height,0,rt,St,q.data)}else if(M.isDataArrayTexture)if(it){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,P,K.width,K.height,K.depth),pt)if(M.layerUpdates.size>0){const et=cc(K.width,K.height,M.format,M.type);for(const Ht of M.layerUpdates){const Tt=K.data.subarray(Ht*et/K.data.BYTES_PER_ELEMENT,(Ht+1)*et/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,K.width,K.height,1,rt,St,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,St,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,rt,St,K.data);else if(M.isData3DTexture)it?(ut&&e.texStorage3D(i.TEXTURE_3D,It,P,K.width,K.height,K.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,St,K.data)):e.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,rt,St,K.data);else if(M.isFramebufferTexture){if(ut)if(it)e.texStorage2D(i.TEXTURE_2D,It,P,K.width,K.height);else{let et=K.width,Ht=K.height;for(let Tt=0;Tt<It;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,P,et,Ht,0,rt,St,null),et>>=1,Ht>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==et){et.appendChild(K),u.add(M),et.onpaint=Wt=>{const Me=Wt.changedElements;for(const fn of u)Me.includes(fn.image)&&(fn.needsUpdate=!0)},et.requestPaint();return}let Ht;try{Ht=et.getElementImageDefaultSize(K)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;et.requestPaint();return}const Tt=Math.ceil(Ht.width),mt=Math.ceil(Ht.height);if(Tt===0||mt===0)return;(ut||C.__width!==Tt||C.__height!==mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,mt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Tt,C.__height=mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Tt,height:mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ut){const et=Ot(tt[0]);e.texStorage2D(i.TEXTURE_2D,It,P,et.width,et.height)}for(let et=0,Ht=tt.length;et<Ht;et++)q=tt[et],it?pt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,rt,St,q):e.texImage2D(i.TEXTURE_2D,et,P,rt,St,q);M.generateMipmaps=!1}else if(it){if(ut){const et=Ot(K);e.texStorage2D(i.TEXTURE_2D,It,P,et.width,et.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,St,K)}else e.texImage2D(i.TEXTURE_2D,0,P,rt,St,K);T(M)&&M.mipmapsAutoUpdate===!0&&S(j),ct.__version=st.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function je(C,M,z){if(M.image.length!==6)return;const j=Jt(C,M),Z=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);const st=n.get(Z);if(Z.version!==st.__version||j===!0){e.activeTexture(i.TEXTURE0+z);const ct=Zt.getPrimaries(Zt.workingColorSpace),$=M.colorSpace===ii?null:Zt.getPrimaries(M.colorSpace),K=M.colorSpace===ii||ct===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const rt=M.isCompressedTexture||M.image[0].isCompressedTexture,St=M.image[0]&&M.image[0].isDataTexture,P=[];for(let mt=0;mt<6;mt++)!rt&&!St?P[mt]=v(M.image[mt],!0,s.maxCubemapSize):P[mt]=St?M.image[mt].image:M.image[mt],P[mt]=Dt(M,P[mt]);const q=P[0],tt=r.convert(M.format,M.colorSpace),it=r.convert(M.type);let ut=b(M.internalFormat,tt,it,M.normalized,M.colorSpace);const pt=M.isVideoTexture!==!0,It=st.__version===void 0||j===!0,et=Z.dataReady;let Ht=E(M,q);Vt(i.TEXTURE_CUBE_MAP,M);let Tt;if(M.isDepthTexture){if(ut=p(M.format===Gn,M.type),It)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,q.width,q.height,0,tt,it,null)}else if(rt){pt&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ut,q.width,q.height);for(let mt=0;mt<6;mt++){Tt=P[mt].mipmaps;for(let Wt=0;Wt<Tt.length;Wt++){const Me=Tt[Wt];M.format!==Rn?tt!==null?pt?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,0,0,Me.width,Me.height,tt,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,ut,Me.width,Me.height,0,Me.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,0,0,Me.width,Me.height,tt,it,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,ut,Me.width,Me.height,0,tt,it,Me.data)}}}else{if(Tt=M.mipmaps,pt&&It){Tt.length>0&&Ht++;const mt=Ot(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ut,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(St){pt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,P[mt].width,P[mt].height,tt,it,P[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,P[mt].width,P[mt].height,0,tt,it,P[mt].data);for(let Wt=0;Wt<Tt.length;Wt++){const fn=Tt[Wt].image[mt].image;pt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,0,0,fn.width,fn.height,tt,it,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,ut,fn.width,fn.height,0,tt,it,fn.data)}}else{pt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,tt,it,P[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,tt,it,P[mt]);for(let Wt=0;Wt<Tt.length;Wt++){const Me=Tt[Wt];pt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,0,0,tt,it,Me.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,ut,tt,it,Me.image[mt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),st.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function fe(C,M,z,j,Z,st){const ct=r.convert(z.format,z.colorSpace),$=r.convert(z.type),K=b(z.internalFormat,ct,$,z.normalized,z.colorSpace),rt=n.get(M),St=n.get(z);if(St.__renderTarget=M,!rt.__hasExternalTextures){const P=Math.max(1,M.width>>st),q=Math.max(1,M.height>>st);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,st,K,P,q,M.depth,0,ct,$,null):e.texImage2D(Z,st,K,P,q,0,ct,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Z,St.__webglTexture,0,de(M)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Z,St.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(C,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const j=M.depthTexture,Z=j&&j.isDepthTexture?j.type:null,st=p(M.stencilBuffer,Z),ct=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(M),st,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(M),st,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,st,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,C)}else{const j=M.textures;for(let Z=0;Z<j.length;Z++){const st=j[Z],ct=r.convert(st.format,st.colorSpace),$=r.convert(st.type),K=b(st.internalFormat,ct,$,st.normalized,st.colorSpace);lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(M),K,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(C,M,z){const j=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(M.depthTexture);Z.__renderTarget=M;const st=j?M.depthTexture.image[0]:M.depthTexture.image;(!Z.__webglTexture||st.width!==M.width||st.height!==M.height)&&(st.width=M.width,st.height=M.height,M.depthTexture.needsUpdate=!0),j?nt(M.depthTexture,0):at(M.depthTexture,0);const ct=Z.__webglTexture,$=de(M),K=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,rt=M.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Yn)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,ct,0);else if(M.depthTexture.format===Gn)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(C){const M=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=j}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let j=0;j<6;j++)Ue(M.__webglFramebuffer[j],C,j);else C.texture.mipmaps.length>0?Ue(M.__webglFramebuffer[0],C,0):Ue(M.__webglFramebuffer,C,0);else if(z){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),hn(M.__webglDepthbuffer[j],C,!1);else{const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,st)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),hn(M.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(C,M,z){const j=n.get(C);M!==void 0&&fe(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ke(C)}function en(C){const M=C.texture,z=n.get(C),j=n.get(M);C.addEventListener("dispose",N),w(C);const Z=C.textures,st=C.isWebGLCubeRenderTarget===!0,ct=Z.length>1;if(ct||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,a.memory.textures++),st){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let K=0;K<M.mipmaps.length;K++)z.__webglFramebuffer[$][K]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ct)for(let $=0,K=Z.length;$<K;$++){const rt=n.get(Z[$]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&lt(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<Z.length;$++){const K=Z[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);const rt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),P=b(K.internalFormat,rt,St,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),q=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),hn(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)fe(z.__webglFramebuffer[$][K],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else fe(z.__webglFramebuffer[$],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let $=0,K=Z.length;$<K;$++){const rt=Z[$],St=n.get(rt);let P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,St.__webglTexture),Vt(P,rt),fe(z.__webglFramebuffer,C,rt,i.COLOR_ATTACHMENT0+$,P,0),T(rt)&&S(P)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,j.__webglTexture),Vt($,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)fe(z.__webglFramebuffer[K],C,M,i.COLOR_ATTACHMENT0,$,K);else fe(z.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,$,0);T(M)?S($):M.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ke(C)}function U(C){const M=C.textures;for(let z=0,j=M.length;z<j;z++){const Z=M[z];if(T(Z)&&Z.mipmapsAutoUpdate===!0){const st=R(C),ct=n.get(Z).__webglTexture;e.bindTexture(st,ct),S(st),e.unbindTexture()}}}const nn=[];function ue(C){if(C.samples>0){if(lt(C)===!1){const M=C.textures,z=C.width,j=C.height;let Z=i.COLOR_BUFFER_BIT;const st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(C),$=M.length>1;if($)for(let rt=0;rt<M.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let rt=0;rt<M.length;rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[rt]);const St=n.get(M[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,z,j,0,0,z,j,Z,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&nn.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let rt=0;rt<M.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[rt]);const St=n.get(M[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function lt(C){const M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(C){const M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Dt(C,M){const z=C.colorSpace,j=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Cr&&z!==ii&&(Zt.getTransfer(z)===ne?(j!==Rn||Z!==Qe)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",z)),M}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=Q,this.getTextureUnits=dt,this.setTextureUnits=xt,this.setTexture2D=at,this.setTexture2DArray=vt,this.setTexture3D=ot,this.setTextureCube=nt,this.rebindTextures=tn,this.setupRenderTarget=en,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=lt,this.dispose=H}function _g(i,t){function e(n,s=ii){let r;const a=Zt.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===qo)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===Rn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===Qo)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===_r)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===to||n===eo||n===no)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===Ar||n===lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===ho||n===fo||n===uo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===Mo||n===So||n===yo||n===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===wo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Ro||n===Rr||n===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`;class Mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new yh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xe({vertexShader:xg,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sg extends Ti{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null;const x=typeof XRWebGLBinding<"u",g=new Mg,m={},v=e.getContextAttributes();let T=null,S=null;const R=[],b=[],p=new zt;let E=null,w=null;const A=new on;A.viewport=new pe;const L=new on;L.viewport=new pe;const N=[A,L],D=new Cu;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=R[Y];return at===void 0&&(at=new pa,R[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=R[Y];return at===void 0&&(at=new pa,R[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=R[Y];return at===void 0&&(at=new pa,R[Y]=at),at.getHandSpace()};function X(Y){const at=b.indexOf(Y.inputSource);if(at===-1)return;const vt=R[at];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,c||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<R.length;Y++){const at=b[Y];at!==null&&(b[Y]=null,R[Y].disconnect(at))}O=null,H=null,g.reset();for(const Y in m)delete m[Y];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,S=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(p.width,p.height,!1),w!==null){const Y=w.camera;Y.fov=w.fov,Y.zoom=w.zoom,Y.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,ot=null,nt=null;v.depth&&(nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?Gn:Yn,ot=v.stencil?Xi:Ln);const At={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Cn(f.textureWidth,f.textureHeight,{format:Rn,type:Qe,depthTexture:new qi(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Cn(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Y){for(let at=0;at<Y.removed.length;at++){const vt=Y.removed[at],ot=b.indexOf(vt);ot>=0&&(b[ot]=null,R[ot].disconnect(vt))}for(let at=0;at<Y.added.length;at++){const vt=Y.added[at];let ot=b.indexOf(vt);if(ot===-1){for(let At=0;At<R.length;At++)if(At>=b.length){b.push(vt),ot=At;break}else if(b[At]===null){b[At]=vt,ot=At;break}if(ot===-1)break}const nt=R[ot];nt&&nt.connect(vt)}}function W(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,vt=Y.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),D.near=L.near=A.near=at,D.far=L.far=A.far=vt,(O!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,H=D.far),D.layers.mask=Y.layers.mask|6,A.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;const ot=Y.parent,nt=D.cameras;W(D,ot);for(let At=0;At<nt.length;At++)W(nt[At],ot);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),w===null&&Y.isPerspectiveCamera&&(w={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,D,ot)};function Q(Y,at,vt){vt===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Lo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return m[Y]};let dt=null;function xt(Y,at){if(h=at.getViewerPose(c||a),_=at,h!==null){const vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let ot=!1;vt.length!==D.cameras.length&&(D.cameras.length=0,ot=!0);for(let Rt=0;Rt<vt.length;Rt++){const Vt=vt[Rt];let Jt=null;if(d!==null)Jt=d.getViewport(Vt);else{const ae=u.getViewSubImage(f,Vt);Jt=ae.viewport,Rt===0&&(t.setRenderTargetTextures(S,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(S))}let Et=N[Rt];Et===void 0&&(Et=new on,Et.layers.enable(Rt),Et.viewport=new pe,N[Rt]=Et),Et.matrix.fromArray(Vt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Vt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Rt===0&&(D.matrix.copy(Et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ot===!0&&D.cameras.push(Et)}const nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Rt=u.getDepthInformation(vt[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,s.renderState)}if(nt&&nt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Rt=0;Rt<vt.length;Rt++){const Vt=vt[Rt].camera;if(Vt){let Jt=m[Vt];Jt||(Jt=new yh,m[Vt]=Jt);const Et=u.getCameraImage(Vt);Jt.sourceTexture=Et}}}}for(let vt=0;vt<R.length;vt++){const ot=b[vt],nt=R[vt];ot!==null&&nt!==void 0&&nt.update(ot,at,c||a)}dt&&dt(Y,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}const Ft=new Ah;Ft.setAnimationLoop(xt),this.setAnimationLoop=function(Y){dt=Y},this.dispose=function(){}}}const yg=new ie,Bh=new kt;Bh.set(-1,0,0,0,1,0,0,0,1);function bg(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,bh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,T,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===He&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===He&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=t.get(m),T=v.envMap,S=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eg(i,t,e,n){let s={},r={};function a(v,T){const S=T.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,T){let S=s[v.id];S===void 0&&(_(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));const R=T.program;n.updateUBOMapping(v,R);const b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){const T=i.createBuffer(),S=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){const T=s[v.id],S=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,p=S.length;b<p;b++){const E=S[b];if(Array.isArray(E))for(let w=0,A=E.length;w<A;w++)h(E[w],b,w,R);else h(E,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,S,R){if(f(v,T,S,R)===!0){const b=v.__offset,p=v.value;if(Array.isArray(p)){let E=0;for(let w=0;w<p.length;w++){const A=p[w],L=x(A,!0);u(A,v.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function f(v,T,S,R){const b=v.value,p=T+"_"+S;if(Array.isArray(b)){R[p]===void 0&&(R[p]=[]);const E=R[p];let w=!1;for(let A=0;A<b.length;A++)d(b[A],E,A)===!0&&(w=!0);return w}return d(b,R,p)}function d(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{const R=T[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function _(v){const T=v.uniforms;let S=0;const R=16;for(let p=0,E=T.length;p<E;p++){const w=Array.isArray(T[p])?T[p]:[T[p]];for(let A=0,L=w.length;A<L;A++){const N=w[A],D=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(T[p])||Array.isArray(N.value);let H=S;for(let B=0,J=D.length;B<J;B++){const W=D[B],Q=x(W,O),dt=S%R,xt=dt%Q.boundary,Ft=dt+xt;S+=xt,Ft!==0&&R-Ft<Q.storage&&(S+=R-Ft),B===0&&(H=S),S+=Q.storage}const X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((S-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}const b=S%R;return b>0&&(S+=R-b),v.__size=S,v.__cache={},this}function x(v,T){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const T=v.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const wg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bn=null;function Tg(){return bn===null&&(bn=new xh(wg,16,16,Ei,Dn),bn.name="DFG_LUT",bn.minFilter=Ye,bn.magFilter=Ye,bn.wrapS=Hn,bn.wrapT=Hn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}class Ag{constructor(t={}){const{canvas:e=Gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Qe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const x=d,g=new Set([Qo,Jo,Zo]),m=new Set([Qe,Ln,Ss,Xi,Yo,$o]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let R=null,b=null;const p=[],E=[];let w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,N=null,D=null,O=null,H=null;this._outputColorSpace=an;let X=0,B=0,J=null,W=-1,Q=null;const dt=new pe,xt=new pe;let Ft=null;const Y=new Ut(0);let at=0,vt=e.width,ot=e.height,nt=1,At=null,ee=null;const Rt=new pe(0,0,vt,ot),Vt=new pe(0,0,vt,ot);let Jt=!1;const Et=new bs,ae=new nl;let he=!1,je=!1;const fe=new ie,hn=new F,Ue=new pe,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tn=!1;function en(){return J===null?nt:1}let U=n;function nn(y,I){return e.getContext(y,I)}let ue,de,lt,be,Dt,Ot,C,M,z,j,Z,st,ct,$,K,rt,St,P,q,tt,it,ut,pt;try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),U===null){const I="webgl2";if(U=nn(I,y),U===null)throw nn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(y){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),te("WebGLRenderer: "+y.message),y}function It(){ue=new P0(U),ue.init(),it=new _g(U,ue),de=new v0(U,ue,t,it),lt=new mg(U,ue),de.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),H=U.createFramebuffer(),be=new I0(U),Dt=new eg,Ot=new gg(U,ue,lt,Dt,de,it,be),C=new C0(A),M=new Lu(U),ut=new _0(U,M),z=new L0(U,M,be,ut),j=new U0(U,z,M,ut,be),P=new N0(U,de,Ot),K=new M0(Dt),Z=new tg(A,C,ue,de,ut,K),st=new bg(A,Dt),ct=new ig,$=new cg(ue),St=new g0(A,C,lt,j,_,l),rt=new pg(A,j,de),pt=new Eg(U,be,de,lt),q=new x0(U,ue,be),tt=new D0(U,ue,be),be.programs=Z.programs,A.capabilities=de,A.extensions=ue,A.properties=Dt,A.renderLists=ct,A.shadowMap=rt,A.state=lt,A.info=be}x!==Qe&&(w=new O0(x,e.width,e.height,o,s,r));const et=new Sg(A,U);this.xr=et,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const y=ue.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ue.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(y){y===void 0||y===nt||(nt=y,this.setSize(vt,ot,!1))},this.getSize=function(y){return y.set(vt,ot)},this.setSize=function(y,I,V=!0){if(et.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=y,ot=I,e.width=Math.floor(y*nt),e.height=Math.floor(I*nt),V===!0&&(e.style.width=y+"px",e.style.height=I+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(vt*nt,ot*nt).floor()},this.setDrawingBufferSize=function(y,I,V){vt=y,ot=I,nt=V,e.width=Math.floor(y*V),e.height=Math.floor(I*V),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(x===Qe){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(dt)},this.getViewport=function(y){return y.copy(Rt)},this.setViewport=function(y,I,V,k){y.isVector4?Rt.set(y.x,y.y,y.z,y.w):Rt.set(y,I,V,k),lt.viewport(dt.copy(Rt).multiplyScalar(en()).round())},this.getScissor=function(y){return y.copy(Vt)},this.setScissor=function(y,I,V,k){y.isVector4?Vt.set(y.x,y.y,y.z,y.w):Vt.set(y,I,V,k),lt.scissor(xt.copy(Vt).multiplyScalar(en()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(y){lt.setScissorTest(Jt=y)},this.setOpaqueSort=function(y){At=y},this.setTransparentSort=function(y){ee=y},this.getClearColor=function(y){return y.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,V=!0){let k=0;if(y){let G=!1;if(J!==null){const ht=J.texture.format;G=g.has(ht)}if(G){const ht=J.texture.type,yt=m.has(ht),ft=St.getClearColor(),_t=St.getClearAlpha(),Ct=ft.r,Nt=ft.g,Kt=ft.b;yt?(v[0]=Ct,v[1]=Nt,v[2]=Kt,v[3]=_t,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=Ct,T[1]=Nt,T[2]=Kt,T[3]=_t,U.clearBufferiv(U.COLOR,0,T))}else k|=U.COLOR_BUFFER_BIT}I&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),N=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),w!==null&&w.dispose(),St.dispose(),ct.dispose(),$.dispose(),Ot.dispose(),Dt.dispose(),C.dispose(),j.dispose(),z.dispose(),ut.dispose(),pt.dispose(),Z.dispose(),et.dispose(),et.removeEventListener("sessionstart",_l),et.removeEventListener("sessionend",xl),ci.stop()};function Ht(y){y.preventDefault(),Il("WebGLRenderer: Context Lost."),L=!0}function Tt(){Il("WebGLRenderer: Context Restored."),L=!1;const y=be.autoReset,I=rt.enabled,V=rt.autoUpdate,k=rt.needsUpdate,G=rt.type;It(),be.autoReset=y,rt.enabled=I,rt.autoUpdate=V,rt.needsUpdate=k,rt.type=G}function mt(y){te("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Wt(y){const I=y.target;I.removeEventListener("dispose",Wt),Me(I)}function Me(y){fn(y),Dt.remove(y)}function fn(y){const I=Dt.get(y).programs;I!==void 0&&(I.forEach(function(V){Z.releaseProgram(V)}),(y.isShaderMaterial||y.isNodeMaterial)&&Z.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,V,k,G,ht){I===null&&(I=Ke);const yt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ft=nf(y,I,V,k,G);lt.setMaterial(k,yt);let _t=V.index,Ct=1;if(k.wireframe===!0){if(_t=z.getWireframeAttribute(V),_t===void 0)return;Ct=2}const Nt=V.drawRange,Kt=V.attributes.position;let wt=Nt.start*Ct,Yt=(Nt.start+Nt.count)*Ct;ht!==null&&(wt=Math.max(wt,ht.start*Ct),Yt=Math.min(Yt,(ht.start+ht.count)*Ct)),_t!==null?(wt=Math.max(wt,0),Yt=Math.min(Yt,_t.count)):Kt!=null&&(wt=Math.max(wt,0),Yt=Math.min(Yt,Kt.count));const me=Yt-wt;if(me<0||me===1/0)return;ut.setup(G,k,ft,V,_t);let oe,se=q;if(_t!==null&&(oe=M.get(_t),se=tt,se.setIndex(oe)),G.isMesh)k.wireframe===!0?(lt.setLineWidth(k.wireframeLinewidth*en()),se.setMode(U.LINES)):se.setMode(U.TRIANGLES);else if(G.isLine){let Fe=k.linewidth;Fe===void 0&&(Fe=1),lt.setLineWidth(Fe*en()),G.isLineSegments?se.setMode(U.LINES):G.isLineLoop?se.setMode(U.LINE_LOOP):se.setMode(U.LINE_STRIP)}else G.isPoints?se.setMode(U.POINTS):G.isSprite&&se.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Fe=G._multiDrawStarts,bt=G._multiDrawCounts,ke=G._multiDrawCount,jt=_t?M.get(_t).bytesPerElement:1,hi=Dt.get(k).currentProgram.getUniforms();for(let Oe=0;Oe<ke;Oe++)hi.setValue(U,"_gl_DrawID",Oe),se.render(Fe[Oe]/jt,bt[Oe])}else if(G.isInstancedMesh)se.renderInstances(wt,me,G.count);else if(V.isInstancedBufferGeometry){const Fe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,bt=Math.min(V.instanceCount,Fe);se.renderInstances(wt,me,bt)}else se.render(wt,me)};function gl(y,I,V,k){N!==null&&y.isNodeMaterial&&N.setObject(k,y),he===!0&&K.setState(y,V,!1),y.transparent===!0&&y.side===An&&y.forceSinglePass===!1?(y.side=He,y.needsUpdate=!0,ns(y,I,k),y.side=yi,y.needsUpdate=!0,ns(y,I,k),y.side=An):ns(y,I,k)}this.compile=function(y,I,V=null){V===null&&(V=y),N!==null&&N.renderStart(y,I,V),b=$.get(V),b.init(I),E.push(b),V.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),y!==V&&y.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),je=this.localClippingEnabled,he=K.init(this.clippingPlanes,je),he===!0&&K.setGlobalState(this.clippingPlanes,I),N!==null&&rt.render(b.state.shadowsArray,V,I);const k=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ht=G.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){const ft=ht[yt];gl(ft,V,I,G),k.add(ft)}else gl(ht,V,I,G),k.add(ht)}),b=E.pop(),N!==null&&N.renderEnd(),k},this.compileAsync=function(y,I,V=null){const k=this.compile(y,I,V);return new Promise(G=>{function ht(){if(k.forEach(function(yt){const _t=Dt.get(yt).currentProgram;(_t===void 0||_t.isReady())&&k.delete(yt)}),k.size===0){G(y);return}setTimeout(ht,10)}ue.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ea=null;function tf(y){ea&&ea(y)}function _l(){ci.stop()}function xl(){ci.start()}const ci=new Ah;ci.setAnimationLoop(tf),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(y){ea=y,et.setAnimationLoop(y),y===null?ci.stop():ci.start()},et.addEventListener("sessionstart",_l),et.addEventListener("sessionend",xl),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(y,I);const V=et.enabled===!0&&et.isPresenting===!0,k=w!==null&&(J===null||V)&&w.begin(A,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,I,J),b=$.get(y,E.length),b.init(I),b.state.textureUnits=Ot.getTextureUnits(),E.push(b),fe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ae.setFromArrayCamera(I):Et.setFromProjectionMatrix(fe,xn,I.reversedDepth),je=this.localClippingEnabled,he=K.init(this.clippingPlanes,je),R=ct.get(y,p.length),R.init(),p.push(R),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){const yt=A.xr.getDepthSensingMesh();yt!==null&&na(yt,I,-1/0,A.sortObjects)}na(y,I,0,A.sortObjects),R.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&R.sort(At,ee),tn=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,tn&&St.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),he===!0&&K.beginShadows();const G=b.state.shadowsArray;if(rt.render(G,y,I),he===!0&&K.endShadows(),(k&&w.hasRenderPass())===!1){const yt=R.opaque,ft=R.transmissive;if(b.setupLights(),I.isArrayCamera){const _t=I.cameras;if(ft.length>0)for(let Ct=0,Nt=_t.length;Ct<Nt;Ct++){const Kt=_t[Ct];Ml(yt,ft,y,Kt)}tn&&St.render(y);for(let Ct=0,Nt=_t.length;Ct<Nt;Ct++){const Kt=_t[Ct];vl(R,y,Kt,Kt.viewport)}}else ft.length>0&&Ml(yt,ft,y,I),tn&&St.render(y),vl(R,y,I)}J!==null&&B===0&&(Ot.updateMultisampleRenderTarget(J),Ot.updateRenderTargetMipmap(J)),k&&w.end(A),y.isScene===!0&&y.onAfterRender(A,y,I),ut.resetDefaultState(),W=-1,Q=null,E.pop(),E.length>0?(b=E[E.length-1],Ot.setTextureUnits(b.state.textureUnits),he===!0&&K.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,N!==null&&N.renderEnd()};function na(y,I,V,k){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){const yt=I.isArrayCamera?ae:Et;if(!y.frustumCulled||y.intersectsFrustum(yt)){k&&Ue.setFromMatrixPosition(y.matrixWorld).applyMatrix4(fe);const ft=j.update(y),_t=y.material;_t.visible&&R.push(y,ft,_t,V,Ue.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){const yt=I.isArrayCamera?ae:Et;if(!y.frustumCulled||y.intersectsFrustum(yt)){const ft=j.update(y),_t=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ue.copy(y.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ue.copy(ft.boundingSphere.center)),Ue.applyMatrix4(y.matrixWorld).applyMatrix4(fe)),Array.isArray(_t)){const Ct=ft.groups;for(let Nt=0,Kt=Ct.length;Nt<Kt;Nt++){const wt=Ct[Nt],Yt=_t[wt.materialIndex];Yt&&Yt.visible&&R.push(y,ft,Yt,V,Ue.z,wt,I)}}else _t.visible&&R.push(y,ft,_t,V,Ue.z,null,I)}}}const ht=y.children;for(let yt=0,ft=ht.length;yt<ft;yt++)na(ht[yt],I,V,k)}function vl(y,I,V,k){const{opaque:G,transmissive:ht,transparent:yt}=y;b.setupLightsView(V),he===!0&&K.setGlobalState(A.clippingPlanes,V),k&&lt.viewport(dt.copy(k)),G.length>0&&Is(G,I,V),ht.length>0&&Is(ht,I,V),yt.length>0&&Is(yt,I,V),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ml(y,I,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){const wt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new Cn(1,1,{generateMipmaps:!0,type:wt?Dn:Qe,minFilter:Wi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}const ht=b.state.transmissionRenderTarget[k.id],yt=k.viewport||dt;ht.setSize(yt.z*A.transmissionResolutionScale,yt.w*A.transmissionResolutionScale);const ft=A.getRenderTarget(),_t=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(ht),A.getClearColor(Y),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),tn&&St.render(V);const Nt=A.toneMapping;A.toneMapping=Wn;const Kt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),he===!0&&K.setGlobalState(A.clippingPlanes,k),Is(y,V,k),Ot.updateMultisampleRenderTarget(ht),Ot.updateRenderTargetMipmap(ht),ue.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Yt=0,me=I.length;Yt<me;Yt++){const oe=I[Yt],{object:se,geometry:Fe,material:bt,group:ke}=oe;if(bt.side===An&&se.layers.test(k.layers)){const jt=bt.side;bt.side=He,bt.needsUpdate=!0,Sl(se,V,k,Fe,bt,ke),bt.side=jt,bt.needsUpdate=!0,wt=!0}}wt===!0&&(Ot.updateMultisampleRenderTarget(ht),Ot.updateRenderTargetMipmap(ht))}A.setRenderTarget(ft,_t,Ct),A.setClearColor(Y,at),Kt!==void 0&&(k.viewport=Kt),A.toneMapping=Nt}function Is(y,I,V){const k=I.isScene===!0?I.overrideMaterial:null;for(let G=0,ht=y.length;G<ht;G++){const yt=y[G],{object:ft,geometry:_t,group:Ct}=yt;let Nt=yt.material;Nt.allowOverride===!0&&k!==null&&(Nt=k),ft.layers.test(V.layers)&&Sl(ft,I,V,_t,Nt,Ct)}}function Sl(y,I,V,k,G,ht){N!==null&&G.isNodeMaterial&&N.setObject(y,G),y.onBeforeRender(A,I,V,k,G,ht),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(A,I,V,k,y,ht),G.transparent===!0&&G.side===An&&G.forceSinglePass===!1?(G.side=He,G.needsUpdate=!0,A.renderBufferDirect(V,I,k,G,y,ht),G.side=yi,G.needsUpdate=!0,A.renderBufferDirect(V,I,k,G,y,ht),G.side=An):A.renderBufferDirect(V,I,k,G,y,ht),y.onAfterRender(A,I,V,k,G,ht)}function yl(y){let I=0;for(const V of y)V.texture!==null&&I++;return I}function ns(y,I,V){I.isScene!==!0&&(I=Ke);const k=Dt.get(y),G=b.state.lights,ht=b.state.shadowsArray,yt=G.state.version,ft=Z.getParameters(y,G.state,ht,I,V,b.state.lightProbeGridArray),_t=Z.getProgramCacheKey(ft);let Ct=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;const Nt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=C.get(y.envMap||k.environment,Nt),k.envMapRotation=k.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ct===void 0&&(y.addEventListener("dispose",Wt),Ct=new Map,k.programs=Ct,k.programVariants=new Map);let Kt=Ct.get(_t);if(Kt!==void 0){if(k.currentProgram===Kt&&k.lightsStateVersion===yt)return El(y,ft),Kt}else ft.uniforms=Z.getUniforms(y),N!==null&&y.isNodeMaterial&&N.build(y,V,ft),y.onBeforeCompile(ft,A),Kt=Z.acquireProgram(ft,_t),Ct.set(_t,Kt),k.uniforms=ft.uniforms;const wt=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(wt.clippingPlanes=K.uniform),El(y,ft),k.needsLights=rf(y),k.lightsStateVersion=yt,k.needsLights&&(wt.ambientLightColor.value=G.state.ambient,wt.sunLights.value=G.state.sun,wt.sunLightShadows.value=G.state.sunShadow,wt.directionalLights.value=G.state.directional,wt.directionalLightShadows.value=G.state.directionalShadow,wt.spotLights.value=G.state.spot,wt.spotLightShadows.value=G.state.spotShadow,wt.rectAreaLights.value=G.state.rectArea,wt.ltc_1.value=G.state.rectAreaLTC1,wt.ltc_2.value=G.state.rectAreaLTC2,wt.pointLights.value=G.state.point,wt.pointLightShadows.value=G.state.pointShadow,wt.hemisphereLights.value=G.state.hemi,wt.sunShadowMatrix.value=G.state.sunShadowMatrix,wt.sunShadowCascade.value=G.state.sunShadowCascade,wt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,wt.spotLightMatrix.value=G.state.spotLightMatrix,wt.spotLightMap.value=G.state.spotLightMap,wt.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=yl(b.state.lightProbeGridArray),k.currentProgram=Kt,k.uniformsList=null,Kt}function ef(y,I,V,k,G){const ht=Dt.get(y),yt=ht.currentProgram.id+","+k+","+G;let ft=ht.programVariants.get(yt);return ft===void 0?(ft=ns(y,I,V),ht.programVariants.set(yt,ft)):(ht.currentProgram=ft,ht.uniformsList=null,ht.outputColorSpace=k,ht.toneMapping=G),ft}function bl(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=xr.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function El(y,I){const V=Dt.get(y);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function nf(y,I,V,k,G){I.isScene!==!0&&(I=Ke),Ot.resetTextureUnits();const ht=I.fog,yt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,ft=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Zt.workingColorSpace,_t=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ct=C.get(k.envMap||yt,_t),Nt=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Kt=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),wt=!!V.morphAttributes.position,Yt=!!V.morphAttributes.normal,me=!!V.morphAttributes.color;let oe=Wn;k.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(oe=A.toneMapping);const se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Fe=se!==void 0?se.length:0,bt=Dt.get(k),ke=b.state.lights;if(he===!0&&(je===!0||y!==Q)){const le=y===Q&&k.id===W;K.setState(k,y,le)}let jt=!1,hi=!1;k.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==ke.state.version||G.isBatchedMesh&&bt.batching===!1||!G.isBatchedMesh&&bt.batching===!0||G.isBatchedMesh&&bt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&bt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&bt.instancing===!1||!G.isInstancedMesh&&bt.instancing===!0||G.isSkinnedMesh&&bt.skinning===!1||!G.isSkinnedMesh&&bt.skinning===!0||G.isInstancedMesh&&bt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&bt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&bt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&bt.instancingMorph===!1&&G.morphTexture!==null||bt.envMap!==Ct||k.fog===!0&&bt.fog!==ht||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==K.numPlanes||bt.numIntersection!==K.numIntersection)||bt.vertexAlphas!==Nt||bt.vertexTangents!==Kt||bt.morphTargets!==wt||bt.morphNormals!==Yt||bt.morphColors!==me||bt.morphTargetsCount!==Fe||bt.numLightProbeGrids!==yl(b.state.lightProbeGridArray)?jt=!0:(bt.outputColorSpace!==ft||bt.toneMapping!==oe)&&(hi=!0):(jt=!0,bt.__version=k.version);let Oe=bt.currentProgram;(jt===!0||hi===!0)&&(Oe=hi===!0?ef(k,I,G,ft,oe):ns(k,I,G),N&&k.isNodeMaterial&&N.onUpdateProgram(k,Oe,bt));let Ns=!1,Zn=!1,fi=!1;const Qt=Oe.getUniforms(),Re=bt.uniforms;if(lt.useProgram(Oe.program)&&(Ns=!0,Zn=!0,fi=!0),k.id!==W&&(W=k.id,Zn=!0),Ns||Q!==y){lt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Qt.setValue(U,"projectionMatrix",y.projectionMatrix),Qt.setValue(U,"viewMatrix",y.matrixWorldInverse);const Ee=Qt.map.cameraPosition;Ee!==void 0&&Ee.setValue(U,hn.setFromMatrixPosition(y.matrixWorld)),de.logarithmicDepthBuffer&&Qt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Qt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Zn=!0,fi=!0)}if(bt.needsLights&&(ke.state.sunShadowMap.length>0&&Qt.setValue(U,"sunShadowMap",ke.state.sunShadowMap,Ot),ke.state.directionalShadowMap.length>0&&Qt.setValue(U,"directionalShadowMap",ke.state.directionalShadowMap,Ot),ke.state.spotShadowMap.length>0&&Qt.setValue(U,"spotShadowMap",ke.state.spotShadowMap,Ot),ke.state.pointShadowMap.length>0&&Qt.setValue(U,"pointShadowMap",ke.state.pointShadowMap,Ot)),G.isSkinnedMesh){Qt.setOptional(U,G,"bindMatrix"),Qt.setOptional(U,G,"bindMatrixInverse");const le=G.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),Qt.setValue(U,"boneTexture",le.boneTexture,Ot))}G.isBatchedMesh&&(Qt.setOptional(U,G,"batchingTexture"),Qt.setValue(U,"batchingTexture",G._matricesTexture,Ot),Qt.setOptional(U,G,"batchingIdTexture"),Qt.setValue(U,"batchingIdTexture",G._indirectTexture,Ot),Qt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Qt.setValue(U,"batchingColorTexture",G._colorsTexture,Ot));const un=V.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&P.update(G,V,Oe),(Zn||bt.receiveShadow!==G.receiveShadow)&&(bt.receiveShadow=G.receiveShadow,Qt.setValue(U,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(Re.envMapIntensity.value=I.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=Tg()),Zn){if(Qt.setValue(U,"toneMappingExposure",A.toneMappingExposure),bt.needsLights&&sf(Re,fi),ht&&k.fog===!0&&st.refreshFogUniforms(Re,ht),st.refreshMaterialUniforms(Re,k,nt,ot,b.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.numLightProbeGrids>0){const le=S;let Ee=0;for(const Mn of b.state.lightProbeGridArray)Mn.texture!==null&&(le.textures[Ee]=Mn.texture,le.min[Ee]=Mn.boundingBox.min,le.max[Ee]=Mn.boundingBox.max,le.resolution[Ee]=Mn.resolution,le.intensity[Ee]=Mn.intensity,Ee++);for(const Mn in le)le[Mn].length=Ee;Re.probesSH.value=le.textures,Re.probesMin.value=le.min,Re.probesMax.value=le.max,Re.probesResolution.value=le.resolution,Re.probesIntensity.value=le.intensity}xr.upload(U,bl(bt),Re,Ot)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(xr.upload(U,bl(bt),Re,Ot),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Qt.setValue(U,"center",G.center),Qt.setValue(U,"modelViewMatrix",G.modelViewMatrix),Qt.setValue(U,"normalMatrix",G.normalMatrix),Qt.setValue(U,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){const le=k.uniformsGroups;for(let Ee=0,Mn=le.length;Ee<Mn;Ee++){const Tl=le[Ee];pt.update(Tl,Oe),pt.bind(Tl,Oe)}}return Oe}function sf(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function rf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,I,V){const k=Dt.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Dt.get(y.texture).__webglTexture=I,Dt.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){const V=Dt.get(y);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,V=0){J=y,X=I,B=V;let k=null,G=!1,ht=!1;if(y){const ft=Dt.get(y);if(ft.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(U.FRAMEBUFFER,ft.__webglFramebuffer),dt.copy(y.viewport),xt.copy(y.scissor),Ft=y.scissorTest,lt.viewport(dt),lt.scissor(xt),lt.setScissorTest(Ft),W=-1;return}else if(ft.__webglFramebuffer===void 0)Ot.setupRenderTarget(y);else if(ft.__hasExternalTextures)Ot.rebindTextures(y,Dt.get(y.texture).__webglTexture,Dt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Nt=y.depthTexture;if(ft.__boundDepthTexture!==Nt){if(Nt!==null&&Dt.has(Nt)&&(y.width!==Nt.image.width||y.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(y)}}const _t=y.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ht=!0);const Ct=Dt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ct[I])?k=Ct[I][V]:k=Ct[I],G=!0):y.samples>0&&Ot.useMultisampledRTT(y)===!1?k=Dt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ct)?k=Ct[V]:k=Ct,dt.copy(y.viewport),xt.copy(y.scissor),Ft=y.scissorTest}else dt.copy(Rt).multiplyScalar(nt).round(),xt.copy(Vt).multiplyScalar(nt).round(),Ft=Jt;if(V!==0&&(k=D),lt.bindFramebuffer(U.FRAMEBUFFER,k)&&lt.drawBuffers(y,k),lt.viewport(dt),lt.scissor(xt),lt.setScissorTest(Ft),G){const ft=Dt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,ft.__webglTexture,V)}else if(ht){const ft=I;for(let _t=0;_t<y.textures.length;_t++){const Ct=Dt.get(y.textures[_t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_t,Ct.__webglTexture,V,ft)}}else if(y!==null&&V!==0){const ft=Dt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,V)}W=-1};function wl(y){const I=Dt.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=de.textureFormatReadable(y.format),I.__typeReadable=de.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,V,k,G,ht,yt,ft=0){if(!(y&&y.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt]),Array.isArray(_t)&&(_t=_t[0]),_t){const Ct=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,_t);try{const Nt=y.textures[ft],Kt=Nt.format,wt=Nt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);const Yt=wl(Nt);if(Yt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-k&&V>=0&&V<=y.height-G&&U.readPixels(I,V,k,G,it.convert(Kt),it.convert(wt),ht)}finally{lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(y,I,V,k,G,ht,yt,ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(I>=0&&I<=y.width-k&&V>=0&&V<=y.height-G){const Ct=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,_t);const Nt=y.textures[ft],Kt=Nt.format,wt=Nt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);const Yt=wl(Nt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const me=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,me),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(I,V,k,G,it.convert(Kt),it.convert(wt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);const oe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hf(U,oe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,me),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(me),U.deleteSync(oe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,V=0){const k=Math.pow(2,-V),G=Math.floor(y.image.width*k),ht=Math.floor(y.image.height*k),yt=I!==null?I.x:0,ft=I!==null?I.y:0;Ot.setTexture2D(y,0),lt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,yt,ft,G,ht),lt.unbindTexture()},this.copyTextureToTexture=function(y,I,V=null,k=null,G=0,ht=0){let yt,ft,_t,Ct,Nt,Kt,wt,Yt,me;const oe=y.isCompressedTexture?y.mipmaps[ht]:y.image;if(V!==null)yt=V.max.x-V.min.x,ft=V.max.y-V.min.y,_t=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Nt=V.min.y,Kt=V.isBox3?V.min.z:0;else{const Qt=Math.pow(2,-G);yt=Math.floor(y.width*Qt),ft=Math.floor(y.height*Qt),y.isDataArrayTexture?_t=oe.depth:y.isData3DTexture?_t=Math.floor(oe.depth*Qt):_t=1,Ct=0,Nt=0,Kt=0}k!==null?(wt=k.x,Yt=k.y,me=k.z):(wt=0,Yt=0,me=0);const se=it.convert(I.format),Fe=it.convert(I.type);let bt;I.isData3DTexture?(Ot.setTexture3D(I,0),bt=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ot.setTexture2DArray(I,0),bt=U.TEXTURE_2D_ARRAY):(Ot.setTexture2D(I,0),bt=U.TEXTURE_2D),lt.activeTexture(U.TEXTURE0),lt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),lt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),lt.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);const ke=lt.getParameter(U.UNPACK_ROW_LENGTH),jt=lt.getParameter(U.UNPACK_IMAGE_HEIGHT),hi=lt.getParameter(U.UNPACK_SKIP_PIXELS),Oe=lt.getParameter(U.UNPACK_SKIP_ROWS),Ns=lt.getParameter(U.UNPACK_SKIP_IMAGES);lt.pixelStorei(U.UNPACK_ROW_LENGTH,oe.width),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe.height),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt);const Zn=y.isDataArrayTexture||y.isData3DTexture,fi=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){const Qt=Dt.get(y),Re=Dt.get(I),un=Dt.get(Qt.__renderTarget),le=Dt.get(Re.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,un.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ee=0;Ee<_t;Ee++)Zn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(y).__webglTexture,G,Kt+Ee),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(I).__webglTexture,ht,me+Ee)),U.blitFramebuffer(Ct,Nt,Ct+yt,Nt+ft,wt,Yt,wt+yt,Yt+ft,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Dt.has(y)){const Qt=Dt.get(y),Re=Dt.get(I);lt.bindFramebuffer(U.READ_FRAMEBUFFER,O),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let un=0;un<_t;un++)Zn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,G,Kt+un):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qt.__webglTexture,G),fi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.__webglTexture,ht,me+un):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,ht),G!==0?U.blitFramebuffer(Ct,Nt,Ct+yt,Nt+ft,wt,Yt,wt+yt,Yt+ft,U.COLOR_BUFFER_BIT,U.NEAREST):fi?U.copyTexSubImage3D(bt,ht,wt,Yt,me+un,Ct,Nt,yt,ft):U.copyTexSubImage2D(bt,ht,wt,Yt,Ct,Nt,yt,ft);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fi?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(bt,ht,wt,Yt,me,yt,ft,_t,se,Fe,oe.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(bt,ht,wt,Yt,me,oe.width,oe.height,_t,se,oe.data):U.texSubImage3D(bt,ht,wt,Yt,me,yt,ft,_t,se,Fe,oe):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ht,wt,Yt,yt,ft,se,Fe,oe.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ht,wt,Yt,oe.width,oe.height,se,oe.data):U.texSubImage2D(U.TEXTURE_2D,ht,wt,Yt,yt,ft,se,Fe,oe);lt.pixelStorei(U.UNPACK_ROW_LENGTH,ke),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,jt),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,hi),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Oe),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ns),ht===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(bt),lt.unbindTexture()},this.initRenderTarget=function(y){Dt.get(y).__webglFramebuffer===void 0&&Ot.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ot.setTextureCube(y,0):y.isData3DTexture?Ot.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ot.setTexture2DArray(y,0):Ot.setTexture2D(y,0),lt.unbindTexture()},this.resetState=function(){X=0,B=0,J=null,lt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}const Ia=i=>{const t=new Ut(i);return[t.r,t.g,t.b]},cr=(i,t,e)=>{const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};class Rg{pos=[];nor=[];col=[];fx=[];add(t,e,n={}){const s=t.index?t.toNonIndexed():t,r=s.attributes.position,a=s.attributes.normal,o=r.count;s.computeBoundingBox();const{min:l,max:c}=s.boundingBox,h=n.rough??0,u=n.tint??(n.smooth?0:.05),f=typeof n.s=="number"?[n.s,n.s,n.s]:n.s??[1,1,1],d=new ie().compose(new F(...n.p??[0,0,0]),new li().setFromEuler(new In(...n.r??[0,0,0])),new F(f[0],f[1],f[2])),_=new kt().getNormalMatrix(d),x=Ia(e),g=n.up?Ia(n.up):null,m=n.cap?Ia(n.cap):null,v=[new F,new F,new F],T=new F,S=new F,R=new F,b=d.determinant()<0;for(let p=0;p<o;p+=3){const E=[0,0,0];for(let A=0;A<3;A++){const L=v[A].fromBufferAttribute(r,p+A);if(E[A]=(L.y-l.y)/(c.y-l.y||1),h){const N=[L.x,L.y,L.z].map(D=>Math.round(D*50)/50);L.x+=(cr(N[0],N[1],N[2])-.5)*h*2,L.y+=(cr(N[1],N[2],N[0])-.5)*h*2,L.z+=(cr(N[2],N[0],N[1])-.5)*h*2}L.applyMatrix4(d)}R.crossVectors(S.subVectors(v[1],v[0]),T.subVectors(v[2],v[0])).normalize(),b&&R.negate();const w=1+(cr(v[0].x+p,v[1].y,v[2].z)-.5)*2*u;for(const A of b?[0,2,1]:[0,1,2]){const L=v[A];this.pos.push(L.x,L.y,L.z),n.smooth?(T.fromBufferAttribute(a,p+A).applyMatrix3(_).normalize(),this.nor.push(T.x,T.y,T.z)):this.nor.push(R.x,R.y,R.z);const N=m&&R.y>(n.capAt??.55)?m:null,D=g?E[A]:0;for(let O=0;O<3;O++)this.col.push((N?N[O]:g?x[O]+(g[O]-x[O])*D:x[O])*w);this.fx.push(n.glow??0,(n.sway??0)*Math.max(0,L.y))}}return this}box(t,e,n,s,r){return this.add(new Qi(t,e,n),s,r)}cone(t,e,n,s,r){return this.add(new Xr(t,e,n),s,r)}cyl(t,e,n,s,r,a){return this.add(new Wr(t,e,n,s),r,a)}rock(t,e,n,s=1){return this.add(new il(t,s),e,{rough:t*.12,...n})}ball(t,e,n,s=16){return this.add(new Cs(t,s,Math.round(s*.7)),e,{smooth:!0,...n})}ring(t,e,n,s,r=Math.PI*2,a=16){return this.add(new rl(t,e,6,a,r),n,{smooth:!0,...s})}turned(t,e,n,s){return this.add(new sl(t.map(([r,a])=>new zt(r,a)),e),n,s)}prism(t,e,n,s,r){const a=t/2,o=n/2,l=[[-a,0,o],[a,0,o],[0,e,o],[a,0,-o],[-a,0,-o],[0,e,-o],[a,0,o],[a,0,-o],[0,e,-o],[a,0,o],[0,e,-o],[0,e,o],[-a,0,-o],[-a,0,o],[0,e,o],[-a,0,-o],[0,e,o],[0,e,-o],[-a,0,-o],[a,0,-o],[a,0,o],[-a,0,-o],[a,0,o],[-a,0,o]],c=new ve;return c.setAttribute("position",new qt(l.flat(),3)),c.computeVertexNormals(),this.add(c,s,r)}flat(t,e,n){const s=[];for(let a=1;a<t.length-1;a++)s.push(t[0],t[a],t[a+1],t[0],t[a+1],t[a]);const r=new ve;return r.setAttribute("position",new qt(s.flat(),3)),r.computeVertexNormals(),this.add(r,e,n)}done(t=!1){if(t){const n=(s,r)=>s.filter((a,o)=>this.nor[Math.floor(o/r/3)*9+1]>-.9);this.pos=n(this.pos,3),this.col=n(this.col,3),this.fx=n(this.fx,2),this.nor=n(this.nor,3)}const e=new ve;return e.setAttribute("position",new qt(this.pos,3)),e.setAttribute("normal",new qt(this.nor,3)),e.setAttribute("color",new qt(this.col,3)),e.setAttribute("fx",new qt(this.fx,2)),e}}const Pt=()=>new Rg,Le={uTime:{value:0},uBend:{value:new zt(0,-.0011)},uGlow:{value:.4},uNear:{value:0},uRim:{value:new Ut("#ffffff")}},zh="mvPosition.xy += uBend * mvPosition.z * mvPosition.z;";function vr(i="still"){const t=new Eu({vertexColors:!0});return i==="figure"&&(t.side=An),t.customProgramCacheKey=()=>`marigold-${i}`,t.onBeforeCompile=e=>{Object.assign(e.uniforms,Le);const n="float sa = uTime * 2.4 - iw.x * 0.16 - iw.z * 0.16; mat2 sm = mat2(cos(sa), sin(sa), -sin(sa), cos(sa));";e.vertexShader=`attribute vec2 fx; uniform float uTime; uniform vec2 uBend; varying float vGlow, vUp;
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
        vUp = transformed.y * ${i==="still"?"1.0":"0.0"};`).replace("#include <project_vertex>",`#include <project_vertex>
${zh}
gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=`varying float vGlow, vUp; uniform float uGlow, uNear; uniform vec3 uRim;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        ${i==="still"?`if (uNear > 0.0 && vUp > 0.45 && vUp < 4.4) {
          // what the runner has just passed would hide the view, so it dissolves in front of the camera
          vec2 q = mod(gl_FragCoord.xy, 4.0); float grain = fract((floor(q.x) * 5.0 + floor(q.y) * 7.0 + floor(q.x) * floor(q.y) * 3.0) / 16.0 + 0.03);
          if (smoothstep(2.6, 5.6, vViewPosition.z) < grain * uNear) discard;
        }`:""}`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow;
        ${i==="spin"?"totalEmissiveRadiance += diffuseColor.rgb * 0.15;":""}
        ${i==="figure"?"float edge = 1.0 - max(dot(normalize(vViewPosition), normal), 0.0); totalEmissiveRadiance += uRim * edge * edge * edge * 0.3 + diffuseColor.rgb * 0.08;":""}`)},t}const Na=new ie,Cg=new li,Pg=new In,Lg=new F,Ua=new F;class Dg{constructor(t,e,n,s=!0,r=!1){this.cap=n,this.mesh=new gu(t,e,n),this.mesh.instanceMatrix.setUsage(xs),this.mesh.onBeforeShadow=()=>{this.mesh.count=Math.min(this.shade,this.list.length)},this.mesh.onBeforeRender=()=>{this.mesh.count=Math.min(this.seen,this.list.length)},this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=s,this.mesh.receiveShadow=r,this.mesh.visible=!1}cap;mesh;list=[];add(t,e,n,s=0,r=1){this.list.length>=this.cap&&this.grow();const a={k:this.list.length,pool:this,x:t,z:n};return this.list.push(a),this.set(a,t,e,n,s,r),this.mesh.visible=!0,this.shade=this.seen=this.list.length,this.stale=!0,a}set(t,e,n,s,r=0,a=1,o=0,l=0){typeof a=="number"?Ua.setScalar(a):Ua.set(...a),t.x=e,t.z=s,this.mesh.setMatrixAt(t.k,Na.compose(Lg.set(e,n,s),Cg.setFromEuler(Pg.set(o,r,l,"YXZ")),Ua)),this.mesh.instanceMatrix.needsUpdate=!0}drop(t){const e=this.list.pop();e!==t&&(this.mesh.getMatrixAt(e.k,Na),this.mesh.setMatrixAt(t.k,Na),e.k=t.k,this.list[t.k]=e),this.mesh.visible=this.list.length>0,this.mesh.instanceMatrix.needsUpdate=!0,t.k=-1,this.shade=this.seen=this.list.length,this.stale=!0}get size(){return this.list.length}grow(){this.mesh.dispatchEvent({type:"dispose"});const t=this.mesh.instanceMatrix,e=new Io(new Float32Array(this.cap*32),16);e.array.set(t.array),e.setUsage(xs),this.mesh.instanceMatrix=e,this.cap*=2}shade=0;seen=0;stale=!1;swap(t,e){if(t===e)return;const n=this.mesh.instanceMatrix.array,s=this.list[t],r=this.list[e];for(let a=0,o=t*16,l=e*16;a<16;a++,o++,l++){const c=n[o];n[o]=n[l],n[l]=c}this.list[t]=r,this.list[e]=s,r.k=t,s.k=e,this.mesh.instanceMatrix.needsUpdate=!0}sort(t){let e=0;const n=this.list;if(this.mesh.castShadow)for(let r=0;r<n.length;r++)Math.abs(n[r].x-t.sx)<34&&Math.abs(n[r].z-t.sz)<34&&this.swap(r,e++);this.shade=e;for(let r=e;r<n.length;r++){const a=n[r].x-t.x,o=n[r].z-t.z,l=Math.hypot(a,o);(l<13||l<t.far&&(a*t.fx+o*t.fz)/l>t.cos)&&this.swap(r,e++)}this.seen=e,this.stale=!1}}const kh=["#3f7fd0","#f4f1ea","#d6453d","#3f9d5a","#f2c23d"],$i="#ff9416",wi="#ffc928",Zr="#6b4a2f",Fa="#3a2618",Nr=(i,t,e=0)=>Array.from({length:i},(n,s)=>{const r=s/i*Math.PI*2+e;return[Math.cos(r)*t,Math.sin(r)*t,r]}),Jr=(i,t,e,n,s)=>{for(let r=0;r<=n;r++){const a=r/n;s([i[0]+(t[0]-i[0])*a,i[1]+(t[1]-i[1])*a-e*4*a*(1-a),i[2]+(t[2]-i[2])*a],r,a)}},Ur=(i,t,e,n,s=.03,r="#8a6a45",a=8)=>{let o=null;Jr(t,e,n,a,l=>{if(o){const c=l[0]-o[0],h=l[1]-o[1],u=l[2]-o[2],f=Math.hypot(c,h,u);i.box(s,s,f,r,{p:[(l[0]+o[0])/2,(l[1]+o[1])/2,(l[2]+o[2])/2],r:[-Math.asin(h/f),Math.atan2(c,u),0]})}o=l})},qn=(i,t,e,n,s,r=.13)=>Jr(t,e,n,s,(a,o)=>cl(i,r,o%3?$i:wi,a,.5,o)),Fr=(i,t,e,n,s,r=.42)=>{Ur(i,t,e,n,.025,"#cfc6b4");const a=e[0]-t[0],o=e[2]-t[2],l=Math.hypot(a,o),c=a/l,h=o/l;Jr(t,e,n,s,(u,f)=>{if(f===s)return;const d=l/s*.82,_=u[0],x=u[2],g=u[1]-.02;i.flat([[_,g,x],[_+c*d,g-.02,x+h*d],[_+c*d*.96,g-r,x+h*d*.96+.05],[_+c*d*.04,g-r,x+h*d*.04+.05]],kh[f%5],{sway:.014,glow:.12})})},Oa=(i=!1,t=0)=>{const e=Pt().cyl(.16,.28,1.6,6,"#5b3b26",{p:[0,.8,0]}),n=4;for(let s=0;s<n;s++){const r=1.9-s*.4,a=2.1-s*.2;e.cone(r,a,8,i?"#2f6b62":["#1f6b3f","#2a7a3e"][t],{p:[0,2+s*1.25,0],r:[0,s*.8,0],up:i?"#4d8c80":["#4f9a48","#6fae4a"][t],rough:.13,sway:.006,...i?{cap:"#f4faff",capAt:.42}:{}})}return e.done()},Ba=i=>{const t=[["#d92b55","#ff6b8f"],["#e84f86","#ffa0bf"],["#c81f3f","#f4516a"]][i],e=Pt().cyl(.13,.26,1.7,6,"#6a4630",{p:[0,.8,0],r:[0,0,.08]}).cyl(.08,.14,1.3,5,"#6a4630",{p:[.45,1.9,0],r:[0,0,-.7]}).cyl(.08,.14,1.3,5,"#6a4630",{p:[-.45,1.8,.2],r:[.2,0,.7]});return[[0,2.9,0,1.25],[1.05,2.5,.2,.92],[-1.05,2.4,.3,.95],[.2,2.45,-.95,.9],[-.2,2.3,1,.85],[.35,3.65,.1,.78]].forEach(([s,r,a,o],l)=>{e.rock(o*.96,"#2f7040",{p:[s,r-.18,a],up:"#4f9446",rough:.1,sway:.008},0),e.rock(o,t[0],{p:[s,r+.12,a],up:t[1],s:[1.02,.86,1.02],rough:.17,sway:.008,r:[l,l*1.7,0],tint:.12,glow:.1})}),e.done()},za=(i,t,e)=>Pt().rock(1,i,{s:[1.2,.8,1],p:[0,.35,0],r:[e,e*2,0],cap:t,rough:.2,tint:.1}).rock(.5,i,{p:[1.05,.15,.4],r:[e*2,1,0],cap:t,rough:.1}).done(),Ig=()=>{const i=Pt();for(let t=0;t<6;t++){const e=t*2.4,n=Math.cos(e)*.55,s=Math.sin(e)*.55,r=5+t%3*.9,a=.1+t%2*.05;for(let o=0;o<4;o++)i.cyl(.075,.085,r/4-.03,6,o%2?"#8fb84e":"#7aa843",{p:[n+Math.cos(e)*a*o*.9,r/4*(o+.5),s+Math.sin(e)*a*o*.9],r:[Math.sin(e)*a,0,-Math.cos(e)*a],sway:.012});for(let o=0;o<7;o++){const l=o*1.9+t,c=r*(.45+o*.085);i.cone(.13,1.1,3,"#5c9a3c",{p:[n*1.7+Math.cos(l)*.5,c,s*1.7+Math.sin(l)*.5],r:[Math.sin(l)*1.9,0,-Math.cos(l)*1.9],up:"#a8d062",sway:.014})}}return i.done()},Lc=(i,t,e=7,n=.75)=>{const s=Pt();for(let r=0;r<e;r++){const a=r*2.4,o=.1+r%3*.12;s.cone(.07,n*(.7+r%3*.22),3,i,{p:[Math.cos(a)*o,n*.36,Math.sin(a)*o],r:[Math.sin(a)*.35,a,-Math.cos(a)*.35],up:t,sway:.09})}return s.done()},Dc=(i,t,e=0)=>{const n=Pt().rock(.6,i,{p:[0,.35,0],s:[1.15,.8,1.1],rough:.12,up:"#5fa348"}).rock(.42,i,{p:[.55,.25,.25],rough:.05},0);for(let s=0;s<12;s++){const r=s*2.4,a=.62*Math.sqrt((s+.6)/12);cl(n,.14,t[s%t.length],[Math.cos(r)*a*1.1,.82-a*a*.75,Math.sin(r)*a],e,s)}return n.done()},Ng=(i,t)=>{const e=Pt().cyl(.22,.42,2.4,7,"#6d4c33",{p:[0,1.2,0]}).cyl(.1,.18,1.5,5,"#6d4c33",{p:[.6,2.6,0],r:[0,0,-.7]});return[[0,4.1,0,1.7],[1.4,3.5,.3,1.15],[-1.3,3.6,-.2,1.25],[.2,3.5,1.3,1.1],[0,3.6,-1.3,1.1],[.4,5.1,.1,1.05]].forEach(([n,s,r,a])=>e.rock(a,i,{p:[n,s,r],up:t,rough:.17,s:[1,.85,1],sway:.005,tint:.09})),e.done()},Ic=i=>{const n=["#b5532c","#c26a35"][i],s=Pt();s.box(5.2+1,.4,4+1.4,"#8d6a4a",{p:[0,.1,0]}).box(5.2,1.7,4,n,{p:[0,1.1,0]}).box(5.2,1.6,4,"#f5e6c8",{p:[0,2.7,0]}),s.prism(6,1.9,5.2+1.3,"#d29a45",{p:[0,3.45,0],r:[0,Math.PI/2,0],up:"#eec06a",tint:.1}).box(5.2+1.4,.16,.2,"#a87430",{p:[0,5.32,0]});for(const r of[4/2+.03,-4/2-.03]){s.box(.95,1.5,.1,Fa,{p:[-.9,.95,r]}).box(1.15,.12,.16,"#3f7f9a",{p:[-.9,1.75,r]});for(const a of[-1.5,0,1.5])s.box(.8,.75,.1,"#3f7f9a",{p:[a,2.75,r]}).box(.6,.55,.12,Fa,{p:[a,2.75,r]});s.box(.8,.7,.1,"#3f7f9a",{p:[1.2,1.25,r]}).box(.6,.5,.12,Fa,{p:[1.2,1.25,r]});for(let a=0;a<9;a++)s.cone(.09,.42,5,"#ffc02e",{p:[-2+a*.5,3.35,r*1.17],r:[Math.PI,0,0],sway:.004})}return s.done()},Gh=()=>Pt().cyl(.95,1.1,1.3,11,"#d9a23c",{p:[0,.65,0],up:"#ecc063",rough:.08,tint:.12}).cone(1.35,1.5,11,"#e0ad45",{p:[0,1.95,0],up:"#f8d680",rough:.09,tint:.12}).cyl(.05,.05,1,5,Zr,{p:[0,2.8,0]}).done(),Ug=()=>{const i=Pt();for(const[t,e]of[[-1.7,1.5],[1.7,1.5],[-1.7,-1.5],[1.7,-1.5]]){const n=Math.hypot(t,7.4,e);i.cyl(.07,.11,n,6,"#9db04c",{p:[t/2,3.7,e/2],r:[-Math.atan2(e,7.4),0,Math.atan2(t,7.4)]})}return i.box(.05,5.4,.05,"#c9b48a",{p:[-.35,4.4,0]}).box(.05,5.4,.05,"#c9b48a",{p:[.35,4.4,0]}).box(1,.08,.35,Zr,{p:[0,1.7,0]}),qn(i,[-.9,6.2,.75],[.9,6.2,.75],.5,8),i.done()},Fg=()=>{const i=Pt();return[[0,0,2.6,.5,0],[.6,.2,1.7,.36,-.25],[-.55,.3,1.9,.38,.28],[.1,-.6,1.4,.34,.1]].forEach(([t,e,n,s,r])=>i.cone(s,n,5,"#6fb6e6",{p:[t,n/2-.1,e],r:[0,t*3,r],up:"#e8f8ff",glow:.25,rough:.04})),i.done()},Nc=(i,t)=>Pt().prism(2.8,1.8,3.4,i,{p:[0,0,0],up:t}).flat([[-.5,0,1.73],[.5,0,1.73],[0,1.25,1.73]],"#402a1c").cyl(.03,.03,.7,4,Zr,{p:[0,2,1.65]}).flat([[0,2.35,1.65],[.5,2.2,1.65],[0,2.05,1.65]],"#d6453d",{sway:.02}).done(),Og=()=>{const i=Pt();return[.62,.5,.4,.3,.2].forEach((t,e)=>i.rock(t,["#8b93a3","#a3a9b5","#7e8797"][e%3],{p:[e%2*.08,.2+e*.42-e*e*.02,0],s:[1.15,.55,1.05],r:[0,e*2,0],rough:.05})),i.done()},Bg=()=>{const i=Pt().box(4,.7,4,"#f3f1ec",{p:[0,.3,0]}).box(3.2,.6,3.2,"#fbfaf6",{p:[0,.95,0]}).box(2.5,.5,2.5,"#f3f1ec",{p:[0,1.5,0]});i.ball(1.2,"#fffdf8",{p:[0,2.2,0],s:[1,.85,1]},18).box(.85,.7,.85,"#f0b93a",{p:[0,3.4,0],glow:.2}).cone(.42,1.9,10,"#f0b93a",{p:[0,4.7,0],glow:.2}).ball(.15,"#ffe28a",{p:[0,5.75,0],glow:.4},8);for(const[t,e]of Nr(4,4.2,Math.PI/4))Fr(i,[0,5.5,0],[t,.7,e],.5,10,.3);return i.done()},zg=()=>{const i=Pt();for(const t of[-6.4,6.4])i.cyl(.07,.11,6.4,6,"#8a5a38",{p:[t,2.7,0]}).ball(.13,"#f0b93a",{p:[t,5.95,0]},8);return Fr(i,[-6.4,5.75,0],[6.4,5.75,0],.75,20,.5),i.done()},hs=(i,t=!1)=>{const e=[5.4,4.6,6][i],n=4.6,s=[3,4,2][i],r=["#a8452f","#8f3b2c","#b55a3a"][i],a=2.5,o=Pt();o.box(e+.5,.3,n+.5,"#77605a",{p:[0,.1,0]});for(let c=0;c<s;c++){const h=.25+c*a;o.box(e,a,n,r,{p:[0,h+a/2,0],tint:.03}).box(e+.18,.16,n+.18,"#5a2f22",{p:[0,h+a,0]});for(const u of t?[n/2,-n/2]:[n/2])for(let f=0;f<3;f++){const d=(f-1)*(e/3.1),_=(f*7+c*5+i*3)%4!==0,x=u>0?.05:-.05;if(t){o.box(1.15,1.35,.1,"#3b2015",{p:[d,h+1.35,u]}).box(.85,1.05,.16,_?"#ffb44d":"#2c1c22",{p:[d,h+1.35,u+x*.5],glow:_?1:0});continue}if(c===0&&f===1){o.box(1.15,1.9,.12,"#3b2015",{p:[d,h+.95,u+x]}).box(.85,1.65,.16,"#ffb44d",{p:[d,h+.85,u+x],glow:.9}).box(.08,1.7,.2,"#3b2015",{p:[d,h+.85,u+x]});continue}o.box(1.1,1.3,.14,"#3b2015",{p:[d,h+1.35,u+x]}).box(.8,1,.18,_?"#ffb44d":"#2c1c22",{p:[d,h+1.35,u+x],glow:_?1:0}),o.box(.07,1,.22,"#3b2015",{p:[d,h+1.35,u+x]}).box(.8,.07,.22,"#3b2015",{p:[d,h+1.35,u+x]}).box(1.4,.1,.3,"#5a3323",{p:[d,h+.65,u+x*2]})}}const l=.25+s*a;return o.prism(n+2.2,1.6,e+1.4,"#7a3b2e",{p:[0,l-.05,0],r:[0,Math.PI/2,0],up:"#a4553d",tint:.09}),t||qn(o,[-e/2,l-.3,n/2+.35],[e/2,l-.3,n/2+.35],.45,16,.12),o.done()},kg=()=>{const i=Pt();return[6.6,5.6,4.6].forEach((t,e)=>i.box(t,.5,t,["#8a4a38","#9a5540","#8a4a38"][e],{p:[0,.25+e*.5,0]})),[[3,3.3,6.4],[2.2,2.4,4.8],[1.4,1.8,3.3]].forEach(([t,e,n],s)=>{const r=[1.5,5.5,8.7][s];i.box(t,e,t,"#8f3b2c",{p:[0,r+e/2,0]});for(const[a,o]of[[0,1],[0,-1],[1,0],[-1,0]])i.box(a?.1:t*.5,e*.55,o?.1:t*.5,"#ffb44d",{p:[a*t/2,r+e*.42,o*t/2],glow:1});i.add(Hh(),"#6e3329",{p:[0,r+e+.55,0],s:[n/2,1.25,n/2],up:s===2?"#e9ab35":"#a4553d",r:[0,Math.PI/4,0]}).box(n*.98,.1,n*.98,"#e0a436",{p:[0,r+e-.06,0],glow:.35})}),i.cone(.22,1.5,8,"#f3bf45",{p:[0,12.3,0],glow:.5}).ball(.26,"#ffd76a",{p:[0,11.7,0],glow:.5},10),i.done()},Hh=()=>new Xr(1.414,1,4),Gg=()=>{const i=Pt().cyl(.06,.1,3.4,6,"#2f2438",{p:[0,1.7,0]}).box(.7,.06,.06,"#2f2438",{p:[.3,3.35,0]});return i.cyl(.2,.15,.42,6,"#ffc35a",{p:[.6,3,0],glow:1.5}).cone(.27,.2,6,"#8a2f3a",{p:[.6,3.3,0]}),i.done()},Hg=()=>{const i=Pt();for(let t=0;t<3;t++){const e=-1.33+t*1.33;i.cyl(.17,.09,.12,8,"#b5562f",{p:[0,.07,e]}).cone(.065,.24,6,"#ffd257",{p:[0,.25,e],glow:2.2,sway:.03})}return i.done()},Vg=()=>{const i=Pt();for(const t of[-6,6])i.cyl(.06,.09,6.4,6,"#2f2438",{p:[t,2.8,0]});return qn(i,[-6,5.9,0],[6,5.9,0],.9,44,.13),Ur(i,[-6,5.4,.1],[6,5.4,.1],.7,.02,"#2f2438",10),Jr([-6,5.4,.1],[6,5.4,.1],.7,14,(t,e)=>cl(i,.1,["#ffd257","#ff7f6b","#7fd6ff","#ffb0e0"][e%4],[t[0],t[1]-.12,t[2]],1.6)),i.done()},Wg=()=>{const i=Pt().box(2.6,.9,1.1,"#6b4026",{p:[0,.45,0]});for(const[t,e]of[[-1.25,.5],[1.25,.5],[-1.25,-.5],[1.25,-.5]])i.box(.08,2.3,.08,"#4a2a18",{p:[t,1.15,e]});for(let t=0;t<6;t++)i.box(.45,.08,1.7,t%2?"#f7ead2":"#d2433f",{p:[-1.12+t*.45,2.35,.1],r:[.16,0,0],glow:.15});for(let t=0;t<3;t++){i.cyl(.34,.26,.25,9,"#b98a4a",{p:[-.85+t*.85,1.02,0]});for(let e=0;e<7;e++)i.rock(.12,[$i,wi,"#e8456b"][t],{p:[-.85+t*.85+Math.cos(e*2.4)*.17,1.2,Math.sin(e*2.4)*.17],rough:0,glow:.35},0)}return i.done()},Xg=()=>Pt().cyl(.42,.3,.85,8,"#ffa94a",{up:"#ff7a3c",glow:1.5}).ball(.42,"#ff8a42",{p:[0,.42,0],s:[1,.35,1],glow:1.4},8).done(),qg=()=>{const i=Pt();for(const[t,e,n]of Nr(8,.55))i.rock(.16,"#8d8a8a",{p:[t,.08,e],r:[n,n,0]},0);for(let t=0;t<3;t++)i.cyl(.07,.07,.9,5,Zr,{p:[0,.14,0],r:[Math.PI/2-.2,t*1.05,0]});return i.cone(.24,.8,6,"#ff7a1c",{p:[0,.5,0],glow:2,sway:.12}).cone(.14,.55,6,"#ffe07a",{p:[.03,.42,.05],glow:2.4,sway:.14}),i.done()},Yg=()=>{const i=Pt().cyl(.42,.27,.62,10,"#c08a45",{p:[0,.31,0],up:"#dcae68",tint:.14}).ring(.42,.04,"#9b6b31",{p:[0,.62,0],r:[Math.PI/2,0,0]});for(let t=0;t<15;t++){const e=.34*Math.sqrt((t+.4)/15),n=t*2.4;i.rock(.14,t%3?$i:wi,{p:[Math.cos(n)*e,.78-e*e,Math.sin(n)*e],rough:0,r:[t,t,0],glow:.2},0)}return i.done()},ll=[["#a89e8b","#b4aa96","#9e9481","#a6a688"],["#d0a068","#d6a970","#cb9a62","#dab078"],["#a9b7cd","#b4c1d5","#a1b0c7","#bccadc"],["#a34e3b","#ad5642","#994636","#b26049"]],$g=["#5f4a35","#a87443","#dfeaf5","#4a2630"],Kg=(i,t)=>{const e=Pt(),n=2.62,s=4,r=[3,3,3,5][i],a=[2,2,2,2][i];e.box(n,.5,s,$g[i],{p:[0,-.31,0]});let o=t*7;for(let l=0;l<r;l++){const c=i===3?l%2*.5:0,h=[0];for(let u=1;u<a;u++)h.push(u/a+(i===3?l%2?.16:-.16:((o=(o*13+7)%31)/31-.5)*.3));h.push(1);for(let u=0;u<a;u++){const f=h[u]*n-n/2,d=h[u+1]*n-n/2,_=i===1?.025:.06;o=(o*13+11)%97;const x=d-f-_,g=s/r-_,m=(o%5-2)*.008;e.box(x,.12,g,ll[i][o%4],{p:[(f+d)/2+c*.02,-.06+m,-s/2+(l+.5)*(s/r)],r:[0,i===3||i===1?0:(o%7-3)*.012,0],tint:.03})}}return e.done(!0)},Zg=()=>{const i=Pt();for(let t=0;t<7;t++)i.box(2.6,.12,.47,["#9a6b40","#86592f","#ab7a4b"][t*5%3],{p:[0,-.06,-1.72+t*.573],r:[0,(t%3-1)*.02,0]});for(const t of[-1,1])i.box(.12,.14,4,"#5f3d22",{p:[t,-.2,0]});return i.done(!0)},Jg=()=>{const i=Pt();for(const t of[-4.05,4.05])i.cyl(.08,.1,1.7,6,"#6e4627",{p:[t,.55,-2]}),Ur(i,[t,1.3,-2],[t,1.3,2],.18,.055,"#b4935f",5),Ur(i,[t,.7,-2],[t,.7,2],.12,.04,"#b4935f",4);return Fr(i,[-4.08,1.22,-2],[-4.08,1.22,2],.18,6,.3),Fr(i,[4.08,1.22,-2],[4.08,1.22,2],.18,6,.3),i.done()},Qg=i=>{const t=Pt(),e=[["#8f8f7a","#7da05a"],["#c98f55","#e6c37e"],["#93a4bd","#f2f8ff"],["#7d6a72","#9b8790"]][i];for(const n of[-4.12,4.12])for(let s=0;s<3;s++)t.rock(.24,e[0],{p:[n+(s%2-.5)*.08,0,-1.35+s*1.33],s:[.9,.75,1.5+s%2*.5],cap:e[1],r:[0,s,0],rough:.05},0);return t.done(!0)},Uc=i=>{const t=Pt();for(const e of[-1.5,1.5])t.cyl(.11,.14,3.2,6,"#5a3a22",{p:[e,1.6,0]});t.box(4.2,1.7,.2,"#8a5a32",{p:[0,2.6,0]}).box(4.4,.14,.28,"#5a3a22",{p:[0,3.48,0]}).box(4.4,.14,.28,"#5a3a22",{p:[0,1.72,0]});for(const e of[.12,-.12])for(let n=0;n<3;n++){const s=(n-1)*1.15*i;t.flat([[s-.32*i,3.2,e],[s+.06*i,3.2,e],[s+.46*i,2.6,e],[s+.06*i,2,e],[s-.32*i,2,e],[s+.08*i,2.6,e]].map(r=>r).slice(0,3).concat([[s+.08*i,2.6,e]]),"#ffc23d",{glow:1.1}),t.flat([[s+.08*i,2.6,e],[s+.46*i,2.6,e],[s+.06*i,2,e],[s-.32*i,2,e]],"#ffc23d",{glow:1.1})}return qn(t,[-2.1,3.5,.2],[2.1,3.5,.2],.35,14,.12),t.done()},jg=i=>{const t=Pt();for(let e=0;e<6;e++)for(let n=0;n<2;n++)t.box(1.4,.48,.65,ll[i][(e*3+n)%4],{p:[-3.6+e*1.44+(n?.1:-.1),.22+n*.48,0],rough:.03,...i===2?{cap:"#f2f8ff"}:i===0?{cap:"#7da05a"}:{}});return t.done()},t_=i=>{const t=["#8f8f7a","#b5532c","#8f9db5","#8f3b2c"][i],e=["#6b4a2f","#7a4a26","#5a6a86","#3b2015"][i],n=Pt();for(const s of[-5.3,5.3]){n.box(1.7,.8,1.7,t,{p:[s,.2,0]}).box(1.2,7.2,1.2,t,{p:[s,4,0],tint:.05}).box(1.6,.3,1.6,e,{p:[s,7.6,0]});for(let r=0;r<3;r++)n.box(1.3,.12,1.3,e,{p:[s,1.8+r*1.9,0]})}return n.box(12.6,.7,1.3,e,{p:[0,8.05,0]}).prism(2.8,1.2,14,["#5c7d3c","#d29a45","#eef6ff","#a4553d"][i],{p:[0,8.4,0],r:[0,Math.PI/2,0]}).ball(.35,"#f3bf45",{p:[0,9.8,0],glow:.6},10),qn(n,[-4.6,7.6,.7],[0,7.6,.7],1.1,22,.17),qn(n,[0,7.6,.7],[4.6,7.6,.7],1.1,22,.17),n.done()},Fc=(i,t,e,n,s)=>{const r=Math.max(2,Math.round((e-t)/.52)),a=(e-t)/r;for(let o=0;o<r;o++){const l=t+(o+.5)*a;i.box(a*.98,1.2,.1,o%2?n:s,{p:[l,2,0],glow:.22}).cone(a*.46,.3,4,wi,{p:[l,1.27,0],r:[Math.PI,Math.PI/4,0],s:[1,1,.35],glow:.4})}},e_={low:i=>{const t=Pt();if(i===0&&t.cyl(.62,.78,.72,9,"#7a5236",{p:[0,.36,0],rough:.05,cap:"#e3bd86"}).cyl(.4,.4,.02,9,"#c4935a",{p:[0,.75,0]}).cone(.2,.18,8,"#e5483f",{p:[.72,.42,.4]}).cyl(.06,.07,.36,6,"#fff1dc",{p:[.72,.18,.4]}).cone(.15,.14,8,"#e5483f",{p:[-.7,.3,.45]}).cyl(.045,.05,.25,6,"#fff1dc",{p:[-.7,.12,.45]}),i===1&&[[-.5,.36,0,.42],[.42,.38,.05,.45],[-.02,.28,.42,.3]].forEach(([e,n,s,r],a)=>{for(let o=0;o<6;o++)t.ball(r*.64,["#f08a24","#e87817"][o%2],{p:[e+Math.cos(o*1.047)*r*.48,n,s+Math.sin(o*1.047)*r*.48],s:[.86,1,.86]},7);t.cyl(.04,.06,.2,5,"#5c7d3c",{p:[e,n+r*.68,s],r:[0,0,.3-a*.2]})}),i===2&&t.rock(.62,"#7fc0ea",{p:[-.2,.32,0],up:"#dff4ff",glow:.15,rough:.1},0).rock(.45,"#8fcbef",{p:[.55,.24,.1],up:"#eefaff",glow:.15,r:[1,2,0]},0).rock(.3,"#a9d9f5",{p:[0,.2,.5],r:[2,1,0],glow:.15},0),i===3)for(const[e,n,s]of[[-.5,0,0],[.5,.05,1],[0,.35,2]]){t.turned([[.2,0],[.38,.14],[.4,.32],[.2,.5],[.27,.6]],10,"#d6862f",{p:[e,0,n],up:"#f4b85a",smooth:!0,glow:.25});for(let r=0;r<5;r++)t.rock(.11,[$i,wi,"#e8456b"][s],{p:[e+Math.cos(r*1.26)*.13,.66,n+Math.sin(r*1.26)*.13],rough:0,glow:.5},0)}return t.done()},bar:i=>{const t=Pt();if(i===0){t.cyl(.4,.44,8.2,9,"#75502f",{p:[0,.4,0],r:[0,0,Math.PI/2],rough:.05,cap:"#6d9a4a",capAt:.75,tint:.1});for(const e of[-4.12,4.12])t.cyl(.36,.36,.04,9,"#e0b67c",{p:[e,.4,0],r:[0,0,Math.PI/2]});t.cyl(.08,.13,.6,5,"#75502f",{p:[1.6,.8,.1],r:[.3,0,-.5]})}if(i===1){for(let e=0;e<5;e++)for(const n of[-.5,.5])t.cyl(.05,.06,1.15,6,"#b9a24c",{p:[-3.8+e*1.9,.45,0],r:[n,0,0]});for(const e of[.42,.74])t.cyl(.075,.075,8.2,7,"#d3bd62",{p:[0,e,0],r:[0,0,Math.PI/2]});qn(t,[-4,.74,.12],[0,.74,.12],.25,16,.1),qn(t,[0,.74,.12],[4,.74,.12],.25,16,.1)}if(i===2)for(let e=0;e<8;e++)t.rock(.62,e%2?"#8ccaf0":"#a8daf6",{p:[-3.7+e*1.05,.26,0],s:[1,.85,.75],cap:"#f6fbff",r:[0,e,0],rough:.1,glow:.12});if(i===3){for(let e=0;e<8;e++)for(let n=0;n<2;n++)t.box(.98,.3,.55,ll[3][(e+n)%4],{p:[-3.55+e*1.02+(n?.12:-.12),.16+n*.31,0]});t.box(8.3,.1,.7,"#5a2f22",{p:[0,.67,0]});for(let e=0;e<6;e++)t.cyl(.13,.07,.08,7,"#d9743c",{p:[-3.4+e*1.36,.75,0]}).cone(.05,.17,5,"#ffd257",{p:[-3.4+e*1.36,.86,0],glow:2.2})}return t.done()},high:i=>{const t=Pt(),e=[["#c2352f","#f4e6cc"],["#e07b1f","#fff0cf"],["#2f6fca","#f4f8ff"],["#b3264a","#ffd9a0"]][i];for(const n of[-1.2,1.2])t.cyl(.09,.12,2.9,6,["#6b4a2f","#b9a24c","#5f4a3a","#3b2015"][i],{p:[n,1.45,0]});return t.cyl(.1,.1,2.9,6,["#6b4a2f","#b9a24c","#5f4a3a","#3b2015"][i],{p:[0,2.72,0],r:[0,0,Math.PI/2]}),Fc(t,-1.08,1.08,e[0],e[1]),t.done()},beam:i=>{const t=Pt();if(i===0){t.cyl(.55,.66,9.6,9,"#6d4a2c",{p:[0,1.88,0],r:[0,0,Math.PI/2+.03],rough:.07,cap:"#6d9a4a",capAt:.6,tint:.1}).rock(1.15,"#8f8f7a",{p:[-4.9,.6,0],cap:"#7da05a"}).rock(1.15,"#8f8f7a",{p:[4.9,.6,0],cap:"#7da05a"});for(let e=0;e<15;e++)t.cone(.16,.42+e%3*.12,4,"#4f8a3c",{p:[-3.8+e*.54,1.32,.16*(e%2*2-1)],r:[Math.PI,0,0],up:"#8abf52"})}else if(i===2){t.cyl(.5,.5,9.4,7,"#8ccaf0",{p:[0,2.35,0],r:[0,0,Math.PI/2],rough:.09,cap:"#f6fbff",capAt:.4,glow:.12});for(const e of[-4.7,4.7])t.cyl(.5,.9,2.7,7,"#7fc0ea",{p:[e,1.2,0],cap:"#f6fbff",rough:.08,glow:.12});for(let e=0;e<17;e++)t.cone(.17,.62+e%3*.16,5,"#bfe6fb",{p:[-4+e*.5,1.62-e%3*.06,0],r:[Math.PI,0,0],glow:.3})}else{const e=i===1?"#b9a24c":"#3b2015",n=i===1?["#e07b1f","#fff0cf"]:["#b3264a","#ffd9a0"];for(const s of[-4.4,4.4])t.cyl(.13,.17,3.3,7,e,{p:[s,1.65,0]});t.cyl(.13,.13,9.2,7,e,{p:[0,2.75,0],r:[0,0,Math.PI/2]}),Fc(t,-4.2,4.2,n[0],n[1]),qn(t,[-4.4,3.1,.15],[4.4,3.1,.15],.3,30,.12)}return t.done()},block:i=>{const t=Pt();return i===0&&t.rock(1.18,"#8d8672",{p:[0,1,0],s:[.95,1.25,.8],cap:"#74a04e",capAt:.4,rough:.2,tint:.1}).rock(.6,"#9a927d",{p:[.55,.35,.45],cap:"#74a04e",rough:.1}).rock(.45,"#857d69",{p:[-.6,.3,.45],rough:.08}),i===1?Pt().add(Gh(),"#e0ad45",{s:[.86,.95,.86]}).done():(i===2&&t.ball(.92,"#f7fbff",{p:[0,.72,0],up:"#ffffff"},14).ball(.66,"#f7fbff",{p:[0,1.82,0]},14).ball(.46,"#ffffff",{p:[0,2.62,0]},14).cone(.09,.5,6,"#f08a24",{p:[0,2.62,.6],r:[Math.PI/2,0,0]}).ball(.06,"#26202a",{p:[-.16,2.75,.42]},6).ball(.06,"#26202a",{p:[.16,2.75,.42]},6).ring(.5,.13,"#d6453d",{p:[0,2.28,0],r:[Math.PI/2,0,0]}).box(.2,.7,.1,"#d6453d",{p:[.28,1.95,.56],r:[-.2,0,.1]}).cyl(.32,.36,.42,9,"#3d6fb5",{p:[0,3.05,0]}).ball(.12,"#ffffff",{p:[0,3.32,0]},7),i===3&&t.box(1.7,.35,1.4,"#5a2f22",{p:[0,.17,0]}).box(1.3,2,1.05,"#a14c39",{p:[0,1.3,0]}).box(.75,.95,1.12,"#ffb44d",{p:[0,1.45,0],glow:1}).box(.08,.95,1.18,"#3b2015",{p:[0,1.45,0]}).box(1.65,.16,1.4,"#3b2015",{p:[0,2.35,0]}).add(Hh(),"#7a3b2e",{p:[0,2.8,0],s:[.95,.8,.8],r:[0,Math.PI/4,0],up:"#e9ab35"}).ball(.13,"#ffd76a",{p:[0,3.27,0],glow:.6},8),t.done())},roll:i=>{const t=Pt(),e={r:[0,0,Math.PI/2]};if(i===0&&t.cyl(.72,.72,1.7,11,"#75502f",{...e,rough:.04,tint:.12}).cyl(.6,.6,1.74,11,"#e0b67c",e).cyl(.36,.36,1.78,9,"#c4935a",e).cyl(.14,.14,1.8,7,"#e0b67c",e),i===1&&t.cyl(.74,.74,1.6,13,"#dba83f",{...e,rough:.05,tint:.16}).cyl(.5,.5,1.64,11,"#c08f30",e).cyl(.26,.26,1.68,9,"#eac56a",e).cyl(.76,.76,.1,13,"#8a5a32",{...e,p:[.4,0,0]}).cyl(.76,.76,.1,13,"#8a5a32",{...e,p:[-.4,0,0]}),i===2&&t.rock(.86,"#e9f3fc",{rough:.09,tint:.06},2).rock(.3,"#b7d6ee",{p:[.5,.45,.3]},0).rock(.26,"#b7d6ee",{p:[-.45,-.4,.45]},0).rock(.26,"#b7d6ee",{p:[.1,.5,-.6]},0),i===3){t.cyl(.6,.6,1.6,12,"#8a5230",{...e,tint:.14}).cyl(.73,.73,.7,12,"#9a5e38",{...e,tint:.14});for(const n of[-.62,-.3,.3,.62])t.cyl(.75-Math.abs(n)*.14,.75-Math.abs(n)*.14,.08,12,"#e0a436",{...e,p:[n,0,0],glow:.2})}return t.done()},yak:()=>{const i=Pt(),t="#4b3328",e="#38251d";i.rock(.75,t,{p:[.1,1.15,0],s:[1.35,.9,.78],rough:.09,up:"#6a4a3a"}).rock(.5,t,{p:[-.55,1.45,0],s:[1,1,.9],rough:.06,up:"#6a4a3a"});for(let n=0;n<9;n++)for(const s of[-.5,.5])i.cone(.17,.75,4,e,{p:[-.75+n*.2,.68,s],r:[Math.PI,n,0]});for(const n of[-.5,.65])for(const s of[-.28,.28])i.cyl(.12,.1,.7,6,"#2a1b15",{p:[n,.35,s]});i.rock(.36,t,{p:[-1.15,1.25,0],s:[1.15,.95,.9],rough:.04}).ball(.2,"#d9c3ae",{p:[-1.48,1.12,0],s:[.8,.8,1]},8).ball(.05,"#120b08",{p:[-1.32,1.36,.27]},6).ball(.05,"#120b08",{p:[-1.32,1.36,-.27]},6);for(const n of[-1,1])i.cone(.08,.5,6,"#efe3cb",{p:[-1.08,1.6,n*.42],r:[n*.95,0,0]}).cone(.055,.35,6,"#efe3cb",{p:[-1.12,1.88,n*.6],r:[n*-.15,0,0]}).cone(.1,.1,4,"#d6453d",{p:[-.95,1.32,n*.36],r:[0,0,0]});i.box(.75,.08,1.06,"#d6453d",{p:[.15,1.82,0],glow:.1}).box(.5,.1,1.1,"#f2c23d",{p:[.15,1.83,0],glow:.1}).cone(.16,.9,5,e,{p:[1.15,1.05,0],r:[Math.PI,0,.25]}).ball(.1,"#f0b93a",{p:[-.85,.88,0],glow:.3},8);for(let n=0;n<7;n++)i.rock(.1,n%2?$i:wi,{p:[-.86,1.05+Math.abs(n-3)*.12,(n-3)*.14],rough:0,glow:.3},0);return i.done()}},n_=()=>{const i=Pt(),t=(e,n)=>[[0,0,0],[n*.5,e*.42,0],[n*.44,e*.8,0],[n*.16,e,0],[-n*.16,e,0],[-n*.44,e*.8,0],[-n*.5,e*.42,0]];for(const[e,n,s,r,a,o]of[[9,.5,.36,0,"#ee6408","#ff8d14"],[8,.37,.29,.05,"#ff8f12","#ffac24"],[6,.24,.23,.1,"#ffb01e","#ffd34d"]])for(let l=0;l<e;l++)for(const c of r?[1,-1]:[1])i.flat(t(n,s),a,{p:[0,0,r*c],r:[c*(r?.32:0),0,l/e*6.283+r*6],up:o,glow:.42,tint:.05});for(const e of[1,-1])i.add(new Yr(.085,0),"#fff0a0",{p:[0,0,.12*e],s:[1,1,.6],glow:.6});return i.done()},cl=(i,t,e,n,s,r=0)=>i.add(new Yr(t*1.15,0),e,{p:n,glow:s,r:[r,r*2,0]}),i_={bowl:()=>Pt().turned([[.12,0],[.32,.06],[.52,.28],[.56,.5],[.5,.5],[.45,.3],[.1,.1]],20,"#d98a1f",{p:[0,-.32,0],up:"#ffd873",smooth:!0,glow:.4}).ring(.54,.035,"#fff0b8",{p:[0,.18,0],r:[Math.PI/2,0,0],glow:.8}).cyl(.05,.05,.85,7,"#8a4a28",{p:[.36,.3,0],r:[0,0,-.75]}).cyl(.08,.08,.3,7,"#c2352f",{p:[.56,.49,0],r:[0,0,-.75]}).done(),bubble:()=>{const i=Pt();i.ball(.34,"#8fe6ff",{glow:.7},14);for(const t of[[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]])i.ring(.56,.035,"#e6fbff",{r:t,glow:1},Math.PI*2,24);return i.done()},kite:()=>{const i=Pt();i.flat([[0,.72,0],[.52,.05,0],[0,.05,0]],"#e23d4c",{glow:.5}).flat([[0,.72,0],[-.52,.05,0],[0,.05,0]],"#ffc928",{glow:.5}).flat([[0,-.6,0],[.52,.05,0],[0,.05,0]],"#35a7d8",{glow:.5}).flat([[0,-.6,0],[-.52,.05,0],[0,.05,0]],"#e23d4c",{glow:.5}).box(.04,1.32,.04,"#7a4a26",{p:[0,.06,0]}).box(1.04,.04,.04,"#7a4a26",{p:[0,.05,0]});for(let t=0;t<3;t++)i.cone(.09,.16,4,kh[(t+2)%5],{p:[t%2*.12-.06,-.68-t*.14,0],glow:.5});return i.done()},momo:()=>{const i=Pt().ball(.5,"#fff3dc",{s:[1,.72,1],p:[0,-.05,0],glow:.35},18);for(const[t,e,n]of Nr(12,.3))i.ball(.13,"#ffe9c4",{p:[t,.17,e],s:[.55,1.35,1.1],r:[0,-n,0],glow:.3},8);return i.ball(.15,"#ffe2b0",{p:[0,.36,0],glow:.35},8).turned([[.2,-.45],[.66,-.4],[.72,-.3],[.6,-.32]],18,"#c2352f",{smooth:!0,glow:.3}),i.done()},drum:()=>{const i=Pt(),t=[0,0,Math.PI/2];i.cyl(.3,.42,.55,14,"#c2352f",{p:[-.27,0,0],r:t,smooth:!0,glow:.35}).cyl(.42,.3,.55,14,"#c2352f",{p:[.27,0,0],r:t,smooth:!0,glow:.35});for(const e of[-1,1])i.cyl(.31,.31,.05,14,"#fff0d2",{p:[e*.56,0,0],r:t,glow:.4}).cyl(.14,.14,.06,10,"#2c1a14",{p:[e*.57,0,0],r:t});for(const[e,n,s]of Nr(8,.36))i.box(1.1,.035,.035,"#ffd873",{p:[0,e,n],r:[s,0,0],glow:.5});return i.done()}},Oc=(i,t)=>{const e=Pt();for(const n of[-4.7,4.7]){e.cyl(.06,.08,4.4,6,"#fff3dc",{p:[n,2.2,0]});const s=-Math.sign(n);for(let r=0;r<3;r++)for(let a=0;a<4;a++)e.box(.36,.32,.04,(r+a)%2?i:t,{p:[n+s*(.24+a*.36),4.1-r*.32,0],sway:.01,glow:.4})}return e.done()},wn={pine0:()=>Oa(!1,0),pine1:()=>Oa(!1,1),rhodo0:()=>Ba(0),rhodo1:()=>Ba(1),rhodo2:()=>Ba(2),rock0:()=>za("#8d8672","#74a04e",1),bamboo:Ig,grass:()=>Lc("#4f9440","#a4d65e"),fern:()=>Dc("#3b7d3a",["#ffd9e6","#ff8fb0"]),village0:()=>Ic(0),village1:()=>Ic(1),hay:Gh,tree1:()=>Ng("#5a8f35","#a5bf4b"),wheat:()=>Lc("#c98f2c","#ffdf7d",9,1),marigolds:()=>Dc("#4d8736",[$i,wi,"#ff7a1c"],.15),swing:Ug,rock1:()=>za("#b5835a","#d9b06a",2),snowpine:()=>Oa(!0),rock2:()=>za("#7787a3","#f4faff",3),ice:Fg,tent0:()=>Nc("#f0a02c","#ffcf5a"),tent1:()=>Nc("#d6503f","#f58a63"),cairn:Og,chorten:Bg,flagline:zg,house0:()=>hs(0),house1:()=>hs(1),house2:()=>hs(2),home0:()=>hs(0,!0),home1:()=>hs(1,!0),pagoda:kg,lamp:Gg,diyos:Hg,lights:Vg,stall:Wg,skylamp:Xg,camp:qg,basket:Yg,planks:Zg,rail:Jg,signL:()=>Uc(-1),signR:()=>Uc(1),marigold:n_,best:()=>Oc("#ff9416","#fff3dc"),friend:()=>Oc("#2f8fd0","#ffffff"),slab:Kg,curb:Qg,wall:jg,gate:t_,thing:e_,gift:i_},ri=[{id:"ponya",name:"Ponya",kind:"Red panda",cost:0,look:{body:"#c94a18",light:"#ee8038",limb:"#33180f",pale:"#fff1dc",ear:"#fff1dc",ears:"point",tail:["#c94a18","#f0aa62"],tailLong:1.25,tailWide:.2,scarf:"#12a5a0",mask:"#8f2f10"}},{id:"hiun",name:"Hiun",kind:"Snow leopard",cost:400,look:{body:"#cfd6e2",light:"#f7f9fd",limb:"#dfe4ed",pale:"#ffffff",ear:"#79819a",ears:"round",tail:["#dfe4ed","#737b92"],tailLong:1.55,tailWide:.15,scarf:"#d8433f",spots:"#69708a"}},{id:"bhalu",name:"Bhalu",kind:"Himalayan bear",cost:900,look:{body:"#2b2832",light:"#4a4656",limb:"#211e27",pale:"#d9ab74",ear:"#2b2832",ears:"round",tail:["#2b2832","#2b2832"],tailLong:.2,tailWide:.13,scarf:"#f5bd2e",chest:"#fff0d2"}},{id:"sano",name:"Sano Yeti",kind:"Little yeti",cost:2e3,look:{body:"#dcebf8",light:"#ffffff",limb:"#cfe2f3",pale:"#8cc6ee",ear:"#8cc6ee",ears:"none",tail:["#eef6fd","#eef6fd"],tailLong:.2,tailWide:.12,scarf:"#ea4b78",fur:!0,face:"#8cc6ee",horns:!0}}],s_={body:"#d6e6f5",light:"#ffffff",limb:"#c6dbef",pale:"#6fa9d8",ear:"#6fa9d8",ears:"none",tail:[],tailLong:0,tailWide:0,scarf:"",fur:!0,face:"#6fa9d8",horns:!0},r_=["tilt","sink","head","armL","armR","outL","outR","legL","legR","tail"];class Bc{constructor(t,e){this.mat=e,this.look=t==="yeti"?s_:t,this.build(t==="yeti")}mat;root=new Pe;spin=new Pe;hips=new Pe;neck=new Pe;armL=new Pe;armR=new Pe;legL=new Pe;legR=new Pe;tail=[];cloth=[];lids=[];stars=new Pe;kite=new Pe;now={tilt:0,sink:0,head:0,armL:0,armR:0,outL:.2,outR:.2,legL:0,legR:0,tail:-.4};phase=0;t=0;flip=0;look;mesh(t,e){const n=new Ie(t.done(),this.mat);return n.castShadow=!0,e.add(n),n}build(t){const e=this.look,n=e.fur?.05:0,s=!e.fur,r=(u,f,d,_)=>s?u.ball(f,d,_,24):u.rock(f,d,{..._,rough:f*.16,tint:.05},2);this.root.add(this.spin),this.spin.position.y=.75,this.spin.add(this.hips),this.hips.position.y=-.2;const a=Pt();if(r(a,.36,e.body,{p:[0,.24,0],s:[1,1.22,.92],up:e.light}),e.chest?a.box(.09,.3,.05,e.chest,{p:[-.09,.42,-.32],r:[.2,0,-.55]}).box(.09,.3,.05,e.chest,{p:[.09,.42,-.32],r:[.2,0,.55]}):e.fur||a.ball(.27,e.limb,{p:[0,.2,-.13],s:[.95,1.2,.85]},32),e.spots)for(let u=0;u<11;u++){const f=u*2.1,d=.02+u%4*.15,_=.35*Math.sqrt(Math.max(.2,1-((d-.24)/.46)**2));Math.cos(f)>-.5&&a.ring(.055,.02,e.spots,{p:[Math.sin(f)*_,d,Math.cos(f)*_*.92],r:[0,f,0]},5,7)}if(e.scarf&&a.ring(.25,.085,e.scarf,{p:[0,.6,0],r:[Math.PI/2,0,0],up:e.scarf,s:[1,1,1.1]}),this.mesh(a,this.hips),e.scarf)for(const u of[-.07,.08]){let f=this.hips;for(let d=0;d<3;d++){const _=new Pe;_.position.set(d?0:u,d?0:.58,d?.19:.26),this.mesh(Pt().box(.13-d*.01,.035,.21,e.scarf,{p:[0,0,.1]}),_),f.add(_),this.cloth.push(_),f=_}}this.hips.add(this.neck),this.neck.position.y=.68;const o=Pt();if(r(o,.42,e.body,{p:[0,.27,0],s:[1.1,.9,.96],up:e.light}),e.face&&o.ball(.33,e.face,{p:[0,.24,-.17],s:[1,.82,.8]}),o.ball(.19,e.pale,{p:[0,.15,-.34],s:[1.15,.78,.9]}).ball(.055,"#1b1014",{p:[0,.21,-.51],s:[1.25,.85,.8]},10),e.mask)for(const u of[-1,1])o.ball(.13,e.pale,{p:[u*.31,.18,-.24],s:[.75,1,.8]},12).ball(.075,e.pale,{p:[u*.15,.45,-.31],s:[1.15,.8,.6]},10).ball(.08,e.mask,{p:[u*.215,.16,-.335],s:[.55,1.35,.55],r:[0,0,u*.25]},10);if(e.spots)for(const[u,f,d]of[[0,.6,-.08],[.17,.57,.02],[-.17,.57,.02],[.1,.5,.29],[-.1,.5,.29],[.28,.42,.24],[-.28,.42,.24],[0,.32,.4],[.2,.22,.35],[-.2,.22,.35]])o.ball(.045,e.spots,{p:[u,f,d],s:[1,.8,1]},7);for(const u of[-1,1]){e.ears==="point"&&o.cone(.17,.3,12,e.body,{p:[u*.33,.6,0],r:[.05,0,-u*.42],s:[1,1,.5],smooth:!0}).cone(.19,.27,12,e.ear,{p:[u*.335,.585,-.02],r:[.05,0,-u*.42],s:[1,1,.42],smooth:!0}).cone(.1,.17,10,e.limb,{p:[u*.325,.575,-.075],r:[.05,0,-u*.42],s:[1,1,.4],smooth:!0}),e.ears==="round"&&o.ball(.14,e.ear,{p:[u*.31,.57,0],s:[1,1,.55]},12).ball(.085,e.pale,{p:[u*.31,.57,-.055],s:[1,1,.5]},10),e.horns&&o.cone(.075,.28,8,"#d9c39a",{p:[u*.28,.65,-.02],r:[0,0,-u*.5],up:"#8a7350"});const f=[u*(e.face?.12:.165),.3,e.face?-.415:-.355];o.ball(.068,"#150c10",{p:f,s:[.9,1.15,.6]},10).ball(.022,"#ffffff",{p:[f[0]+.02,f[1]+.035,f[2]-.04],glow:1},6);const d=this.mesh(Pt().ball(.08,e.face??e.body,{p:f,s:[1,1.1,.75]},10),this.neck);d.visible=!1,this.lids.push(d)}t&&o.box(.2,.045,.03,"#ffffff",{p:[0,.075,-.485]}).box(.13,.05,.05,"#35557a",{p:[-.13,.41,-.43],r:[0,0,-.35]}).box(.13,.05,.05,"#35557a",{p:[.13,.41,-.43],r:[0,0,.35]}),this.mesh(o,this.neck);for(const[u,f]of[[this.armL,-1],[this.armR,1]]){u.position.set(f*.29,.47,0),this.hips.add(u);const d=t?.62:.42,_=Pt();r(_,.115+n,e.limb,{p:[0,-d/2,0],s:[1,d*.62/.115/1.05,1]}),r(_,.12+n,t?e.pale:e.limb,{p:[0,-d,0]}),this.mesh(_,u)}for(const[u,f]of[[this.legL,-1],[this.legR,1]]){u.position.set(f*.17,0,0),this.hips.add(u);const d=Pt();r(d,.13+n,e.limb,{p:[0,-.2,0],s:[1,1.9,1]}),r(d,.13+n*.6,e.limb,{p:[0,-.45,-.06],s:[1,.72,1.45]}),this.mesh(d,u)}let l=this.hips;const c=e.tailLong>.5?7:e.tailLong?1:0;for(let u=0;u<c;u++){const f=new Pe,d=e.tailLong/c;f.position.set(0,u?0:.06,u?d:.26);const _=e.tailWide*(c===1?1:[.72,.95,1.08,1.12,1.08,.95,.72][u]);this.mesh(Pt().ball(_,u===c-1&&c>1?e.limb:e.tail[u%2],{p:[0,0,d*.5],s:[1,1,d*.78/_]},14),f),l.add(f),this.tail.push(f),l=f}for(let u=0;u<4;u++){const f=u/4*Math.PI*2,d=Pt();for(let x=0;x<5;x++){const g=x/5*Math.PI*2;d.cone(.04,.13,3,"#ffd23e",{p:[Math.sin(g)*.06,Math.cos(g)*.06,0],r:[0,0,-g],glow:1})}this.mesh(d,this.stars).position.set(Math.cos(f)*.5,0,Math.sin(f)*.5)}this.stars.position.y=.78,this.stars.visible=!1,this.neck.add(this.stars);const h=new Ie(wn.gift.kite(),this.mat);h.scale.setScalar(2.5),h.castShadow=!0,this.kite.add(h),this.kite.position.set(0,2.55,-.5),this.kite.rotation.x=-.95,this.kite.visible=!1,this.spin.add(this.kite),t&&this.root.scale.setScalar(1.4)}somersault(){this.flip=1}move(t,e,n=0,s=0){this.t+=e;const r=this.t;this.phase+=e*Math.min(24,7+n*.72);const a=this.phase,o=Math.sin(a),l=this.now,c={tilt:0,sink:0,head:0,armL:0,armR:0,outL:.16,outR:.16,legL:0,legR:0,tail:-.12};let h=16;if(t==="run"||t==="dash"){const x=t==="dash"?1.25:1;c.tilt=-.2*x-(t==="dash"?.25:0),c.legL=o*1.05*x,c.legR=-o*1.05*x,c.head=.12+(t==="dash"?.2:0),c.sink=Math.abs(Math.cos(a))*.1-.02,h=40,t==="dash"?(c.armL=c.armR=-1.35,c.outL=c.outR=.45):(c.armL=-o*1.1+.25,c.armR=o*1.1+.25)}else t==="jump"?(c.armL=2.5,c.armR=2.2,c.outL=c.outR=.5,c.legL=1.15,c.legR=-.55,c.tilt=-.08,c.tail=.08):t==="slide"?(c.tilt=1.2,c.sink=-.47,c.head=-.85,c.legL=.34,c.legR=.1,c.armL=-.9,c.armR=-.9,c.outL=c.outR=.9,c.tail=.05,h=24):t==="fly"?(c.armL=c.armR=2.95,c.outL=c.outR=.34,c.legL=-.45+Math.sin(r*5)*.22,c.legR=-.45-Math.sin(r*5)*.22,c.tilt=-.25+Math.sin(r*2.2)*.07,c.head=.2,c.tail=.02,h=9):t==="fall"?(c.armL=2.6+Math.sin(r*24)*.5,c.armR=2.6-Math.sin(r*24)*.5,c.outL=c.outR=.8,c.legL=Math.sin(r*20)*.8,c.legR=-c.legL,c.tail=-.25):t==="crash"?(c.tilt=1.42,c.sink=-.5,c.head=-.25,c.armL=c.armR=.3,c.outL=c.outR=1.35,c.legL=.5,c.legR=.25,h=11):t==="held"?(c.armL=.4,c.armR=.4,c.outL=c.outR=1,c.legL=Math.sin(r*12)*.5,c.legR=-c.legL,c.head=-.2):t==="chase"?(c.tilt=-.26,c.legL=o,c.legR=-o,c.armL=1.9+o*.5,c.armR=1.9-o*.5,c.outL=c.outR=.25,c.sink=Math.abs(Math.cos(a))*.14,h=30):t==="hug"?(c.armL=c.armR=1.35,c.outL=c.outR=-.28,c.sink=Math.sin(r*6)*.03,c.tilt=Math.sin(r*3)*.06):(c.sink=Math.sin(r*2.4)*.012,c.head=Math.sin(r*.9)*.06,c.armR=.1,c.tail=-.34+Math.sin(r*1.4)*.05,r%5.5<1.7&&(c.armL=2.7,c.outL=.35+Math.sin(r*13)*.3),h=9);const u=1-Math.exp(-e*h);for(const x of r_)l[x]+=(c[x]-l[x])*u;this.flip>0&&(this.flip=Math.max(0,this.flip-e/.56)),t!=="jump"&&(this.flip=0);const f=this.flip?1-this.flip:0;this.spin.rotation.set(l.tilt-f*f*(3-2*f)*Math.PI*2,0,-s*.24),this.spin.position.y=.75+l.sink,this.neck.rotation.set(l.head,t==="idle"?Math.sin(r*.7)*.25:s*-.25,t==="idle"?Math.sin(r*1.1)*.08:0),this.armL.rotation.set(l.armL,0,-l.outL),this.armR.rotation.set(l.armR,0,l.outR),this.legL.rotation.x=l.legL,this.legR.rotation.x=l.legR,this.tail.forEach((x,g)=>{const m=t==="idle"?Math.sin(r*1.7-g*.5)*.12:Math.sin(a*.5-g*.7)*.17;x.rotation.set(g?l.tail*(g<4?1:.4):l.tail-.35-l.tilt*.6,m-s*.14,0)});const d=Math.min(1,n/14);this.cloth.forEach((x,g)=>{const m=g%3;x.rotation.set(m?Math.sin(r*15-m*1.5+g)*(.12+d*.28):1.25-d*1.45-l.tilt+Math.sin(r*9+g)*.12,Math.sin(r*11-m+g)*.16*d,0)});const _=r%3.7<.13||t==="crash"||t==="hug";for(const x of this.lids)x.visible=_;this.stars.visible=t==="crash",this.stars.rotation.y=r*4,this.kite.visible=t==="fly",this.kite.rotation.z=Math.sin(r*2.2)*.14}dispose(){this.root.traverse(t=>t.isMesh&&t.geometry.dispose()),this.root.removeFromParent()}}const Or=i=>{let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},xe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),_i=2.6,qe=4,kn=4,Fo=2,Vh=["Rhododendron Forest","Golden Terraces","Snow Pass","City of Lamps"],a_=430,zn=i=>11.5+12*(1-Math.exp(-i/2700)),Oo=i=>.76-.12*xe((i-11.5)/12),o_=i=>i*.8+4,vi={low:{lo:0,hi:.8,len:.8,half:.95},bar:{lo:0,hi:.8,len:.7,half:9},high:{lo:1.1,hi:3,len:.6,half:1.05},beam:{lo:1.1,hi:3,len:.7,half:9},block:{lo:0,hi:3,len:1.5,half:1},roll:{lo:0,hi:1.45,len:1.2,half:.85},yak:{lo:0,hi:1.9,len:1.1,half:1.1}},$n=["bowl","bubble","kite","momo","drum"],Mr=i=>i===0?[0,-1]:[i,0],Sr=i=>i===0?[1,0]:[0,i],_n=(i,t,e)=>{const n=Mr(i.h),s=Sr(i.h);return[i.ox+n[0]*t+s[0]*e,i.oz+n[1]*t+s[1]*e]},De=i=>(i-1)*_i;class l_{segs=[];r;lane=1;nextItem=150;bag=[];worlds=[0,1,2,3];lesson;constructor(t,e=!1){this.r=Or(t),this.lesson=e}at(t){for(;this.segs.length<=t;)this.grow();return this.segs[t]}worldAt(t){const e=Math.floor(t/a_);for(;this.worlds.length<=e;){const n=this.worlds[this.worlds.length-1],s=[0,1,2,3].filter(l=>l!==n),r=this.worlds.slice(-3),a=s.filter(l=>!r.includes(l)),o=a.length?a:s;this.worlds.push(o[Math.floor(this.r()*o.length)])}return this.worlds[e]}grow(){const t=this.r,e=this.segs[this.segs.length-1],n=e?e.s0+e.len:0,s=zn(n),r=e?e.h+e.turn:0,[a,o]=e?_n(e,e.len,0):[0,0],l=e?kn*Math.round(s*(6.6+t()*5)/kn):this.lesson?168:128,c=r?-r:t()<.5?-1:1,h=this.worldAt(n+20),u={i:this.segs.length,h:r,ox:a,oz:o,len:l,s0:n,turn:c,world:h,gate:!!e&&e.world!==h,obs:[],flowers:[],items:[],holes:[],cuts:[],hints:[]};this.segs.push(u),this.fill(u,s)}power(){if(!this.bag.length){this.bag=[...$n];for(let t=4;t;t--){const e=Math.floor(this.r()*(t+1));[this.bag[t],this.bag[e]]=[this.bag[e],this.bag[t]]}}return this.bag.pop()}fill(t,e){const n=this.r,s=xe(t.s0/3600),r=Oo(e)*e,a=Math.max(2,e*.135),o=t.len-(e*.95+5);let l=t.i?e*1.1+5:44,c=t.i?qe+e*.4:16;const h=(T,S,R=1,b=0)=>t.obs.push({kind:T,s:S,lane:R,side:b,seed:n()}),u=(T,S,R=.9)=>T<t.len-qe&&t.flowers.push({s:T,x:S,y:R}),f=(T,S,R)=>{for(let b=T;b<=S;b+=a)u(b,De(R))},d=(T,S)=>{for(let R=-2;R<=2;R++){const b=R/5.2;u(T+b*r,De(S),.9+Fo*(1-4*b*b))}},_=T=>{const S=[0,1,2].filter(R=>!T.includes(R));return S[Math.floor(n()*S.length)]},x=T=>{const S=c,R=T-e*.42;R-S>e*.3&&t.s0+S>this.nextItem?(t.items.push({s:(S+R)/2,lane:this.lane,type:this.power()}),this.nextItem=t.s0+S+140+n()*110):n()<.72&&f(Math.max(S,R-a*7),R,this.lane)},g=T=>Math.ceil(T/kn)*kn,m=()=>e*(1.32-.4*s+n()*.5);if(this.lesson&&t.i===0){h("block",46,1),f(26,48,0),t.hints.push({s:46,what:"lane"}),h("bar",80),d(80,0),d(80,1),d(80,2),t.hints.push({s:80,what:"jump"}),h("beam",114),f(104,122,0),f(104,122,1),f(104,122,2),t.hints.push({s:114,what:"slide"}),t.hints.push({s:t.len,what:"turn"});return}let v="";for(;l<o;){const T=t.s0+l,S=[["low",3],["pair",3],["bar",3],["beam",3],["hole",T>120?2.2:0],["mix",T>250?2.6:0],["roll",T>330?2:0],["yak",T>200?1.6:0],["narrow",T>420?1.8:0],["bridge",T>60?1.1:0],["tunnel",T>500?1.5:0],["slalom",T>800?1.4+s:0],["combo",T>900?1.2+s:0],["wall",T>300?1.6:0],["garden",.7]];let R=0;for(const w of S)w[0]===v&&(w[1]=0),R+=w[1];let b=n()*R,p="low";for(const[w,A]of S)if(b-=A,A&&b<=0){p=w;break}v=p;let E=0;if(p==="low"){const w=Math.floor(n()*3),A=n()<.35+.3*s,L=A?_([w]):-1;h("low",l,w),A&&h("low",l,L),n()<.45?(this.lane=w,x(l),d(l,w)):(this.lane=_([w,L]),x(l))}else if(p==="pair"){this.lane=Math.floor(n()*3),x(l);for(const w of[0,1,2])w!==this.lane&&h("block",l,w);f(l-a,l+a,this.lane)}else if(p==="bar")this.lane=_([]),x(l),h("bar",l),n()<.75&&d(l,this.lane);else if(p==="beam")this.lane=_([]),x(l),h("beam",l),f(l-a,l+a,this.lane);else if(p==="hole"){const w=g(l),A=e>19?8:4;if(w+A+6>o)break;this.lane=_([]),x(w),t.holes.push({a:w,b:w+A,mask:7}),t.cuts.push({a:w,b:w+A,bridge:!1}),d(w+A/2,this.lane),l=w+A}else if(p==="mix"){const w=[0,1,2].sort(()=>n()-.5);h("low",l,w[0]),h("high",l,w[1]),h("block",l,w[2]);const A=n()<.5;this.lane=A?w[0]:w[1],x(l),A?d(l,w[0]):f(l-a,l+a,w[1])}else if(p==="roll"){const w=Math.floor(n()*3),A=n()<s,L=A?_([w]):-1;this.lane=_([w,L]),x(l),h("roll",l,w),A&&h("roll",l,L),E=14}else if(p==="yak"){const w=Math.floor(n()*3);this.lane=_([w]),x(l),h("yak",l,w,n()<.5?-1:1),s>.25&&n()<.5&&h("low",l,_([w,this.lane]))}else if(p==="narrow"){const w=g(l),A=w+kn*(3+Math.floor(n()*3));if(A+4>o)break;this.lane=Math.floor(n()*3),x(w);const L=n()<.45?_([this.lane]):-1,N=[0,1,2].reduce((D,O)=>O===this.lane||O===L?D:D|1<<O,0);t.holes.push({a:w,b:A,mask:N}),t.cuts.push({a:w,b:A,bridge:!0}),f(w,A,this.lane),l=A}else if(p==="bridge"){const w=g(l),A=w+kn*(5+Math.floor(n()*3));if(A+4>o)break;t.cuts.push({a:w,b:A,bridge:!0});const L=_([this.lane]),N=this.lane;for(let D=w-a;D<=A;D+=a){const O=xe((D-w)/(A-w));u(D,De(N)+(De(L)-De(N))*(.5-Math.cos(Math.PI*O)/2))}this.lane=L,l=A-e*.4}else if(p==="tunnel"){this.lane=Math.floor(n()*3),x(l);for(const w of[0,1,2])h(w===this.lane?"high":"block",l,w);f(l-a,l+a,this.lane)}else if(p==="slalom"){const w=3+(n()<s?1:0),A=e*(.86-.1*s);if(l+w*A>o)v="",p="low",h("low",l,1),this.lane=0,x(l);else for(let L=0;L<w;L++){const N=this.lane===1?n()<.5?0:2:1;this.lane=N,L||x(l);for(const D of[0,1,2])D!==N&&h("block",l,D);f(l-a,l+a,N),L<w-1&&(l+=A)}}else if(p==="combo"){const w=n()<.5;this.lane=_([]),x(l),h(w?"bar":"beam",l),w&&d(l,this.lane),l+=e*(1.02-.1*s),l<o&&(h(w?"beam":"bar",l),w||d(l,this.lane))}else if(p==="wall"){const w=Math.floor(n()*3),A=4;if(l+A*2>o)h("low",l,w),this.lane=_([w]),x(l);else{this.lane=_([w]),x(l);for(let L=0;L<A;L++)h("block",l+L*1.9,w);f(l,l+A*1.9,this.lane),n()<.6&&h(n()<.5?"low":"high",l+3,_([w,this.lane])),l+=A*1.9}}else{for(const w of[0,1,2])f(l-e*.2,l+e*.35,w);l+=e*.1}c=l+e*.45,l+=Math.max(m(),E)}t.len-qe-c>e*.8&&n()<.6&&f(c,c+a*5,this.lane)}}const Wh="marigold-pass",c_=()=>({best:0,far:0,bank:0,runs:0,levels:{bowl:0,bubble:0,kite:0,momo:0,drum:0},mine:["ponya"],who:"ponya",done:[],totals:{},music:!0,sound:!0,taught:!1}),ka=(i,t=1e9)=>Number.isFinite(i)?Math.min(t,Math.max(0,Math.floor(i))):0,h_=()=>{const i=c_();try{const t=JSON.parse(localStorage.getItem(Wh)??"{}")??{};for(const e of["best","far","bank","runs"])i[e]=ka(t[e]);for(const e of $n)i.levels[e]=ka(t.levels?.[e],5);Array.isArray(t.mine)&&(i.mine=["ponya",...ri.map(e=>e.id).filter(e=>e!=="ponya"&&t.mine.includes(e))]),i.mine.includes(t.who)&&(i.who=t.who),Array.isArray(t.done)&&(i.done=Ki.map(e=>e.id).filter(e=>t.done.includes(e)));for(const e of Ki)i.totals[e.of]=ka(t.totals?.[e.of]);for(const e of["music","sound","taught"])typeof t[e]=="boolean"&&(i[e]=t[e])}catch{}return i},f_=i=>{try{localStorage.setItem(Wh,JSON.stringify(i))}catch{}},u_=[60,150,350,700,1200],Ki=[{id:"f50",text:"Collect 50 marigolds in one run",of:"flowers",n:50},{id:"d500",text:"Run 500 m in one run",of:"dist",n:500},{id:"j25",text:"Jump 25 times",of:"jumps",n:25,all:!0},{id:"p2",text:"Use 2 power-ups in one run",of:"items",n:2},{id:"w2",text:"Reach the second world",of:"worlds",n:2},{id:"s25",text:"Slide 25 times",of:"slides",n:25,all:!0},{id:"c3",text:"Have 3 close calls in one run",of:"close",n:3},{id:"f500",text:"Collect 500 marigolds",of:"flowers",n:500,all:!0},{id:"d1000",text:"Run 1,000 m in one run",of:"dist",n:1e3},{id:"k3",text:"Fly a kite 3 times",of:"kites",n:3,all:!0},{id:"n600",text:"Run 600 m without a stumble",of:"clean",n:600},{id:"m5",text:"Smash 5 things in one run",of:"smash",n:5},{id:"t40",text:"Take 40 corners",of:"turns",n:40,all:!0},{id:"f200",text:"Collect 200 marigolds in one run",of:"flowers",n:200},{id:"w4",text:"See all four worlds in one run",of:"worlds",n:4},{id:"d2000",text:"Run 2,000 m in one run",of:"dist",n:2e3},{id:"c8",text:"Have 8 close calls in one run",of:"close",n:8},{id:"p8",text:"Use 8 power-ups in one run",of:"items",n:8},{id:"n1500",text:"Run 1,500 m without a stumble",of:"clean",n:1500},{id:"f3000",text:"Collect 3,000 marigolds",of:"flowers",n:3e3,all:!0},{id:"m10",text:"Smash 10 things in one run",of:"smash",n:10},{id:"d3500",text:"Run 3,500 m in one run",of:"dist",n:3500},{id:"f500r",text:"Collect 500 marigolds in one run",of:"flowers",n:500},{id:"t150",text:"Take 150 corners",of:"turns",n:150,all:!0},{id:"d5000",text:"Run 5,000 m in one run",of:"dist",n:5e3}],hl=i=>Ki.filter(t=>!i.done.includes(t.id)).slice(0,3),fl=(i,t,e)=>Math.min(t.n,Math.floor((t.all?i.totals[t.of]??0:0)+(e?.[t.of]??0))),yr=1/120,d_={bowl:[8,10,12,14,17,20],bubble:[15,19,23,28,34,40],kite:[5,6,7,8,9,10],momo:[3.5,4.2,5,5.8,6.6,7.5],drum:[10,12,14,17,20,24]},zc=6.2,p_=()=>({dist:0,flowers:0,jumps:0,slides:0,turns:0,close:0,smash:0,items:0,kites:0,clean:0,worlds:1,trips:0});class m_{course;i=0;s=6;x=0;y=0;lane=1;t=0;dist=0;points=0;flowers=0;speed=5;vy=0;air=!1;slide=0;state="run";since=0;power={bowl:0,bubble:0,kite:0,momo:0,drum:0};full={bowl:1,bubble:1,kite:1,momo:1,drum:1};chase=3.2;safe=0;slow=0;turning=!1;turned=99;mult;events=[];stats=p_();levels;wantJump=0;solid=0;back=1;changed=9;skyTo=0;seen=new Set;grace=0;cleanFrom=0;hinted=new Set;constructor(t){this.course=new l_(t.seed,t.lesson),this.mult=t.mult??1,this.levels=t.levels??{},this.seen.add(0)}get seg(){return this.course.at(this.i)}get auto(){return this.power.kite>0||this.power.momo>0}get flying(){return this.power.kite>0}at(){const[t,e]=_n(this.seg,this.s,this.x);return[t,this.y,e]}say(t){this.events.push(t)}press(t){if(this.state!=="run")return;const e=this.seg;if(t==="left"||t==="right"){const n=t==="left"?-1:1;if(!this.turning&&n===e.turn&&e.len-this.s<o_(this.speed)&&!this.auto){this.turning=!0;return}const s=xe(this.lane+n,0,2);if(s===this.lane)return;if(!this.flying){for(const r of this.seg.obs)if(!r.hit&&!r.gone&&!r.past&&vi[r.kind].half<2){const[a,o]=this.where(r),l=a-vi[r.kind].len/2-this.s;l>0&&l<this.speed*.45&&Math.abs(o-De(this.lane))<.5&&(r.late=!0)}}this.back=this.lane,this.lane=s,this.changed=0,this.say({is:"lane",dir:n})}else{if(this.flying)return;t==="up"?this.wantJump=.16:this.air?(this.vy=Math.min(this.vy,-17),this.slide=.62,this.say({is:"dive"})):(this.slide=.62,this.stats.slides++,this.say({is:"slide"}))}}jump(){const t=Oo(this.speed/(this.power.momo>0?1.8:1));this.vy=4*Fo/t,this.air=!0,this.slide=0,this.wantJump=0,this.stats.jumps++,this.say({is:"jump"})}get g(){const t=Oo(this.speed/(this.power.momo>0?1.8:1));return 8*Fo/(t*t)}hole(t=this.s,e=xe(Math.round(this.x/_i)+1,0,2)){return this.seg.holes.find(n=>n.mask&1<<e&&t>n.a+.35&&t<n.b-.35)}where(t){const e=De(t.lane),n=t.s-this.s;if(t.kind==="roll")return[t.s+xe(n,-30,45)*.38,e];if(t.kind==="yak"){const s=zn(this.dist),r=xe((s*2.3-n)/(s*1.3));return[t.s,e+t.side*(1-r)*7]}return[t.s,e]}turn(){const t=this.seg,e=t.turn*(t.len-this.s),n=t.turn*this.x;this.i++,this.s=n,this.x=xe(e,-_i*1.1,_i*1.1),Math.abs(e-De(this.lane))>_i*.6&&(this.lane=xe(Math.round(e/_i)+1,0,2)),this.turning=!1,this.turned=0,this.stats.turns++,this.say({is:"turn"});const s=this.seg;s.gate&&(this.say({is:"world",n:s.world}),this.seen.has(s.world)||(this.seen.add(s.world),this.stats.worlds=this.seen.size))}lose(t,e){this.state=t,this.since=0,this.say(e)}saved(){return this.power.bubble<=0?!1:(this.power.bubble=0,this.safe=1.6,this.say({is:"pop"}),!0)}trip(t){if(this.stats.trips++,this.cleanFrom=this.dist,this.slow=.7,this.chase>0&&this.t>4)return this.lose("caught",{is:"caught"});this.chase=7,this.grace=.5,this.say({is:"trip",ob:t})}clear(t,e){for(let n=0,s=-this.s;n<4&&s<e;n++){const r=this.course.at(this.i+n);for(const a of r.obs)s+a.s>t&&s+a.s<e&&(a.gone=!0);s+=r.len}}firm(t){const e=this.seg;return!e.holes.some(n=>n.b>this.s-1&&n.a<this.s+t)&&e.len-this.s>t*.7&&this.s>2}take(t){const e=d_[t][this.levels[t]??0];if(this.power[t]=this.full[t]=e,this.stats.items++,this.say({is:"item",type:t}),t==="kite"){this.stats.kites++,this.power.momo=0,this.air=!1,this.vy=0,this.slide=0;const n=zn(this.dist);let s=this.dist+n*1.1,r=this.dist+n*(e-.4),a=this.lane,o=0;s<this.skyTo&&(s=this.skyTo),this.skyTo=r;for(let l=0,c=s,h=De(a);c<r;c+=2.3,l++){++o>7&&(o=0,a=a===1?l%2?0:2:1),h+=xe(De(a)-h,-.9,.9);let u=this.i;for(;this.course.at(u).s0+this.course.at(u).len<=c;)u++;const f=this.course.at(u),d=c-f.s0;d>3&&d<f.len-3&&f.flowers.push({s:d,x:h,y:zc+.9})}}else t==="momo"&&(this.power.kite=0)}revive(){const t=this.seg,e=t.holes.find(n=>this.s>n.a-1&&this.s<n.b+.5);e&&(this.s=e.b+.6),this.s>t.len-qe-1&&(this.s=Math.min(this.s,t.len+2),this.x=0,this.lane=1,this.turn(),this.x=0,this.lane=1,this.s=3),this.state="run",this.y=0,this.vy=0,this.air=!1,this.slide=0,this.safe=2.2,this.chase=0,this.slow=0,this.speed=6,this.since=0,this.turning=!1,this.clear(-4,zn(this.dist)*2.4),this.say({is:"revive"})}step(t=yr){if(this.state==="over")return;if(this.t+=t,this.state!=="run"){this.since+=t,this.state==="fall"&&(this.vy-=30*t,this.y+=this.vy*t,this.s+=this.speed*.45*t),this.since>(this.state==="caught"?1.9:1.25)&&(this.state="over",this.say({is:"over"}));return}const e=this.power,n=e.kite>0;for(const u of $n)if(!(e[u]<=0)&&(e[u]-=t,!(e[u]>0))){if((u==="kite"||u==="momo")&&!this.firm(zn(this.dist)*(u==="kite"?1.5:.9))){e[u]=.01;continue}e[u]=0,this.say({is:"end",type:u}),u==="kite"&&(this.air=!0,this.vy=0,this.safe=1.1,this.clear(-2,zn(this.dist)*2.1)),u==="momo"&&(this.safe=.7,this.clear(-2,zn(this.dist)*1.5))}for(const u of["safe","slow","slide","wantJump","grace","chase"])this[u]=Math.max(0,this[u]-t);this.changed+=t,this.turned+=t;const s=zn(this.dist)*(e.momo>0?1.8:1)*(this.slow>0?.74:1);this.speed+=(s-this.speed)*Math.min(1,t*(this.t<2?3:5));const r=this.speed*t,a=this.s;this.s+=r,this.dist+=r,this.points+=r*this.mult*(e.drum>0?2:1);const o=this.seg,l=o.len-o.turn*this.x;if(this.auto&&o.len-this.s<3.2&&(this.turning=!0),this.turning&&this.s>=l)return this.turn(),this.after();if(this.s>o.len+qe-.7)return this.safe>0||this.saved()?(this.turn(),this.after()):this.lose("crash",{is:"wall"});const c=De(this.lane),h=_i/.17*t;if(this.x=Math.abs(c-this.x)<=h?c:this.x+Math.sign(c-this.x)*h,e.kite>0)this.y+=(zc-this.y)*Math.min(1,t*4.5);else{const u=this.hole(),f=this.safe>0||e.momo>0;if(!this.air&&!u?this.solid=.09:this.solid-=t,this.wantJump>0&&!this.air&&(!u||this.solid>0||f)&&this.jump(),this.air&&(this.vy-=(n?20:this.g)*t,this.y+=this.vy*t,this.y<=0&&(!u||f)&&(this.y=0,this.vy=0,this.air=!1,this.say({is:"land"}),this.slide>0&&this.stats.slides++)),u&&!f&&this.y<=0&&this.solid<=0)if(this.saved())this.jump(),this.safe=1.6;else return this.vy=-2,this.lose("fall",{is:"fall"})}this.meet(a),this.after()}meet(t){const e=this.seg,n=this.power,s=this.y,r=this.y+(this.slide>0&&!this.air?.85:1.55);if(!this.flying)for(const a of e.obs){if(a.gone||a.hit||a.s-this.s>30||this.s-a.s>6)continue;const o=vi[a.kind],[l,c]=this.where(a),h=l-o.len/2-.3,u=l+o.len/2+.3,f=Math.abs(c-this.x);if(this.s>h&&this.s<u&&f<o.half+.38&&s<o.hi-.06&&r>o.lo){if(n.momo>0){a.gone=!0,this.stats.smash++,this.points+=15*this.mult,this.say({is:"smash",ob:a});continue}if(this.safe>0)continue;if(this.saved()){a.gone=!0,this.say({is:"smash",ob:a});continue}a.hit=!0;const d=t>h+.5&&this.changed<.25&&o.half<2;if(d&&(this.lane=this.back,this.changed=9),d||a.kind==="low"||a.kind==="bar"){if(this.grace||this.trip(a),this.state!=="run")return;continue}return this.lose("crash",{is:"crash",ob:a})}if(!a.past&&this.s>u){a.past=!0;const d=this.air&&f<o.half&&o.hi<2&&this.y<o.hi+.45;(a.late||d)&&!this.auto&&this.safe<=0&&(this.stats.close++,this.points+=20*this.mult,this.say({is:"close"}))}}for(const a of e.flowers){if(a.got)continue;const o=a.s-this.s;o>16||o<-3||(n.bowl>0&&!a.pull&&o<11&&Math.abs(a.y-this.y)<4.5&&(a.pull=this.t),(a.pull&&this.t-a.pull>.26||Math.abs(o)<.85&&Math.abs(a.x-this.x)<1.05&&a.y>this.y-.4&&a.y<this.y+2.1)&&(a.got=!0,this.flowers+=n.drum>0?2:1,this.points+=2*this.mult,this.say({is:"flower"})))}for(const a of e.items)a.got||Math.abs(a.s-this.s)>1.1||Math.abs(De(a.lane)-this.x)>1.25||this.y>2.2||(a.got=!0,this.take(a.type))}after(){const t=this.seg;for(const e of t.hints)e.s-this.s<this.speed*1.7&&e.s>this.s&&!this.hinted.has(e.what)&&(this.hinted.add(e.what),this.say({is:"hint",what:e.what}));this.stats.dist=this.dist,this.stats.flowers=this.flowers,this.stats.clean=Math.max(this.stats.clean,this.dist-this.cleanFrom)}}const g_=[{root:196,scale:[0,2,4,7,9],line:[0,2,4,2,5,4,2,4,3,2,0,2,4,3,2,1],drum:"D..tD.t.D.tkD.t.",flute:1},{root:146.8,scale:[0,2,4,7,9],line:[4,3,2,3,4,6,5,4,2,3,4,2,1,2,0,0],drum:"D.t.D.tkD.t.DDt.",flute:1},{root:220,scale:[0,3,5,7,10],line:[0,2,3,4,3,2,3,0,2,4,5,4,3,2,1,0],drum:"D...t.k.D..t..k.",flute:2},{root:164.8,scale:[0,2,3,7,9],line:[4,5,4,3,2,3,4,2,0,1,2,4,3,2,3,0],drum:"D.tkD.tkDDt.DtkD",flute:1}];class __{constructor(t,e,n=()=>new AudioContext){this.music=t,this.sound=e,this.make=n}music;sound;make;c;out;tune;fx;echo;hiss;strings=new Map;step=0;next=0;timer=0;world=0;pace=0;calm=!0;streak=0;lastFlower=0;wake(){if(!this.c){try{this.c=this.make()}catch{return}const t=this.c,e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,this.out=t.createGain(),this.out.gain.value=.8,this.out.connect(e).connect(t.destination),this.tune=t.createGain(),this.fx=t.createGain(),this.tune.connect(this.out),this.fx.connect(this.out),this.tune.gain.value=this.music?.5:0,this.fx.gain.value=this.sound?2:0,this.hiss=t.createBuffer(1,t.sampleRate,t.sampleRate);const n=this.hiss.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;const s=t.createBuffer(2,t.sampleRate*1.7,t.sampleRate);for(let a=0;a<2;a++){const o=s.getChannelData(a);for(let l=0;l<o.length;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/o.length,3.2)}this.echo=t.createConvolver(),this.echo.buffer=s;const r=t.createGain();r.gain.value=.22,this.echo.connect(r).connect(this.out),this.next=t.currentTime+.1}this.c.state!=="running"&&this.c.resume?.().catch(()=>{}),!this.timer&&typeof window<"u"&&(this.timer=window.setInterval(()=>this.ahead(),45))}rest(){clearInterval(this.timer),this.timer=0,this.c?.suspend?.().catch(()=>{})}set(t,e){if(this.music=t,this.sound=e,!this.c)return;const n=this.c.currentTime;this.tune.gain.setTargetAtTime(t?.5:0,n,.08),this.fx.gain.setTargetAtTime(e?2:0,n,.03)}mood(t,e,n){t!==this.world&&(this.world=t,this.step=0),this.pace=e,this.calm=n}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(s,e+n),t.gain.setTargetAtTime(1e-4,e+n,r/3.2)}tone(t,e,n,s,r,a,o,l=.005){const c=this.c,h=c.createOscillator(),u=c.createGain();return h.type=n,h.frequency.setValueAtTime(s,e),r!==s&&h.frequency.exponentialRampToValueAtTime(Math.max(20,r),e+o),this.env(u,e,l,a,o),h.connect(u).connect(t),h.start(e),h.stop(e+l+o*1.8+.05),u}noise(t,e,n,s,r,a,o,l=1,c=.005){const h=this.c,u=h.createBufferSource(),f=h.createBiquadFilter(),d=h.createGain();u.buffer=this.hiss,u.loop=!0,f.type=n,f.Q.value=l,f.frequency.setValueAtTime(s,e),f.frequency.exponentialRampToValueAtTime(r,e+o),this.env(d,e,c,a,o),u.connect(f).connect(d).connect(t),u.start(e,Math.random()*.8),u.stop(e+c+o*1.8+.05)}string(t){const e=Math.round(t*10);let n=this.strings.get(e);if(n)return n;const s=this.c,r=Math.floor(s.sampleRate*1.1),a=Math.round(s.sampleRate/t);n=s.createBuffer(1,r,s.sampleRate);const o=n.getChannelData(0);let l=0;for(let c=0;c<a;c++){const h=Math.random()*2-1;l=l*.45+h*.55,o[c]=l}for(let c=a;c<r;c++)o[c]=(o[c-a]*.5+o[Math.max(0,c-a-1)]*.5)*.9965;return this.strings.set(e,n),n}pluck(t,e,n){const s=this.c,r=s.createBufferSource(),a=s.createGain();r.buffer=this.string(e),a.gain.setValueAtTime(n,t),a.gain.exponentialRampToValueAtTime(1e-4,t+1),r.connect(a),a.connect(this.tune),r.start(t),r.stop(t+1.05)}flute(t,e,n,s){const r=this.c,a=r.createOscillator(),o=r.createOscillator(),l=r.createGain(),c=r.createGain(),h=r.createOscillator(),u=r.createGain();a.frequency.setValueAtTime(e*.94,t),a.frequency.exponentialRampToValueAtTime(e,t+.07),o.frequency.value=e*2,c.gain.value=.16,h.frequency.value=5.3,u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(e*.009,t+s*.6),h.connect(u).connect(a.frequency),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.07),l.gain.setTargetAtTime(n*.7,t+.1,.2),l.gain.setTargetAtTime(1e-4,t+s,.07),a.connect(l),o.connect(c).connect(l),l.connect(this.tune);const f=r.createGain();f.gain.value=this.music?.8:0,l.connect(f).connect(this.echo);for(const d of[a,o,h])d.start(t),d.stop(t+s+.5);this.noise(this.tune,t,"bandpass",e*2.2,e*2,n*.13,s,3,.04)}drum(t,e,n){e==="D"?(this.tone(this.tune,t,"sine",128,58,n,.26),this.noise(this.tune,t,"lowpass",900,200,n*.25,.04)):e==="t"?(this.tone(this.tune,t,"sine",370,300,n*.42,.1),this.noise(this.tune,t,"bandpass",2100,1500,n*.28,.035,2)):e==="k"&&this.noise(this.tune,t,"bandpass",3300,2400,n*.32,.03,3)}bell(t=this.c?.currentTime??0,e=392,n=.22){this.c&&[[1,1,2.6],[2.76,.5,1.7],[5.4,.28,1],[8.93,.12,.5]].forEach(([s,r,a])=>{const o=this.tone(this.fx,t,"sine",e*s,e*s,n*r,a);this.sound&&o.connect(this.echo)})}ahead(){const t=this.c;if(!(!t||t.state!=="running"))for(this.next<t.currentTime&&(this.next=t.currentTime+.05);this.next<t.currentTime+.16;)this.next+=this.beat(this.next)}beat(t){const e=g_[this.world],n=this.step++,s=n%16,r=Math.floor(n/16),a=60/(this.calm?92:112+this.pace*26)/4,o=(h,u=0)=>e.root*Math.pow(2,(e.scale[(h%5+5)%5]+12*(Math.floor(h/5)+u))/12);if(!this.music)return a;const l=[0,0,-1,1][(r>>1)%4],c=r%8;if(s%2===0){const h=[0,2,4,2,5,4,2,1][s/2]+l;this.pluck(t,o(h,(this.calm,0)),(s%8?.2:.3)*(this.calm?.9:1)),!this.calm&&s%4===2&&this.pluck(t+a*.02,o(h+2,1),.09)}if(s%8===0&&this.tone(this.tune,t,"triangle",o(l,-1),o(l,-1),.26,a*6,.01),this.calm||(this.drum(t,e.drum[s],c===7&&s>11?.7:.55),s%2===0&&this.noise(this.tune,t,"highpass",7e3,6500,s%4?.045:.025,.035),this.pace>.35&&s%4===2&&this.drum(t+a,"k",.4)),c>=4&&s%4===0&&(!this.calm||c<6)){const h=c%4*4+s/4,u=e.line[h%16];(s%8===0||h%3)&&this.flute(t,o(u,e.flute),.15,a*(s%8===0?3.6:2.6))}return a}play(t){const e=this.c;if(!e||!this.sound||e.state!=="running"&&!(e instanceof(globalThis.OfflineAudioContext??class{})))return;const n=e.currentTime+.005,s=this.fx,r=a=>660*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24][a]/12);switch(t){case"flower":{this.streak=n-this.lastFlower<.55?Math.min(10,this.streak+1):0,this.lastFlower=n;const a=r(this.streak);this.tone(s,n,"sine",a,a,.17,.16),this.tone(s,n+.045,"triangle",a*1.5,a*1.5,.08,.13);break}case"jump":this.tone(s,n,"sine",300,620,.2,.17),this.noise(s,n,"bandpass",700,1700,.09,.16);break;case"land":this.tone(s,n,"sine",130,62,.28,.1),this.noise(s,n,"lowpass",900,260,.13,.08);break;case"slide":case"dive":this.noise(s,n,"bandpass",1500,520,.24,.36,1.3,.03);break;case"lane":this.noise(s,n,"bandpass",900,1700,.26,.13,1.2,.02);break;case"turn":this.noise(s,n,"bandpass",500,2100,.2,.26,1.2,.05);break;case"item":[0,2,3,5].forEach((a,o)=>this.tone(s,n+o*.07,"triangle",r(a),r(a),.2,.26)),this.bell(n+.2,1318,.05);break;case"end":this.tone(s,n,"triangle",660,660,.12,.14),this.tone(s,n+.12,"triangle",494,494,.12,.2);break;case"close":this.tone(s,n,"sine",990,1980,.11,.16),this.tone(s,n+.07,"sine",1485,2970,.07,.16);break;case"smash":this.noise(s,n,"lowpass",2600,300,.42,.2),this.tone(s,n,"square",190,70,.12,.13);break;case"pop":this.tone(s,n,"sine",420,1500,.24,.12),this.noise(s,n,"highpass",2500,5e3,.16,.22);break;case"trip":this.tone(s,n,"sine",210,70,.4,.18),this.noise(s,n,"lowpass",1400,300,.26,.14),this.growl(n+.18,.2);break;case"crash":case"wall":this.tone(s,n,"sine",170,42,.5,.42),this.noise(s,n,"lowpass",3200,180,.4,.34),[523,415,330,262].forEach((a,o)=>this.tone(s,n+.28+o*.13,"triangle",a,a*.97,.15,.2));break;case"fall":this.tone(s,n,"sine",1150,170,.2,.95),this.noise(s,n,"bandpass",2e3,400,.08,.9);break;case"caught":this.growl(n,.26),[392,494,587,784].forEach((a,o)=>this.tone(s,n+.5+o*.1,"triangle",a,a,.15,.22));break;case"growl":this.growl(n,.24);break;case"world":this.bell(n,392,.12),this.bell(n+.34,588,.07);break;case"best":[0,2,4,5,7,8].forEach((a,o)=>this.tone(s,n+o*.09,"triangle",r(a),r(a),.18,.32));break;case"buy":[5,7,10].forEach((a,o)=>this.tone(s,n+o*.06,"sine",r(a),r(a),.17,.22));break;case"no":this.tone(s,n,"triangle",294,262,.26,.16);break;case"tick":this.tone(s,n,"triangle",720,720,.24,.09);break}}growl(t,e){const n=this.c,s=n.createOscillator(),r=n.createOscillator(),a=n.createGain(),o=n.createBiquadFilter(),l=n.createGain();s.type="sawtooth",s.frequency.setValueAtTime(95,t),s.frequency.linearRampToValueAtTime(72,t+.55),r.frequency.value=27,a.gain.value=24,r.connect(a).connect(s.frequency),o.type="bandpass",o.Q.value=2.4,o.frequency.setValueAtTime(330,t),o.frequency.linearRampToValueAtTime(720,t+.2),o.frequency.linearRampToValueAtTime(280,t+.6),this.env(l,t,.07,e*2.6,.55),s.connect(o).connect(l).connect(this.fx);for(const c of[s,r])c.start(t),c.stop(t+.75)}}const Xh=[{top:"#2f86d8",mid:"#93d3ef",low:"#ffe6cf",sun:"#fff0cf",sunAt:[.7,.62],sunPower:3,sky:"#d8efff",ground:"#8a9a5a",fill:1.75,near:48,far:158,glow:.35,stars:0,cloud:"#ffffff",clouds:.75,rock:"#6c82a8",snow:"#ffffff",snowline:104,rim:"#fff3d8",air:["#ff8fb0","#ffd0de"],fall:.9,size:.17,drift:1.4},{top:"#4a5cb8",mid:"#ff9f6b",low:"#ffd79a",sun:"#ffcf96",sunAt:[-.6,.36],sunPower:3.3,sky:"#ffe6d6",ground:"#9a7a4a",fill:1.6,near:46,far:160,glow:.45,stars:.1,cloud:"#ffc9a0",clouds:.8,rock:"#875a86",snow:"#ffd9bd",snowline:116,rim:"#ffd08a",air:["#ffe28a","#ffc04a"],fall:-.12,size:.1,drift:.7},{top:"#1f63c4",mid:"#7fc0f2",low:"#e9f4fd",sun:"#ffffff",sunAt:[.45,.66],sunPower:2.5,sky:"#dcecff",ground:"#9db4d6",fill:1.8,near:42,far:150,glow:.4,stars:0,cloud:"#ffffff",clouds:.55,rock:"#5f7ba6",snow:"#ffffff",snowline:50,rim:"#e6f4ff",air:["#ffffff","#e3f1ff"],fall:2.1,size:.13,drift:2.4},{top:"#0a0e33",mid:"#2b2a72",low:"#7a4488",sun:"#a9bcff",sunAt:[.5,.7],sunPower:1.5,sky:"#8f86e0",ground:"#7a3a52",fill:1.75,near:44,far:150,glow:1.15,stars:1,cloud:"#6a55a8",clouds:.4,rock:"#3c3f85",snow:"#a9aee8",snowline:100,rim:"#ffb45e",air:["#ffd257","#ff9f43"],fall:-.45,size:.12,drift:.8}],Bo=["top","mid","low","sun","sky","ground","cloud","rock","snow","rim"],qh=["sunPower","fill","near","far","glow","stars","clouds","snowline"],kc=Xh.map(i=>({...Object.fromEntries(Bo.map(t=>[t,new Ut(i[t])])),...Object.fromEntries(qh.map(t=>[t,i[t]])),dir:new F(Math.sin(i.sunAt[0])*Math.cos(i.sunAt[1]),Math.sin(i.sunAt[1]),-Math.cos(i.sunAt[0])*Math.cos(i.sunAt[1]))}));class x_{group=new Pe;now;dome;far;constructor(t){const e=kc[t];this.now={...e,dir:e.dir.clone()};for(const o of Bo)this.now[o]=e[o].clone();const n=this.now,s={top:{value:n.top},mid:{value:n.mid},low:{value:n.low},sun:{value:n.sun},cloud:{value:n.cloud},dir:{value:n.dir},stars:{value:0},clouds:{value:0},rock:{value:n.rock},snow:{value:n.snow},snowline:{value:60},uTime:Le.uTime};this.dome=new Xe({uniforms:s,side:He,depthWrite:!1,fog:!1,vertexShader:"varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top, mid, low, sun, cloud, dir; uniform float stars, clouds, uTime; varying vec3 v;
        float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
        void main() {
          vec3 d = normalize(v); float h = d.y, near = max(dot(d, dir), 0.0);
          vec3 c = mix(low, mid, smoothstep(0.02, 0.26, h)); c = mix(c, top, smoothstep(0.16, 0.72, h));
          c += sun * (pow(near, 6.0) * 0.16 + pow(near, 60.0) * 0.3);
          if (stars > 0.01 && h > 0.0) { vec2 g = vec2(atan(d.x, d.z) * 46.0, h * 62.0), i = floor(g); float r = hash(i); vec2 o = fract(g) - 0.5 - (vec2(hash(i + 3.1), hash(i + 7.7)) - 0.5) * 0.6; c += stars * step(0.86, r) * smoothstep(0.11, 0.0, length(o)) * (0.6 + 0.4 * sin(uTime * 2.0 + r * 90.0)) * smoothstep(0.02, 0.2, h); }
          vec3 disc = sun * 1.15; c = mix(c, disc, smoothstep(0.9975, 0.9982, near));
          if (h > 0.015) { vec2 p = d.xz / (h + 0.16) * 1.35 + vec2(uTime * 0.006, 0.0); float f = noise(p) * 0.55 + noise(p * 2.1 + 4.0) * 0.28 + noise(p * 4.3 + 9.0) * 0.17; float a = smoothstep(0.52, 0.7, f) * clouds * smoothstep(0.02, 0.16, h); c = mix(c, mix(cloud, sun, 0.25 * near), a * 0.9); }
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`});const r=new Ie(new Cs(700,32,20),this.dome);r.renderOrder=5,r.frustumCulled=!1,this.far=new Xe({uniforms:s,fog:!1,vertexShader:"attribute float haze; varying vec3 n, at; varying float y, z; void main() { n = normal; at = position; y = position.y; z = haze; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 rock, snow, low, mid, sun, dir; uniform float snowline; varying vec3 n, at; varying float y, z;
        void main() {
          // every mountain has a bright and a dark side, from wherever it is seen
          vec3 m = normalize(n), side = normalize(vec3(-at.z, 0.0, at.x)); float light = clamp(0.5 + 0.62 * dot(m, side) + 0.22 * m.y, 0.0, 1.0);
          float jag = sin(at.x * 0.21 + at.z * 0.17) * 9.0 + sin(at.x * 0.07 - at.z * 0.11) * 13.0, cap = smoothstep(-3.0, 3.0, y + jag + m.y * 40.0 - snowline);
          vec3 c = mix(rock * mix(0.62, 1.12, light), snow * mix(mix(rock, vec3(1.0), 0.55), vec3(1.0), light), cap) * mix(vec3(1.0), sun, 0.35);
          c = mix(low, c, smoothstep(-6.0, 96.0, y) * (1.0 - z)); gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`});const a=new Ie(this.mountains(),this.far);a.frustumCulled=!1,a.renderOrder=4,this.group.add(a,r)}mountains(){const t=Or(11),e=[],n=[],s=[],r=new F,a=new F,o=new F,l=new F,c=new F,h=(f,d,_,x,g)=>{const T=Math.sin(f)*d,S=Math.cos(f)*d,R=t()*6,b=[];for(let p=0;p<=5;p++){const E=p/5,w=[];for(let A=0;A<9;A++){const L=R+A/9*Math.PI*2,N=A%2?.72:1.12,D=E*x*(N+(t()-.5)*.35);w.push(new F(T+Math.sin(L)*D,_*(1-Math.pow(E,.82))+(p&&p<5?(t()-.5)*_*.13:0)-(p===5?20:0),S+Math.cos(L)*D))}b.push(w)}for(let p=0;p<5;p++)for(let E=0;E<9;E++){const w=b[p][E],A=b[p][(E+1)%9],L=b[p+1][E],N=b[p+1][(E+1)%9];for(const[D,O,H]of p?[[w,L,N],[w,N,A]]:[[w,L,N]]){r.copy(D),a.copy(O),o.copy(H),c.crossVectors(l.subVectors(a,r),o.clone().sub(r)).normalize();for(const X of[r,a,o])e.push(X.x,X.y,X.z),n.push(c.x,c.y,c.z),s.push(g)}}};for(let f=0;f<30;f++)h(f/30*6.283+t()*.12,520+t()*50,120+t()*85+(f%6===0?45:0),82+t()*40,.3);for(let f=0;f<34;f++)h(f/34*6.283+t()*.15,400+t()*40,46+t()*48,58+t()*30,.12);const u=new ve;return u.setAttribute("position",new qt(e,3)),u.setAttribute("normal",new qt(n,3)),u.setAttribute("haze",new qt(s,1)),u}toward(t,e){const n=this.now,s=kc[t];for(const r of Bo)n[r].lerp(s[r],e);for(const r of qh)n[r]+=(s[r]-n[r])*e;n.dir.lerp(s.dir,e).normalize(),this.dome.uniforms.stars.value=n.stars,this.dome.uniforms.clouds.value=n.clouds,this.far.uniforms.snowline.value=n.snowline,Le.uGlow.value=n.glow,Le.uRim.value.copy(n.rim)}}const Ps=i=>`uniform vec2 uBend; ${i.replace("/*bend*/",zh)}`;class v_{points;m;world=-1;next=-1;fade=0;constructor(t=240){const e=new ve,n=new Float32Array(t*3),s=new Float32Array(t*2);for(let r=0;r<t;r++)n.set([Math.random(),Math.random(),Math.random()],r*3),s.set([Math.random(),Math.random()],r*2);e.setAttribute("position",new qt(n,3)),e.setAttribute("q",new qt(s,2)),this.m=new Xe({transparent:!0,depthWrite:!1,uniforms:{...Le,eye:{value:new F},a:{value:new Ut},b:{value:new Ut},fall:{value:1},size:{value:.1},drift:{value:1},fade:{value:0},scale:{value:600},lit:{value:0}},vertexShader:Ps(`attribute vec2 q; uniform float uTime, fall, size, drift, scale; uniform vec3 eye, a, b; varying vec3 c; varying float far, tw;
        void main() { vec3 box = vec3(46.0, 17.0, 46.0); vec3 w = position * box + vec3(sin(uTime * 0.7 + q.x * 40.0) * drift + uTime * drift * 0.5, -uTime * fall * (0.7 + q.y * 0.6), cos(uTime * 0.6 + q.y * 40.0) * drift);
          w = mod(w - eye + box * 0.5, box) - box * 0.5 + eye; c = mix(a, b, q.x); tw = 0.55 + 0.45 * sin(uTime * (2.0 + q.x * 3.0) + q.y * 60.0);
          vec4 mvPosition = modelViewMatrix * vec4(w, 1.0); /*bend*/ far = smoothstep(23.0, 14.0, -mvPosition.z) * smoothstep(1.0, 3.0, -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition; gl_PointSize = size * (0.6 + q.y * 0.8) * scale / max(1.0, -mvPosition.z); }`),fragmentShader:`uniform float fade, lit; varying vec3 c; varying float far, tw; void main() { float d = length(gl_PointCoord - 0.5); float s = smoothstep(0.5, mix(0.36, 0.0, lit), d); gl_FragColor = vec4(c, s * far * fade * mix(0.9, tw, lit));
        #include <colorspace_fragment>
      }`}),this.points=new vh(e,this.m),this.points.frustumCulled=!1,this.points.renderOrder=8}update(t,e,n,s){const r=this.m.uniforms;if(e!==this.next&&(this.next=e),this.world!==this.next){if(this.fade-=t*1.4,this.fade<=0){this.world=e;const a=Xh[e];r.a.value.set(a.air[0]),r.b.value.set(a.air[1]),r.fall.value=a.fall,r.size.value=a.size,r.drift.value=a.drift,r.lit.value=e%2,this.m.blending=e%2?Tr:1,this.fade=0}}else this.fade=Math.min(1,this.fade+t);r.fade.value=this.fade,r.eye.value.copy(n),r.scale.value=s}}class M_{points;n=420;i=0;p;v;c;s;life;full;drag;size;m;col=new Ut;busy=0;constructor(){const t=this.n,e=new ve;this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.c=new Float32Array(t*3),this.s=new Float32Array(t),this.size=new Float32Array(t),this.life=new Float32Array(t),this.full=new Float32Array(t).fill(1),this.drag=new Float32Array(t),e.setAttribute("position",new qt(this.p,3).setUsage(xs)),e.setAttribute("tone",new qt(this.c,3).setUsage(xs)),e.setAttribute("size",new qt(this.s,1).setUsage(xs)),this.p=e.attributes.position.array,this.c=e.attributes.tone.array,this.s=e.attributes.size.array,this.m=new Xe({transparent:!0,depthWrite:!1,uniforms:{...Le,scale:{value:600}},vertexShader:Ps("attribute vec3 tone; attribute float size; uniform float scale; varying vec3 c; void main() { c = tone; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); /*bend*/ gl_Position = projectionMatrix * mvPosition; gl_PointSize = size * scale / max(0.5, -mvPosition.z); }"),fragmentShader:`varying vec3 c; void main() { float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(c, smoothstep(0.5, 0.34, d));
        #include <colorspace_fragment>
      }`}),this.points=new vh(e,this.m),this.points.frustumCulled=!1,this.points.renderOrder=9}burst(t,e,n,s,r,a={}){const{speed:o=4,up:l=3,size:c=.16,life:h=.6,drag:u=9,spread:f=.2,push:d=[0,0]}=a;for(let _=0;_<s;_++){const x=this.i,g=x*3,m=Math.random()*6.283,v=Math.random();this.i=(x+1)%this.n,this.p[g]=t+(Math.random()-.5)*f,this.p[g+1]=e+(Math.random()-.5)*f,this.p[g+2]=n+(Math.random()-.5)*f,this.v[g]=Math.cos(m)*o*v+d[0],this.v[g+1]=l*(.4+Math.random()),this.v[g+2]=Math.sin(m)*o*v+d[1],this.col.set(r[_%r.length]),this.c[g]=this.col.r,this.c[g+1]=this.col.g,this.c[g+2]=this.col.b,this.life[x]=this.full[x]=h*(.6+Math.random()*.7),this.size[x]=c*(.6+Math.random()*.8),this.drag[x]=u}this.busy=2}update(t,e){if(this.m.uniforms.scale.value=e,this.points.visible=this.busy>0,!(this.busy<=0)){this.busy-=t;for(let n=0;n<this.n;n++){if(this.life[n]<=0){this.s[n]=0;continue}const s=n*3;this.life[n]-=t,this.v[s+1]-=this.drag[n]*t,this.p[s]+=this.v[s]*t,this.p[s+1]=Math.max(.05,this.p[s+1]+this.v[s+1]*t),this.p[s+2]+=this.v[s+2]*t,this.s[n]=this.size[n]*Math.min(1,Math.max(0,this.life[n]/this.full[n])*1.8)}for(const n of["position","tone","size"])this.points.geometry.attributes[n].needsUpdate=!0}}}class S_{mesh;m;constructor(t=46){const e=[],n=[];for(let r=0;r<t;r++){const a=Math.random()*6.283,o=2.3+Math.random()*2.4,l=Math.cos(a)*o,c=Math.sin(a)*o,h=.012+Math.random()*.014,u=-Math.sin(a)*h,f=Math.cos(a)*h,d=Math.random();for(const[_,x]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])e.push(l+u*_,c+f*_,x),n.push(d,x)}const s=new ve;s.setAttribute("position",new qt(e,3)),s.setAttribute("q",new qt(n,2)),this.m=new Xe({transparent:!0,depthWrite:!1,depthTest:!1,side:2,uniforms:{uTime:Le.uTime,power:{value:0}},vertexShader:"attribute vec2 q; uniform float uTime; varying float e; void main() { float z = -22.0 + fract(q.x + uTime * (1.6 + q.x)) * 24.0; e = q.y * (1.0 - q.y) * 4.0 + 0.25; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, z + position.z * 3.4, 1.0); }",fragmentShader:"uniform float power; varying float e; void main() { gl_FragColor = vec4(1.0, 0.97, 0.88, 0.5 * power * e); }"}),this.mesh=new Ie(s,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,this.mesh.visible=!1}set(t){this.m.uniforms.power.value=t,this.mesh.visible=t>.02}}const Ga=(i,t,e)=>new Xe({transparent:!0,depthWrite:!1,blending:Tr,uniforms:{...Le,c:{value:new Ut(t)},k:{value:e}},vertexShader:Ps(`varying vec2 p; varying float far; void main() { p = position.xy * 2.0; ${i?"vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position.x, 0.0, position.y, 1.0);":"vec4 mvPosition = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0); mvPosition.xy += position.xy * length(instanceMatrix[0].xyz); mvPosition.z -= 0.35;"} /*bend*/ far = smoothstep(120.0, 60.0, -mvPosition.z); gl_Position = projectionMatrix * mvPosition; }`),fragmentShader:`uniform vec3 c; uniform float k, uGlow; varying vec2 p; varying float far; void main() { float d = max(0.0, 1.0 - length(p)); gl_FragColor = vec4(c * d * d * k * min(1.0, uGlow) * far, 1.0);
    #include <colorspace_fragment>
  }`}),Ha=()=>new ji(1,1),Gc=()=>{const i=new Xe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{...Le,k:{value:.4}},vertexShader:Ps("varying vec2 p; void main() { p = position.xy * 2.0; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); /*bend*/ gl_Position = projectionMatrix * mvPosition; }"),fragmentShader:"uniform float k; varying vec2 p; void main() { float d = max(0.0, 1.0 - length(p)); gl_FragColor = vec4(0.05, 0.03, 0.1, smoothstep(0.0, 0.7, d) * k); }"}),t=new Ie(new ji(1,1),i);return t.rotation.x=-Math.PI/2,t.renderOrder=1,t},y_=()=>new Xe({transparent:!0,depthWrite:!1,uniforms:{...Le,k:{value:1}},vertexShader:Ps("varying vec3 n, e; void main() { vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); /*bend*/ n = normalize(normalMatrix * normal); e = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition; }"),fragmentShader:`uniform float k, uTime; varying vec3 n, e; void main() { float f = pow(1.0 - max(dot(n, e), 0.0), 2.2); vec3 c = mix(vec3(0.45, 0.88, 1.0), vec3(1.0, 0.75, 0.95), 0.5 + 0.5 * sin(n.y * 5.0 + uTime * 2.0)); gl_FragColor = vec4(c, (f * 0.85 + 0.07) * k);
    #include <colorspace_fragment>
  }`}),Ce=32,ds=2,Va=172,En=Ce/ds,ps=(i,t)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},ni=(i,t)=>{const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(ps(e,n)*(1-a)+ps(e+1,n)*a)*(1-o)+(ps(e,n+1)*(1-a)+ps(e+1,n+1)*a)*o},rn=(i,t,e)=>{const n=xe((e-i)/(t-i));return n*n*(3-2*n)},ye=i=>new Ut(i),b_=[{a:ye("#5fa440"),b:ye("#90c055"),steep:ye("#55893c"),deep:ye("#8a7358"),water:ye("#4db4d6")},{a:ye("#86bd48"),b:ye("#e6c250"),steep:ye("#a9713f"),deep:ye("#b07a48"),water:ye("#5fb0c0")},{a:ye("#f4f9ff"),b:ye("#dfebf9"),steep:ye("#b9cde6"),deep:ye("#8fa6c8"),water:ye("#a9dcf5")},{a:ye("#5d3c56"),b:ye("#6d4760"),steep:ye("#4d3150"),deep:ye("#3d2846"),water:ye("#33407f")}],E_=(i,t,e,n)=>{if(i===0)return rn(4,34,n)*(3+7*ni(t*.035,e*.035))+ni(t*.22,e*.22)*rn(3,9,n)*.9;if(i===1){const s=(ni(t*.02+40,e*.02)*2-.85)*13*rn(4,30,n)+.7,r=s/1.4,a=r-Math.floor(r);return(Math.floor(r)+rn(.78,1,a))*1.4-.05}return i===2?-rn(4,40,n)*17+(ni(t*.06,e*.06+9)-.3)*9*rn(6,22,n)+ni(t*.25,e*.25)*rn(3,8,n)*.8:rn(26,70,n)*6*ni(t*.03,e*.03)},Hc=[{n:40,list:[{m:"rhodo0",w:2.2,min:7.4,max:70,size:[.85,1.5],r:1.9,tall:!0},{m:"rhodo1",w:1.8,min:7.4,max:70,size:[.85,1.4],r:1.9,tall:!0},{m:"rhodo2",w:1.8,min:7.4,max:70,size:[.8,1.5],r:1.9,tall:!0},{m:"pine0",w:3,min:10,max:99,size:[.9,1.9],r:1.7,tall:!0},{m:"pine1",w:3,min:9,max:99,size:[.8,1.6],r:1.6,tall:!0},{m:"bamboo",w:1.4,min:7,max:30,size:[.8,1.25],r:1,tall:!0},{m:"rock0",w:1.5,min:5.8,max:50,size:[.5,1.5],r:1.2},{m:"grass",w:7,min:4.7,max:22,size:[.7,1.3],r:.3},{m:"fern",w:3.6,min:5.1,max:24,size:[.7,1.4],r:.7}]},{n:40,list:[{m:"tree1",w:1.6,min:9,max:80,size:[.8,1.4],r:2.4,tall:!0},{m:"village0",w:.7,min:12,max:60,size:[.95,1.2],r:4.6,tall:!0},{m:"village1",w:.7,min:12,max:60,size:[.95,1.2],r:4.6,tall:!0},{m:"hay",w:1.6,min:6.8,max:50,size:[.8,1.35],r:1.4},{m:"wheat",w:11,min:4.8,max:40,size:[.8,1.4],r:.35},{m:"marigolds",w:5,min:5.1,max:30,size:[.7,1.3],r:.8},{m:"rock1",w:.8,min:6,max:40,size:[.5,1.1],r:1.2},{m:"swing",w:.22,min:11,max:34,size:[1,1.2],r:2.6,tall:!0}]},{n:26,list:[{m:"snowpine",w:5,min:7.6,max:90,size:[.7,1.7],r:1.7,tall:!0},{m:"rock2",w:4,min:6,max:60,size:[.6,2.4],r:1.3},{m:"ice",w:2.4,min:5.8,max:30,size:[.6,1.5],r:.9},{m:"tent0",w:.8,min:7.6,max:20,size:[1,1.15],r:2.2},{m:"tent1",w:.6,min:7.6,max:20,size:[1,1.15],r:2.2},{m:"cairn",w:1.6,min:5.7,max:16,size:[.8,1.3],r:.8},{m:"chorten",w:.35,min:13,max:34,size:[1,1.3],r:5,tall:!0}]},{n:22,list:[{m:"home0",w:1.5,min:21,max:90,size:[1,1.35],r:4.6,tall:!0},{m:"home1",w:1.5,min:21,max:90,size:[1,1.4],r:4.4,tall:!0},{m:"pagoda",w:.7,min:20,max:80,size:[1.1,1.6],r:5.2,tall:!0},{m:"marigolds",w:2.4,min:5.2,max:6.8,size:[.6,.9],r:.7},{m:"tree1",w:1,min:20,max:80,size:[.7,1],r:2.3,tall:!0}]}],w_={grass:420,wheat:460,fern:200,marigolds:260,pine0:200,pine1:200,rock0:130,bamboo:90,rhodo0:130,rhodo1:120,rhodo2:120,tree1:130,hay:120,diyos:170,planks:260,rail:60,marigold:520,house0:50,house1:50,house2:50,home0:110,home1:110,lamp:60,snowpine:170,rock2:150,ice:110,skylamp:60},T_=new Set(["planks","diyos","grass","wheat"]);class A_{group=new Pe;still=vr("still");spin=vr("spin");ground=vr("ground");pools=new Map;views=new Map;patches=new Map;spare=[];course;queue=[];marks=[];t=0;onGone;*prepare(){const t=(e,n,s,r,a=!0,o=!1)=>{const l=new Dg(n,s,r,a,o);this.pools.set(e,l),this.group.add(l.mesh)};for(const[e,n]of Object.entries(wn))typeof n!="function"||["slab","curb","wall","gate"].includes(e)||(t(e,n(),e==="marigold"?this.spin:this.still,w_[e]??50,!T_.has(e)&&e!=="marigold"&&e!=="skylamp",e==="planks"),yield);for(let e=0;e<4;e++){for(let n=0;n<3;n++)t(`slab${e}${n}`,wn.slab(e,n+1),this.still,420,!1,!0);t(`curb${e}`,wn.curb(e),this.still,200,!1,!0),t(`wall${e}`,wn.wall(e),this.still,30,!0,!0),t(`gate${e}`,wn.gate(e),this.still,6),yield;for(const n of Object.keys(vi))n==="yak"&&e||(t(`${n}${e}`,wn.thing[n](e),this.still,60),yield)}for(const[e,n]of Object.entries(wn.gift))t(`gift-${e}`,n(),this.spin,8),yield;t("halo",Ha(),Ga(!1,"#ffa23e",.6),420,!1),t("pool",Ha(),Ga(!0,"#ff9a3c",.6),160,!1),t("shine",Ha(),Ga(!1,"#ffe9a0",.75),12,!1);for(const e of["halo","pool","shine"])this.pools.get(e).mesh.renderOrder=7}warm(t){for(const e of this.pools.values())t?e.w=e.add(0,-500,0):e.drop(e.w)}reset(t){for(const e of[...this.views.keys()])this.unview(e);for(const e of[...this.patches.keys()])this.unpatch(e);this.course=t,this.queue=[]}away(t,e,n){const s=e-t.ox,r=n-t.oz,a=t.h?s*t.h:-r,o=t.h?r*t.h:s,l=t.i?-qe:-28;return Math.hypot(Math.max(l-a,0,a-t.len-qe),Math.max(Math.abs(o)-qe,0))}near(t,e,n){const s=Math.max(0,Math.min(...this.views.keys(),1e9)-1),r=[];for(let a=Number.isFinite(s)&&s<1e8?s:0;a<this.course.segs.length;a++)this.away(this.course.segs[a],t,e)<n&&r.push(this.course.segs[a]);return r}mix=[0,0,0,0];height(t,e,n){let s=1e9,r=0;const a=this.mix;a[0]=a[1]=a[2]=a[3]=0;for(const c of n){const h=this.away(c,t,e),u=1/(1+h*h*h*.02+h);a[c.world]+=u,r+=u,h<s&&(s=h)}let o=0;for(let c=0;c<4;c++)a[c]&&(a[c]/=r,o+=a[c]*E_(c,t,e,s+qe));o-=s>0?.1:.32;let l=0;for(const c of n)for(const h of c.cuts){const u=t-c.ox,f=e-c.oz,d=c.h?u*c.h:-f,_=Math.abs(c.h?f*c.h:u);d>h.a&&d<h.b&&_<46&&(l=Math.max(l,1-rn(20,46,_)))}return this.d=s,this.cut=l,l?o*(1-l)-11*l:o}d=0;cut=0;patch(t,e){const n=`${t},${e}`,s=(t+.5)*Ce,r=(e+.5)*Ce,a=this.near(s,r,125);if(this.patches.has(n)||!a.length)return;const o=this.spare.pop()??this.blank(),l=o.geometry.attributes.position,c=o.geometry.attributes.normal,h=o.geometry.attributes.color,u=[],f=[],d=[],_=[],x=t*Ce,g=e*Ce;for(let w=0;w<=En;w++)for(let A=0;A<=En;A++)u.push(this.height(x+A*ds,g+w*ds,a)),f.push(this.d),d.push(this.cut),_.push([...this.mix]);const m=l.array,v=c.array,T=h.array;let S=0;const R=new Ut,b=new Ut,p=new Ut;for(let w=0;w<En;w++)for(let A=0;A<En;A++){const L=w*(En+1)+A,N=L+1,D=L+En+1,O=D+1,H=(A+w)%2;for(const X of H?[[L,D,N],[N,D,O]]:[[L,D,O],[L,O,N]]){const B=X.map(Et=>[Et%(En+1)*ds,u[Et],Math.floor(Et/(En+1))*ds]),J=B[1][0]-B[0][0],W=B[1][1]-B[0][1],Q=B[1][2]-B[0][2],dt=B[2][0]-B[0][0],xt=B[2][1]-B[0][1],Ft=B[2][2]-B[0][2];let Y=W*Ft-Q*xt,at=Q*dt-J*Ft,vt=J*xt-W*dt;const ot=Math.hypot(Y,at,vt)||1;Y/=ot,at/=ot,vt/=ot;const nt=x+(B[0][0]+B[1][0]+B[2][0])/3,At=g+(B[0][2]+B[1][2]+B[2][2])/3,ee=(B[0][1]+B[1][1]+B[2][1])/3,Rt=Math.max(d[X[0]],d[X[1]],d[X[2]]),Vt=_[X[0]];R.setRGB(0,0,0);for(let Et=0;Et<4;Et++)if(Vt[Et]>.02){const ae=b_[Et],he=ni(nt*.11,At*.11);b.copy(ae.a).lerp(ae.b,Et===1?xe((Math.floor(ee/1.4+.3)&1?.05:.6)+rn(.35,.7,ni(nt*.05+7,At*.05))*.75-.2):rn(.3,.75,he)),b.lerp(ae.steep,rn(.93,.72,at)),Rt>.1&&b.lerp(ee<-8.2?ae.water:p.copy(ae.deep),Math.min(1,Rt*1.3)),R.r+=b.r*Vt[Et],R.g+=b.g*Vt[Et],R.b+=b.b*Vt[Et]}const Jt=.95+ps(Math.round(nt*9),Math.round(At*9))*.1;for(let Et=0;Et<3;Et++,S+=3)m[S]=B[Et][0],m[S+1]=B[Et][1],m[S+2]=B[Et][2],v[S]=Y,v[S+1]=at,v[S+2]=vt,T[S]=R.r*Jt,T[S+1]=R.g*Jt,T[S+2]=R.b*Jt}}l.needsUpdate=c.needsUpdate=h.needsUpdate=!0,o.geometry.computeBoundingSphere(),o.geometry.boundingSphere.radius+=14,o.position.set(x,0,g),o.visible=!0;const E={mesh:o,copies:[],x:s,z:r,ups:[]};this.patches.set(n,E),this.scatter(E,x,g,a)}blank(){const t=new ve,e=En*En*6;for(const s of["position","normal","color"])t.setAttribute(s,new Pn(new Float32Array(e*3),3));t.setAttribute("fx",new Pn(new Float32Array(e*2),2));const n=new Ie(t,this.ground);return n.receiveShadow=!0,this.group.add(n),n}scatter(t,e,n,s){const r=Or(Math.imul(e+7,73856093)^Math.imul(n+3,19349663)),a=[];this.height(t.x,t.z,s);let o=r(),l=0;for(;l<3&&o>this.mix[l];l++)o-=this.mix[l];for(let c=0;c<Hc[l].n;c++){const h=e+r()*Ce,u=n+r()*Ce,f=this.height(h,u,s),d=this.d+qe,_=r(),x=r();let g=r(),m=0;for(;m<3&&g>this.mix[m];m++)g-=this.mix[m];const v=Hc[m].list.filter(w=>d>=w.min&&d<=w.max);if(!v.length||this.cut>.02)continue;let T=r()*v.reduce((w,A)=>w+A.w,0),S=v[0];for(const w of v)if(T-=w.w,T<=0){S=w;break}const R=S.size[0]+(S.size[1]-S.size[0])*x,b=S.r*R;if(d<S.min+(R-1)*S.r*.7||a.some(([w,A,L])=>Math.hypot(w-h,A-u)<L+b)||S.tall&&s.some(w=>{const[A,L]=_n(w,w.len,0);return Math.hypot(A-h,L-u)<14+b}))continue;a.push([h,u,b]);const p=S.m.startsWith("home")||S.m.startsWith("village")?Math.round(_*4)*(Math.PI/2)+(_-.5)*.25:_*6.283,E=this.pools.get(S.m).add(h,f-.12*R,u,p,R);E&&t.copies.push(E)}if(l===3)for(let c=0;c<2;c++){const h=e+r()*Ce,u=n+r()*Ce,f=9+r()*26,d=.9+r()*.7;if(s.some(x=>this.away(x,h,u)<5))continue;const _=this.pools.get("skylamp").add(h,f,u,0,d);_&&(t.copies.push(_),t.ups.push({c:_,x:h,y:f,z:u,v:.4+r()*.6}))}}unpatch(t){const e=this.patches.get(t);for(const n of e.copies)n.pool.drop(n);e.mesh.visible=!1,this.spare.push(e.mesh),this.patches.delete(t)}view(t){const e={g:t,copies:[],obs:[],flowers:[],items:[]},n=-t.h*Math.PI/2,s=t.world,r=Or(t.i*977+5);this.views.set(t.i,e);const a=(h,u,f,d=0,_=0,x=1)=>{const[g,m]=_n(t,u,f),v=this.pools.get(h).add(g,d,m,n+_,x);v&&e.copies.push(v)},o=(h,u)=>t.cuts.find(f=>f.a<u&&f.b>h),l=t.i?qe:-28;for(let h=l;h<t.len+qe;h+=kn){const u=h<t.len-qe?o(h,h+kn):void 0,f=h>=t.len-qe;for(let d=0;d<3;d++)t.holes.some(_=>_.mask&1<<d&&_.a<h+kn&&_.b>h)||a(u?.bridge?"planks":`slab${s}${r()*3|0}`,h+2,De(d),0,r()<.5?Math.PI:0);if(u?.bridge&&a("rail",h+2,0),!(u||f))if(s===3)for(const d of[-4.35,4.35])a("diyos",h+2,d),a("halo",h+2,d,.34,0,1.5);else a(`curb${s}`,h+2,0,-.05)}a(t.turn<0?"signL":"signR",t.len+5.4,0),a(`wall${s}`,t.len+4.6,0,-.1),a(`wall${s}`,t.len,-t.turn*4.6,-.1,Math.PI/2),t.gate&&a(`gate${s}`,11,0);const c=(h,u=3)=>h>14&&h<t.len-12&&!o(h-u,h+u);for(let h=26+r()*14;h<t.len-16;h+=(s===3?27:46)+r()*22)c(h)&&(s===2||s===3)&&a(s===2?"flagline":"lights",h,0);if(s===3){for(let h=12,u=0;h<t.len-10;h+=13,u++)if(c(h,1)){const f=u%2?5:-5;a("lamp",h,f,0,u%2?Math.PI:0);const d=f-Math.sign(f)*.6;a("halo",h,d,3,0,3.6),a("pool",h,d,.05,0,[9,1,9])}for(const h of[-1,1])for(let u=13+r()*3;u<t.len-13;){const f=r()*3|0,d=[6.4,5.6,7][f],_=u+d/2;u+=d+.4+r()*1.4;const x=h*(10+r()*.8),[g,m]=_n(t,_,x);if(o(_-d/2-1,_+d/2+1)||this.course.segs.some(v=>v!==t&&Math.abs(v.i-t.i)<3&&this.away(v,g,m)<7)||r()<.06){!o(_-2,_+2)&&r()<.8&&a("stall",_,h*6.6,0,h>0?-Math.PI/2:Math.PI/2);continue}a(`house${f}`,_,x,0,h>0?-Math.PI/2:Math.PI/2)}}t.i||(a("camp",7.4,2.9),a("halo",7.4,2.9,.6,0,3),a("basket",6.6,-2.3),a("basket",7.7,-2.7,0,1,.8));for(const h of this.marks)h.d>t.s0+12&&h.d<t.s0+t.len-10&&a(h.m,h.d-t.s0,0);for(const h of t.obs){const[u,f]=_n(t,h.s,vi[h.kind].half>2?0:De(h.lane));e.obs.push(this.pools.get(h.kind==="yak"?"yak0":h.kind+s).add(u,h.kind==="roll"?.74:0,f,n+(vi[h.kind].half>2||h.kind==="high"||h.kind==="yak"?0:(h.seed-.5)*.7)))}this.more(e);for(const h of t.items){const[u,f]=_n(t,h.s,De(h.lane));e.items.push({a:this.pools.get(`gift-${h.type}`).add(u,1.15,f,n,1.25),b:this.pools.get("shine").add(u,1.2,f,0,3)})}}more(t){for(let e=t.flowers.length;e<t.g.flowers.length;e++){const n=t.g.flowers[e],[s,r]=_n(t.g,n.s,n.x);t.flowers.push(n.got?null:this.pools.get("marigold").add(s,n.y,r))}}unview(t){const e=this.views.get(t),n=s=>s&&s.k>=0&&s.pool.drop(s);e.copies.forEach(n),e.obs.forEach(n),e.flowers.forEach(n),e.items.forEach(s=>{n(s?.a),n(s?.b)}),this.views.delete(t)}update(t,e,n,s,r,a=!1){this.t+=e;let o=-t.s,l=t.i;for(let f=t.i;o<Va;f++){const d=this.course.at(f);l=f,this.views.has(f)||this.view(d),o+=d.len}this.course.at(l+2);for(const f of this.views.keys())(f<t.i-1||f<t.i&&t.s>34)&&this.unview(f);const c=Math.floor(n/Ce),h=Math.floor(r/Ce),u=Math.ceil(210/Ce);if(a||!this.queue.length){this.queue=[];for(let f=-u;f<=u;f++)for(let d=-u;d<=u;d++){const _=c+d,x=h+f;if(this.patches.has(`${_},${x}`))continue;const g=(_+.5)*Ce,m=(x+.5)*Ce;this.keep(t,g,m,n,r,0)&&this.queue.push([_,x])}this.queue.sort((f,d)=>Math.hypot(d[0]-n/Ce+.5,d[1]-r/Ce+.5)-Math.hypot(f[0]-n/Ce+.5,f[1]-r/Ce+.5))}for(let f=a?999:2;f&&this.queue.length;f--){const[d,_]=this.queue.pop();this.patch(d,_)}for(const[f,d]of this.patches)this.keep(t,d.x,d.z,n,r,26)||this.unpatch(f);for(const f of this.patches.values())for(const d of f.ups)d.y+=d.v*e,d.y>42&&(d.y=7),d.c.pool.set(d.c,d.x+Math.sin(this.t*.5+d.z)*.8,d.y,d.z,0,1.2);for(let f=Math.max(0,t.i-1);f<=t.i+1;f++){const d=this.views.get(f);if(!d)continue;const _=d.g,x=-_.h*Math.PI/2,g=f===t.i;d.flowers.length<_.flowers.length&&this.more(d),_.obs.forEach((m,v)=>{const T=d.obs[v];if(!T)return;const[S,R]=g?t.where(m):[m.s,De(m.lane)],b=vi[m.kind].half>2,[p,E]=_n(_,S,b?0:R);if(m.gone||m.hit&&(m.kind==="low"||m.kind==="roll")){T.pool.drop(T),d.obs[v]=null,g&&Math.abs(m.s-t.s)<16&&this.onGone?.(m,p,.7,E,_.world);return}if(m.kind==="roll")T.pool.set(T,p,.74,E,x,1,(m.s-S+0)*-1.35);else if(m.kind==="yak"&&g){const w=Math.abs(R-De(m.lane))>.02;T.pool.set(T,p,w?Math.abs(Math.sin(this.t*9))*.09:0,E,x+(m.side<0?Math.PI:0),1,0,w?Math.sin(this.t*9)*.05:0)}}),_.flowers.forEach((m,v)=>{const T=d.flowers[v];if(T){if(m.got)T.pool.drop(T),d.flowers[v]=null;else if(m.pull){const S=xe((t.t-m.pull)/.26),[R,b]=_n(_,m.s,m.x),p=S*S;T.pool.set(T,R+(n-R)*p,m.y+(s+.9-m.y)*p,b+(r-b)*p,0,1-.4*p)}else if(_===t.seg&&t.s-m.s>.5){const S=1-(t.s-m.s-.5)/1.3,[R,b]=_n(_,m.s,m.x);S>.02?T.pool.set(T,R,m.y,b,0,S):(T.pool.drop(T),d.flowers[v]=null)}}}),_.items.forEach((m,v)=>{const T=d.items[v];m.got&&T&&(T.a&&T.a.pool.drop(T.a),T.b&&T.b.pool.drop(T.b),d.items[v]=null)})}}keep(t,e,n,s,r,a){if(Math.hypot(e-s,n-r)<78+a)return!0;let o=-t.s;for(let l=t.i;o<Va;l++){const c=this.course.at(l),h=Math.max(0,l===t.i?t.s-20:0),u=Math.min(c.len,Va-o-(l===t.i,0)),f=e-c.ox,d=n-c.oz,_=c.h?f*c.h:-d,x=c.h?d*c.h:f;if(Math.hypot(Math.max(h-_,0,_-u),x)<100+a)return!0;o+=c.len}return!1}sort(t,e){for(const n of this.pools.values())n.size&&(e||n.stale)&&n.sort(t)}count(){const t={};for(const[e,n]of this.pools)n.size&&(t[e]=`${n.size}/${n.cap}`);return{patches:this.patches.size,spare:this.spare.length,views:this.views.size,pools:t}}}const hr=[["#d9c7a0","#b7a57e"],["#e8c48a","#d2a266"],["#ffffff","#dfeefb"],["#b98a86","#8d6470"]],fr=(i,t)=>{let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},R_=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;class C_{renderer;scene=new Wl;camera=new on(60,1,.25,1500);world=new A_;sky=new x_(0);figures=vr("figure");hero;yeti;sun=new Pa("#fff",3);fill=new sc("#fff","#888",1.5);key=new Pa("#fff4e2",.9);air=new v_;specks=new M_;streaks=new S_;spots=[Gc(),Gc()];bubble;yaw=0;heroYaw=Math.PI;off=new F;fov=60;shake=0;lift=0;trail=[];gap=9;stepped=0;last=new F;side=0;tq=0;pop=0;intro=1;going=!1;quality=0;slowFor=0;frames=[];w=1;h=1;a=new F;b=new F;c=new F;e=new F;constructor(t){this.renderer=new Ag({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=gs,this.scene.fog=new el("#fff",40,150),this.sun.castShadow=!0;const e=this.sun.shadow.camera;e.left=e.bottom=-27,e.right=e.top=27,e.near=1,e.far=130,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.sun.shadow.intensity=.62,this.bubble=new Ie(new Cs(1.12,28,18),y_()),this.bubble.renderOrder=10,this.bubble.visible=!1,this.yeti=new Bc("yeti",this.figures),this.yeti.root.visible=!1,this.camera.add(this.streaks.mesh),this.scene.add(this.sky.group,this.world.group,this.sun,this.sun.target,this.key,this.key.target,this.fill,this.air.points,this.specks.points,this.yeti.root,this.bubble,this.camera,...this.spots),this.world.onGone=(n,s,r,a,o)=>this.specks.burst(s,r,a,26,n.kind==="roll"||n.kind==="block"?[...hr[o],["#8d8672","#e0ad45","#bfe3f8","#a14c39"][o]]:[...hr[o],["#7a5236","#f08a24","#8ccaf0","#d6862f"][o]],{speed:8,up:6,size:.34,life:.8,drag:15,spread:1}),this.wear("ponya")}wear(t){const e=this.hero?.root.position.clone();this.hero?.dispose(),this.hero=new Bc((ri.find(n=>n.id===t)??ri[0]).look,this.figures),e&&this.hero.root.position.copy(e),this.hero.root.rotation.y=this.heroYaw,this.scene.add(this.hero.root)}setQuality(t){this.quality=xe(t,0,3);const e=this.quality,n=Math.min(devicePixelRatio||1,[2,1.6,1.2,.85][e]);this.renderer.setPixelRatio(n),this.sun.castShadow=e<3;const s=[2048,1536,1024,512][e];this.sun.shadow.mapSize.x!==s&&(this.sun.shadow.mapSize.set(s,s),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.size(this.w,this.h)}portraits(){const t=this.renderer,e={},n=new Wl,s=new on(30,1,.1,50),r=160,a=Le.uBend.value.y,o=t.getPixelRatio(),l=new Pa("#fff4dc",2.6);l.position.set(2,4,5),n.add(l,new sc("#ffffff","#b99a8a",2)),t.setPixelRatio(1),t.setSize(r,r,!1),t.setClearColor(0,0),Le.uBend.value.y=0,t.shadowMap.enabled=!1;const c=h=>{t.render(n,s),e[h]=t.domElement.toDataURL("image/png")};for(const[h,u]of[...Object.entries(wn.gift),["flower",wn.marigold]]){const f=new Ie(u(),this.figures);n.add(f);const d=h==="flower"?.64:1;s.position.set(.55*d,.8*d,3.1*d),s.lookAt(0,0,0),c(h),f.removeFromParent(),f.geometry.dispose()}return Le.uBend.value.y=a,t.shadowMap.enabled=!0,t.setClearColor(0,1),t.setPixelRatio(o),this.size(this.w,this.h),e}size(t,e){this.w=t,this.h=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}begin(t){this.world.reset(t.course),this.trail=[],this.gap=9,this.yaw=0,this.heroYaw=Math.PI,this.off.set(0,0,0),this.lift=0,this.shake=0,this.side=0,this.pop=0;const[e,n,s]=t.at();this.last.set(e,n,s),this.sky.toward(t.seg.world,1),this.world.update(t,0,e,n,s,!0)}react(t,e){const n=this.hero.root.position,s=Mr(e.seg.h),r=hr[e.seg.world];t.is==="flower"&&this.specks.burst(n.x+s[0]*.7,n.y+1,n.z+s[1]*.7,5,["#ffd257","#ff9416","#fff3c4"],{speed:2.6,up:2.6,size:.13,life:.4,push:[s[0]*e.speed*.8,s[1]*e.speed*.8]}),t.is==="jump"&&(this.specks.burst(n.x,.1,n.z,9,r,{speed:2.6,up:1.2,size:.3,life:.45,drag:2}),e.stats.jumps%3===0&&this.hero.somersault()),t.is==="land"&&(this.specks.burst(n.x,.1,n.z,12,r,{speed:3.8,up:1.4,size:.34,life:.5,drag:2}),this.shake=Math.max(this.shake,.1)),(t.is==="trip"||t.is==="crash"||t.is==="wall")&&(this.shake=t.is==="trip"?.55:1,this.specks.burst(n.x+s[0]*.5,.9,n.z+s[1]*.5,18,["#fff3c4","#ffd257",...r],{speed:6,up:4,size:.24,life:.6})),t.is==="smash"&&(this.shake=Math.max(this.shake,.35)),t.is==="pop"&&(this.pop=1,this.shake=.5,this.specks.burst(n.x,1,n.z,34,["#bdf0ff","#ffffff","#ffd6f2"],{speed:7,up:5,size:.2,life:.7})),t.is==="item"&&this.specks.burst(n.x+s[0],1.2,n.z+s[1],26,["#fff3c4","#ffd257","#ff9416","#8fe6ff"],{speed:5,up:5,size:.2,life:.7,push:[s[0]*e.speed*.8,s[1]*e.speed*.8]}),t.is==="caught"&&this.specks.burst(n.x,2.2,n.z,14,["#ff5d7d","#ff9db0"],{speed:2,up:3.4,size:.3,life:1.3,drag:3}),t.is==="revive"&&(this.trail=[],this.gap=9,this.last.set(...e.at()))}run(){this.going=!0}home(){this.going=!1}draw(t,e,n,s=!1){Le.uTime.value+=e,Le.uNear.value=this.intro>.4?0:1-this.round,this.tq+=e;const[r,a,o]=t.at(),l=this.a.set(this.last.x+(r-this.last.x)*n,this.last.y+(a-this.last.y)*n,this.last.z+(o-this.last.z)*n),c=t.seg,h=R_(),u=ot=>1-Math.exp(-e*ot),f=xe((1.15-this.camera.aspect)/.6);this.intro=xe(this.intro+(this.going?-e/1.05:e/.8));const d=this.intro*this.intro*(3-2*this.intro),_=-c.h*Math.PI/2,x=t.state!=="run",g=t.power.momo>0,m=x?0:xe((De(t.lane)-t.x)/1.6,-1,1);this.side+=(m-this.side)*u(16),this.heroYaw+=fr(this.heroYaw,this.going?_-this.side*.4:Math.PI+(this.camera.aspect>1?.35:.12))*u(this.going?this.intro>0?7:18:8),x?t.state!=="fall"&&t.y>-1&&(t.state==="caught"||t.since>.7)&&(this.hug=!0):this.hug=!1;let v=this.going?t.state==="fall"?"fall":t.state==="caught"?"held":x?t.stats.dist&&t.state==="crash"?"crash":t.y<-1?"fall":this.gap<2?"held":"crash":t.flying?"fly":t.air?"jump":t.slide>0?"slide":g?"dash":"run":"idle";this.hug&&(v="held"),this.hero.move(v,s?0:e,x?0:t.speed,this.side);const T=this.hero.root;if(T.position.copy(l),this.hug&&(T.position.y=.95),T.rotation.y=this.heroYaw+(this.hug?Math.PI:0),this.going&&!x&&!s){this.stepped+=t.speed*e;const ot=Mr(c.h);for(!t.air&&!t.flying&&this.stepped>(g?.7:t.slide>0?.5:1.7)&&(this.stepped=0,this.specks.burst(l.x-ot[0]*.3,.1,l.z-ot[1]*.3,g||t.slide>0?4:2,g?["#ffd257","#ff7a1c","#fff3c4"]:hr[c.world],{speed:1.4,up:g?3:1.5,size:g?.26:.24,life:.45,drag:2})),t.flying&&this.stepped>1.4&&(this.stepped=0,this.specks.burst(l.x,l.y+.6,l.z,1,["#ffffff","#ffd257"],{speed:.6,up:.4,size:.18,life:.9,drag:.5})),this.trail.push([l.x,Math.max(0,l.y),l.z,_,t.dist]);this.trail.length>2&&t.dist-this.trail[1][4]>12;)this.trail.shift()}this.now=t.x;const S=this.yeti.root,R=this.going&&!t.flying&&(t.chase>0||t.state==="caught"||x&&t.state!=="fall"&&t.y>-1),b=this.hug?.55:x?1.9:R?1.9+(t.chase<1.5?2:0):11;if(this.gap+=(b-this.gap)*u(this.hug?14:R?4.5:1.1),S.visible=this.going&&this.gap<7.5&&!t.flying&&this.trail.length>1&&!(t.y<-1),S.visible){const ot=t.dist-this.gap;let nt=this.trail[0];for(const Et of this.trail){if(Et[4]>ot)break;nt=Et}const At=Sr(c.h),ee=this.swing+=((this.hug?0:x?.7:t.lane===1?this.swing<0?-2.1:2.1:t.lane?t.x-2.9-this.at(nt,c.h):t.x+2.9-this.at(nt,c.h))-this.swing)*u(5),Rt=ee+(x?0:Math.sign(ee)*Math.max(0,this.gap-2)*1.15),Vt=nt[0]+At[0]*Rt,Jt=nt[2]+At[1]*Rt;this.wasHidden&&S.position.set(Vt,0,Jt),S.position.x+=(Vt-S.position.x)*u(24),S.position.z+=(Jt-S.position.z)*u(24),S.position.y+=(Math.min(nt[1],2)-S.position.y)*u(16),S.rotation.y+=fr(S.rotation.y,nt[3])*u(9),this.yeti.move(this.hug?"hug":x&&this.gap<2.3?"idle":"chase",s?0:e,t.speed,0)}this.wasHidden=!S.visible,[T,S].forEach((ot,nt)=>{const At=this.spots[nt];At.visible=ot.visible&&ot.position.y>-.2,At.position.set(ot.position.x,.035,ot.position.z),At.scale.setScalar((nt?2.4:1.35)*(1-xe(ot.position.y/14,0,.6))),At.material.uniforms.k.value=xe(.5-ot.position.y*.045,.16,.5)});const p=this.bubble,E=t.power.bubble>0&&!x;this.pop=Math.max(0,this.pop-e*4),p.visible=E||this.pop>0,p.position.set(l.x,l.y+.85,l.z),p.scale.setScalar(E?1+Math.sin(this.tq*5)*.025:1+(1-this.pop)*1.4),p.material.uniforms.k.value=E?t.power.bubble<3?.55+.45*Math.sin(this.tq*16):1:this.pop,this.sky.toward(c.world,u(1.5));const w=this.sky.now,A=this.scene.fog;A.color.copy(w.low),A.near=w.near,A.far=w.far,this.sun.color.copy(w.sun),this.sun.intensity=w.sunPower,this.fill.color.copy(w.sky),this.fill.groundColor.copy(w.ground),this.fill.intensity=w.fill,this.world.update(t,s?0:e,l.x,l.y,l.z),h?Le.uBend.value.x=0:Le.uBend.value.x+=((this.going?Math.sin(t.dist*.006)*55e-5:0)-Le.uBend.value.x)*u(1),this.yaw+=fr(this.yaw,_)*u(6.5);const L=-Math.sin(this.yaw),N=-Math.cos(this.yaw),D=Sr(c.h);this.e.set(D[0]*t.x,0,D[1]*t.x).multiplyScalar(-.34),this.off.lerp(this.e,u(7)),this.lift+=(Math.max(0,l.y)*(t.flying||l.y>3?.95:.3)-this.lift)*u(t.flying?5:8);const O=6.3+f*1.9+(g?-.5:0)+(t.flying?1:0),H=3.75+f*1.35+(S.visible?.35:0),X=l.x+this.off.x,B=l.z+this.off.z;if(this.b.set(X-L*O,H+this.lift,B-N*O),this.c.set(X+L*7,1.05+this.lift*.95,B+N*7),this.round=this.hug?Math.min(1,this.round+e*.9):0,this.round>0){const ot=this.round*this.round*(3-2*this.round),nt=.92*ot,At=6.3+(4.9+f*1.2-6.3)*ot,ee=Math.sin(nt)*At*(t.x>.5?-1:1),Rt=Math.cos(nt)*At,Vt=1-f;this.b.set(l.x-L*Rt+D[0]*ee,H+(1.75-H)*ot,l.z-N*Rt+D[1]*ee),this.e.set(l.x-L*.3*ot,1.35-1.05*f*ot,l.z-N*.3*ot);const Jt=this.e.x-this.b.x,Et=this.e.z-this.b.z,ae=Math.hypot(Jt,Et)||1;this.e.x+=Et/ae*1.55*Vt*ot,this.e.z-=Jt/ae*1.55*Vt*ot,this.c.lerp(this.e,Math.min(1,ot*1.6))}if(d>0){const ot=1-f,nt=h?0:Math.sin(this.tq*.35)*.22;this.e.set(l.x+nt,1.32+f*.35,l.z+4.3+f*1.7),this.b.lerp(this.e,d),this.e.set(l.x-1.22*ot,1.12+f*.06,l.z-.2),this.c.lerp(this.e,d)}this.shake=Math.max(0,this.shake-e*2.1);const J=h?0:this.shake*this.shake*.42;this.b.x+=Math.sin(this.tq*61)*J,this.b.y+=Math.sin(this.tq*73)*J,this.camera.position.copy(this.b),this.camera.lookAt(this.c),h||this.camera.rotateZ(-this.side*.022*(1-d));const W=(56+f*15+xe((t.speed-11)*.55,0,7)*(this.going?1:0)+(g&&!h?11:0))*(1-d)+d*(40+f*8);this.fov+=(W-this.fov)*u(d>0?30:5),this.camera.fov=this.fov,this.camera.updateProjectionMatrix(),this.streaks.set(h||!this.going||x?0:g?1:xe((t.speed-18)/14)),this.sky.group.position.set(this.camera.position.x,0,this.camera.position.z);const Q=this.h*this.renderer.getPixelRatio()/(2*Math.tan(this.fov*Math.PI/360));this.air.update(e,c.world,this.camera.position,Q),this.specks.update(s?0:e,Q);const dt=Mr(c.h),xt=1.7;this.e.set(Math.round((l.x+dt[0]*13)/xt)*xt,0,Math.round((l.z+dt[1]*13)/xt)*xt),this.sun.target.position.copy(this.e),this.sun.position.copy(this.e).addScaledVector(w.dir,62),this.key.target.position.copy(l),this.key.position.copy(this.camera.position),this.key.position.y+=5,this.key.intensity=.75+.75*d;const Ft=this.camera.getWorldDirection(this.c),Y=Math.hypot(Ft.x,Ft.z)||1,at=Math.atan(Math.tan(this.fov*Math.PI/360)*Math.max(1,this.camera.aspect))+.3,vt=++this.turnSort%3===0||Math.abs(fr(this.sorted,this.yaw))>.05||d>0||this.round>0;vt&&(this.sorted=this.yaw),this.world.sort({x:this.camera.position.x,z:this.camera.position.z,fx:Ft.x/Y,fz:Ft.z/Y,cos:Math.cos(at),far:A.far+12,sx:this.e.x,sz:this.e.z},vt),this.renderer.render(this.scene,this.camera)}at(t,e){const n=Sr(e),s=this.a;return this.now-((s.x-t[0])*n[0]+(s.z-t[2])*n[1])}swing=2;now=0;hug=!1;round=0;turnSort=0;sorted=9;wasHidden=!0;before(t){this.last.set(...t.at())}wasSlow=0;first=0;settled=!1;watch(t){if(t>250||(this.frames.push(t),this.frames.length<50))return;const e=this.frames.sort((s,r)=>s-r),n=e[25];if(this.frames=[],n<=21){this.slowFor=0;return}if(!(++this.slowFor<2||this.settled)){if(this.slowFor=0,this.wasSlow&&this.quality===3&&n>this.wasSlow*.88){this.settled=!0,this.setQuality(this.first);return}this.quality<3&&(this.wasSlow||(this.wasSlow=n,this.first=this.quality),this.setQuality(this.quality+1))}}}const Lt=i=>document.querySelector(i),we=new Intl.NumberFormat("en"),br={bowl:["Singing bowl","Draws marigolds to you"],bubble:["Bubble","Takes one hit for you"],kite:["Kite","Flies you over everything"],momo:["Momo dash","Runs fast and smashes through"],drum:["Madal drum","Doubles marigolds and score"]},oi=Lt("#game"),Vc=Lt("#view"),Mt=h_(),re=new __(Mt.music,Mt.sound),Si=Math.min(99999,Math.floor(Number(new URLSearchParams(location.search).get("beat"))||0)),Br=matchMedia("(pointer: coarse)").matches;let _e,Gt,ce="load",zr={},Er=0,Mi=0,Es=1,Qr=0,ws=0,vs=0,Ts={best:0,far:0},ms={best:!1,friend:!1},kr=[],vn=0;const We=i=>{ce=i,oi.dataset.at=i;for(const t of document.querySelectorAll("[data-page]"))t.hidden=!t.dataset.page.split(" ").includes(i)},cn=(i,t="")=>{const e=document.createElement("p");e.textContent=i,e.className=`toast ${t}`;const n=Lt(".toasts");for(;n.children.length>1;)n.firstChild.remove();n.append(e),setTimeout(()=>e.remove(),2200)},ul=i=>{i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump")},Kn=()=>f_(Mt),dl=()=>1+Mt.done.length,pl=()=>{Gt=new m_({seed:Math.random()*2**31|0,lesson:!Mt.taught,mult:dl(),levels:Mt.levels}),_e.world.marks=[...Mt.far>60?[{d:Mt.far,m:"best"}]:[],...Si>60&&Math.abs(Si-Mt.far)>6?[{d:Si,m:"friend"}]:[]],_e.begin(Gt)};function Gr(){clearTimeout(vn),pl(),_e.home(),_e.wear(Mt.who),ml(),re.mood(0,0,!0),We("home")}function As(i=!1){clearTimeout(vn),i&&(pl(),_e.intro=.35),Qr=ws=0,kr=[],ms={best:!1,friend:!1},Ts={best:Mt.best,far:Mt.far},Mi=0,Es=1,xi={score:-1,flowers:-1,far:-1},Lt(".hint").hidden=!0;for(const t of $n)Lt(`[data-power=${t}]`).hidden=!0;Lt(".toasts").replaceChildren(),Lt(".mult").textContent=`×${dl()}`,_e.run(),re.play("growl"),We("run"),$h(!0),cn(Vh[Gt.seg.world],"place")}const Wc={lane:["side","Swipe left or right to change lanes","Press ← or → to change lanes"],jump:["up","Swipe up to jump","Press ↑ or Space to jump"],slide:["down","Swipe down to slide","Press ↓ to slide"],turn:["corner","",""]};function P_(i){const t=Lt(".hint"),e=Gt.seg.turn<0;t.dataset.way=i==="turn"?e?"left":"right":Wc[i][0],Lt(".hint b").textContent=i==="turn"?Br?`Swipe ${e?"left":"right"} at the corner`:`Press ${e?"←":"→"} at the corner`:Wc[i][Br?1:2],t.hidden=!1,clearTimeout(vn),vn=window.setTimeout(()=>t.hidden=!0,i==="turn"?2600:2300)}function L_(i){switch(_e.react(i,Gt),i.is!=="over"&&i.is!=="hint"&&i.is!=="revive"&&re.play(i.is),i.is){case"hint":P_(i.what);break;case"world":cn(Vh[i.n],"place"),re.mood(i.n,0,!1);break;case"turn":Mt.taught||(Mt.taught=!0,Kn(),Lt(".hint").hidden=!0);break;case"item":{const t=Lt(`[data-power=${i.type}]`);t.hidden=!1,ul(t),cn(br[i.type][0],"small");break}case"end":Lt(`[data-power=${i.type}]`).hidden=!0;break;case"pop":Lt("[data-power=bubble]").hidden=!0;break;case"close":cn("Close call!","small");break;case"trip":navigator.vibrate?.(40),cn("The yeti is close!","small warn");break;case"crash":case"wall":case"caught":navigator.vibrate?.(110),Es=.45,Lt(".hint").hidden=!0;break;case"fall":Lt(".hint").hidden=!0;break;case"over":D_();break}}const zo=()=>30*2**Qr;function D_(){Es=1;for(const i of $n)Lt(`[data-power=${i}]`).hidden=!0;if(Qr<3&&Gt.dist>150&&Mt.bank+Gt.flowers-ws>=zo()){Lt(".cost").textContent=we.format(zo()),Lt(".have").textContent=we.format(Mt.bank+Gt.flowers-ws),We("offer"),Ls=performance.now()+450;const i=Lt(".ring");i.style.animation="none",i.offsetWidth,i.style.animation="",clearTimeout(vn),vn=window.setTimeout(Hr,5e3),Lt(".continue").focus({preventScroll:!0})}else Hr()}function I_(){performance.now()<Ls||(clearTimeout(vn),ws+=zo(),Qr++,re.play("buy"),Gt.revive(),Gt.events.length=0,_e.react({is:"revive"},Gt),Mi=0,We("run"))}function Hr(){clearTimeout(vn);const i=Gt.stats,t=Math.floor(Gt.points),e=Math.floor(Gt.dist);Yh();for(const s of new Set(Ki.filter(r=>r.all).map(r=>r.of)))Mt.totals[s]=(Mt.totals[s]??0)+i[s];Mt.bank=Math.max(0,Mt.bank+Gt.flowers-ws),Mt.runs++,Mt.best=Math.max(Mt.best,t),Mt.far=Math.max(Mt.far,e),Kn(),Lt(".end-score").textContent=we.format(t),Lt(".end-far").textContent=`${we.format(e)} m`,Lt(".end-flowers").textContent=we.format(Gt.flowers),Lt(".end-best").textContent=we.format(Mt.best);const n=t>Ts.best&&Ts.best>0;Lt(".end-title").textContent=n?"New best!":Gt.state==="over"&&ko==="caught"?"Caught by the yeti":ko==="fall"?"A long way down":"What a run",Lt(".over").classList.toggle("top",n),Lt(".end-goals").replaceChildren(...kr.map(s=>{const r=document.createElement("li");return r.className="done",r.textContent=Ki.find(a=>a.id===s).text,r}),...hl(Mt).slice(0,Math.max(1,3-kr.length)).map(s=>Kh(s.text,fl(Mt,s,s.all?void 0:i),s.n))),n&&re.play("best"),re.mood(Gt.seg.world,0,!0),We("over"),Ls=performance.now()+450,Lt(".again").focus({preventScroll:!0})}let ko="",Ls=0;function Yh(){for(const i of hl(Mt))fl(Mt,i,Gt.stats)>=i.n&&(Mt.done.push(i.id),kr.push(i.id),ce==="run"&&(cn(`Goal reached: ${i.text}`,"goal"),re.play("buy")))}let xi={score:-1,flowers:-1,far:-1},N_=0;function $h(i=!1){const t=Math.floor(Gt.points),e=Math.floor(Gt.dist);t!==xi.score&&(xi.score=t,U_.textContent=we.format(t)),Gt.flowers!==xi.flowers&&(xi.flowers=Gt.flowers,F_.textContent=we.format(Gt.flowers),i||ul(B_)),e!==xi.far&&(xi.far=e,O_.textContent=`${we.format(e)} m`);for(const s of $n)Gt.power[s]>0&&z_[s].style.setProperty("--left",String(Math.round(Gt.power[s]/Gt.full[s]*100)/100));if(++N_%20)return;Yh();const n=Gt.seg.world;re.mood(n,Math.min(1,(zn(Gt.dist)-11.5)/11),!1),!ms.best&&Ts.far>60&&Gt.dist>Ts.far&&(ms.best=!0,cn("Further than ever!","goal"),re.play("best")),!ms.friend&&Si>60&&Gt.dist>Si&&(ms.friend=!0,cn("You passed your friend!","goal"),re.play("best"))}const U_=Lt(".score"),F_=Lt(".flowers"),O_=Lt(".far"),B_=Lt(".purse"),z_=Object.fromEntries($n.map(i=>[i,Lt(`[data-power=${i}]`)])),Kh=(i,t,e)=>{const n=document.createElement("li"),s=document.createElement("span"),r=document.createElement("i"),a=document.createElement("small");return s.textContent=i,a.textContent=`${we.format(t)} / ${we.format(e)}`,r.style.setProperty("--k",String(t/e)),n.append(s,a,r),n};function ml(){for(const t of document.querySelectorAll(".bank"))t.textContent=we.format(Mt.bank);Lt(".best").textContent=we.format(Mt.best),Lt(".record").hidden=!Mt.best;const i=Lt(".dare");i.hidden=Si<1,i.textContent=`A friend ran ${we.format(Si)} m. Can you go further?`}function Ds(i=0){vs=(vs+i+ri.length)%ri.length;const t=ri[vs],e=Mt.mine.includes(t.id);_e.wear(t.id),Lt(".who").textContent=t.name,Lt(".what").textContent=t.kind;const n=Lt(".take");n.replaceChildren(),n.classList.toggle("plain",e&&Mt.who===t.id),e?n.textContent=Mt.who===t.id?"Chosen":"Choose":(n.append("Unlock for "),n.append(Zh(),we.format(t.cost))),n.dataset.short=String(!e&&Mt.bank<t.cost),ml()}const Zh=()=>{const i=new Image;return i.src=zr.flower,i.alt="",i.className="bloom",i};function k_(){const i=ri[vs];if(Mt.mine.includes(i.id))re.play("tick");else{if(Mt.bank<i.cost){re.play("no"),cn(`${we.format(i.cost-Mt.bank)} more marigolds needed`,"small");return}Mt.bank-=i.cost,Mt.mine.push(i.id),re.play("buy")}Mt.who=i.id,Kn(),Ds()}function Jh(){Lt(".shelf").replaceChildren(...$n.map(i=>{const t=document.createElement("li"),e=new Image,n=document.createElement("div"),s=document.createElement("b"),r=document.createElement("span"),a=document.createElement("i"),o=document.createElement("button"),l=Mt.levels[i],c=u_[l];e.src=zr[i],e.alt="",s.textContent=br[i][0],r.textContent=br[i][1],a.className="pips",a.setAttribute("role","img"),a.setAttribute("aria-label",`Level ${l} of 5`);for(let h=0;h<5;h++){const u=document.createElement("em");u.classList.toggle("on",h<l),a.append(u)}return n.append(s,r,a),o.className="btn",o.type="button",c===void 0?(o.textContent="Full",o.disabled=!0):(o.append(Zh(),we.format(c)),o.setAttribute("aria-label",`Make ${br[i][0]} last longer for ${c} marigolds`),o.dataset.short=String(Mt.bank<c),o.onclick=()=>{if(Mt.bank<c){re.play("no"),cn(`${we.format(c-Mt.bank)} more marigolds needed`,"small");return}Mt.bank-=c,Mt.levels[i]++,Kn(),re.play("buy"),Jh(),Lt(`.shelf li:nth-child(${$n.indexOf(i)+1}) button`).focus({preventScroll:!0})}),t.append(e,n,o),t})),ml()}function G_(){Lt(".now-mult").textContent=`×${dl()}`;const i=hl(Mt);Lt(".aims").replaceChildren(...i.map(t=>Kh(t.text,fl(Mt,t),t.n))),Lt(".all-done").hidden=i.length>0,Lt(".reached").textContent=`${Mt.done.length} of ${Ki.length} reached`}function jr(){for(const[i,t]of[["music",".music"],["sound",".sounds"]])for(const e of document.querySelectorAll(t))e.setAttribute("aria-pressed",String(Mt[i]));re.set(Mt.music,Mt.sound)}function ta(){ce==="run"&&(clearTimeout(vn),We("pause"),Lt(".resume").focus({preventScroll:!0}))}function Go(){We("ready");let i=3;const t=Lt(".count"),e=()=>{if(ce==="ready"){if(!i){Mi=0,We("run");return}t.textContent=String(i--),ul(t),re.play("tick"),vn=window.setTimeout(e,480)}};e()}async function H_(){const i=Math.floor(Gt.dist),t=`${location.origin}/game/?beat=${i}`,e=`I ran ${we.format(i)} m on Marigold Pass. Can you go further?`;try{navigator.share&&Br?await navigator.share({title:"Marigold Pass",text:e,url:t}):(await navigator.clipboard.writeText(`${e} ${t}`),cn("Copied. Paste it to a friend","small"))}catch(n){n.name!=="AbortError"&&cn(t,"small")}}const V_={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",Space:"up",ArrowDown:"down",KeyS:"down"},Qh={runners:()=>{_e.wear(Mt.who),We("home")},upgrades:()=>We("home"),goals:()=>We("home")};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey||ce==="load")return;re.wake();const t=V_[i.code],e=i.target.closest?.("button, a");if(ce==="run")t?(i.preventDefault(),i.repeat||Gt.press(t)):(i.code==="Escape"||i.code==="KeyP")&&(i.preventDefault(),ta());else if(i.code==="Escape")i.preventDefault(),ce==="pause"?Go():ce==="over"?Gr():Qh[ce]?.();else if(ce==="runners"&&(t==="left"||t==="right"))i.preventDefault(),re.play("tick"),Ds(t==="left"?-1:1);else if(!e&&(i.code==="Space"||i.code==="Enter")){if(i.preventDefault(),i.repeat)return;ce==="home"?As():ce==="over"&&performance.now()>Ls?As(!0):ce==="pause"&&Go()}if(i.code==="KeyM"&&!i.repeat){const n=Mt.music||Mt.sound;Mt.music=Mt.sound=!n,Kn(),jr()}});let Ho=0,Vo=0,Vr=-1,wr="";oi.addEventListener("pointerdown",i=>{re.wake(),!(ce!=="run"||i.target.closest("button"))&&(Vr=i.pointerId,Ho=i.clientX,Vo=i.clientY,wr="")});oi.addEventListener("pointermove",i=>{if(i.pointerId!==Vr||ce!=="run")return;const t=i.clientX-Ho,e=i.clientY-Vo;if(Math.max(Math.abs(t),Math.abs(e))<(wr?46:22))return;const s=Math.abs(t)>Math.abs(e)?t<0?"left":"right":e<0?"up":"down";Ho=i.clientX,Vo=i.clientY,s!==wr&&(wr=s,Gt.press(s))});for(const i of["pointerup","pointercancel"])addEventListener(i,t=>{t.pointerId===Vr&&(Vr=-1)});for(const i of["contextmenu","gesturestart","dblclick"])oi.addEventListener(i,t=>t.preventDefault());oi.addEventListener("touchmove",i=>{(ce==="run"||!i.target.closest(".panel"))&&i.preventDefault()},{passive:!1});document.addEventListener("visibilitychange",()=>{document.hidden?(ce==="ready"&&(clearTimeout(vn),We("pause")),ta(),re.rest()):(Er=0,re.wake())});addEventListener("blur",ta);addEventListener("pagehide",Kn);const Ne=(i,t,e=!0)=>{for(const n of document.querySelectorAll(i))n.addEventListener("click",()=>{re.wake(),e&&re.play("tick"),t()})};Ne(".play",()=>As(),!1);Ne(".again",()=>performance.now()>Ls&&As(!0),!1);Ne(".to-home",Gr);Ne(".pause-btn",ta);Ne(".resume",Go);Ne(".continue",I_,!1);Ne(".no-thanks",Hr);Ne(".share",H_);Ne(".open-runners",()=>{vs=ri.findIndex(i=>i.id===Mt.who),We("runners"),Ds()});Ne(".prev",()=>Ds(-1));Ne(".next",()=>Ds(1));Ne(".take",k_,!1);Ne(".open-upgrades",()=>{We("upgrades"),Jh()});Ne(".open-goals",()=>{We("goals"),G_()});Ne(".close",()=>Qh[ce]?.());Ne(".music",()=>{Mt.music=!Mt.music,Kn(),jr()});Ne(".sounds",()=>{Mt.sound=!Mt.sound,Kn(),jr(),re.play("tick")},!1);const W_=document.fullscreenEnabled;for(const i of document.querySelectorAll(".full"))i.hidden=!W_;Ne(".full",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})});function jh(i){requestAnimationFrame(jh);const t=Er?i-Er:16;Er=i;const e=Math.min(.1,t/1e3);if(ce==="run"){for(Mi+=e*Es;Mi>=yr&&ce==="run";)if(Mi-=yr,_e.before(Gt),Gt.step(),Gt.events.length){const s=Gt.events;Gt.events=[];for(const r of s)(r.is==="caught"||r.is==="fall"||r.is==="crash"||r.is==="wall")&&(ko=r.is),L_(r)}$h(),_e.watch(t)}const n=ce==="pause"||ce==="ready";_e.draw(Gt,n?0:e*(ce==="run"?Es:1),ce==="run"?Mi/yr:1,n)}const Xc=()=>_e.size(oi.clientWidth,oi.clientHeight);async function X_(){const i=Lt(".bar"),t=()=>new Promise(s=>setTimeout(s));try{_e=new C_(Vc)}catch{Lt(".loading").hidden=!0,Lt(".sorry").hidden=!1;return}let e=0,n=performance.now();for(const s of _e.world.prepare())e++,performance.now()-n>24&&(i.style.setProperty("--k",String(Math.min(.94,e/86))),await t(),n=performance.now());zr=_e.portraits();for(const s of document.querySelectorAll("img[data-pic]"))s.src=zr[s.dataset.pic];_e.setQuality(Br?1:0),Xc(),pl(),_e.world.warm(!0),_e.draw(Gt,.016,1),_e.world.warm(!1),i.style.setProperty("--k","1"),await t(),new ResizeObserver(Xc).observe(oi),Vc.addEventListener("webglcontextlost",s=>{s.preventDefault(),Kn(),location.reload()}),jr(),Gr(),requestAnimationFrame(jh),document.documentElement.classList.add("ready"),location.hostname==="127.0.0.1"&&Object.assign(window,{game:{get sim(){return Gt},stage:_e,save:Mt,sound:re,get where(){return ce},finish:Hr,start:As,home:Gr}})}X_();af();
