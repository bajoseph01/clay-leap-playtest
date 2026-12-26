(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ll="187",Kf=0,mu=1,Zf=2,Pr=1,Jf=2,Tr=3,Xi=0,wn=1,On=2,Vs=0,Lr=1,gu=2,_u=3,xu=4,jf=5,Bs=100,Qf=101,ep=102,tp=103,np=104,ip=200,sp=201,rp=202,op=203,xd=204,vd=205,ap=206,cp=207,lp=208,up=209,hp=210,dp=211,fp=212,pp=213,mp=214,Ic=0,Nc=1,Dc=2,Br=3,Uc=4,Fc=5,Oc=6,Bc=7,Il=0,gp=1,_p=2,Ri=0,Md=1,yd=2,Sd=3,Nl=4,bd=5,wd=6,Td=7,vu="attached",xp="detached",Ed=300,$s=301,kr=302,Pa=303,La=304,Qn=1e3,ci=1001,Qo=1002,tn=1003,Ad=1004,Er=1005,cn=1006,Wo=1007,Kn=1008,Ln=1009,Rd=1010,Cd=1011,zr=1012,Dl=1013,hi=1014,kn=1015,di=1016,Ul=1017,Fl=1018,Ks=1020,Pd=35902,Ld=35899,Id=1021,Nd=1022,Zn=1023,qi=1026,Wi=1027,Ol=1028,Bl=1029,as=1030,kl=1031,zl=1033,Xo=33776,qo=33777,Yo=33778,$o=33779,kc=35840,zc=35841,Hc=35842,Gc=35843,Vc=36196,Wc=37492,Xc=37496,qc=37488,Yc=37489,ea=37490,$c=37491,Kc=37808,Zc=37809,Jc=37810,jc=37811,Qc=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,cl=37821,ll=36492,ul=36494,hl=36495,dl=36283,fl=36284,ta=36285,pl=36286,Dd=2200,vp=2201,Mp=2202,Hr=2300,Gr=2301,Ia=2302,Mu=2303,ks=2400,zs=2401,na=2402,Hl=2500,yp=2501,Sp=0,Ud=1,ml=2,bp=3200,ia=0,wp=1,Vi="",kt="srgb",In="srgb-linear",sa="linear",Bt="srgb",Na=7680,Tp=519,Ep=512,Ap=513,Rp=514,Fd=515,Cp=516,Pp=517,Od=518,Bd=519,kd=35044,Ws=35048,yu="300 es",Jn=2e3,Vr=2001;function Lp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ip(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Np(){const s=Wr("canvas");return s.style.display="block",s}const Su={};function ra(...s){const e="THREE."+s.shift();console.log(e,...s)}function zd(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function it(...s){s=zd(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ht(...s){s=zd(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Xs(...s){const e=s.join(" ");e in Su||(Su[e]=!0,it(...s))}function Dp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Up={[Ic]:Ic,[Dc]:Oc,[Uc]:Uc,[Br]:Fc,[Nc]:Nc,[Oc]:Dc,[Bc]:Bc,[Fc]:Br};class Zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bu=1234567;const Ir=Math.PI/180,Zs=180/Math.PI;function ei(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function At(s,e,t){return Math.max(e,Math.min(t,s))}function Gl(s,e){return(s%e+e)%e}function Fp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Op(s,e,t){return s!==e?(t-s)/(e-s):0}function Nr(s,e,t){return(1-t)*s+t*e}function Bp(s,e,t,n){return Nr(s,e,1-Math.exp(-t*n))}function kp(s,e=1){return e-Math.abs(Gl(s,e*2)-e)}function zp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Hp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Gp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vp(s,e){return s+Math.random()*(e-s)}function Wp(s){return s*(.5-Math.random())}function Xp(s){s!==void 0&&(bu=s);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qp(s){return s*Ir}function Yp(s){return s*Zs}function $p(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Kp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Hd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Zp(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*u,a*l);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _a(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vl(s,e){if(e.constructor===Float32Array)return s;const t=_a(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wl(s,e){if(e.constructor===Float32Array)return s;const t=_a(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const xt={DEG2RAD:Ir,RAD2DEG:Zs,generateUUID:ei,clamp:At,euclideanModulo:Gl,mapLinear:Fp,inverseLerp:Op,lerp:Nr,damp:Bp,pingpong:kp,smoothstep:zp,smootherstep:Hp,randInt:Gp,randFloat:Vp,randFloatSpread:Wp,seededRandom:Xp,degToRad:qp,radToDeg:Yp,isPowerOfTwo:$p,ceilPowerOfTwo:Kp,floorPowerOfTwo:Hd,setQuaternionFromProperEuler:Zp,normalize:Wl,denormalize:Vl},hu=class hu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hu.prototype.isVector2=!0;let Ae=hu;class ln{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(h!==_||c!==d||l!==p||u!==g){let f=c*d+l*p+u*g+h*_;f<0&&(d=-d,p=-p,g=-g,_=-_,f=-f);let m=1-a;if(f<.9995){const v=Math.acos(f),y=Math.sin(v);m=Math.sin(m*v)/y,a=Math.sin(a*v)/y,c=c*m+d*a,l=l*m+p*a,u=u*m+g*a,h=h*m+_*a}else{c=c*m+d*a,l=l*m+p*a,u=u*m+g*a,h=h*m+_*a;const v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-a*p,e[t+2]=l*g+u*p+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const du=class du{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};du.prototype.isVector3=!0;let P=du;const Da=new P,wu=new ln,fu=class fu{constructor(e,t,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],_=i[0],f=i[3],m=i[6],v=i[1],y=i[4],x=i[7],w=i[2],b=i[5],M=i[8];return r[0]=o*_+a*v+c*w,r[3]=o*f+a*y+c*b,r[6]=o*m+a*x+c*M,r[1]=l*_+u*v+h*w,r[4]=l*f+u*y+h*b,r[7]=l*m+u*x+h*M,r[2]=d*_+p*v+g*w,r[5]=d*f+p*y+g*b,r[8]=d*m+p*x+g*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,g=t*h+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fu.prototype.isMatrix3=!0;let _t=fu;const Ua=new _t,Tu=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){const s={enabled:!0,workingColorSpace:In,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Bt&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bt&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[In]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),s}const Ct=Jp();function Ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let gs;class jp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Wr("canvas")),gs.width=e.width,gs.height=e.height;const i=gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qp=0;class Xl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Fa(i[o].image)):r.push(Fa(i[o]))}else r=Fa(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Fa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}let e0=0;const Oa=new P;class nn extends Zi{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=ci,i=ci,r=cn,o=Kn,a=Zn,c=Ln,l=nn.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ei(),this.name="",this.source=new Xl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Ed;nn.DEFAULT_ANISOTROPY=1;const pu=class pu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],_=c[2],f=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(p+1)/2,w=(m+1)/2,b=(u+d)/4,M=(h+_)/4,S=(g+f)/4;return y>x&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=M/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=M/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((f-g)*(f-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pu.prototype.isVector4=!0;let Ht=pu;class t0 extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xl(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends t0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gd extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class n0 extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ga=class ga{constructor(e,t,n,i,r,o,a,c,l,u,h,d,p,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,d,p,g,_,f)}set(e,t,n,i,r,o,a,c,l,u,h,d,p,g,_,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ga().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i0,e,s0)}lookAt(e,t,n){const i=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Di.crossVectors(n,En),Di.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Di.crossVectors(n,En)),Di.normalize(),oo.crossVectors(En,Di),i[0]=Di.x,i[4]=oo.x,i[8]=En.x,i[1]=Di.y,i[5]=oo.y,i[9]=En.y,i[2]=Di.z,i[6]=oo.z,i[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],_=n[6],f=n[10],m=n[14],v=n[3],y=n[7],x=n[11],w=n[15],b=i[0],M=i[4],S=i[8],C=i[12],R=i[1],D=i[5],L=i[9],z=i[13],U=i[2],Y=i[6],X=i[10],Z=i[14],te=i[3],ee=i[7],oe=i[11],ue=i[15];return r[0]=o*b+a*R+c*U+l*te,r[4]=o*M+a*D+c*Y+l*ee,r[8]=o*S+a*L+c*X+l*oe,r[12]=o*C+a*z+c*Z+l*ue,r[1]=u*b+h*R+d*U+p*te,r[5]=u*M+h*D+d*Y+p*ee,r[9]=u*S+h*L+d*X+p*oe,r[13]=u*C+h*z+d*Z+p*ue,r[2]=g*b+_*R+f*U+m*te,r[6]=g*M+_*D+f*Y+m*ee,r[10]=g*S+_*L+f*X+m*oe,r[14]=g*C+_*z+f*Z+m*ue,r[3]=v*b+y*R+x*U+w*te,r[7]=v*M+y*D+x*Y+w*ee,r[11]=v*S+y*L+x*X+w*oe,r[15]=v*C+y*z+x*Z+w*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],f=e[11],m=e[15],v=c*p-l*d,y=a*p-l*h,x=a*d-c*h,w=o*p-l*u,b=o*d-c*u,M=o*h-a*u;return t*(_*v-f*y+m*x)-n*(g*v-f*w+m*b)+i*(g*y-_*w+m*M)-r*(g*x-_*b+f*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+i*(r*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],f=e[14],m=e[15],v=t*a-n*o,y=t*c-i*o,x=t*l-r*o,w=n*c-i*a,b=n*l-r*a,M=i*l-r*c,S=u*_-h*g,C=u*f-d*g,R=u*m-p*g,D=h*f-d*_,L=h*m-p*_,z=d*m-p*f,U=v*z-y*L+x*D+w*R-b*C+M*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/U;return e[0]=(a*z-c*L+l*D)*Y,e[1]=(i*L-n*z-r*D)*Y,e[2]=(_*M-f*b+m*w)*Y,e[3]=(d*b-h*M-p*w)*Y,e[4]=(c*R-o*z-l*C)*Y,e[5]=(t*z-i*R+r*C)*Y,e[6]=(f*x-g*M-m*y)*Y,e[7]=(u*M-d*x+p*y)*Y,e[8]=(o*L-a*R+l*S)*Y,e[9]=(n*R-t*L-r*S)*Y,e[10]=(g*b-_*x+m*v)*Y,e[11]=(h*x-u*b-p*v)*Y,e[12]=(a*C-o*D-c*S)*Y,e[13]=(t*D-n*C+i*S)*Y,e[14]=(_*y-g*w-f*v)*Y,e[15]=(u*w-h*y+d*v)*Y,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,g=r*h,_=o*u,f=o*h,m=a*h,v=c*l,y=c*u,x=c*h,w=n.x,b=n.y,M=n.z;return i[0]=(1-(_+m))*w,i[1]=(p+x)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(p-x)*b,i[5]=(1-(d+m))*b,i[6]=(f+v)*b,i[7]=0,i[8]=(g+y)*M,i[9]=(f-v)*M,i[10]=(1-(d+_))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=_s.set(i[0],i[1],i[2]).length();const a=_s.set(i[4],i[5],i[6]).length(),c=_s.set(i[8],i[9],i[10]).length();r<0&&(o=-o),qn.copy(this);const l=1/o,u=1/a,h=1/c;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,r,o,a=Jn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Jn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Vr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Jn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Jn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Vr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ga.prototype.isMatrix4=!0;let mt=ga;const _s=new P,qn=new mt,i0=new P(0,0,0),s0=new P(1,1,1),Di=new P,oo=new P,En=new P,Au=new mt,Ru=new ln;class Pi{constructor(e=0,t=0,n=0,i=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class ql{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let r0=0;const Cu=new P,xs=new ln,Mi=new mt,ao=new P,ur=new P,o0=new P,a0=new ln,Pu=new P(1,0,0),Lu=new P(0,1,0),Iu=new P(0,0,1),Nu={type:"added"},c0={type:"removed"},vs={type:"childadded",child:null},Ba={type:"childremoved",child:null};class It extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new P,t=new Pi,n=new ln,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new _t}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(ur,ao,this.up):Mi.lookAt(ao,ur,this.up),this.quaternion.setFromRotationMatrix(Mi),i&&(Mi.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(Mi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),vs.child=e,this.dispatchEvent(vs),vs.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,a0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new P(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class yt extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const l0={type:"move"};class ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const f=t.getJointPose(_,n),m=this._getHandJoint(l,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},co={h:0,s:0,l:0};function za(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ct.workingColorSpace){if(e=Gl(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=za(o,r,e+1/3),this.g=za(o,r,e),this.b=za(o,r,e-1/3)}return Ct.colorSpaceToWorking(this,i),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=Vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Ct.workingToColorSpace(gn.copy(this),e),Math.round(At(gn.r*255,0,255))*65536+Math.round(At(gn.g*255,0,255))*256+Math.round(At(gn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(gn.copy(this),t);const n=gn.r,i=gn.g,r=gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=kt){Ct.workingToColorSpace(gn.copy(this),e);const t=gn.r,n=gn.g,i=gn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(co);const n=Nr(Ui.h,co.h,t),i=Nr(Ui.s,co.s,t),r=Nr(Ui.l,co.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new qe;qe.NAMES=Vd;class xa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new xa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class u0 extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Yn=new P,yi=new P,Ha=new P,Si=new P,Ms=new P,ys=new P,Du=new P,Ga=new P,Va=new P,Wa=new P,Xa=new Ht,qa=new Ht,Ya=new Ht;class Bn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yn.subVectors(e,t),i.cross(Yn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Yn.subVectors(i,t),yi.subVectors(n,t),Ha.subVectors(e,t);const o=Yn.dot(Yn),a=Yn.dot(yi),c=Yn.dot(Ha),l=yi.dot(yi),u=yi.dot(Ha),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(o,Si.y),c.addScaledVector(a,Si.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(e,t),qa.fromBufferAttribute(e,n),Ya.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(qa,r.y),o.addScaledVector(Ya,r.z),o}static isFrontFacing(e,t,n,i){return Yn.subVectors(n,t),yi.subVectors(e,t),Yn.cross(yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Yn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ms.subVectors(i,n),ys.subVectors(r,n),Ga.subVectors(e,n);const c=Ms.dot(Ga),l=ys.dot(Ga);if(c<=0&&l<=0)return t.copy(n);Va.subVectors(e,i);const u=Ms.dot(Va),h=ys.dot(Va);if(u>=0&&h<=u)return t.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Ms,o);Wa.subVectors(e,r);const p=Ms.dot(Wa),g=ys.dot(Wa);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ys,a);const f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return Du.subVectors(r,i),a=(h-u)/(h-u+(p-g)),t.copy(i).addScaledVector(Du,a);const m=1/(f+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Ms,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),uo.subVectors(this.max,hr),Ss.subVectors(e.a,hr),bs.subVectors(e.b,hr),ws.subVectors(e.c,hr),Fi.subVectors(bs,Ss),Oi.subVectors(ws,bs),ts.subVectors(Ss,ws);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-ts.z,ts.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,ts.z,0,-ts.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-ts.y,ts.x,0];return!$a(t,Ss,bs,ws,uo)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,Ss,bs,ws,uo))?!1:(ho.crossVectors(Fi,Oi),t=[ho.x,ho.y,ho.z],$a(t,Ss,bs,ws,uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bi=[new P,new P,new P,new P,new P,new P,new P,new P],$n=new P,lo=new Gn,Ss=new P,bs=new P,ws=new P,Fi=new P,Oi=new P,ts=new P,hr=new P,uo=new P,ho=new P,ns=new P;function $a(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ns.fromArray(s,r);const a=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),c=e.dot(ns),l=t.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const en=new P,fo=new Ae;let h0=0;class un extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kd,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?_a(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wl(e,this.array)}}class Wd extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xd extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}const d0=new Gn,dr=new P,Ka=new P;class fi{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);const t=dr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Ka)),this.expandByPoint(dr.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let f0=0;const Dn=new mt,Za=new It,Ts=new P,An=new Gn,fr=new Gn,on=new P;class qt extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lp(e)?Xd:Wd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new _t().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(An.min,fr.min),An.expandByPoint(on),on.addVectors(An.max,fr.max),An.expandByPoint(on)):(An.expandByPoint(fr.min),An.expandByPoint(fr.max))}An.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)on.fromBufferAttribute(a,l),c&&(Ts.fromBufferAttribute(e,l),on.add(Ts)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new P,c[C]=new P;const u=new P,h=new P,d=new P,p=new Ae,g=new Ae,_=new Ae,f=new P,m=new P;function v(C,R,D){l[C]=l[R]=l[D]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),h.sub(u),d.sub(u),g.sub(p),_.sub(p);const L=1/(g.x*_.y-_.x*g.y);isFinite(L)&&(f.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(L),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(L),a[C].add(f),a[R].add(f),a[D].add(f),c[C].add(m),c[R].add(m),c[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){const D=y[C],L=D.start,z=D.count;for(let U=L,Y=L+z;U<Y;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new P,w=new P,b=new P,M=new P;function S(C){b.fromBufferAttribute(i,C),M.copy(b);const R=a[C];x.copy(R),x.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(M,R);const L=w.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,R=n.count;C<R;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,f),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,f=c.length;_<f;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let m=0;m<u;m++)d[g++]=l[p++]}return new un(d,u,h)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kd,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Uu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ei()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const vn=new P;class Xr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?_a(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wl(e,this.data.array)}}const Ja=new P,p0=new P,m0=new _t;class Ei{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ja.subVectors(n,t).cross(p0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Ja),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||m0.getNormalMatrix(e),i=this.coplanarPoint(Ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let g0=0;class Hn extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Lr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xd,this.blendDst=vd,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Yd extends Hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Es;const pr=new P,As=new P,Rs=new P,Cs=new Ae,mr=new Ae,$d=new mt,po=new P,gr=new P,mo=new P,Fu=new Ae,ja=new Ae,Ou=new Ae;class _0 extends It{constructor(e=new Yd){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qd(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Xr(n,3,0,!1)),Es.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=Es,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),$d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;go(po.set(-.5,-.5,0),Rs,o,As,i,r),go(gr.set(.5,-.5,0),Rs,o,As,i,r),go(mo.set(.5,.5,0),Rs,o,As,i,r),Fu.set(0,0),ja.set(1,0),Ou.set(1,1);let a=e.ray.intersectTriangle(po,gr,mo,!1,pr);if(a===null&&(go(gr.set(-.5,.5,0),Rs,o,As,i,r),ja.set(0,1),a=e.ray.intersectTriangle(po,mo,gr,!1,pr),a===null))return;const c=e.ray.origin.distanceTo(pr);c<e.near||c>e.far||t.push({distance:c,point:pr.clone(),uv:Bn.getInterpolation(pr,po,gr,mo,Fu,ja,Ou,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function go(s,e,t,n,i,r){Cs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(mr.x=r*Cs.x-i*Cs.y,mr.y=i*Cs.x+r*Cs.y):mr.copy(Cs),s.copy(e),s.x+=mr.x,s.y+=mr.y,s.applyMatrix4($d)}const wi=new P,Qa=new P,_o=new P,xo=new P;class eo{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Qa.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(Qa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(_o),a=xo.dot(this.direction),c=-xo.dot(_o),l=xo.lengthSq(),u=Math.abs(1-o*o);let h,d,p,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Qa).addScaledVector(_o,d),p}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);const n=wi.dot(this.direction),i=wi.dot(wi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,i,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,g=t.x-o.x,_=t.y-o.y,f=t.z-o.z,m=n.x-o.x,v=n.y-o.y,y=n.z-o.z,x=Math.abs(c),w=Math.abs(l),b=Math.abs(u);let M,S,C,R,D,L,z,U,Y,X,Z,te;if(x>=w&&x>=b?(C=c,L=h,Y=g,te=m,c>=0?(M=l,S=u,R=d,D=p,z=_,U=f,X=v,Z=y):(M=u,S=l,R=p,D=d,z=f,U=_,X=y,Z=v)):w>=b?(C=l,L=d,Y=_,te=v,l>=0?(M=u,S=c,R=p,D=h,z=f,U=g,X=y,Z=m):(M=c,S=u,R=h,D=p,z=g,U=f,X=m,Z=y)):(C=u,L=p,Y=f,te=y,u>=0?(M=c,S=l,R=h,D=d,z=g,U=_,X=m,Z=v):(M=l,S=c,R=d,D=h,z=_,U=g,X=v,Z=m)),C===0)return null;const ee=M/C,oe=S/C,ue=1/C,de=R-ee*L,ge=D-oe*L,j=z-ee*Y,he=U-oe*Y,B=X-ee*te,W=Z-oe*te,G=B*he-W*j,A=de*W-ge*B,O=j*ge-he*de;if(i){if(G<0||A<0||O<0)return null}else if((G<0||A<0||O<0)&&(G>0||A>0||O>0))return null;const N=G+A+O;if(N===0)return null;const K=ue*(G*L+A*Y+O*te);return(N>0?K<0:K>0)?null:this.at(K/N,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zn extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bu=new mt,is=new eo,vo=new fi,ku=new P,Mo=new P,yo=new P,So=new P,ec=new P,bo=new P,zu=new P,wo=new P;class Lt extends It{constructor(e=new qt,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(ec.fromBufferAttribute(h,e),o?bo.addScaledVector(ec,u):bo.addScaledVector(ec.sub(t),u))}t.add(bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(vo.containsPoint(is.origin)===!1&&(is.intersectSphere(vo,ku)===null||is.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),is.copy(e.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=o[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let x=v,w=y;x<w;x+=3){const b=a.getX(x),M=a.getX(x+1),S=a.getX(x+2);i=To(this,m,e,n,l,u,h,b,M,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const v=a.getX(f),y=a.getX(f+1),x=a.getX(f+2);i=To(this,o,e,n,l,u,h,v,y,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=o[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let x=v,w=y;x<w;x+=3){const b=x,M=x+1,S=x+2;i=To(this,m,e,n,l,u,h,b,M,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const v=f,y=f+1,x=f+2;i=To(this,o,e,n,l,u,h,v,y,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}}function x0(s,e,t,n,i,r,o,a){let c;if(e.side===wn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Xi,a),c===null)return null;wo.copy(a),wo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(wo);return l<t.near||l>t.far?null:{distance:l,point:wo.clone(),object:s}}function To(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Mo),s.getVertexPosition(c,yo),s.getVertexPosition(l,So);const u=x0(s,e,t,n,Mo,yo,So,zu);if(u){const h=new P;Bn.getBarycoord(zu,Mo,yo,So,h),i&&(u.uv=Bn.getInterpolatedAttribute(i,a,c,l,h,new Ae)),r&&(u.uv1=Bn.getInterpolatedAttribute(r,a,c,l,h,new Ae)),o&&(u.normal=Bn.getInterpolatedAttribute(o,a,c,l,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new P,materialIndex:0};Bn.getNormal(Mo,yo,So,d.normal),u.face=d,u.barycoord=h}return u}const _r=new Ht,Hu=new Ht,Gu=new Ht,v0=new Ht,Vu=new mt,Eo=new P,tc=new fi,Wu=new mt,nc=new eo;class Kd extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingBox.expandByPoint(Eo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingSphere.expandByPoint(Eo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(i),e.ray.intersectsSphere(tc)!==!1&&(Wu.copy(i).invert(),nc.copy(e.ray).applyMatrix4(Wu),!(this.boundingBox!==null&&nc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():it("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Hu.fromBufferAttribute(i.attributes.skinIndex,e),Gu.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(_r.copy(t),t.set(0,0,0,0)):(_r.set(t.x,t.y,t.z,1),t.set(0,0,0)),_r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Gu.getComponent(r);if(o!==0){const a=Hu.getComponent(r);Vu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(v0.copy(_r).applyMatrix4(Vu),o)}}return t.isVector4&&(t.w=_r.w),t.applyMatrix4(this.bindMatrixInverse)}}class Yl extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}}class $l extends nn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=tn,u=tn,h,d){super(null,o,a,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xu=new mt,M0=new mt;class Kl{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){it("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:M0;Xu.multiplyMatrices(a,t[r]),Xu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Kl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new $l(t,e,e,Zn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(it("Skeleton: No bone found with UUID:",r),o=new Yl),this.bones.push(o),this.boneInverses.push(new mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class oa extends un{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ps=new mt,qu=new mt,Ao=[],Yu=new Gn,y0=new mt,xr=new Lt,vr=new fi;class dn extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,y0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Yu.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Yu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),vr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ps),qu.multiplyMatrices(n,Ps),xr.matrixWorld=qu,xr.raycast(e,Ao);for(let o=0,a=Ao.length;o<a;o++){const c=Ao[o];c.instanceId=r,c.object=this,t.push(c)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $l(new Float32Array(i*this.count),i,this.count,Ol,kn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ss=new fi,S0=new Ae(.5,.5),Ro=new P;class qr{constructor(e=new Ei,t=new Ei,n=new Ei,i=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],_=r[9],f=r[10],m=r[11],v=r[12],y=r[13],x=r[14],w=r[15];if(i[0].setComponents(l-o,p-u,m-g,w-v).normalize(),i[1].setComponents(l+o,p+u,m+g,w+v).normalize(),i[2].setComponents(l+a,p+h,m+_,w+y).normalize(),i[3].setComponents(l-a,p-h,m-_,w-y).normalize(),n)i[4].setComponents(c,d,f,x).normalize(),i[5].setComponents(l-c,p-d,m-f,w-x).normalize();else if(i[4].setComponents(l-c,p-d,m-f,w-x).normalize(),t===Jn)i[5].setComponents(l+c,p+d,m+f,w+x).normalize();else if(t===Vr)i[5].setComponents(c,d,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);const t=S0.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ro.x=i.normal.x>0?e.max.x:e.min.x,Ro.y=i.normal.y>0?e.max.y:e.min.y,Ro.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $u=new mt;class Zl{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];$u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new qr),n[i].setFromProjectionMatrix($u,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new qr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Zl().copy(this)}}class Zd extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const aa=new P,ca=new P,Ku=new mt,Mr=new eo,Co=new fi,ic=new P,Zu=new P;class Jl extends It{constructor(e=new qt,t=new Zd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)aa.fromBufferAttribute(t,i-1),ca.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=aa.distanceTo(ca);e.setAttribute("lineDistance",new gt(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(i),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;Ku.copy(i).invert(),Mr.copy(e.ray).applyMatrix4(Ku);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,f=g-1;_<f;_+=l){const m=u.getX(_),v=u.getX(_+1),y=Po(this,e,Mr,c,m,v,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),f=u.getX(p),m=Po(this,e,Mr,c,_,f,g-1);m&&t.push(m)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,f=g-1;_<f;_+=l){const m=Po(this,e,Mr,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Po(this,e,Mr,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Po(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(aa.fromBufferAttribute(a,i),ca.fromBufferAttribute(a,r),t.distanceSqToSegment(aa,ca,ic,Zu)>n)return;ic.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ic);if(!(l<e.near||l>e.far))return{distance:l,point:Zu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Ju=new P,ju=new P;class b0 extends Jl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ju.fromBufferAttribute(t,i),ju.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ju.distanceTo(ju);e.setAttribute("lineDistance",new gt(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class w0 extends Jl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Jd extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Qu=new mt,gl=new eo,Lo=new fi,Io=new P;class T0 extends It{constructor(e=new qt,t=new Jd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(i),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;Qu.copy(i).invert(),gl.copy(e.ray).applyMatrix4(Qu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const f=l.getX(g);Io.fromBufferAttribute(h,f),eh(Io,f,c,i,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,_=p;g<_;g++)Io.fromBufferAttribute(h,g),eh(Io,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function eh(s,e,t,n,i,r,o){const a=gl.distanceSqToPoint(s);if(a<t){const c=new P;gl.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class jd extends nn{constructor(e=[],t=$s,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vn extends nn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Js extends nn{constructor(e,t,n=hi,i,r,o,a=tn,c=tn,l,u=qi,h=1){if(u!==qi&&u!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qd extends Js{constructor(e,t=hi,n=$s,i,r,o=tn,a=tn,c,l=qi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ef extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class er extends qt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function g(_,f,m,v,y,x,w,b,M,S,C){const R=x/M,D=w/S,L=x/2,z=w/2,U=b/2,Y=M+1,X=S+1;let Z=0,te=0;const ee=new P;for(let oe=0;oe<X;oe++){const ue=oe*D-z;for(let de=0;de<Y;de++){const ge=de*R-L;ee[_]=ge*v,ee[f]=ue*y,ee[m]=U,l.push(ee.x,ee.y,ee.z),ee[_]=0,ee[f]=0,ee[m]=b>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(de/M),h.push(1-oe/S),Z+=1}}for(let oe=0;oe<S;oe++)for(let ue=0;ue<M;ue++){const de=d+ue+Y*oe,ge=d+ue+Y*(oe+1),j=d+(ue+1)+Y*(oe+1),he=d+(ue+1)+Y*oe;c.push(de,ge,he),c.push(ge,j,he),te+=6}a.addGroup(p,te,C),p+=te,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class la extends qt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,p=2*h+d,g=n*2+r,_=i+1,f=new P,m=new P;for(let v=0;v<=g;v++){let y=0,x=0,w=0,b=0;if(v<=n){const C=v/n,R=C*Math.PI/2;x=-u-e*Math.cos(R),w=e*Math.sin(R),b=-e*Math.cos(R),y=C*h}else if(v<=n+r){const C=(v-n)/r;x=-u+C*t,w=e,b=0,y=h+C*d}else{const C=(v-n-r)/n,R=C*Math.PI/2;x=u+e*Math.sin(R),w=e*Math.cos(R),b=e*Math.sin(R),y=h+d+C*h}const M=Math.max(0,Math.min(1,y/p));let S=0;v===0?S=.5/i:v===g&&(S=-.5/i);for(let C=0;C<=i;C++){const R=C/i,D=R*Math.PI*2,L=Math.sin(D),z=Math.cos(D);m.x=-w*z,m.y=x,m.z=w*L,a.push(m.x,m.y,m.z),f.set(-w*z,b,w*L),f.normalize(),c.push(f.x,f.y,f.z),l.push(R+S,M)}if(v>0){const C=(v-1)*_;for(let R=0;R<i;R++){const D=C+R,L=C+R+1,z=v*_+R,U=v*_+R+1;o.push(D,L,z),o.push(L,U,z)}}}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class cs extends qt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],p=[];let g=0;const _=[],f=n/2;let m=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function v(){const x=new P,w=new P;let b=0;const M=(t-e)/n;for(let S=0;S<=r;S++){const C=[],R=S/r,D=R*(t-e)+e;for(let L=0;L<=i;L++){const z=L/i,U=z*c+a,Y=Math.sin(U),X=Math.cos(U);w.x=D*Y,w.y=-R*n+f,w.z=D*X,h.push(w.x,w.y,w.z),x.set(Y,M,X).normalize(),d.push(x.x,x.y,x.z),p.push(z,1-R),C.push(g++)}_.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){const R=_[C][S],D=_[C+1][S],L=_[C+1][S+1],z=_[C][S+1];(e>0||C!==0)&&(u.push(R,D,z),b+=3),(t>0||C!==r-1)&&(u.push(D,L,z),b+=3)}l.addGroup(m,b,0),m+=b}function y(x){const w=g,b=new Ae,M=new P;let S=0;const C=x===!0?e:t,R=x===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,f*R,0),d.push(0,R,0),p.push(.5,.5),g++;const D=g;for(let L=0;L<=i;L++){const U=L/i*c+a,Y=Math.cos(U),X=Math.sin(U);M.x=C*X,M.y=f*R,M.z=C*Y,h.push(M.x,M.y,M.z),d.push(0,R,0),b.x=Y*.5+.5,b.y=X*.5*R+.5,p.push(b.x,b.y),g++}for(let L=0;L<i;L++){const z=w+L,U=D+L;x===!0?u.push(U,U+1,z):u.push(U+1,U,z),S+=3}l.addGroup(m,S,x===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jl extends cs{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new jl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ql extends qt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new P,x=new P,w=new P;for(let b=0;b<t.length;b+=3)p(t[b+0],y),p(t[b+1],x),p(t[b+2],w),c(y,x,w,v)}function c(v,y,x,w){const b=w+1,M=[];for(let S=0;S<=b;S++){M[S]=[];const C=v.clone().lerp(x,S/b),R=y.clone().lerp(x,S/b),D=b-S;for(let L=0;L<=D;L++)L===0&&S===b?M[S][L]=C:M[S][L]=C.clone().lerp(R,L/D)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){const R=Math.floor(C/2);C%2===0?(d(M[S][R+1]),d(M[S+1][R]),d(M[S][R])):(d(M[S][R+1]),d(M[S+1][R+1]),d(M[S+1][R]))}}function l(v){const y=new P;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){const v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=f(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;o.push(x,1-w)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],w=o[v+4],b=Math.max(y,x,w),M=Math.min(y,x,w);b>.9&&M<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const v=new P,y=new P,x=new P,w=new P,b=new Ae,M=new Ae,S=new Ae;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),x.set(r[C+6],r[C+7],r[C+8]),b.set(o[R+0],o[R+1]),M.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(v).add(y).add(x).divideScalar(3);const D=f(w);_(b,R+0,v,D),_(M,R+2,y,D),_(S,R+4,x,D)}}function _(v,y,x,w){w<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ql(e.vertices,e.indices,e.radius,e.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,p=(o-u)/d;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ae:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new P,i=[],r=[],o=[],a=new P,c=new mt;for(let p=0;p<=e;p++){const g=p/e;i[p]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(At(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(At(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class eu extends pi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ae){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class E0 extends eu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tu(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,i(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const th=new P,nh=new P,sc=new tu,rc=new tu,oc=new tu;class Yi extends pi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(nh.subVectors(i[0],i[1]).add(i[0]),l=nh);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(th.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=th),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),sc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,f),rc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,f),oc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,f)}else this.curveType==="catmullrom"&&(sc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),rc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),oc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(sc.calc(c),rc.calc(c),oc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ih(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function A0(s,e){const t=1-s;return t*t*e}function R0(s,e){return 2*(1-s)*s*e}function C0(s,e){return s*s*e}function Dr(s,e,t,n){return A0(s,e)+R0(s,t)+C0(s,n)}function P0(s,e){const t=1-s;return t*t*t*e}function L0(s,e){const t=1-s;return 3*t*t*s*e}function I0(s,e){return 3*(1-s)*s*s*e}function N0(s,e){return s*s*s*e}function Ur(s,e,t,n,i){return P0(s,e)+L0(s,t)+I0(s,n)+N0(s,i)}class tf extends pi{constructor(e=new Ae,t=new Ae,n=new Ae,i=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ae){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,i.x,r.x,o.x,a.x),Ur(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class D0 extends pi{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,i.x,r.x,o.x,a.x),Ur(e,i.y,r.y,o.y,a.y),Ur(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nf extends pi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class U0 extends pi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sf extends pi{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Dr(e,i.x,r.x,o.x),Dr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rf extends pi{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Dr(e,i.x,r.x,o.x),Dr(e,i.y,r.y,o.y),Dr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class va extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(ih(a,c.x,l.x,u.x,h.x),ih(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ae().fromArray(i))}return this}}var ua=Object.freeze({__proto__:null,ArcCurve:E0,CatmullRomCurve3:Yi,CubicBezierCurve:tf,CubicBezierCurve3:D0,EllipseCurve:eu,LineCurve:nf,LineCurve3:U0,QuadraticBezierCurve:sf,QuadraticBezierCurve3:rf,SplineCurve:va});class F0 extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ua[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class sh extends F0{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new nf(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new sf(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new tf(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new eu(e,t,n,i,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class to extends sh{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new sh().fromJSON(i))}return this}}function O0(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=of(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=G0(s,e,r,t)),s.length>80*t){a=s[0],c=s[1];let u=a,h=c;for(let d=t;d<i;d+=t){const p=s[d],g=s[d+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Yr(r,o,t,a,c,l,0),o}function of(s,e,t,n,i){let r;if(i===Q0(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=rh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=rh(o/n|0,s[o],s[o+1],r);return r&&js(r,r.next)&&(Kr(r),r=r.next),r}function ls(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(js(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Y0(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?k0(s,n,i,r):B0(s)){e.push(c.i,s.i,l.i),Kr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=z0(ls(s),e),Yr(s,e,t,n,i,r,2)):o===2&&H0(s,e,t,n,i,r):Yr(ls(s),e,t,n,i,r,1);break}}}function B0(s){const e=s.prev,t=s,n=s.next;if(Zt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,r,o),h=Math.min(a,c,l),d=Math.max(i,r,o),p=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&Ar(i,a,r,c,o,l,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function k0(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Zt(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(u,h,d),_=Math.max(a,c,l),f=Math.max(u,h,d),m=_l(p,g,e,t,n),v=_l(_,f,e,t,n);let y=s.prevZ,x=s.nextZ;for(;y&&y.z>=m&&x&&x.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=f&&y!==i&&y!==o&&Ar(a,u,c,h,l,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==i&&x!==o&&Ar(a,u,c,h,l,d,x.x,x.y)&&Zt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=f&&y!==i&&y!==o&&Ar(a,u,c,h,l,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==i&&x!==o&&Ar(a,u,c,h,l,d,x.x,x.y)&&Zt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function z0(s,e){let t=s;do{const n=t.prev,i=t.next.next;!js(n,i)&&cf(n,t,t.next,i)&&$r(n,i)&&$r(i,n)&&(e.push(n.i,t.i,i.i),Kr(t),Kr(t.next),t=s=i),t=t.next}while(t!==s);return ls(t)}function H0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Z0(o,a)){let c=lf(o,a);o=ls(o,o.next),c=ls(c,c.next),Yr(o,e,t,n,i,r,0),Yr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function G0(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=of(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(K0(l))}i.sort(V0);for(let r=0;r<i.length;r++)t=W0(i[r],t);return t}function V0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function W0(s,e){const t=X0(s,e);if(!t)return e;const n=lf(t,s);return ls(n,n.next),ls(t,t.next)}function X0(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(js(s,t))return t;do{if(js(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&af(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);$r(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&q0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function q0(s,e){return Zt(s.prev,s,e.prev)<0&&Zt(e.next,s,s.next)<0}function Y0(s,e,t,n){let i=s;do i.z===0&&(i.z=_l(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,$0(i)}function $0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function _l(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function K0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function af(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ar(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&af(s,e,t,n,i,r,o,a)}function Z0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!J0(s,e)&&($r(s,e)&&$r(e,s)&&j0(s,e)&&(Zt(s.prev,s,e.prev)||Zt(s,e.prev,e))||js(s,e)&&Zt(s.prev,s,s.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function js(s,e){return s.x===e.x&&s.y===e.y}function cf(s,e,t,n){const i=Do(Zt(s,e,t)),r=Do(Zt(s,e,n)),o=Do(Zt(t,n,s)),a=Do(Zt(t,n,e));return!!(i!==r&&o!==a||i===0&&No(s,t,e)||r===0&&No(s,n,e)||o===0&&No(t,s,n)||a===0&&No(t,e,n))}function No(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Do(s){return s>0?1:s<0?-1:0}function J0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&cf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function $r(s,e){return Zt(s.prev,s,s.next)<0?Zt(s,e,s.next)>=0&&Zt(s,s.prev,e)>=0:Zt(s,e,s.prev)<0||Zt(s,s.next,e)<0}function j0(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function lf(s,e){const t=xl(s.i,s.x,s.y),n=xl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rh(s,e,t,n){const i=xl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Kr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Q0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class em{static triangulate(e,t,n=2){return O0(e,t,n)}}class Hs{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Hs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];oh(e),ah(n,e);let o=e.length;t.forEach(oh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,ah(n,t[c]);const a=em.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function oh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ah(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class tr extends qt{constructor(e=new to([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new gt(i,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:tm;let y,x=!1,w,b,M,S;if(m){y=m.getSpacedPoints(u),x=!0,d=!1;const V=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,V),b=new P,M=new P,S=new P}d||(f=0,p=0,g=0,_=0);const C=a.extractPoints(l);let R=C.shape;const D=C.holes;if(!Hs.isClockWise(R)){R=R.reverse();for(let V=0,J=D.length;V<J;V++){const le=D[V];Hs.isClockWise(le)&&(D[V]=le.reverse())}}function z(V){const le=10000000000000001e-36;let q=V[0];for(let ie=1;ie<=V.length;ie++){const ce=ie%V.length,Q=V[ce],pe=Q.x-q.x,Ue=Q.y-q.y,Xe=pe*pe+Ue*Ue,H=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(q.x),Math.abs(q.y)),ct=le*H*H;if(Xe<=ct){V.splice(ce,1),ie--;continue}q=Q}}z(R),D.forEach(z);const U=D.length,Y=R;for(let V=0;V<U;V++){const J=D[V];R=R.concat(J)}function X(V,J,le){return J||ht("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(J,le)}const Z=R.length;function te(V,J,le){let q,ie,ce;const Q=V.x-J.x,pe=V.y-J.y,Ue=le.x-V.x,Xe=le.y-V.y,H=Q*Q+pe*pe,ct=Q*Xe-pe*Ue;if(Math.abs(ct)>Number.EPSILON){const nt=Math.sqrt(H),ot=Math.sqrt(Ue*Ue+Xe*Xe),Re=J.x-pe/nt,St=J.y+Q/nt,Fe=le.x-Xe/ot,Ye=le.y+Ue/ot,I=((Fe-Re)*Xe-(Ye-St)*Ue)/(Q*Xe-pe*Ue);q=Re+Q*I-V.x,ie=St+pe*I-V.y;const T=q*q+ie*ie;if(T<=2)return new Ae(q,ie);ce=Math.sqrt(T/2)}else{let nt=!1;Q>Number.EPSILON?Ue>Number.EPSILON&&(nt=!0):Q<-Number.EPSILON?Ue<-Number.EPSILON&&(nt=!0):Math.sign(pe)===Math.sign(Xe)&&(nt=!0),nt?(q=-pe,ie=Q,ce=Math.sqrt(H)):(q=Q,ie=pe,ce=Math.sqrt(H/2))}return new Ae(q/ce,ie/ce)}const ee=[];for(let V=0,J=Y.length,le=J-1,q=V+1;V<J;V++,le++,q++)le===J&&(le=0),q===J&&(q=0),ee[V]=te(Y[V],Y[le],Y[q]);const oe=[];let ue,de=ee.concat();for(let V=0,J=U;V<J;V++){const le=D[V];ue=[];for(let q=0,ie=le.length,ce=ie-1,Q=q+1;q<ie;q++,ce++,Q++)ce===ie&&(ce=0),Q===ie&&(Q=0),ue[q]=te(le[q],le[ce],le[Q]);oe.push(ue),de=de.concat(ue)}let ge;if(f===0)ge=Hs.triangulateShape(Y,D);else{const V=[],J=[];for(let le=0;le<f;le++){const q=le/f,ie=p*Math.cos(q*Math.PI/2),ce=g*Math.sin(q*Math.PI/2)+_;for(let Q=0,pe=Y.length;Q<pe;Q++){const Ue=X(Y[Q],ee[Q],ce);A(Ue.x,Ue.y,-ie),q===0&&V.push(Ue)}for(let Q=0,pe=U;Q<pe;Q++){const Ue=D[Q];ue=oe[Q];const Xe=[];for(let H=0,ct=Ue.length;H<ct;H++){const nt=X(Ue[H],ue[H],ce);A(nt.x,nt.y,-ie),q===0&&Xe.push(nt)}q===0&&J.push(Xe)}}ge=Hs.triangulateShape(V,J)}const j=ge.length,he=g+_;for(let V=0;V<Z;V++){const J=d?X(R[V],de[V],he):R[V];x?(M.copy(w.normals[0]).multiplyScalar(J.x),b.copy(w.binormals[0]).multiplyScalar(J.y),S.copy(y[0]).add(M).add(b),A(S.x,S.y,S.z)):A(J.x,J.y,0)}for(let V=1;V<=u;V++)for(let J=0;J<Z;J++){const le=d?X(R[J],de[J],he):R[J];x?(M.copy(w.normals[V]).multiplyScalar(le.x),b.copy(w.binormals[V]).multiplyScalar(le.y),S.copy(y[V]).add(M).add(b),A(S.x,S.y,S.z)):A(le.x,le.y,h/u*V)}for(let V=f-1;V>=0;V--){const J=V/f,le=p*Math.cos(J*Math.PI/2),q=g*Math.sin(J*Math.PI/2)+_;for(let ie=0,ce=Y.length;ie<ce;ie++){const Q=X(Y[ie],ee[ie],q);A(Q.x,Q.y,h+le)}for(let ie=0,ce=D.length;ie<ce;ie++){const Q=D[ie];ue=oe[ie];for(let pe=0,Ue=Q.length;pe<Ue;pe++){const Xe=X(Q[pe],ue[pe],q);x?A(Xe.x,Xe.y+y[u-1].y,y[u-1].x+le):A(Xe.x,Xe.y,h+le)}}}B(),W();function B(){const V=i.length/3;if(d){let J=0,le=Z*J;for(let q=0;q<j;q++){const ie=ge[q];O(ie[2]+le,ie[1]+le,ie[0]+le)}J=u+f*2,le=Z*J;for(let q=0;q<j;q++){const ie=ge[q];O(ie[0]+le,ie[1]+le,ie[2]+le)}}else{for(let J=0;J<j;J++){const le=ge[J];O(le[2],le[1],le[0])}for(let J=0;J<j;J++){const le=ge[J];O(le[0]+Z*u,le[1]+Z*u,le[2]+Z*u)}}n.addGroup(V,i.length/3-V,0)}function W(){const V=i.length/3;let J=0;G(Y,J),J+=Y.length;for(let le=0,q=D.length;le<q;le++){const ie=D[le];G(ie,J),J+=ie.length}n.addGroup(V,i.length/3-V,1)}function G(V,J){let le=V.length;for(;--le>=0;){const q=le;let ie=le-1;ie<0&&(ie=V.length-1);for(let ce=0,Q=u+f*2;ce<Q;ce++){const pe=Z*ce,Ue=Z*(ce+1),Xe=J+q+pe,H=J+ie+pe,ct=J+ie+Ue,nt=J+q+Ue;N(Xe,H,ct,nt)}}}function A(V,J,le){c.push(V),c.push(J),c.push(le)}function O(V,J,le){K(V),K(J),K(le);const q=i.length/3,ie=v.generateTopUV(n,i,q-3,q-2,q-1);ne(ie[0]),ne(ie[1]),ne(ie[2])}function N(V,J,le,q){K(V),K(J),K(q),K(J),K(le),K(q);const ie=i.length/3,ce=v.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);ne(ce[0]),ne(ce[1]),ne(ce[3]),ne(ce[1]),ne(ce[2]),ne(ce[3])}function K(V){i.push(c[V*3+0]),i.push(c[V*3+1]),i.push(c[V*3+2])}function ne(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return nm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ua[i.type]().fromJSON(i)),new tr(n,e.options)}}const tm={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Ae(r,o),new Ae(a,c),new Ae(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],p=e[i*3+1],g=e[i*3+2],_=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ae(o,1-c),new Ae(l,1-h),new Ae(d,1-g),new Ae(_,1-m)]:[new Ae(a,1-c),new Ae(u,1-h),new Ae(p,1-g),new Ae(f,1-m)]}};function nm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ma extends Ql{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ma(e.radius,e.detail)}}class ya extends qt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=At(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new P,d=new Ae,p=new P,g=new P,_=new P;let f=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-f,p.z=m*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:f=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let v=0;v<=t;v++){const y=n+v*u*i,x=Math.sin(y),w=Math.cos(y);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*x,h.y=e[b].y,h.z=e[b].x*w,o.push(h.x,h.y,h.z),d.x=v/t,d.y=b/(e.length-1),a.push(d.x,d.y);const M=c[3*b+0]*x,S=c[3*b+1],C=c[3*b+0]*w;l.push(M,S,C)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const x=y+v*e.length,w=x,b=x+e.length,M=x+e.length+1,S=x+1;r.push(w,b,S),r.push(M,S,b)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.points,e.segments,e.phiStart,e.phiLength)}}class li extends qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,p=[],g=[],_=[],f=[];for(let m=0;m<u;m++){const v=m*d-o;for(let y=0;y<l;y++){const x=y*h-r;g.push(x,-v,0),_.push(0,0,1),f.push(y/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const y=v+l*m,x=v+l*(m+1),w=v+1+l*(m+1),b=v+1+l*m;p.push(y,x,b),p.push(x,w,b)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.widthSegments,e.heightSegments)}}class bn extends qt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new P,d=new P,p=[],g=[],_=[],f=[];for(let m=0;m<=n;m++){const v=[],y=m/n,x=o+y*a,w=e*Math.cos(x),b=Math.sqrt(e*e-w*w);let M=0;m===0&&o===0?M=.5/t:m===n&&c===Math.PI&&(M=-.5/t);for(let S=0;S<=t;S++){const C=S/t,R=i+C*r;h.x=-b*Math.cos(R),h.y=w,h.z=b*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),f.push(C+M,1-y),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=u[m][v+1],x=u[m][v],w=u[m+1][v],b=u[m+1][v+1];(m!==0||o>0)&&p.push(y,x,b),(m!==n-1||c<Math.PI)&&p.push(x,w,b)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nu extends qt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],u=[],h=[],d=new P,p=new P,g=new P;for(let _=0;_<=n;_++){const f=o+_/n*a;for(let m=0;m<=i;m++){const v=m/i*r;p.x=(e+t*Math.cos(f))*Math.cos(v),p.y=(e+t*Math.cos(f))*Math.sin(v),p.z=t*Math.sin(f),l.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let f=1;f<=i;f++){const m=(i+1)*_+f-1,v=(i+1)*(_-1)+f-1,y=(i+1)*(_-1)+f,x=(i+1)*_+f;c.push(m,v,x),c.push(v,y,x)}this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Li extends qt{constructor(e=new rf(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new Ae;let u=new P;const h=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function _(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),v(),m()}function f(y){u=e.getPointAt(y/t,u);const x=o.normals[y],w=o.binormals[y];for(let b=0;b<=i;b++){const M=b/i*Math.PI*2,S=Math.sin(M),C=-Math.cos(M);c.x=C*x.x+S*w.x,c.y=C*x.y+S*w.y,c.z=C*x.z+S*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){const w=(i+1)*(y-1)+(x-1),b=(i+1)*y+(x-1),M=(i+1)*y+x,S=(i+1)*(y-1)+x;g.push(w,b,S),g.push(b,M,S)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)l.x=y/t,l.y=x/i,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Li(new ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Qs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(ch(i))i.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(ch(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Mn(s){const e={};for(let t=0;t<s.length;t++){const n=Qs(s[t]);for(const i in n)e[i]=n[i]}return e}function ch(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function im(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function uf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const sm={clone:Qs,merge:Mn};var rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $i extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class am extends $i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xt extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wn extends Xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class cm extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lm extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class um extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Hi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Rr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function hm(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function lh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function dm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class nr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class fm extends nr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case zs:r=e,a=2*t-n;break;case na:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zs:o=e,c=2*n-t;break;case na:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,f=_*g,m=-d*f+2*d*_-d*g,v=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-p)*f+(1.5+p)*_+.5*g,x=p*f-p*_;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+v*o[l+w]+y*o[c+w]+x*o[h+w];return r}}class hf extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}}class pm extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class mm extends nr{interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(n-t)/(i-t),_=1-g;for(let f=0;f!==a;++f)r[f]=o[l+f]*_+o[c+f]*g;return r}const d=a*2,p=e-1;for(let g=0;g!==a;++g){const _=o[l+g],f=o[c+g],m=p*d+g*2,v=h[m],y=h[m+1],x=e*d+g*2,w=u[x],b=u[x+1],M=_m(n,t,v,w,i);r[g]=df(M,_,y,b,f)}return r}}function df(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function gm(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function _m(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){const a=df(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const c=gm(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}class ti{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hi(t,this.TimeBufferType),this.values=Hi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hi(e.times,Array),values:Hi(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Rr(e.settings)&&(n.settings={inTangents:Hi(e.settings.inTangents,Array),outTangents:Hi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new mm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case Gr:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break;case Mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return Ia;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Rr(this.settings)&&(uh(this.settings.inTangents,e),uh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Rr(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){ht("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ht("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Ip(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){ht("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ia,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){const _=t[h+g];if(_!==t[d+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Rr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function uh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function hh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Gr;class ir extends ti{constructor(e,t,n){super(e,t,n)}}ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Hr;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;class ff extends ti{constructor(e,t,n,i){super(e,t,n,i)}}ff.prototype.ValueTypeName="color";class Zr extends ti{constructor(e,t,n,i){super(e,t,n,i)}}Zr.prototype.ValueTypeName="number";class xm extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)ln.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Jr extends ti{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new xm(this.times,this.values,this.getValueSize(),e)}}Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;class sr extends ti{constructor(e,t,n){super(e,t,n)}}sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Hr;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;class ha extends ti{constructor(e,t,n,i){super(e,t,n,i)}}ha.prototype.ValueTypeName="vector";class vl{constructor(e="",t=-1,n=[],i=Hl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Mm(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ti.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=hm(c);c=lh(c,1,u),l=lh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Zr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function vm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zr;case"vector":case"vector2":case"vector3":case"vector4":return ha;case"color":return ff;case"quaternion":return Jr;case"bool":case"boolean":return ir;case"string":return sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Mm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=vm(s.type);if(s.times===void 0){const n=[],i=[];dm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Rr(s.settings)&&(t.settings={inTangents:Hi(s.settings.inTangents,Float32Array),outTangents:Hi(s.settings.outTangents,Float32Array)}),t}const Ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(dh(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!dh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function dh(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ym{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Sm=new ym;class rr{constructor(e){this.manager=e!==void 0?e:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}rr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ti={};class bm extends Error{constructor(e,t){super(e),this.response=t}}class pf extends rr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:i});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ti[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0;let _=0;const f=new ReadableStream({start(m){v();function v(){h.read().then(({done:y,value:x})=>{if(y)m.close();else{_+=x.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let b=0,M=u.length;b<M;b++){const S=u[b];S.onProgress&&S.onProgress(w)}m.enqueue(x),v()}},y=>{m.error(y)})}}});return new Response(f)}else throw new bm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Ai.add(`file:${e}`,l);const u=Ti[e];delete Ti[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=Ti[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ti[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ls=new WeakMap;class wm extends rr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ls.get(o);h===void 0&&(h=[],Ls.set(o,h)),h.push({onLoad:t,onError:i})}return o}const a=Wr("img");function c(){u(),t&&t(this);const h=Ls.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}Ls.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Ai.remove(`image:${e}`);const d=Ls.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(h)}Ls.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Tm extends rr{constructor(e){super(e)}load(e,t,n,i){const r=new nn,o=new wm(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Sa extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Em extends Sa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ac=new mt,fh=new P,ph=new P;class iu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ac,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Vr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Uo=new P,Fo=new ln,si=new P;class mf extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Fo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uo,Fo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new P,mh=new Ae,gh=new Ae;class yn extends mf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Am extends iu{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Rm extends Sa{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Am}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Cm extends iu{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}}class Pm extends Sa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class su extends mf{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Lm extends iu{constructor(){super(new su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ml extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Lm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Fr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const cc=new WeakMap;class Im extends rr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&it("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&it("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{cc.has(o)===!0?(i&&i(cc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),cc.set(c,l),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Is=-90,Ns=1;class yl extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new yn(Is,Ns,e,t);i.layers=this.layers,this.add(i);const r=new yn(Is,Ns,e,t);r.layers=this.layers,this.add(r);const o=new yn(Is,Ns,e,t);o.layers=this.layers,this.add(o);const a=new yn(Is,Ns,e,t);a.layers=this.layers,this.add(a);const c=new yn(Is,Ns,e,t);c.layers=this.layers,this.add(c);const l=new yn(Is,Ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Nm extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Dm{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){ln.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;ln.multiplyQuaternionsFlat(e,o,e,t,e,n),ln.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const ru="\\[\\]\\.:\\/",Um=new RegExp("["+ru+"]","g"),ou="[^"+ru+"]",Fm="[^"+ru.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",ou),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Hm=new RegExp("^"+Om+Bm+km+zm+"$"),Gm=["material","materials","bones","map"];class Vm{constructor(e,t,n){const i=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ft{constructor(e,t,n){this.path=t,this.parsedPath=n||Ft.parseTrackName(t),this.node=Ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ft.Composite(e,t,n):new Ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(e){const t=Hm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ft.Composite=Vm;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Wm{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ks,endingEnd:ks};for(let l=0;l!==o;++l){const u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=vp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case yp:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Hl:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===Mp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Dd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=zs,i.endingEnd=zs):(e?i.endingStart=this.zeroSlopeAtStart?zs:ks:i.endingStart=na,t?i.endingEnd=this.zeroSlopeAtEnd?zs:ks:i.endingEnd=na)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const Xm=new Float32Array(1);class qm extends Zi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const d=i[h],p=d.name;let g=u[p];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,p));continue}const _=t&&t._propertyBindings[h].binding.parsedPath;g=new Dm(Ft.create(n,p,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,p),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new hf(new Float32Array(2),new Float32Array(2),1,Xm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?vl.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Hl),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const u=new Wm(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?vl.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const _h=new mt;class au{constructor(e,t,n=0,i=1/0){this.ray=new eo(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ql,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(e,t=!0,n=[]){return Sl(e,this,n,t),n.sort(xh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Sl(e[i],this,n,t);return n.sort(xh),n}}function xh(s,e){return s.distance-e.distance}function Sl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Sl(r[o],e,t,!0)}}function vh(s,e,t,n){const i=Ym(n);switch(t){case Id:return s*e;case Ol:return s*e/i.components*i.byteLength;case Bl:return s*e/i.components*i.byteLength;case as:return s*e*2/i.components*i.byteLength;case kl:return s*e*2/i.components*i.byteLength;case Nd:return s*e*3/i.components*i.byteLength;case Zn:return s*e*4/i.components*i.byteLength;case zl:return s*e*4/i.components*i.byteLength;case Xo:case qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yo:case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zc:case Gc:return Math.max(s,16)*Math.max(e,8)/4;case kc:case Hc:return Math.max(s,8)*Math.max(e,8)/2;case Vc:case Wc:case qc:case Yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xc:case ea:case $c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ll:case ul:case hl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case dl:case fl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ta:case pl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ym(s){switch(s){case Ln:case Rd:return{byteLength:1,components:1};case zr:case Cd:case di:return{byteLength:2,components:1};case Ul:case Fl:return{byteLength:2,components:4};case hi:case Dl:case kn:return{byteLength:4,components:1};case Pd:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gf(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function $m(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Yg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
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
#endif`,l_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N_=`float getShadowMask() {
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
}`,D_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,B_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K_=`uniform sampler2D t2D;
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform float backgroundBlurriness;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,yx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,Ex=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Km,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:eg,aomap_fragment:tg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:og,bsdfs:ag,iridescence_fragment:cg,bumpmap_pars_fragment:lg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:fg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:_g,common:xg,defaultnormal_vertex:vg,displacementmap_pars_vertex:Mg,displacementmap_vertex:yg,emissivemap_fragment:Sg,emissivemap_pars_fragment:bg,colorspace_fragment:wg,colorspace_pars_fragment:Tg,envmap_fragment:Eg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:zg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Ig,fog_fragment:Ng,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Fg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Bg,lights_pars_begin:kg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:$g,lights_fragment_end:Kg,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:e_,map_fragment:t_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:o_,morphinstance_vertex:a_,morphcolor_vertex:c_,morphnormal_vertex:l_,morphtarget_pars_vertex:u_,morphtarget_vertex:h_,normal_fragment_begin:d_,normal_fragment_maps:f_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:v_,clearcoat_pars_fragment:M_,iridescence_pars_fragment:y_,opaque_fragment:S_,packing:b_,premultiplied_alpha_fragment:w_,project_vertex:T_,dithering_fragment:E_,dithering_pars_fragment:A_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:L_,shadowmap_vertex:I_,shadowmask_pars_fragment:N_,skinbase_vertex:D_,skinning_pars_vertex:U_,skinning_vertex:F_,skinnormal_vertex:O_,specularmap_fragment:B_,specularmap_pars_fragment:k_,tonemapping_fragment:z_,tonemapping_pars_fragment:H_,transmission_fragment:G_,transmission_pars_fragment:V_,uv_pars_fragment:W_,uv_pars_vertex:X_,uv_vertex:q_,worldpos_vertex:Y_,background_vert:$_,background_frag:K_,backgroundCube_vert:Z_,backgroundCube_frag:J_,cube_vert:j_,cube_frag:Q_,depth_vert:ex,depth_frag:tx,distance_vert:nx,distance_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:cx,meshbasic_frag:lx,meshlambert_vert:ux,meshlambert_frag:hx,meshmatcap_vert:dx,meshmatcap_frag:fx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:_x,meshphysical_vert:xx,meshphysical_frag:vx,meshtoon_vert:Mx,meshtoon_frag:yx,points_vert:Sx,points_frag:bx,shadow_vert:wx,shadow_frag:Tx,sprite_vert:Ex,sprite_frag:Ax},Ve={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},ai={basic:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Mn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Mn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Mn([Ve.points,Ve.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Mn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Mn([Ve.common,Ve.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Mn([Ve.sprite,Ve.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Mn([Ve.common,Ve.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Mn([Ve.lights,Ve.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};ai.physical={uniforms:Mn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const Oo={r:0,b:0,g:0},Rx=new mt,_f=new _t;_f.set(-1,0,0,0,1,0,0,0,1);function Cx(s,e,t,n,i,r){const o=new qe(0);let a=i===!0?0:1,c,l,u=null,h=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const x=v.backgroundBlurriness>0;y=e.get(y,x)}return y}function g(v){let y=!1;const x=p(v);x===null?f(o,a):x&&x.isColor&&(f(x,1),y=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,y){const x=p(y);x&&x.isCubeTexture?(l===void 0&&(l=new Lt(new er(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:Qs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_f),l.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Bt,(u!==x||h!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Lt(new li(2,2),new $i({name:"BackgroundMaterial",uniforms:Qs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,y){v.getRGB(Oo,uf(s)),t.buffers.color.setClear(Oo.r,Oo.g,Oo.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,f(o,a)},render:g,addToRenderList:_,dispose:m}}function Px(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(D,L,z,U,Y){let X=!1;const Z=h(D,U,z,L);r!==Z&&(r=Z,l(r.object)),X=p(D,U,z,Y),X&&g(D,U,z,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(D,L,z,U),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function u(D){return s.deleteVertexArray(D)}function h(D,L,z,U){const Y=U.wireframe===!0;let X=n[L.id];X===void 0&&(X={},n[L.id]=X);const Z=D.isInstancedMesh===!0?D.id:0;let te=X[Z];te===void 0&&(te={},X[Z]=te);let ee=te[z.id];ee===void 0&&(ee={},te[z.id]=ee);let oe=ee[Y];return oe===void 0&&(oe=d(c()),ee[Y]=oe),oe}function d(D){const L=[],z=[],U=[];for(let Y=0;Y<t;Y++)L[Y]=0,z[Y]=0,U[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:U,object:D,attributes:{},index:null}}function p(D,L,z,U){const Y=r.attributes,X=L.attributes;let Z=0;const te=z.getAttributes();for(const ee in te)if(te[ee].location>=0){const ue=Y[ee];let de=X[ee];if(de===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(de=D.instanceColor)),ue===void 0||ue.attribute!==de||de&&ue.data!==de.data)return!0;Z++}return r.attributesNum!==Z||r.index!==U}function g(D,L,z,U){const Y={},X=L.attributes;let Z=0;const te=z.getAttributes();for(const ee in te)if(te[ee].location>=0){let ue=X[ee];ue===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(ue=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(ue=D.instanceColor));const de={};de.attribute=ue,ue&&ue.data&&(de.data=ue.data),Y[ee]=de,Z++}r.attributes=Y,r.attributesNum=Z,r.index=U}function _(){const D=r.newAttributes;for(let L=0,z=D.length;L<z;L++)D[L]=0}function f(D){m(D,0)}function m(D,L){const z=r.newAttributes,U=r.enabledAttributes,Y=r.attributeDivisors;z[D]=1,U[D]===0&&(s.enableVertexAttribArray(D),U[D]=1),Y[D]!==L&&(s.vertexAttribDivisor(D,L),Y[D]=L)}function v(){const D=r.newAttributes,L=r.enabledAttributes;for(let z=0,U=L.length;z<U;z++)L[z]!==D[z]&&(s.disableVertexAttribArray(z),L[z]=0)}function y(D,L,z,U,Y,X,Z){Z===!0?s.vertexAttribIPointer(D,L,z,Y,X):s.vertexAttribPointer(D,L,z,U,Y,X)}function x(D,L,z,U){_();const Y=U.attributes,X=z.getAttributes(),Z=L.defaultAttributeValues;for(const te in X){const ee=X[te];if(ee.location>=0){let oe=Y[te];if(oe===void 0&&(te==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),te==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor)),oe!==void 0){const ue=oe.normalized,de=oe.itemSize,ge=e.get(oe);if(ge===void 0)continue;const j=ge.buffer,he=ge.type,B=ge.bytesPerElement,W=he===s.INT||he===s.UNSIGNED_INT||oe.gpuType===Dl;if(oe.isInterleavedBufferAttribute){const G=oe.data,A=G.isInterleavedBuffer===!0?G.stride:G.itemSize,O=oe.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let N=0;N<ee.locationSize;N++)m(ee.location+N,G.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let N=0;N<ee.locationSize;N++)f(ee.location+N);s.bindBuffer(s.ARRAY_BUFFER,j);for(let N=0;N<ee.locationSize;N++)y(ee.location+N,de/ee.locationSize,he,ue,A*B,(O+de/ee.locationSize*N)*B,W)}else{if(oe.isInstancedBufferAttribute){for(let G=0;G<ee.locationSize;G++)m(ee.location+G,oe.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let G=0;G<ee.locationSize;G++)f(ee.location+G);s.bindBuffer(s.ARRAY_BUFFER,j);for(let G=0;G<ee.locationSize;G++)y(ee.location+G,de/ee.locationSize,he,ue,de*B,de/ee.locationSize*G*B,W)}}else if(Z!==void 0){const ue=Z[te];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(ee.location,ue);break;case 3:s.vertexAttrib3fv(ee.location,ue);break;case 4:s.vertexAttrib4fv(ee.location,ue);break;default:s.vertexAttrib1fv(ee.location,ue)}}}}v()}function w(){C();for(const D in n){const L=n[D];for(const z in L){const U=L[z];for(const Y in U){const X=U[Y];for(const Z in X)u(X[Z].object),delete X[Z];delete U[Y]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;const L=n[D.id];for(const z in L){const U=L[z];for(const Y in U){const X=U[Y];for(const Z in X)u(X[Z].object),delete X[Z];delete U[Y]}}delete n[D.id]}function M(D){for(const L in n){const z=n[L];for(const U in z){const Y=z[U];if(Y[D.id]===void 0)continue;const X=Y[D.id];for(const Z in X)u(X[Z].object),delete X[Z];delete Y[D.id]}}}function S(D){for(const L in n){const z=n[L],U=D.isInstancedMesh===!0?D.id:0,Y=z[U];if(Y!==void 0){for(const X in Y){const Z=Y[X];for(const te in Z)u(Z[te].object),delete Z[te];delete Y[X]}delete z[U],Object.keys(z).length===0&&delete n[L]}}}function C(){R(),o=!0,r!==i&&(r=i,l(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function Lx(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==Zn&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const S=M===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Ln&&M!==kn&&!S&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:b}}function Nx(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Ei,a=new _t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,m=s.get(h);if(!i||g===null||g.length===0||r&&!f)r?u(null):l();else{const v=r?0:n,y=v*4;let x=m.clippingState||null;c.value=x,x=u(g,d,y,p);for(let w=0;w!==y;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=c.value,g!==!0||f===null){const m=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(f,x),f[x+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}class cu extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new jd(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new er(5,5,5),r=new $i({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Vs});r.uniforms.tEquirect.value=t;const o=new Lt(i,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=cn),new yl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Mh=256,Dx=3,Ux=20,xf=256,vf=16,Fx=3,Ox=new P,Bx=new qe;class da{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yl(1,10,null),this._boxMesh=new Lt(new er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Ox}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Bx));const f=new yl(n,i,u);return f.position.copy(a),f.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mh,Hd(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===kr?this._setSize(e.image.length===0?Mh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=yh(e,!1,!1),n=Math.log2(e)-Dx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$s||e.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kx(),this._integrationMaterial=zx());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vf);for(let o=0;o<=n;o++){const a=da.lodToRoughness(o,n);if(o>n-Fx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(xf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hx());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function yh(s,e,t){return new cu(s,{minFilter:Kn,generateMipmaps:e,type:di,colorSpace:In,depthBuffer:t})}function no(s,e,t){return new $i({name:s,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:wn,blending:Vs,depthTest:!1,depthWrite:!1})}function kx(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xf}u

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
	`)}function zx(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vf}},`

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
	`)}function Hx(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function Sh(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bh(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Pa||p===La)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new cu(g.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===Pa||p===La,_=p===$s||p===kr;if(g||_){let f=t.get(d);const m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new da(s)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{const v=d.image;return g&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new da(s)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function a(d,p){return p===Pa?d.mapping=$s:p===La&&(d.mapping=kr),d}function c(d){let p=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function l(d){const p=d.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Vx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Xs("WebGLRenderer: "+n+" extension not supported."),i}}}function Wx(s,e,t,n){const i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);const _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(g){const _=g.attributes;for(const f in _)e.update(_[f],s.ARRAY_BUFFER)}function h(g){const _=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const v=_!==null?_.array.length:f.array.length/3-1,y=f.count>=65535?Xd:Wd,x=new y(Math.ceil(v/3)*6,1),w=x.array;if(_!==null){const M=_.array;m=_.version;for(let S=0,C=0;S<v;S+=3){const R=M[S+0],D=M[S+1],L=M[S+2];w[C++]=R,w[C++]=D,w[C++]=D,w[C++]=L,w[C++]=L,w[C++]=R}}else{m=f.version;for(let M=0,S=0;M<v;M+=3){const C=M+0,R=M+1,D=M+2;w[S++]=C,w[S++]=R,w[S++]=R,w[S++]=D,w[S++]=D,w[S++]=C}}x.version=m;const b=r.get(g);b&&e.remove(b),r.set(g,x)}function d(g){const _=r.get(g);if(_){const f=g.index;f!==null&&_.version<f.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in i){const _=i[g].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function Xx(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){s.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,h*o,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let _=0;for(let f=0;f<p;f++)_+=d[f];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function qx(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Yx(s,e,t){const n=new WeakMap,i=new Ht;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let C=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*w*4*h),M=new Gd(b,x,w,h);M.type=kn,M.needsUpdate=!0;const S=y*4;for(let R=0;R<h;R++){const D=f[R],L=m[R],z=v[R],U=x*w*4*R;for(let Y=0;Y<D.count;Y++){const X=Y*S;p===!0&&(i.fromBufferAttribute(D,Y),b[U+X+0]=i.x,b[U+X+1]=i.y,b[U+X+2]=i.z,b[U+X+3]=0),g===!0&&(i.fromBufferAttribute(L,Y),b[U+X+4]=i.x,b[U+X+5]=i.y,b[U+X+6]=i.z,b[U+X+7]=0),_===!0&&(i.fromBufferAttribute(z,Y),b[U+X+8]=i.x,b[U+X+9]=i.y,b[U+X+10]=i.z,b[U+X+11]=z.itemSize===4?i.w:1)}}d={count:h,texture:M,size:new Ae(x,w)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function $x(s,e,t,n,i){let r=new WeakMap;function o(l){const u=i.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Kx={[Md]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[Sd]:"CINEON_TONE_MAPPING",[Nl]:"ACES_FILMIC_TONE_MAPPING",[wd]:"AGX_TONE_MAPPING",[Td]:"NEUTRAL_TONE_MAPPING",[bd]:"CUSTOM_TONE_MAPPING"};function Zx(s,e,t,n,i,r){const o=new ui(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const u=new qt;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));const h=new am({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Lt(u,h),p=new su(-1,1,1,-1,0,1);let g=null,_=null,f=!1,m,v=null,y=[],x=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),c!==null&&c.setSize(w,b);for(let M=0;M<y.length;M++){const S=y[M];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;const b=o.width,M=o.height;y.length>0&&a===null&&(a=new ui(b,M,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new ui(b,M,{type:di,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&y.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Js(b,M),r===!0&&(l.format=Wi,l.type=Ks)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<y.length;C++){const R=y[C];R.setSize&&R.setSize(b,M),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(w,b){if(f||w.toneMapping===Ri&&y.length===0)return!1;if(v=b,b!==null){const M=b.width,S=b.height;(o.width!==M||o.height!==S)&&this.setSize(M,S)}return x===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Ri,!0},this.hasRenderPass=function(){return x},this.end=function(w,b){w.toneMapping=m,f=!0;let M=o,S=a;for(let C=0;C<y.length;C++){const R=y[C];R.enabled!==!1&&(R.render(w,S,M,b),R.needsSwap!==!1&&(M=S,S=S===a?c:a))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,h.defines={},Ct.getTransfer(g)===Bt&&(h.defines.SRGB_TRANSFER="");const C=Kx[_];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(v),w.render(d,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Mf=new nn,yf=new Js(1,1),Sf=new Qd(1),bf=new Gd,wf=new n0,Tf=new jd,wh=[],Th=[],Eh=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function or(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=wh[i];if(r===void 0&&(r=new Float32Array(i),wh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ba(s,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Jx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function Qx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function ev(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function tv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Rh.set(n),s.uniformMatrix2fv(this.addr,!1,Rh),rn(t,n)}}function nv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Ah.set(n),s.uniformMatrix3fv(this.addr,!1,Ah),rn(t,n)}}function iv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Eh.set(n),s.uniformMatrix4fv(this.addr,!1,Eh),rn(t,n)}}function sv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function rv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function ov(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function av(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function cv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function lv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function uv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function hv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function wa(s){return s.version===0&&(s.compareFunction=Bd,s.needsUpdate=!0),s}function dv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=wa(yf):r=Mf,t.setTexture2D(e||r,i)}function fv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wf,i)}function pv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=wa(Sf):r=Tf,t.setTextureCube(e||r,i)}function mv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||bf,i)}function gv(s){switch(s){case 5126:return Jx;case 35664:return jx;case 35665:return Qx;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return cv;case 36294:return lv;case 36295:return uv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function _v(s,e){s.uniform1fv(this.addr,e)}function xv(s,e){const t=or(e,this.size,2);s.uniform2fv(this.addr,t)}function vv(s,e){const t=or(e,this.size,3);s.uniform3fv(this.addr,t)}function Mv(s,e){const t=or(e,this.size,4);s.uniform4fv(this.addr,t)}function yv(s,e){const t=or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Sv(s,e){const t=or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function bv(s,e){const t=or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function wv(s,e){s.uniform1iv(this.addr,e)}function Tv(s,e){s.uniform2iv(this.addr,e)}function Ev(s,e){s.uniform3iv(this.addr,e)}function Av(s,e){s.uniform4iv(this.addr,e)}function Rv(s,e){s.uniform1uiv(this.addr,e)}function Cv(s,e){s.uniform2uiv(this.addr,e)}function Pv(s,e){s.uniform3uiv(this.addr,e)}function Lv(s,e){s.uniform4uiv(this.addr,e)}function Iv(s,e,t){const n=this.cache,i=e.length,r=ba(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=wa(yf):o=Mf;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Nv(s,e,t){const n=this.cache,i=e.length,r=ba(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||wf,r[o])}function Dv(s,e,t){const n=this.cache,i=e.length,r=ba(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=wa(Sf):o=Tf;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Uv(s,e,t){const n=this.cache,i=e.length,r=ba(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||bf,r[o])}function Fv(s){switch(s){case 5126:return _v;case 35664:return xv;case 35665:return vv;case 35666:return Mv;case 35674:return yv;case 35675:return Sv;case 35676:return bv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Ev;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Uv}}class Ov{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}}class Bv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}}class kv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const lc=/(\w+)(\])?(\[|\.)?/g;function Ch(s,e){s.seq.push(e),s.map[e.id]=e}function zv(s,e,t){const n=s.name,i=n.length;for(lc.lastIndex=0;;){const r=lc.exec(n),o=lc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ch(t,l===void 0?new Ov(a,s,e):new Bv(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new kv(a),Ch(t,h)),t=h}}}class Ko{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);zv(a,c,this)}const i=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Ph(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Hv=37297;let Gv=0;function Vv(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Lh=new _t;function Wv(s){Ct._getMatrix(Lh,Ct.workingColorSpace,s);const e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case sa:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ih(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Vv(s.getShaderSource(e),a)}else return r}function Xv(s,e){const t=Wv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qv={[Md]:"Linear",[yd]:"Reinhard",[Sd]:"Cineon",[Nl]:"ACESFilmic",[wd]:"AgX",[Td]:"Neutral",[bd]:"Custom"};function Yv(s,e){const t=qv[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bo=new P;function $v(){Ct.getLuminanceCoefficients(Bo);const s=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function Zv(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jv(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Cr(s){return s!==""}function Nh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(s){return s.replace(jv,Qv)}function Qv(s,e){const t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bl(t)}const eM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(s){return s.replace(eM,tM)}function tM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Fh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const nM={[Pr]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function iM(s){return nM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sM={[kr]:"ENVMAP_MODE_REFRACTION"};function rM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":sM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const oM={[Il]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function aM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":oM[s.combine]||"ENVMAP_BLENDING_NONE"}function cM(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=iM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rM(t),h=aM(t),d=Kv(t),p=Zv(r),g=i.createProgram();let _,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Cr).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Cr).join(`
`),f.length>0&&(f+=`
`)):(_=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),f=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Et.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,Xv("linearToOutputTexel",t.outputColorSpace),$v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),o=bl(o),o=Nh(o,t),o=Dh(o,t),a=bl(a),a=Nh(a,t),a=Dh(a,t),o=Uh(o),a=Uh(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=m+_+o,y=m+f+a,x=Ph(i,i.VERTEX_SHADER,v),w=Ph(i,i.FRAGMENT_SHADER,y);i.attachShader(g,x),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(R){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(x)||"",z=i.getShaderInfoLog(w)||"",U=D.trim(),Y=L.trim(),X=z.trim();let Z=!0,te=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,x,w);else{const ee=Ih(i,x,"vertex"),oe=Ih(i,w,"fragment");ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+ee+`
`+oe)}else U!==""?it("WebGLProgram: Program Info Log:",U):(Y===""||X==="")&&(te=!1);te&&(R.diagnostics={runnable:Z,programLog:U,vertexShader:{log:Y,prefix:_},fragmentShader:{log:X,prefix:f}})}i.deleteShader(x),i.deleteShader(w),M=new Ko(i,g),S=Jv(i,g)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,Hv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}let lM=0;class uM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new hM(e),t.set(e,n)),n}}class hM{constructor(e){this.id=lM++,this.code=e,this.usedTimes=0}}function dM(s){return s===as||s===ea||s===ta}function fM(s,e,t,n,i,r){const o=new ql,a=new uM,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,C,R,D,L){const z=R.fog,U=D.geometry,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,X=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Z=e.get(M.envMap||Y,X),te=d[M.type];let ee=n.precision;M.precision!==null&&(ee=n.getMaxPrecision(M.precision),ee!==M.precision&&it("WebGLProgram.getParameters:",M.precision,"not supported, using",ee,"instead."));const oe=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ue=oe!==void 0?oe.length:0;let de=0;U.morphAttributes.position!==void 0&&(de=1),U.morphAttributes.normal!==void 0&&(de=2),U.morphAttributes.color!==void 0&&(de=3);let ge,j,he,B;if(te){const He=ai[te];ge=He.vertexShader,j=He.fragmentShader}else{ge=M.vertexShader,j=M.fragmentShader;const He=a.getVertexShaderStage(M),ft=a.getFragmentShaderStage(M);a.update(M,He,ft),he=He.id,B=ft.id}const W=s.getRenderTarget(),G=s.state.buffers.depth.getReversed(),A=D.isInstancedMesh===!0,O=D.isBatchedMesh===!0,N=!!M.map,K=!!M.matcap,ne=!!Z,V=ne&&Z.isPMREMTexture===!0,J=!!M.aoMap,le=!!M.lightMap,q=!!M.bumpMap&&M.wireframe===!1,ie=!!M.normalMap,ce=!!M.displacementMap,Q=!!M.emissiveMap,pe=!!M.metalnessMap,Ue=!!M.roughnessMap,Xe=M.anisotropy>0,H=M.clearcoat>0,ct=M.diffuseRoughness>0,nt=M.dispersion>0,ot=M.retroreflectivity>0,Re=M.iridescence>0,St=M.sheen>0,Fe=M.transmission>0,Ye=Xe&&!!M.anisotropyMap,I=H&&!!M.clearcoatMap,T=H&&!!M.clearcoatNormalMap,re=H&&!!M.clearcoatRoughnessMap,Te=ct&&!!M.diffuseRoughnessMap,be=Re&&!!M.iridescenceMap,Oe=Re&&!!M.iridescenceThicknessMap,Ce=St&&!!M.sheenColorMap,xe=St&&!!M.sheenRoughnessMap,Me=!!M.specularMap,ye=!!M.specularColorMap,F=!!M.specularIntensityMap,Se=Fe&&!!M.transmissionMap,me=Fe&&!!M.thicknessMap,ke=!!M.gradientMap,Ie=!!M.alphaMap,De=M.alphaTest>0,Qe=!!M.alphaHash,lt=!!M.extensions;let Pe=Ri;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Pe=s.toneMapping);const et=V?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,st={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:j,defines:M.defines,customVertexShaderID:he,customFragmentShaderID:B,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:ee,batching:O,batchingColor:O&&D._colorsTexture!==null,instancing:A,instancingColor:A&&D.instanceColor!==null,instancingMorph:A&&D.morphTexture!==null,outputColorSpace:W===null?s.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:N,matcap:K,envMap:ne,envMapMode:ne&&Z.mapping,envMapPMREM:V,envMapMaxLod:V?et.length-1:null,envMapSize:V?et[0].width:null,aoMap:J,lightMap:le,bumpMap:q,normalMap:ie,displacementMap:ce,emissiveMap:Q,normalMapObjectSpace:ie&&M.normalMapType===wp,normalMapTangentSpace:ie&&M.normalMapType===ia,packedNormalMap:ie&&M.normalMapType===ia&&dM(M.normalMap.format),metalnessMap:pe,roughnessMap:Ue,anisotropy:Xe,anisotropyMap:Ye,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:re,diffuseRoughness:ct,diffuseRoughnessMap:Te,dispersion:nt,retroreflection:ot,iridescence:Re,iridescenceMap:be,iridescenceThicknessMap:Oe,sheen:St,sheenColorMap:Ce,sheenRoughnessMap:xe,specularMap:Me,specularColorMap:ye,specularIntensityMap:F,transmission:Fe,transmissionMap:Se,thicknessMap:me,gradientMap:ke,opaque:M.transparent===!1&&M.blending===Lr&&M.alphaToCoverage===!1,alphaMap:Ie,alphaTest:De,alphaHash:Qe,combine:M.combine,mapUv:N&&p(M.map.channel),aoMapUv:J&&p(M.aoMap.channel),lightMapUv:le&&p(M.lightMap.channel),bumpMapUv:q&&p(M.bumpMap.channel),normalMapUv:ie&&p(M.normalMap.channel),displacementMapUv:ce&&p(M.displacementMap.channel),emissiveMapUv:Q&&p(M.emissiveMap.channel),metalnessMapUv:pe&&p(M.metalnessMap.channel),roughnessMapUv:Ue&&p(M.roughnessMap.channel),anisotropyMapUv:Ye&&p(M.anisotropyMap.channel),clearcoatMapUv:I&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(M.sheenRoughnessMap.channel),specularMapUv:Me&&p(M.specularMap.channel),specularColorMapUv:ye&&p(M.specularColorMap.channel),specularIntensityMapUv:F&&p(M.specularIntensityMap.channel),transmissionMapUv:Se&&p(M.transmissionMap.channel),thicknessMapUv:me&&p(M.thicknessMap.channel),alphaMapUv:Ie&&p(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ie||Xe),vertexNormals:!!U.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(N||Ie),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||U.attributes.normal===void 0&&ie===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:G,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:de,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pe,decodeVideoTexture:N&&M.map.isVideoTexture===!0&&Ct.getTransfer(M.map.colorSpace)===Bt,decodeVideoTextureEmissive:Q&&M.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(M.emissiveMap.colorSpace)===Bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===On,flipSided:M.side===wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:lt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&M.extensions.multiDraw===!0||O)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function _(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(f(S,M),m(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function f(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function m(M,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){const S=d[M.type];let C;if(S){const R=ai[S];C=sm.clone(R.uniforms)}else C=M.uniforms;return C}function y(M,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new cM(s,S,M,i),l.push(C),u.set(S,C)),C}function x(M){if(--M.usedTimes===0){const S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:l,dispose:b}}function pM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function mM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Oh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Bh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,_,f,m){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},s[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=f,v.group=m),e++,v}function c(d,p,g,_,f,m,v){v.reversedDepth===!0&&(f=-f);const y=a(d,p,g,_,f,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function l(d,p,g,_,f,m){const v=a(d,p,g,_,f,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function u(d,p){t.length>1&&t.sort(d||mM),n.length>1&&n.sort(p||Oh),i.length>1&&i.sort(p||Oh)}function h(){for(let d=e,p=s.length;d<p;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:h,sort:u}}function gM(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Bh,s.set(n,[o])):i>=r.length?(o=new Bh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function _M(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new qe};break;case"SpotLight":t={position:new P,direction:new P,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function xM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let vM=0;function MM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function yM(s){const e=new _M,t=xM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,r=new mt,o=new mt;function a(l){let u=0,h=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,v=0,y=0,x=0,w=0,b=0,M=0,S=0,C=0,R=0;l.sort(MM);for(let L=0,z=l.length;L<z;L++){const U=l[L],Y=U.color,X=U.intensity,Z=U.distance;let te=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===as?te=U.shadow.map.texture:te=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=Y.r*X,h+=Y.g*X,d+=Y.b*X;else if(U.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(U.sh.coefficients[ee],X);R++}else if(U.isSunLight){const ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const oe=U.shadow,ue=t.get(U);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[g]=ue,n.sunShadowMap[g]=te;const de=oe.getViewportCount();for(let ge=0;ge<de;ge++)n.sunShadowMatrix[_+ge]=oe.getMatrix(ge),n.sunShadowCascade[_+ge]=oe._cascadeData[ge];_+=de,g++}n.sun[p]=ee,p++}else if(U.isDirectionalLight){const ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const oe=U.shadow,ue=t.get(U);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize=oe.mapSize,n.directionalShadow[f]=ue,n.directionalShadowMap[f]=te,n.directionalShadowMatrix[f]=U.shadow.matrix,w++}n.directional[f]=ee,f++}else if(U.isSpotLight){const ee=e.get(U);ee.position.setFromMatrixPosition(U.matrixWorld),ee.color.copy(Y).multiplyScalar(X),ee.distance=Z,ee.coneCos=Math.cos(U.angle),ee.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ee.decay=U.decay,n.spot[v]=ee;const oe=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,oe.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[v]=oe.matrix,U.castShadow){const ue=t.get(U);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize=oe.mapSize,n.spotShadow[v]=ue,n.spotShadowMap[v]=te,M++}v++}else if(U.isRectAreaLight){const ee=e.get(U);ee.color.copy(Y).multiplyScalar(X),ee.halfWidth.set(U.width*.5,0,0),ee.halfHeight.set(0,U.height*.5,0),n.rectArea[y]=ee,y++}else if(U.isPointLight){const ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),ee.distance=U.distance,ee.decay=U.decay,U.castShadow){const oe=U.shadow,ue=t.get(U);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize=oe.mapSize,ue.shadowCameraNear=oe.camera.near,ue.shadowCameraFar=oe.camera.far,n.pointShadow[m]=ue,n.pointShadowMap[m]=te,n.pointShadowMatrix[m]=U.shadow.matrix,b++}n.point[m]=ee,m++}else if(U.isHemisphereLight){const ee=e.get(U);ee.skyColor.copy(U.color).multiplyScalar(X),ee.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[x]=ee,x++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const D=n.hash;(D.sunLength!==p||D.directionalLength!==f||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==y||D.hemiLength!==x||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==M||D.numSpotMaps!==S||D.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=f,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,D.sunLength=p,D.directionalLength=f,D.pointLength=m,D.spotLength=v,D.rectAreaLength=y,D.hemiLength=x,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=M,D.numSpotMaps=S,D.numLightProbes=R,n.version=vM++)}function c(l,u){let h=0,d=0,p=0,g=0,_=0,f=0;const m=u.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){const x=l[v];if(x.isSunLight){const w=n.sun[h];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),h++}else if(x.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),d++}else if(x.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const w=n.point[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const w=n.hemi[f];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:a,setupView:c,state:n}}function kh(s){const e=new yM(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function SM(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new kh(s),e.set(i,[a])):r>=o.length?(a=new kh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const bM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wM=`uniform sampler2D shadow_pass;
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
}`,TM=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],EM=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],zh=new mt,yr=new P,uc=new P;function AM(s,e,t){let n=new qr;const i=new Ae,r=new Ae,o=new Ht,a=new lm,c=new um,l={},u=t.maxTextureSize,h={[Xi]:wn,[wn]:Xi,[On]:On},d=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:bM,fragmentShader:wM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new qt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let m=this.type;this.render=function(b,M,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===Jf&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);const C=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Vs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const z=m!==this.type;z&&M.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(Y=>Y.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,Y=b.length;U<Y;U++){const X=b[U],Z=X.shadow;if(Z===void 0){it("WebGLShadowMap:",X,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);const te=Z.getFrameExtents();i.multiply(te),r.copy(Z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/te.x),i.x=r.x*te.x,Z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/te.y),i.y=r.y*te.y,Z.mapSize.y=r.y));const ee=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=ee,Z.map===null||z===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Tr){if(X.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new ui(i.x,i.y,{format:as,type:di,minFilter:cn,magFilter:cn,generateMipmaps:!1}),Z.map.texture.name=X.name+".shadowMap",Z.map.depthTexture=new Js(i.x,i.y,kn),Z.map.depthTexture.name=X.name+".shadowMapDepth",Z.map.depthTexture.format=qi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=tn,Z.map.depthTexture.magFilter=tn}else X.isPointLight?(Z.map=new cu(i.x),Z.map.depthTexture=new Qd(i.x,hi)):(Z.map=new ui(i.x,i.y),Z.map.depthTexture=new Js(i.x,i.y,hi)),Z.map.depthTexture.name=X.name+".shadowMap",Z.map.depthTexture.format=qi,this.type===Pr?(Z.map.depthTexture.compareFunction=ee?Od:Fd,Z.map.depthTexture.minFilter=cn,Z.map.depthTexture.magFilter=cn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=tn,Z.map.depthTexture.magFilter=tn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);const oe=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();X.isPointLight!==!0&&Z.updateMatrices(X,S);const ue=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:S.layers;for(let de=0;de<oe;de++){const ge=Z.getCamera(de);if(X.isPointLight){const j=Z.camera,he=Z.matrix,B=X.distance||j.far;B!==j.far&&(j.far=B,j.updateProjectionMatrix()),yr.setFromMatrixPosition(X.matrixWorld),j.position.copy(yr),uc.copy(j.position),uc.add(TM[de]),j.up.copy(EM[de]),j.lookAt(uc),j.updateMatrixWorld(),he.makeTranslation(-yr.x,-yr.y,-yr.z),zh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(zh,j.coordinateSystem,j.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,de),s.clear();else{de===0&&(s.setRenderTarget(Z.map),s.clear());const j=Z.getViewport(de);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),L.viewport(o)}n=Z.getFrustum(de),x(M,S,ge,X,ue,this.type)}Z.isPointLightShadow!==!0&&this.type===Tr&&v(Z,S),Z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(C,R,D)};function v(b,M){const S=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new ui(i.x,i.y,{format:as,type:di}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(M,null,S,d,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(M,null,S,p,_,null)}function y(b,M,S,C){let R=null;const D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?c:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const L=R.uuid,z=M.uuid;let U=l[L];U===void 0&&(U={},l[L]=U);let Y=U[z];Y===void 0&&(Y=R.clone(),U[z]=Y,M.addEventListener("dispose",w)),R=Y}if(R.visible=M.visible,R.wireframe=M.wireframe,C===Tr?R.side=M.shadowSide!==null?M.shadowSide:M.side:R.side=M.shadowSide!==null?M.shadowSide:h[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=s.properties.get(R);L.light=S}return R}function x(b,M,S,C,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const U=e.update(b),Y=b.material;if(Array.isArray(Y)){const X=U.groups;for(let Z=0,te=X.length;Z<te;Z++){const ee=X[Z],oe=Y[ee.materialIndex];if(oe&&oe.visible){const ue=y(b,oe,C,D);b.onBeforeShadow(s,b,M,S,U,ue,ee),s.renderBufferDirect(S,null,U,ue,b,ee),b.onAfterShadow(s,b,M,S,U,ue,ee)}}}else if(Y.visible){const X=y(b,Y,C,D);b.onBeforeShadow(s,b,M,S,U,X,null),s.renderBufferDirect(S,null,U,X,b,null),b.onAfterShadow(s,b,M,S,U,X,null)}}const z=b.children;for(let U=0,Y=z.length;U<Y;U++)x(z[U],M,S,C,R,D)}function w(b){b.target.removeEventListener("dispose",w);for(const S in l){const C=l[S],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function RM(s,e){function t(){let F=!1;const Se=new Ht;let me=null;const ke=new Ht(0,0,0,0);return{setMask:function(Ie){me!==Ie&&!F&&(s.colorMask(Ie,Ie,Ie,Ie),me=Ie)},setLocked:function(Ie){F=Ie},setClear:function(Ie,De,Qe,lt,Pe){Pe===!0&&(Ie*=lt,De*=lt,Qe*=lt),Se.set(Ie,De,Qe,lt),ke.equals(Se)===!1&&(s.clearColor(Ie,De,Qe,lt),ke.copy(Se))},reset:function(){F=!1,me=null,ke.set(-1,0,0,0)}}}function n(){let F=!1,Se=!1,me=null,ke=null,Ie=null;return{setReversed:function(De){if(Se!==De){const Qe=e.get("EXT_clip_control");De?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),Se=De;const lt=Ie;Ie=null,this.setClear(lt)}},getReversed:function(){return Se},setTest:function(De){De?G(s.DEPTH_TEST):A(s.DEPTH_TEST)},setMask:function(De){me!==De&&!F&&(s.depthMask(De),me=De)},setFunc:function(De){if(Se&&(De=Up[De]),ke!==De){switch(De){case Ic:s.depthFunc(s.NEVER);break;case Nc:s.depthFunc(s.ALWAYS);break;case Dc:s.depthFunc(s.LESS);break;case Br:s.depthFunc(s.LEQUAL);break;case Uc:s.depthFunc(s.EQUAL);break;case Fc:s.depthFunc(s.GEQUAL);break;case Oc:s.depthFunc(s.GREATER);break;case Bc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ke=De}},setLocked:function(De){F=De},setClear:function(De){Ie!==De&&(Ie=De,Se&&(De=1-De),s.clearDepth(De))},reset:function(){F=!1,me=null,ke=null,Ie=null,Se=!1}}}function i(){let F=!1,Se=null,me=null,ke=null,Ie=null,De=null,Qe=null,lt=null,Pe=null;return{setTest:function(et){F||(et?G(s.STENCIL_TEST):A(s.STENCIL_TEST))},setMask:function(et){Se!==et&&!F&&(s.stencilMask(et),Se=et)},setFunc:function(et,st,He){(me!==et||ke!==st||Ie!==He)&&(s.stencilFunc(et,st,He),me=et,ke=st,Ie=He)},setOp:function(et,st,He){(De!==et||Qe!==st||lt!==He)&&(s.stencilOp(et,st,He),De=et,Qe=st,lt=He)},setLocked:function(et){F=et},setClear:function(et){Pe!==et&&(s.clearStencil(et),Pe=et)},reset:function(){F=!1,Se=null,me=null,ke=null,Ie=null,De=null,Qe=null,lt=null,Pe=null}}}const r=new t,o=new n,a=new i;let c={};const l=new WeakMap;let u={},h={},d={},p=new WeakMap,g=[],_=null,f=!1,m=null,v=null,y=null,x=null,w=null,b=null,M=null,S=new qe(0,0,0),C=0,R=!1,D=null,L=null,z=null,U=null,Y=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,te=0;const ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Z=te>=1):ee.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Z=te>=2);let oe=null,ue={};const de=s.getParameter(s.SCISSOR_BOX),ge=s.getParameter(s.VIEWPORT),j=new Ht().fromArray(de),he=new Ht().fromArray(ge);function B(F,Se,me,ke){const Ie=new Uint8Array(4),De=s.createTexture();s.bindTexture(F,De),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<me;Qe++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(Se,0,s.RGBA,1,1,ke,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(Se+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return De}const W={};W[s.TEXTURE_2D]=B(s.TEXTURE_2D,s.TEXTURE_2D,1),W[s.TEXTURE_CUBE_MAP]=B(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[s.TEXTURE_2D_ARRAY]=B(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),W[s.TEXTURE_3D]=B(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(s.DEPTH_TEST),o.setFunc(Br),q(!1),ie(mu),G(s.CULL_FACE),J(Vs);function G(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function A(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function O(F,Se){return d[F]!==Se?(s.bindFramebuffer(F,Se),d[F]=Se,F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Se),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Se),!0):!1}function N(F,Se){let me=g,ke=!1;if(F){me=p.get(Se),me===void 0&&(me=[],p.set(Se,me));const Ie=F.textures;if(me.length!==Ie.length||me[0]!==s.COLOR_ATTACHMENT0){for(let De=0,Qe=Ie.length;De<Qe;De++)me[De]=s.COLOR_ATTACHMENT0+De;me.length=Ie.length,ke=!0}}else me[0]!==s.BACK&&(me[0]=s.BACK,ke=!0);ke&&s.drawBuffers(me)}function K(F){return _!==F?(s.useProgram(F),_=F,!0):!1}const ne={[Bs]:s.FUNC_ADD,[Qf]:s.FUNC_SUBTRACT,[ep]:s.FUNC_REVERSE_SUBTRACT};ne[tp]=s.MIN,ne[np]=s.MAX;const V={[ip]:s.ZERO,[sp]:s.ONE,[rp]:s.SRC_COLOR,[xd]:s.SRC_ALPHA,[hp]:s.SRC_ALPHA_SATURATE,[lp]:s.DST_COLOR,[ap]:s.DST_ALPHA,[op]:s.ONE_MINUS_SRC_COLOR,[vd]:s.ONE_MINUS_SRC_ALPHA,[up]:s.ONE_MINUS_DST_COLOR,[cp]:s.ONE_MINUS_DST_ALPHA,[dp]:s.CONSTANT_COLOR,[fp]:s.ONE_MINUS_CONSTANT_COLOR,[pp]:s.CONSTANT_ALPHA,[mp]:s.ONE_MINUS_CONSTANT_ALPHA};function J(F,Se,me,ke,Ie,De,Qe,lt,Pe,et){if(F===Vs){f===!0&&(A(s.BLEND),f=!1);return}if(f===!1&&(G(s.BLEND),f=!0),F!==jf){if(F!==m||et!==R){if((v!==Bs||w!==Bs)&&(s.blendEquation(s.FUNC_ADD),v=Bs,w=Bs),et)switch(F){case Lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gu:s.blendFunc(s.ONE,s.ONE);break;case _u:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ht("WebGLState: Invalid blending: ",F);break}else switch(F){case Lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _u:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",F);break}y=null,x=null,b=null,M=null,S.set(0,0,0),C=0,m=F,R=et}return}Ie=Ie||Se,De=De||me,Qe=Qe||ke,(Se!==v||Ie!==w)&&(s.blendEquationSeparate(ne[Se],ne[Ie]),v=Se,w=Ie),(me!==y||ke!==x||De!==b||Qe!==M)&&(s.blendFuncSeparate(V[me],V[ke],V[De],V[Qe]),y=me,x=ke,b=De,M=Qe),(lt.equals(S)===!1||Pe!==C)&&(s.blendColor(lt.r,lt.g,lt.b,Pe),S.copy(lt),C=Pe),m=F,R=!1}function le(F,Se){F.side===On?A(s.CULL_FACE):G(s.CULL_FACE);let me=F.side===wn;Se&&(me=!me),q(me),F.blending===Lr&&F.transparent===!1?J(Vs):J(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const ke=F.stencilWrite;a.setTest(ke),ke&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Q(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):A(s.SAMPLE_ALPHA_TO_COVERAGE)}function q(F){D!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),D=F)}function ie(F){F!==Kf?(G(s.CULL_FACE),F!==L&&(F===mu?s.cullFace(s.BACK):F===Zf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):A(s.CULL_FACE),L=F}function ce(F){F!==z&&(Z&&s.lineWidth(F),z=F)}function Q(F,Se,me){F?(G(s.POLYGON_OFFSET_FILL),(U!==Se||Y!==me)&&(U=Se,Y=me,o.getReversed()&&(Se=-Se,me=-me),s.polygonOffset(Se,me))):A(s.POLYGON_OFFSET_FILL)}function pe(F){F?G(s.SCISSOR_TEST):A(s.SCISSOR_TEST)}function Ue(F){F===void 0&&(F=s.TEXTURE0+X-1),oe!==F&&(s.activeTexture(F),oe=F)}function Xe(F,Se,me){me===void 0&&(oe===null?me=s.TEXTURE0+X-1:me=oe);let ke=ue[me];ke===void 0&&(ke={type:void 0,texture:void 0},ue[me]=ke),(ke.type!==F||ke.texture!==Se)&&(oe!==me&&(s.activeTexture(me),oe=me),s.bindTexture(F,Se||W[F]),ke.type=F,ke.texture=Se)}function H(){const F=ue[oe];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function nt(){try{s.compressedTexImage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function ot(){try{s.texSubImage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function Re(){try{s.texSubImage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function St(){try{s.compressedTexSubImage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function Ye(){try{s.texStorage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function I(){try{s.texStorage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function T(){try{s.texImage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function re(){try{s.texImage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function Te(F){return h[F]!==void 0?h[F]:s.getParameter(F)}function be(F,Se){h[F]!==Se&&(s.pixelStorei(F,Se),h[F]=Se)}function Oe(F){j.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function Ce(F){he.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function xe(F,Se){let me=l.get(Se);me===void 0&&(me=new WeakMap,l.set(Se,me));let ke=me.get(F);ke===void 0&&(ke=s.getUniformBlockIndex(Se,F.name),s.uniformBlockBinding(Se,ke,ke),me.set(F,ke))}function Me(F,Se,me){const Ie=l.get(Se).get(F);c[Ie]!==me&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ie,me),c[Ie]=me)}function ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},oe=null,ue={},d={},c={},p=new WeakMap,g=[],_=null,f=!1,m=null,v=null,y=null,x=null,w=null,b=null,M=null,S=new qe(0,0,0),C=0,R=!1,D=null,L=null,z=null,U=null,Y=null,j.set(0,0,s.canvas.width,s.canvas.height),he.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:A,bindFramebuffer:O,drawBuffers:N,useProgram:K,setBlending:J,setMaterial:le,setFlipSided:q,setCullFace:ie,setLineWidth:ce,setPolygonOffset:Q,setScissorTest:pe,activeTexture:Ue,bindTexture:Xe,unbindTexture:H,compressedTexImage2D:ct,compressedTexImage3D:nt,texImage2D:T,texImage3D:re,pixelStorei:be,getParameter:Te,updateUBOMapping:xe,uniformBlockBinding:Me,texStorage2D:Ye,texStorage3D:I,texSubImage2D:ot,texSubImage3D:Re,compressedTexSubImage2D:St,compressedTexSubImage3D:Fe,scissor:Oe,viewport:Ce,reset:ye}}function CM(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,u=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,_=new FinalizationRegistry(I=>g.delete(I));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return f?new OffscreenCanvas(I,T):Wr("canvas")}function v(I,T,re){let Te=1;const be=Ye(I);if((be.width>re||be.height>re)&&(Te=re/Math.max(be.width,be.height)),Te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Oe=Math.floor(Te*be.width),Ce=Math.floor(Te*be.height);d===void 0&&(d=m(Oe,Ce));const xe=T?m(Oe,Ce):d;return xe.width=Oe,xe.height=Ce,xe.getContext("2d").drawImage(I,0,0,Oe,Ce),it("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+Oe+"x"+Ce+")."),xe}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),I;return I}function y(I){return I.generateMipmaps}function x(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,T,re,Te,be,Oe=!1){if(I!==null){if(s[I]!==void 0)return s[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ce;Te&&(Ce=e.get("EXT_texture_norm16"),Ce||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=T;if(T===s.RED&&(re===s.FLOAT&&(xe=s.R32F),re===s.HALF_FLOAT&&(xe=s.R16F),re===s.UNSIGNED_BYTE&&(xe=s.R8),re===s.UNSIGNED_SHORT&&Ce&&(xe=Ce.R16_EXT),re===s.SHORT&&Ce&&(xe=Ce.R16_SNORM_EXT)),T===s.RED_INTEGER&&(re===s.UNSIGNED_BYTE&&(xe=s.R8UI),re===s.UNSIGNED_SHORT&&(xe=s.R16UI),re===s.UNSIGNED_INT&&(xe=s.R32UI),re===s.BYTE&&(xe=s.R8I),re===s.SHORT&&(xe=s.R16I),re===s.INT&&(xe=s.R32I)),T===s.RG&&(re===s.FLOAT&&(xe=s.RG32F),re===s.HALF_FLOAT&&(xe=s.RG16F),re===s.UNSIGNED_BYTE&&(xe=s.RG8),re===s.UNSIGNED_SHORT&&Ce&&(xe=Ce.RG16_EXT),re===s.SHORT&&Ce&&(xe=Ce.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(re===s.UNSIGNED_BYTE&&(xe=s.RG8UI),re===s.UNSIGNED_SHORT&&(xe=s.RG16UI),re===s.UNSIGNED_INT&&(xe=s.RG32UI),re===s.BYTE&&(xe=s.RG8I),re===s.SHORT&&(xe=s.RG16I),re===s.INT&&(xe=s.RG32I)),T===s.RGB_INTEGER&&(re===s.UNSIGNED_BYTE&&(xe=s.RGB8UI),re===s.UNSIGNED_SHORT&&(xe=s.RGB16UI),re===s.UNSIGNED_INT&&(xe=s.RGB32UI),re===s.BYTE&&(xe=s.RGB8I),re===s.SHORT&&(xe=s.RGB16I),re===s.INT&&(xe=s.RGB32I)),T===s.RGBA_INTEGER&&(re===s.UNSIGNED_BYTE&&(xe=s.RGBA8UI),re===s.UNSIGNED_SHORT&&(xe=s.RGBA16UI),re===s.UNSIGNED_INT&&(xe=s.RGBA32UI),re===s.BYTE&&(xe=s.RGBA8I),re===s.SHORT&&(xe=s.RGBA16I),re===s.INT&&(xe=s.RGBA32I)),T===s.RGB&&(re===s.UNSIGNED_SHORT&&Ce&&(xe=Ce.RGB16_EXT),re===s.SHORT&&Ce&&(xe=Ce.RGB16_SNORM_EXT),re===s.UNSIGNED_INT_5_9_9_9_REV&&(xe=s.RGB9_E5),re===s.UNSIGNED_INT_10F_11F_11F_REV&&(xe=s.R11F_G11F_B10F)),T===s.RGBA){const Me=Oe?sa:Ct.getTransfer(be);re===s.FLOAT&&(xe=s.RGBA32F),re===s.HALF_FLOAT&&(xe=s.RGBA16F),re===s.UNSIGNED_BYTE&&(xe=Me===Bt?s.SRGB8_ALPHA8:s.RGBA8),re===s.UNSIGNED_SHORT&&Ce&&(xe=Ce.RGBA16_EXT),re===s.SHORT&&Ce&&(xe=Ce.RGBA16_SNORM_EXT),re===s.UNSIGNED_SHORT_4_4_4_4&&(xe=s.RGBA4),re===s.UNSIGNED_SHORT_5_5_5_1&&(xe=s.RGB5_A1)}return(xe===s.R16F||xe===s.R32F||xe===s.RG16F||xe===s.RG32F||xe===s.RGBA16F||xe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function M(I,T){let re;return I?T===null||T===hi||T===Ks?re=s.DEPTH24_STENCIL8:T===kn?re=s.DEPTH32F_STENCIL8:T===zr&&(re=s.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hi||T===Ks?re=s.DEPTH_COMPONENT24:T===kn?re=s.DEPTH_COMPONENT32F:T===zr&&(re=s.DEPTH_COMPONENT16),re}function S(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){const T=new WeakRef(I);n.get(I).__ref=T,g.add(T),_.register(I,T,T)}function R(I){const T=n.get(I).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function D(I){z(I.target)}function L(I){U(I.target)}function z(I){I.removeEventListener("dispose",D),R(I),X(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function U(I){I.removeEventListener("dispose",L),R(I),te(I)}function Y(){for(const I of g){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):z(T))}g.clear(),h.clear()}function X(I){const T=n.get(I);if(T.__webglInit===void 0)return;const re=I.source,Te=p.get(re);if(Te){const be=Te[T.__cacheKey];be.usedTimes--,be.usedTimes===0&&Z(I),Object.keys(Te).length===0&&p.delete(re)}n.remove(I)}function Z(I){const T=n.get(I);s.deleteTexture(T.__webglTexture);const re=I.source,Te=p.get(re);delete Te[T.__cacheKey],o.memory.textures--}function te(I){const T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const re=I.depthTexture;if(re&&re.renderTarget===I&&z(re),I.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(T.__webglFramebuffer[be]))for(let Oe=0;Oe<T.__webglFramebuffer[be].length;Oe++)s.deleteFramebuffer(T.__webglFramebuffer[be][Oe]);else s.deleteFramebuffer(T.__webglFramebuffer[be]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[be])}else{if(Array.isArray(T.__webglFramebuffer))for(let be=0;be<T.__webglFramebuffer.length;be++)s.deleteFramebuffer(T.__webglFramebuffer[be]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let be=0;be<T.__webglColorRenderbuffer.length;be++)T.__webglColorRenderbuffer[be]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[be]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Te=I.textures;for(let be=0,Oe=Te.length;be<Oe;be++){const Ce=n.get(Te[be]);Ce.__webglTexture&&(s.deleteTexture(Ce.__webglTexture),o.memory.textures--),n.remove(Te[be])}n.remove(I)}let ee=0;function oe(){ee=0}function ue(){return ee}function de(I){ee=I}function ge(){const I=ee;return I>=i.maxTextures&&it("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),ee+=1,I}function j(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function he(I,T){const re=n.get(I);if(I.isVideoTexture&&St(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&re.__version!==I.version){const Te=I.image;if(Te===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{le(re,I,T);return}}else I.isExternalTexture&&(re.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,re.__webglTexture,s.TEXTURE0+T)}function B(I,T){const re=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){le(re,I,T);return}else I.isExternalTexture&&(re.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,re.__webglTexture,s.TEXTURE0+T)}function W(I,T){const re=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){le(re,I,T);return}t.bindTexture(s.TEXTURE_3D,re.__webglTexture,s.TEXTURE0+T)}function G(I,T){const re=n.get(I);if(I.version>0&&re.__version!==I.version){q(re,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture,s.TEXTURE0+T)}const A={[Qn]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[Qo]:s.MIRRORED_REPEAT},O={[tn]:s.NEAREST,[Ad]:s.NEAREST_MIPMAP_NEAREST,[Er]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Wo]:s.LINEAR_MIPMAP_NEAREST,[Kn]:s.LINEAR_MIPMAP_LINEAR},N={[Ep]:s.NEVER,[Bd]:s.ALWAYS,[Ap]:s.LESS,[Fd]:s.LEQUAL,[Rp]:s.EQUAL,[Od]:s.GEQUAL,[Cp]:s.GREATER,[Pp]:s.NOTEQUAL};function K(I,T){if(T.type===kn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===Wo||T.magFilter===Er||T.magFilter===Kn||T.minFilter===cn||T.minFilter===Wo||T.minFilter===Er||T.minFilter===Kn)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,A[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,A[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,A[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,O[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,O[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,N[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==Er&&T.minFilter!==Kn||T.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ne(I,T){let re=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",D),C(T));const Te=T.source;let be=p.get(Te);be===void 0&&(be={},p.set(Te,be));const Oe=j(T);if(Oe!==I.__cacheKey){be[Oe]===void 0&&(be[Oe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,re=!0),be[Oe].usedTimes++;const Ce=be[I.__cacheKey];Ce!==void 0&&(be[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&Z(T)),I.__cacheKey=Oe,I.__webglTexture=be[Oe].texture}return re}function V(I,T,re){return Math.floor(Math.floor(I/re)/T)}function J(I,T,re,Te){const Oe=I.updateRanges;if(Oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,re,Te,T.data);else{Oe.sort((F,Se)=>F.start-Se.start);let Ce=0;for(let F=1;F<Oe.length;F++){const Se=Oe[Ce],me=Oe[F],ke=Se.start+Se.count,Ie=V(me.start,T.width,4),De=V(Se.start,T.width,4);me.start<=ke+1&&Ie===De&&V(me.start+me.count-1,T.width,4)===Ie?Se.count=Math.max(Se.count,me.start+me.count-Se.start):(++Ce,Oe[Ce]=me)}Oe.length=Ce+1;const xe=t.getParameter(s.UNPACK_ROW_LENGTH),Me=t.getParameter(s.UNPACK_SKIP_PIXELS),ye=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let F=0,Se=Oe.length;F<Se;F++){const me=Oe[F],ke=Math.floor(me.start/4),Ie=Math.ceil(me.count/4),De=ke%T.width,Qe=Math.floor(ke/T.width),lt=Ie,Pe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,De),t.pixelStorei(s.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(s.TEXTURE_2D,0,De,Qe,lt,Pe,re,Te,T.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,xe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function le(I,T,re){let Te=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Te=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Te=s.TEXTURE_3D);const be=ne(I,T),Oe=T.source;t.bindTexture(Te,I.__webglTexture,s.TEXTURE0+re);const Ce=n.get(Oe);if(Oe.version!==Ce.__version||be===!0){if(t.activeTexture(s.TEXTURE0+re),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Pe=Ct.getPrimaries(Ct.workingColorSpace),et=T.colorSpace===Vi?null:Ct.getPrimaries(T.colorSpace),st=T.colorSpace===Vi||Pe===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Me=v(T.image,!1,i.maxTextureSize);Me=Fe(T,Me);const ye=r.convert(T.format,T.colorSpace),F=r.convert(T.type);let Se=b(T.internalFormat,ye,F,T.normalized,T.colorSpace,T.isVideoTexture);K(Te,T);let me;const ke=T.mipmaps,Ie=T.isVideoTexture!==!0,De=Ce.__version===void 0||be===!0,Qe=Oe.dataReady,lt=S(T,Me);if(T.isDepthTexture)Se=M(T.format===Wi,T.type),De&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,Se,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,Se,Me.width,Me.height,0,ye,F,null));else if(T.isDataTexture)if(ke.length>0){Ie&&De&&t.texStorage2D(s.TEXTURE_2D,lt,Se,ke[0].width,ke[0].height);for(let Pe=0,et=ke.length;Pe<et;Pe++)me=ke[Pe],Ie?Qe&&t.texSubImage2D(s.TEXTURE_2D,Pe,0,0,me.width,me.height,ye,F,me.data):t.texImage2D(s.TEXTURE_2D,Pe,Se,me.width,me.height,0,ye,F,me.data);T.generateMipmaps=!1}else Ie?(De&&t.texStorage2D(s.TEXTURE_2D,lt,Se,Me.width,Me.height),Qe&&J(T,Me,ye,F)):t.texImage2D(s.TEXTURE_2D,0,Se,Me.width,Me.height,0,ye,F,Me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ie&&De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Se,ke[0].width,ke[0].height,Me.depth);for(let Pe=0,et=ke.length;Pe<et;Pe++)if(me=ke[Pe],T.format!==Zn)if(ye!==null)if(Ie){if(Qe)if(T.layerUpdates.size>0){const st=vh(me.width,me.height,T.format,T.type);for(const He of T.layerUpdates){const ft=me.data.subarray(He*st/me.data.BYTES_PER_ELEMENT,(He+1)*st/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Pe,0,0,He,me.width,me.height,1,ye,ft)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Pe,0,0,0,me.width,me.height,Me.depth,ye,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Pe,Se,me.width,me.height,Me.depth,0,me.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Qe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Pe,0,0,0,me.width,me.height,Me.depth,ye,F,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Pe,Se,me.width,me.height,Me.depth,0,ye,F,me.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ie&&De&&t.texStorage2D(s.TEXTURE_2D,lt,Se,ke[0].width,ke[0].height);for(let Pe=0,et=ke.length;Pe<et;Pe++)me=ke[Pe],T.format!==Zn?ye!==null?Ie?Qe&&t.compressedTexSubImage2D(s.TEXTURE_2D,Pe,0,0,me.width,me.height,ye,me.data):t.compressedTexImage2D(s.TEXTURE_2D,Pe,Se,me.width,me.height,0,me.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Qe&&t.texSubImage2D(s.TEXTURE_2D,Pe,0,0,me.width,me.height,ye,F,me.data):t.texImage2D(s.TEXTURE_2D,Pe,Se,me.width,me.height,0,ye,F,me.data)}else if(T.isDataArrayTexture)if(Ie){if(De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Se,Me.width,Me.height,Me.depth),Qe)if(T.layerUpdates.size>0){const Pe=vh(Me.width,Me.height,T.format,T.type);for(const et of T.layerUpdates){const st=Me.data.subarray(et*Pe/Me.data.BYTES_PER_ELEMENT,(et+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,Me.width,Me.height,1,ye,F,st)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,ye,F,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,Me.width,Me.height,Me.depth,0,ye,F,Me.data);else if(T.isData3DTexture)Ie?(De&&t.texStorage3D(s.TEXTURE_3D,lt,Se,Me.width,Me.height,Me.depth),Qe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,ye,F,Me.data)):t.texImage3D(s.TEXTURE_3D,0,Se,Me.width,Me.height,Me.depth,0,ye,F,Me.data);else if(T.isFramebufferTexture){if(De)if(Ie)t.texStorage2D(s.TEXTURE_2D,lt,Se,Me.width,Me.height);else{let Pe=Me.width,et=Me.height;for(let st=0;st<lt;st++)t.texImage2D(s.TEXTURE_2D,st,Se,Pe,et,0,ye,F,null),Pe>>=1,et>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const Pe=s.canvas;if(Pe.hasAttribute("layoutsubtree")||Pe.setAttribute("layoutsubtree","true"),Me.parentNode!==Pe){Pe.appendChild(Me),h.add(T),Pe.onpaint=et=>{const st=et.changedElements;for(const He of h)st.includes(He.image)&&(He.needsUpdate=!0)},Pe.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Me);else{const st=s.RGBA,He=s.RGBA,ft=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,st,He,ft,Me)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Ie&&De){const Pe=Ye(ke[0]);t.texStorage2D(s.TEXTURE_2D,lt,Se,Pe.width,Pe.height)}for(let Pe=0,et=ke.length;Pe<et;Pe++)me=ke[Pe],Ie?Qe&&t.texSubImage2D(s.TEXTURE_2D,Pe,0,0,ye,F,me):t.texImage2D(s.TEXTURE_2D,Pe,Se,ye,F,me);T.generateMipmaps=!1}else if(Ie){if(De){const Pe=Ye(Me);t.texStorage2D(s.TEXTURE_2D,lt,Se,Pe.width,Pe.height)}Qe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,F,Me)}else t.texImage2D(s.TEXTURE_2D,0,Se,ye,F,Me);y(T)&&T.mipmapsAutoUpdate===!0&&x(Te),Ce.__version=Oe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function q(I,T,re){if(T.image.length!==6)return;const Te=ne(I,T),be=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+re);const Oe=n.get(be);if(be.version!==Oe.__version||Te===!0){t.activeTexture(s.TEXTURE0+re);const Ce=Ct.getPrimaries(Ct.workingColorSpace),xe=T.colorSpace===Vi?null:Ct.getPrimaries(T.colorSpace),Me=T.colorSpace===Vi||Ce===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const ye=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,Se=[];for(let He=0;He<6;He++)!ye&&!F?Se[He]=v(T.image[He],!0,i.maxCubemapSize):Se[He]=F?T.image[He].image:T.image[He],Se[He]=Fe(T,Se[He]);const me=Se[0],ke=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type);let De=b(T.internalFormat,ke,Ie,T.normalized,T.colorSpace);const Qe=T.isVideoTexture!==!0,lt=Oe.__version===void 0||Te===!0,Pe=be.dataReady;let et=S(T,me);K(s.TEXTURE_CUBE_MAP,T);let st;if(T.isDepthTexture){if(De=M(T.format===Wi,T.type),lt)if(Qe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,De,me.width,me.height);else for(let He=0;He<6;He++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,De,me.width,me.height,0,ke,Ie,null)}else if(ye){Qe&&lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,et,De,me.width,me.height);for(let He=0;He<6;He++){st=Se[He].mipmaps;for(let ft=0;ft<st.length;ft++){const Yt=st[ft];T.format!==Zn?ke!==null?Qe?Pe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft,0,0,Yt.width,Yt.height,ke,Yt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft,De,Yt.width,Yt.height,0,Yt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft,0,0,Yt.width,Yt.height,ke,Ie,Yt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft,De,Yt.width,Yt.height,0,ke,Ie,Yt.data)}}}else{if(st=T.mipmaps,Qe&&lt){st.length>0&&et++;const He=Ye(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,et,De,He.width,He.height)}for(let He=0;He<6;He++)if(F){Qe?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Se[He].width,Se[He].height,ke,Ie,Se[He].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,De,Se[He].width,Se[He].height,0,ke,Ie,Se[He].data);for(let ft=0;ft<st.length;ft++){const Nn=st[ft].image[He].image;Qe?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft+1,0,0,Nn.width,Nn.height,ke,Ie,Nn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft+1,De,Nn.width,Nn.height,0,ke,Ie,Nn.data)}}else{Qe?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ke,Ie,Se[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,De,ke,Ie,Se[He]);for(let ft=0;ft<st.length;ft++){const Yt=st[ft];Qe?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft+1,0,0,ke,Ie,Yt.image[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft+1,De,ke,Ie,Yt.image[He])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),Oe.__version=be.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ie(I,T,re,Te,be,Oe){const Ce=r.convert(re.format,re.colorSpace),xe=r.convert(re.type),Me=b(re.internalFormat,Ce,xe,re.normalized,re.colorSpace),ye=n.get(T),F=n.get(re);if(F.__renderTarget=T,!ye.__hasExternalTextures){const Se=Math.max(1,T.width>>Oe),me=Math.max(1,T.height>>Oe);be===s.TEXTURE_3D||be===s.TEXTURE_2D_ARRAY?t.texImage3D(be,Oe,Me,Se,me,T.depth,0,Ce,xe,null):t.texImage2D(be,Oe,Me,Se,me,0,Ce,xe,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Re(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,be,F.__webglTexture,0,ot(T)):(be===s.TEXTURE_2D||be>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Te,be,F.__webglTexture,Oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(I,T,re){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){const Te=T.depthTexture,be=Te&&Te.isDepthTexture?Te.type:null,Oe=M(T.stencilBuffer,be),Ce=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Re(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(T),Oe,T.width,T.height):re?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(T),Oe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Oe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,I)}else{const Te=T.textures;for(let be=0;be<Te.length;be++){const Oe=Te[be],Ce=r.convert(Oe.format,Oe.colorSpace),xe=r.convert(Oe.type),Me=b(Oe.internalFormat,Ce,xe,Oe.normalized,Oe.colorSpace);Re(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(T),Me,T.width,T.height):re?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(T),Me,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Me,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Q(I,T,re){const Te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const be=n.get(T.depthTexture);be.__renderTarget=T;const Oe=Te?T.depthTexture.image[0]:T.depthTexture.image;(!be.__webglTexture||Oe.width!==T.width||Oe.height!==T.height)&&(Oe.width=T.width,Oe.height=T.height,T.depthTexture.needsUpdate=!0),Te?G(T.depthTexture,0):he(T.depthTexture,0);const Ce=be.__webglTexture,xe=ot(T),Me=Te?s.TEXTURE_CUBE_MAP_POSITIVE_X+re:s.TEXTURE_2D,ye=T.depthTexture.format===Wi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===qi)Re(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,Me,Ce,0,xe):s.framebufferTexture2D(s.FRAMEBUFFER,ye,Me,Ce,0);else if(T.depthTexture.format===Wi)Re(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,Me,Ce,0,xe):s.framebufferTexture2D(s.FRAMEBUFFER,ye,Me,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(I){const T=n.get(I),re=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const Te=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Te){const be=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Te.removeEventListener("dispose",be)};Te.addEventListener("dispose",be),T.__depthDisposeCallback=be}T.__boundDepthTexture=Te}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(re)for(let Te=0;Te<6;Te++)Q(T.__webglFramebuffer[Te],I,Te);else I.texture.mipmaps.length>0?Q(T.__webglFramebuffer[0],I,0):Q(T.__webglFramebuffer,I,0);else if(re){T.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Te]),T.__webglDepthbuffer[Te]===void 0)T.__webglDepthbuffer[Te]=s.createRenderbuffer(),ce(T.__webglDepthbuffer[Te],I,!1);else{const be=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=T.__webglDepthbuffer[Te];s.bindRenderbuffer(s.RENDERBUFFER,Oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,Oe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ce(T.__webglDepthbuffer,I,!1);else{const be=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,Oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(I,T,re){const Te=n.get(I);T!==void 0&&ie(Te.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),re!==void 0&&pe(I)}function Xe(I){const T=I.texture,re=n.get(I),Te=n.get(T);I.addEventListener("dispose",L),C(I);const be=I.textures,Oe=I.isWebGLCubeRenderTarget===!0,Ce=be.length>1;if(Ce||(Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture()),Te.__version=T.version,o.memory.textures++),Oe){re.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(T.mipmaps.length>0){re.__webglFramebuffer[xe]=[];for(let Me=0;Me<T.mipmaps.length;Me++)re.__webglFramebuffer[xe][Me]=s.createFramebuffer()}else re.__webglFramebuffer[xe]=s.createFramebuffer()}else{if(T.mipmaps.length>0){re.__webglFramebuffer=[];for(let xe=0;xe<T.mipmaps.length;xe++)re.__webglFramebuffer[xe]=s.createFramebuffer()}else re.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let xe=0,Me=be.length;xe<Me;xe++){const ye=n.get(be[xe]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Re(I)===!1){re.__webglMultisampledFramebuffer=s.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let xe=0;xe<be.length;xe++){const Me=be[xe];re.__webglColorRenderbuffer[xe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,re.__webglColorRenderbuffer[xe]);const ye=r.convert(Me.format,Me.colorSpace),F=r.convert(Me.type),Se=b(Me.internalFormat,ye,F,Me.normalized,Me.colorSpace,I.isXRRenderTarget===!0),me=ot(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,me,Se,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,re.__webglColorRenderbuffer[xe])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(re.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(re.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Oe){t.bindTexture(s.TEXTURE_CUBE_MAP,Te.__webglTexture),K(s.TEXTURE_CUBE_MAP,T);for(let xe=0;xe<6;xe++)if(T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)ie(re.__webglFramebuffer[xe][Me],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Me);else ie(re.__webglFramebuffer[xe],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);y(T)?x(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let xe=0,Me=be.length;xe<Me;xe++){const ye=be[xe],F=n.get(ye);let Se=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,F.__webglTexture),K(Se,ye),ie(re.__webglFramebuffer,I,ye,s.COLOR_ATTACHMENT0+xe,Se,0),y(ye)&&x(Se)}t.unbindTexture()}else{let xe=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(xe,Te.__webglTexture),K(xe,T),T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)ie(re.__webglFramebuffer[Me],I,T,s.COLOR_ATTACHMENT0,xe,Me);else ie(re.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,xe,0);y(T)?x(xe):T.mipmaps.length>0&&s.texParameteri(xe,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&pe(I)}function H(I){const T=I.textures;for(let re=0,Te=T.length;re<Te;re++){const be=T[re];if(y(be)&&be.mipmapsAutoUpdate===!0){const Oe=w(I),Ce=n.get(be).__webglTexture;t.bindTexture(Oe,Ce),x(Oe),t.unbindTexture()}}}const ct=[];function nt(I){if(I.samples>0){if(Re(I)===!1){const T=I.textures,re=I.width,Te=I.height;let be=s.COLOR_BUFFER_BIT;const Oe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(I),xe=T.length>1;if(xe)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(be|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(be|=s.STENCIL_BUFFER_BIT)),xe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[ye]);const F=n.get(T[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,re,Te,0,0,re,Te,be,s.NEAREST),c===!0&&(ct.length=0,ct.push(s.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ct.push(Oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xe)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[ye]);const F=n.get(T[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,F,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){const T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ot(I){return Math.min(i.maxSamples,I.samples)}function Re(I){const T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(I){const T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Fe(I,T){const re=I.colorSpace,Te=I.format,be=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||re!==In&&re!==Vi&&(Ct.getTransfer(re)===Bt?(Te!==Zn||be!==Ln)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",re)),T}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=oe,this.getTextureUnits=ue,this.setTextureUnits=de,this.setTexture2D=he,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Ue,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Re,this.dispose=Y}function PM(s,e){function t(n,i=Vi){let r;const o=Ct.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===Ul)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rd)return s.BYTE;if(n===Cd)return s.SHORT;if(n===zr)return s.UNSIGNED_SHORT;if(n===Dl)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===kn)return s.FLOAT;if(n===di)return s.HALF_FLOAT;if(n===Id)return s.ALPHA;if(n===Nd)return s.RGB;if(n===Zn)return s.RGBA;if(n===qi)return s.DEPTH_COMPONENT;if(n===Wi)return s.DEPTH_STENCIL;if(n===Ol)return s.RED;if(n===Bl)return s.RED_INTEGER;if(n===as)return s.RG;if(n===kl)return s.RG_INTEGER;if(n===zl)return s.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===$o)if(o===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===zc||n===Hc||n===Gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===ea||n===$c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Wc)return o===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qc)return r.COMPRESSED_R11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kc||n===Zc||n===Jc||n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===ul||n===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return o===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===fl||n===ta||n===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IM=`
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

}`;class NM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ef(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $i({vertexShader:LM,fragmentShader:IM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DM extends Zi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",f=new NM,m={},v=t.getContextAttributes();let y=null,x=null;const w=[],b=[],M=new Ae;let S=null,C=null;const R=new yn;R.viewport=new Ht;const D=new yn;D.viewport=new Ht;const L=[R,D],z=new Nm;let U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=w[j];return he===void 0&&(he=new ka,w[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=w[j];return he===void 0&&(he=new ka,w[j]=he),he.getGripSpace()},this.getHand=function(j){let he=w[j];return he===void 0&&(he=new ka,w[j]=he),he.getHandSpace()};function X(j){const he=b.indexOf(j.inputSource);if(he===-1)return;const B=w[he];B!==void 0&&(B.update(j.inputSource,j.frame,l||o),B.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",te);for(let j=0;j<w.length;j++){const he=b[j];he!==null&&(b[j]=null,w[j].disconnect(he))}U=null,Y=null,f.reset();for(const j in m)delete m[j];if(e.setRenderTarget(y),p=null,d=null,h=null,i=null,x=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),C!==null){const j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,W=null,G=null;v.depth&&(G=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=v.stencil?Wi:qi,W=v.stencil?Ks:hi);const A={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(A),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ui(d.textureWidth,d.textureHeight,{format:Zn,type:Ln,depthTexture:new Js(d.textureWidth,d.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const B={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,B),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ui(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function te(j){for(let he=0;he<j.removed.length;he++){const B=j.removed[he],W=b.indexOf(B);W>=0&&(b[W]=null,w[W].disconnect(B))}for(let he=0;he<j.added.length;he++){const B=j.added[he];let W=b.indexOf(B);if(W===-1){for(let A=0;A<w.length;A++)if(A>=b.length){b.push(B),W=A;break}else if(b[A]===null){b[A]=B,W=A;break}if(W===-1)break}const G=w[W];G&&G.connect(B)}}function ee(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let he=j.near,B=j.far;f.texture!==null&&(f.depthNear>0&&(he=f.depthNear),f.depthFar>0&&(B=f.depthFar)),z.near=D.near=R.near=he,z.far=D.far=R.far=B,(U!==z.near||Y!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),U=z.near,Y=z.far),z.layers.mask=j.layers.mask|6,R.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;const W=j.parent,G=z.cameras;ee(z,W);for(let A=0;A<G.length;A++)ee(G[A],W);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),oe(j,z,W)};function oe(j,he,B){B===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(B.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Zs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(z)},this.getCameraTexture=function(j){return m[j]};let ue=null;function de(j,he){if(u=he.getViewerPose(l||o),g=he,u!==null){const B=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let W=!1;B.length!==z.cameras.length&&(z.cameras.length=0,W=!0);for(let N=0;N<B.length;N++){const K=B[N];let ne=null;if(p!==null)ne=p.getViewport(K);else{const J=h.getViewSubImage(d,K);ne=J.viewport,N===0&&(e.setRenderTargetTextures(x,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(x))}let V=L[N];V===void 0&&(V=new yn,V.layers.enable(N),V.viewport=new Ht,L[N]=V),V.matrix.fromArray(K.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(K.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(ne.x,ne.y,ne.width,ne.height),N===0&&(z.matrix.copy(V.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),W===!0&&z.cameras.push(V)}const G=i.enabledFeatures;if(G&&G.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const N=h.getDepthInformation(B[0]);N&&N.isValid&&N.texture&&f.init(N,i.renderState)}if(G&&G.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let N=0;N<B.length;N++){const K=B[N].camera;if(K){let ne=m[K];ne||(ne=new ef,m[K]=ne);const V=h.getCameraImage(K);ne.sourceTexture=V}}}}for(let B=0;B<w.length;B++){const W=b[B],G=w[B];W!==null&&G!==void 0&&G.update(W,he,l||o)}ue&&ue(j,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}const ge=new gf;ge.setAnimationLoop(de),this.setAnimationLoop=function(j){ue=j},this.dispose=function(){}}}const UM=new mt,Ef=new _t;Ef.set(-1,0,0,0,1,0,0,0,1);function FM(s,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,uf(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,v,y,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),h(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,x)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,v,y):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===wn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===wn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,x=v.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ef),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,v,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=y*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function OM(s,e,t,n){let i={},r={};function o(v,y){const x=y.program;n.uniformBlockBinding(v,x,i[v.id])}function a(v,y){let x=i[v.id];x===void 0&&(g(v),x=c(v),i[v.id]=x,v.addEventListener("dispose",f));const w=y.program;n.updateUBOMapping(v,w);const b=e.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){const y=s.createBuffer(),x=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,x,w),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(v){const y=i[v.id],x=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,M=x.length;b<M;b++){const S=x[b];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)u(S[C],b,C,w);else u(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,y,x,w){if(d(v,y,x,w)===!0){const b=v.__offset,M=v.value;if(Array.isArray(M)){let S=0;for(let C=0;C<M.length;C++){const R=M[C],D=_(R,!0);h(R,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function h(v,y,x){typeof v=="number"||typeof v=="boolean"?y[x]=v:v.isMatrix3?(y[x]=v.elements[0],y[x+1]=v.elements[1],y[x+2]=v.elements[2],y[x+3]=0,y[x+4]=v.elements[3],y[x+5]=v.elements[4],y[x+6]=v.elements[5],y[x+7]=0,y[x+8]=v.elements[6],y[x+9]=v.elements[7],y[x+10]=v.elements[8],y[x+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-x),x):v.toArray(y,x)}function d(v,y,x,w){const b=v.value,M=y+"_"+x;if(Array.isArray(b)){w[M]===void 0&&(w[M]=[]);const S=w[M];let C=!1;for(let R=0;R<b.length;R++)p(b[R],S,R)===!0&&(C=!0);return C}return p(b,w,M)}function p(v,y,x){if(y[x]===void 0)return typeof v=="number"||typeof v=="boolean"?y[x]=v:ArrayBuffer.isView(v)?y[x]=v.slice():y[x]=v.clone(),!0;{const w=y[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){const y=v.uniforms;let x=0;const w=16;for(let M=0,S=y.length;M<S;M++){const C=Array.isArray(y[M])?y[M]:[y[M]];for(let R=0,D=C.length;R<D;R++){const L=C[R],z=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(y[M])||Array.isArray(L.value);let Y=x;for(let Z=0,te=z.length;Z<te;Z++){const ee=z[Z],oe=_(ee,U),ue=x%w,de=ue%oe.boundary,ge=ue+de;x+=de,ge!==0&&w-ge<oe.storage&&(x+=w-ge),Z===0&&(Y=x),x+=oe.storage}const X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((x-Y)/Float32Array.BYTES_PER_ELEMENT),L.__offset=Y}}const b=x%w;return b>0&&(x+=w-b),v.__size=x,v.__cache={},this}function _(v,y){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):it("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function f(v){const y=v.target;y.removeEventListener("dispose",f),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:m}}const BM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ri=null;function kM(){return ri===null&&(ri=new $l(BM,16,16,as,di),ri.name="DFG_LUT",ri.minFilter=cn,ri.magFilter=cn,ri.wrapS=ci,ri.wrapT=ci,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}class zM{constructor(e={}){const{canvas:t=Np(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ln}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const _=p,f=new Set([zl,kl,Bl]),m=new Set([Ln,hi,zr,Ks,Ul,Fl]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,b=null;const M=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,L=null,z=null,U=null,Y=null;this._outputColorSpace=kt;let X=0,Z=0,te=null,ee=-1,oe=null;const ue=new Ht,de=new Ht;let ge=null;const j=new qe(0);let he=0,B=t.width,W=t.height,G=1,A=null,O=null;const N=new Ht(0,0,B,W),K=new Ht(0,0,B,W);let ne=!1;const V=new qr,J=new Zl;let le=!1,q=!1;const ie=new mt,ce=new P,Q=new Ht,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function Xe(){return te===null?G:1}let H=n;function ct(E,$){return t.getContext(E,$)}let nt,ot,Re,St,Fe,Ye,I,T,re,Te,be,Oe,Ce,xe,Me,ye,F,Se,me,ke,Ie,De,Qe;try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ll}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",He,!1),H===null){const $="webgl2";if(H=ct($,E),H===null)throw ct($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(E){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",He,!1),ht("WebGLRenderer: "+E.message),E}function lt(){nt=new Vx(H),nt.init(),Ie=new PM(H,nt),ot=new Ix(H,nt,e,Ie),Re=new RM(H,nt),ot.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),z=H.createFramebuffer(),U=H.createFramebuffer(),Y=H.createFramebuffer(),St=new qx(H),Fe=new pM,Ye=new CM(H,nt,Re,Fe,ot,Ie,St),I=new Gx(R),T=new $m(H),De=new Px(H,T),re=new Wx(H,T,St,De),Te=new $x(H,re,T,De,St),Se=new Yx(H,ot,Ye),Me=new Nx(Fe),be=new fM(R,I,nt,ot,De,Me),Oe=new FM(R,Fe),Ce=new gM,xe=new SM(nt),F=new Cx(R,I,Re,Te,g,c),ye=new AM(R,Te,ot),Qe=new OM(H,St,ot,Re),me=new Lx(H,nt,St),ke=new Xx(H,nt,St),St.programs=be.programs,R.capabilities=ot,R.extensions=nt,R.properties=Fe,R.renderLists=Ce,R.shadowMap=ye,R.state=Re,R.info=St}_!==Ln&&(C=new Zx(_,t.width,t.height,a,i,r));const Pe=new DM(R,H);this.xr=Pe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(B,W,!1))},this.getSize=function(E){return E.set(B,W)},this.setSize=function(E,$,fe=!0){if(Pe.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,W=$,t.width=Math.floor(E*G),t.height=Math.floor($*G),fe===!0&&(t.style.width=E+"px",t.style.height=$+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,$)},this.getDrawingBufferSize=function(E){return E.set(B*G,W*G).floor()},this.setDrawingBufferSize=function(E,$,fe){B=E,W=$,G=fe,t.width=Math.floor(E*fe),t.height=Math.floor($*fe),this.setViewport(0,0,E,$)},this.setEffects=function(E){if(_===Ln){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let $=0;$<E.length;$++)if(E[$].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ue)},this.getViewport=function(E){return E.copy(N)},this.setViewport=function(E,$,fe,ae){E.isVector4?N.set(E.x,E.y,E.z,E.w):N.set(E,$,fe,ae),Re.viewport(ue.copy(N).multiplyScalar(Xe()).round())},this.getScissor=function(E){return E.copy(K)},this.setScissor=function(E,$,fe,ae){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,$,fe,ae),Re.scissor(de.copy(K).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){Re.setScissorTest(ne=E)},this.setOpaqueSort=function(E){A=E},this.setTransparentSort=function(E){O=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,$=!0,fe=!0){let ae=0;if(E){let se=!1;if(te!==null){const Be=te.texture.format;se=f.has(Be)}if(se){const Be=te.texture.type,$e=m.has(Be),ze=F.getClearColor(),Ge=F.getClearAlpha(),Je=ze.r,at=ze.g,bt=ze.b;$e?(v[0]=Je,v[1]=at,v[2]=bt,v[3]=Ge,H.clearBufferuiv(H.COLOR,0,v)):(y[0]=Je,y[1]=at,y[2]=bt,y[3]=Ge,H.clearBufferiv(H.COLOR,0,y))}else ae|=H.COLOR_BUFFER_BIT}$&&(ae|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ae|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&H.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",He,!1),F.dispose(),Ce.dispose(),xe.dispose(),Ye.dispose(),Fe.dispose(),I.dispose(),Te.dispose(),re.dispose(),De.dispose(),Qe.dispose(),be.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",_i),Pe.removeEventListener("sessionend",Ji),Xn.stop()};function et(E){E.preventDefault(),ra("WebGLRenderer: Context Lost."),D=!0}function st(){ra("WebGLRenderer: Context Restored."),D=!1;const E=St.autoReset,$=ye.enabled,fe=ye.autoUpdate,ae=ye.needsUpdate,se=ye.type;lt(),St.autoReset=E,ye.enabled=$,ye.autoUpdate=fe,ye.needsUpdate=ae,ye.type=se}function He(E){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){const $=E.target;$.removeEventListener("dispose",ft),Yt($)}function Yt(E){Nn(E),Fe.remove(E)}function Nn(E){const $=Fe.get(E).programs;$!==void 0&&($.forEach(function(fe){be.releaseProgram(fe)}),E.isShaderMaterial&&be.releaseShaderCache(E))}this.renderBufferDirect=function(E,$,fe,ae,se,Be){$===null&&($=pe);const $e=se.isMesh&&se.matrixWorld.determinantAffine()<0,ze=ps(E,$,fe,ae,se);Re.setMaterial(ae,$e);let Ge=fe.index,Je=1;if(ae.wireframe===!0){if(Ge=re.getWireframeAttribute(fe),Ge===void 0)return;Je=2}const at=fe.drawRange,bt=fe.attributes.position;let Ze=at.start*Je,dt=(at.start+at.count)*Je;Be!==null&&(Ze=Math.max(Ze,Be.start*Je),dt=Math.min(dt,(Be.start+Be.count)*Je)),Ge!==null?(Ze=Math.max(Ze,0),dt=Math.min(dt,Ge.count)):bt!=null&&(Ze=Math.max(Ze,0),dt=Math.min(dt,bt.count));const Tt=dt-Ze;if(Tt<0||Tt===1/0)return;De.setup(se,ae,ze,fe,Ge);let Pt,Nt=me;if(Ge!==null&&(Pt=T.get(Ge),Nt=ke,Nt.setIndex(Pt)),se.isMesh)ae.wireframe===!0?(Re.setLineWidth(ae.wireframeLinewidth*Xe()),Nt.setMode(H.LINES)):Nt.setMode(H.TRIANGLES);else if(se.isLine){let jt=ae.linewidth;jt===void 0&&(jt=1),Re.setLineWidth(jt*Xe()),se.isLineSegments?Nt.setMode(H.LINES):se.isLineLoop?Nt.setMode(H.LINE_LOOP):Nt.setMode(H.LINE_STRIP)}else se.isPoints?Nt.setMode(H.POINTS):se.isSprite&&Nt.setMode(H.TRIANGLES);if(se.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{const jt=se._multiDrawStarts,je=se._multiDrawCounts,$t=se._multiDrawCount,vt=Ge?T.get(Ge).bytesPerElement:1,_n=Fe.get(ae).currentProgram.getUniforms();for(let Dt=0;Dt<$t;Dt++)_n.setValue(H,"_gl_DrawID",Dt),Nt.render(jt[Dt]/vt,je[Dt])}else if(se.isInstancedMesh)Nt.renderInstances(Ze,Tt,se.count);else if(fe.isInstancedBufferGeometry){const jt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,je=Math.min(fe.instanceCount,jt);Nt.renderInstances(Ze,Tt,je)}else Nt.render(Ze,Tt)};function mi(E,$,fe,ae){L!==null&&E.isNodeMaterial&&L.setObject(ae,E),le===!0&&Me.setState(E,fe,!1),E.transparent===!0&&E.side===On&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,ni(E,$,ae),E.side=Xi,E.needsUpdate=!0,ni(E,$,ae),E.side=On):ni(E,$,ae)}this.compile=function(E,$,fe=null){fe===null&&(fe=E),L!==null&&L.renderStart(E,$,fe),b=xe.get(fe),b.init($),S.push(b),fe.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),E!==fe&&E.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),q=this.localClippingEnabled,le=Me.init(this.clippingPlanes,q),le===!0&&Me.setGlobalState(this.clippingPlanes,$),L!==null&&ye.render(b.state.shadowsArray,fe,$);const ae=new Set;return E.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;const Be=se.material;if(Be)if(Array.isArray(Be))for(let $e=0;$e<Be.length;$e++){const ze=Be[$e];mi(ze,fe,$,se),ae.add(ze)}else mi(Be,fe,$,se),ae.add(Be)}),b=S.pop(),L!==null&&L.renderEnd(),ae},this.compileAsync=function(E,$,fe=null){const ae=this.compile(E,$,fe);return new Promise(se=>{function Be(){if(ae.forEach(function($e){const Ge=Fe.get($e).currentProgram;(Ge===void 0||Ge.isReady())&&ae.delete($e)}),ae.size===0){se(E);return}setTimeout(Be,10)}nt.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let gi=null;function hs(E){gi&&gi(E)}function _i(){Xn.stop()}function Ji(){Xn.start()}const Xn=new gf;Xn.setAnimationLoop(hs),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(E){gi=E,Pe.setAnimationLoop(E),E===null?Xn.stop():Xn.start()},Pe.addEventListener("sessionstart",_i),Pe.addEventListener("sessionend",Ji),this.render=function(E,$){if($!==void 0&&$.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(E,$);const fe=Pe.enabled===!0&&Pe.isPresenting===!0,ae=C!==null&&(te===null||fe)&&C.begin(R,te);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera($),$=Pe.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,$,te),b=xe.get(E,S.length),b.init($),b.state.textureUnits=Ye.getTextureUnits(),S.push(b),ie.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?J.setFromArrayCamera($):V.setFromProjectionMatrix(ie,Jn,$.reversedDepth),q=this.localClippingEnabled,le=Me.init(this.clippingPlanes,q),w=Ce.get(E,M.length),w.init(),M.push(w),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){const $e=R.xr.getDepthSensingMesh();$e!==null&&Ii($e,$,-1/0,R.sortObjects)}Ii(E,$,0,R.sortObjects),w.finish(),L!==null&&L.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(A,O),Ue=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Ue&&F.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),le===!0&&Me.beginShadows();const se=b.state.shadowsArray;if(ye.render(se,E,$),le===!0&&Me.endShadows(),(ae&&C.hasRenderPass())===!1){const $e=w.opaque,ze=w.transmissive;if(b.setupLights(),$.isArrayCamera){const Ge=$.cameras;if(ze.length>0)for(let Je=0,at=Ge.length;Je<at;Je++){const bt=Ge[Je];hn($e,ze,E,bt)}Ue&&F.render(E);for(let Je=0,at=Ge.length;Je<at;Je++){const bt=Ge[Je];xi(w,E,bt,bt.viewport)}}else ze.length>0&&hn($e,ze,E,$),Ue&&F.render(E),xi(w,E,$)}te!==null&&Z===0&&(Ye.updateMultisampleRenderTarget(te),Ye.updateRenderTargetMipmap(te)),ae&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,$),De.resetDefaultState(),ee=-1,oe=null,S.pop(),S.length>0?(b=S[S.length-1],Ye.setTextureUnits(b.state.textureUnits),le===!0&&Me.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,L!==null&&L.renderEnd()};function Ii(E,$,fe,ae){if(E.visible===!1)return;if(E.layers.test($.layers)){if(E.isGroup)fe=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update($);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){const $e=$.isArrayCamera?J:V;if(!E.frustumCulled||E.intersectsFrustum($e)){ae&&Q.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);const ze=Te.update(E),Ge=E.material;Ge.visible&&w.push(E,ze,Ge,fe,Q.z,null,$)}}else if(E.isMesh||E.isLine||E.isPoints){const $e=$.isArrayCamera?J:V;if(!E.frustumCulled||E.intersectsFrustum($e)){const ze=Te.update(E),Ge=E.material;if(ae&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Q.copy(E.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Q.copy(ze.boundingSphere.center)),Q.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(Ge)){const Je=ze.groups;for(let at=0,bt=Je.length;at<bt;at++){const Ze=Je[at],dt=Ge[Ze.materialIndex];dt&&dt.visible&&w.push(E,ze,dt,fe,Q.z,Ze,$)}}else Ge.visible&&w.push(E,ze,Ge,fe,Q.z,null,$)}}}const Be=E.children;for(let $e=0,ze=Be.length;$e<ze;$e++)Ii(Be[$e],$,fe,ae)}function xi(E,$,fe,ae){const{opaque:se,transmissive:Be,transparent:$e}=E;b.setupLightsView(fe),le===!0&&Me.setGlobalState(R.clippingPlanes,fe),ae&&Re.viewport(ue.copy(ae)),se.length>0&&Tn(se,$,fe),Be.length>0&&Tn(Be,$,fe),$e.length>0&&Tn($e,$,fe),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function hn(E,$,fe,ae){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ae.id]===void 0){const Ze=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ae.id]=new ui(1,1,{generateMipmaps:!0,type:Ze?di:Ln,minFilter:Kn,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}const Be=b.state.transmissionRenderTarget[ae.id],$e=ae.viewport||ue;Be.setSize($e.z*R.transmissionResolutionScale,$e.w*R.transmissionResolutionScale);const ze=R.getRenderTarget(),Ge=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(Be),R.getClearColor(j),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),Ue&&F.render(fe);const at=R.toneMapping;R.toneMapping=Ri;const bt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),b.setupLightsView(ae),le===!0&&Me.setGlobalState(R.clippingPlanes,ae),Tn(E,fe,ae),Ye.updateMultisampleRenderTarget(Be),Ye.updateRenderTargetMipmap(Be),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let dt=0,Tt=$.length;dt<Tt;dt++){const Pt=$[dt],{object:Nt,geometry:jt,material:je,group:$t}=Pt;if(je.side===On&&Nt.layers.test(ae.layers)){const vt=je.side;je.side=wn,je.needsUpdate=!0,ds(Nt,fe,ae,jt,je,$t),je.side=vt,je.needsUpdate=!0,Ze=!0}}Ze===!0&&(Ye.updateMultisampleRenderTarget(Be),Ye.updateRenderTargetMipmap(Be))}R.setRenderTarget(ze,Ge,Je),R.setClearColor(j,he),bt!==void 0&&(ae.viewport=bt),R.toneMapping=at}function Tn(E,$,fe){const ae=$.isScene===!0?$.overrideMaterial:null;for(let se=0,Be=E.length;se<Be;se++){const $e=E[se],{object:ze,geometry:Ge,group:Je}=$e;let at=$e.material;at.allowOverride===!0&&ae!==null&&(at=ae),ze.layers.test(fe.layers)&&ds(ze,$,fe,Ge,at,Je)}}function ds(E,$,fe,ae,se,Be){L!==null&&se.isNodeMaterial&&L.setObject(E,se),E.onBeforeRender(R,$,fe,ae,se,Be),E.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),se.onBeforeRender(R,$,fe,ae,E,Be),se.transparent===!0&&se.side===On&&se.forceSinglePass===!1?(se.side=wn,se.needsUpdate=!0,R.renderBufferDirect(fe,$,ae,se,E,Be),se.side=Xi,se.needsUpdate=!0,R.renderBufferDirect(fe,$,ae,se,E,Be),se.side=On):R.renderBufferDirect(fe,$,ae,se,E,Be),E.onAfterRender(R,$,fe,ae,se,Be)}function ji(E){let $=0;for(const fe of E)fe.texture!==null&&$++;return $}function ni(E,$,fe){$.isScene!==!0&&($=pe);const ae=Fe.get(E),se=b.state.lights,Be=b.state.shadowsArray,$e=se.state.version,ze=be.getParameters(E,se.state,Be,$,fe,b.state.lightProbeGridArray),Ge=be.getProgramCacheKey(ze);let Je=ae.programs;ae.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?$.environment:null,ae.fog=$.fog;const at=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ae.envMap=I.get(E.envMap||ae.environment,at),ae.envMapRotation=ae.environment!==null&&E.envMap===null?$.environmentRotation:E.envMapRotation,Je===void 0&&(E.addEventListener("dispose",ft),Je=new Map,ae.programs=Je,ae.programVariants=new Map);let bt=Je.get(Ge);if(bt!==void 0){if(ae.currentProgram===bt&&ae.lightsStateVersion===$e)return Qi(E,ze),bt}else ze.uniforms=be.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,fe,ze),E.onBeforeCompile(ze,R),bt=be.acquireProgram(ze,Ge),Je.set(Ge,bt),ae.uniforms=ze.uniforms;const Ze=ae.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ze.clippingPlanes=Me.uniform),Qi(E,ze),ae.needsLights=ms(E),ae.lightsStateVersion=$e,ae.needsLights&&(Ze.ambientLightColor.value=se.state.ambient,Ze.lightProbe.value=se.state.probe,Ze.sunLights.value=se.state.sun,Ze.sunLightShadows.value=se.state.sunShadow,Ze.directionalLights.value=se.state.directional,Ze.directionalLightShadows.value=se.state.directionalShadow,Ze.spotLights.value=se.state.spot,Ze.spotLightShadows.value=se.state.spotShadow,Ze.rectAreaLights.value=se.state.rectArea,Ze.ltc_1.value=se.state.rectAreaLTC1,Ze.ltc_2.value=se.state.rectAreaLTC2,Ze.pointLights.value=se.state.point,Ze.pointLightShadows.value=se.state.pointShadow,Ze.hemisphereLights.value=se.state.hemi,Ze.sunShadowMatrix.value=se.state.sunShadowMatrix,Ze.sunShadowCascade.value=se.state.sunShadowCascade,Ze.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ze.spotLightMatrix.value=se.state.spotLightMatrix,Ze.spotLightMap.value=se.state.spotLightMap,Ze.pointShadowMatrix.value=se.state.pointShadowMatrix),ae.numLightProbeGrids=ji(b.state.lightProbeGridArray),ae.currentProgram=bt,ae.uniformsList=null,bt}function fs(E,$,fe,ae,se){const Be=Fe.get(E),$e=Be.currentProgram.id+","+ae+","+se;let ze=Be.programVariants.get($e);return ze===void 0?(ze=ni(E,$,fe),Be.programVariants.set($e,ze)):(Be.currentProgram=ze,Be.uniformsList=null,Be.outputColorSpace=ae,Be.toneMapping=se),ze}function Ni(E){if(E.uniformsList===null){const $=E.currentProgram.getUniforms();E.uniformsList=Ko.seqWithValue($.seq,E.uniforms)}return E.uniformsList}function Qi(E,$){const fe=Fe.get(E);fe.outputColorSpace=$.outputColorSpace,fe.batching=$.batching,fe.batchingColor=$.batchingColor,fe.instancing=$.instancing,fe.instancingColor=$.instancingColor,fe.instancingMorph=$.instancingMorph,fe.skinning=$.skinning,fe.morphTargets=$.morphTargets,fe.morphNormals=$.morphNormals,fe.morphColors=$.morphColors,fe.morphTargetsCount=$.morphTargetsCount,fe.numClippingPlanes=$.numClippingPlanes,fe.numIntersection=$.numClipIntersection,fe.vertexAlphas=$.vertexAlphas,fe.vertexTangents=$.vertexTangents,fe.toneMapping=$.toneMapping}function ps(E,$,fe,ae,se){$.isScene!==!0&&($=pe),Ye.resetTextureUnits();const Be=$.fog,$e=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?$.environment:null,ze=te===null?R.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ct.workingColorSpace,Ge=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Je=I.get(ae.envMap||$e,Ge),at=ae.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,bt=!!fe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ze=!!fe.morphAttributes.position,dt=!!fe.morphAttributes.normal,Tt=!!fe.morphAttributes.color;let Pt=Ri;ae.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Pt=R.toneMapping);const Nt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,jt=Nt!==void 0?Nt.length:0,je=Fe.get(ae),$t=b.state.lights;if(le===!0&&(q===!0||E!==oe)){const Mt=E===oe&&ae.id===ee;Me.setState(ae,E,Mt)}let vt=!1,_n=!1;ae.version===je.__version?je.needsLights&&je.lightsStateVersion!==$t.state.version||se.isBatchedMesh&&je.batching===!1||!se.isBatchedMesh&&je.batching===!0||se.isBatchedMesh&&je.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&je.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&je.instancing===!1||!se.isInstancedMesh&&je.instancing===!0||se.isSkinnedMesh&&je.skinning===!1||!se.isSkinnedMesh&&je.skinning===!0||se.isInstancedMesh&&je.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&je.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&je.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&je.instancingMorph===!1&&se.morphTexture!==null||je.envMap!==Je||ae.fog===!0&&je.fog!==Be||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Me.numPlanes||je.numIntersection!==Me.numIntersection)||je.vertexAlphas!==at||je.vertexTangents!==bt||je.morphTargets!==Ze||je.morphNormals!==dt||je.morphColors!==Tt||je.morphTargetsCount!==jt||je.numLightProbeGrids!==ji(b.state.lightProbeGridArray)?vt=!0:(je.outputColorSpace!==ze||je.toneMapping!==Pt)&&(_n=!0):(vt=!0,je.__version=ae.version);let Dt=je.currentProgram;(vt===!0||_n===!0)&&(Dt=_n===!0?fs(ae,$,se,ze,Pt):ni(ae,$,se),L&&ae.isNodeMaterial&&L.onUpdateProgram(ae,Dt,je));let ii=!1,we=!1,We=!1;const tt=Dt.getUniforms(),pt=je.uniforms;if(Re.useProgram(Dt.program)&&(ii=!0,we=!0,We=!0),ae.id!==ee&&(ee=ae.id,we=!0),ii||oe!==E){Re.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),tt.setValue(H,"projectionMatrix",E.projectionMatrix),tt.setValue(H,"viewMatrix",E.matrixWorldInverse);const ut=tt.map.cameraPosition;ut!==void 0&&ut.setValue(H,ce.setFromMatrixPosition(E.matrixWorld)),ot.logarithmicDepthBuffer&&tt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&tt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),oe!==E&&(oe=E,we=!0,We=!0)}if(je.needsLights&&($t.state.sunShadowMap.length>0&&tt.setValue(H,"sunShadowMap",$t.state.sunShadowMap,Ye),$t.state.directionalShadowMap.length>0&&tt.setValue(H,"directionalShadowMap",$t.state.directionalShadowMap,Ye),$t.state.spotShadowMap.length>0&&tt.setValue(H,"spotShadowMap",$t.state.spotShadowMap,Ye),$t.state.pointShadowMap.length>0&&tt.setValue(H,"pointShadowMap",$t.state.pointShadowMap,Ye)),se.isSkinnedMesh){tt.setOptional(H,se,"bindMatrix"),tt.setOptional(H,se,"bindMatrixInverse");const Mt=se.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),tt.setValue(H,"boneTexture",Mt.boneTexture,Ye))}se.isBatchedMesh&&(tt.setOptional(H,se,"batchingTexture"),tt.setValue(H,"batchingTexture",se._matricesTexture,Ye),tt.setOptional(H,se,"batchingIdTexture"),tt.setValue(H,"batchingIdTexture",se._indirectTexture,Ye),tt.setOptional(H,se,"batchingColorTexture"),se._colorsTexture!==null&&tt.setValue(H,"batchingColorTexture",se._colorsTexture,Ye));const Ot=fe.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&Se.update(se,fe,Dt),(we||je.receiveShadow!==se.receiveShadow)&&(je.receiveShadow=se.receiveShadow,tt.setValue(H,"receiveShadow",se.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&$.environment!==null&&(pt.envMapIntensity.value=$.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=kM()),we){if(tt.setValue(H,"toneMappingExposure",R.toneMappingExposure),je.needsLights&&vi(pt,We),Be&&ae.fog===!0&&Oe.refreshFogUniforms(pt,Be),Oe.refreshMaterialUniforms(pt,ae,G,W,b.state.transmissionRenderTarget[E.id]),je.needsLights&&je.numLightProbeGrids>0){const Mt=x;let ut=0;for(const Vt of b.state.lightProbeGridArray)Vt.texture!==null&&(Mt.textures[ut]=Vt.texture,Mt.min[ut]=Vt.boundingBox.min,Mt.max[ut]=Vt.boundingBox.max,Mt.resolution[ut]=Vt.resolution,ut++);for(const Vt in Mt)Mt[Vt].length=ut;pt.probesSH.value=Mt.textures,pt.probesMin.value=Mt.min,pt.probesMax.value=Mt.max,pt.probesResolution.value=Mt.resolution}Ko.upload(H,Ni(je),pt,Ye)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ko.upload(H,Ni(je),pt,Ye),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&tt.setValue(H,"center",se.center),tt.setValue(H,"modelViewMatrix",se.modelViewMatrix),tt.setValue(H,"normalMatrix",se.normalMatrix),tt.setValue(H,"modelMatrix",se.matrixWorld),ae.uniformsGroups!==void 0){const Mt=ae.uniformsGroups;for(let ut=0,Vt=Mt.length;ut<Vt;ut++){const fn=Mt[ut];Qe.update(fn,Dt),Qe.bind(fn,Dt)}}return Dt}function vi(E,$){E.ambientLightColor.needsUpdate=$,E.lightProbe.needsUpdate=$,E.sunLights.needsUpdate=$,E.sunLightShadows.needsUpdate=$,E.directionalLights.needsUpdate=$,E.directionalLightShadows.needsUpdate=$,E.pointLights.needsUpdate=$,E.pointLightShadows.needsUpdate=$,E.spotLights.needsUpdate=$,E.spotLightShadows.needsUpdate=$,E.rectAreaLights.needsUpdate=$,E.hemisphereLights.needsUpdate=$}function ms(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(E,$,fe){const ae=Fe.get(E);ae.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Fe.get(E.texture).__webglTexture=$,Fe.get(E.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:fe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,$){const fe=Fe.get(E);fe.__webglFramebuffer=$,fe.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(E,$=0,fe=0){te=E,X=$,Z=fe;let ae=null,se=!1,Be=!1;if(E){const ze=Fe.get(E);if(ze.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(H.FRAMEBUFFER,ze.__webglFramebuffer),ue.copy(E.viewport),de.copy(E.scissor),ge=E.scissorTest,Re.viewport(ue),Re.scissor(de),Re.setScissorTest(ge),ee=-1;return}else if(ze.__webglFramebuffer===void 0)Ye.setupRenderTarget(E);else if(ze.__hasExternalTextures)Ye.rebindTextures(E,Fe.get(E.texture).__webglTexture,Fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const at=E.depthTexture;if(ze.__boundDepthTexture!==at){if(at!==null&&Fe.has(at)&&(E.width!==at.image.width||E.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(E)}}const Ge=E.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Be=!0);const Je=Fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?ae=Je[$][fe]:ae=Je[$],se=!0):E.samples>0&&Ye.useMultisampledRTT(E)===!1?ae=Fe.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?ae=Je[fe]:ae=Je,ue.copy(E.viewport),de.copy(E.scissor),ge=E.scissorTest}else ue.copy(N).multiplyScalar(G).floor(),de.copy(K).multiplyScalar(G).floor(),ge=ne;if(fe!==0&&(ae=z),Re.bindFramebuffer(H.FRAMEBUFFER,ae)&&Re.drawBuffers(E,ae),Re.viewport(ue),Re.scissor(de),Re.setScissorTest(ge),se){const ze=Fe.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,fe)}else if(Be){const ze=$;for(let Ge=0;Ge<E.textures.length;Ge++){const Je=Fe.get(E.textures[Ge]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ge,Je.__webglTexture,fe,ze)}}else if(E!==null&&fe!==0){const ze=Fe.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ze.__webglTexture,fe)}ee=-1};function es(E){const $=Fe.get(E);return($.__readFormat!==E.format||$.__readType!==E.type)&&($.__readFormat=E.format,$.__readType=E.type,$.__formatReadable=ot.textureFormatReadable(E.format),$.__typeReadable=ot.textureTypeReadable(E.type)),$}this.readRenderTargetPixels=function(E,$,fe,ae,se,Be,$e,ze=0){if(!(E&&E.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$e!==void 0&&(Ge=Ge[$e],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Re.bindFramebuffer(H.FRAMEBUFFER,Ge);try{const Je=E.textures[ze],at=Je.format,bt=Je.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ze);const Ze=es(Je);if(Ze.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=E.width-ae&&fe>=0&&fe<=E.height-se&&H.readPixels($,fe,ae,se,Ie.convert(at),Ie.convert(bt),Be)}finally{const Je=te!==null?Fe.get(te).__webglFramebuffer:null;Re.bindFramebuffer(H.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(E,$,fe,ae,se,Be,$e,ze=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$e!==void 0&&(Ge=Ge[$e],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if($>=0&&$<=E.width-ae&&fe>=0&&fe<=E.height-se){Re.bindFramebuffer(H.FRAMEBUFFER,Ge);const Je=E.textures[ze],at=Je.format,bt=Je.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ze);const Ze=es(Je);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.bufferData(H.PIXEL_PACK_BUFFER,Be.byteLength,H.STREAM_READ),H.readPixels($,fe,ae,se,Ie.convert(at),Ie.convert(bt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Tt=te!==null?Fe.get(te).__webglFramebuffer:null;Re.bindFramebuffer(H.FRAMEBUFFER,Tt);const Pt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Dp(H,Pt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Be),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(dt),H.deleteSync(Pt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,$=null,fe=0){const ae=Math.pow(2,-fe),se=Math.floor(E.image.width*ae),Be=Math.floor(E.image.height*ae),$e=$!==null?$.x:0,ze=$!==null?$.y:0;Ye.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,fe,0,0,$e,ze,se,Be),Re.unbindTexture()},this.copyTextureToTexture=function(E,$,fe=null,ae=null,se=0,Be=0){let $e,ze,Ge,Je,at,bt,Ze,dt,Tt;const Pt=E.isCompressedTexture?E.mipmaps[Be]:E.image;if(fe!==null)$e=fe.max.x-fe.min.x,ze=fe.max.y-fe.min.y,Ge=fe.isBox3?fe.max.z-fe.min.z:1,Je=fe.min.x,at=fe.min.y,bt=fe.isBox3?fe.min.z:0;else{const tt=Math.pow(2,-se);$e=Math.floor(Pt.width*tt),ze=Math.floor(Pt.height*tt),E.isDataArrayTexture?Ge=Pt.depth:E.isData3DTexture?Ge=Math.floor(Pt.depth*tt):Ge=1,Je=0,at=0,bt=0}ae!==null?(Ze=ae.x,dt=ae.y,Tt=ae.z):(Ze=0,dt=0,Tt=0);const Nt=Ie.convert($.format),jt=Ie.convert($.type);let je;$.isData3DTexture?(Ye.setTexture3D($,0),je=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ye.setTexture2DArray($,0),je=H.TEXTURE_2D_ARRAY):(Ye.setTexture2D($,0),je=H.TEXTURE_2D),Re.activeTexture(H.TEXTURE0),Re.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),Re.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Re.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);const $t=Re.getParameter(H.UNPACK_ROW_LENGTH),vt=Re.getParameter(H.UNPACK_IMAGE_HEIGHT),_n=Re.getParameter(H.UNPACK_SKIP_PIXELS),Dt=Re.getParameter(H.UNPACK_SKIP_ROWS),ii=Re.getParameter(H.UNPACK_SKIP_IMAGES);Re.pixelStorei(H.UNPACK_ROW_LENGTH,Pt.width),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pt.height),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,Je),Re.pixelStorei(H.UNPACK_SKIP_ROWS,at),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,bt);const we=E.isDataArrayTexture||E.isData3DTexture,We=$.isDataArrayTexture||$.isData3DTexture;if(E.isDepthTexture){const tt=Fe.get(E),pt=Fe.get($),Ot=Fe.get(tt.__renderTarget),Mt=Fe.get(pt.__renderTarget);Re.bindFramebuffer(H.READ_FRAMEBUFFER,Ot.__webglFramebuffer),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ut=0;ut<Ge;ut++)we&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get(E).__webglTexture,se,bt+ut),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get($).__webglTexture,Be,Tt+ut)),H.blitFramebuffer(Je,at,Je+$e,at+ze,Ze,dt,Ze+$e,dt+ze,H.DEPTH_BUFFER_BIT,H.NEAREST);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(se!==0||E.isRenderTargetTexture||Fe.has(E)){const tt=Fe.get(E),pt=Fe.get($);Re.bindFramebuffer(H.READ_FRAMEBUFFER,U),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,Y);for(let Ot=0;Ot<Ge;Ot++)we?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tt.__webglTexture,se,bt+Ot):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,tt.__webglTexture,se),We?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.__webglTexture,Be,Tt+Ot):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pt.__webglTexture,Be),se!==0?H.blitFramebuffer(Je,at,Je+$e,at+ze,Ze,dt,Ze+$e,dt+ze,H.COLOR_BUFFER_BIT,H.NEAREST):We?H.copyTexSubImage3D(je,Be,Ze,dt,Tt+Ot,Je,at,$e,ze):H.copyTexSubImage2D(je,Be,Ze,dt,Je,at,$e,ze);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else We?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(je,Be,Ze,dt,Tt,$e,ze,Ge,Nt,jt,Pt.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(je,Be,Ze,dt,Tt,$e,ze,Ge,Nt,Pt.data):H.texSubImage3D(je,Be,Ze,dt,Tt,$e,ze,Ge,Nt,jt,Pt):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Be,Ze,dt,$e,ze,Nt,jt,Pt.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Be,Ze,dt,Pt.width,Pt.height,Nt,Pt.data):H.texSubImage2D(H.TEXTURE_2D,Be,Ze,dt,$e,ze,Nt,jt,Pt);Re.pixelStorei(H.UNPACK_ROW_LENGTH,$t),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,_n),Re.pixelStorei(H.UNPACK_SKIP_ROWS,Dt),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,ii),Be===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&H.generateMipmap(je),Re.unbindTexture()},this.initRenderTarget=function(E){Fe.get(E).__webglFramebuffer===void 0&&Ye.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ye.setTextureCube(E,0):E.isData3DTexture?Ye.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ye.setTexture2DArray(E,0):Ye.setTexture2D(E,0),Re.unbindTexture()},this.resetState=function(){X=0,Z=0,te=null,Re.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}function Ta(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new qt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<s.length;++u){const h=s[u];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0;const h=[];for(let d=0;d<s.length;++d){const p=s[d].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=s[d].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Hh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const p=[];for(let _=0;_<o[u].length;++_)p.push(o[u][_][d]);const g=Hh(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function Hh(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new un(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let d=0,p=u.count;d<p;d++)for(let g=0;g<t;g++){const _=u.getComponent(d,g);a.setComponent(d+h,g,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Gh(s,e){if(e===Sp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ml||e===Ud){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===ml)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Af(s){const e=new Map,t=new Map,n=s.clone();return Rf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Rf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Rf(s.children[n],e.children[n],t)}class Cf extends rr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new XM(t)}),this.register(function(t){return new qM(t)}),this.register(function(t){return new YM(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new KM(t)}),this.register(function(t){return new ZM(t)}),this.register(function(t){return new JM(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new WM(t)}),this.register(function(t){return new QM(t)}),this.register(function(t){return new $M(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new GM(t)}),this.register(function(t){return new Vh(t,Rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vh(t,Rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ry(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Fr.extractUrlBase(e);o=Fr.resolveURL(l,this.path)}else o=Fr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new pf(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Pf){try{o[Rt.KHR_BINARY_GLTF]=new oy(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new vy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Rt.KHR_MATERIALS_UNLIT:o[h]=new VM;break;case Rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new ay(r,this.dracoLoader);break;case Rt.KHR_TEXTURE_TRANSFORM:o[h]=new cy;break;case Rt.KHR_MESH_QUANTIZATION:o[h]=new ly;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function HM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Jt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class GM{constructor(e){this.parser=e,this.name=Rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new qe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],In);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ml(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Pm(u),l.distance=h;break;case"spot":l=new Rm(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),oi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class VM{constructor(){this.name=Rt.KHR_MATERIALS_UNLIT}getMaterialType(){return zn}extendParams(e,t,n){const i=[];e.color=new qe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],In),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(i)}}class WM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class XM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(r,r)}return Promise.all(i)}}class qM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class YM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class $M{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class KM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class ZM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class JM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(r[0],r[1],r[2],In),Promise.all(i)}}class jM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class QM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(r[0],r[1],r[2],In),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(i)}}class ey{constructor(e){this.parser=e,this.name=Rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class ty{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){const n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class ny{constructor(e){this.parser=e,this.name=Rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class iy{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class sy{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Vh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,d,i.mode,i.filter),p})})}else return null}}class ry{constructor(e){this.name=Rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,p=[];for(const g of h){const _=new mt,f=new P,m=new ln,v=new P(1,1,1),y=new dn(g.geometry,g.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&v.fromBufferAttribute(c.SCALE,w),y.setMatrixAt(w,_.compose(f,m,v));let x=null;for(const w in c)if(w==="_COLOR_0"){const b=c[w];y.instanceColor=new oa(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(x===null){const M=y.geometry;x=new qt,x.name=M.name;for(const S in M.attributes)x.setAttribute(S,M.attributes[S]);for(const S in M.morphAttributes)x.morphAttributes[S]=M.morphAttributes[S];M.index!==null&&x.setIndex(M.index),x.morphTargetsRelative=M.morphTargetsRelative;for(const S of M.groups)x.addGroup(S.start,S.count,S.materialIndex);M.boundingBox!==null&&(x.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(x.boundingSphere=M.boundingSphere.clone()),x.drawRange.start=M.drawRange.start,x.drawRange.count=M.drawRange.count,x.userData=Object.assign({},M.userData),y.geometry=x}const b=c[w];x.setAttribute(w,new oa(b.array,b.itemSize,b.normalized))}It.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Pf="glTF",Sr=12,Wh={JSON:1313821514,BIN:5130562};class oy{constructor(e){this.name=Rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Sr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Sr,r=new DataView(e,Sr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Wh.JSON){const l=new Uint8Array(e,Sr+o,a);this.content=n.decode(l)}else if(c===Wh.BIN){const l=Sr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ay{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=wl[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=wl[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],p=Ys[d.componentType];l[h]=p.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(p){for(const g in p.attributes){const _=p.attributes[g],f=c[g];f!==void 0&&(_.normalized=f)}h(p)},a,l,In,d)})})}}class cy{constructor(){this.name=Rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class ly{constructor(){this.name=Rt.KHR_MESH_QUANTIZATION}}class Lf extends nr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,d=h*h,p=d*h,g=e*l,_=g-l,f=-2*p+3*d,m=p-d,v=1-f,y=m-d+h;for(let x=0;x!==a;x++){const w=o[_+x+a],b=o[_+x+c]*u,M=o[g+x+a],S=o[g+x]*u;r[x]=v*w+y*b+f*M+m*S}return r}}const uy=new ln;class hy extends Lf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return uy.fromArray(r).normalize().toArray(r),r}}const Fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xh={9728:tn,9729:cn,9984:Ad,9985:Wo,9986:Er,9987:Kn},qh={33071:ci,33648:Qo,10497:Qn},hc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dy={CUBICSPLINE:void 0,LINEAR:Gr,STEP:Hr},dc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xi})),s.DefaultMaterial}function rs(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function py(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function my(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gy(s){let e;const t=s.extensions&&s.extensions[Rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fc(t.attributes):e=s.indices+":"+fc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+fc(s.targets[n]);return e}function fc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Tl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _y(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const xy=new mt;class vy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new HM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Tm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Im(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return rs(r,a,i),oi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Rt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Fr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=hc[i.type],a=Ys[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new un(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=hc[i.type],l=Ys[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,f;if(p&&p!==h){const m=Math.floor(d/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let y=t.cache.get(v);y||(_=new l(a,m*p,i.count*p/u),y=new qd(_,p/u),t.cache.add(v,y)),f=new Xr(y,c,d%p/u,g)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),f=new un(_,c,g);if(i.sparse!==void 0){const m=hc.SCALAR,v=Ys[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new v(o[1],y,i.sparse.count*m),b=new l(o[2],x,i.sparse.count*c);a!==null&&(f=new un(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let M=0,S=w.length;M<S;M++){const C=w[M];if(f.setX(C,b[M*c]),c>=2&&f.setY(C,b[M*c+1]),c>=3&&f.setZ(C,b[M*c+2]),c>=4&&f.setW(C,b[M*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Xh[d.magFilter]||cn,u.minFilter=Xh[d.minFilter]||Kn,u.wrapS=qh[d.wrapS]||Qn,u.wrapT=qh[d.wrapT]||Qn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==cn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(p,g){t.parse(d,p,g)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;const p=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(p),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(p,g){let _=p;t.isImageBitmapLoader===!0&&(_=function(f){const m=new nn(f);m.needsUpdate=!0,p(m)}),t.load(Fr.resolveURL(d,r.path),_,void 0,g)})})}const h=u.then(function(d){return l===!0&&a.revokeObjectURL(c),oi(d,o),d.userData.mimeType=o.mimeType||_y(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Rt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Jd,Hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Zd,Hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Xt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Rt.KHR_MATERIALS_UNLIT]){const h=i[Rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new qe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],In),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,kt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=On);const u=r.alphaMode||dc.OPAQUE;if(u===dc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===dc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==zn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zn){const h=r.emissiveFactor;a.emissive=new qe().setRGB(h[0],h[1],h[2],In)}return r.emissiveTexture!==void 0&&o!==zn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),oi(h,r),t.associations.set(h,{materials:e}),r.extensions&&rs(i,h,r),h})}createUniqueName(e){const t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Yh(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=gy(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Rt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Yh(new qt,l,t),l.mode===Fn.TRIANGLE_STRIP?d=d.then(p=>Gh(p,Ud)):l.mode===Fn.TRIANGLE_FAN&&(d=d.then(p=>Gh(p,ml))),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?fy(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,g=u.length;p<g;p++){const _=u[p],f=o[p];let m;const v=l[p];if(f.mode===Fn.TRIANGLES||f.mode===Fn.TRIANGLE_STRIP||f.mode===Fn.TRIANGLE_FAN||f.mode===void 0){const y=r.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&x?new Kd(_,v):new Lt(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(f.mode===Fn.LINES)m=new b0(_,v);else if(f.mode===Fn.LINE_STRIP)m=new Jl(_,v);else if(f.mode===Fn.LINE_LOOP)m=new w0(_,v);else if(f.mode===Fn.POINTS)m=new T0(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&my(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),oi(m,r),f.extensions&&rs(i,m,f),t.assignFinalMaterial(m),h.push(m)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&rs(i,h[0],r),h[0];const d=new yt;r.extensions&&rs(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yn(xt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new su(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const d=new mt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Kl(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const p=i.channels[h],g=i.samplers[p.sampler],_=p.target,f=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],g=h[2],_=h[3],f=h[4],m=[];for(let y=0,x=d.length;y<x;y++){const w=d[y],b=p[y],M=g[y],S=_[y],C=f[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const R=n._createAnimationTracks(w,b,M,S,C);if(R)for(let D=0;D<R.length;D++)m.push(R[D])}const v=new vl(r,void 0,m);return oi(v,i),v})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,xy)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,g=h[0];u.pivot=new P().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Yl:l.length>1?u=new yt:l.length===1?u=l[0]:u=new It,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),oi(u,r),r.extensions&&rs(n,u,r),r.matrix!==void 0){const h=new mt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new yt;n.name&&(r.name=i.createUniqueName(n.name)),oi(r,n),n.extensions&&rs(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){const d=c[u];d.parent!==null?r.add(Af(d)):r.add(d)}const l=u=>{const h=new Map;for(const[d,p]of i.associations)(d instanceof Hn||d instanceof nn)&&h.set(d,p);return u.traverse(d=>{const p=i.associations.get(d);p!=null&&h.set(d,p)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}ki[r.path]===ki.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(ki[r.path]){case ki.weights:u=Zr;break;case ki.rotation:u=Jr;break;case ki.translation:case ki.scale:u=ha;break;default:switch(n.itemSize){case 1:u=Zr;break;case 2:case 3:default:u=ha;break}break}const h=i.interpolation!==void 0?dy[i.interpolation]:Gr,d=this._getArrayFromAccessor(n);for(let p=0,g=c.length;p<g;p++){const _=new u(c[p]+"."+ki[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Tl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Jr?hy:Lf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function My(s,e,t){const n=e.attributes,i=new Gn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){const u=Tl(Ys[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new P,c=new P;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){const _=Tl(Ys[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new fi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Yh(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=wl[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ct.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),oi(s,e),My(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?py(s,e.targets,t):s})}const Ut=512,pc=Math.PI*2;function yy(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}function mc(s,e){const t=Float32Array.from({length:s*s},()=>e()*2-1);return(n,i)=>{const r=n*s,o=i*s,a=Math.floor(r),c=Math.floor(o),l=r-a,u=o-c,h=l*l*(3-2*l),d=u*u*(3-2*u),p=c*s,g=(c+1)%s*s,_=(a+1)%s;return xt.lerp(xt.lerp(t[p+a],t[p+_],h),xt.lerp(t[g+a],t[g+_],h),d)}}function $h(){const s=document.createElement("canvas");s.width=Ut,s.height=Ut;const e=s.getContext("2d");if(!e)throw new Error("Clay surfaces need Canvas 2D.");return{canvas:s,context:e,image:e.createImageData(Ut,Ut)}}function Kh(s){const e=new Vn(s);return e.wrapS=e.wrapT=Qn,e.anisotropy=4,e}function If(){const s=yy(248097),e=mc(9,s),t=mc(27,s),n=mc(92,s),i=new Float32Array(Ut*Ut);for(let l=0;l<Ut;l++)for(let u=0;u<Ut;u++){const h=u/Ut,d=l/Ut;i[l*Ut+u]=.63*e(h,d)+.15*t(h,d)+.032*n(h,d)}const r=(l,u,h,d,p)=>{const g=Math.sin(d),_=Math.cos(d);for(let f=-h;f<=h;f++)for(let m=-h;m<=h;m++){const v=(l+m+Ut)%Ut+(u+f+Ut)%Ut*Ut;i[v]+=p(m*_+f*g,-m*g+f*_)}};for(const[l,u,h,d]of[[125,172,-.46,1],[388,397,.81,.77]])r(l,u,81,h,(p,g)=>{const _=p/(52*d),f=g/(69*d),m=Math.max(0,1-_*_-f*f),v=Math.hypot(_+.27,f*.87+.48),y=Math.cos(v*pc*9+Math.sin(f*6+_)*.61),x=.55+.45*Math.sin(_*12+f*6+Math.cos(f*7));return m*m*(-.36+.18*y*x)});for(let l=0;l<34;l++){const u=7+s()*28,h=.1+s()*.19;r(Math.floor(s()*Ut),Math.floor(s()*Ut),Math.ceil(u+8),s()*pc,(d,p)=>{const g=Math.max(0,1-(d/u)**2),_=p-Math.sin(d/u*2.1)*4;return g**2*h*(-Math.exp(-_*_*.28)+.46*Math.exp(-((_-3)**2)*.21))})}for(let l=0;l<140;l++){const u=1.5+s()*5,h=.034+s()*.15;r(Math.floor(s()*Ut),Math.floor(s()*Ut),Math.ceil(u*2),s()*pc,(d,p)=>-h*Math.exp(-(d*d+p*p*1.6)/(u*u)))}const o=$h(),a=$h(),c=(l,u)=>i[(l+Ut)%Ut+(u+Ut)%Ut*Ut];for(let l=0;l<Ut;l++)for(let u=0;u<Ut;u++){const h=(l*Ut+u)*4,d=(c(u-1,l)-c(u+1,l))*2.45,p=(c(u,l+1)-c(u,l-1))*2.45,g=Math.hypot(d,p,1);o.image.data[h]=128+127*d/g,o.image.data[h+1]=128+127*p/g,o.image.data[h+2]=128+127/g,o.image.data[h+3]=255;const _=221+37*c(u,l)+13*t(u/Ut,l/Ut);a.image.data[h]=a.image.data[h+1]=a.image.data[h+2]=_,a.image.data[h+3]=255}return o.context.putImageData(o.image,0,0),a.context.putImageData(a.image,0,0),{normalMap:Kh(o.canvas),roughnessMap:Kh(a.canvas)}}const Sy=""+new URL("Workbench_Continuous-PXsDK_iy.glb",import.meta.url).href,br=new P;function Un(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;br.copy(e),br[n]=0,br.normalize();const l=.5*o/(o+a),u=1-br.angleTo(s)/c;return Math.sign(br[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Ea extends er{constructor(e=1,t=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new P,l=new P,u=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,_=new P,f=.5/o;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),p[v+0]=Un(_,l,"z","y",r,n),p[v+1]=1-Un(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),p[v+0]=1-Un(_,l,"z","y",r,n),p[v+1]=1-Un(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),p[v+0]=1-Un(_,l,"x","z",r,e),p[v+1]=Un(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),p[v+0]=1-Un(_,l,"x","z",r,e),p[v+1]=1-Un(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),p[v+0]=1-Un(_,l,"x","y",r,e),p[v+1]=1-Un(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),p[v+0]=Un(_,l,"x","y",r,e),p[v+1]=1-Un(_,l,"y","x",r,t);break}}static fromJSON(e){return new Ea(e.width,e.height,e.depth,e.segments,e.radius)}}function by(s,e){const t=(B,W=.7,G=0)=>new Xt({color:B,roughness:W,metalness:G}),n=t("#3d5148",.76),i=t("#22342f",.64),r=t("#293e36"),o=t("#d4c6a8",.77),a=t("#829676"),c=t("#b56c4a"),l=t("#bcbac0",.31,.62),u=t("#797a78",.45,.42),h=t("#a16b3f",.68);h.map=e,h.color.set("#e2bf91");const d=t("#ae824d",.74);d.map=e;const p=new yt;p.name="Full-scale studio props",s.add(p);const g=new Ei(new P(0,1,0),5.585),_=new yn(32.8,16/9,.1,200);_.position.set(-4.9,21.4,23.8),_.lookAt(-4.9,-3.7,1.3),_.updateMatrixWorld(!0);function f(B,W,G,A){const O=new yt;O.name=B,p.add(O);const N=new au;return N.setFromCamera(new Ae(2*W-1,1-2*G),_),N.ray.intersectPlane(g,O.position),O.rotation.y=A,O}function m(B,W,G,A=0,O=0,N=0){const K=new Lt(W,G);return K.position.set(A,O,N),K.castShadow=!0,K.receiveShadow=!0,B.add(K),K}function v(B,W,G,A,O,N=0,K=0,ne=0,V=.08){return m(B,new Ea(W,G,A,3,Math.min(V,G*.48,W*.48,A*.48)),O,N,K,ne)}function y(B,W,G){const A=document.createElement("canvas");A.width=B,A.height=W,G(A.getContext("2d"));const O=new Vn(A);return O.colorSpace=kt,O.anisotropy=8,O}function x(B,W,G,A,O,N,K){const ne=m(B,new li(W,G),new Xt({map:A,transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),O,N,K);return ne.rotation.x=-Math.PI/2,ne.castShadow=!1,ne}function w(B,W,G,A,O,N,K,ne="#f3ebd2",V=85){return x(B,W,G,y(256,128,J=>{J.fillStyle=ne,J.textAlign="center",J.textBaseline="middle",J.font="600 "+V+"px Arial",J.fillText(A,128,65,248)}),O,N,K)}const b=f("Full-size pocket calculator",.52,.805,1.03);v(b,3.62,.38,6.65,i,0,.2,0,.24),v(b,3.56,.25,6.57,n,0,.42,0,.23),v(b,3.06,.105,1.23,r,0,.57,-2.22,.09);const M=y(640,240,B=>{B.fillStyle="#b5bc9e",B.fillRect(0,0,640,240);const W=B.createLinearGradient(0,0,0,240);W.addColorStop(0,"rgba(46,68,45,.18)"),W.addColorStop(.35,"rgba(255,255,230,.05)"),W.addColorStop(1,"rgba(255,255,230,.18)"),B.fillStyle=W,B.fillRect(0,0,640,240),B.fillStyle="#253c30",B.textAlign="right",B.textBaseline="middle",B.font="bold 125px Consolas, monospace",B.fillText("48",592,135),B.textAlign="left",B.font="30px Arial",B.fillText("M",27,36)});v(b,2.82,.08,1.04,t("#afbc9d",.25),0,.62,-2.22,.03),x(b,2.73,.96,M,0,.663,-2.22),w(b,2.5,.26,"POCKET  •  8 DIGIT",0,.557,-3,"#e7ddc7",58),[["MC","MR","M+","AC"],["7","8","9","÷"],["4","5","6","×"],["1","2","3","−"],["0",".","=","+"]].forEach((B,W)=>B.forEach((G,A)=>{const O=(A-1.5)*.8,N=-.92+W*.73,K=G==="AC"?c:G==="="||A===3?a:W===0?r:o;v(b,.7,.17,.58,i,O,.565,N,.085),v(b,.65,.155,.535,K,O,.68,N,.075),w(b,.6,.47,G,O,.759,N,W===0||A===3||G==="="?"#fff5db":"#28372d",G.length>1?61:98)}));const C=f("Transparent 30 cm metric ruler",.46,.125,.045);C.scale.set(1.36,1,1.22);const R=new Wn({color:"#c0ddd0",roughness:.19,metalness:0,transparent:!0,opacity:.32,depthWrite:!1,clearcoat:1,clearcoatRoughness:.08}),D=new Xt({color:"#a5c8bd",roughness:.23,transparent:!0,opacity:.55,depthWrite:!1}),L=13.1,z=1.18,U=v(C,L,.105,z,R,0,.065,0,.04);U.castShadow=!1,U.renderOrder=2;for(const B of[-z/2,z/2]){const W=v(C,L,.07,.026,D,0,.075,B,.012);W.castShadow=!1}const Y=y(2048,192,B=>{B.strokeStyle="#334d46",B.fillStyle="#253f38",B.lineWidth=1.8,B.font="27px Arial",B.textAlign="center",B.textBaseline="top";for(let W=0;W<=300;W++){const G=49+1950*W/300,A=W%10===0?62:W%5===0?43:24;B.beginPath(),B.moveTo(G,8),B.lineTo(G,8+A),B.stroke(),W%10===0&&B.fillText(String(W/10),G,81)}B.font="23px Arial",B.textAlign="left",B.fillText("cm",20,152),B.textAlign="right",B.fillText("30 cm  •  CLEAR",2020,151),B.strokeStyle="rgba(255,255,255,.73)",B.lineWidth=4,B.beginPath(),B.moveTo(8,186),B.lineTo(2040,186),B.stroke()}),X=x(C,L,z,Y,0,.126,0);X.renderOrder=3;function Z(B,W,G,A,O,N){const K=G.clone().sub(W),ne=m(B,new cs(O,A,K.length(),20),N);return ne.position.copy(W.clone().add(G).multiplyScalar(.5)),ne.quaternion.setFromUnitVectors(new P(0,1,0),K.normalize()),ne}function te(B,W,G,A=.19){Z(B,new P(W,.2,0),new P(G,.2,0),A*.64,A,h);for(const O of[W+.12,G-.13])m(B,new bn(A,16,10),h,O,.2,0).scale.set(.53,1,1)}function ee(B,W,G,A=.065,O=.1){const N=new to;N.moveTo(W[0][0],-W[0][1]),W.slice(1).forEach(ne=>N.lineTo(ne[0],-ne[1])),N.closePath();const K=m(B,new tr(N,{depth:A,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3,steps:1}),G,0,O,0);return K.rotation.x=-Math.PI/2,K}const oe=f("Broad wooden modelling tool",.21,.235,.18);oe.scale.setScalar(1.17),te(oe,-2.8,.9,.18),ee(oe,[[.6,-.12],[1.55,-.28],[2.32,-.39],[2.75,-.25],[2.89,0],[2.74,.24],[2.28,.36],[1.52,.23],[.6,.11]],d,.07,.14);const ue=f("Steel ribbon pottery loop tool",.82,.845,-.17);ue.scale.setScalar(1.1),te(ue,-2.9,.6,.205),Z(ue,new P(.46,.2,0),new P(1.02,.2,0),.21,.16,l);const de=new Yi([[.96,0],[1.28,-.43],[2.12,-.59],[2.7,-.28],[2.81,0],[2.7,.28],[2.12,.59],[1.28,.43],[.96,0]].map(B=>new P(B[0],.14,B[1])),!1,"centripetal");m(ue,new Li(de,40,.046,8,!1),l);const ge=f("Rounded metal palette sculpting spatula",.83,.165,-.22);ge.scale.setScalar(1.2),te(ge,-2.5,.3,.18),Z(ge,new P(.12,.2,0),new P(.84,.14,0),.18,.085,u),ee(ge,[[.65,-.07],[1.26,-.18],[2.03,-.25],[2.59,-.16],[2.74,0],[2.59,.16],[2.03,.25],[1.26,.18],[.65,.07]],l,.058,.1);const j=t("#bd7650",.95);for(const[B,W,G,A]of[[ue,2.15,.52,.09],[oe,2.47,.12,.1],[ge,2.19,-.12,.08]])m(B,new bn(A,10,8),j,W,.19,G).scale.set(1.9,.25,.95);function he(B,W,G,A=0,O=0,N=!1){const K=y(256,256,V=>{V.clearRect(0,0,256,256),V.filter="blur(13px)",V.fillStyle="rgba(50,29,14,.35)",N?(V.beginPath(),V.roundRect(32,30,192,196,23),V.fill()):(V.beginPath(),V.ellipse(128,128,99,57,0,0,Math.PI*2),V.fill())}),ne=m(B,new li(W,G),new zn({map:K,transparent:!0,depthWrite:!1}),A,.009,O);ne.rotation.x=-Math.PI/2,ne.castShadow=!1,ne.receiveShadow=!1}return he(b,4.45,7.55,.14,.1,!0),he(oe,6.6,.94,.03,0),he(ue,6.6,1.03,.04,0),he(ge,6.3,.95,.03,0),document.documentElement.dataset.cwStudioProps=String(p.children.length),p}const gc={journey:"Start journey",practice:"Practice",workshop:"Clay Workshop",settings:"Settings"},Kt=document.documentElement,Ds=s=>(s=xt.clamp(s,0,1),s*s*(3-2*s)),Rn=s=>s.replace(/[^a-z0-9]/gi,"").toLowerCase(),wy={"Ivory hand kneaded clay":"#e4c29a","Sage hand pressed clay":"#60794c","Cream lettering":"#fff0cf","Umber lettering":"#57341e","Base earth":"#b17a56","Warm sandstone cap":"#d9a569","Dark wooden tool":"#95643d",Terracotta:"#c26038","Shaded sand":"#c9975b","Deep red clay":"#a54b2b","Natural blond sculptor workbench":"#c7986a","Logo sandstone clay tone 1":"#a9512c","Logo sandstone clay tone 2":"#b46236","Logo sandstone clay tone 3":"#9e4b2b","Logo sandstone clay tone 4":"#bd6b3b"},Ty=["#a85a40","#b98c4d","#b26b4e","#c3884e","#a45c43","#c99b60","#bb7052","#b68b5a"];function Ey(s,e,t){const n=s.camera,i=s.scene,r=matchMedia("(prefers-reduced-motion: reduce)").matches,o=new yt;o.name="Workbench physical interface",i.add(o),o.visible=!1;const a=new yt;o.add(a);const c=new yt;o.add(c);const l=new yt;o.add(l);const u=new Map,h=new Map,d=document.createElement("nav");d.id="cw-menu",d.setAttribute("aria-label","Clay Workbench menu"),document.body.append(d);const p=document.createElement("nav");p.id="cw-compact",p.setAttribute("aria-label","Clay Workbench compact menu"),p.innerHTML="<h1>Clay Leap</h1>",document.body.append(p);const g=document.createElement("button");g.id="cw-back",g.textContent="← Workbench",g.hidden=!0,document.body.append(g);const _=document.createElement("div");_.id="cw-loading",_.textContent="Preparing the clay workbench…",document.body.append(_),Kt.classList.add("cw-loading");let f=!1,m=!1,v=!1,y=0,x=0,w="journey",b="title",M=!1;const S=new P,C=new ln;let R=36;const D=new Map,L=new Map,z=If();function U(){const q=document.createElement("canvas");q.width=q.height=512;const ie=q.getContext("2d"),ce=z.roughnessMap.image.getContext("2d").getImageData(0,0,512,512).data,Q=ie.createImageData(512,512);for(let Ue=0;Ue<512*512;Ue++){const Xe=Ue%512,H=Math.floor(Ue/512),ct=xt.clamp(234+(ce[Ue*4]-218)*.85+5*Math.sin(Xe*.043+H*.038)+4*Math.cos(H*.063-Xe*.026),177,255);Q.data[Ue*4]=Q.data[Ue*4+1]=Q.data[Ue*4+2]=ct,Q.data[Ue*4+3]=255}ie.putImageData(Q,0,0);const pe=new Vn(q);return pe.colorSpace=kt,pe.wrapS=pe.wrapT=Qn,pe.anisotropy=4,pe}function Y(){const q=document.createElement("canvas");q.width=q.height=512;const ie=q.getContext("2d");ie.fillStyle="#b98a59",ie.fillRect(0,0,512,512);let ce=77;const Q=()=>(ce=Math.imul(ce,1664525)+1013904223>>>0)/4294967296;for(let Ue=0;Ue<420;Ue++){const Xe=Q()*512;ie.fillStyle="rgba(98,65,37,"+(.025+Q()*.075)+")",ie.fillRect(0,Xe,512,.4+Q()*1.6)}const pe=new Vn(q);return pe.colorSpace=kt,pe.wrapS=pe.wrapT=Qn,pe.anisotropy=4,pe}const X=U(),Z=Y(),te=new Set,ee=by(o,Z),oe=new Map,ue=new Map;ee.traverse(q=>{if(q instanceof Lt){ue.set(q,q.castShadow);for(const ie of Array.isArray(q.material)?q.material:[q.material])oe.has(ie)||(oe.set(ie,ie.opacity),ie.transparent||(ie.alphaHash=!0,ie.needsUpdate=!0))}});function de(q){ee.visible=q>.002;for(const[ie,ce]of oe)ie.opacity=ce*q;for(const[ie,ce]of ue)ie.castShadow=ce&&q>.82}function ge(q){!(q instanceof Xt)||te.has(q)||(te.add(q),q.color.set(wy[q.name]??"#b98150"),q.roughness=.92,q.metalness=0,q.name.toLowerCase().includes("wood")||q.name.toLowerCase().includes("workbench")?(q.map=Z,q.color.set("#ffffff"),q.roughness=.78):q.name!=="Cream lettering"&&q.name!=="Umber lettering"&&(q.map=X,q.normalMap=z.normalMap,q.roughnessMap=z.roughnessMap,q.normalScale.setScalar(q.name.startsWith("Logo")?1.9:.78)),q.needsUpdate=!0)}const j=q=>q.startsWith("LogoLetter")||Rn(q).startsWith("logoletter")||Rn(q).startsWith("handpressedtitleplaque")||Rn(q).startsWith("claykey")||Object.values(gc).some(ie=>Rn(ie)===Rn(q));new Cf().loadAsync(Sy).then(q=>{const ie=[];q.scene.updateMatrixWorld(!0),q.scene.traverse(Q=>{Q instanceof Lt&&ie.push(Q)});for(const Q of ie){if(/^(sculptingtool|wiretool|claymodellingtool)/.test(Rn(Q.name)))continue;const pe=Q.matrixWorld.clone();Q.removeFromParent(),(j(Q.name)?c:Rn(Q.name).startsWith("canyonbase")?l:a).add(Q),pe.decompose(Q.position,Q.quaternion,Q.scale),Q.castShadow=!Rn(Q.name).startsWith("workbench"),Q.receiveShadow=!0;for(const H of Array.isArray(Q.material)?Q.material:[Q.material])ge(H);const Xe=Q.name.match(/LogoLetter[_ ]?(\d+)/i);if(Xe){const H=Number(Xe[1])-1;if(H>=0&&H<8){const ct=nt=>{const ot=nt.clone();return ot instanceof Xt&&(ot.color.set(Ty[H]),ot.name="Individual clay letter "+(H+1),ot.needsUpdate=!0),ot};Q.material=Array.isArray(Q.material)?Q.material.map(ct):ct(Q.material)}}for(const[H,ct]of Object.entries(gc))Rn(Q.name)===Rn("Clay key "+ct)&&h.set(H,Q);Rn(Q.name)==="workbench"&&(Q.scale.x*=1.8,Q.scale.z*=2.65)}if(h.size!==4)throw Error("Missing physical menu tile");a.scale.setScalar(2.15),a.position.set(-5,-5.6,0),c.scale.setScalar(2.35),c.position.set(-8.4,-5.6,0),l.scale.set(3.2,1,1.95),l.position.set(-6.8,-5.62,0),o.updateMatrixWorld(!0),f=!0,_.hidden=!0,Kt.classList.remove("cw-loading"),Kt.dataset.cwReady="true",Kt.dataset.cwLetters=String(ie.filter(Q=>Rn(Q.name).startsWith("logoletter")).length);const ce=ie.filter(Q=>Rn(Q.name).startsWith("logoletter")).sort((Q,pe)=>Q.name.localeCompare(pe.name)).map(Q=>{const pe=Array.isArray(Q.material)?Q.material[0]:Q.material;return pe instanceof Xt?"#"+pe.color.getHexString():""});Kt.dataset.cwLetterColors=ce.join(",")}).catch(q=>{console.error(q),_.hidden=!0,Kt.classList.remove("cw-loading"),v=!0,Kt.classList.remove("cw-title")});function he(){const q=n.aspect<.85,ie=q?new P(0,32,26):new P(-4.9,21.4,23.8),ce=q?new P(0,-1,0):new P(-4.9,-3.7,1.3),Q=new ln().setFromRotationMatrix(new mt().lookAt(ie,ce,new P(0,1,0))),pe=xt.radToDeg(2*Math.atan(Math.tan(xt.degToRad(32.8/2))*(16/9)/n.aspect));return{pos:ie,q:Q,fov:q?50:pe}}function B(){if(!(!f||m||v||b!=="title")){n.updateMatrixWorld(!0);for(const[q,ie]of h){const ce=new Gn().setFromObject(ie),Q=[];for(const ot of[ce.min.x,ce.max.x])for(const Re of[ce.min.z,ce.max.z])Q.push(new P(ot,ce.max.y,Re).project(n));const pe=Q.map(ot=>(ot.x+.5*2)*innerWidth/2),Ue=Q.map(ot=>(1-ot.y)*innerHeight/2),Xe=Math.min(...pe),H=Math.max(...pe),ct=Math.min(...Ue),nt=Math.max(...Ue);Object.assign(u.get(q).style,{left:(Xe+H)/2+"px",top:(ct+nt)/2+"px",width:Math.max(44,H-Xe)+"px",height:Math.max(44,nt-ct)+"px"})}}}function W(q){if(!(!f||m||b!=="title"||v)){if(q==="settings"){v=!0,g.hidden=!1,Kt.classList.remove("cw-title");return}if(q==="workshop"){e(q);return}w=q,m=!0,M=!1,y=0,x=0,t(q),S.copy(n.position),C.copy(n.quaternion),R=n.fov,Kt.classList.add("cw-flight"),Kt.dataset.cwMode="flight",Kt.dataset.cwChoice=q}}for(const[q,ie]of Object.entries(gc)){const ce=q,Q=document.createElement("button");Q.setAttribute("aria-label",ie),Q.dataset.choice=q,Q.addEventListener("click",()=>W(ce)),d.append(Q),u.set(ce,Q);const pe=document.createElement("button");pe.textContent=ie,pe.dataset.choice=q,pe.addEventListener("click",()=>W(ce)),p.append(pe)}g.addEventListener("click",()=>{v=!1,g.hidden=!0});function G(){Kt.dataset.cwProgress=x.toFixed(4),Kt.dataset.cwCameraX=n.position.x.toFixed(4),Kt.dataset.cwCameraY=n.position.y.toFixed(4),Kt.dataset.cwCameraZ=n.position.z.toFixed(4),Kt.dataset.cwQuat=n.quaternion.toArray().map(q=>q.toFixed(6)).join(","),Kt.dataset.cwFov=n.fov.toFixed(3)}function A(){for(const[q,ie]of D)q.visible=ie;D.clear();for(const[q,ie]of L)q.opacity=ie.opacity,q.transparent=ie.transparent,q.depthWrite=ie.depthWrite;L.clear()}function O(q){D.has(q)||D.set(q,q.visible),q.visible=!1}function N(q,ie){if(ie<=.002){O(q);return}ie>=.998||q.traverse(ce=>{if(ce instanceof Lt)for(const Q of Array.isArray(ce.material)?ce.material:[ce.material]){L.has(Q)||L.set(Q,{opacity:Q.opacity,transparent:Q.transparent,depthWrite:Q.depthWrite});const pe=L.get(Q);Q.opacity=pe.opacity*ie,Q.transparent=!0,Q.depthWrite=!1}})}function K(q,ie){b=q;const ce=f&&q==="title"&&!v;if(Kt.classList.toggle("cw-title",ce),Kt.classList.toggle("cw-flight",m),q!=="title"){v=!1,g.hidden=!0,o.visible=!1,m=!1,x=1,Kt.dataset.cwMode="game",G();return}if(!ce){o.visible=!1,Kt.dataset.cwMode="settings";return}if(o.visible=!0,m){y+=Math.min(.065,Math.max(0,ie)),x=Math.min(1,y/(r?.01:2.45));const pe=Ds(x),Ue=n.position.clone(),Xe=n.quaternion.clone(),H=n.fov,ct=S,nt=S.clone().add(new P(7,-2,-3)),ot=Ue.clone().add(new P(0,5,4)),Re=Ue,St=1-pe;n.position.copy(ct).multiplyScalar(St*St*St).addScaledVector(nt,3*St*St*pe).addScaledVector(ot,3*St*pe*pe).addScaledVector(Re,pe*pe*pe);const Fe=new P(0,0,-1).applyQuaternion(Xe),Ye=Ue.clone().addScaledVector(Fe,-Ue.z/Fe.z),I=new P(0,0,-1).applyQuaternion(C),re=S.clone().addScaledVector(I,-S.z/I.z).lerp(Ye,pe);x>=1?n.quaternion.copy(Xe):n.lookAt(re),n.fov=xt.lerp(R,H,pe),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),x>=1&&!M&&(M=!0,queueMicrotask(()=>{m=!1,Kt.classList.remove("cw-flight"),Kt.classList.add("cw-reveal"),e(w),setTimeout(()=>Kt.classList.remove("cw-reveal"),650)}))}else{const Q=he();n.position.copy(Q.pos),n.quaternion.copy(Q.q),n.fov=Q.fov,n.updateProjectionMatrix(),n.updateMatrixWorld(!0),y=0,x=0,Kt.dataset.cwMode="title",B()}G()}const ne=i.fog instanceof xa?i.fog:null,V=(ne==null?void 0:ne.near)??18,J=(ne==null?void 0:ne.far)??53;function le(q){if(!f||q!=="title"||v){ne&&(ne.near=V,ne.far=J),o.visible=!1;return}const ie=m?Ds((x-.37)/.4):0;a.position.y=-5.6,c.position.y=-5.6,l.position.y=-5.62,o.visible=!0,N(c,1-Ds((x-.25)/.4)),N(a,1-ie),de(1-Ds((x-.36)/.26)),N(l,1-Ds((x-.82)/.16)),ne&&(ne.near=xt.lerp(95,V,ie),ne.far=xt.lerp(150,J,ie));const ce=Ds((x-.43)/.48);for(const Q of i.children)Q!==o&&(Q.userData.cwBackdrop?N(Q,ce):Q.userData.cwStone&&Q.position.x>9.6&&x<.76&&O(Q))}return{get flying(){return m},restore:A,cameraStep:K,beforeDraw:le}}function Ay(){const s=[],n=(x,w)=>.105*Math.sin(x*.71+w)+.074*Math.sin(x*1.83+w*2)+.046*Math.cos(x*2.91+w);for(let x=0;x<=28;x++){const w=x/28,b=-5.02+10.02*w,M=.17*Math.exp(-((b-1.75)**2)/.11)+.095*Math.exp(-((b+2.65)**2)/.12);s.push([b,1.78+n(x,1.2)-M+.075*Math.sin(b*.84)])}for(let x=0;x<=9;x++){const w=x/9,b=1.49-3.03*w,M=1-xt.smoothstep(Math.abs(b-.23),.68,1.42),S=5.325-.2*(1-M)-.1*Math.sin(x*1.52+1.3)**2*(1-M);s.push([S,b])}for(let x=0;x<=28;x++){const w=x/28,b=4.99-10*w,M=.19*Math.exp(-((b+1.5)**2)/.14)+.13*Math.exp(-((b-3.02)**2)/.18);s.push([b,-1.79+n(x,3.6)+M+.045*Math.cos(b*1.5)])}for(let x=0;x<=9;x++){const w=x/9,b=-1.5+3.03*w;s.push([-5.26+.11*Math.sin(x*1.21+1.3)+.06*Math.cos(x*2.3),b])}const i=s.length,r=[],o=[],a=[],c=[],l=(x,w)=>{const b=xt.smoothstep(Math.abs(w-.23),.64,1.72),M=.5+.5*Math.sin(x*3.1+w*2.2+.4)*Math.cos(w*4.3-x*.71);return-b*(.02+.065*M)},u=(x,w,b,M)=>{const S=.048*Math.sin(x*1.32+b*1.62)+.03*Math.sin(x*4.2-b*2.6)+.019*Math.cos(x*8.4+b*5.1),C=.045*Math.sin(w*35+x*1.2+Math.sin(b*2.5)),R=M?.94+S:.83+S+C;return[R,R*(M?.99:.95),R*(M?.96:.89)]},h=[{sx:.943,sz:.88,y:-.56,w:.7,top:!1},{sx:.971,sz:.94,y:-.45,w:1.05,top:!1},{sx:.99,sz:.965,y:-.32,w:.66,top:!1},{sx:1,sz:1.01,y:-.22,w:.85,top:!1},{sx:1,sz:1,y:-.1,w:.45,top:!1},{sx:.997,sz:.98,y:0,w:0,top:!0},{sx:.985,sz:.89,y:0,w:0,top:!0},{sx:.82,sz:.72,y:0,w:0,top:!0},{sx:.6,sz:.53,y:0,w:0,top:!0},{sx:.37,sz:.32,y:0,w:0,top:!0},{sx:.14,sz:.12,y:0,w:0,top:!0}];for(let x=0;x<h.length;x++){const w=h[x];for(let b=0;b<i;b++){const[M,S]=s[b],C=.024*Math.sin(b*.81+x*1.18)+.018*Math.cos(b*1.94-x*.74),R=xt.clamp(M*w.sx+Math.sign(M)*C*w.w,-5.325,5.325),D=S*w.sz+Math.sign(S)*C*w.w,L=w.top?l(R,D):w.y+w.w*(.042*Math.sin(b*.55+x*.82)+.027*Math.cos(b*1.51-x));if(r.push(R,L,D),o.push(...u(R,L,D,w.top)),a.push(R/11.1+.5,D/4.6-L*.22+.5),x){const z=(x-1)*i+b,U=(x-1)*i+(b+1)%i,Y=x*i+b,X=x*i+(b+1)%i;c.push(z,U,Y,U,X,Y)}}}const d=r.length/3;r.push(0,0,0),o.push(...u(0,0,0,!0)),a.push(.5,.5);const p=(h.length-1)*i;for(let x=0;x<i;x++)c.push(p+x,p+(x+1)%i,d);const g=r.length/3;r.push(0,-.56,0),o.push(.76,.72,.68),a.push(.5,.65);for(let x=0;x<i;x++)c.push(x,g,(x+1)%i);const _=new qt;_.setAttribute("position",new gt(r,3)),_.setAttribute("color",new gt(o,3)),_.setAttribute("uv",new gt(a,2)),_.setIndex(c),_.computeVertexNormals(),_.computeBoundingBox(),_.computeBoundingSphere();const f=new Lt(_,new zn);f.updateMatrixWorld(!0);const m=new au;let v=0,y=0;for(let x=0;x<=60;x++)for(const w of[-.28,.23,.64]){const b=-5+10.18*x/60;m.set(new P(b,1,w),new P(0,-1,0));const M=m.intersectObject(f,!1)[0];if(!M)throw Error("Starting slab walk lane missing support: "+b+","+w);y=Math.max(y,Math.abs(M.point.y)),v++}if(f.material.dispose(),y>.025)throw Error("Starting slab lane moved: "+y);return document.documentElement.dataset.cwSlabLane=JSON.stringify({samples:v,max:y,triangles:c.length/3,lip:_.boundingBox.max.x-4.05}),_}function Ry(){const t=(p,g)=>{let _=Math.imul(p+193,1597334677)^Math.imul(g+619,3812015801);return _=Math.imul(_^_>>>16,2246822519),((_^_>>>13)>>>0)/4294967295},n=p=>p*p*(3-2*p),i=(p,g)=>{const _=Math.floor(p),f=Math.floor(g),m=n(p-_),v=n(g-f);return xt.lerp(xt.lerp(t(_,f),t(_+1,f),m),xt.lerp(t(_,f+1),t(_+1,f+1),m),v)},r=new Float32Array(524288),o=new Float32Array(1024*512),a=[[-.25,.22,.16,.12],[.12,.67,.12,.08],[.57,.32,.2,-.08],[.78,.78,.16,.06],[.44,.87,.11,-.13],[.91,.24,.11,.17]];for(let p=0;p<512;p++)for(let g=0;g<1024;g++){const _=g/1023,f=p/511,m=i(_*5.9,f*3.8),v=i(_*12.5+7,f*8.7+2),y=i(_*34+11,f*18+9),x=f+.11*(m-.5)+.038*Math.sin(_*12+.5),b=.5+.5*Math.sin(x*31+_*3.4+.6*Math.sin(_*15+f*7)),M=Math.pow(b,6)*(.3+.7*i(_*9+3,f*4.3));let S=.78*(m-.5)+.33*(v-.5)+.12*(y-.5)+.05*(i(_*120,f*65)-.5)+.19*M,C=0;for(const[R,D,L,z]of a){const U=_-R,Y=f-D,X=U*Math.cos(z)+Y*Math.sin(z),Z=-U*Math.sin(z)+Y*Math.cos(z),te=Math.max(0,1-(X/L)**2),ee=Z-.012*Math.sin(X/L*4);C+=te*te*(Math.exp(-((ee/.005)**2))-.45*Math.exp(-(((ee-.008)/.008)**2)))}S-=.25*C,r[p*1024+g]=S,o[p*1024+g]=.935+.075*(m-.5)+.06*(v-.5)+.023*(y-.5)-.033*M-.06*C}const c=Array.from({length:3},()=>{const p=document.createElement("canvas");p.width=1024,p.height=512;const g=p.getContext("2d");return{c:p,g,i:g.createImageData(1024,512)}}),l=(p,g)=>r[xt.clamp(g,0,511)*1024+xt.clamp(p,0,1023)];for(let p=0;p<512;p++)for(let g=0;g<1024;g++){const _=(p*1024+g)*4,f=o[p*1024+g],m=r[p*1024+g];c[0].i.data.set([255*f,255*f*.987,255*f*.963,255],_);const v=(l(g-1,p)-l(g+1,p))*6.5,y=(l(g,p+1)-l(g,p-1))*5,x=Math.hypot(v,y,1);c[1].i.data.set([128+127*v/x,128+127*y/x,128+127/x,255],_);const w=xt.clamp(232+22*m,213,249);c[2].i.data.set([w,w,w,255],_)}const[u,h,d]=c.map(({c:p,g,i:_})=>{g.putImageData(_,0,0);const f=new Vn(p);return f.anisotropy=8,f});return u.colorSpace=kt,{map:u,normalMap:h,roughnessMap:d}}const _c=[{sky:["#5194ac","#93bdbd","#ecd8ac","#edaf8b"],glow:"#fff2bc",fog:"#e4c7ab",landscape:["#a0a0aa","#a7867a","#94a093"],bank:["#af563d","#a7442f","#c2744b","#df8954"],stone:["#dc8957","#c6a355","#b5788c"],seam:["#b16248","#a07a43","#8f586f"],stream:["#6f9b91","#a7ba9b"],key:"#ffd6a3",keyHeight:8,fill:"#a9d6f0",cloud:"#e3e0c4",motif:["#657650","#859164","#a3a374"],accent:"#f4cf8e"},{sky:["#507e69","#83a992","#bece9d","#e1d9b6"],glow:"#eef6b7",fog:"#adc3a3",landscape:["#889b84","#5f8f74","#617e54"],bank:["#6e5f43","#5c5140","#92664a","#788b52"],stone:["#9cb969","#7fa795","#c19874"],seam:["#627c43","#4d7b71","#946747"],stream:["#5f9d8e","#a5c8a5"],key:"#f9eaba",keyHeight:10.8,fill:"#b4e6da",cloud:"#d9dfb5",motif:["#5c8646","#a35044","#e4d6b1"],accent:"#def0a1"},{sky:["#936f9a","#d28786","#f3bc77","#e38e63"],glow:"#fff0b2",fog:"#e8b095",landscape:["#b18b9f","#bd7d71","#98747d"],bank:["#a75555","#834550","#c27152","#d58862"],stone:["#ecac66","#d87972","#a982b0"],seam:["#aa623a","#8f444d","#6c567a"],stream:["#af7f87","#e3b297"],key:"#ffc587",keyHeight:5.9,fill:"#c4b4ed",cloud:"#edb8a2",motif:["#ad6556","#d48969","#674866"],accent:"#ffd18a"},{sky:["#24365e","#465d88","#7383aa","#b197af"],glow:"#ffcabc",fog:"#697ba1",landscape:["#7584a8","#556a94","#627fb0"],bank:["#3d6385","#414f83","#4a758f","#73a4ae"],stone:["#5db9bc","#7797e9","#d1ad80"],seam:["#486f96","#465e9c","#8e7680"],stream:["#47778f","#92d1cf"],key:"#ffcea5",keyHeight:7.6,fill:"#a8c7ff",cloud:"#8e90b3",motif:["#568b8c","#df9e60","#ffe4a1"],accent:"#83f0da"},{sky:["#1a2142","#2c3769","#5a5791","#a27887"],glow:"#dba9ee",fog:"#595581",landscape:["#69638a","#575781","#585388"],bank:["#564b78","#403c6a","#655184","#826699"],stone:["#a18acf","#7a9ed0","#e2a663"],seam:["#675480","#405877","#94704f"],stream:["#6761a0","#b3a4da"],key:"#ffc98d",keyHeight:9.5,fill:"#b0c1ff",cloud:"#81749f",motif:["#806bab","#c37457","#ffbd6e"],accent:"#ffc778"}],Cy=[[],[[0,-.77],[.53,-.75],[.79,-.62],[1,-.36],[.99,-.26],[.93,-.14],[.71,-.045],[.55,0],[0,0]],[[0,-.79],[.65,-.79],[.82,-.72],[.87,-.47],[1,-.4],[1,-.23],[.96,-.13],[.83,0],[0,0]],[[0,-.73],[.72,-.73],[.83,-.64],[.83,-.52],[.93,-.48],[.94,-.36],[.85,-.32],[.85,-.26],[1,-.22],[1,-.14],[.86,-.035],[.76,0],[0,0]],[[0,-.91],[.61,-.91],[.68,-.76],[.68,-.63],[.79,-.58],[.8,-.44],[.91,-.4],[.93,-.29],[1,-.23],[1,-.15],[.86,0],[0,0]]];function Py(s,e){const t=Cy[s],n=s===2?6:s===4?8:24,i=new ya(t.map(([c,l])=>new Ae(c,l)),n);i.scale(1.28+e*.025,1,1.02-e*.035),i.rotateY(s===2?Math.PI/6:.16+e*.16);const r=i.attributes.position,o=i.attributes.uv,a=new Float32Array(r.count*3);for(let c=0;c<r.count;c++){const l=r.getX(c),u=r.getY(c),h=r.getZ(c),d=1+.031*Math.sin(l*4.1+h*3.2+e*2+u*2)+.013*Math.cos(h*7.1-u*5);r.setXYZ(c,l*d,u,h*d),o.setXY(c,o.getX(c)*1.9+e*.34,o.getY(c)*.62+e*.19);const p=s>=3&&u<-.22&&u>-.55?.13:0,g=Math.max(.45,.97+u*.33-p+(d-1)*.6);a[c*3]=g,a[c*3+1]=g*(1-p*.3),a[c*3+2]=g*(1-p*.5)}return i.setAttribute("color",new un(a,3)),i.computeBoundingBox(),i.computeBoundingSphere(),i}function Ly({width:s,height:e,depth:t,radius:n=.25,segments:i=3,softness:r=.11,seed:o=1,flatTop:a=!1}){const c=new Ea(s,e,t,i,n),l=c.attributes.position,u=c.attributes.normal,h=c.attributes.uv,d=new Float32Array(l.count*3),p=Math.sin(o*53.19)*.75+.11,g=Math.cos(o*23.37)*.75+.42,_=new qe;for(let f=0;f<l.count;f++){const m=l.getX(f),v=l.getY(f),y=l.getZ(f),x=u.getX(f),w=u.getY(f),b=u.getZ(f),M=Math.sin(m*2.05+v*1.73+y*1.7+o*1.7),S=Math.sin(m*3.15-v*2.45+y*2.3-o*2.3),C=v/e+.5,R=(1-Math.max(0,w)**2)*(.62+.38*Math.sin(Math.PI*C)),D=r*(.71*M+.29*S)*R,L=a?.91+.09*C:1,z=a?0:D*w*.7;l.setXYZ(f,m*L+x*D,v+z-(a?e/2:0),y*L+b*D);const U=Math.floor(f/(l.count/6)),Y=U<2?t:s,X=U===2||U===3?t:e;h.setXY(f,p+h.getX(f)*Y/3,g+h.getY(f)*X/3);const Z=Math.sin(m*1.8+v*3.3+y*1.2+o)*.035+S*.025,te=.89+.12*C+(.025+.025*R)*M+Z*R;_.setRGB(te,te*(.96+.042*C),te*(.93+.06*C)),d.set([_.r,_.g,_.b],f*3)}return l.needsUpdate=!0,c.setAttribute("color",new un(d,3)),c.computeBoundingBox(),c.computeBoundingSphere(),c}function Iy(){const s=new to;return s.moveTo(0,.24),s.quadraticCurveTo(.36,.26,.87,.12),s.lineTo(.69,-.015),s.lineTo(.83,-.17),s.quadraticCurveTo(.36,-.09,0,-.18),s.closePath(),new tr(s,{depth:.025,bevelEnabled:!0,bevelSize:.018,bevelThickness:.017,bevelSegments:1,curveSegments:5,steps:1})}function Ny(){const s=new Yi([new P(-.95,.03,0),new P(-.91,.78,-.04),new P(-.59,1.68,.045),new P(.02,1.97,.07),new P(.65,1.66,-.06),new P(.96,.81,.02),new P(1.02,.04,0)]);return new Li(s,14,.24,7,!1)}function Dy(s){const e=new yt;s.add(e);const t=new It,n=new Xt({roughness:.93}),i=new Xt({roughness:.8,emissive:"#bc6d2c",emissiveIntensity:.55}),r=new bn(1,9,6),o=new cs(.56,.78,1,7),a=new jl(1,1,7),c=Ny(),l=Iy(),u=Ly({width:.63,height:.34,depth:.55,radius:.14,segments:2,softness:.06}),h=new dn(r,n,90),d=new dn(o,n,32),p=new dn(a,n,16),g=new dn(c,n,8),_=new dn(l,n,8),f=new dn(r,i,32),m=[h,d,p,g,_,f];for(const de of m)de.frustumCulled=!1,de.instanceMatrix.setUsage(Ws),de.count=0,e.add(de);const v=new yt;v.visible=!1,s.add(v);const y=new yt;v.add(y);const x=new Xt({color:"#bc6253",roughness:.89}),w=new Xt({color:"#bd795c",roughness:.94}),b=new Xt({color:"#956140",roughness:.91}),M=new Xt({color:"#f0bb59",roughness:.75}),S=new yt,C=new yt,R=new yt;function D(de,ge,j,he,B,W,G=1,A=1,O=1){const N=new Lt(ge,j);return N.position.set(he,B,W),N.scale.set(G,A,O),de.add(N),N}S.position.set(.62,1.35,.02),D(S,l,x,0,-.2,0),v.add(S),D(v,o,b,.62,.74,.02,.076,1.48,.076),D(v,r,M,.62,1.52,.02,.073,.088,.073),D(v,u,w,.62,.095,.02,.66,.64,.66),D(y,c,w,0,0,-.43,1.14,1.15,.94);for(const de of[-1,1])D(y,u,w,de*1.12,.13,-.43,1.12,1,1.05),D(y,r,M,de*1.13,1.23,-.2,.08,.09,.074);C.position.set(-1.1,1.12,-.18),R.position.set(1.1,1.12,-.18),D(C,l,x,0,0,0,-.83,.88,1),D(R,l,x,0,0,0,.83,.88,1),y.add(C,R),D(y,r,M,.02,2.32,-.32,.16,.16,.105);const L=[new qe,new qe,new qe],z=new qe;let U=-1,Y=0,X=Number.NaN;function Z(de,ge,j){U=de,Y=ge,X=Number.NaN;for(let he=0;he<L.length;he++)L[he].set(j.motif[he]);z.set(j.accent),x.color.copy(z).lerp(L[1],.45),w.color.set(j.stone[0]),M.color.copy(z),e.visible=U>=0}function te(de,ge,j,he,B,W,G,A,O=0,N=0){const K=de.count;t.position.set(j,he,B),t.scale.set(W,G,A),t.rotation.set(0,N,O),t.updateMatrix(),de.setMatrixAt(K,t.matrix),de.setColorAt(K,ge),de.count=K+1}function ee(de,ge){if(v.visible&&v.position.x>de-18&&v.position.x<de+18){const he=Math.sin(ge*4.6);S.rotation.y=.14+.34*he,C.rotation.y=-.2-.27*he,R.rotation.y=.19+.31*Math.sin(ge*4.6+.9)}if(U<0)return;const j=Math.floor(de/9);if(X!==j){X=j;for(const he of m)he.count=0;for(let he=-2;he<=3;he++){const B=X+he,W=B*1.87+Y*.77,G=B*9+3.15+Math.sin(W)*1.14,A=-2.87+Math.cos(W*.84)*.33,O=-6.9+Math.sin(W+1)*.51,N=.76+(1+Math.sin(W))*.22;if(U===0)te(d,L[0],G,A+.58,O,.27,1.22,.29,-.12),te(h,L[1],G-.04,A+1.17,O,.22,.25,.22),te(h,L[1],G-.28,A+.64,O,.18,.37,.17,.6),te(h,L[2],G+.31,A+.78,O,.17,.36,.16,-.55);else if(U===1){const K=N*3.25;te(d,L[1],G+1.25,A+K*.31,O-5.3,.48,K*.74,.48);for(let ne=0;ne<3;ne++)te(h,L[0],G+1.23+(ne-1)*.57,A+K*(.83+ne%2*.13),O-5.1,.95,.92*N,.82,(ne-1)*.15);for(let ne=0;ne<2+(Y%5>2?1:0);ne++){const V=(ne-.5)*.6,J=.56*N/(1+ne*.28);te(d,L[2],G+V,A+J*.5,O,.16,J,.16,V*.22),te(h,L[1],G+V+.03,A+J,O,J*.65,J*.35,J*.66,-V*.19);for(let le=0;le<3;le++)te(h,L[0],G+V+.3+(le-1)*.11,A+.21,O+.33,.066,.23+le*.027,.071,(le-1)*.58)}}else if(U===2)te(g,L[0],G+1.1,A-.25,O-7.8,1.58*N,2.05*N,1.52,-.06,-.2),te(h,L[1],G-.53,A+.08,O,.39,.19,.35,.19),te(h,L[2],G-.12,A+.18,O,.27,.32,.22,-.21),te(h,z,G-.21,A+.42,O,.19,.093,.14,-.13);else if(U===3){for(let K=0;K<3+(Y%5>2?1:0);K++){const ne=(.67+K*.18)*N,V=K*.27-.42;te(d,L[0],G+V,A+ne*.47,O,.075,ne,.07,V*-.38),te(f,L[2],G+V*1.16,A+ne,O,.13,.18,.13,.19),te(h,L[1],G+V*1.16,A+ne-.15,O,.135,.057,.14)}te(h,L[0],G+.83,A+.12,O+.53,.53,.16,.33,-.17),te(f,z,G+1.44,A+.83,O-.4,.045,.047,.041)}else{const K=2.8*N;te(p,L[0],G+1.1,A+K*.35,O-6.8,1.3,K,1.45,-.09),te(f,L[1],G+1.28,A+K*.71,O-6.08,.34,.45,.48),te(f,L[2],G+1.05,A+K*.83,O-6.65,.18,.21,.28),te(d,L[0],G+.45,A+.63,O,.11,1.29,.1),te(_,L[1],G+.45,A+1.05,O+.02,.78,.82,.74,-.14,.16),te(f,L[2],G+.42,A+1.31,O,.095,.11,.095)}}for(const he of m)he.count&&(he.instanceMatrix.needsUpdate=!0,he.instanceColor&&(he.instanceColor.needsUpdate=!0))}}function oe(de,ge,j,he){v.visible=de,de&&(y.visible=ge,v.position.set(j,he,ge?-.71:-.86))}function ue(){e.removeFromParent(),v.removeFromParent();for(const de of m)de.dispose();for(const de of[r,o,a,c,l,u])de.dispose();for(const de of[n,i,x,w,b,M])de.dispose()}return{setStage:Z,update:ee,setCheckpoint:oe,dispose:ue}}const Uy="#f0d6cc",Aa=Math.PI*2;function Fy(){const s=document.createElement("canvas");s.width=640,s.height=512;const e=s.getContext("2d");if(!e)throw new Error("The canyon sky needs Canvas 2D.");const t=new Vn(s);t.colorSpace=kt;const n=["#6395c2","#a9c8dd","#f8e5ca","#eeb5a7"],i=new qe,r=new qe;function o(a,c=0,l=-1){const u=c>0?(c-1)%5/4:0,h=l<=0?n:(a==null?void 0:a.sky)??n,d=e.createLinearGradient(0,0,0,512);a&&r.set(a.glow);for(let m=0;m<h.length;m++)i.set(h[m]),a&&i.lerp(r,u*(.025+m*.023)),d.addColorStop([0,.3,.64,1][m],i.getStyle());e.fillStyle=d,e.fillRect(0,0,640,512);const p=a?507-Math.sin(c*.62)*23:507,g=l===2?244-u*19:113-u*45,_=l<=0?"#fff0be":(a==null?void 0:a.glow)??"#fff2bc",f=e.createRadialGradient(p,g,8,p,g,l===2?222:176);if(f.addColorStop(0,_+(l===4?"96":"d5")),f.addColorStop(.19,_+(l===4?"44":"85")),f.addColorStop(1,_+"00"),e.fillStyle=f,e.fillRect(0,0,640,512),l<=0&&(e.beginPath(),e.arc(515,113,19,0,Aa),e.fillStyle="#fff1c8d8",e.fill()),l===4){for(let m=0;m<50+u*16;m++){const v=(m*71.53+17)%640,y=(m*31.71+19)%276,x=m%11===0?1.65:.8;e.fillStyle=m%4===0?"#f9e6b4":"#c9c3eb",e.globalAlpha=.4+m%5*.11,e.fillRect(v,y,x,x)}e.globalAlpha=1}t.needsUpdate=!0}return o(),{sky:t,paintSky:o}}function Oy(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d");if(!e)throw new Error("Clay contact shadows need Canvas 2D.");const t=e.createRadialGradient(32,32,4,32,32,30);t.addColorStop(0,"#44251a88"),t.addColorStop(.5,"#52312262"),t.addColorStop(1,"#52312200"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new Vn(s);return n.colorSpace=kt,n}function By(s,e){const i=document.createElement("canvas");i.width=1536,i.height=768;const r=i.getContext("2d"),o=v=>.5+.5*Math.sin(v*1.61803+s*1.377),a=e===0?["#aa9dbd","#b7a8c6","#c6aac1","#b0a6c5"]:["#ce9ba4","#d8abaf","#d69c9b","#cba8bc"],c=e===0?["#ac9ebf","#b3a2bf","#c6a8c0","#a396bb"]:["#bc8c9a","#c799a0","#c3918c","#bca0b3"],l=e===0?"#eed9de":"#f2c8ba",u=e===0?[[-25,340,460],[225,190,290],[410,320,495],[660,170,255],[835,315,435],[1090,210,320],[1298,335,440],[1509,155,310]]:[[-25,280,440],[225,180,285],[410,260,485],[660,210,280],[835,355,375],[1090,170,335],[1298,320,430],[1509,145,290]];for(let v=-1;v<=1;v++){for(let y=0;y<u.length;y++){const[x,w,b]=u[y],M=x+v*1536,S=w*(.88+.18*o(y+1)),C=b*(e===0?.9:1.04)*(.8+.35*o(y+17)),R=768-C,D=M-S*.51,L=M+S*.52,z=o(y+20),U=o(y+8),Y=o(y+11),X=new Path2D;X.moveTo(D-S*.28,788),X.bezierCurveTo(D-S*.13,768-C*.34,D-S*.02,768-C*.45,D+S*.09,768-C*.52),X.lineTo(D+S*.16,768-C*(.59+z*.08)),X.quadraticCurveTo(D+S*.09,768-C*.7,D+S*.24,768-C*.75),X.lineTo(D+S*(.2+.13*Y),R+C*(.13+.1*U)),X.quadraticCurveTo(D+S*.33,R+C*(.02+.09*z),D+S*.39,R+C*(.03+.09*Y)),X.lineTo(M+S*(.01+.08*U),R+C*(.018+.07*Y)),X.quadraticCurveTo(M+S*.21,R-C*(.02+.05*z),M+S*(.25+.08*Y),R+C*(.06+.05*U)),X.lineTo(M+S*(.3+.08*U),R+C*.22),X.quadraticCurveTo(M+S*.46,R+C*.25,M+S*.46,768-C*.63),X.lineTo(L+S*.08,768-C*.59),X.quadraticCurveTo(L+S*.2,768-C*.4,L+S*.18,768-C*.32),X.bezierCurveTo(L+S*.25,768-C*.26,L+S*.38,749,L+S*.42,788),X.closePath();const Z=r.createLinearGradient(0,R,0,768);Z.addColorStop(0,a[y%4]),Z.addColorStop(.53,c[y%4]),Z.addColorStop(1,l),r.fillStyle=Z,r.fill(X),r.save(),r.clip(X);const te=new Path2D;te.moveTo(M+S*.13,R-12),te.bezierCurveTo(M+S*.12,R+C*.25,M+S*.34,R+C*.32,M+S*.15,R+C*.5),te.lineTo(M+S*.42,R+C*.63),te.lineTo(L+S*.48,783),te.lineTo(L+S*.7,R-10),te.closePath();const ee=r.createLinearGradient(M-S*.12,R,M+S*.57,R+C*.12);ee.addColorStop(0,"rgba(147,110,143,0)"),ee.addColorStop(.4,"rgba(147,110,143,0.04)"),ee.addColorStop(1,"rgba(147,110,143,0.23)"),r.globalAlpha=e===0?.28:.42,r.fillStyle=ee,r.fill(te),r.globalAlpha=e===0?.015:.028,r.strokeStyle="#fff0dc",r.lineWidth=e===0?3.2:4.2;for(let oe=1;oe<=5;oe++){const ue=R+C*(.14+.15*oe)+Y*8;r.beginPath(),r.moveTo(D-18,ue+C*.019),r.bezierCurveTo(M-S*.23,ue-4,M+S*.1,ue+9,L+S*.27,ue+2),r.stroke()}r.restore()}if(e===0){const y=570+v*1536,x=345,w=new Path2D;w.moveTo(y-182,778),w.lineTo(y-152,x+132),w.quadraticCurveTo(y-138,x+37,y-91,x+11),w.quadraticCurveTo(y-15,x-29,y+47,x+1),w.quadraticCurveTo(y+110,x+12,y+139,x+73),w.lineTo(y+194,778),w.closePath(),w.moveTo(y-91,776),w.lineTo(y-48,x+126),w.quadraticCurveTo(y-26,x+62,y+12,x+59),w.quadraticCurveTo(y+60,x+62,y+71,x+135),w.lineTo(y+100,776),w.closePath();const b=r.createLinearGradient(0,x,0,768);b.addColorStop(0,"#bba8c6"),b.addColorStop(.6,"#cbb0c9"),b.addColorStop(1,"#e4cccf"),r.fillStyle=b,r.fill(w,"evenodd")}}const h=document.createElement("canvas");h.width=1536,h.height=768;const d=h.getContext("2d"),p=36,g=document.createElement("canvas");g.width=1536+2*p,g.height=768;const _=g.getContext("2d");_.drawImage(i,p,0),_.drawImage(i,p-1536,0),_.drawImage(i,p+1536,0),d.filter=e===0?"blur(4.6px)":"blur(2.9px)",d.drawImage(g,-p,0),d.filter="none",d.globalCompositeOperation="destination-in";const f=d.createLinearGradient(0,768*.43,0,768);f.addColorStop(0,"rgba(0,0,0,1)"),f.addColorStop(.5,"rgba(0,0,0,.96)"),f.addColorStop(.81,"rgba(0,0,0,.58)"),f.addColorStop(1,"rgba(0,0,0,.04)"),d.fillStyle=f,d.fillRect(0,0,1536,768),d.globalCompositeOperation="source-over";const m=new Vn(h);return m.colorSpace=kt,m.minFilter=Kn,m.magFilter=cn,m}function Zh(s,e){const t=[[0,1.25],[.1,1.29],[.21,1.22],[.28,1.12],[.31,1.21],[.35,1.15],[.43,1.05],[.48,.96],[.51,1.02],[.56,.94],[.62,.86],[.65,.9],[.7,.77],[.76,.73],[.8,.78],[.84,.68],[.89,.62],[.92,.65],[.96,.57],[.985,.47],[1,.4]],n=40,i=[],r=[],o=[],a=[];for(let u=0;u<t.length;u++){const[h,d]=t[u];for(let p=0;p<n;p++){const g=p/n*Aa,_=Math.cos(g),f=Math.sin(g),m=1+.12*Math.sin(g*5+s)+.08*Math.cos(g*3+s),v=.018*Math.sin(g*4+u*.7+s)+.009*Math.cos(g*6+s),y=h*(.14*Math.sin(s)+.07*Math.sin(h*5+s));i.push(Math.sign(_)*Math.abs(_)**.83*d*m+y,h+v*(.3+.7*h),Math.sign(f)*Math.abs(f)**.83*d*(e?.66:.88)*m);const x=.85+.11*h+.037*Math.cos(g+.8)-.068*(u%4===2?1:0)-.025*Math.sin(g*3+u*.8);if(r.push(x,x*.985,x*.985),o.push(p/n*2,h*2),u){const w=(u-1)*n+p,b=(u-1)*n+(p+1)%n;a.push(w,w+n,b,b,w+n,b+n)}}}const c=(t.length-1)*n;for(let u=1;u<n-1;u++)a.push(c,c+u+1,c+u);const l=new qt;return l.setAttribute("position",new gt(i,3)),l.setAttribute("color",new gt(r,3)),l.setAttribute("uv",new gt(o,2)),l.setIndex(a),l.computeVertexNormals(),l.computeBoundingBox(),l.computeBoundingSphere(),l}function Cn(s,e,t,n,i=!1){const o=[],a=[],c=[],l=[],u=[];for(let m=0;m<n.length-1;m++){const[v,y]=n[m],[x,w]=n[m+1],b=Math.max(1,Math.ceil((x-v)/.17));for(let M=0;M<b;M++){const S=M/b;u.push([v+(x-v)*S,y+(w-y)*S])}}u.push([n[n.length-1][0],n[n.length-1][1]]);const h=u[0][0],d=u[u.length-1][0],p=i?.62:.47+.09*Math.sin(s*1.73);for(let m=0;m<u.length;m++){const[v,y]=u[m],x=(v-h)/(d-h),w=Math.sin(Math.PI*x)**.35;for(let b=0;b<48;b++){const M=b/48*Aa,S=Math.cos(M),C=Math.sin(M),R=1+.074*Math.sin(M*3+s)+.042*Math.sin(M*5+s*.67+x*2)+.022*Math.cos(M*9+s+m*.26)+.027*Math.sin(M*2+x*5+s),D=Math.exp(-Math.pow((x-(.31+.12*Math.sin(M*1.6+s)))/.023,2))*Math.max(0,Math.cos(M*2.1+s))*.8,L=Math.exp(-Math.pow((x-(.72+.075*Math.sin(M*3.6+s*.9)))/.031,2))*Math.max(0,Math.sin(M*2.35+s*.4))*.75,z=(D+L)*w,U=1+.021*Math.sin(M*8.1+x*12+s)+.018*Math.cos(M*3.2-x*8.5),Y=y*R*U*(1-.055*z),X=Math.sign(S)*Math.abs(S)**p*e*.5*Y+(1-x)*.16*Math.sin(s)+.04*w*Math.cos(s*x*2),Z=Math.sign(C)*Math.abs(C)**p*t*.5*Y+(1-x)*.12*Math.cos(s),te=i&&m===u.length-1?0:.045*Math.sin(M*4+s+x*4)*w;o.push(X,v+te,Z);const ee=.04*Math.sin(x*18.5+s*.4)+.035*Math.sin(x*7.2+M*.8),oe=.03*Math.sin(M*7.5+x*20+s)+.02*Math.cos(M*3-x*11),ue=Math.max(.57,Math.min(1,.8+.18*x+ee+oe-.1*z));if(a.push(ue,ue*(.96+.035*x),ue*(.89+.1*x)),c.push(b/48*e*1.12,v/1.68+s*.11),m){const de=(m-1)*48+b,ge=(m-1)*48+(b+1)%48;l.push(de,de+48,ge,ge,de+48,ge+48)}}}const g=(u.length-1)*48,_=o.length/3;o.push(0,d,0),a.push(.99,.97,.95),c.push(.5,.5);for(let m=0;m<48;m++)l.push(_,g+(m+1)%48,g+m);const f=new qt;return f.setAttribute("position",new gt(o,3)),f.setAttribute("color",new gt(a,3)),f.setAttribute("uv",new gt(c,2)),f.setIndex(l),f.computeVertexNormals(),f.computeBoundingBox(),f.computeBoundingSphere(),f}function ky(s){const e=new Yi([new P(-2.55,-.2,.07),new P(-2.05,1.6,-.08),new P(-1.42,3,.04),new P(-.45,3.55,.14),new P(.55,3.48,-.02),new P(1.6,2.7,.15),new P(2.25,1.3,0),new P(2.62,-.25,.08)]),t=new Li(e,42,.69,14,!1),n=t.attributes.position,i=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){const o=n.getX(r),a=n.getY(r),c=n.getZ(r),l=.04*Math.sin(o*3.2+a*2.2+s)+.025*Math.cos(c*5+a*4),u=Math.floor(r/15),h=Math.min(1,u/42),d=e.getPointAt(h),p=1+.18*Math.sin(h*16+s)+.12*Math.cos(h*9.1+s);n.setXYZ(r,d.x+(o-d.x)*p+l,d.y+(a-d.y)*p+l*.45,d.z+(c-d.z)*p+l*.6);const g=.89+.07*Math.sin(a*4.2+.4)+.035*Math.cos(o*3+s);i.set([g,g*.98,g*.96],r*3)}return t.setAttribute("color",new un(i,3)),t.computeVertexNormals(),t.computeBoundingSphere(),t}function xc(s,e,t){const{z:n,floor:i,stride:r,parallax:o,variation:a}=t,c=[[-.42,4.1,6.8,3.8],[.1,2.1,8.6,2.7],[.37,3.6,9,2.4],[.04,3.1,4.5,3.9],[.36,3.2,7.2,2.5],[-.29,2.9,5,3.1]],l=new It,u=[Zh(2+a,!1),Zh(8+a,!0)],h=[-1,0,1].map(()=>{const d=new yt;for(let p=0;p<u.length;p++){const g=new dn(u[p],e,c.length/2);for(let _=0;_<g.count;_++){const[f,m,v,y]=c[p*g.count+_],x=Math.sin(a*2+_+p)*1.16;l.position.set(f*r+x,i-Math.abs(x)*.47,n+(_-1)*1.8+p),l.scale.set(m*(1+a*.026),v*(1+x*.11),y),l.rotation.set(0,x*.37,0),l.updateMatrix(),g.setMatrixAt(_,l.matrix);const w=.95+Math.sin(_*2.3+p-a)*.035;g.setColorAt(_,new qe(w,w*.985,w))}g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),d.add(g)}return d.userData.cwBackdrop=!0,s.add(d),d});return(d,p=!0)=>{const g=d*o,_=Math.round((d-g)/r);for(let f=0;f<h.length;f++)h[f].visible=p,h[f].position.x=(_+f-1)*r+g}}function zy(s){const e=new u0,{sky:t,paintSky:n}=Fy();e.background=t,e.fog=new xa(Uy,18,53);const i=new yn(36,1,.1,115),r=new zM({canvas:s,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.outputColorSpace=kt,r.toneMapping=Nl,r.toneMappingExposure=1.08,r.shadowMap.enabled=!0,r.shadowMap.type=Pr,r.shadowMap.autoUpdate=!1;const o=new Em("#c9e5f2","#a56852",1.27);e.add(o);const a=new Ml("#ffdeba",3.05);a.castShadow=!0,a.shadow.mapSize.set(1536,1536),Object.assign(a.shadow.camera,{left:-13,right:13,top:8,bottom:-8,near:1,far:36}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.016,a.shadow.bias=-18e-5,a.shadow.radius=4,a.shadow.intensity=.9;const c=new Ml("#b7dcf3",.66);c.position.set(4,4.5,-4),e.add(a,a.target,c);const l=If(),u=document.createElement("canvas");u.width=u.height=512;const h=u.getContext("2d"),d=h.createImageData(512,512);let p=19087;const g=()=>(p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296);for(let k=0;k<512;k++)for(let _e=0;_e<512;_e++){const ve=244+4*Math.sin(_e*.041+k*.062)+3*Math.cos(_e*.13-k*.054)+6*(g()-.5),Ee=(k*512+_e)*4;d.data[Ee]=ve,d.data[Ee+1]=ve*.995,d.data[Ee+2]=ve*.982,d.data[Ee+3]=255}h.putImageData(d,0,0);for(let k=0;k<28;k++){const _e=g()*512,ve=g()*512,Ee=8+g()*27,Ne=g()*Math.PI*2;h.save(),h.translate(_e,ve),h.rotate(Ne),h.beginPath(),h.moveTo(-Ee*.5,0),h.quadraticCurveTo(-Ee*.1,-2,Ee*.15,1),h.quadraticCurveTo(Ee*.35,3,Ee*.5,0),h.lineWidth=.9+g()*.65,h.strokeStyle="rgba(125,90,64,.12)",h.stroke(),h.translate(0,1.5),h.strokeStyle="rgba(255,255,255,.24)",h.stroke(),h.restore()}for(let k=0;k<126;k++){const _e=g()*512,ve=g()*512,Ee=.55+g()*1.45;h.beginPath(),h.ellipse(_e,ve,Ee,Ee*.72,g()*3.2,0,Aa),h.fillStyle="rgba(133,99,74,.075)",h.fill()}const _=new Vn(u);_.colorSpace=kt,_.wrapS=_.wrapT=Qn,_.anisotropy=4;const f=new Set,m=new Set,v=k=>(m.add(k),k),y=(k,_e=.94,ve=.82)=>{const Ee=new Xt({color:k,roughness:_e,metalness:0,vertexColors:!0,...l,map:_,normalScale:new Ae(ve,ve)});return f.add(Ee),Ee},x=(k,_e=.94)=>{const ve=new Xt({color:k,roughness:_e});return f.add(ve),ve},w=k=>{const _e=new cm({color:k,vertexColors:!0,emissive:k,emissiveIntensity:.13});return f.add(_e),_e},b=_c[0].landscape.map(w),M=xc(e,b[0],{z:-36,floor:-9.2,stride:45,parallax:.72,variation:11}),S=xc(e,b[1],{z:-24,floor:-8.4,stride:36,parallax:.46,variation:3}),C=xc(e,b[2],{z:-21.5,floor:-11.35,stride:38,parallax:.22,variation:0}),R=y("#c98b7d",.99,.38),D=v(ky(4.3)),L=new yt;L.userData.cwBackdrop=!0,e.add(L);const z=new yt;z.userData.cwBackdrop=!0,e.add(z);const U=y("#c98063",.99,.4),Y=v(Cn(217,3.18,2.2,[[-4.5,.7],[-3.9,.92],[-3.5,.84],[-3.2,.98],[-2.85,.91],[-2.3,.8],[-1.7,.74],[-1.4,.8],[-.7,.63],[0,.5]])),X=v(Cn(268,4,2.8,[[-5.1,.95],[-4.3,.83],[-3.8,.79],[-3.72,.91],[-2.8,.86],[-2.65,.76],[-2.1,.69],[-1.6,.73],[-.7,.52],[0,.46]]));for(let k=0;k<3;k++){const _e=new yt;_e.position.set(11+k*23,-1.9,-10.8-k%2*1.6),z.add(_e);for(let ve=0;ve<2;ve++){const Ee=new Lt(ve?X:Y,U);Ee.position.set(ve*2.55-.8,ve?-.55:-1.08,ve*.28),Ee.rotation.y=(k-ve)*.16,Ee.scale.set(ve?.83:1,1+k%2*.13,1),_e.add(Ee)}}const Z=[],te=[];for(const k of[0,1]){const _e=By(4.8+k*3.5,k);Z.push(_e);const ve=new zn({map:_e,transparent:!0,opacity:k===0?.71:.88,depthWrite:!1,alphaTest:.008,toneMapped:!1,fog:!1});f.add(ve);const Ee=k===0?65:49,Ne=k===0?28:23,Le=v(new li(Ee,Ne)),rt=new yt;for(let wt=-1;wt<=1;wt++){const Ke=new Lt(Le,ve);Ke.position.x=wt*Ee,Ke.renderOrder=k,rt.add(Ke)}rt.position.set(0,k===0?-.1:-2.6,k===0?-40:-29),rt.userData.cwBackdrop=!0,e.add(rt),te.push({group:rt,width:Ee,parallax:k===0?.76:.54})}const ee=v(new li(200,13)),oe=new $i({transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{hazeColor:{value:new qe("#f2c6bc")}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 hazeColor;varying vec2 vUv;void main(){float f=pow(1.-smoothstep(.10,.86,vUv.y),1.55)*.38;gl_FragColor=vec4(hazeColor,f);}"});f.add(oe);const ue=new Lt(ee,oe);ue.position.set(0,-3.65,-11.8),ue.renderOrder=3,ue.userData.cwBackdrop=!0,e.add(ue);for(let k=0;k<4;k++){const _e=new Lt(D,R);_e.position.set(k*45-32,-7.35,-23.1-k%2*3.5),_e.scale.set(1.46+k%2*.15,1.42+k%3*.12,1.45),_e.rotation.y=(k%2-.5)*.27,L.add(_e)}const de=y("#af563d"),ge=y("#a7442f"),j=y("#c2744b"),he=y("#df8954",.98,.66),B=[y("#dc8957",.99,1.02),y("#c6a355",.99,.98),y("#b5788c",.99,1.02)],W=[y("#b16248"),y("#a07a43"),y("#8f586f")],G=x("#527b49"),A=x("#78974f"),O=x("#3d6a49"),N=x("#e9b769"),K=x("#eac4a0"),ne=x("#77493a"),V=x("#cf7755",.99);V.side=On;const J=Oy(),le=new zn({map:J,transparent:!0,depthWrite:!1});f.add(le);const q=v(new li(1,1)),ie=[de,ge,j],ce=[0,1,2].map(k=>v(Cn(20+k*4,2.52+k*.03,2.24-k*.05,[[-.46,.72],[-.4,.86],[-.3,.95],[-.15,1],[-.065,.98],[0,.91]],!0))),Q=[0,1,2].map(k=>v(Cn(43+k*7,2.31,2.03,[[-.65,.4+k*.05],[-.52,.57],[-.36,.7+k*.08],[-.25,.76],[-.19,.82],[-.02,.94],[.14,.96],[.27,.91]],!1))),pe=[ce,...[1,2,3,4].map(k=>[0,1,2].map(_e=>v(Py(k,_e))))],Ue=[],H=[[[-5.4,.77],[-4.75,.82],[-4.08,.94],[-3.62,.83],[-3.46,.7],[-2.8,.79],[-2.65,.83],[-2,.92],[-1.91,.77],[-1.2,.89],[-.49,.91]],[[-5.7,.62],[-5,.7],[-4.54,.91],[-4.43,.83],[-3.71,.68],[-3.5,.65],[-2.82,.76],[-2.39,.95],[-2.21,.83],[-1.36,.85],[-.49,.89]],[[-5.3,.91],[-4.55,.97],[-3.98,.74],[-3.83,.69],[-3.2,.82],[-2.85,.92],[-2.55,.8],[-1.98,.74],[-1.23,.97],[-.49,.92]],[[-5.8,.56],[-5,.67],[-4.8,.65],[-4.2,.84],[-3.8,.72],[-3.1,.77],[-2.8,.87],[-2.1,.73],[-1.7,.8],[-.49,.91]],[[-5.4,.96],[-4.8,.96],[-4.4,.86],[-3.9,.89],[-3.27,.8],[-2.99,.86],[-2.3,1],[-1.89,.94],[-1.26,.87],[-.49,.89]],[[-5.5,.65],[-4.9,.79],[-4.23,.76],[-3.89,.95],[-3.64,.89],[-3,.69],[-2.75,.76],[-2.25,.93],[-1.6,.81],[-.49,.93]]].map((k,_e)=>v(Cn(61+_e*17,2.33+_e%3*.12,2.03,k,!1)));let ct=0;const nt=v(Cn(146,1.12,1.41,[[-.38,.52],[-.27,.76],[-.12,1],[0,.89]],!0)),ot=y("#c96943",.99,1.1);let Re=!1;const St=k=>{if(k!==Re){Re=k;for(const _e of Ue)_e.support.visible=!k&&Fe<=0,_e.decor.visible=!k&&Fe<=0}};let Fe=-1;for(const k of Q){const _e=k.attributes.position,ve=k.attributes.color,Ee=k.boundingBox.max.y;for(let Ne=0;Ne<_e.count;Ne++){const Le=(_e.getY(Ne)-Ee+.14)/.18,rt=1-.41*Math.exp(-Le*Le);ve.setXYZ(Ne,ve.getX(Ne)*rt,ve.getY(Ne)*rt,ve.getZ(Ne)*rt)}}const Ye=(k,_e,ve,Ee,Ne,Le,rt=!0)=>{const wt=new Lt(_e,ve);return wt.position.set(Ee,Ne,Le),wt.castShadow=wt.receiveShadow=rt,k.add(wt),wt};function I(k){const _e=xt.euclideanModulo(k,3),ve=new yt,Ee=Ye(ve,Q[_e],W[_e],-.035,-.55,-.052);Ee.rotation.set(0,-.05+_e*.05,-.02+_e*.02);const Ne=Ye(ve,pe[Math.max(0,Fe)][_e],B[_e],0,0,0);Ee.visible=Fe<=0;const Le=(Math.floor(ct/3)+ct%3*2)%H.length;ct++;const rt=Ye(ve,H[Le],ot,0,-.22,-.04);rt.visible=!Re&&Fe<=0,rt.rotation.y=(Le-2.5)*.085,rt.scale.set(.94+Le%3*.08,1+Le%2*.042,.93+Le%3*.055);const wt=new yt;ve.add(wt),wt.visible=!Re&&Fe<=0;for(let Ke=0;Ke<2+Le%3;Ke++){const Gt=Ye(wt,ye,Ke%2?K:he,-.76+Ke*.16,.055,-.49-Le%2*.13);Gt.scale.set(.075+Ke*.018,.04+Ke*.012,.055+Ke*.013),Gt.rotation.set(.2*Ke,Ke*.5,.12*Ke)}if(Le===1||Le===3||Le===5){const Ke=Le===1?.83:-.88;for(let Gt=0;Gt<4;Gt++)me(wt,Gt%2?A:G,Ke+(Gt-1.5)*.055,.13,-.73,.046,.17+Gt%2*.06,.045,(Gt-1.5)*-.32)}return(Le===0||Le===2||Le===5)&&(Ye(wt,nt,ot,Le===2?-.81:.79,-1.63,-.1).rotation.set(.045,Le*.11,-.07+Le*.02),Ye(wt,ye,j,Le===2?-1.04:.97,-1.58,.06).scale.set(.15,.11,.13)),ve.userData.cwStone=!0,Ue.push({top:Ne,root:Ee,support:rt,decor:wt,variant:_e}),ve}const T=v(Ay()),re=Ry(),Te=he.clone();Object.assign(Te,re),Te.normalScale.set(1.34,1.34),f.add(Te);const be=Ye(e,T,Te,-4.05,0,-.23),Oe=[[],[],[]],Ce=new It,xe=[{h:1.52,w:[3.55,3.83,3.8],shift:0},{h:1.7,w:[2.94,4.38,4],shift:-.09},{h:2.16,w:[4.07,3.2,4.1],shift:-.12}];let Me=-.43;for(let k=0;k<xe.length;k++){const{h:_e,w:ve,shift:Ee}=xe[k];let Ne=1.19+Ee;for(let Le=0;Le<ve.length;Le++){const rt=ve[Le],wt=Cn(102+k*17+Le*9,rt,3.46+k*.09,[[-_e,.71],[-_e*.93,.85],[-_e*.77,.94],[-_e*.56,1],[-_e*.34,.99],[-_e*.17,.96],[0,.89]]);wt.computeBoundingBox();const Ke=wt.boundingBox.max.x;Ce.position.set(Ne-Ke,Me+.035*Math.sin(Le*2.4+k),-.24+Le*.028+k*.05),Ce.rotation.set(0,.012*Math.sin(Le*2+k),.016*Math.cos(Le*2.1+k)),Ce.scale.set(1,1,1),Ce.updateMatrix(),Oe[(k+Le)%3].push(wt.clone().applyMatrix4(Ce.matrix)),Ne-=rt*.9,wt.dispose()}Me-=_e*.91}for(let k=0;k<3;k++){const _e=Ta(Oe[k]);_e&&Ye(e,v(_e),ie[k],0,0,0);for(const ve of Oe[k])ve.dispose()}const ye=v(new Ma(1,2)),F=v(new bn(1,10,7)),Se=v(new cs(.07,.12,1,8)),me=(k,_e,ve,Ee,Ne,Le,rt,wt,Ke,Gt=!0)=>{const xn=Ye(k,F,_e,ve,Ee,Ne,Gt);return xn.scale.set(Le,rt,wt),xn.rotation.z=Ke,xn},ke=(k,_e,ve,Ee,Ne,Le,rt,wt)=>{const Ke=Ye(k,ye,_e,ve,Ee,Ne);Ke.scale.set(Le,rt,wt),Ke.rotation.set(.18,ve*.7,Ne*.2)},Ie=(k,_e,ve,Ee,Ne,Le)=>{const rt=Ye(k,q,le,_e,ve,Ee,!1);rt.rotation.x=-Math.PI*.5,rt.scale.set(Ne,Le,1)},De=document.createElement("canvas");De.width=De.height=128;const Qe=De.getContext("2d"),lt=Qe.createRadialGradient(64,64,7,64,64,62);lt.addColorStop(0,"rgba(64,30,20,.84)"),lt.addColorStop(.33,"rgba(73,34,20,.65)"),lt.addColorStop(.68,"rgba(80,39,26,.25)"),lt.addColorStop(1,"rgba(80,39,26,0)"),Qe.fillStyle=lt,Qe.fillRect(0,0,128,128);const Pe=new Vn(De);Pe.colorSpace=kt;const et=new zn({map:Pe,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});f.add(et);const st=new Lt(q,et);st.rotation.x=-Math.PI*.5,st.renderOrder=1,e.add(st);const He=et.clone();f.add(He);const ft=new Lt(q,He);ft.rotation.x=-Math.PI*.5,ft.renderOrder=1,e.add(ft);const Yt=new au,Nn=new P(0,-1,0),mi=new P;function gi(k,_e,ve){const Ee=[be,...Ue.filter(Le=>{var rt;return((rt=Le.top.parent)==null?void 0:rt.visible)&&Math.abs(Le.top.parent.position.x-k)<2.75}).map(Le=>Le.top)];for(const Le of Ee)Le.updateWorldMatrix(!0,!1);mi.set(k,ve+2.1,_e),Yt.set(mi,Nn),Yt.far=4.1;const Ne=Yt.intersectObjects(Ee,!1).find(Le=>Math.abs(Le.point.y-ve)<.17);return Ne==null?void 0:Ne.point.y}function hs(k,_e,ve,Ee){const Ne=Math.abs(k-ve),Le=Math.max(0,_e-Ee),rt=(1-xt.smoothstep(Ne,.27,.77))*(1-xt.smoothstep(Le,.05,.8)),wt=gi(k,.04,Ee);st.visible=rt>.015&&wt!==void 0,ft.visible=!1;const Ke=document.documentElement.dataset;if(Ke.nickShadowVisible=String(st.visible),Ke.nickShadowOpacity=String(rt),!st.visible)return;st.position.set(k,wt+.024,.04),st.scale.set(1.03+Le*.28,.76+Le*.19,1),et.opacity=rt*.91;const Gt=k+.46+Le*.26,xn=-.28-Le*.12,lr=gi(Gt,xn,Ee);lr!==void 0&&Math.abs(k-ve)<.8&&(ft.visible=!0,ft.position.set(Gt,lr+.023,xn),ft.scale.set(1.42+Le*.27,.62+Le*.18,1),ft.rotation.set(-Math.PI*.5,0,.47),He.opacity=rt*.52),Ke.nickShadowReceiverY=String(wt),Ke.nickShadowX=String(k),Ke.shadowTestOff==="true"&&(st.visible=!1,ft.visible=!1)}const _i=new yt;_i.position.set(-5.9,0,-.85),e.add(_i),Ie(e,-5.9,.009,-.74,2.75,1.6);for(let k=0;k<11;k++){const _e=k*2.39,ve=.37+Math.sin(k*1.76)*.13,Ee=.4+k%5*.155,Ne=.13+k%3*.027,Le=me(_i,[G,O,A][k%3],Math.cos(_e)*ve,Ee*.67,Math.sin(_e)*ve,Ne,Ee,.105,-Math.cos(_e)*(.37+ve));Le.rotation.x=Math.sin(_e)*.46}const Ji=Ye(e,Se,ne,-6.62,.58,-.97);Ji.scale.set(.37,1.13,.37),Ji.rotation.z=.12;for(let k=0;k<5;k++){const _e=me(e,N,-6.69+Math.sin(k*2.45)*.13,1.16+k*.066,-.97,.15-k*.013,.058,.074,Math.cos(k)*.32);_e.rotation.y=k*1.7}for(let k=0;k<18;k++){const _e=-8.75+k*.52,ve=.075+k%4*.025,Ee=k%2?.84+.08*Math.sin(k):-1.47;ke(e,k%3?K:ne,_e,.034+ve*.15,Ee,ve,ve*.56,ve*.72)}const Xn=v(Cn(73,3.3,1.3,[[-.38,.65],[-.29,.81],[-.14,1],[0,.91]],!0)),Ii=Ye(e,Xn,de,-4.5,-2.08,1.51);Ii.rotation.z=-.035;for(let k=0;k<4;k++){const _e=v(Cn(81+k*7,.42+k*.1,.5+k*.075,[[-.24,.56],[-.16,.95],[.06,1],[.19,.82],[.26,.5]],!1)),ve=-5.65+k*.26;Ye(e,_e,k%2?j:de,ve,-1.98,1.84+k%2*.13)}const xi=new yt;xi.position.set(-3.57,-2.08,1.68),e.add(xi);const hn=x("#3f7547");for(let k=0;k<8;k++){const _e=k*2.4,ve=Math.sin(_e)*.16,Ee=Math.cos(_e)*.12,Ne=.32+.1*(k%3);me(xi,k%3?hn:A,Ee,Ne*.62,ve,.085,Ne,.078,-Math.cos(_e)*.62).rotation.x=Math.sin(_e)*.52}for(let k=0;k<3;k++){const _e=new yt;_e.position.set(-7.9+k*.32,0,-1.23),e.add(_e);for(let ve=0;ve<5;ve++){const Ee=.18+.065*(ve%3);me(_e,ve%2?A:G,Math.sin(ve*2)*.1,Ee*.6,Math.cos(ve*2)*.07,.046,Ee,.047,Math.sin(ve*2)*.54)}}const Tn=new yt;Tn.position.set(-7.65,0,-.95),e.add(Tn);const ds=x("#a2653c"),ji=new cs(.07,.1,1,10);v(ji);function ni(k,_e,ve){const Ee=Ye(Tn,ji,ds,0,0,0);Ee.position.copy(k).add(_e).multiplyScalar(.5);const Ne=_e.clone().sub(k);Ee.scale.set(ve,Ne.length(),ve),Ee.quaternion.setFromUnitVectors(new P(0,1,0),Ne.normalize())}ni(new P(0,0,0),new P(-.02,.95,.01),1.45);const fs=[[-.4,1.33,0],[.25,1.49,-.08],[.42,1.23,.14]];for(let k=0;k<fs.length;k++){const[_e,ve,Ee]=fs[k],Ne=new P(_e,ve,Ee);ni(new P(-.02,.72+k*.06,.01),Ne,.85);for(let Le=0;Le<7;Le++){const rt=Le*2.39,wt=.15+Le%3*.06,Ke=me(Tn,Le%3?G:A,_e+Math.cos(rt)*.1,ve+wt*.45,Ee+Math.sin(rt)*.1,.045,wt,.05,-Math.cos(rt)*.84);Ke.rotation.x=Math.sin(rt)*.62}}const Ni=new yt;Ni.position.set(-.83,0,-1.37),e.add(Ni);const Qi=[v(Cn(231,.68,.49,[[-.23,.7],[-.14,1],[0,.72]],!0)),v(Cn(234,.46,.34,[[-.17,.66],[-.09,1],[0,.71]],!0)),v(Cn(241,.29,.26,[[-.12,.65],[-.06,1],[0,.65]],!0))];let ps=0;for(let k=0;k<Qi.length;k++){const _e=Qi[k],ve=-_e.boundingBox.min.y;ps+=ve*.9;const Ee=Ye(Ni,_e,k===1?j:de,Math.sin(k*1.3)*.04,ps,0);Ee.rotation.y=k*.35}const vi=Ye(e,Se,ne,-2.58,.7,-1.17);vi.scale.set(.5,1.4,.49),vi.rotation.z=-.067,me(e,N,-2.535,1.45,-1.17,.083,.089,.086,0);const ms=v(new li(.68,.32,8,3));ms.translate(.34,0,0);const es=Ye(e,ms,V,-2.54,1.19,-1.15),E=es.geometry.attributes.position,$=es.geometry.attributes.normal,fe=new Float32Array(E.count);for(let k=0;k<E.count;k++){const _e=E.getX(k)/.68,ve=E.getY(k)/.16;E.setX(k,E.getX(k)-.13*(1-Math.abs(ve))*_e**5),E.setY(k,E.getY(k)*(1-_e*.21)-.041*_e),fe[k]=_e}const ae=x("#faf1e1"),se=v(new bn(1,22,16)),Be=se.attributes.position;for(let k=0;k<Be.count;k++){const _e=Be.getX(k),ve=Be.getY(k),Ee=Be.getZ(k),Ne=1+.037*Math.sin(_e*7+ve*3+Ee*5)+.023*Math.sin(Ee*8-_e*3);Be.setXYZ(k,_e*Ne,ve*Ne,Ee*Ne)}se.computeVertexNormals(),se.computeBoundingSphere();const $e=[];for(let k=0;k<5;k++){const _e=new yt,ve=5+k%2,Ee=new dn(se,ae,ve);for(let Ne=0;Ne<ve;Ne++){const Le=.72+Math.sin(Ne*1.6+k)*.15,rt=Math.sin(Ne/(ve-1)*Math.PI);Ce.position.set((Ne-(ve-1)/2)*.5,rt*(.4+k*.018),Math.cos(Ne)*.08),Ce.scale.set(Le,.34+rt*.39,.48+rt*.16),Ce.rotation.z=.02*Ne,Ce.updateMatrix(),Ee.setMatrixAt(Ne,Ce.matrix)}Ee.computeBoundingSphere(),_e.add(Ee),_e.position.set(0,4.2+k%3*1.65,-22-k%3*5),_e.scale.setScalar(.8+k%3*.32),$e.push(_e),_e.userData.cwBackdrop=!0,e.add(_e)}const ze=v(Cn(57,4.7,2.8,[[-1.8,.65],[-1.35,.78],[-.95,.84],[-.65,.94],[-.27,1],[0,.96],[.35,.81]],!1)),Ge=new dn(ze,y("#ffffff",.98,.76),15),Je=new dn(ye,x("#ffffff"),35),at=new dn(F,x("#ffffff"),45),bt=["#b97b61","#945541","#8d523f"].map(k=>new qe(k)),Ze=["#c8976f","#ecc494","#865a48"].map(k=>new qe(k)),dt=["#657650","#859164","#a3a374"].map(k=>new qe(k)),Tt=new It;let Pt=Number.NaN;for(const k of[Ge,Je,at])k.frustumCulled=!1,k.instanceMatrix.setUsage(Ws),k.userData.cwBackdrop=!0,e.add(k);function Nt(k){const _e=Math.round(k/8.5);if(_e!==Pt){Pt=_e;for(let ve=0;ve<5;ve++){const Ee=_e+ve-2,Ne=xt.euclideanModulo(Ee,5),Le=Ee*8.5+3.45,rt=-2.84+Math.sin(Ee*1.72)*.41,wt=-6.85+Math.sin(Ee*.81)*.55;for(let Ke=0;Ke<3;Ke++)Tt.position.set(Le+Ke*.4,rt-.31-Ke*1.13,wt-Ke*.22),Tt.rotation.set(0,.12+.075*Math.sin(Ee+Ke),Ke*.035),Tt.scale.set(1-Ke*.12,1+Ke*.22,1-Ke*.12),Tt.updateMatrix(),Ge.setMatrixAt(Ne*3+Ke,Tt.matrix),Ge.setColorAt(Ne*3+Ke,bt[Ke]);for(let Ke=0;Ke<7;Ke++){const Gt=.065+.09*(.5+.5*Math.sin(Ke*3.3+Ee));Tt.position.set(Le-1.2+Ke*.36,rt+Gt*.29,wt+.65+Math.cos(Ke*2.31)*.22),Tt.scale.set(Gt,Gt*.55,Gt*.82),Tt.rotation.set(.09,Ke*1.12,Ke*.21),Tt.updateMatrix(),Je.setMatrixAt(Ne*7+Ke,Tt.matrix),Je.setColorAt(Ne*7+Ke,Ze[Ke%Ze.length])}for(let Ke=0;Ke<9;Ke++){const Gt=Math.floor(Ke/3),xn=Ke%3-1,lr=.16+.07*(1-Math.abs(xn))+.07*Math.sin(Ee+Ke);Tt.position.set(Le-1.25+Gt*.86+xn*.11,rt+lr*.6,wt-.05-Gt*.22),Tt.rotation.set(xn*.14,Gt*.5,-xn*.47),Tt.scale.set(.07+.022*Math.abs(xn),lr,.073),Tt.updateMatrix(),at.setMatrixAt(Ne*9+Ke,Tt.matrix),at.setColorAt(Ne*9+Ke,dt[Ke%dt.length])}}for(const ve of[Ge,Je,at])ve.instanceMatrix.needsUpdate=!0,ve.instanceColor.needsUpdate=!0}}const jt=x("#caa6a1"),je=x("#dec0ab"),$t=new dn(v(new bn(1,20,8)),jt,9),vt=new dn(F,je,16);$t.frustumCulled=vt.frustumCulled=!1,$t.instanceMatrix.setUsage(Ws),vt.instanceMatrix.setUsage(Ws),$t.userData.cwBackdrop=!0,vt.userData.cwBackdrop=!0,e.add($t,vt);const _n=Dy(e),Dt=new It;let ii=Number.NaN;function we(k,_e){const ve=Math.floor(k/4.6);if(ve!==ii){ii=ve;for(let Ee=0;Ee<$t.count;Ee++){const Ne=(ve+Ee-4)*4.6,Le=Ne*.13;Dt.position.set(Ne,-8.7,-4.1+Math.sin(Le)*1.45),Dt.scale.set(3.4,.12,1.52+Math.cos(Le)*.21),Dt.rotation.set(0,-Math.cos(Le)*.18,0),Dt.updateMatrix(),$t.setMatrixAt(Ee,Dt.matrix)}$t.instanceMatrix.needsUpdate=!0}for(let Ee=0;Ee<vt.count;Ee++){const Ne=k+xt.euclideanModulo(Ee*2.7+_e*.41-k,43.2)-21.6,Le=Ne*.13;Dt.position.set(Ne,-8.575,-4.1+Math.sin(Le)*1.45+Math.sin(Ee*3.1)*.64),Dt.scale.set(.18+Ee%4*.14,.012,.027),Dt.rotation.set(0,-Math.cos(Le)*.18,0),Dt.updateMatrix(),vt.setMatrixAt(Ee,Dt.matrix)}vt.instanceMatrix.needsUpdate=!0}let We=0,tt=!0,pt=!1,Ot=Number.NaN,Mt=0,ut=0,Vt,fn=9,zt=7;const Qt=new qe,pn=[de,ge,j,he];function io(k){if(k===Vt)return;Vt=k;const _e=k===null?-1:Math.max(0,Math.min(4,Math.floor((k-1)/5))),ve=_e<=0?{..._c[0],sky:["#6395c2","#a9c8dd","#f8e5ca","#eeb5a7"],glow:"#fff0be",fog:"#f0d3ce",landscape:["#b9a9c6","#c49da9","#d8a49e"],bank:["#cf6940","#c45836","#d17b48","#e8a267"],stone:["#df9a63","#d3ae68","#c98783"],seam:["#b9684b","#b9694b","#b36649"],stream:["#c7a8a7","#f1d3b5"],key:"#ffd9b2",keyHeight:8.2,fill:"#b4d9fa",cloud:"#fff0dc",motif:["#537b49","#b6533e","#dcb16b"],accent:"#f8cd8a"}:_c[Math.max(0,_e)];L.visible=_e<=0,ue.visible=_e<=0,z.visible=_e<=0;for(const Ne of te)Ne.group.visible=_e<=0;const Ee=k===null?0:(k-1)%5/4;if(Fe!==_e){Fe=_e;for(const{top:Ne,root:Le,support:rt,decor:wt,variant:Ke}of Ue)Ne.geometry=pe[Math.max(0,Fe)][Ke],Le.visible=Fe<=0,rt.visible=Fe<=0&&!Re,wt.visible=Fe<=0&&!Re}n(k===null?void 0:ve,k??0,Fe),Qt.set(ve.accent),e.fog.color.set(ve.fog).lerp(Qt,Ee*.075);for(let Ne=0;Ne<pn.length;Ne++)pn[Ne].color.set(ve.bank[Ne]).lerp(Qt,Ee*(Ne===3?.12:.055));Te.color.copy(he.color);for(let Ne=0;Ne<B.length;Ne++)B[Ne].color.set(ve.stone[Ne]).lerp(Qt,Ee*.15),W[Ne].color.set(ve.seam[Ne]),b[Ne].color.set(ve.landscape[Ne]).lerp(Qt,Ee*.07),b[Ne].emissive.copy(b[Ne].color),bt[Ne].set(Fe<=0?["#bd745c","#b66b54","#ab624e"][Ne]:ve.bank[Ne]).lerp(Qt,Ee*.05),dt[Ne].set(Fe<=0?["#657650","#859164","#a3a374"][Ne]:ve.motif[0]).lerp(Qt,Ne*.075);a.color.set(ve.key),fn=k===null?9:ve.keyHeight+Ee*(_e===0?2.9:1.1),zt=Fe===2?10.6:7,o.color.set(Fe<=0?"#c9e5f2":ve.fill),o.groundColor.set(Fe<=0?"#b87a64":ve.bank[2]),o.intensity=Fe>=3?1.23:1.35,c.color.set(ve.fill),ae.color.set(ve.cloud);for(const Ne of $e)Ne.visible=Fe!==4;V.color.set(Fe<=0?"#cf7755":ve.motif[1]),jt.color.set(ve.stream[0]),je.color.set(ve.stream[1]),_n.setStage(Fe<=0?-1:Fe,k??0,ve),_n.setCheckpoint(!1,!1,0,0),Pt=Number.NaN,Ot=Number.NaN,tt=!0}function Ca(k,_e,ve){M(k,Fe>0),S(k,Fe>0),C(k);for(const Le of te)Le.group.position.x=Math.round(k*(1-Le.parallax)/Le.width)*Le.width+k*Le.parallax;L.position.x=Math.round(k*.54/62)*62+k*.46,ue.position.x=k,we(k,_e),_n.update(k,_e),pt=ve;const Ee=Math.round(k*4)/4;Ee!==Ot&&(Ot=Ee,a.position.set(Ee-zt,fn,7.8),a.target.position.set(Ee,-1.6,0),tt=!0);const Ne=_e*.19;for(let Le=0;Le<$e.length;Le++){const rt=Le*12.3+Math.sin(Le*2.1)*1.9+Ne;$e[Le].position.x=k+xt.euclideanModulo(rt-k*.55+28,64)-28}Nt(k),_i.rotation.z=.028*Math.sin(_e*1.5);for(let Le=0;Le<E.count;Le++){const rt=fe[Le],wt=rt*5.1-_e*4.3,Ke=Math.sin(wt),Gt=(Ke+rt*5.1*Math.cos(wt))*.125,xn=Math.hypot(Gt,1);E.setZ(Le,Ke*.085*rt),$.setXYZ(Le,-Gt/xn,0,1/xn)}E.needsUpdate=!0,$.needsUpdate=!0}function so(){if(r.shadowMap.needsUpdate=We%2===0&&(tt||pt||We%4===0),r.render(e,i),We%20===0){const k=document.documentElement.dataset;k.artDrawCalls=String(r.info.render.calls),k.artTriangles=String(r.info.render.triangles)}We%2===0&&(tt=!1),We++}function cr(k,_e){const ve=Math.min(window.devicePixelRatio||1,2);k===Mt&&_e===ut&&ve===r.getPixelRatio()||(Mt=k,ut=_e,r.setPixelRatio(ve),r.setSize(k,_e,!1),i.aspect=k/Math.max(1,_e),i.updateProjectionMatrix())}function ro(){_n.dispose(),e.traverse(k=>{k instanceof dn&&k.dispose(),k instanceof Lt&&m.add(k.geometry)});for(const k of m)k.dispose();for(const k of f)k.dispose();l.normalMap.dispose(),l.roughnessMap.dispose(),_.dispose();for(const k of Z)k.dispose();J.dispose(),Pe.dispose(),re.map.dispose(),re.normalMap.dispose(),re.roughnessMap.dispose(),t.dispose(),a.shadow.dispose(),r.dispose(),e.clear()}return io(null),{scene:e,renderer:r,camera:i,clayMaps:l,makeStone:I,setArtBranching:St,updateFootContact:hs,update:Ca,render:so,resize:cr,dispose:ro,setStage:io,setCheckpoint:_n.setCheckpoint}}const Nf=s=>xt.clamp(s,0,1),El=s=>(s=Nf(s),s*s*(3-2*s)),Gi=(s,e,t)=>s+(e-s)*t,Jh=s=>s.replace(/[^A-Za-z0-9]/g,"").toLowerCase(),vc=2.91,Mc=.7,Zo=14;function Hy(s){return s<5.2?s:s<6.8?5.2+2*(s-5.2):s<9.7?s+1.6:s<11.3?11.3+2*(s-9.7):s+3.2}const yc=new P(0,1,0);function jh(s,e){for(let t=1;t<e.length;t++)if(s<e[t][0])return Gi(e[t-1][1],e[t][1],El((s-e[t-1][0])/(e[t][0]-e[t-1][0])));return e.at(-1)[1]}function fa(s){return{from:s,to:s,u:1,lift:0}}function Qh(s,e,t,n,i,r=!1){const o=t/4,a=s-e,c=Math.min(3,Math.floor(a/o)),l=Nf((a-c*o)/o),u=r?["R","L","R","L"]:["L","R","L","R"],h=[n,Gi(n,i,.33),Gi(n,i,.66),i,i];let d=n,p=n;for(let v=0;v<c;v++)u[v]==="L"?d=h[v+1]:p=h[v+1];const g=u[c],_={from:g==="L"?d:p,to:h[c+1],u:El(l),lift:.026*Math.sin(Math.PI*l)**2},f=[n,Gi(n,i,.165),Gi(n,i,.495),Gi(n,i,.83),i],m=Gi(f[c],f[c+1],El(l));return{heading:m,phase:r?"turn-back":"turn-toward-viewer",pitch:0,yaw:xt.clamp((i-m)*.33,-.26,.26),swing:g,left:g==="L"?_:fa(d),right:g==="R"?_:fa(p),step:c+1}}function Sc(s){const e=Hy((s%Zo+Zo)%Zo),t=jh(e,[[0,-.11],[.85,-.31],[2.1,-.25],[2.85,.05],[3.55,.39],[4.55,.31],[5.2,.05],[8.4,-.025],[9.2,-.08],[10.7,.015],[11.3,.025],[14.5,0],[15.3,-.1],[17.2,-.11]]);let n;if(e>=5.2&&e<8.4)n=Qh(e,5.2,3.2,vc,Mc);else if(e>=11.3&&e<14.5)n=Qh(e,11.3,3.2,Mc,vc,!0);else{const i=e>=8.4&&e<11.3?Mc:vc,r=e<2.4?"look-up-at-sun":e<5.2?"look-down-over-cliff":e<11.3?"three-quarter-pause":"look-out-across-canyon",o=jh(e,[[0,-.08],[.85,-.25],[2.2,-.21],[3.5,-.36],[4.45,-.3],[5.2,-.27],[8.4,0],[9.4,.06],[10.7,.03],[11.3,.27],[14.5,0],[15.5,.08],[17.2,-.08]]);n={heading:i,phase:r,pitch:t,yaw:o,swing:"none",left:fa(i),right:fa(i),step:0}}return n.pitch=t,n}function Gy(s){const e=new Map;for(const[f,m]of s)e.set(f,{p:m.position.clone(),q:m.quaternion.clone(),s:m.scale.clone()});let t=0,n=0,i=!1,r=Sc(0);const o=[...s.keys()].filter(f=>/def(thigh|shin|foot|toe|pelvis)/.test(f)),a=f=>s.get(Jh(f)),c=f=>f.getWorldPosition(new P),l=f=>f.getWorldQuaternion(new ln);function u(f,m){const v=f.parent,y=v?l(v).invert().multiply(m):m;f.quaternion.copy(y),f.updateWorldMatrix(!0,!0)}function h(f,m,v=!1){const y=s.get(f),x=e.get(f);!y||!x||(y.position.lerp(x.p,m),v||(y.quaternion.slerp(x.q,m),y.scale.lerp(x.s,m)))}function d(f,m,v,y){const x=a("DEF-thigh."+m),w=a("DEF-shin."+m),b=a("DEF-foot."+m),M=c(x),S=c(w),C=c(b),R=S.clone().sub(M),D=C.clone().sub(S),L=C.clone().sub(M).normalize(),z=R.clone().addScaledVector(L,-R.dot(L)).normalize(),U=R.clone().cross(D).normalize(),Y=Gi(v.from,v.to,v.u)-y,X=f.worldToLocal(C.clone()).applyAxisAngle(yc,Y),Z=new P(X.x,0,X.z).normalize();return X.addScaledVector(Z,.008*4*v.u*(1-v.u)),X.y+=v.lift,{u:x,e:w,h:b,A:M,B:S,C,lenA:R.length(),lenB:D.length(),upperQ:l(x),shinQ:l(w),footQ:l(b),pole:z,normal:U,target:f.localToWorld(X),yaw:Y}}function p(f,m,v,y,x){const w=(b,M)=>{const S=b.clone().normalize(),C=M.clone().addScaledVector(S,-M.dot(S)).normalize(),R=C.clone().cross(S).normalize();return new ln().setFromRotationMatrix(new mt().makeBasis(S,R,C))};return w(v,y).multiply(w(f,m).invert()).multiply(x)}function g(f){const m=c(f.u),v=f.target.clone().sub(m),y=v.clone().normalize(),x=xt.clamp(v.length(),Math.abs(f.lenA-f.lenB)+5e-5,f.lenA+f.lenB-5e-5),w=f.pole.clone().applyAxisAngle(yc,f.yaw);w.addScaledVector(y,-w.dot(y)).normalize();const b=(f.lenA*f.lenA-f.lenB*f.lenB+x*x)/(2*x),M=Math.sqrt(Math.max(0,f.lenA*f.lenA-b*b)),S=m.clone().addScaledVector(y,b).addScaledVector(w,M),C=m.clone().addScaledVector(y,x),R=S.clone().sub(m),D=C.clone().sub(S),L=R.clone().cross(D).normalize();u(f.u,p(f.B.clone().sub(f.A),f.normal,R,L,f.upperQ)),u(f.e,p(f.C.clone().sub(f.B),f.normal,D,L,f.shinQ)),u(f.h,new ln().setFromAxisAngle(yc,f.yaw).multiply(f.footQ));const z=c(f.h);return{error:z.distanceTo(f.target),world:z,target:f.target}}function _(f,m,v){f&&Math.abs(v)>1e-5&&u(f,new ln().setFromAxisAngle(m,v).multiply(l(f)))}return{reset(){t=0,n=0,i=!1,r=Sc(0)},advanceTitle(f,m){return m&&(i||(n=0,t=1),n=(n+Math.min(.1,Math.max(0,f)))%Zo,r=Sc(n)),i=m,r.heading},apply(f,m,v,y){const x=document.documentElement.dataset;if(x.nickTitleScratch="0",!y){if(v){t=Math.min(1,t+m/.16);for(const Z of o)h(Z,t);h(Jh("DEF-spine"),t,!0)}else t=0;f.updateWorldMatrix(!0,!0);const Y=a("DEF-toe.L"),X=a("DEF-toe.R");if(Y&&X){const Z=f.worldToLocal(c(Y)),te=f.worldToLocal(c(X));x.nickIdleFootDelta=Math.abs(Z.y-te.y).toFixed(5),x.nickIdleToeDepthDelta=Math.abs(Z.z-te.z).toFixed(5)}x.nickIdleStanceBlend=t.toFixed(3),x.nickTitlePhase="",x.nickTitleSwing="none";return}for(const Y of e.keys())h(Y,1);f.updateWorldMatrix(!0,!0);const w=a("DEF-foot.L"),b=a("DEF-foot.R");if(!w||!b)return;const M=d(f,"L",r.left,r.heading),S=d(f,"R",r.right,r.heading);if(r.swing!=="none"){const Y=r.swing==="L"?r.left:r.right,X=r.swing==="L"?S:M,Z=Math.sin(Math.PI*Y.u),te=f.worldToLocal(X.target.clone());te.y=0,te.normalize().multiplyScalar(.012*Z),f.position.x=te.x*f.scale.x,f.position.z=te.z*f.scale.z,f.position.y=-.009*Z*f.scale.y,f.updateWorldMatrix(!0,!0);let ee=0;for(const oe of[M,S]){const ue=c(oe.u),de=ue.y-oe.target.y,ge=ue.x-oe.target.x,j=ue.z-oe.target.z,he=oe.lenA*oe.lenA+oe.lenB*oe.lenB+2*oe.lenA*oe.lenB*Math.cos(xt.degToRad(11));ee=Math.max(ee,de-Math.sqrt(Math.max(1e-5,he-ge*ge-j*j)))}f.position.y-=Math.max(0,ee),f.updateWorldMatrix(!0,!0)}const C=r.swing==="none"?{error:0,world:c(w),target:c(w)}:g(M),R=r.swing==="none"?{error:0,world:c(b),target:c(b)}:g(S);f.updateWorldMatrix(!0,!0);const D=f.localToWorld(new P(1,0,0)).sub(f.localToWorld(new P)).normalize(),L=f.localToWorld(new P(0,1,0)).sub(f.localToWorld(new P)).normalize(),z=a("DEF-spine.005"),U=a("DEF-spine.006");_(z,L,r.yaw*.26),_(z,D,r.pitch*.22),_(U,L,r.yaw*.74),_(U,D,r.pitch*.78),x.nickTitlePhase=r.phase,x.nickTitleAge=n.toFixed(3),x.nickTitleStep=String(r.step),x.nickTitleSwing=r.swing,x.nickTitlePitch=r.pitch.toFixed(4),x.nickTitleYaw=r.yaw.toFixed(4),x.nickTitleFootL=[C.world.x,C.world.y,C.world.z].map(Y=>Y.toFixed(5)).join(","),x.nickTitleFootR=[R.world.x,R.world.y,R.world.z].map(Y=>Y.toFixed(5)).join(","),x.nickTitleSupportError=(r.swing==="L"?R.error:r.swing==="R"?C.error:Math.max(C.error,R.error)).toFixed(5),x.nickTitleLift=Math.max(r.left.lift,r.right.lift).toFixed(4)}}}const Df=.064,Uf=Df*.85,Vy=Uf*1.3,Wy=new va([.058,.063,Df,.061,.057,Uf,.06,.068,Vy,.069,.063,.046,0].map((s,e)=>new Ae(e,s)));function Ff(s){const e=new Yi([new P(s*.042,-.128,.012),new P(s*.055,-.202,.03),new P(s*.065,-.267,.057),new P(s*.063,-.348,.077),new P(s*.058,-.457,.078)]),t=24,n=12,i=n+1,r=new Li(e,t,1,n,!1),o=r.attributes.position,a=new P,c=new P,l=new Ae,u=new P(-s*.81,-.07,.58).normalize();for(let d=0;d<=t;d++){const p=d/t;e.getPointAt(p,a);const g=Wy.getPoint(p,l).y,_=.024*Math.exp(-(((p-.62)/.12)**2)),f=.0022*Math.exp(-(((p-.85)/.085)**2));for(let m=0;m<=n;m++){const v=d*i+m;c.fromBufferAttribute(o,v).sub(a);const y=Math.max(0,c.dot(u)),x=Math.max(0,c.z)*Math.cos(c.x*9),w=d===t?0:g+_*y**5+f*x;o.setXYZ(v,a.x+c.x*w,a.y+c.y*w,a.z+c.z*w*.87)}}r.computeVertexNormals();const h=r.attributes.normal;for(let d=0;d<t;d++){const p=d*i,g=p+n;c.fromBufferAttribute(h,p).add(a.fromBufferAttribute(h,g)).normalize(),h.setXYZ(p,c.x,c.y,c.z),h.setXYZ(g,c.x,c.y,c.z)}e.getTangentAt(1,c);for(let d=t*i;d<o.count;d++)h.setXYZ(d,c.x,c.y,c.z);return r}const jr=[{id:"nick",name:"Nick",skin:"#c58d65",blush:"#bc765e",hair:"#3f2b23",hairLight:"#523627",shirt:"#f6f4ef",shoes:"#343333",style:"fringe",band:"#55777a"},{id:"leo",name:"Leo",skin:"#bd8257",blush:"#c56d60",hair:"#462d1e",hairLight:"#4d3221",shirt:"#f6f4ef",shoes:"#3a2518",style:"fringe",band:"#55777a"},{id:"sbu",name:"Sbu",skin:"#794a37",blush:"#98523f",hair:"#241a19",hairLight:"#382923",shirt:"#edf2ec",shoes:"#30434c",style:"fade",band:"#55777a"},{id:"nala",name:"Nala",skin:"#81503d",blush:"#9c5849",hair:"#261a20",hairLight:"#3d292e",shirt:"#faf1e7",shoes:"#39282d",style:"puffs",band:"#be6572"},{id:"mia",name:"Mia",skin:"#ecad87",blush:"#d9786a",hair:"#8f5232",hairLight:"#a86640",shirt:"#fff3e7",shoes:"#45302d",style:"pony",band:"#537e83"}],Of=jr[0].id;function Bf(s){return jr.some(e=>e.id===s)}const ar={terracotta:"#bc6347",claySeam:"#8d4734",clayFlap:"#d98252",brass:"#f1be68",darkGold:"#a96a34",teal:"#347574",seaGlass:"#477d86",deepTeal:"#214851",amber:"#e2a555",cream:"#f5db91",plum:"#553946"};function Ra(s,e){const t=s.attributes.position,n=new Float32Array(t.count*3),i=new qe(e);for(let o=0;o<t.count;o++){const a=.985+.033*Math.sin(23*t.getX(o)+14*t.getZ(o))*Math.cos(17*t.getY(o)-6*t.getZ(o));n[o*3]=i.r*a,n[o*3+1]=i.g*a,n[o*3+2]=i.b*a}if(s.setAttribute("color",new un(n,3)),!s.index)return s;const r=s.toNonIndexed();return s.dispose(),r}function Sn(s,e,t,n=.9,i=0){const r=new bn(1,16,10),o=r.attributes.position;for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getY(a),u=o.getZ(a),h=1+.026*Math.sin(c*6+u)*Math.cos(l*5-u*3);o.setXYZ(a,Math.sign(c)*Math.abs(c)**n*t[0]*h,Math.sign(l)*Math.abs(l)**n*t[1]*h,Math.sign(u)*Math.abs(u)**n*t[2]*h)}return r.computeVertexNormals(),r.rotateZ(i),r.translate(...e),Ra(r,s)}function an(s,e,t,n=14,i=!1){const r=new Yi(e.map(o=>new P(...o)),i);return Ra(new Li(r,n,t,6,i),s)}function kf(s,e,t,n,i,r=1){const o=new nu(t,n,6,20);return o.scale(1,r,1),o.rotateY(i),o.translate(...e),Ra(o,s)}function Xy(){const{terracotta:s,claySeam:e,clayFlap:t,brass:n,darkGold:i}=ar,r=[Sn(e,[0,.756,-.223],[.184,.185,.116],.66,-.03),Sn(s,[0,.745,-.262],[.178,.166,.102],.67,-.03),Sn(t,[-.002,.849,-.308],[.168,.091,.048],.66,-.03),an(e,[[-.145,.831,-.337],[-.094,.792,-.351],[.01,.779,-.361],[.105,.794,-.354],[.154,.831,-.335]],.009),Sn(i,[0,.773,-.363],[.03,.038,.012],.62),Sn(n,[0,.766,-.372],[.024,.021,.011],.56)];for(const o of[-1,1])r.push(an(e,[[o*.131,.886,-.203],[o*.153,.969,-.089],[o*.15,.944,.127],[o*.152,.827,.16],[o*.167,.645,.135],[o*.187,.625,-.06],[o*.153,.638,-.256]],.019,18),Sn(n,[o*.151,.82,.18],[.027,.02,.009],.6));return r}function qy(){const{amber:s,clayFlap:e,teal:t,cream:n}=ar,i=(o,a)=>Array.from({length:12},(c,l)=>{const u=l/12*Math.PI*2;return[Math.sin(u)*a,o+.009*Math.sin(u-.6),Math.cos(u)*a+.01]}),r=[an(s,i(.986,.131),.035,26,!0),an(t,i(.971,.151),.017,26,!0),an(n,i(1.001,.15),.007,26,!0),Sn(e,[-.065,.925,.182],[.061,.042,.036],.78,-.27),Sn(s,[-.06,.856,.19],[.061,.085,.028],.66,.12),an(t,[[-.116,.84,.21],[-.06,.835,.22],[-.006,.845,.21]],.012),an(n,[[-.111,.815,.207],[-.058,.809,.215],[-.012,.817,.205]],.006)];for(let o=0;o<4;o++){const a=-.106+o*.028;r.push(an(s,[[a,.805,.204],[a+.002,.787,.209],[a-.003,.771,.2]],.007,6))}for(let o=0;o<3;o++){const a=.903-o*.02;for(let c=0;c<3;c++){const l=-.087+c*.024;r.push(an(e,[[l-.007,a+.004,.215],[l,a-.006,.22],[l+.007,a+.003,.217]],.003,5))}}return r}function Yy(){const{plum:s,brass:e}=ar,t=[an(s,[[-.061,.017,.326],[-.034,.028,.334],[0,.031,.337],[.034,.028,.334],[.061,.017,.326]],.013)];for(const n of[-1,1])t.push(kf(s,[n*.122,.015,.311],.063,.014,n*.36,.97),an(s,[[n*.188,.03,.286],[n*.235,.032,.236],[n*.273,.009,.142],[n*.291,-.024,.065]],.012),Sn(e,[n*.186,.034,.299],[.014,.013,.008]));return t}function $y(){const{plum:s,teal:e,deepTeal:t,brass:n}=ar,r=[an(t,[[-.31,-.01,-.028],[-.29,.103,-.116],[-.214,.173,-.213],[-.103,.225,-.229],[0,.233,-.239],[.103,.225,-.229],[.214,.173,-.213],[.29,.103,-.116],[.31,-.01,-.028]],.025,22)];for(const o of[-1,1])r.push(Sn(s,[o*.295,-.058,-.039],[.04,.08,.061],.76),Sn(e,[o*.324,-.058,-.047],[.037,.072,.056],.68),Sn(n,[o*.353,-.058,-.045],[.008,.03,.024],.71));return r}function Ky(){const{teal:s,deepTeal:e,brass:t}=ar,n=24,i=5,r=Math.PI*2-.94,o=[],a=[],c=[],l=[];for(let h=0;h<=i;h++){const d=h/i;for(let p=0;p<=n;p++){const g=p/n,_=.47+g*r,f=(-Math.cos(_)+1)/2,m=Math.abs(Math.sin(_)),v=.009*Math.sin(_*6),y=Math.sin(d*Math.PI/2),x=[Math.sin(_)*(.129+(.149+v)*y),1.005-d*(.112+.149*f-.128*m)+v*d,Math.cos(_)*(.136+(.126+v)*y)];if(a.push(...x),c.push(g,d),h===i&&o.push(x),h<i&&p<n){const w=h*(n+1)+p,b=w+n+1;l.push(w,b,w+1,w+1,b,b+1)}}}const u=new qt;return u.setAttribute("position",new gt(a,3)),u.setAttribute("uv",new gt(c,2)),u.setIndex(l),u.computeVertexNormals(),[Ra(u,s),an(e,o,.013,26),an(e,[[-.121,.939,.225],[-.065,.934,.236],[0,.937,.244],[.065,.934,.236],[.121,.939,.225]],.014),Sn(t,[0,.937,.254],[.032,.029,.012],.82),an(e,[[-.014,.949,.265],[.013,.949,.265],[-.004,.924,.265]],.004,6)]}function Zy(){const{darkGold:s,brass:e,teal:t,seaGlass:n,cream:i}=ar,r=[an(s,[[-.229,.119,.226],[-.278,.132,.12],[-.273,.151,-.081],[-.176,.161,-.204],[0,.164,-.255],[.176,.161,-.204],[.273,.151,-.081],[.278,.132,.12],[.229,.119,.226]],.017,24),an(s,[[-.035,.126,.332],[0,.135,.348],[.035,.126,.332]],.016)];for(const o of[-1,1])r.push(Sn(t,[o*.105,.131,.332],[.087,.055,.026],.83),kf(e,[o*.099,.134,.352],.069,.012,o*.22,.72),Sn(n,[o*.099,.135,.354],[.059,.041,.019],.88),an(i,[[o*.1-.024,.154,.37],[o*.1-.014,.162,.371],[o*.1+.005,.166,.37]],.005,6));return r}const Jy={satchel:Xy,scarf:qy,glasses:Yy,headphones:$y,capelet:Ky,goggles:Zy},jy={leo:{},sbu:{goggles:[0,.002,-.009],headphones:[0,0,.004]},nala:{goggles:[0,.003,-.006],headphones:[0,-.018,-.018],capelet:[0,0,.009]},mia:{goggles:[0,.005,.008],headphones:[0,-.002,-.01],satchel:[0,-.031,0]}};function Qy(s){const e=new yt;e.name="Clay Workshop head mount";const t=new yt;t.name="Clay Workshop torso mount";const n=new Xt({...s,vertexColors:!0,roughness:.82,side:On,normalScale:new Ae(.35,.35)}),i=new Map,r=new qt,o=new Lt(r,n);let a=null,c;function l(u,h){if(u===a&&h===c)return;if(a=u,c=h,!u||u==="speckled"||u==="jade"){o.removeFromParent();return}let d=i.get(u);if(!d){const _=Jy[u]();d=Ta(_);for(const f of _)f.dispose();i.set(u,d)}o.geometry=d,o.name=`Clay Workshop ${u}`;const p=jy[h][u];o.position.set((p==null?void 0:p[0])??0,(p==null?void 0:p[1])??0,(p==null?void 0:p[2])??0);const g=u==="glasses"||u==="headphones"||u==="goggles"?e:t;o.parent!==g&&g.add(o)}return{head:e,torso:t,setItem:l,dispose(){o.removeFromParent();for(const u of i.values())u.dispose();i.clear(),r.dispose(),n.dispose()}}}const Pn={navy:"#182234",sock:"#f4f2ed",sole:"#22150e",collar:"#fffdf6",shirtSeam:"#b9bac1",buttons:"#d6d1c8",gold:"#efb449",goldLight:"#fadc8c"};function e1(s,e=Of){const t=new yt;t.name="Clay explorer";const n=new yt;t.add(n);const i=new bn(1,14,10),r=i.toNonIndexed();i.dispose();const o=new Xt({vertexColors:!0,roughness:.82,...s,normalScale:new Ae(.35,.35)}),a=new Xt({color:"#2c1d1a",roughness:.12}),c=new zn({color:"#fff8e9"}),l=new Map;function u(B,W,G){const A=B.attributes.position,O=new Float32Array(A.count*3),N=new qe(W),K=G?new qe(G):null;for(let ne=0;ne<A.count;ne++){const V=A.getX(ne),J=A.getY(ne),le=A.getZ(ne),q=.98+.038*Math.sin(29*V+19*le)*Math.cos(23*J-13*le),ie=K?.66*xt.smoothstep(le,.135,.226)*Math.exp(-(((Math.abs(V)-.18)/.08)**2+((J+.075)/.067)**2)):0;O[ne*3]=(N.r+(((K==null?void 0:K.r)??N.r)-N.r)*ie)*q,O[ne*3+1]=(N.g+(((K==null?void 0:K.g)??N.g)-N.g)*ie)*q,O[ne*3+2]=(N.b+(((K==null?void 0:K.b)??N.b)-N.b)*ie)*q}return B.setAttribute("color",new un(O,3)),B}function h(B,W,G,A=1,O=0){const N=r.clone(),K=N.attributes.position,ne=N.attributes.uv,V=Math.PI*(G[0]+G[2])/3,J=Math.PI*G[1]/3,le=.25+Math.sin(W[0]*5.6+W[1]*4.2)*.19,q=.32+Math.sin(W[2]*7.2-W[1]*5.1)*.21;for(let ce=0;ce<K.count;ce++){const Q=K.getX(ce),pe=K.getY(ce),Ue=K.getZ(ce),Xe=1+.027*Math.sin(Q*4+pe*2+1)*Math.cos(Ue*5-pe*3)+.011*Math.sin(pe*8+Ue*3+Q*4);K.setXYZ(ce,Math.sign(Q)*Math.pow(Math.abs(Q),A)*G[0]*Xe,Math.sign(pe)*Math.pow(Math.abs(pe),A)*G[1]*Xe,Math.sign(Ue)*Math.pow(Math.abs(Ue),A)*G[2]*Xe),ne.setXY(ce,le+(ne.getX(ce)-.5)*V,q+(ne.getY(ce)-.5)*J)}const ie=N.attributes.normal;for(let ce=0;ce<ie.count;ce++){const Q=K.getX(ce),pe=K.getY(ce),Ue=K.getZ(ce),Xe=2/A-1,H=Math.sign(Q)*Math.pow(Math.abs(Q/G[0]),Xe)/G[0],ct=Math.sign(pe)*Math.pow(Math.abs(pe/G[1]),Xe)/G[1],nt=Math.sign(Ue)*Math.pow(Math.abs(Ue/G[2]),Xe)/G[2],ot=Math.hypot(H,ct,nt)||1;ie.setXYZ(ce,H/ot,ct/ot,nt/ot)}return N.rotateZ(O),N.translate(...W),u(N,B)}function d(B,W,G,A=10){const O=new Yi(W.map(ne=>new P(...ne))),N=new Li(O,A,G,6,!1),K=N.toNonIndexed();return N.dispose(),u(K,B)}function p(B){const W=Ta(B);for(const G of B)G.dispose();return W}function g(B){const W=new to;W.moveTo(B*.018,.961),W.quadraticCurveTo(B*.05,1.033,B*.093,1.003),W.quadraticCurveTo(B*.129,.981,B*.135,.951),W.lineTo(B*.094,.875),W.lineTo(B*.018,.961);const G=new tr(W,{depth:.008,bevelSize:.008,bevelThickness:.007,bevelSegments:2,steps:1,curveSegments:5}),A=G.attributes.position;for(let O=0;O<A.count;O++)A.setZ(O,A.getZ(O)+.186-(A.getY(O)-.875)*.32);return G.computeVertexNormals(),u(G,Pn.collar)}function _(B,W,G){const A=B.toNonIndexed();return B.dispose(),u(A,W,G)}function f(B,W,G,A=!1){B.computeVertexNormals();const O=B.attributes.normal,N=new P,K=new P,ne=W+1;for(let V=0;V<=G;V++){const J=V*ne,le=J+W;if(A&&(V===0||V===G)){N.set(0,0,0);for(let q=J;q<=le;q++)N.add(K.fromBufferAttribute(O,q));N.normalize();for(let q=J;q<=le;q++)O.setXYZ(q,N.x,N.y,N.z)}else N.fromBufferAttribute(O,J).add(K.fromBufferAttribute(O,le)).normalize(),O.setXYZ(J,N.x,N.y,N.z),O.setXYZ(le,N.x,N.y,N.z)}}function m(B){const W=new bn(.31,56,44),G=W.attributes.position,A=W.attributes.uv;for(let O=0;O<G.count;O++){const N=G.getX(O),K=G.getY(O)*.882-.017,ne=G.getZ(O),V=xt.smoothstep(ne,.06,.235),J=Math.exp(-(((K+.091)/.098)**2)),le=xt.smoothstep(-K,.145,.292),q=Math.exp(-(((Math.abs(N)-.123)/.054)**2+((K-.015)/.043)**2)),ie=Math.exp(-(((Math.abs(N)-.126)/.086)**2+((K-.076)/.037)**2)),ce=Math.exp(-(((N-.01)/.042)**2+((K+.023)/.066)**2)),Q=Math.exp(-(((N-.011)/.042)**2+((K+.057)/.032)**2)),pe=.0019*Math.sin(13*N+8*ne)*Math.cos(15*K-8*ne);G.setXYZ(O,N*(.962+.088*J*V-.18*le)+pe*N,K+pe,ne*.928+.01+V*(.013*J-.018*q+.008*ie+.012*ce+.034*Q)),A.setXY(O,.24+A.getX(O)*.55,.15+A.getY(O)*.63)}return f(W,56,44,!0),_(W,B.skin,B.blush)}function v(B,W,G,A=0,O=0){const K=new va(W.map(([ce,Q])=>new Ae(ce,Q))).getPoints(20);for(const ce of K)ce.x=Math.max(0,ce.x);const ne=new ya(K,24),V=ne.attributes.position;for(let ce=0;ce<V.count;ce++){const Q=V.getX(ce),pe=V.getY(ce),Ue=V.getZ(ce),Xe=1+.022*Math.sin(23*Q+13*pe)*Math.cos(14*Ue-9*pe);V.setXYZ(ce,Q*Xe,pe,Ue*G*Xe+A+Math.max(0,Ue)*O)}ne.computeVertexNormals();const J=ne.attributes.normal,le=new P,q=new P,ie=K.length*24;for(let ce=0;ce<K.length;ce++)le.fromBufferAttribute(J,ce).add(q.fromBufferAttribute(J,ie+ce)).normalize(),J.setXYZ(ce,le.x,le.y,le.z),J.setXYZ(ie+ce,le.x,le.y,le.z);return _(ne,B)}function y(B,W,G,A=1){const O=new Yi(W.map(q=>new P(...q))),N=24,K=12,ne=new Li(O,N,1,K,!1),V=ne.attributes.position,J=new P,le=new P;for(let q=0;q<=N;q++){const ie=q/N;O.getPointAt(ie,J);const ce=ie*(G.length-1),Q=Math.min(G.length-2,Math.floor(ce)),pe=xt.lerp(G[Q],G[Q+1],ce-Q);for(let Ue=0;Ue<=K;Ue++){const Xe=q*(K+1)+Ue;le.fromBufferAttribute(V,Xe).sub(J);const H=pe*(1+.025*Math.cos(Ue*2*Math.PI/K*3+ie*9));V.setXYZ(Xe,J.x+le.x*H,J.y+le.y*H,J.z+le.z*H*A)}}return f(ne,K,N),_(ne,B)}function x(B,W,G=1){return[-.315*Math.cos(B)*Math.sin(W)*G,-.012+.312*Math.cos(W)*G,-.024+.319*Math.sin(B)*Math.sin(W)*G]}function w(B){const G=B.style==="fade"||B.style==="puffs",A=72,O=26,N=new bn(1,A,O,0,Math.PI*2,0,Math.PI*.75),K=N.attributes.position,ne=N.attributes.uv;for(let J=0;J<K.count;J++){const le=ne.getX(J)*Math.PI*2,q=Math.sin(le),ie=1-ne.getY(J),Q=((G?1.54-q*.33:1.81-q*.52)+.03*Math.cos(le*3+.5)+.027*Math.sin(le*6))*ie,pe=Math.sin(Q),Ue=Math.sin(le*14+Q*6+.8*Math.cos(le*3)),Xe=.58*Math.cos(le*17+Q*15)+.42*Math.sin(le*11-Q*21),H=.012*Math.cos(le*4+Q*4)*pe,ct=G?.043*Xe*pe:-.03*Ue**6*pe,nt=xt.smoothstep(ie,.7,.93),ot=xt.smoothstep(ie,.93,1),Re=x(le,Q,1+(ct+H)*(1-nt)+nt*.038-ot*.031);Re[0]+=.016*Math.sin(le)*ot,Re[2]+=.014*Math.max(0,q)**2*nt,K.setXYZ(J,...Re)}f(N,A,O);const V=N.attributes.normal;for(let J=0;J<=A;J++)V.setXYZ(J,0,1,0);return _(N,B.hair)}function b(B,W){const O=new bn(1,32,16),N=O.attributes.position,K=O.attributes.uv;for(let ne=0;ne<N.count;ne++){const V=N.getX(ne),J=N.getY(ne),le=N.getZ(ne),q=K.getX(ne)*8*Math.PI+J*5.4,ie=1+.115*Math.cos(q)*Math.sqrt(Math.max(0,1-J*J))+.057*Math.sin(J*5+V*2);N.setXYZ(ne,W*.283+V*.113*ie+W*J*.025,.222+J*.121*ie,-.176+le*.109*ie)}return f(O,32,16,!0),_(O,B)}function M(B){const{hair:W,hairLight:G,style:A,band:O}=B,N=[w(B)];if(A==="fringe"||A==="pony"){const K=A==="pony"?-1:1;for(let ne=0;ne<6;ne++){const V=.67+ne*.275,J=Math.sin(Math.PI*(ne+.5)/6);N.push(y(ne===2?G:W,[x(V-.48*K,.47,.96),x(V-.3*K,.83,1.006),x(V-.1*K,1.11,1.032),x(V+.16*K,1.24+.125*J,1.025),x(V+.29*K,1.27+.18*J,.992)],[.004,.032,.041,.029,.001],.7))}}if(A==="puffs")for(const K of[-1,1])N.push(h(O,[K*.228,.175,-.151],[.073,.056,.07],.86)),N.push(b(W,K));return A==="pony"&&N.push(y(W,[[-.025,-.052,-.252],[-.063,-.09,-.318],[-.13,-.177,-.367],[-.177,-.264,-.372],[-.225,-.354,-.327]],[.035,.072,.092,.071,.002],.86),h(O,[-.065,-.089,-.326],[.073,.029,.064],.85),y(G,[[-.087,-.113,-.382],[-.15,-.199,-.44],[-.195,-.277,-.414],[-.218,-.327,-.361]],[.003,.016,.012,.001],.5)),N}function S(B){const{skin:W,hair:G,shirt:A,shoes:O,style:N}=B,K=N==="puffs",ne=K||N==="pony",V=N==="fade",J=[v(W,[[.081,.914],[.115,.984],[.1,1.103],[.116,1.133]],.92,.01),v(A,[[.153,.515],[.215,.54],[.222,.619],[.209,.69],[.229,.829],[.246,.898],[.209,.96],[.132,1.002],[.104,.993]],.78),v(Pn.navy,ne?[[.158,.424],[.232,.43],[.258,.456],[.243,.541],[.222,.647],[.19,.672]]:[[.099,.409],[.202,.431],[.231,.501],[.222,.564],[.198,.574]],.78),v(Pn.collar,[[.103,.954],[.133,.964],[.141,.999],[.108,1.025],[.098,1.013]],.94,.001),g(-1),g(1)];if(K){J.push(y(Pn.navy,[[0,.602,.137],[0,.687,.155],[0,.739,.161]],[.14,.143,.074],.24));for(const ce of[-1,1])J.push(y(Pn.navy,[[ce*.101,.69,.163],[ce*.124,.806,.166],[ce*.144,.93,.143],[ce*.142,.968,.1]],[.031,.039,.038,.013],.47))}else{J.push(d(Pn.shirtSeam,[[0,.909,.193],[0,.83,.184],[.003,V?.797:.658,.17]],.0045,8));for(const[ce,Q]of V?[[.873,.19],[.82,.182]]:[[.871,.19],[.793,.18],[.714,.172]])J.push(h(Pn.buttons,[.012,ce,Q],[.013,.013,.007]))}const le=ce=>p([y(A,[[-ce*.054,.037,-.008],[ce*.011,.005,.003],[ce*.035,-.071,.01],[ce*.053,-.161,.02]],[.034,.085,.087,.079,.073,.077,.07],.96),_(Ff(ce),W)]),q=p([v(W,[[.062,-.309],[.067,-.273],[.071,-.2],[.074,-.136],[.086,-.051]],.97,.009),...ne?[]:[v(Pn.navy,[[.074,-.168],[.094,-.171],[.103,-.151],[.107,-.072],[.112,-.012],[.09,.022]],.95)],v(Pn.sock,[[.063,-.369],[.072,-.345],[.072,-.293],[.079,-.281],[.078,-.258],[.069,-.254]],.99,.013),v(V?"#d5d7d1":Pn.sole,[[0,-.463],[.102,-.464],[.116,-.45],[.116,-.43],[.108,-.42],[0,-.42]],1.02,.046,.4),v(O,[[0,-.431],[.101,-.431],[.105,-.41],[.102,-.382],[.077,-.354],[.066,-.336],[0,-.332]],1.02,.049,.39)]),ie=[m(B),...M(B),d(N==="fade"||N==="puffs"?"#925248":"#552b25",[[-.071,-.104,.271],[-.049,-.126,.283],[-.008,-.14,.286],[.033,-.137,.284],[.064,-.116,.276]],.0075,14)];for(const ce of[-1,1])ie.push(h(W,[ce*.278,-.059,.012],[.047,.077,.048],.92,ce*.2),d(G,[[ce*.173,.08,.241],[ce*.136,.093,.269],[ce*.097,.083,.274]],.0095,8));return{torso:p(J),arms:[le(-1),le(1)],leg:q,head:p(ie),crownSeat:N==="fade"?.321:.324}}function C(B,W,G,A=!0){const O=new Lt(G,o);return O.name=W,O.castShadow=A,B.add(O),O}let R=e,D=S(jr.find(B=>B.id===e));l.set(e,D);const L=C(n,"School uniform",D.torso),z=[-1,1].map((B,W)=>{const G=new yt;return G.position.set(B*.22,.922,.007),n.add(G),{pivot:G,mesh:C(G,"Sleeve and clay hand",D.arms[W])}}),U=[-1,1].map(B=>{const W=new yt;return W.position.set(B*.125,.465,B*.046),n.add(W),{pivot:W,mesh:C(W,"School shoe and leg",D.leg)}}),Y=new yt;Y.position.set(.009,1.314,.019),n.add(Y);const X=C(Y,"Sculpted head and hair",D.head),Z=Qy(s);Y.add(Z.head),n.add(Z.torso);const te=new bn(1,14,10),ee=[-1,1].map(B=>{const W=new yt;W.name="Blink pivot",W.position.set(B*.122,.012+B*.004,.265);const G=new Lt(te,a);G.scale.set(.04,.048,.025);const A=new Lt(te,c);return A.position.set(-.01,.016,.022),A.scale.setScalar(.008),W.add(G,A),Y.add(W),W}),oe=new yt;oe.name="Ten-jump crown",oe.position.set(0,D.crownSeat,-.027);const ue=Array.from({length:18},(B,W)=>{const G=W*Math.PI/9;return[Math.sin(G)*.184,.021+(W%3===0?.09:0),Math.cos(G)*.155]});ue.push(ue[0]);const de=p([h(Pn.gold,[0,0,0],[.195,.048,.167],.69),d(Pn.gold,ue,.042,45),h(Pn.goldLight,[0,.111,.154],[.041,.044,.042])]);C(oe,"Moulded amber crown",de,!1),oe.visible=!1,Y.add(oe);let ge=0,j=-1/0;function he(B,W,G,A,O=0,N=-1){A===0&&(j=-1/0),A>ge&&A%10===0&&(j=B),ge=A;const K=xt.clamp(G,0,1),ne=Math.floor(K*13)/13,V=Math.sin(B*3.7),J=W==="flight"?Math.sin(Math.PI*ne):0,le=W==="flight"?Math.max(0,1-K/.14):0,q=W==="land"?Math.exp(-K*5)*Math.cos(K*9):0;n.scale.set(1+q*.15+le*.08,1-q*.19-le*.11+.1*J+V*.013,1+q*.11+le*.07),n.rotation.set(.012*V,1.04-.1*J,-.11*J-.085*le),Y.rotation.set(-.08*J+.025*V,-.095+.08*J,.065*J-.055*q),z[0].pivot.rotation.set(-.13-J*.82+q*.16,0,-.12-.6*J),z[1].pivot.rotation.set(-.18-J*1.13+q*.22,0,.095+.36*J),N>=.2&&(z[1].pivot.rotation.x=-1.15+Math.sin(N*21)*.21,z[1].pivot.rotation.z=1.04),U[0].pivot.rotation.set(-.78*J+.07*q,-.04,-.1*J),U[1].pivot.rotation.set(-.12+.59*J-.1*q,.12,.15*J),U[0].pivot.position.z=-.046+.09*J,U[1].pivot.position.z=.046-.085*J,U[1].pivot.position.y=.465+.09*J;const ie=(B+.7)%3.8,ce=ie>3.63?1-.93*Math.sin((ie-3.63)/.17*Math.PI):1;for(const Ue of ee)Ue.scale.y=ce;const Q=B-j,pe=O>=15;if(oe.visible=pe||Q<1.65,oe.visible){const Ue=pe?1:Math.min(1,Q*7),Xe=O>=75?1.16:O>=50?1.1:O>=30?1.05:1;oe.scale.setScalar(Xe*Math.max(.03,Ue+.19*Math.sin(Math.PI*Ue))),oe.rotation.z=pe?V*.02:Math.sin(Q*9)*.15*Math.exp(-Q*2),oe.position.y=D.crownSeat+(pe?0:.12*Math.exp(-Q*2.5)*Math.sin(Q*8))}}return he(0,"idle",0,0),{group:t,pose:he,equip(B){Z.setItem(B,R)},setCharacter(B){if(B===R)return;let W=l.get(B);W||(W=S(jr.find(G=>G.id===B)),l.set(B,W)),R=B,D=W,L.geometry=W.torso,X.geometry=W.head,z.forEach(({mesh:G},A)=>{G.geometry=W.arms[A]}),U.forEach(({mesh:G})=>{G.geometry=W.leg}),oe.position.y=W.crownSeat},dispose(){t.removeFromParent(),Z.dispose();for(const B of l.values())for(const W of[B.torso,B.head,B.leg,...B.arms])W.dispose();r.dispose(),te.dispose(),de.dispose(),o.dispose(),a.dispose(),c.dispose()}}}const t1=""+new URL("Nick_ClayWorld_V1-CxH7Mwf0.glb",import.meta.url).href,ed="Game_Idle_ShakeOff_RT",n1="Game_Jog_RT",td=1.35;function i1(s){const e=Math.max(0,s)%14;return e<3.5?"Game_Idle_A_RT":e<7?"Game_Idle_Listening_RT":e<11.5?"Game_Idle_Subtle_RT":"Game_Idle_FoldArms_RT"}const bc=1.04,ko=Math.PI/2,nd=1.8,id=2.56;function s1(s,e,t,n){return s==="runup"||s==="anticipation"||s==="land"?ko:s==="flight"?ko+.1*Math.sin(Math.PI*Math.max(0,Math.min(1,n))):s==="wrong"?bc:e.includes("Listening")?id:e.includes("Subtle")?nd:e.includes("Jog")?ko:e.includes("FoldArms")||e.includes("ShakeOff")?bc:e.includes("Jump")?ko:[bc,nd,id][Math.abs(t)%3]}function r1(s,e,t,n){const i=n==="waiting"||n==="audition"?1.7:n==="wrong"?2.2:4.2,r=(e-s)*(1-Math.exp(-8*Math.max(0,t)));return s+Math.max(-i*t,Math.min(i*t,r))}const o1=new Cf;let a1;const Wt=document.documentElement,wr=document.querySelector("#nick-motion-picker"),Us="Game_Idle_A_RT",sd="Game_M2M_Jump",zo=.2,wc=.72,c1=1.05,l1=s=>{const e=xt.clamp(s,0,1);return e*e*(3-2*e)};function Tc(s){Wt.dataset.nickPreview=s;const e=document.getElementById("nick-preview-status");e&&(e.textContent=s)}function u1(...s){const e=de=>String(de)==="nick";let t=String(s[1]??"nick");const n=e1(s[0],e(t)?"leo":s[1]),i=n.group.children[0];if(!i)throw Error("Clay Leap explorer body missing");const r=[...i.children],o=new Map(r.map(de=>[de,de.visible])),a=new Gn().setFromObject(n.group).getSize(new P).y,c=new Map,l=new Map;let u=!1,h,d,p,g="idle",_=Us,f=0,m=1,v,y=Us,x=0,w=Us,b=0,M=1.04,S=0,C=-1,R=!1,D=0,L=-1,z=-1,U=!1;function Y(){if(e(t)){for(const de of r)de.visible=!1;h&&(h.visible=!0)}else{for(const de of r)de.visible=o.get(de)??!0;h&&(h.visible=!1)}}Y(),Tc("Loading Nick Mesh2Motion candidate");function X(de,ge,j){const he=l.get(de);if(!he)throw Error("Missing animation "+de);he.enabled=!0,he.time=xt.clamp(ge,0,Math.max(0,he.getClip().duration-1e-7)),he.setEffectiveWeight(j)}(a1??(a1=o1.loadAsync(t1))).then(de=>{if(u)return;const ge=Af(de.scene);let j=0,he=0,B=0;if(ge.traverse(N=>{var K;N instanceof Yl&&(B++,c.set(N.name.replace(/[^A-Za-z0-9]/g,"").toLowerCase(),N)),N instanceof Lt&&(j+=(((K=N.geometry.index)==null?void 0:K.count)??N.geometry.attributes.position.count)/3,N.castShadow=!0,N.receiveShadow=!0),N instanceof Kd&&(he++,N.frustumCulled=!1)}),j!==40758||he!==11||B!==63||de.animations.length!==20)throw Error("Model geometry/animation gate failed "+[j,he,B,de.animations.length]);const W=new yt;W.name="Nick Relaxed Arms V1",W.add(ge),ge.updateMatrixWorld(!0);const G=new Gn().setFromObject(ge,!0),A=G.getSize(new P),O=G.getCenter(new P);if(!(A.y>0&&a>0))throw Error("Invalid Nick or explorer bounds");ge.position.sub(new P(O.x,G.min.y,O.z)),W.scale.setScalar(a/A.y),p=Gy(c),d=new qm(ge);for(const N of de.animations){const K=d.clipAction(N);K.setLoop(Dd,1),K.clampWhenFinished=!0,K.play(),K.paused=!0,K.setEffectiveWeight(0),l.set(N.name,K)}X(Us,0,1),d.update(0),h=W,i.add(h),Y(),Wt.dataset.nickTriangles=String(j),Wt.dataset.nickBones=String(B),Wt.dataset.nickSkins=String(he),Wt.dataset.nickClipSource="Mesh2Motion rebased to relaxed arms; preserved body and face",Wt.dataset.nickClips=String(l.size),wr&&(wr.disabled=!1),Tc("Nick ready | clay world")}).catch(de=>{console.error("Nick model validation/load failed",de),Tc("Nick unavailable - preview failed")});const Z=new P,te=new P,ee=new P;function oe(de){const ge=W=>c.get(("DEF-"+W+"_"+de).replace(/[^A-Za-z0-9]/g,"").toLowerCase()),j=ge("thigh"),he=ge("shin"),B=ge("foot");return!j||!he||!B?NaN:(j.getWorldPosition(Z),he.getWorldPosition(te),B.getWorldPosition(ee),180-xt.radToDeg(Z.sub(te).angleTo(ee.sub(te))))}function ue(){let de=1/0;for(const ge of["L","R"]){const j=c.get(("DEFtoe"+ge).toLowerCase());j&&(de=Math.min(de,j.getWorldPosition(Z).y))}return de}return{...n,setCharacter(de){t=String(de),n.setCharacter(e(de)?"leo":de),v=void 0,g="idle",f=0,y=Us,x=0,S=0,C=-1,R=!1,Y()},pose(...de){var Ue,Xe,H;if(n.pose(...de),!e(t)||!h||!d||!l.size){Y();return}Y();const[ge,j,he]=de,B=v===void 0?0:xt.clamp(ge-v,0,.1);v=ge;const W=Wt.dataset.nickContextPlay==="true",G=Number(Wt.dataset.nickContextRun??"-1"),A=W&&G>=0,O=Number(Wt.dataset.nickContextCourse??"0"),N=Number(Wt.dataset.nickContextWrong??"0"),K=Number(Wt.dataset.nickContextPrompt??"0");O!==L&&(L=O,M=1.04,S=0,C=-1,R=!1,D=0,z=K),K!==z&&(z=K,S=0),N!==D&&(D=N,R=!0,C=-1,S=0);const ne=(wr==null?void 0:wr.value)||"auto";(j!=="idle"||A)&&(S=0,C=-1),j==="idle"&&!A&&W&&(R&&(R=!1,C=0),C>=0?(C+=B,C*td>=(((Ue=l.get(ed))==null?void 0:Ue.getClip().duration)??2.458)&&(C=-1,S=0)):S+=B),A&&(R=!1,C=-1);let V,J,le;if(A)V=n1,J=G*1.44%(((Xe=l.get(V))==null?void 0:Xe.getClip().duration)??1.166),le="runup";else if(j==="idle"){const ct=W&&C>=0;V=ct?ed:ne!=="auto"?ne:W?i1(S):Us,(g!=="idle"||U||V!==_)&&(_=V,f=0);const nt=((H=l.get(V))==null?void 0:H.getClip().duration)??3;f=(f+B)%nt,J=ct?C*td:f,le=ct?"wrong":ne!=="auto"?"audition":"waiting"}else j==="flight"?(V=sd,J=he<0?xt.clamp(zo+he*.52,0,zo):zo+(wc-zo)*xt.clamp(he,0,1),le=he<0?"anticipation":"flight"):(V=sd,J=wc+(c1-wc)*xt.clamp(he,0,1),le="land");V!==y&&(w=y,b=x,m=0),m+=B;const ie=w===V?1:l1(m/(le==="runup"?.11:le==="wrong"?.13:le==="anticipation"?.075:.14));for(const ct of l.values())ct.setEffectiveWeight(0);X(V,J,ie),ie<1&&X(w,b,1-ie),Wt.dataset.nickBehaviour=le,Wt.dataset.nickWaitSeconds=S.toFixed(3),Wt.dataset.nickRunProgress=G.toFixed(3);const ce=Wt.dataset.nickContextTitle==="true",Q=(p==null?void 0:p.advanceTitle(B,ce))??2.91,pe=ce?Q:s1(le,V,Number(Wt.dataset.nickContextStep??"0"),he);ce&&(M=pe),ce||(M=r1(M,pe,B,le)),Wt.dataset.nickHeading=(M*180/Math.PI).toFixed(2),Wt.dataset.nickHeadingTarget=(pe*180/Math.PI).toFixed(2),d.update(0),i.scale.set(1,1,1),i.rotation.set(0,M,0),h.position.set(0,0,0),h.updateWorldMatrix(!0,!0),p==null||p.apply(h,B,j==="idle"&&!A,ce),Wt.dataset.nickPose=A?"runup":j==="flight"&&he<0?"anticipation":j,Wt.dataset.nickClip=V,Wt.dataset.nickClipTime=J.toFixed(4),Wt.dataset.nickKneeL=oe("L").toFixed(2),Wt.dataset.nickKneeR=oe("R").toFixed(2),Wt.dataset.nickRootX=n.group.position.x.toFixed(4),Wt.dataset.nickRootY=n.group.position.y.toFixed(4),Wt.dataset.nickToeY=ue().toFixed(4),y=V,x=J,g=j,U=A},dispose(){u=!0,d==null||d.stopAllAction(),h==null||h.removeFromParent(),n.dispose()}}}const Ec=64,h1=["#bc7650","#d88450","#e3a465","#c65c47","#f3be72","#a96649"],d1=["#ffd381","#f6a04e","#f5bf51","#e98d70","#e5c49a"],lu=.38,rd=Math.atan(Math.PI/lu)/Math.PI,f1=1.56/(Math.exp(-lu*rd)*Math.sin(Math.PI*rd));function od(s){const e=xt.clamp(s,0,1);return f1*Math.exp(-lu*e)*Math.sin(Math.PI*e)}function p1(s){return s<0||s>=.46?1:1-.14*Math.min(1,s*48)*Math.exp(-s*10)*Math.cos(s*23)}function m1(s){var _;const e=new Ma(1,1),t=e.attributes.position;for(let f=0;f<t.count;f++){const m=t.getX(f),v=t.getY(f),y=t.getZ(f),x=1+.12*Math.sin(m*3+v*2)*Math.cos(y*4);t.setXYZ(f,m*x,v*x*.68,y*x*.84)}const n=new Xt({roughness:.86}),i=new dn(e,n,Ec);i.name="Pooled clay crumbs",i.instanceMatrix.setUsage(Ws),i.frustumCulled=!1;const r=new It,o=h1.map(f=>new qe(f)),a=d1.map(f=>new qe(f)),c=["#f5ad2a","#ffd567","#fff0a5"].map(f=>new qe(f)),l=Array.from({length:Ec},(f,m)=>{const v=o[m%o.length];return i.setColorAt(m,v),{x:0,y:0,z:0,floor:0,dx:0,dy:0,dz:0,size:0,spin:0,age:0,life:0,color:v}});(_=i.instanceColor)==null||_.setUsage(Ws),i.count=0,s.add(i);let u=0,h=48021;function d(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}function p(f,m,v,y){const x=y==="reward"||y==="gold",w=y==="hop",b=y==="gold"?c:x?a:o;for(let M=0;M<v;M++){const S=l[u];u=(u+1)%Ec,S.x=f+(d()-.5)*(x?1.02:.42),S.y=m+(x?.38:.05),S.z=.15+(d()-.5)*.65,S.floor=m,S.dx=(d()-.5)*(x?3.45:2.8)-(w?.6:0),S.dy=x?2.5+d()*1.7:.7+d()*(w?1.18:1.8),S.dz=(d()-.46)*1.55,S.size=(x?.052:.039)+d()*(x?.065:.068),S.spin=(d()-.5)*17,S.age=0,S.life=x?.67+d()*.6:.3+d()*.28,S.color=b[Math.floor(d()*b.length)]}}function g(f){let m=0;for(const v of l){if(v.age>=v.life||(v.age+=f,v.age>=v.life))continue;v.dy-=7.2*f,v.x+=v.dx*f,v.y+=v.dy*f,v.z+=v.dz*f,v.y<v.floor&&(v.y=v.floor,v.dy=Math.max(0,-v.dy*.28),v.dx*=.82,v.dz*=.82);const y=Math.min(1,(v.life-v.age)*6);r.position.set(v.x,v.y+v.size*.68,v.z),r.rotation.set(v.age*v.spin,v.spin*.23,v.age*v.spin*.69),r.scale.setScalar(v.size*y),r.updateMatrix(),i.setMatrixAt(m,r.matrix),i.setColorAt(m,v.color),m++}i.count=m,m>0&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0))}return{takeoff(f,m){p(f,m,5,"hop")},golden(f,m){p(f,m,16,"gold")},land(f,m,v){p(f,m,11,"land"),v&&p(f,m,18,"reward")},update:g,reset(){for(const f of l)f.life=0;u=0,h=48021,i.count=0},dispose(){i.removeFromParent(),i.dispose(),e.dispose(),n.dispose()}}}const Ac=[0,2,4,7,9],os=Math.PI*2;function Fs(s,e,t){const n=s.sampleRate,i=s.createBuffer(1,Math.ceil(n*e),n),r=i.getChannelData(0);for(let o=0;o<r.length;o++){const a=o/n,c=Math.min(1,a*450,(e-a)*140);r[o]=t(a)*c}return i}function g1(s){let e=891345,t=0;function n(){return e=Math.imul(e,1664525)+1013904223>>>0,t=t*.72+(e/2147483648-1)*.28,t}return{hop:Fs(s,.155,i=>{const r=os*(101*i+344*i*i);return(Math.sin(r)*.46+Math.sin(r*1.61)*.13+n()*.12)*Math.exp(-i*16)}),thud:Fs(s,.165,i=>{const r=os*(51*i+3.8*(1-Math.exp(-i*23)));return Math.sin(r)*.66*Math.exp(-i*27)+n()*.51*Math.exp(-i*55)}),bloop:Fs(s,.24,i=>{const r=os*(112*i+3.6*(1-Math.exp(-i*28)))+Math.sin(i*os*15)*1.24*Math.exp(-i*11);return(Math.sin(r)*.67+Math.sin(r*2)*.16)*Math.exp(-i*16)+n()*.22*Math.exp(-i*56)}),marimba:Fs(s,.5,i=>{const r=i*os*261.6256;return .62*Math.sin(r)*Math.exp(-i*9)+.16*Math.sin(r*3.98)*Math.exp(-i*26)+.067*Math.sin(r*9.23)*Math.exp(-i*60)+n()*.12*Math.exp(-i*100)}),flow:Fs(s,.31,i=>{const r=os*329.628*i;return(1-Math.exp(-i*96))*(.23*Math.sin(r)*Math.exp(-i*11)+.09*Math.sin(r*2.01)*Math.exp(-i*17)+.04*Math.sin(r*3.96)*Math.exp(-i*34))}),ceramic:Fs(s,.4,i=>{const r=os*587.33*i;return .27*Math.sin(r)*Math.exp(-i*8)+.11*Math.sin(r*1.57)*Math.exp(-i*14)+.08*Math.sin(r*2.41)*Math.exp(-i*28)+.035*n()*Math.exp(-i*84)})}}function _1(){let s,e,t,n=!1,i=!1;function r(){if(!i){if(!s){const a=window,c=window.AudioContext??a.webkitAudioContext;if(!c)return;try{s=new c,e=s.createGain(),e.gain.value=n?0:.64;const l=s.createDynamicsCompressor();l.threshold.value=-13,l.ratio.value=5,e.connect(l).connect(s.destination),t=g1(s)}catch{return}}s.state==="suspended"&&s.resume().catch(()=>{})}}function o(a,c=1,l=0){if(!s||!e||!t||n||i)return;const u=s.createBufferSource();u.buffer=t[a],u.playbackRate.value=c,u.connect(e),u.onended=()=>u.disconnect(),u.start(s.currentTime+l)}return{unlock:r,setMuted(a){n=a,s&&e&&e.gain.setTargetAtTime(n?0:.64,s.currentTime,.015)},hop(){o("hop")},land(a){o("thud");const c=Math.max(0,Math.min(14,a-1)),l=Ac[c%Ac.length]+Math.floor(c/Ac.length)*12;o("marimba",2**((l+2)/12),.025),a>0&&a%10===0&&o("marimba",2**((l+9)/12),.103)},wrong(){o("bloop")},flow(a){o("flow",a===2?1.25:1,.045)},golden(){o("ceramic")},flag(){o("marimba",2**(4/12),.03)},complete(a){const c=[7,12,16];for(let l=0;l<Math.min(c.length,a);l++)o("marimba",2**(c[l]/12),.13+l*.115)},dispose(){i=!0,e==null||e.disconnect(),s&&s.state!=="closed"&&s.close().catch(()=>{}),e=void 0,t=void 0,s=void 0}}}const ad=["#ec814c","#97ba72","#f79f63","#61d0c2","#b590ed"],Al=1.2;function x1(s){const e=new to;for(let l=0;l<10;l++){const u=Math.PI/2+l*Math.PI/5,h=l%2?.49:1,d=Math.cos(u)*h,p=Math.sin(u)*h;l===0?e.moveTo(d,p):e.lineTo(d,p)}e.closePath();const t=new tr(e,{depth:.31,bevelEnabled:!0,bevelSegments:1,bevelSize:.09,bevelThickness:.09}),n=new Xt({roughness:.81,metalness:0}),i=new dn(t,n,22),r=new qe,o=new It;let a=0,c=0;return i.frustumCulled=!1,i.visible=!1,s.add(i),{start(l,u,h){a=l,c=u;for(let d=0;d<i.count;d++)r.set(d%3?"#ffd36f":ad[h]??ad[0]),i.setColorAt(d,r);i.instanceColor.needsUpdate=!0},apply(l,u){if(i.visible=u>=0&&u<Al,l.rotation.y=0,!i.visible)return;const h=Math.min(1,u/.69);l.position.y+=.61*Math.sin(h*Math.PI),l.rotation.y=2*Math.PI*(h*h*(3-2*h));for(let d=0;d<i.count;d++){const p=d*2.39996,g=1.8+d%7*.38;o.position.set(a+Math.cos(p)*u*(1.05+d%4*.25),c+1.18+g*u-2.25*u*u,.11+Math.sin(p)*u*1.1),o.rotation.set(u*3.2+d,u*4.7,d+u*2.1),o.scale.setScalar((.064+d%4*.023)*Math.min(1,(Al-u)*5)),o.updateMatrix(),i.setMatrixAt(d,o.matrix)}i.instanceMatrix.needsUpdate=!0},dispose(){i.removeFromParent(),i.dispose(),t.dispose(),n.dispose()}}}function v1(){const s=new yt;s.name="Personal Best Clay Ghost",s.visible=!1;const e=[];function t(p,g,_,f,m=0,v=m,y=_){const x=p.index?p.toNonIndexed():p.clone(),w=x.clone();p.dispose(),x.scale(...f).rotateZ(m).translate(..._),w.scale(...f).rotateZ(v).translate(...y);const b=new qe(g),M=x.attributes.position.count,S=new Float32Array(M*3);for(let C=0;C<M;C++){const R=x.attributes.position.getX(C),D=x.attributes.position.getY(C),L=1+Math.sin(R*19+D*21)*.025;S[C*3]=b.r*L,S[C*3+1]=b.g*L,S[C*3+2]=b.b*L}x.setAttribute("color",new gt(S,3)),x.morphAttributes.position=[w.attributes.position],x.morphAttributes.normal=[w.attributes.normal],w.dispose(),e.push(x)}const n=()=>new bn(1,12,8),i=()=>new la(.075,.19,3,8);t(n(),"#c7f3fc",[0,1.25,.01],[.277,.288,.245]),t(n(),"#80c3d4",[-.028,1.388,-.042],[.269,.166,.206],-.15),t(n(),"#c7f3fc",[.006,1.21,.246],[.047,.035,.036]),t(n(),"#b9e8f2",[0,.739,0],[.21,.259,.15]),t(n(),"#84c9d9",[0,.487,-.014],[.183,.097,.134]);for(const p of[-1,1])t(n(),"#528997",[p*.094,1.279,.234],[.024,.035,.019]),t(i(),"#b4e8f2",[p*.236,.715,.015],[1,1,.92],p*.26,p*.82,[p*.267,.77,.084]),t(Ff(p),"#b9e8f2",[p*.204,.678,.009],[.76,.76,.76],p*.26,p*.82,[p*.214,.741,.079]),t(new la(.06,.21,3,8),"#8cd3e5",[p*.103,.269,p*.044],[1,1,1],p*-.08,p*-.46,[p*.117,.325,p*.097]),t(n(),"#71b6cc",[p*.114,.074,.056],[.091,.063,.14],0,p*-.29,[p*.149,.17,p*.098+.056]);const r=Ta(e);for(const p of e)p.dispose();const o=new Xt({vertexColors:!0,color:"#ccf6ff",emissive:"#64c5db",emissiveIntensity:.28,roughness:.82,metalness:.02,transparent:!0,opacity:.42,depthWrite:!1}),a=new Lt(r,o);a.castShadow=a.receiveShadow=!1,s.add(a);const c=document.createElement("canvas");c.width=144,c.height=80;const l=c.getContext("2d");l&&(l.beginPath(),l.moveTo(36,7),l.arcTo(136,7,136,71,31),l.arcTo(136,71,8,71,31),l.arcTo(8,71,8,7,31),l.arcTo(8,7,136,7,31),l.closePath(),l.fillStyle="#164756",l.fill(),l.lineWidth=4,l.strokeStyle="#a3e6ee",l.stroke(),l.font="bold 43px system-ui, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle="#e8fcfa",l.fillText("PB",72,40));const u=new Vn(c);u.colorSpace=kt;const h=new Yd({map:u,depthWrite:!1,toneMapped:!1}),d=new _0(h);return d.position.set(0,1.83,.05),d.scale.set(.63,.35,1),s.add(d),{group:s,pose(p,g,_,f){const m=f?Math.sin(Math.PI*_):0;s.position.set(p,g,-.58),a.rotation.set(0,1.015-.1*m,-.18*m),a.scale.y=1+.08*m,a.morphTargetInfluences[0]=m,d.position.y=1.83+.13*m},dispose(){s.removeFromParent(),r.dispose(),o.dispose(),h.dispose(),u.dispose()}}}function M1(s){const e=new Map,t=new Map,n=new qe("#ffc47d"),i=new qe("#ffd36a"),r=document.createElement("canvas");r.width=r.height=128;const o=r.getContext("2d");if(o){o.fillStyle="#f5d9b9",o.fillRect(0,0,128,128);for(let f=0;f<96;f++)o.fillStyle=f%4===0?"#875b4b":"#b28466",o.globalAlpha=f%4===0?.55:.29,o.beginPath(),o.ellipse((f*47.93+5.1)%128,(f*73.29+13.8)%128,.44+f%5*.17,.48+f%7*.13,f,0,Math.PI*2),o.fill()}const a=new Vn(r);a.colorSpace=kt,a.wrapS=a.wrapT=Qn;const c=new Xt({color:"#ffc846",emissive:"#bd5906",emissiveIntensity:.22,roughness:.42,metalness:.25,vertexColors:!0,normalMap:(s==null?void 0:s.normalMap)??null,roughnessMap:(s==null?void 0:s.roughnessMap)??null,normalScale:new Ae(.51,.51)});c.name="Golden Glaze Stone";function l(f){const m=f==="speckled",v=new Xt({color:m?"#f2d4b8":"#6cbb9a",map:m?a:null,roughness:m?.84:.61,metalness:m?.02:.06,vertexColors:!0,...s,normalScale:new Ae(.64,.64)});v.name=m?"Speckled Stoneware Glaze":"Jade Celadon Glaze";const y=u(v);return h(y,v),y}function u(f){const m=f.clone();m.name="Kiln Flow",m.emissive.copy(n),m.emissiveIntensity=.065;const v=f.clone();return v.name="Master Kiln Flow",v.emissive.copy(i),v.emissiveIntensity=.12,[f,m,v]}function h(f,m){f[1].color.copy(m.color).lerp(n,.16),f[2].color.copy(m.color).lerp(i,.3)}const d=l("speckled"),p=l("jade");function g(f){if(e.has(f))return;const m=f.children[1];if(!(m instanceof Lt)||!(m.material instanceof Xt))return;const v=m.material;let y=t.get(v);y||(y=u(v),t.set(v,y)),e.set(f,{mesh:m,original:v,flow:y})}function _(f,m,v,y){const x=e.get(f);if(!x)return;if(v){x.mesh.material=c;return}const w=y==="speckled"?d:y==="jade"?p:x.flow;x.flow===w&&m&&w[m].color.copy(x.original.color).lerp(m===1?n:i,m===1?.16:.3),x.mesh.material=w[m]}return{bind:g,apply:_,shimmer(f){c.emissiveIntensity=.21+Math.sin(f*3.6)*.045},dispose(){for(const{mesh:f,original:m}of e.values())f.material=m;for(const f of t.values())f[1].dispose(),f[2].dispose();e.clear(),t.clear();for(const f of d)f.dispose();for(const f of p)f.dispose();c.dispose(),a.dispose()}}}const Or=[2,3,4,5,6,7,8,9,10,11,12],y1=[6,7,8,9,12];function Jo(s){return`${s.left}x${s.right}`}function Rl(s,e){for(let t=s.length-1;t>0;t--){const n=Math.floor(e()*(t+1));[s[t],s[n]]=[s[n],s[t]]}return s}function S1(s,e=Math.random){const t=s==="mix"?Or:s==="tricky"?y1:[s];if(t.some(o=>!Or.includes(o)))throw new RangeError("Select a times table from 2 through 12.");const n=t.flatMap(o=>Or.map(a=>({left:o,right:a,answer:o*a})));let i=[],r=-1;return{next(o){i.length===0&&(i=Rl([...n],e));const a=u=>!(o!=null&&o.has(Jo(u)));let c=i.findIndex(u=>a(u)&&u.answer!==r);c<0&&(c=i.findIndex(a));const l=c>=0?i.splice(c,1)[0]:n.find(u=>a(u)&&u.answer!==r)??n.find(a)??n.find(u=>u.answer!==r)??n[0];return r=l.answer,l}}}function b1(s,e=Math.random){const{left:t,right:n,answer:i}=s,r=new Set;function o(l,u){Or.includes(l)&&Or.includes(u)&&l*u!==i&&r.add(l*u)}o(t-1,n),o(t+1,n),o(t,n-1),o(t,n+1),r.size<2&&(o(t-1,n-1),o(t+1,n+1));const a=Rl([...r],e),c=[i,a[0],a[1]];return Rl(c,e),c}function w1(s,e){const n=[2,10,5,4,9,11,12,3,6,7,8].find(r=>r===s||r===e)??s,i=n===s?e:s;switch(n){case 2:return`Double ${i}: ${i} + ${i}.`;case 10:return`Ten groups of ${i}: multiply ${i} by 10.`;case 5:return`Find 10 × ${i}, then halve it.`;case 4:return`Double ${i}, then double again.`;case 8:return`Double ${i} three times.`;case 9:return`Find 10 × ${i}, then subtract ${i}.`;case 11:return`Find 10 × ${i}, then add ${i}.`;case 12:return`Add 10 × ${i} and 2 × ${i}.`;case 3:return`Double ${i}, then add ${i}.`;case 6:return`Add 5 × ${i} and 1 × ${i}.`;case 7:return`Add 5 × ${i} and 2 × ${i}.`;default:return`Think of ${s} groups of ${e}.`}}const Ho=s=>`${Math.min(s.left,s.right)}x${Math.max(s.left,s.right)}`;function T1(s,e,t){const n=s[e];if(!n||t.has(Ho(n)))return!1;t.add(Ho(n));const i=e+4,r=s.filter(o=>!o.review&&Ho(o)!==Ho(n));for(;s.length<i;){const o=s.at(-1),a=r.find(c=>c.answer!==(o==null?void 0:o.answer))??r[0]??n;s.push({...a,review:!0})}return s.splice(i,0,{left:n.right,right:n.left,answer:n.answer,review:!0}),!0}function cd(s,e=Math.random){const t=S1(s,e),n=new Map,i=new Map;let r=0,o,a;return{next(){let c;for(const h of i.values())h.dueAfter<=r&&(!c||h.dueAfter<c.dueAfter)&&(c=h);if(c)return o=Jo(c.fact),a=o,c.fact;a=void 0;const l=new Set(i.keys());o&&l.add(o);const u=t.next(l);return o=Jo(u),u},record(c,l){const u=Jo(c);if(l){if(r++,a===u){i.delete(u);const d=n.get(u);d&&(d.recovered=!0),a=void 0}return}const h=n.get(u)??{fact:c,misses:0,recovered:!1};h.misses++,h.recovered=!1,n.set(u,h),a=void 0,i.delete(u),i.set(u,{fact:c,dueAfter:r+4})},review(){return Array.from(n.values(),c=>({...c})).sort((c,l)=>l.misses-c.misses)}}}const Rc=60,E1=1e-9;function ld(s){let e=0,t=0,n=0,i=0,r=0,o=!1;return{advance(a){o||!Number.isFinite(a)||a<=0||(e+=a,s&&e>=Rc-E1&&(e=Rc,o=!0))},record(a){o||(a?(t++,i++,r=Math.max(i,r)):(n++,i=0))},snapshot(){const a=t+n;return{elapsed:e,remaining:s?Rc-e:1/0,correct:t,incorrect:n,accuracy:a===0?0:t/a*100,streak:i,bestStreak:r,factsPerMinute:e===0?0:t/e*60,finished:o}}}}const pa=12,jo=[2,3,4,5,6,7,8,9,10,11,12],A1=[{name:"Sunlit Terracotta Canyon",badge:"☀",description:"Anchor Tables"},{name:"Mossy Forest Creek",badge:"♣",description:"Doubling Chain"},{name:"Golden Sunset Mesa",badge:"◆",description:"Pattern Tables"},{name:"Twilight Glaze Lagoon",badge:"☾",description:"Core & Tricky Tables"},{name:"Starlight Summit Kiln",badge:"✦",description:"12×12 Fluency Mastery"}],R1=[["×10","×10",[10],"Ten groups of a number make ten times that number."],["×5","×5",[5],"Multiply by ten, then halve."],["×2","×2",[2],"Double the other factor."],["×10 & ×5 Mix","×10 and ×5",[10,5],"A five-times fact is half the ten-times fact."],["Anchor Canyon Crossing","×2, ×5 and ×10",[2,5,10],"Choose your quickest anchor fact."],["×4","×4",[4],"Double twice to multiply by four."],["×8","×8",[8],"Double the four-times fact."],["×2 & ×4 Doubling","×2 and ×4",[2,4],"A four-times fact is twice the two-times fact."],["×4 & ×8 Doubling","×4 and ×8",[4,8],"Double the four-times fact to get the eight-times fact."],["Doubling Creek Crossing","×2, ×4 and ×8",[2,4,8],"Start by doubling. Repeat as needed for fours and eights."],["×9 (10× − 1×)","×9",[9],"Find ten groups, then subtract one group."],["×11","×11",[11],"Add one group to the ten-times fact."],["Square Numbers","2×2 to 12×12",jo,"A square number has two equal factors.",!0],["×9 & ×11 Mix","×9 and ×11",[9,11],"Use ten groups. Take away one for nine or add one for eleven."],["Pattern Mesa Crossing","×9, ×10 and ×11",[9,10,11],"Look for a fact close to ten groups."],["×3","×3",[3],"Double, then add one group."],["×6","×6",[6],"Double the three-times fact or add one group to the five-times fact."],["×7","×7",[7],"Put five groups and two groups together."],["×12","×12",[12],"Add the ten-times and two-times facts."],["Tricky Lagoon Crossing","×3, ×6, ×7 and ×12",[3,6,7,12],"Build a tricky fact from an anchor fact you remember."],["6s, 7s & 8s Power Mix","×6, ×7 and ×8",[6,7,8],"Recall first. Split or double if you need a bridge."],["7s, 8s & 9s Gauntlet","×7, ×8 and ×9",[7,8,9],"Switch between splitting, doubling and subtracting from ten groups."],["8s, 9s & 12s Gauntlet","×8, ×9 and ×12",[8,9,12],"Recall a related fact if the product does not come to mind."],["12×12 Speed Run","All tables ×2–×12",jo,"Aim for accurate recall across all the tables."],["Grand Clay Summit","All tables ×2–×12",jo,"Choose the quickest reliable way to each product."]],jn=R1.map(([s,e,t,n,i],r)=>{const o=Math.floor(r/5);return{id:r+1,title:s,focus:e,chapter:o,crossing:(r+1)%5===0,goal:(24-o)/10,tables:t,strategy:n,squares:i}});function Qr(s,e,t){return s>=1&&s<=jn.length&&(t||s===1||(e[s-1]??0)>=2)}function ma(s,e=Math.random){var r;const t=[...s.tables];for(let o=t.length-1;o>0;o--){const a=Math.floor(e()*(o+1));[t[a],t[o]]=[t[o],t[a]]}const n=new Set,i=[];for(let o=0;o<pa;o++){const a=t[o%t.length],c=(r=i.at(-1))==null?void 0:r.answer,l=(s.squares?[a]:jo).filter(g=>a*g!==c),u=l.filter(g=>!n.has(`${Math.min(a,g)}x${Math.max(a,g)}`)),h=u.length>0?u:l.length>0?l:[a],d=h[Math.floor(e()*h.length)];n.add(`${Math.min(a,d)}x${Math.max(a,d)}`);const p=o%2===1;i.push({left:p?d:a,right:p?a:d,answer:a*d})}return i}const ud=(s,e,t=!1)=>s==="type"&&e&&!t;function C1(s,e,t,n,i,r={}){const o=r.total??pa,a=r.firstTryCorrect??Math.max(0,s-e),c=s?Math.min(100,100*a/o):0,l=s>=o,u=c>=80,h=Number.isFinite(t)&&t>0&&t<=n*1e3,d=l?r.assisted||!u?1:(i?c===100:c>=90&&h)?3:2:0;let p;return l?r.assisted?p="1★ Complete — Score 2★ (80%+ accuracy) to unlock the next stage! Switch to Type to Leap for 2★–3★ mastery!":d===1?p="1★ Complete — Score 2★ (80%+ accuracy) to unlock the next stage!":d===3?p=i?"Spotless accuracy unlocked Star 3 in Calm Mode!":"You met the speed and accuracy goals for Star 3!":i?p="Finish with spotless accuracy for Star 3 in Calm Mode.":c<90?p="Aim for 90%+ first-try accuracy for Star 3.":!Number.isFinite(t)||t<=0?p=`Aim for ${n.toFixed(1)}s per jump for Star 3.`:p=`${(Math.ceil((t-n*1e3)/100)/10).toFixed(1)}s faster per jump for Star 3!`:p=`${o-s} more jumps to finish the stage.`,{stars:d,accuracy:c,averageMs:t,coaching:p}}const P1=8;function zf(s){var r;const e=[...new Set(s.filter(o=>!o.assisted).map(o=>o.day))].slice(-2),t=(r=s.at(-1))==null?void 0:r.day,n=new Set([...e,t]),i=new Set;for(const o of n){const a=s.filter(l=>l.day===o);for(const l of a.filter(u=>!u.assisted).slice(-6))i.add(l);const c=a.at(-1);c!=null&&c.assisted&&i.add(c)}return s.filter(o=>i.has(o))}function L1(s=new Date){return[s.getFullYear(),String(s.getMonth()+1).padStart(2,"0"),String(s.getDate()).padStart(2,"0")].join("-")}function Hf(s){return Array.isArray(s)?zf(s.flatMap(e=>{if(!e||typeof e!="object")return[];const{day:t,correct:n,assisted:i,calm:r,ms:o}=e;return typeof t!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(t)||typeof n!="boolean"||typeof i!="boolean"||typeof r!="boolean"||typeof o!="number"||!Number.isSafeInteger(o)||o<0?[]:[{day:t,correct:n,assisted:i,calm:r,ms:o}]})):[]}function I1(s,e,t,n,i={}){const r=Math.min(e.left,e.right),o=Math.max(e.left,e.right);if(!Number.isInteger(r)||!Number.isInteger(o)||r<2||o>12||!Number.isFinite(n)||n<0)return;const a=`${r}x${o}`,c=s[a]??(s[a]={attempts:0,correct:0,totalMs:0});c.attempts++,c.correct+=Number(t),c.totalMs+=Math.round(n),c.evidence=zf([...c.evidence??[],{day:i.day??L1(),correct:t,assisted:i.assisted??!1,calm:i.calm??!1,ms:Math.round(n)}])}function N1(s){if(!s.length)return null;s.sort((t,n)=>t-n);const e=Math.floor(s.length/2);return s.length%2?s[e]:(s[e-1]+s[e])/2}function hd(s,e,t){const n=s.map(h=>(h.evidence??[]).filter(d=>!t||d.day===t)),i=n.flatMap(h=>h.filter(d=>!d.assisted)),r=i.filter(h=>h.correct),o=n.filter(h=>h.some(d=>!d.assisted)).length,a=i.length?100*r.length/i.length:null,c=N1(r.filter(h=>!h.calm).map(h=>h.ms)),l=n.some(h=>{const d=h.at(-1);return d&&(!d.correct||d.assisted)});let u="Unsampled";return o>=e&&a!==null&&(a<85||l?u="Developing":a>=90&&c!==null&&c<=2200?u="Automatic":u="Accurate"),{coverage:o,attempts:i.length,accuracy:a,medianMs:c,averageMs:c,status:u}}function Cl(s,e){const t=hd(s,e),i=[...new Set(s.flatMap(r=>(r.evidence??[]).filter(o=>o.correct&&!o.assisted).map(o=>o.day)))].filter(r=>hd(s,e,r).status==="Automatic");return{...t,durableCrossDay:t.status==="Automatic"&&i.length>=2}}function Gf(s){return Object.entries(s).filter(([,e])=>e.attempts>0).map(([e,t])=>{const[n,i]=e.split("x").map(Number),r=Cl([t],1),o=Math.max(0,(r.medianMs??2200)-2200)/1e3+(100-(r.accuracy??0))/20+(r.status==="Developing"?3:0);return{fact:{left:n,right:i,answer:n*i},history:t,...r,need:o}}).sort((e,t)=>t.need-e.need||(t.medianMs??0)-(e.medianMs??0)||e.fact.left-t.fact.left||e.fact.right-t.fact.right)}function uu(s){const e=Gf(s),t=Array.from({length:11},(r,o)=>{const a=o+2,c=e.filter(({fact:l})=>l.left===a||l.right===a).map(l=>l.history);return{table:a,...Cl(c,P1)}}),n=e.filter(({status:r})=>r!=="Automatic").slice(0,5).map(({fact:r,medianMs:o,averageMs:a,accuracy:c,status:l,durableCrossDay:u})=>({fact:r,medianMs:o,averageMs:a,accuracy:c,status:l,durableCrossDay:u})),i=Array.from({length:11},(r,o)=>o+2).flatMap(r=>Array.from({length:13-r},(o,a)=>{const c=r+a,l=s[`${r}x${c}`];return{fact:{left:r,right:c,answer:r*c},...Cl(l?[l]:[],1)}}));return{tables:t,facts:n,allFacts:i}}function Vf(s,e=Math.random){const t=Gf(s);if(!t.length)return ma(jn[0],e);const n=t.filter(({status:c})=>c!=="Automatic"),i=(n.length?n:t).slice(0,5),r=[],o=new Map;function a(c){const l=o.get(c)??0;o.set(c,l+1);const u=l%2===1;r.push(u?{left:c.right,right:c.left,answer:c.answer}:c)}for(const{fact:c}of i)a(c);for(;r.length<12;){const c=r.at(-1),l=i.filter(({fact:p})=>p.answer!==(c==null?void 0:c.answer)),u=l.length?l:i;let h=e()*u.reduce((p,g)=>p+1+g.need,0);const d=u.find(p=>(h-=1+p.need)<0)??u.at(-1);a(d.fact)}return r}function Cc(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function D1(s){const e={};if(!Cc(s))return e;for(const{id:t}of jn){const n=s[t];if(!Cc(n))continue;const{stars:i,duration:r,jumps:o}=n;if(typeof i!="number"||!Number.isInteger(i)||i<1||i>3||typeof r!="number"||!Number.isSafeInteger(r)||r<=0||!Array.isArray(o)||o.length!==pa)continue;let a=0;const c=[];for(const l of o){if(!Cc(l))break;const{launch:u,land:h,lane:d}=l;if(typeof u!="number"||!Number.isSafeInteger(u)||u<a||typeof h!="number"||!Number.isSafeInteger(h)||h<=u||h>r||typeof d!="number"||!Number.isInteger(d)||d<0||d>2)break;c.push({launch:u,land:h,lane:d}),a=h}c.length===pa&&a===r&&(e[t]={stars:i,duration:r,jumps:c})}return e}function U1(s,e,t){const n=s[e];return n&&(t.stars<n.stars||t.stars===n.stars&&t.duration>=n.duration)?!1:(s[e]=t,!0)}function F1(s){const e={stone:0,progress:0,finished:!1};return function(n,i){const r=s[n];if(e.stone=0,e.progress=0,e.finished=!r||i>=r.duration,!r)return e;for(const o of r.jumps){if(i<o.land)return e.progress=Math.max(0,(i-o.launch)/(o.land-o.launch)),e;e.stone++}return e}}const us=[{id:"satchel",name:"Explorer Satchel",kind:"wearable",goal:"Earn 5 Journey stars"},{id:"scarf",name:"Striped Clay Scarf",kind:"wearable",goal:"Earn 12 Journey stars"},{id:"glasses",name:"Round Scholar Glasses",kind:"wearable",goal:"Turn any 3 tables Automatic in Brain Map"},{id:"headphones",name:"Studio Clay Headphones",kind:"wearable",goal:"Earn 25 Journey stars"},{id:"capelet",name:"7-Table Explorer Capelet",kind:"wearable",goal:"Turn ×7 Automatic in Brain Map"},{id:"goggles",name:"8-Table Star Goggles",kind:"wearable",goal:"Turn ×8 Automatic in Brain Map"},{id:"speckled",name:"Speckled Stoneware Glaze",kind:"glaze",goal:"Earn 35 Journey stars"},{id:"jade",name:"Jade Celadon Glaze",kind:"glaze",goal:"Turn ×12 Automatic in Brain Map"}];function Wf(s){const e=s&&typeof s=="object"?s:{},t=Array.isArray(e.unlocked)?e.unlocked:[],n=us.filter(r=>t.includes(r.id)).map(r=>r.id);function i(r){var o;return((o=us.find(a=>a.kind===r&&a.id===e[r]&&n.includes(a.id)))==null?void 0:o.id)??null}return{unlocked:n,wearable:i("wearable"),glaze:i("glaze")}}function O1(s,e,t){const n=uu(t).tables.filter(o=>o.status==="Automatic").map(o=>o.table),i={satchel:e>=5,scarf:e>=12,glasses:n.length>=3,headphones:e>=25,capelet:n.includes(7),goggles:n.includes(8),speckled:e>=35,jade:n.includes(12)},r=us.filter(o=>i[o.id]&&!s.unlocked.includes(o.id)).map(o=>o.id);return s.unlocked.push(...r),r}function B1(s,e){const t=us.find(n=>n.id===e);return!t||!s.unlocked.includes(e)?!1:(s[t.kind]=s[t.kind]===e?null:e,!0)}const dd="canyon-art-direction-journey-v1",fd=6,Ki=["#bf684b","#287b74","#a17aab","#cf9b38","#3b73a6","#72843e"],Gs=s=>typeof s=="object"&&s!==null&&!Array.isArray(s);function Xf(s){return s.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().replace(/\s+/gu," ").slice(0,18).trim()}function Pl(s,e){var n,i;const t=Xf(s);if(!t)throw new Error("Enter a short learner name.");return{id:((i=(n=globalThis.crypto)==null?void 0:n.randomUUID)==null?void 0:i.call(n))??`${Date.now()}-${Math.random().toString(36).slice(2)}`,name:t,color:Ki.includes(e)?e:Ki[0],calm:!1,character:Of,stars:{},diagnostics:{},workshop:Wf(void 0),ghosts:{},ghostOn:!0}}function qf(s,e=!1){if(!Gs(s)||typeof s.name!="string"||!Xf(s.name))return null;const t=Pl(s.name,typeof s.color=="string"?s.color:Ki[0]);if(!e&&typeof s.id=="string"&&/^[a-zA-Z0-9-]{1,72}$/.test(s.id)&&(t.id=s.id),t.calm=s.calm===!0,Bf(s.character)&&(t.character=s.character),t.workshop=Wf(s.workshop),t.ghosts=D1(s.ghosts),t.ghostOn=s.ghostOn!==!1,Gs(s.stars))for(let n=1;n<=25;n++){const i=s.stars[n];typeof i=="number"&&Number.isInteger(i)&&i>=1&&i<=3&&(t.stars[n]=i)}if(Gs(s.diagnostics))for(let n=2;n<=12;n++)for(let i=n;i<=12;i++){const r=`${n}x${i}`,o=s.diagnostics[r];if(!Gs(o))continue;const{attempts:a,correct:c,totalMs:l}=o;typeof a=="number"&&Number.isSafeInteger(a)&&a>0&&typeof c=="number"&&Number.isSafeInteger(c)&&c>=0&&c<=a&&typeof l=="number"&&Number.isSafeInteger(l)&&l>=0&&(t.diagnostics[r]={attempts:a,correct:c,totalMs:l,evidence:Hf(o.evidence)})}return t}function Yf(s){let e=2166136261;for(const t of s)e=Math.imul(e^t,16777619);return(e>>>0).toString(36).padStart(7,"0")}function k1(s){const e=Array.from({length:25},(a,c)=>s.stars[c+1]??0).join("").replace(/0+$/,""),t=Object.entries(s.diagnostics).map(([a,c])=>{const[l,u]=a.split("x").map(Number);return[l*13+u,c.attempts,c.correct,c.totalMs,(c.evidence??[]).map(h=>[h.day,Number(h.correct)+2*Number(h.assisted)+4*Number(h.calm),h.ms])]}),n=[1,s.name,Ki.indexOf(s.color),s.calm?1:0,e,t,s.character];(s.workshop.unlocked.length||Object.keys(s.ghosts).length||!s.ghostOn)&&n.push({workshop:s.workshop,ghosts:s.ghosts,ghostOn:s.ghostOn});const i=new TextEncoder().encode(JSON.stringify(n));let r="";for(const a of i)r+=String.fromCharCode(a);const o=btoa(r).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return`CLAY-${Yf(i)}.${o}`}function z1(s){if(s.length>48e3)throw new Error("This Save Code is too long.");const e=/^CLAY-([0-9a-z]{7})\.([A-Za-z0-9_-]+)$/.exec(s.trim());if(!e)throw new Error("Paste a complete CLAY Save Code.");try{const t=Uint8Array.from(atob(e[2].replace(/-/g,"+").replace(/_/g,"/")),g=>g.charCodeAt(0));if(Yf(t)!==e[1])throw new Error("checksum");const n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t));if(!Array.isArray(n)||n[0]!==1)throw new Error("version");const[,i,r,o,a,c,l,u]=n;if(!Number.isInteger(r)||!Ki[r]||typeof a!="string"||!/^[0-3]{0,25}$/.test(a)||!Array.isArray(c)||c.length>66)throw new Error("format");const h=Object.fromEntries(Array.from(a,(g,_)=>[_+1,Number(g)])),d={};for(const g of c){if(!Array.isArray(g)||g.length!==4&&g.length!==5||!Number.isInteger(g[0]))throw new Error("fact");const[_,f,m,v,y]=g,x=Hf(Array.isArray(y)?y.map(w=>!Array.isArray(w)||w.length!==3||!Number.isInteger(w[1])||w[1]<0||w[1]>7?null:{day:w[0],correct:!!(w[1]&1),assisted:!!(w[1]&2),calm:!!(w[1]&4),ms:w[2]}):[]);d[`${Math.floor(_/13)}x${_%13}`]={attempts:f,correct:m,totalMs:v,evidence:x}}const p=qf({...Gs(u)?u:{},name:i,color:Ki[r],calm:o===1,character:l,stars:h,diagnostics:d},!0);if(p)return p}catch{}throw new Error("This Save Code could not be verified. Copy it again and retry.")}function H1(s){if(!s)try{s=globalThis.localStorage}catch{}let e=[],t="",n=!1;try{const a=JSON.parse((s==null?void 0:s.getItem(dd))??"null");if(Gs(a)&&Array.isArray(a.profiles)){const c=new Set;e=a.profiles.slice(0,fd).flatMap(l=>{const u=qf(l);return!u||c.has(u.id)?[]:(c.add(u.id),[u])}),t=typeof a.activeId=="string"?a.activeId:"",n=a.teacher===!0}}catch{}e.length||e.push(Pl("Player 1",Ki[0])),e.some(a=>a.id===t)||(t=e[0].id);function i(){try{s==null||s.setItem(dd,JSON.stringify({profiles:e,activeId:t,teacher:n}))}catch{}}function r(){return e.find(a=>a.id===t)}function o(a){if(e.length>=fd)throw new Error("All six learner slots are in use.");return e.push(a),t=a.id,i(),a}return{list:()=>[...e],active:r,save:i,select(a){if(!e.some(c=>c.id===a))throw new Error("That learner is unavailable.");t=a,i()},add(a,c){return o(Pl(a,c))},exportCode(){return k1(r())},importCode(a){return o(z1(a))},teacherUnlocked:()=>n,setTeacherUnlocked(a){n=a,i()}}}function G1(){let s=0;return{tier(){return s>=6?2:s>=3?1:0},upcomingGolden(){return s>0&&(s+1)%5===0},accept(e,t,n){return s=e&&(n||t<=2e3)?s+1:0,s>0&&s%5===0},reset(){s=0}}}const V1=["Rhythm Warm-Up","Brain Map Rescue","Journey Push"],pd=1.5;function W1(s){return jn.find(e=>(s[e.id]??0)<2&&Qr(e.id,s,!1))??jn.find(e=>(s[e.id]??0)<3&&Qr(e.id,s,!1))??jn[jn.length-1]}function X1(s,e,t,n=Math.random){const i=ma(jn[e.chapter*5],n);if(s===2)return ma(e,n);if(s===1)return(uu(t).facts.length?Vf(t,n):i).slice(0,10);const r=Object.entries(t).filter(([,c])=>(c.evidence??[]).filter(l=>!l.assisted).length>=2&&(c.evidence??[]).filter(l=>!l.assisted&&l.correct).length/(c.evidence??[]).filter(l=>!l.assisted).length>=.9).sort(([,c],[,l])=>l.attempts-c.attempts||c.totalMs/c.attempts-l.totalMs/l.attempts).map(([c],l)=>{const[u,h]=c.split("x").map(Number);return{left:l%2?h:u,right:l%2?u:h,answer:u*h}}),o=new Set;return[...r,...i].filter(c=>o.has(c.answer)?!1:(o.add(c.answer),!0)).slice(0,8)}function q1(s,e,t){const n=`${Math.min(e.left,e.right)}x${Math.max(e.left,e.right)}`,i=s.get(n);i?(i.totalMs+=t,i.count++):s.set(n,{totalMs:t,count:1})}function Y1(s,e){let t=0,n=0;for(const[i,r]of s){const o=e.get(i);o&&(t+=r.totalMs/r.count-o.totalMs/o.count,n++)}return n>0?Math.round(t/n):null}function $1(s){const e=new P;let t=-3.3,n=0,i=0;return{update(r,o,a,c,l=!1,u=r,h=0,d=!1,p=!1){const g=s.aspect<.85,_=Math.max(g?1.65:2.3,(u-r)*.46),f=d?g?0:-2.35:c?g?-1.8:-3.35:r+_,m=d?g?-1.45:.75:c?g?-5.1:.15:o*.63+.59+h*.32,v=l?1:1-Math.exp(-Math.min(a,.055)*(c?4.8:10));i+=((p?1:0)-i)*v;const y=f*(1-i)+(s.aspect>=1.6?-.45:.65)*i;t+=(y-t)*v,n+=(m-n)*v;const x=d?g?8.6:7.4:g?Math.max(16.8,10.3/s.aspect):Math.max(c?13.2:14.5,17/s.aspect),b=s.aspect>=1.6&&!d?x*(c?1:.9)*(1+.115*i):x*(1+.24*i),M=g?58:36;return s.fov!==M&&(s.fov=M,s.updateProjectionMatrix()),s.position.set(t+(d?4.3:.53),n+b*(d?.13:s.aspect>=1.6?.105:.215),b),s.lookAt(t,n,0),s.updateMatrixWorld(),t},project(r,o,a,c,l,u){e.set(r,o,a).project(s),u.x=(e.x+1)*c/2,u.y=(1-e.y)*l/2}}}const Go=1/120,$f=.1;function K1(s){let e=0;return{step(t){for(e+=Math.min(Math.max(0,t),$f);e+1e-9>=Go;)s(Go),e-=Go;return Math.max(0,e/Go)},reset(){e=0}}}function Z1(s,e){const t=K1(s);let n=performance.now(),i=0,r=requestAnimationFrame(o);function o(a){const c=Math.max(0,(a-n)/1e3);n=a,i+=Math.min(c,$f),e(t.step(c),c,i),r=requestAnimationFrame(o)}return{reset(){t.reset(),n=performance.now()},dispose(){cancelAnimationFrame(r)}}}function J1(){let s="";return{get value(){return s},clear(){s=""},erase(){s=s.slice(0,-1)},push(e,t){s+=e;const n=String(t);return s===n?"correct":n.startsWith(s)?"pending":"wrong"}}}function j1(s){function e(t){if(!(t.repeat||t.altKey||t.ctrlKey||t.metaKey)){if(t.key==="Escape"){s.pause();return}s.active()&&(s.mode()==="stones"&&/^[1-3]$/.test(t.key)?(t.preventDefault(),s.stone(Number(t.key)-1)):s.mode()==="type"&&/^\d$/.test(t.key)?(t.preventDefault(),s.digit(t.key)):s.mode()==="type"&&t.key==="Enter"?(t.preventDefault(),s.submit()):s.mode()==="type"&&t.key==="Backspace"&&(t.preventDefault(),s.erase()))}}return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)}function Q1(s){var g;const e=s.querySelector(".keypad-grip"),t=s.parentElement,n="clay-canyon-keypad-position-v1";let i=1;try{const _=localStorage.getItem(n);_!==null&&Number.isFinite(Number(_))&&(i=Math.max(0,Math.min(1,Number(_))))}catch{}let r=null,o=0,a=0;function c(){const _=t.getBoundingClientRect().width,f=Math.min(16,Math.max(4,(_-s.offsetWidth)/2));return{min:f,max:Math.max(f,_-s.offsetWidth-f)}}function l(){if(s.hidden||!s.offsetWidth)return;const{min:_,max:f}=c();s.style.left=Math.round(_+(f-_)*i)+"px",s.style.right="auto",s.dataset.horizontalPosition=String(i)}function u(_,f=!1){if(i=Math.max(0,Math.min(1,_)),l(),f)try{localStorage.setItem(n,String(i))}catch{}}e.addEventListener("pointerdown",_=>{r!==null||_.button!==0||(_.preventDefault(),r=_.pointerId,o=_.clientX,a=s.getBoundingClientRect().left-t.getBoundingClientRect().left,e.setPointerCapture(_.pointerId),s.classList.add("keypad-dragging"))}),e.addEventListener("pointermove",_=>{if(_.pointerId!==r)return;const{min:f,max:m}=c();m>f&&u((a+_.clientX-o-f)/(m-f))});function h(_){_.pointerId===r&&(r=null,s.classList.remove("keypad-dragging"),u(i,!0))}e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("lostpointercapture",h),e.addEventListener("keydown",_=>{const f={ArrowLeft:i-.1,ArrowRight:i+.1,Home:0,End:1};_.key in f?(_.preventDefault(),_.stopPropagation(),u(f[_.key],!0)):(_.key==="Enter"||_.key===" ")&&(_.preventDefault(),_.stopPropagation())});let d=null;const p=_=>_.target.closest("button[data-digit],button[data-action]");s.addEventListener("pointerdown",_=>{if(_.pointerType!=="touch"||d)return;const f=p(_);f&&(d={id:_.pointerId,button:f,x:_.clientX,y:_.clientY})}),s.addEventListener("pointercancel",_=>{(d==null?void 0:d.id)===_.pointerId&&(d=null)}),s.addEventListener("pointerup",_=>{if((d==null?void 0:d.id)!==_.pointerId)return;const{button:f,x:m,y:v}=d;d=null;const y=f.getBoundingClientRect();Math.hypot(_.clientX-m,_.clientY-v)<12&&_.clientX>=y.left&&_.clientX<=y.right&&_.clientY>=y.top&&_.clientY<=y.bottom&&f.getAttribute("aria-disabled")!=="true"&&!f.disabled&&(_.preventDefault(),f.click())}),s.addEventListener("click",_=>{var m;const f=_.pointerType==="touch"||((m=_.sourceCapabilities)==null?void 0:m.firesTouchEvents);_.isTrusted&&f&&p(_)&&(_.preventDefault(),_.stopImmediatePropagation())},!0),new ResizeObserver(l).observe(t),new ResizeObserver(l).observe(s),new MutationObserver(l).observe(s,{attributes:!0,attributeFilter:["hidden"]}),(g=window.visualViewport)==null||g.addEventListener("resize",l),l()}const Pc=[{name:"Automatic",style:"automatic",mark:"◆"},{name:"Accurate",style:"getting-faster",mark:"▲"},{name:"Developing",style:"needs-practice",mark:"●"},{name:"Unsampled",style:"not-played",mark:"○"}];function eS(s,e){s.innerHTML=`<header class="journey-heading">
    <div><h2 id="modal-title">My Brain Map</h2><p>Independent first tries count. Practise at least 8 of 11 facts to reveal a table’s readiness.</p></div>
    <button class="journey-close" type="button" data-action="title" aria-label="Close My Brain Map">×</button>
  </header>
  <div class="brain-tables" aria-label="Table readiness"></div>
  <div class="brain-legend" aria-label="Readiness key">${Pc.map(i=>`<span class="${i.style}">${i.mark} ${i.name}</span>`).join("")}</div>
  <section class="brain-facts"><h3>Facts to Practise</h3><ul></ul></section>
  <button class="primary" type="button" data-action="weak-spots">Practice Weak Spots <span aria-hidden="true">→</span></button>`;const t=s.querySelector(".brain-tables");for(const i of e.tables){const r=document.createElement("div"),o=Pc.find(a=>a.name===i.status)??Pc[3];r.className=`brain-table ${o.style}`,r.title=`×${i.table}: ${o.name} · ${i.coverage}/11 independent facts${i.accuracy===null?"":` · ${Math.round(i.accuracy)}% first try`}${i.medianMs===null?"":` · ${(i.medianMs/1e3).toFixed(1)}s median`}${i.durableCrossDay?" · 2-Day Durable":""}`,r.setAttribute("aria-label",r.title),r.innerHTML=`<strong>×${i.table}</strong><span aria-hidden="true">${o.mark}</span><small style="font-size:.6rem;line-height:1.15">${i.coverage}/11</small>${i.durableCrossDay?'<small style="font-size:.56rem;line-height:1.1">2-Day Durable</small>':""}`,t.append(r)}const n=s.querySelector("ul");for(const i of e.facts.slice(0,5)){const r=document.createElement("li"),o=document.createElement("strong");o.textContent=`${i.fact.left} × ${i.fact.right}`;const a=document.createElement("span");a.textContent=`${i.status}${i.medianMs===null?"":` · ${(i.medianMs/1e3).toFixed(1)}s`}`,r.append(o,a),n.append(r)}if(!n.children.length){const i=document.createElement("li");i.textContent="Keep leaping to sample more facts across your tables.",n.append(i)}}const tS=["canyon","forest","mesa","lagoon","summit"];function nS(s,e,t,n,i){s.innerHTML=`
    <header class="journey-heading">
      <div><h2 id="modal-title">Journey Map</h2><p>Five chapters · 25 stages</p></div>
      <strong class="journey-total"></strong>
      <button class="journey-close" type="button" data-action="title" aria-label="Close journey map">×</button>
    </header>
    <div class="journey-chapters"></div>
    <footer class="journey-actions">
      <button class="clay-secondary teacher-toggle" type="button" data-action="teacher" aria-pressed="${i}">Teacher: Unlock All <span>${i?"On":"Off"}</span></button>
      <button class="clay-secondary" type="button" data-action="quick">Quick Practice <small>60s Sprint / Endless</small></button>
    </footer>`,s.querySelector(".journey-total").textContent=`${e.reduce((o,a)=>o+(n[a.id]??0),0)} / 75 ★`;const r=s.querySelector(".journey-chapters");t.forEach((o,a)=>{const c=document.createElement("section");c.className=`journey-band ${tS[a]}`;const l=document.createElement("div");l.className="chapter-heading";const u=document.createElement("span");u.className="chapter-badge",u.textContent=o.badge,u.setAttribute("aria-hidden","true");const h=document.createElement("div"),d=document.createElement("h3");d.textContent=o.name;const p=document.createElement("p");p.textContent=o.description,h.append(d,p),l.append(u,h);const g=document.createElement("ol");g.className="stage-nodes";for(const _ of e.filter(f=>f.chapter===a)){const f=document.createElement("li"),m=document.createElement("button"),v=n[_.id]??0,y=Qr(_.id,n,i);m.type="button",m.dataset.stage=String(_.id),m.className=`stage-node${_.crossing?" stage-crossing":""}`,m.disabled=!y,m.setAttribute("aria-label",`Stage ${_.id} · ${_.title} · ${v} of 3 stars${y?"":" · Locked"}`),m.title=`${_.title} · ${_.focus}${_.crossing?" · Chapter Crossing":""}`;const x=document.createElement("span");x.className="stage-position",x.textContent=_.crossing?`${_.id} ⚑`:String(_.id);const w=document.createElement("span");w.className="stage-title",w.textContent=_.title;const b=document.createElement("span");b.className="stage-focus",b.textContent=_.focus,b.hidden=_.title===_.focus;const M=document.createElement("span");M.className="stage-rating",M.innerHTML=`<b>${"★".repeat(v)}</b>${"☆".repeat(3-v)}`,M.setAttribute("aria-hidden","true"),m.append(x,w,b,M),f.append(m),g.append(f)}c.append(l,g),r.append(c)})}const iS={satchel:"#a95a3e",scarf:"#bc7b31",glasses:"#76513e",headphones:"#765778",capelet:"#a35349",goggles:"#b98435",speckled:"#bf9b75",jade:"#61896b"};function sS(s,e){s.innerHTML=`<header class="journey-heading">
    <div><h2 id="modal-title">Clay Workshop</h2><p>Choose one accessory and one stone glaze.</p></div>
    <button class="journey-close" type="button" data-action="close-workshop" aria-label="Close Clay Workshop">×</button>
  </header>
  <div class="workshop-items"></div>`;const t=s.querySelector(".workshop-items");for(const n of us){const i=e.unlocked.includes(n.id),r=n.id===(n.kind==="wearable"?e.wearable:e.glaze),o=document.createElement("div");o.className="workshop-item",o.dataset.kind=n.kind;const a=document.createElement("button");a.type="button",a.className="clay-secondary",a.dataset.item=n.id,a.disabled=!i,a.setAttribute("aria-label",n.name),a.setAttribute("aria-pressed",String(r));const c=document.createElement("i");c.className=`workshop-swatch ${n.id}`,c.style.setProperty("--item-color",iS[n.id]),c.setAttribute("aria-hidden","true");const l=document.createElement("span");l.className="workshop-item-details";const u=document.createElement("strong");u.textContent=n.name;const h=document.createElement("small");h.id=`workshop-${n.id}-status`,h.textContent=r?"Equipped · Tap to remove":i?"Tap to equip":`Locked · ${n.goal}`,a.setAttribute("aria-describedby",h.id),l.append(u,h),a.append(c,l),o.append(a),t.append(o)}}const md=s=>`${s.left} × ${s.right}`,rS=[...Array.from({length:11},(s,e)=>`<option value="${e+2}">×${e+2} Table</option>`),'<option value="tricky">Tricky Tables · 6, 7, 8, 9, 12</option>','<option value="mix" selected>Full Mix · 2–12</option>'].join(""),oS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13 1a3 3 0 0 1 0 4m2-7a7 7 0 0 1 0 10"/></svg>',aS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12m6-12v12"/></svg>',Os='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>',cS=["Terracotta","Lagoon","Glaze","Amber","Sky","Moss"],gd=(s=!1)=>`<button class="clay-secondary calm-toggle" data-action="calm" aria-pressed="${s}" type="button">Calm Mode <span>${s?"On":"Off"}</span></button>`,_d=s=>`<button class="clay-secondary ghost-toggle ${s}" data-action="ghost" aria-pressed="true" type="button" hidden>PB Ghost: <span>On</span></button>`;function lS(s,e){s.innerHTML=`
    <div class="top-controls">
      ${_d("ghost-hud")}
      <button class="icon-button" data-action="mute" aria-label="Mute sound" aria-pressed="false">${oS}</button>
      <button class="icon-button" data-action="pause" aria-label="Pause" hidden>${aS}</button>
    </div>
    <section class="start-screen" aria-label="Set up your practice">
      <div class="clay-card start-card">
        <span class="wordmark"><span class="brand-seed" aria-hidden="true"></span> JoGo Clay Lab</span>
        <h1>Clay Leap</h1>
        <p class="subtitle">Times Tables</p>
        <div class="learner-row" hidden>
          <label class="learner-label" for="learner-profile"><i class="avatar-dot" aria-hidden="true"></i> Learner</label>
          <div class="select-wrap"><select id="learner-profile"></select></div>
          <button class="clay-secondary profile-add" data-action="toggle-add-profile" type="button" aria-label="Add learner" aria-expanded="false" aria-controls="learner-form">+</button>
        </div>
        <form id="learner-form" class="learner-form" hidden>
          <label for="learner-name">Short name</label>
          <input id="learner-name" name="name" maxlength="18" autocomplete="off" required placeholder="e.g. Sam">
          <label class="sr-only" for="learner-color">Avatar colour</label>
          <div class="select-wrap"><select id="learner-color" name="color">${Ki.map((A,O)=>`<option value="${A}">${cS[O]}</option>`).join("")}</select></div>
          <button class="clay-secondary" type="submit" data-action="add-profile">Add</button>
          <p class="profile-feedback" role="status" hidden></p>
        </form>
        <fieldset class="character-picker"><legend>Character</legend><div class="character-options">
          ${jr.map(({id:A,name:O,skin:N,hair:K})=>`<button type="button" data-character="${A}" aria-pressed="false">
            <span class="character-icon" aria-hidden="true" style="--skin:${N};--hair:${K}"></span>${O}</button>`).join("")}
        </div></fieldset>
        <nav class="start-nav" aria-label="Journey tools">
          <button class="clay-secondary" data-action="journey" type="button">Journey Map</button>
          <button class="clay-secondary" data-action="diagnostics" type="button">My Brain Map</button>
          <button class="clay-secondary" data-action="workshop" type="button">Clay Workshop</button>
          <button class="clay-secondary" data-action="save" type="button">Save Code</button>
        </nav>
        <button class="primary smart-start" data-action="smart" type="button" aria-describedby="smart-length">
          <span>Start Smart Session <small id="smart-length" aria-hidden="true">3 rounds · 30 core jumps</small></span>${Os}
        </button>
        <div class="settings-form">
          <label class="field-label" for="table-picker">Choose your tables</label>
          <div class="select-wrap"><select id="table-picker">${rS}</select></div>
          <fieldset><legend>How to leap</legend><div class="pills">
            <button data-input="type" type="button">Type to Leap</button><button data-input="stones" type="button">3-Stone Tap</button>
          </div></fieldset>
          <fieldset><legend>Practice mode</legend><div class="pills">
            <button data-round="sprint" type="button">60s Sprint</button><button data-round="endless" type="button">Endless Flow</button>
          </div></fieldset>
        </div>
        <div class="quick-actions">
          ${gd()}
          <button class="clay-secondary quick-launch" data-action="start" type="button">Start leaping ${Os}</button>
        </div>
        <p class="control-hint title-hint">Type the answer to jump. No Enter needed.</p>
      </div>
    </section>
    <section class="play-hud" aria-label="Practice status" hidden>
      <div class="run-stats" aria-label="Progress">
        <div class="clock-stat"><span id="run-time">1:00</span><small id="run-mode">SPRINT</small></div>
        <div class="streak-stat"><span id="run-streak">0</span><small>STREAK</small></div>
        <span id="stage-progress" hidden></span>
      </div>
      <p class="kiln-badge" id="kiln-flow" role="status" hidden><span></span><small hidden>Golden Glaze Stone</small></p>
      <div class="prompt-area">
        <div id="prompt-card" class="prompt-card" aria-live="polite">
          <span id="fact"></span><span id="typed" aria-label="Typed answer"></span>
        </div>
        <div id="feedback" class="feedback" aria-live="assertive" hidden></div>
      </div>
      <p class="control-hint play-hint"></p>
      <p id="milestone" class="milestone" aria-live="polite" hidden></p>
    </section>
    <div class="clay-numpad" role="group" aria-label="Answer keypad" hidden>
      <button type="button" class="keypad-grip" aria-label="Move keypad horizontally; use arrow keys, Home or End" title="Drag left or right"><span aria-hidden="true">•••</span><small>DRAG</small><span aria-hidden="true">•••</span></button>
      <div id="strategy-coach" role="status" aria-live="polite" style="grid-column:1/-1; padding:5px 8px; border-radius:9px; background:#fff3d6; color:#613820; font-weight:700; font-size:.84rem; text-align:center; line-height:1.3" hidden></div>
      ${[7,8,9,4,5,6,1,2,3,0].map(A=>`<button type="button" data-digit="${A}">${A}</button>`).join("")}
      <button type="button" data-action="erase" aria-label="Backspace">⌫</button>
      <button type="button" data-action="clear">Clear</button>
      <button type="button" data-action="submit" aria-label="Enter answer"><span aria-hidden="true">↵</span>Enter</button>
    </div>
    <div class="answers" aria-label="Choose a landing stone" hidden>
      ${[1,2,3].map(A=>`<button type="button" class="stone-answer" data-choice="${A-1}"><span class="answer-stamp"><span class="stone-key">${A}</span><strong></strong></span></button>`).join("")}
    </div>
    <div class="round-transition" role="status" aria-live="polite" hidden>
      <p class="clay-card round-banner"><span></span><strong></strong></p>
    </div>
    <div class="modal-backdrop" hidden>
  <section class="clay-card modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"></section>
    </div>`;function t(A){const O=s.querySelector(A);if(!O)throw new Error(`Missing HUD element ${A}`);return O}const n=t(".start-screen"),i=t(".play-hud"),r=t(".answers"),o=t(".clay-numpad"),a=[...o.querySelectorAll("button[data-digit], button[data-action]")];Q1(o);const c=t("[data-action=pause]"),l=t("[data-action=mute]"),u=t(".top-controls"),h=t("#table-picker"),d=t("#learner-profile"),p=t("[data-action=toggle-add-profile]"),g=t("#learner-form"),_=t("#learner-name"),f=t("#fact"),m=t("#typed"),v=t("#run-time"),y=t("#run-mode"),x=t("#run-streak"),w=t("#feedback"),b=t("#strategy-coach");let M="";const S=t("#milestone"),C=t("#kiln-flow"),R=C.querySelector("span"),D=C.querySelector("small"),L=t(".round-transition"),z=t("#stage-progress"),U=t(".clock-stat"),Y=t(".modal-backdrop"),X=t(".modal-card"),Z=[...r.querySelectorAll("button")];let te="title",ee="type",oe=!1,ue=!0;const de=Z.map(()=>({x:NaN,y:NaN,width:NaN,height:NaN}));function ge(A,O){A.textContent!==O&&(A.textContent=O)}function j(A){g.hidden=!A,p.setAttribute("aria-expanded",String(A)),A&&_.focus()}function he(A,O=".primary"){G(A),X.scrollTop=0,(X.querySelector(O)??X).focus({preventScroll:!0})}function B(){for(const A of s.querySelectorAll("[data-action=ghost]")){const O=A.classList.contains("ghost-hud");A.hidden=!oe||te!==(O?"play":"pause"),A.setAttribute("aria-pressed",String(ue)),ge(A.querySelector("span"),ue?"On":"Off")}}function W(A){const O=t(".unlock-banner");O.hidden=!(A!=null&&A.length),A!=null&&A.length&&(ge(O.querySelector("strong"),A.length===1?"New Item Unlocked!":"New Items Unlocked!"),ge(O.querySelector("span"),A.join(" · ")))}s.addEventListener("click",A=>{const O=A.target.closest("button");if(!(!O||O.disabled)){if(O.dataset.input&&e.setting({input:O.dataset.input}),O.dataset.round&&e.setting({round:O.dataset.round}),O.dataset.choice!==void 0&&e.choose(Number(O.dataset.choice)),O.dataset.digit!==void 0&&e.digit(O.dataset.digit),O.dataset.stage!==void 0&&e.stage(Number(O.dataset.stage)),Bf(O.dataset.character)&&e.setCharacter(O.dataset.character),O.dataset.item){const N=us.find(({id:K})=>K===O.dataset.item);N&&e.equip(N.id)}switch(O.dataset.action){case"start":e.start();break;case"smart":e.smart();break;case"workshop":e.workshop();break;case"close-workshop":e.closeWorkshop();break;case"ghost":e.toggleGhost();break;case"pause":e.pause();break;case"title":e.title();break;case"mute":e.mute();break;case"erase":e.erase();break;case"clear":e.clear();break;case"submit":e.submit();break;case"journey":e.journey();break;case"diagnostics":e.diagnostics();break;case"save":e.saveCodes();break;case"quick":e.quick();break;case"next-stage":e.nextStage();break;case"replay-stage":e.replayStage();break;case"weak-spots":e.weakSpots();break;case"calm":e.setCalm(O.getAttribute("aria-pressed")!=="true");break;case"teacher":e.setTeacher(O.getAttribute("aria-pressed")!=="true");break;case"toggle-add-profile":j(g.hidden);break;case"copy-code":{const N=t("#export-code");N.select();const K=t(".save-feedback");navigator.clipboard?navigator.clipboard.writeText(N.value).then(()=>ge(K,"Code copied."),()=>ge(K,"Code selected. Use your device’s Copy command.")):ge(K,"Code selected. Use your device’s Copy command.");break}}}}),d.addEventListener("change",()=>e.selectProfile(d.value)),g.addEventListener("submit",A=>{A.preventDefault();const O=_.value.trim();if(!O)return;const N=t(".profile-feedback");try{e.addProfile(O,t("#learner-color").value),_.value="",N.hidden=!0,j(!1),d.focus()}catch(K){ge(N,K instanceof Error?K.message:"This learner could not be added."),N.hidden=!1}}),X.addEventListener("submit",A=>{A.target.id==="save-import-form"&&(A.preventDefault(),e.importCode(t("#import-code").value))}),h.addEventListener("change",()=>{const A=h.value;e.setting({table:A==="tricky"||A==="mix"?A:Number(A)})}),X.addEventListener("keydown",A=>{if(A.key!=="Tab")return;const O=[...X.querySelectorAll("button:not(:disabled):not([hidden]), textarea, input, select")],N=O[0],K=O.at(-1);A.shiftKey&&document.activeElement===N&&K?(A.preventDefault(),K.focus()):!A.shiftKey&&document.activeElement===K&&N&&(A.preventDefault(),N.focus())});function G(A){const O=!Y.hidden;te=A,s.dataset.screen=A,n.hidden=A!=="title",i.hidden=A!=="play",c.hidden=A!=="play",r.hidden=A!=="play"||ee!=="stones",r.style.visibility="hidden",o.hidden=A!=="play"||ee!=="type",Y.hidden=A==="title"||A==="play"||A==="transition",L.hidden=A!=="transition",Y.classList.toggle("workshop-backdrop",A==="workshop"),X.classList.toggle("journey-card",A==="journey"),X.classList.toggle("brain-card",A==="diagnostics"),X.classList.toggle("workshop-card",A==="workshop"),u.inert=!Y.hidden||A==="transition",B(),O&&A==="play"&&c.focus({preventScroll:!0}),O&&A==="title"&&h.focus({preventScroll:!0})}return{setScreen:G,setCharacter(A){for(const O of s.querySelectorAll(".character-options button"))O.setAttribute("aria-pressed",String(O.dataset.character===A))},setProfiles(A,O,N){var K;t(".learner-row").hidden=!1,d.replaceChildren();for(const ne of A){const V=document.createElement("option");V.value=ne.id,V.textContent=ne.name,d.append(V)}d.value=O,t(".avatar-dot").style.backgroundColor=((K=A.find(ne=>ne.id===O))==null?void 0:K.color)??"#c77839",p.disabled=A.length>=6,p.title=p.disabled?"All six learner slots are in use":"Add learner";for(const ne of s.querySelectorAll("[data-action=calm]"))ne.setAttribute("aria-pressed",String(N)),ge(ne.querySelector("span"),N?"On":"Off")},settings(A){ee=A.input,h.value=String(A.table),r.hidden=te!=="play"||ee!=="stones",o.hidden=te!=="play"||ee!=="type",s.querySelectorAll("[data-input], [data-round]").forEach(O=>{const N=O.dataset.input===ee||O.dataset.round===A.round;O.setAttribute("aria-pressed",String(N))}),ge(t(".title-hint"),ee==="type"?"Type or tap your answer, then press Enter to jump.":"Choose a landing stone with a tap or 1, 2, 3."),t(".play-hint").hidden=ee==="type",ge(t(".play-hint"),M?`Try this: ${M}`:"Tap a stone or press 1, 2, 3")},setMuted(A){l.setAttribute("aria-pressed",String(A)),l.setAttribute("aria-label",A?"Unmute sound":"Mute sound")},fact(A,O){M="",b.hidden=!0,ge(t(".play-hint"),"Tap a stone or press 1, 2, 3"),ge(f,md(A)),Z.forEach((N,K)=>{ge(N.querySelector("strong"),String(O[K])),N.setAttribute("aria-label",`Stone ${K+1}, ${O[K]}`),N.classList.remove("wrong-stone")})},input(A,O){m.hidden=ee!=="type",ge(m,A||"?"),Z.forEach(N=>{N.disabled=!O||N.classList.contains("wrong-stone")});for(const N of a)N.setAttribute("aria-disabled",String(!O));s.dataset.answering=String(O)},choiceVisibility(A){const O=A?"visible":"hidden";r.style.visibility!==O&&(r.style.visibility=O)},locate(A,O,N,K,ne){const V=Z[A],J=de[A],le=Math.round(O-K/2),q=Math.round(N-ne/2),ie=Math.round(K),ce=Math.round(ne);(le!==J.x||q!==J.y)&&(V.style.transform=`translate3d(${le}px, ${q}px, 0)`),ie!==J.width&&(V.style.width=`${ie}px`),ce!==J.height&&(V.style.height=`${ce}px`),J.x=le,J.y=q,J.width=ie,J.height=ce},wrong(A,O,N){M=N,ge(b,`Try this: ${N}`),b.hidden=!1,ge(t(".play-hint"),`Try this: ${N}`),ge(w,"Try again"),w.hidden=!1,s.classList.add("bonk"),O!==null&&Z[O].classList.add("wrong-stone")},clearFeedback(){w.hidden=!0,s.classList.remove("bonk")},milestone(A){S.hidden=A===0,A&&ge(S,`${A} in a row!`)},kilnFlow(A,O){const N=A===0&&!O;C.hidden!==N&&(C.hidden=N),D.hidden===O&&(D.hidden=!O),N||ge(R,A===2?"Master Kiln Flow":A===1?"Kiln Flow":""),C.classList.toggle("master",A===2)},setGhost(A,O){A===ue&&O===oe||(ue=A,oe=O,B())},stageProgress(A,O,N){z.hidden=O<=0,U.hidden=N,O>0&&ge(z,`Jump ${Math.min(O,Math.max(1,A))} / ${O}`)},update(A,O,N=!1){U.hidden=N;const K=O==="sprint"?Math.ceil(A.remaining):Math.floor(A.elapsed);ge(v,`${Math.floor(K/60)}:${String(K%60).padStart(2,"0")}`),ge(y,z.hidden?O==="sprint"?"SPRINT":"FLOW":"JOURNEY"),ge(x,String(A.streak))},showPause(A,O=!1){X.innerHTML=`<h2 id="modal-title">Take a breather</h2>
        ${gd(O)}
        <fieldset><legend>How to leap</legend><div class="pills">
        <button data-input="type" type="button" aria-pressed="${A.input==="type"}">Type to Leap</button>
        <button data-input="stones" type="button" aria-pressed="${A.input==="stones"}">3-Stone Tap</button>
        </div></fieldset>
        ${_d("ghost-pause")}
        <button class="primary" data-action="pause">Keep leaping ${Os}</button>
        <button class="text-button" data-action="title">Practice setup</button>`,he("pause")},showJourney(A,O,N,K){var J;const ne=((J=document.activeElement)==null?void 0:J.dataset.action)==="teacher",V=te==="journey"?X.scrollTop:0;nS(X,A,O,N,K),he("journey",ne?"[data-action=teacher]":"[data-stage]:not(:disabled)"),X.scrollTop=V},showDiagnostics(A){eS(X,A),he("diagnostics",".journey-close")},showWorkshop(A){var ne;const O=te==="workshop",N=O?X.scrollTop:0,K=O?(ne=document.activeElement)==null?void 0:ne.dataset.item:void 0;sS(X,A),he("workshop",K?`[data-item=${K}]`:".journey-close"),X.scrollTop=N},showRound(A,O){ge(L.querySelector("span"),`Round ${A} of 3`),ge(L.querySelector("strong"),O),G("transition")},showSmartSummary(A){const O=A.improvementMs,N=O===null?"—":Math.abs(O)<50?"Steady":`${(Math.abs(O)/1e3).toFixed(1)}s ${O>0?"faster":"slower"}`;X.innerHTML=`<h2 id="modal-title">Smart Session Summary</h2>
        <div class="summary-stats smart-stats"><div><strong>${A.jumps}</strong><span>Total jumps</span></div>
        <div><strong>${N}</strong><span>${O===null?"No comparable facts yet":"On repeated facts"}</span></div>
        <div><strong>${A.stars} ★</strong><span>Journey result</span></div></div>
        <div class="unlock-banner" role="status" hidden><strong></strong><span></span></div>
        <button class="primary" type="button" data-action="smart">Start Smart Session Again ${Os}</button>
        <div class="stage-actions"><button class="clay-secondary" type="button" data-action="workshop">Clay Workshop</button>
          <button class="clay-secondary" type="button" data-action="title">Practice setup</button></div>`,W(A.unlocked),he("summary")},showSave(A,O=""){X.innerHTML=`<header class="journey-heading">
        <div><h2 id="modal-title">Save Codes</h2><p>Carry this learner’s stars and Brain Map to another device.</p></div>
        <button type="button" class="journey-close" data-action="title" aria-label="Close Save Codes">×</button>
      </header>
      <div class="save-code-block"><label for="export-code">Your learner’s code</label>
        <textarea id="export-code" rows="2" readonly spellcheck="false"></textarea>
        <button class="clay-secondary" type="button" data-action="copy-code">Copy Save Code</button>
      </div>
      <form id="save-import-form" class="save-code-block"><label for="import-code">Import a learner</label>
        <textarea id="import-code" rows="2" required spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="CLAY-…"></textarea>
        <button class="primary" type="submit" data-action="import-code">Import Save Code</button>
      </form><p class="save-feedback" role="status"></p>`,t("#export-code").value=A,ge(t(".save-feedback"),O),he("save",".journey-close")},showStageComplete(A){const O=Array.from({length:3},(N,K)=>`<span class="clay-star${K<A.stars?" earned":""}" style="--star-order:${K}" aria-hidden="true">${K<A.stars?"★":"☆"}</span>`).join("");X.innerHTML=`<h2 id="modal-title">Stage Complete</h2>
        <p class="stage-complete-title"></p>
        <div class="stage-stars" role="img" aria-label="${A.stars} of 3 stars">${O}</div>
        <div class="summary-stats stage-results"><div><strong>${(A.averageMs/1e3).toFixed(1)}s</strong><span>Average / jump</span></div>
        <div><strong>${Math.round(A.accuracy)}%</strong><span>Accuracy</span></div></div>
        <p class="stage-coaching"></p>
        <div class="unlock-banner" role="status" hidden><strong></strong><span></span></div>
        ${A.next?`<button class="primary" type="button" data-action="next-stage">Next Stage ${Os}</button>`:""}
        <div class="stage-actions"><button class="clay-secondary" type="button" data-action="replay-stage">Replay for 3★</button>
        <button class="clay-secondary" type="button" data-action="journey">Journey Map</button>
        <button class="clay-secondary stage-workshop" type="button" data-action="workshop">Clay Workshop</button></div>`,ge(t(".stage-complete-title"),A.title),ge(t(".stage-coaching"),A.coaching),W(A.unlocked),he("summary",A.next?"[data-action=next-stage]":"[data-action=replay-stage]")},showSummary(A,O){X.innerHTML=`<h2 id="modal-title">Sprint complete</h2>
        <div class="summary-stats"><div><strong>${Math.round(A.factsPerMinute)}</strong><span>Facts / min</span></div>
        <div><strong>${Math.round(A.accuracy)}%</strong><span>Accuracy</span></div>
        <div><strong>${A.bestStreak}</strong><span>Best streak</span></div></div>
        <div class="review"><h3>Facts to review</h3><ul></ul></div>
        <button class="primary" data-action="start">Leap again ${Os}</button>
        <button class="text-button" data-action="title">Practice setup</button>`;const N=X.querySelector("ul"),K=O.length?O.map(({fact:ne,misses:V,recovered:J})=>({text:`${md(ne)} = ${ne.answer}`,state:J?"Recovered":`${V} ${V===1?"miss":"misses"}`})):[{text:"No missed facts this round.",state:""}];for(const ne of K){const V=document.createElement("li"),J=document.createElement("span"),le=document.createElement("small");J.textContent=ne.text,le.textContent=ne.state,V.append(J,le),N.append(V)}G("summary"),X.querySelector(".primary").focus()}}}const Vo=document.querySelector("#world"),zi=document.querySelector("#ui"),Lc=document.querySelector("#game");try{uS()}catch(s){console.error(s),zi.innerHTML='<div class="clay-card fatal" role="alert"><h2>Clay Leap needs WebGL 2</h2><p>Try opening this game in Edge or Chrome with graphics acceleration enabled.</p></div>'}function uS(){var ii;const s=zy(Vo),e=M1(s.clayMaps),t=G1(),n=v1();n.group.visible=!1,s.scene.add(n.group);const i=m1(s.scene),r=x1(s.scene),o=$1(s.camera),a=_1(),c=J1(),l=H1();let u=l.active();const h=u1(s.clayMaps,u.character);let d=He();s.scene.add(h.group);const p=Ey(s,we=>{we==="journey"?vi(1):we==="practice"?Pe():we==="workshop"&&gi()},we=>s.setStage(we==="journey"?1:null)),g={input:"type",table:"mix",round:"sprint"},_=lS(zi,{start:Pe,pause:$,title:st,mute:ae,choose:Je,setting:fe,digit:Be,erase:ze,clear:Ge,submit:$e,journey:Tn,diagnostics:ds,saveCodes:ji,quick:st,stage:vi,nextStage:ms,replayStage:es,weakSpots:E,setCalm:ps,selectProfile:fs,addProfile:Ni,setTeacher:ni,importCode:Qi,setCharacter:Nn,smart:Xn,workshop:gi,closeWorkshop:hs,equip:_i,toggleGhost:Ji});_.settings(g),_.setScreen("title");let f="title",m=!1;try{m=localStorage.getItem("canyon-art-muted")==="1"}catch{}_.setMuted(m),a.setMuted(m);const v=4.7,y=1.67,x=.52,w=.33,b=.58,M=12,S=Array.from({length:M},(we,We)=>({index:-1,stones:Array.from({length:3},(tt,pt)=>{const Ot=s.makeStone((pt+Math.floor(We/2))%3);return e.bind(Ot),Ot.visible=!1,s.scene.add(Ot),Ot})})),C=s.makeStone(0);C.visible=!1,C.position.set(.77,.21,.55),C.scale.setScalar(.34),s.scene.add(C),e.bind(C);let R=cd(g.table),D=ld(!0),L=null,z=null,U=0,Y=0,X=!1,Z=!1;const te=new Set,ee=new Set;let oe=!1,ue=null,de=[],ge,j,he=[],B=!0,W=!1,G=0;const A=new Set;let O="title",N=null,K=-1,ne=0,V=0,J=0,le=0,q=!1,ie=!1,ce,Q=[],pe=0;const Ue=4.15,Xe=1.34;let H=-1,ct=!1,nt=0,ot=0;const Re=()=>String(u.character)==="nick";let St=null,Fe=0,Ye=-1,I=1/0,T=-1,re=1,Te=0,be=0,Oe=0,Ce=0,xe=0,Me=!0;const ye={x:0,y:0,ground:0,lastX:0,lastY:0,lastGround:0},F={active:!1,time:0,fromX:0,fromY:0,x:0,y:0,lane:1,golden:!1,launched:0},Se=new Map,me={x:0,y:0},ke={x:0,y:0};function Ie(we,We){return we*v+(We-1)*.56}function De(we,We){return Math.sin(we*.69)*.24+(1-We)*y}function Qe(we=!1){we||(ce=z?z[pe]:R.next(),Q=b1(ce),B=!0,Z=g.input==="stones",te.clear(),_.fact(ce,Q)),q=!1,zi.dataset.step=String(pe),V=ne,_.input("",!0),_.stageProgress(z?pe+1:0,(z==null?void 0:z.length)??0,u.calm),dt()}function lt(){pe=0,Se.clear(),ye.x=ye.y=ye.ground=ye.lastX=ye.lastY=ye.lastGround=0,ot++,nt=0,H=-1,ct=!1,Re()&&(ye.x=ye.lastX=-Ue),F.active=!1,St=null,Fe=0,Ye=-1,I=1/0,T=-1,Te=0,be=0,ue=null,de=[],he=[],t.reset(),B=!0,Y=0,X=g.input==="stones",Z=!1,te.clear(),ee.clear(),W=!1,G=0,F.golden=!1,A.clear(),dt(),K=-1,ne=V=J=le=0,q=!1,c.clear(),i.reset(),_.clearFeedback(),_.milestone(0),Me=!0}function Pe(){N=null,et(null,null)}function et(we,We){a.unlock(),hn(),L=we,(N==null?void 0:N.round)===1&&(g.input="type",_.settings(g)),z=We?We.map(tt=>({...tt})):null,U=(We==null?void 0:We.length)??0,oe=!!We&&!we,s.setStage((L==null?void 0:L.id)??null),zi.dataset.stageId=L?String(L.id):oe?"weak":"quick",N||delete zi.dataset.smartRound,R=cd(g.table),D=ld(!z&&g.round==="sprint"),lt(),ge=L?u.ghosts[L.id]:void 0,j=L&&ge?F1({[L.id]:ge}):void 0,_.setGhost(u.ghostOn,!!ge),f="play",_.setScreen(f),Qe(),_.update(D.snapshot(),z?"endless":g.round,u.calm),N||Dt.reset()}function st(){hn(),z=null,L=null,oe=!1,N=null,delete zi.dataset.smartRound,ge=void 0,j=void 0,_.setGhost(u.ghostOn,!1),s.setStage(null),lt(),f="title",_.setScreen(f),ft()}function He(){return Object.values(u.stars).reduce((we,We)=>we+We,0)}function ft(){u=l.active(),d=He();const we=u.workshop.unlocked.length;mi(),u.workshop.unlocked.length>we&&l.save(),_.setProfiles(l.list(),u.id,u.calm),Yt(u.character)}function Yt(we){h.setCharacter(we),h.equip(u.workshop.wearable),_.setCharacter(we),Vo.dataset.character=we}function Nn(we){u.character!==we&&(u.character=we,Yt(we),l.save())}function mi(){const we=O1(u.workshop,d,u.diagnostics);for(const We of we){const tt=us.find(pt=>pt.id===We).name;de.push(tt),N==null||N.unlocked.add(tt)}}function gi(){O=f==="summary"?"summary":"title",hn(),f="workshop",Me=!0,_.showWorkshop(u.workshop)}function hs(){f==="workshop"&&(Me=!0,O==="summary"&&ue?xi():st())}function _i(we){f!=="workshop"||!B1(u.workshop,we)||(h.equip(u.workshop.wearable),l.save(),_.showWorkshop(u.workshop))}function Ji(){ge&&(u.ghostOn=!u.ghostOn,_.setGhost(u.ghostOn,!0),l.save())}function Xn(){a.unlock(),hn(),N={round:0,stage:W1(u.stars),banner:pd,jumps:0,stars:0,warm:new Map,push:new Map,unlocked:new Set},z=null,L=null,ge=void 0,j=void 0,s.setStage(null),lt(),Ii()}function Ii(){N&&(N.banner=pd,f="transition",zi.dataset.smartRound=String(N.round+1),_.showRound(N.round+1,V1[N.round]))}function xi(){ue&&(f="summary",N?_.showSmartSummary({jumps:N.jumps,improvementMs:Y1(N.warm,N.push),unlocked:[...N.unlocked],stars:N.stars}):_.showStageComplete({title:(L==null?void 0:L.title)??"Weak Spots",next:!!L&&Qr(L.id+1,u.stars,l.teacherUnlocked()),...ue,unlocked:de}))}function hn(){ie&&(mi(),l.save()),ie=!1}function Tn(){hn(),f="journey",_.showJourney(jn,A1,u.stars,l.teacherUnlocked())}function ds(){hn(),f="diagnostics",_.showDiagnostics(uu(u.diagnostics))}function ji(){hn(),f="save",_.showSave(l.exportCode())}function ni(we){l.setTeacherUnlocked(we),Tn()}function fs(we){hn(),l.select(we),ft()}function Ni(we,We){hn(),l.add(we,We),ft()}function Qi(we){try{l.importCode(we),ft(),_.showSave(l.exportCode(),"Learner imported into a separate slot.")}catch(We){_.showSave(l.exportCode(),We instanceof Error?We.message:"That save code could not be read.")}}function ps(we){u.calm=we,l.save(),ft(),_.stageProgress(z?Math.min(pe+1,z.length):0,(z==null?void 0:z.length)??0,u.calm)}function vi(we){const We=jn[we-1];!We||!Qr(we,u.stars,l.teacherUnlocked())||(N=null,et(We,ma(We)))}function ms(){L&&L.id<jn.length?vi(L.id+1):Tn()}function es(){L?vi(L.id):oe?E():Pe()}function E(){N=null,et(null,Vf(u.diagnostics))}function $(){f==="play"?(hn(),f="pause",_.showPause(g,u.calm)):f==="pause"?(f="play",_.setScreen(f),_.input(c.value,se()),Dt.reset()):f==="workshop"?hs():(f==="journey"||f==="diagnostics"||f==="save"||f==="transition")&&st()}function fe(we){(N==null?void 0:N.round)===1&&(f==="play"||f==="pause")&&we.input==="stones"||(we.input&&we.input!==g.input&&c.clear(),we.input==="stones"&&(f==="play"||f==="pause")&&(X=!0,Z=!0),Object.assign(g,we),_.settings(g),_.input(c.value,se()))}function ae(){m=!m,a.setMuted(m),m||a.unlock(),_.setMuted(m);try{localStorage.setItem("canyon-art-muted",m?"1":"0")}catch{}}function se(){return f==="play"&&Fe<=0&&St===null&&(!z||pe<z.length)}function Be(we){!se()||g.input!=="type"||!/^\d$/.test(we)||c.value.length>=3||(c.push(we,ce.answer),_.input(c.value,!0))}function $e(){!se()||g.input!=="type"||!c.value||(c.value===String(ce.answer)?bt(1):at(null))}function ze(){!se()||g.input!=="type"||(c.erase(),_.input(c.value,!0))}function Ge(){!se()||g.input!=="type"||(c.clear(),_.input("",!0))}function Je(we){!se()||g.input!=="stones"||!Number.isInteger(we)||we<0||we>2||te.has(we)||z&&!q||(Q[we]===ce.answer?bt(we):at(we))}function at(we){Ze(!1),Re()&&nt++,B=!1,we!==null&&te.add(we),z&&T1(z,pe,ee),t.reset(),dt(),D.record(!1),z||R.record(ce,!1),a.wrong(),c.clear(),Ye=we??1,Fe=b,_.wrong(ce,we,w1(ce.left,ce.right)),_.input("",!1)}function bt(we){const We=Ze(!0),tt=ud(g.input,B,Z);z&&!z[pe].review&&B&&Y++,W=t.accept(tt,We,u.calm),G=t.tier(),N&&tt&&(N.round===0||N.round===2)&&q1(N.round===0?N.warm:N.push,ce,We),c.clear(),St=we,_.input("",!1),F.active||Tt()}function Ze(we){const We=Math.max(1,Math.round(ne-V));return I1(u.diagnostics,ce,we,We,{assisted:!ud(g.input,B,Z),calm:u.calm}),ie=!0,J+=We,we&&((!z||!z[pe].review)&&(le+=J),J=0),We}function dt(){_.kilnFlow(t.tier(),F.active&&F.golden||W||t.upcomingGolden())}function Tt(){if(St!==null){if(Re()&&pe===0&&!ct){H<0&&(H=0);return}D.record(!0),z||R.record(ce,!0),be=D.snapshot().streak,F.active=!0,F.time=Re()&&pe===0?-.08:-12/60,F.fromX=ye.x,F.fromY=ye.ground,F.lane=St,F.launched=Math.round(ne),F.golden=W,W=!1,F.x=Ie(++pe,St),F.y=De(pe,St),Se.set(pe,St),Se.delete(pe-M),A.delete(pe-M),F.golden&&A.add(pe),St=null,a.hop(),G!==0&&a.flow(G),i.takeoff(ye.x,ye.ground),!z||pe<z.length?Qe():(zi.dataset.step=String(pe),_.input("",!1),_.choiceVisibility(!1),dt())}}function Pt(){ye.x=F.x,ye.y=ye.ground=F.y,F.active=!1,I=0,T=pe,re=F.lane;const we=be>0&&be%10===0;if(i.land(ye.x,ye.y,we),a.land(be),F.golden&&(i.golden(ye.x,ye.y),a.golden()),dt(),L&&he.push({launch:F.launched,land:Math.max(F.launched+1,Math.round(ne)),lane:F.lane}),z&&pe===z.length){const We=D.snapshot();if(ue=C1(U,We.incorrect,le/U,(L==null?void 0:L.goal)??2.2,u.calm,{assisted:X,total:U,firstTryCorrect:Y}),L){const tt=u.stars[L.id]??0;u.stars[L.id]=Math.max(tt,ue.stars),!X&&z.length===U&&U1(u.ghosts,L.id,{stars:ue.stars,duration:he.at(-1).land,jumps:he}),N&&(N.stars=ue.stars)}N&&(N.jumps+=pe),d=He(),mi(),l.save(),ie=!1,K=0,r.start(ye.x,ye.y,(L==null?void 0:L.chapter)??0),a.flag(),a.complete(ue.stars)}we&&(Te=1.3,_.milestone(be))}function Nt(we){if(f==="transition"&&N){N.banner-=we,N.banner<=0&&et(N.round===2?N.stage:null,X1(N.round,N.stage,u.diagnostics));return}if(!(f!=="play"&&f!=="title"&&f!=="workshop")&&(Oe+=we,i.update(we),f==="play")){if(ye.lastX=ye.x,ye.lastY=ye.y,ye.lastGround=ye.ground,I+=we,K>=0&&(K+=we,K>=Al&&ue)){K=-1,N&&N.round<2?(N.round=N.round===0?1:2,Ii()):xi();return}if(Te>0&&(Te-=we,Te<=0&&_.milestone(0)),H>=0){H=Math.min(Xe,H+we);const We=H/Xe,tt=(We<.15?We*We/.3:We-.075)/.925;ye.x=-Ue+Ue*tt,ye.y=ye.ground=0,H>=Xe&&(H=-1,ct=!0,ye.x=0,Tt())}else if(F.active){F.time+=we;const We=Math.max(0,Math.min(1,F.time/x));ye.x=F.fromX+(F.x-F.fromX)*We,ye.ground=F.fromY+(F.y-F.fromY)*We,ye.y=ye.ground+od(We),We===1&&Pt()}else St!==null&&I>=.05&&Tt();Fe>0&&(Fe-=we,Fe<=0&&(_.clearFeedback(),Qe(!0)))}}function jt(){const we=f==="workshop",We=g.input==="stones"&&f!=="title"&&!we;s.setArtBranching(We||we);const tt=we?1:Math.max(1,pe-3),pt=t.upcomingGolden()||W,Ot=t.tier();for(let Mt=0;Mt<M;Mt++){const ut=tt+Mt,Vt=S[ut%M],fn=Se.get(ut);if(Vt.index!==ut){Vt.index=ut;for(let zt=0;zt<3;zt++)Vt.stones[zt].position.set(Ie(ut,zt),De(ut,zt),0)}for(let zt=0;zt<3;zt++){const Qt=Vt.stones[zt];if(Qt.visible=we?zt===1:(!z||ut<=z.length)&&(ut<=pe?zt===fn:We||zt===1),Qt.visible){const pn=!we&&(A.has(ut)||ut===pe+1&&pt);e.apply(Qt,!we&&(ut===pe||ut===pe+1)?Ot:0,pn,u.workshop.glaze)}Qt.scale.y=ut===T&&zt===re?p1(I):1,Qt.rotation.z=ut===pe+1&&zt===Ye&&Fe>0?Math.sin((b-Fe)*44)*Fe*.13:0}}if(We&&f==="play"&&(!z||pe<z.length)){let Mt=!0;for(let ut=0;ut<3;ut++){const Vt=Ie(pe+1,ut),fn=De(pe+1,ut);o.project(Vt,fn-.2,1.1,Ce,xe,me),o.project(Vt+1.22,fn-.2,1.1,Ce,xe,ke);const zt=Math.max(60,(ke.x-me.x)*2),Qt=Math.max(44,zt*.39),pn=me.y-Qt*.17;_.locate(ut,me.x,pn,zt,Qt),Mt&&(Mt=me.x-zt/2>=3&&me.x+zt/2<=Ce-3&&pn-Qt/2>=3&&pn+Qt/2<=xe-3)}_.choiceVisibility(Mt),q=Mt}}function je(){var fn;if(f!=="play"||!u.ghostOn||!L||!j||!ge){n.group.visible=!1;return}const we=j(L.id,ne),We=we.stone>0?ge.jumps[we.stone-1].lane:1,tt=((fn=ge.jumps[we.stone])==null?void 0:fn.lane)??We,pt=Ie(we.stone,We),Ot=De(we.stone,We),Mt=we.progress,ut=pt+(Ie(we.stone+1,tt)-pt)*Mt,Vt=Ot+(De(we.stone+1,tt)-Ot)*Mt+od(Mt);n.group.visible=!0,n.pose(ut,Vt,Mt,Mt>0&&!we.finished)}function $t(we,We,tt){if(p.restore(),f==="play"){ne+=(H>=0?0:We)*1e3,!u.calm&&t.tier()&&se()&&ne-V>2e3&&(t.reset(),dt()),D.advance(H>=0?0:We);const ve=D.snapshot();_.update(ve,z?"endless":g.round,u.calm),ve.finished&&(f="summary",hn(),_.showSummary(ve,R.review()))}const pt=f==="workshop",Ot=f!=="play"&&f!=="title"&&!pt,Mt=Ot?1:we,ut=pt?0:f==="title"&&Re()?-Ue:ye.lastX+(ye.x-ye.lastX)*Mt,Vt=pt?0:ye.lastY+(ye.y-ye.lastY)*Mt,fn=pt?0:ye.lastGround+(ye.ground-ye.lastGround)*Mt,zt=pt?"idle":F.active?"flight":I<w?"land":"idle",Qt=zt==="flight"?F.time/x:zt==="land"?I/w:0;h.group.position.set(ut,Vt,0);const pn=document.documentElement.dataset;pn.nickContextPlay=String(f==="play"||p.flying),pn.nickContextTitle=String(f==="title"&&!p.flying),pn.nickContextCourse=String(ot),pn.nickContextWrong=String(nt),pn.nickContextRun=String(H>=0?H/Xe:-1),pn.nickContextPrompt=String(V),pn.nickContextStep=String(pe),h.pose(Oe,zt,Qt,pt?0:be,d,pt?-1:K),r.apply(h.group,pt?-1:K),Vo.dataset.phase!==zt&&(Vo.dataset.phase=zt);const io=g.input==="stones"&&F.active?Ie(pe+1,1):ut,Ca=o.update(ut,fn,Ot&&!Me?0:We,f==="title"&&!p.flying,Me||p.flying,io,Vt-fn,pt,Re()&&pe===0&&(f==="play"||p.flying));p.cameraStep(f,We),Me=!1,jt(),C.visible=pt&&!!u.workshop.glaze,C.visible&&e.apply(C,0,!1,u.workshop.glaze);const so=z?Se.get(z.length)??(g.input==="stones"&&pe===z.length-1?Math.max(0,Q.indexOf(ce.answer)):1):1,cr=(z==null?void 0:z.length)??12;s.setCheckpoint(!pt&&!!z&&pe>=cr-4,!!(L!=null&&L.crossing),Ie(cr,so),De(cr,so));const ro=F.active&&Qt<.5,k=f==="title"?ut:F.active?ro?F.fromX:F.x:ye.x,_e=F.active?ro?F.fromY:F.y:ye.ground;s.updateFootContact(ut,Vt,pt?0:k,pt?0:_e),s.update(Ca,tt,!Ot&&F.active),je(),e.shimmer(tt),p.beforeDraw(f),s.render()}function vt(){var tt,pt;const we=Math.max(1,Math.floor(((tt=window.visualViewport)==null?void 0:tt.width)??window.innerWidth)),We=Math.max(1,Math.floor(((pt=window.visualViewport)==null?void 0:pt.height)??window.innerHeight));(Ce!==we||xe!==We)&&(Ce=we,xe=We,Lc.style.setProperty("--viewport-width",`${Ce}px`),Lc.style.setProperty("--viewport-height",`${xe}px`),Lc.classList.toggle("compact-landscape",Ce>xe&&xe<=700),Me=!0),s.resize(Ce,xe)}j1({active:se,mode:()=>g.input,digit:Be,erase:ze,submit:$e,stone:Je,pause:$});const _n=()=>{document.hidden&&f==="play"&&$()};document.addEventListener("visibilitychange",_n),window.addEventListener("pagehide",hn),window.addEventListener("resize",vt),window.addEventListener("orientationchange",vt),(ii=window.visualViewport)==null||ii.addEventListener("resize",vt),vt(),ft();const Dt=Z1(Nt,$t)}
