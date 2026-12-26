(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nl="187",Jf=0,_u=1,jf=2,Ir=1,Qf=2,Ar=3,Wi=0,En=1,kn=2,Ws=0,Nr=1,xu=2,vu=3,Mu=4,ep=5,ks=100,tp=101,np=102,ip=103,sp=104,rp=200,op=201,ap=202,cp=203,Md=204,yd=205,lp=206,up=207,hp=208,dp=209,fp=210,pp=211,mp=212,gp=213,_p=214,Dc=0,Uc=1,Fc=2,zr=3,Oc=4,Bc=5,kc=6,zc=7,Dl=0,xp=1,vp=2,Ri=0,Sd=1,bd=2,wd=3,Ul=4,Td=5,Ed=6,Ad=7,yu="attached",Mp="detached",Rd=300,Ks=301,Hr=302,Ia=303,Na=304,ei=1e3,ci=1001,ea=1002,tn=1003,Cd=1004,Rr=1005,cn=1006,Xo=1007,Zn=1008,Nn=1009,Pd=1010,Ld=1011,Gr=1012,Fl=1013,hi=1014,Hn=1015,di=1016,Ol=1017,Bl=1018,Zs=1020,Id=35902,Nd=35899,Dd=1021,Ud=1022,Jn=1023,Xi=1026,Vi=1027,kl=1028,zl=1029,ls=1030,Hl=1031,Gl=1033,qo=33776,Yo=33777,$o=33778,Ko=33779,Hc=35840,Gc=35841,Vc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,$c=37488,Kc=37489,ta=37490,Zc=37491,Jc=37808,jc=37809,Qc=37810,el=37811,tl=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,cl=37819,ll=37820,ul=37821,hl=36492,dl=36494,fl=36495,pl=36283,ml=36284,na=36285,gl=36286,Fd=2200,yp=2201,Sp=2202,Vr=2300,Wr=2301,Da=2302,Su=2303,zs=2400,Hs=2401,ia=2402,Vl=2500,bp=2501,wp=0,Od=1,_l=2,Tp=3200,sa=0,Ep=1,Gi="",Ot="srgb",Dn="srgb-linear",ra="linear",Ft="srgb",Ua=7680,Ap=519,Rp=512,Cp=513,Pp=514,Bd=515,Lp=516,Ip=517,kd=518,zd=519,Hd=35044,Xs=35048,bu="300 es",jn=2e3,Xr=2001;function Np(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Dp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Up(){const s=qr("canvas");return s.style.display="block",s}const wu={};function oa(...s){const e="THREE."+s.shift();console.log(e,...s)}function Gd(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function it(...s){s=Gd(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function dt(...s){s=Gd(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function qs(...s){const e=s.join(" ");e in wu||(wu[e]=!0,it(...s))}function Fp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Op={[Dc]:Dc,[Fc]:kc,[Oc]:Oc,[zr]:Bc,[Uc]:Uc,[kc]:Fc,[zc]:zc,[Bc]:zr};class Ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tu=1234567;const Dr=Math.PI/180,Js=180/Math.PI;function ti(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Et(s,e,t){return Math.max(e,Math.min(t,s))}function Wl(s,e){return(s%e+e)%e}function Bp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function kp(s,e,t){return s!==e?(t-s)/(e-s):0}function Ur(s,e,t){return(1-t)*s+t*e}function zp(s,e,t,n){return Ur(s,e,1-Math.exp(-t*n))}function Hp(s,e=1){return e-Math.abs(Wl(s,e*2)-e)}function Gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Vp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Wp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Xp(s,e){return s+Math.random()*(e-s)}function qp(s){return s*(.5-Math.random())}function Yp(s){s!==void 0&&(Tu=s);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $p(s){return s*Dr}function Kp(s){return s*Js}function Zp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Jp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Vd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function jp(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*p,a*l);break;case"YZY":s.set(c*p,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*p,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*u,a*l);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xa(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xl(s,e){if(e.constructor===Float32Array)return s;const t=xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ql(s,e){if(e.constructor===Float32Array)return s;const t=xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Mt={DEG2RAD:Dr,RAD2DEG:Js,generateUUID:ti,clamp:Et,euclideanModulo:Wl,mapLinear:Bp,inverseLerp:kp,lerp:Ur,damp:zp,pingpong:Hp,smoothstep:Gp,smootherstep:Vp,randInt:Wp,randFloat:Xp,randFloatSpread:qp,seededRandom:Yp,degToRad:$p,radToDeg:Kp,isPowerOfTwo:Zp,ceilPowerOfTwo:Jp,floorPowerOfTwo:Vd,setQuaternionFromProperEuler:jp,normalize:ql,denormalize:Xl},fu=class fu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fu.prototype.isVector2=!0;let Ae=fu;class ln{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],p=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(h!==x||c!==p||l!==f||u!==g){let d=c*p+l*f+u*g+h*x;d<0&&(p=-p,f=-f,g=-g,x=-x,d=-d);let m=1-a;if(d<.9995){const v=Math.acos(d),y=Math.sin(v);m=Math.sin(m*v)/y,a=Math.sin(a*v)/y,c=c*m+p*a,l=l*m+f*a,u=u*m+g*a,h=h*m+x*a}else{c=c*m+p*a,l=l*m+f*a,u=u*m+g*a,h=h*m+x*a;const v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*p,e[t+1]=c*g+u*p+l*h-a*f,e[t+2]=l*g+u*f+a*p-c*h,e[t+3]=u*g-a*h-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),p=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h+p*f*g;break;case"YZX":this._x=p*u*h+l*f*g,this._y=l*f*h+p*u*g,this._z=l*u*g-p*f*h,this._w=l*u*h-p*f*g;break;case"XZY":this._x=p*u*h-l*f*g,this._y=l*f*h-p*u*g,this._z=l*u*g+p*f*h,this._w=l*u*h+p*f*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=n+a+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pu=class pu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pu.prototype.isVector3=!0;let L=pu;const Fa=new L,Eu=new ln,mu=class mu{constructor(e,t,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],f=n[5],g=n[8],x=i[0],d=i[3],m=i[6],v=i[1],y=i[4],_=i[7],b=i[2],w=i[5],M=i[8];return r[0]=o*x+a*v+c*b,r[3]=o*d+a*y+c*w,r[6]=o*m+a*_+c*M,r[1]=l*x+u*v+h*b,r[4]=l*d+u*y+h*w,r[7]=l*m+u*_+h*M,r[2]=p*x+f*v+g*b,r[5]=p*d+f*y+g*w,r[8]=p*m+f*_+g*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,p=a*c-u*r,f=l*r-o*c,g=t*h+n*p+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(i*l-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=p*x,e[4]=(u*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mu.prototype.isMatrix3=!0;let vt=mu;const Oa=new vt,Au=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){const s={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?ra:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Dn]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}const Ct=Qp();function Ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let _s;class e0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=qr("canvas")),_s.width=e.width,_s.height=e.height;const i=_s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let t0=0;class Yl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ba(i[o].image)):r.push(Ba(i[o]))}else r=Ba(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ba(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?e0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}let n0=0;const ka=new L;class nn extends Ki{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=ci,i=ci,r=cn,o=Zn,a=Jn,c=Nn,l=nn.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ti(),this.name="",this.source=new Yl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Rd;nn.DEFAULT_ANISOTROPY=1;const gu=class gu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],f=c[5],g=c[9],x=c[2],d=c[6],m=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,_=(f+1)/2,b=(m+1)/2,w=(u+p)/4,M=(h+x)/4,S=(g+d)/4;return y>_&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=M/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=S/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=M/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(h-x)/v,this.z=(p-u)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gu.prototype.isVector4=!0;let kt=gu;class i0 extends Ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Yl(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends i0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Wd extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class s0 extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const _a=class _a{constructor(e,t,n,i,r,o,a,c,l,u,h,p,f,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,p,f,g,x,d)}set(e,t,n,i,r,o,a,c,l,u,h,p,f,g,x,d){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=p,m[3]=f,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _a().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),o=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const p=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=p-x*l,t[9]=-a*c,t[2]=x-p*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const p=c*u,f=c*h,g=l*u,x=l*h;t[0]=p+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+p*a,t[10]=o*c}else if(e.order==="ZXY"){const p=c*u,f=c*h,g=l*u,x=l*h;t[0]=p-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const p=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=p*l+x,t[1]=c*h,t[5]=x*l+p,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const p=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-p*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=p-x*h}else if(e.order==="XZY"){const p=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r0,e,o0)}lookAt(e,t,n){const i=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ni.crossVectors(n,Rn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ni.crossVectors(n,Rn)),Ni.normalize(),ao.crossVectors(Rn,Ni),i[0]=Ni.x,i[4]=ao.x,i[8]=Rn.x,i[1]=Ni.y,i[5]=ao.y,i[9]=Rn.y,i[2]=Ni.z,i[6]=ao.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],f=n[13],g=n[2],x=n[6],d=n[10],m=n[14],v=n[3],y=n[7],_=n[11],b=n[15],w=i[0],M=i[4],S=i[8],C=i[12],A=i[1],D=i[5],N=i[9],H=i[13],U=i[2],q=i[6],Y=i[10],J=i[14],ee=i[3],Q=i[7],ne=i[11],ce=i[15];return r[0]=o*w+a*A+c*U+l*ee,r[4]=o*M+a*D+c*q+l*Q,r[8]=o*S+a*N+c*Y+l*ne,r[12]=o*C+a*H+c*J+l*ce,r[1]=u*w+h*A+p*U+f*ee,r[5]=u*M+h*D+p*q+f*Q,r[9]=u*S+h*N+p*Y+f*ne,r[13]=u*C+h*H+p*J+f*ce,r[2]=g*w+x*A+d*U+m*ee,r[6]=g*M+x*D+d*q+m*Q,r[10]=g*S+x*N+d*Y+m*ne,r[14]=g*C+x*H+d*J+m*ce,r[3]=v*w+y*A+_*U+b*ee,r[7]=v*M+y*D+_*q+b*Q,r[11]=v*S+y*N+_*Y+b*ne,r[15]=v*C+y*H+_*J+b*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],f=e[14],g=e[3],x=e[7],d=e[11],m=e[15],v=c*f-l*p,y=a*f-l*h,_=a*p-c*h,b=o*f-l*u,w=o*p-c*u,M=o*h-a*u;return t*(x*v-d*y+m*_)-n*(g*v-d*b+m*w)+i*(g*y-x*b+m*M)-r*(g*_-x*w+d*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+i*(r*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],f=e[11],g=e[12],x=e[13],d=e[14],m=e[15],v=t*a-n*o,y=t*c-i*o,_=t*l-r*o,b=n*c-i*a,w=n*l-r*a,M=i*l-r*c,S=u*x-h*g,C=u*d-p*g,A=u*m-f*g,D=h*d-p*x,N=h*m-f*x,H=p*m-f*d,U=v*H-y*N+_*D+b*A-w*C+M*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/U;return e[0]=(a*H-c*N+l*D)*q,e[1]=(i*N-n*H-r*D)*q,e[2]=(x*M-d*w+m*b)*q,e[3]=(p*w-h*M-f*b)*q,e[4]=(c*A-o*H-l*C)*q,e[5]=(t*H-i*A+r*C)*q,e[6]=(d*_-g*M-m*y)*q,e[7]=(u*M-p*_+f*y)*q,e[8]=(o*N-a*A+l*S)*q,e[9]=(n*A-t*N-r*S)*q,e[10]=(g*w-x*_+m*v)*q,e[11]=(h*_-u*w-f*v)*q,e[12]=(a*C-o*D-c*S)*q,e[13]=(t*D-n*C+i*S)*q,e[14]=(x*y-g*b-d*v)*q,e[15]=(u*b-h*y+p*v)*q,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,p=r*l,f=r*u,g=r*h,x=o*u,d=o*h,m=a*h,v=c*l,y=c*u,_=c*h,b=n.x,w=n.y,M=n.z;return i[0]=(1-(x+m))*b,i[1]=(f+_)*b,i[2]=(g-y)*b,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(p+m))*w,i[6]=(d+v)*w,i[7]=0,i[8]=(g+y)*M,i[9]=(d-v)*M,i[10]=(1-(p+x))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xs.set(i[0],i[1],i[2]).length();const a=xs.set(i[4],i[5],i[6]).length(),c=xs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Yn.copy(this);const l=1/o,u=1/a,h=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,t.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,r,o,a=jn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),p=(t+e)/(t-e),f=(n+i)/(n-i);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=jn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),p=-(t+e)/(t-e),f=-(n+i)/(n-i);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===jn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Xr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_a.prototype.isMatrix4=!0;let gt=_a;const xs=new L,Yn=new gt,r0=new L(0,0,0),o0=new L(1,1,1),Ni=new L,ao=new L,Rn=new L,Cu=new gt,Pu=new ln;class Pi{constructor(e=0,t=0,n=0,i=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],p=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class $l{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let a0=0;const Lu=new L,vs=new ln,Mi=new gt,co=new L,dr=new L,c0=new L,l0=new ln,Iu=new L(1,0,0),Nu=new L(0,1,0),Du=new L(0,0,1),Uu={type:"added"},u0={type:"removed"},Ms={type:"childadded",child:null},za={type:"childremoved",child:null};class It extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new L,t=new Pi,n=new ln,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gt},normalMatrix:{value:new vt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Nu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Nu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(dr,co,this.up):Mi.lookAt(co,dr,this.up),this.quaternion.setFromRotationMatrix(Mi),i&&(Mi.extractRotation(i.matrixWorld),vs.setFromRotationMatrix(Mi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u0),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,c0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new L(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bt extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const h0={type:"move"};class Ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const d=t.getJointPose(x,n),m=this._getHandJoint(l,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ga(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ct.workingColorSpace){if(e=Wl(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ga(o,r,e+1/3),this.g=Ga(o,r,e),this.b=Ga(o,r,e-1/3)}return Ct.colorSpaceToWorking(this,i),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=Xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Ct.workingToColorSpace(xn.copy(this),e),Math.round(Et(xn.r*255,0,255))*65536+Math.round(Et(xn.g*255,0,255))*256+Math.round(Et(xn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(xn.copy(this),t);const n=xn.r,i=xn.g,r=xn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Ot){Ct.workingToColorSpace(xn.copy(this),e);const t=xn.r,n=xn.g,i=xn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(lo);const n=Ur(Di.h,lo.h,t),i=Ur(Di.s,lo.s,t),r=Ur(Di.l,lo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new Xe;Xe.NAMES=Xd;class va{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new va(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class d0 extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const $n=new L,yi=new L,Va=new L,Si=new L,ys=new L,Ss=new L,Fu=new L,Wa=new L,Xa=new L,qa=new L,Ya=new kt,$a=new kt,Ka=new kt;class zn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){$n.subVectors(i,t),yi.subVectors(n,t),Va.subVectors(e,t);const o=$n.dot($n),a=$n.dot(yi),c=$n.dot(Va),l=yi.dot(yi),u=yi.dot(Va),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const p=1/h,f=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(o,Si.y),c.addScaledVector(a,Si.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ya.setScalar(0),$a.setScalar(0),Ka.setScalar(0),Ya.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,n),Ka.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ya,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),yi.subVectors(e,t),$n.cross(yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),$n.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return zn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ys.subVectors(i,n),Ss.subVectors(r,n),Wa.subVectors(e,n);const c=ys.dot(Wa),l=Ss.dot(Wa);if(c<=0&&l<=0)return t.copy(n);Xa.subVectors(e,i);const u=ys.dot(Xa),h=Ss.dot(Xa);if(u>=0&&h<=u)return t.copy(i);const p=c*h-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(ys,o);qa.subVectors(e,r);const f=ys.dot(qa),g=Ss.dot(qa);if(g>=0&&f<=g)return t.copy(r);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ss,a);const d=u*g-f*h;if(d<=0&&h-u>=0&&f-g>=0)return Fu.subVectors(r,i),a=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(Fu,a);const m=1/(d+x+p);return o=x*m,a=p*m,t.copy(n).addScaledVector(ys,o).addScaledVector(Ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Wn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),ho.subVectors(this.max,fr),bs.subVectors(e.a,fr),ws.subVectors(e.b,fr),Ts.subVectors(e.c,fr),Ui.subVectors(ws,bs),Fi.subVectors(Ts,ws),is.subVectors(bs,Ts);let t=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-is.z,is.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,is.z,0,-is.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-is.y,is.x,0];return!Za(t,bs,ws,Ts,ho)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,bs,ws,Ts,ho))?!1:(fo.crossVectors(Ui,Fi),t=[fo.x,fo.y,fo.z],Za(t,bs,ws,Ts,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bi=[new L,new L,new L,new L,new L,new L,new L,new L],Kn=new L,uo=new Wn,bs=new L,ws=new L,Ts=new L,Ui=new L,Fi=new L,is=new L,fr=new L,ho=new L,fo=new L,ss=new L;function Za(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ss.fromArray(s,r);const a=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),u=n.dot(ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const en=new L,po=new Ae;let f0=0;class un extends Ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?xa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ql(e,this.array)}}class qd extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yd extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}const p0=new Wn,pr=new L,Ja=new L;class fi{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):p0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);const t=pr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(pr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Ja)),this.expandByPoint(pr.copy(e.center).sub(Ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let m0=0;const Fn=new gt,ja=new It,Es=new L,Cn=new Wn,mr=new Wn,on=new L;class qt extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Np(e)?Yd:qd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return ja.lookAt(e),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Cn.min,mr.min),Cn.expandByPoint(on),on.addVectors(Cn.max,mr.max),Cn.expandByPoint(on)):(Cn.expandByPoint(mr.min),Cn.expandByPoint(mr.max))}Cn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)on.fromBufferAttribute(a,l),c&&(Es.fromBufferAttribute(e,l),on.add(Es)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;const u=new L,h=new L,p=new L,f=new Ae,g=new Ae,x=new Ae,d=new L,m=new L;function v(C,A,D){l[C]=l[A]=l[D]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),p.fromBufferAttribute(n,D),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),h.sub(u),p.sub(u),g.sub(f),x.sub(f);const N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(d.copy(h).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(N),m.copy(p).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(N),a[C].add(d),a[A].add(d),a[D].add(d),c[C].add(m),c[A].add(m),c[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,A=y.length;C<A;++C){const D=y[C],N=D.start,H=D.count;for(let U=N,q=N+H;U<q;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new L,b=new L,w=new L,M=new L;function S(C){w.fromBufferAttribute(i,C),M.copy(w);const A=a[C];_.copy(A),_.sub(w.multiplyScalar(w.dot(A))).normalize(),b.crossVectors(M,A);const N=b.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,N)}for(let C=0,A=n.count;C<A;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let p=0,f=e.count;p<f;p+=3){const g=e.getX(p+0),x=e.getX(p+1),d=e.getX(p+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,d),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u);let f=0,g=0;for(let x=0,d=c.length;x<d;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let m=0;m<u;m++)p[g++]=l[f++]}return new un(p,u,h)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const p=l[u],f=e(p,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $d{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hd,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ou(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ou(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ou(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ti()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Mn=new L;class Yr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?xa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Yr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ql(e,this.data.array)}}const Qa=new L,g0=new L,_0=new vt;class Ei{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Qa.subVectors(n,t).cross(g0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Qa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_0.getNormalMatrix(e),i=this.coplanarPoint(Qa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let x0=0;class Vn extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Nr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Md,this.blendDst=yd,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Kd extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let As;const gr=new L,Rs=new L,Cs=new L,Ps=new Ae,_r=new Ae,Zd=new gt,mo=new L,xr=new L,go=new L,Bu=new Ae,ec=new Ae,ku=new Ae;class v0 extends It{constructor(e=new Kd){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $d(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Yr(n,3,0,!1)),As.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Zd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;_o(mo.set(-.5,-.5,0),Cs,o,Rs,i,r),_o(xr.set(.5,-.5,0),Cs,o,Rs,i,r),_o(go.set(.5,.5,0),Cs,o,Rs,i,r),Bu.set(0,0),ec.set(1,0),ku.set(1,1);let a=e.ray.intersectTriangle(mo,xr,go,!1,gr);if(a===null&&(_o(xr.set(-.5,.5,0),Cs,o,Rs,i,r),ec.set(0,1),a=e.ray.intersectTriangle(mo,go,xr,!1,gr),a===null))return;const c=e.ray.origin.distanceTo(gr);c<e.near||c>e.far||t.push({distance:c,point:gr.clone(),uv:zn.getInterpolation(gr,mo,xr,go,Bu,ec,ku,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function _o(s,e,t,n,i,r){Ps.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(_r.x=r*Ps.x-i*Ps.y,_r.y=i*Ps.x+r*Ps.y):_r.copy(Ps),s.copy(e),s.x+=_r.x,s.y+=_r.y,s.applyMatrix4(Zd)}const wi=new L,tc=new L,xo=new L,vo=new L;class no{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){tc.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(tc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(xo),a=vo.dot(this.direction),c=-vo.dot(xo),l=vo.lengthSq(),u=Math.abs(1-o*o);let h,p,f,g;if(u>0)if(h=o*c-a,p=o*a-c,g=r*u,h>=0)if(p>=-g)if(p<=g){const x=1/u;h*=x,p*=x,f=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(tc).addScaledVector(xo,p),f}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);const n=wi.dot(this.direction),i=wi.dot(wi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,i,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,p=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,d=t.z-o.z,m=n.x-o.x,v=n.y-o.y,y=n.z-o.z,_=Math.abs(c),b=Math.abs(l),w=Math.abs(u);let M,S,C,A,D,N,H,U,q,Y,J,ee;if(_>=b&&_>=w?(C=c,N=h,q=g,ee=m,c>=0?(M=l,S=u,A=p,D=f,H=x,U=d,Y=v,J=y):(M=u,S=l,A=f,D=p,H=d,U=x,Y=y,J=v)):b>=w?(C=l,N=p,q=x,ee=v,l>=0?(M=u,S=c,A=f,D=h,H=d,U=g,Y=y,J=m):(M=c,S=u,A=h,D=f,H=g,U=d,Y=m,J=y)):(C=u,N=f,q=d,ee=y,u>=0?(M=c,S=l,A=h,D=p,H=g,U=x,Y=m,J=v):(M=l,S=c,A=p,D=h,H=x,U=g,Y=v,J=m)),C===0)return null;const Q=M/C,ne=S/C,ce=1/C,ue=A-Q*N,fe=D-ne*N,j=H-Q*q,he=U-ne*q,B=Y-Q*ee,X=J-ne*ee,G=B*he-X*j,R=ue*X-fe*B,O=j*fe-he*ue;if(i){if(G<0||R<0||O<0)return null}else if((G<0||R<0||O<0)&&(G>0||R>0||O>0))return null;const I=G+R+O;if(I===0)return null;const K=ce*(G*N+R*q+O*ee);return(I>0?K<0:K>0)?null:this.at(K/I,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gn extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zu=new gt,rs=new no,Mo=new fi,Hu=new L,yo=new L,So=new L,bo=new L,nc=new L,wo=new L,Gu=new L,To=new L;class Lt extends It{constructor(e=new qt,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(nc.fromBufferAttribute(h,e),o?wo.addScaledVector(nc,u):wo.addScaledVector(nc.sub(t),u))}t.add(wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Mo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Mo,Hu)===null||rs.origin.distanceToSquared(Hu)>(e.far-e.near)**2))&&(zu.copy(r).invert(),rs.copy(e.ray).applyMatrix4(zu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){const d=p[g],m=o[d.materialIndex],v=Math.max(d.start,f.start),y=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let _=v,b=y;_<b;_+=3){const w=a.getX(_),M=a.getX(_+1),S=a.getX(_+2);i=Eo(this,m,e,n,l,u,h,w,M,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let d=g,m=x;d<m;d+=3){const v=a.getX(d),y=a.getX(d+1),_=a.getX(d+2);i=Eo(this,o,e,n,l,u,h,v,y,_),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){const d=p[g],m=o[d.materialIndex],v=Math.max(d.start,f.start),y=Math.min(c.count,Math.min(d.start+d.count,f.start+f.count));for(let _=v,b=y;_<b;_+=3){const w=_,M=_+1,S=_+2;i=Eo(this,m,e,n,l,u,h,w,M,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let d=g,m=x;d<m;d+=3){const v=d,y=d+1,_=d+2;i=Eo(this,o,e,n,l,u,h,v,y,_),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}}}function M0(s,e,t,n,i,r,o,a){let c;if(e.side===En?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Wi,a),c===null)return null;To.copy(a),To.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(To);return l<t.near||l>t.far?null:{distance:l,point:To.clone(),object:s}}function Eo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,yo),s.getVertexPosition(c,So),s.getVertexPosition(l,bo);const u=M0(s,e,t,n,yo,So,bo,Gu);if(u){const h=new L;zn.getBarycoord(Gu,yo,So,bo,h),i&&(u.uv=zn.getInterpolatedAttribute(i,a,c,l,h,new Ae)),r&&(u.uv1=zn.getInterpolatedAttribute(r,a,c,l,h,new Ae)),o&&(u.normal=zn.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new L,materialIndex:0};zn.getNormal(yo,So,bo,p.normal),u.face=p,u.barycoord=h}return u}const vr=new kt,Vu=new kt,Wu=new kt,y0=new kt,Xu=new gt,Ao=new L,ic=new fi,qu=new gt,sc=new no;class Jd extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ao),this.boundingSphere.expandByPoint(Ao)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(i),e.ray.intersectsSphere(ic)!==!1&&(qu.copy(i).invert(),sc.copy(e.ray).applyMatrix4(qu),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mp?this.bindMatrixInverse.copy(this.bindMatrix).invert():it("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Vu.fromBufferAttribute(i.attributes.skinIndex,e),Wu.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(vr.copy(t),t.set(0,0,0,0)):(vr.set(t.x,t.y,t.z,1),t.set(0,0,0)),vr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Wu.getComponent(r);if(o!==0){const a=Vu.getComponent(r);Xu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(y0.copy(vr).applyMatrix4(Xu),o)}}return t.isVector4&&(t.w=vr.w),t.applyMatrix4(this.bindMatrixInverse)}}class Kl extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Zl extends nn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=tn,u=tn,h,p){super(null,o,a,c,l,u,i,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yu=new gt,S0=new gt;class Jl{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){it("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:S0;Yu.multiplyMatrices(a,t[r]),Yu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Jl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Zl(t,e,e,Jn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(it("Skeleton: No bone found with UUID:",r),o=new Kl),this.bones.push(o),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class aa extends un{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ls=new gt,$u=new gt,Ro=[],Ku=new Wn,b0=new gt,Mr=new Lt,yr=new fi;class fn extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,b0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Ku.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Ku)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),yr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),$u.multiplyMatrices(n,Ls),Mr.matrixWorld=$u,Mr.raycast(e,Ro);for(let o=0,a=Ro.length;o<a;o++){const c=Ro[o];c.instanceId=r,c.object=this,t.push(c)}Ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zl(new Float32Array(i*this.count),i,this.count,kl,Hn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const os=new fi,w0=new Ae(.5,.5),Co=new L;class $r{constructor(e=new Ei,t=new Ei,n=new Ei,i=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],f=r[7],g=r[8],x=r[9],d=r[10],m=r[11],v=r[12],y=r[13],_=r[14],b=r[15];if(i[0].setComponents(l-o,f-u,m-g,b-v).normalize(),i[1].setComponents(l+o,f+u,m+g,b+v).normalize(),i[2].setComponents(l+a,f+h,m+x,b+y).normalize(),i[3].setComponents(l-a,f-h,m-x,b-y).normalize(),n)i[4].setComponents(c,p,d,_).normalize(),i[5].setComponents(l-c,f-p,m-d,b-_).normalize();else if(i[4].setComponents(l-c,f-p,m-d,b-_).normalize(),t===jn)i[5].setComponents(l+c,f+p,m+d,b+_).normalize();else if(t===Xr)i[5].setComponents(c,p,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const t=w0.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Co.x=i.normal.x>0?e.max.x:e.min.x,Co.y=i.normal.y>0?e.max.y:e.min.y,Co.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Zu=new gt;class jl{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new $r),n[i].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new $r),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new jl().copy(this)}}class jd extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ca=new L,la=new L,Ju=new gt,Sr=new no,Po=new fi,rc=new L,ju=new L;class Ql extends It{constructor(e=new qt,t=new jd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ca.fromBufferAttribute(t,i-1),la.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ca.distanceTo(la);e.setAttribute("lineDistance",new _t(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;Ju.copy(i).invert(),Sr.copy(e.ray).applyMatrix4(Ju);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,d=g-1;x<d;x+=l){const m=u.getX(x),v=u.getX(x+1),y=Lo(this,e,Sr,c,m,v,x);y&&t.push(y)}if(this.isLineLoop){const x=u.getX(g-1),d=u.getX(f),m=Lo(this,e,Sr,c,x,d,g-1);m&&t.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=f,d=g-1;x<d;x+=l){const m=Lo(this,e,Sr,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=Lo(this,e,Sr,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lo(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(ca.fromBufferAttribute(a,i),la.fromBufferAttribute(a,r),t.distanceSqToSegment(ca,la,rc,ju)>n)return;rc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(rc);if(!(l<e.near||l>e.far))return{distance:l,point:ju.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Qu=new L,eh=new L;class T0 extends Ql{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Qu.fromBufferAttribute(t,i),eh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qu.distanceTo(eh);e.setAttribute("lineDistance",new _t(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class E0 extends Ql{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Qd extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const th=new gt,xl=new no,Io=new fi,No=new L;class A0 extends It{constructor(e=new qt,t=new Qd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(i),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;th.copy(i).invert(),xl.copy(e.ray).applyMatrix4(th);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=p,x=f;g<x;g++){const d=l.getX(g);No.fromBufferAttribute(h,d),nh(No,d,c,i,e,t,this)}}else{const p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=p,x=f;g<x;g++)No.fromBufferAttribute(h,g),nh(No,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function nh(s,e,t,n,i,r,o){const a=xl.distanceSqToPoint(s);if(a<t){const c=new L;xl.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ef extends nn{constructor(e=[],t=Ks,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xn extends nn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class js extends nn{constructor(e,t,n=hi,i,r,o,a=tn,c=tn,l,u=Xi,h=1){if(u!==Xi&&u!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:h};super(p,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tf extends js{constructor(e,t=hi,n=Ks,i,r,o=tn,a=tn,c,l=Xi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nf extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class tr extends qt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let p=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function g(x,d,m,v,y,_,b,w,M,S,C){const A=_/M,D=b/S,N=_/2,H=b/2,U=w/2,q=M+1,Y=S+1;let J=0,ee=0;const Q=new L;for(let ne=0;ne<Y;ne++){const ce=ne*D-H;for(let ue=0;ue<q;ue++){const fe=ue*A-N;Q[x]=fe*v,Q[d]=ce*y,Q[m]=U,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[d]=0,Q[m]=w>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(ue/M),h.push(1-ne/S),J+=1}}for(let ne=0;ne<S;ne++)for(let ce=0;ce<M;ce++){const ue=p+ce+q*ne,fe=p+ce+q*(ne+1),j=p+(ce+1)+q*(ne+1),he=p+(ce+1)+q*ne;c.push(ue,fe,he),c.push(fe,j,he),ee+=6}a.addGroup(f,ee,C),f+=ee,p+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ua extends qt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,p=t,f=2*h+p,g=n*2+r,x=i+1,d=new L,m=new L;for(let v=0;v<=g;v++){let y=0,_=0,b=0,w=0;if(v<=n){const C=v/n,A=C*Math.PI/2;_=-u-e*Math.cos(A),b=e*Math.sin(A),w=-e*Math.cos(A),y=C*h}else if(v<=n+r){const C=(v-n)/r;_=-u+C*t,b=e,w=0,y=h+C*p}else{const C=(v-n-r)/n,A=C*Math.PI/2;_=u+e*Math.sin(A),b=e*Math.cos(A),w=e*Math.sin(A),y=h+p+C*h}const M=Math.max(0,Math.min(1,y/f));let S=0;v===0?S=.5/i:v===g&&(S=-.5/i);for(let C=0;C<=i;C++){const A=C/i,D=A*Math.PI*2,N=Math.sin(D),H=Math.cos(D);m.x=-b*H,m.y=_,m.z=b*N,a.push(m.x,m.y,m.z),d.set(-b*H,w,b*N),d.normalize(),c.push(d.x,d.y,d.z),l.push(A+S,M)}if(v>0){const C=(v-1)*x;for(let A=0;A<i;A++){const D=C+A,N=C+A+1,H=v*x+A,U=v*x+A+1;o.push(D,N,H),o.push(N,U,H)}}}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class us extends qt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],p=[],f=[];let g=0;const x=[],d=n/2;let m=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(p,3)),this.setAttribute("uv",new _t(f,2));function v(){const _=new L,b=new L;let w=0;const M=(t-e)/n;for(let S=0;S<=r;S++){const C=[],A=S/r,D=A*(t-e)+e;for(let N=0;N<=i;N++){const H=N/i,U=H*c+a,q=Math.sin(U),Y=Math.cos(U);b.x=D*q,b.y=-A*n+d,b.z=D*Y,h.push(b.x,b.y,b.z),_.set(q,M,Y).normalize(),p.push(_.x,_.y,_.z),f.push(H,1-A),C.push(g++)}x.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){const A=x[C][S],D=x[C+1][S],N=x[C+1][S+1],H=x[C][S+1];(e>0||C!==0)&&(u.push(A,D,H),w+=3),(t>0||C!==r-1)&&(u.push(D,N,H),w+=3)}l.addGroup(m,w,0),m+=w}function y(_){const b=g,w=new Ae,M=new L;let S=0;const C=_===!0?e:t,A=_===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,d*A,0),p.push(0,A,0),f.push(.5,.5),g++;const D=g;for(let N=0;N<=i;N++){const U=N/i*c+a,q=Math.cos(U),Y=Math.sin(U);M.x=C*Y,M.y=d*A,M.z=C*q,h.push(M.x,M.y,M.z),p.push(0,A,0),w.x=q*.5+.5,w.y=Y*.5*A+.5,f.push(w.x,w.y),g++}for(let N=0;N<i;N++){const H=b+N,U=D+N;_===!0?u.push(U,U+1,H):u.push(U+1,U,H),S+=3}l.addGroup(m,S,_===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class eu extends us{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new eu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tu extends qt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new L,_=new L,b=new L;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],_),f(t[w+2],b),c(y,_,b,v)}function c(v,y,_,b){const w=b+1,M=[];for(let S=0;S<=w;S++){M[S]=[];const C=v.clone().lerp(_,S/w),A=y.clone().lerp(_,S/w),D=w-S;for(let N=0;N<=D;N++)N===0&&S===w?M[S][N]=C:M[S][N]=C.clone().lerp(A,N/D)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){const A=Math.floor(C/2);C%2===0?(p(M[S][A+1]),p(M[S+1][A]),p(M[S][A])):(p(M[S][A+1]),p(M[S+1][A+1]),p(M[S+1][A]))}}function l(v){const y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){const v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const _=d(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;o.push(_,1-b)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],_=o[v+2],b=o[v+4],w=Math.max(y,_,b),M=Math.min(y,_,b);w>.9&&M<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function f(v,y){const _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const v=new L,y=new L,_=new L,b=new L,w=new Ae,M=new Ae,S=new Ae;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),w.set(o[A+0],o[A+1]),M.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),b.copy(v).add(y).add(_).divideScalar(3);const D=d(b);x(w,A+0,v,D),x(M,A+2,y,D),x(S,A+4,_,D)}}function x(v,y,_,b){b<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=b/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tu(e.vertices,e.indices,e.radius,e.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],p=n[i+1]-u,f=(o-u)/p;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ae:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,i=[],r=[],o=[],a=new L,c=new gt;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Et(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Et(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class nu extends pi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ae){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*h+this.aX,l=p*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class R0 extends nu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function iu(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,f*=u,i(o,a,p,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const ih=new L,sh=new L,oc=new iu,ac=new iu,cc=new iu;class qi extends pi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(sh.subVectors(i[0],i[1]).add(i[0]),l=sh);const h=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ih.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ih),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),oc.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,x,d),ac.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,x,d),cc.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,x,d)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),ac.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),cc.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(oc.calc(c),ac.calc(c),cc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function rh(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function C0(s,e){const t=1-s;return t*t*e}function P0(s,e){return 2*(1-s)*s*e}function L0(s,e){return s*s*e}function Fr(s,e,t,n){return C0(s,e)+P0(s,t)+L0(s,n)}function I0(s,e){const t=1-s;return t*t*t*e}function N0(s,e){const t=1-s;return 3*t*t*s*e}function D0(s,e){return 3*(1-s)*s*s*e}function U0(s,e){return s*s*s*e}function Or(s,e,t,n,i){return I0(s,e)+N0(s,t)+D0(s,n)+U0(s,i)}class sf extends pi{constructor(e=new Ae,t=new Ae,n=new Ae,i=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ae){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,i.x,r.x,o.x,a.x),Or(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class F0 extends pi{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,i.x,r.x,o.x,a.x),Or(e,i.y,r.y,o.y,a.y),Or(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rf extends pi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class O0 extends pi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class of extends pi{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Fr(e,i.x,r.x,o.x),Fr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class af extends pi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Fr(e,i.x,r.x,o.x),Fr(e,i.y,r.y,o.y),Fr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ma extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(rh(a,c.x,l.x,u.x,h.x),rh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ae().fromArray(i))}return this}}var ha=Object.freeze({__proto__:null,ArcCurve:R0,CatmullRomCurve3:qi,CubicBezierCurve:sf,CubicBezierCurve3:F0,EllipseCurve:nu,LineCurve:rf,LineCurve3:O0,QuadraticBezierCurve:of,QuadraticBezierCurve3:af,SplineCurve:Ma});class B0 extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ha[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class oh extends B0{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new rf(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new of(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new sf(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new nu(e,t,n,i,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class io extends oh{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new oh().fromJSON(i))}return this}}function k0(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=cf(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=W0(s,e,r,t)),s.length>80*t){a=s[0],c=s[1];let u=a,h=c;for(let p=t;p<i;p+=t){const f=s[p],g=s[p+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Kr(r,o,t,a,c,l,0),o}function cf(s,e,t,n,i){let r;if(i===tm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=ah(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ah(o/n|0,s[o],s[o+1],r);return r&&Qs(r,r.next)&&(Jr(r),r=r.next),r}function hs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Qs(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Kr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&K0(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?H0(s,n,i,r):z0(s)){e.push(c.i,s.i,l.i),Jr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=G0(hs(s),e),Kr(s,e,t,n,i,r,2)):o===2&&V0(s,e,t,n,i,r):Kr(hs(s),e,t,n,i,r,1);break}}}function z0(s){const e=s.prev,t=s,n=s.next;if(Kt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,r,o),h=Math.min(a,c,l),p=Math.max(i,r,o),f=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&Cr(i,a,r,c,o,l,g.x,g.y)&&Kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function H0(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Kt(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,p=o.y,f=Math.min(a,c,l),g=Math.min(u,h,p),x=Math.max(a,c,l),d=Math.max(u,h,p),m=vl(f,g,e,t,n),v=vl(x,d,e,t,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=d&&y!==i&&y!==o&&Cr(a,u,c,h,l,p,y.x,y.y)&&Kt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=d&&_!==i&&_!==o&&Cr(a,u,c,h,l,p,_.x,_.y)&&Kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=d&&y!==i&&y!==o&&Cr(a,u,c,h,l,p,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=d&&_!==i&&_!==o&&Cr(a,u,c,h,l,p,_.x,_.y)&&Kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function G0(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Qs(n,i)&&uf(n,t,t.next,i)&&Zr(n,i)&&Zr(i,n)&&(e.push(n.i,t.i,i.i),Jr(t),Jr(t.next),t=s=i),t=t.next}while(t!==s);return hs(t)}function V0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&j0(o,a)){let c=hf(o,a);o=hs(o,o.next),c=hs(c,c.next),Kr(o,e,t,n,i,r,0),Kr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function W0(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=cf(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(J0(l))}i.sort(X0);for(let r=0;r<i.length;r++)t=q0(i[r],t);return t}function X0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function q0(s,e){const t=Y0(s,e);if(!t)return e;const n=hf(t,s);return hs(n,n.next),hs(t,t.next)}function Y0(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(Qs(s,t))return t;do{if(Qs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&lf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);Zr(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&$0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function $0(s,e){return Kt(s.prev,s,e.prev)<0&&Kt(e.next,s,s.next)<0}function K0(s,e,t,n){let i=s;do i.z===0&&(i.z=vl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Z0(i)}function Z0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function vl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function J0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function lf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Cr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&lf(s,e,t,n,i,r,o,a)}function j0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Q0(s,e)&&(Zr(s,e)&&Zr(e,s)&&em(s,e)&&(Kt(s.prev,s,e.prev)||Kt(s,e.prev,e))||Qs(s,e)&&Kt(s.prev,s,s.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Qs(s,e){return s.x===e.x&&s.y===e.y}function uf(s,e,t,n){const i=Uo(Kt(s,e,t)),r=Uo(Kt(s,e,n)),o=Uo(Kt(t,n,s)),a=Uo(Kt(t,n,e));return!!(i!==r&&o!==a||i===0&&Do(s,t,e)||r===0&&Do(s,n,e)||o===0&&Do(t,s,n)||a===0&&Do(t,e,n))}function Do(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Uo(s){return s>0?1:s<0?-1:0}function Q0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&uf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Zr(s,e){return Kt(s.prev,s,s.next)<0?Kt(s,e,s.next)>=0&&Kt(s,s.prev,e)>=0:Kt(s,e,s.prev)<0||Kt(s,s.next,e)<0}function em(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function hf(s,e){const t=Ml(s.i,s.x,s.y),n=Ml(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ah(s,e,t,n){const i=Ml(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Jr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ml(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class nm{static triangulate(e,t,n=2){return k0(e,t,n)}}class Gs{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Gs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];ch(e),lh(n,e);let o=e.length;t.forEach(ch);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,lh(n,t[c]);const a=nm.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function ch(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function lh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class nr extends qt{constructor(e=new io([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new _t(i,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:im;let y,_=!1,b,w,M,S;if(m){y=m.getSpacedPoints(u),_=!0,p=!1;const W=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,W),w=new L,M=new L,S=new L}p||(d=0,f=0,g=0,x=0);const C=a.extractPoints(l);let A=C.shape;const D=C.holes;if(!Gs.isClockWise(A)){A=A.reverse();for(let W=0,Z=D.length;W<Z;W++){const oe=D[W];Gs.isClockWise(oe)&&(D[W]=oe.reverse())}}function H(W){const oe=10000000000000001e-36;let we=W[0];for(let be=1;be<=W.length;be++){const V=be%W.length,de=W[V],xe=de.x-we.x,le=de.y-we.y,Pe=xe*xe+le*le,k=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(we.x),Math.abs(we.y)),ct=oe*k*k;if(Pe<=ct){W.splice(V,1),be--;continue}we=de}}H(A),D.forEach(H);const U=D.length,q=A;for(let W=0;W<U;W++){const Z=D[W];A=A.concat(Z)}function Y(W,Z,oe){return Z||dt("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Z,oe)}const J=A.length;function ee(W,Z,oe){let we,be,V;const de=W.x-Z.x,xe=W.y-Z.y,le=oe.x-W.x,Pe=oe.y-W.y,k=de*de+xe*xe,ct=de*Pe-xe*le;if(Math.abs(ct)>Number.EPSILON){const Ye=Math.sqrt(k),rt=Math.sqrt(le*le+Pe*Pe),Le=Z.x-xe/Ye,ft=Z.y+de/Ye,Ve=oe.x-Pe/rt,tt=oe.y+le/rt,P=((Ve-Le)*Pe-(tt-ft)*le)/(de*Pe-xe*le);we=Le+de*P-W.x,be=ft+xe*P-W.y;const T=we*we+be*be;if(T<=2)return new Ae(we,be);V=Math.sqrt(T/2)}else{let Ye=!1;de>Number.EPSILON?le>Number.EPSILON&&(Ye=!0):de<-Number.EPSILON?le<-Number.EPSILON&&(Ye=!0):Math.sign(xe)===Math.sign(Pe)&&(Ye=!0),Ye?(we=-xe,be=de,V=Math.sqrt(k)):(we=de,be=xe,V=Math.sqrt(k/2))}return new Ae(we/V,be/V)}const Q=[];for(let W=0,Z=q.length,oe=Z-1,we=W+1;W<Z;W++,oe++,we++)oe===Z&&(oe=0),we===Z&&(we=0),Q[W]=ee(q[W],q[oe],q[we]);const ne=[];let ce,ue=Q.concat();for(let W=0,Z=U;W<Z;W++){const oe=D[W];ce=[];for(let we=0,be=oe.length,V=be-1,de=we+1;we<be;we++,V++,de++)V===be&&(V=0),de===be&&(de=0),ce[we]=ee(oe[we],oe[V],oe[de]);ne.push(ce),ue=ue.concat(ce)}let fe;if(d===0)fe=Gs.triangulateShape(q,D);else{const W=[],Z=[];for(let oe=0;oe<d;oe++){const we=oe/d,be=f*Math.cos(we*Math.PI/2),V=g*Math.sin(we*Math.PI/2)+x;for(let de=0,xe=q.length;de<xe;de++){const le=Y(q[de],Q[de],V);R(le.x,le.y,-be),we===0&&W.push(le)}for(let de=0,xe=U;de<xe;de++){const le=D[de];ce=ne[de];const Pe=[];for(let k=0,ct=le.length;k<ct;k++){const Ye=Y(le[k],ce[k],V);R(Ye.x,Ye.y,-be),we===0&&Pe.push(Ye)}we===0&&Z.push(Pe)}}fe=Gs.triangulateShape(W,Z)}const j=fe.length,he=g+x;for(let W=0;W<J;W++){const Z=p?Y(A[W],ue[W],he):A[W];_?(M.copy(b.normals[0]).multiplyScalar(Z.x),w.copy(b.binormals[0]).multiplyScalar(Z.y),S.copy(y[0]).add(M).add(w),R(S.x,S.y,S.z)):R(Z.x,Z.y,0)}for(let W=1;W<=u;W++)for(let Z=0;Z<J;Z++){const oe=p?Y(A[Z],ue[Z],he):A[Z];_?(M.copy(b.normals[W]).multiplyScalar(oe.x),w.copy(b.binormals[W]).multiplyScalar(oe.y),S.copy(y[W]).add(M).add(w),R(S.x,S.y,S.z)):R(oe.x,oe.y,h/u*W)}for(let W=d-1;W>=0;W--){const Z=W/d,oe=f*Math.cos(Z*Math.PI/2),we=g*Math.sin(Z*Math.PI/2)+x;for(let be=0,V=q.length;be<V;be++){const de=Y(q[be],Q[be],we);R(de.x,de.y,h+oe)}for(let be=0,V=D.length;be<V;be++){const de=D[be];ce=ne[be];for(let xe=0,le=de.length;xe<le;xe++){const Pe=Y(de[xe],ce[xe],we);_?R(Pe.x,Pe.y+y[u-1].y,y[u-1].x+oe):R(Pe.x,Pe.y,h+oe)}}}B(),X();function B(){const W=i.length/3;if(p){let Z=0,oe=J*Z;for(let we=0;we<j;we++){const be=fe[we];O(be[2]+oe,be[1]+oe,be[0]+oe)}Z=u+d*2,oe=J*Z;for(let we=0;we<j;we++){const be=fe[we];O(be[0]+oe,be[1]+oe,be[2]+oe)}}else{for(let Z=0;Z<j;Z++){const oe=fe[Z];O(oe[2],oe[1],oe[0])}for(let Z=0;Z<j;Z++){const oe=fe[Z];O(oe[0]+J*u,oe[1]+J*u,oe[2]+J*u)}}n.addGroup(W,i.length/3-W,0)}function X(){const W=i.length/3;let Z=0;G(q,Z),Z+=q.length;for(let oe=0,we=D.length;oe<we;oe++){const be=D[oe];G(be,Z),Z+=be.length}n.addGroup(W,i.length/3-W,1)}function G(W,Z){let oe=W.length;for(;--oe>=0;){const we=oe;let be=oe-1;be<0&&(be=W.length-1);for(let V=0,de=u+d*2;V<de;V++){const xe=J*V,le=J*(V+1),Pe=Z+we+xe,k=Z+be+xe,ct=Z+be+le,Ye=Z+we+le;I(Pe,k,ct,Ye)}}}function R(W,Z,oe){c.push(W),c.push(Z),c.push(oe)}function O(W,Z,oe){K(W),K(Z),K(oe);const we=i.length/3,be=v.generateTopUV(n,i,we-3,we-2,we-1);se(be[0]),se(be[1]),se(be[2])}function I(W,Z,oe,we){K(W),K(Z),K(we),K(Z),K(oe),K(we);const be=i.length/3,V=v.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);se(V[0]),se(V[1]),se(V[3]),se(V[1]),se(V[2]),se(V[3])}function K(W){i.push(c[W*3+0]),i.push(c[W*3+1]),i.push(c[W*3+2])}function se(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ha[i.type]().fromJSON(i)),new nr(n,e.options)}}const im={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Ae(r,o),new Ae(a,c),new Ae(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],p=e[i*3],f=e[i*3+1],g=e[i*3+2],x=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ae(o,1-c),new Ae(l,1-h),new Ae(p,1-g),new Ae(x,1-m)]:[new Ae(a,1-c),new Ae(u,1-h),new Ae(f,1-g),new Ae(d,1-m)]}};function sm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ya extends tu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ya(e.radius,e.detail)}}class Sa extends qt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Et(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,p=new Ae,f=new L,g=new L,x=new L;let d=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-d,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-d,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){const y=n+v*u*i,_=Math.sin(y),b=Math.cos(y);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*_,h.y=e[w].y,h.z=e[w].x*b,o.push(h.x,h.y,h.z),p.x=v/t,p.y=w/(e.length-1),a.push(p.x,p.y);const M=c[3*w+0]*_,S=c[3*w+1],C=c[3*w+0]*b;l.push(M,S,C)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const _=y+v*e.length,b=_,w=_+e.length,M=_+e.length+1,S=_+1;r.push(b,w,S),r.push(M,S,w)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.points,e.segments,e.phiStart,e.phiLength)}}class li extends qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,p=t/c,f=[],g=[],x=[],d=[];for(let m=0;m<u;m++){const v=m*p-o;for(let y=0;y<l;y++){const _=y*h-r;g.push(_,-v,0),x.push(0,0,1),d.push(y/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const y=v+l*m,_=v+l*(m+1),b=v+1+l*(m+1),w=v+1+l*m;f.push(y,_,w),f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.widthSegments,e.heightSegments)}}class wn extends qt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new L,p=new L,f=[],g=[],x=[],d=[];for(let m=0;m<=n;m++){const v=[],y=m/n,_=o+y*a,b=e*Math.cos(_),w=Math.sqrt(e*e-b*b);let M=0;m===0&&o===0?M=.5/t:m===n&&c===Math.PI&&(M=-.5/t);for(let S=0;S<=t;S++){const C=S/t,A=i+C*r;h.x=-w*Math.cos(A),h.y=b,h.z=w*Math.sin(A),g.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),d.push(C+M,1-y),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=u[m][v+1],_=u[m][v],b=u[m+1][v],w=u[m+1][v+1];(m!==0||o>0)&&f.push(y,_,w),(m!==n-1||c<Math.PI)&&f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class su extends qt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],u=[],h=[],p=new L,f=new L,g=new L;for(let x=0;x<=n;x++){const d=o+x/n*a;for(let m=0;m<=i;m++){const v=m/i*r;f.x=(e+t*Math.cos(d))*Math.cos(v),f.y=(e+t*Math.cos(d))*Math.sin(v),f.z=t*Math.sin(d),l.push(f.x,f.y,f.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),g.subVectors(f,p).normalize(),u.push(g.x,g.y,g.z),h.push(m/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let d=1;d<=i;d++){const m=(i+1)*x+d-1,v=(i+1)*(x-1)+d-1,y=(i+1)*(x-1)+d,_=(i+1)*x+d;c.push(m,v,_),c.push(v,y,_)}this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new su(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Li extends qt{constructor(e=new af(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new Ae;let u=new L;const h=[],p=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(p,3)),this.setAttribute("uv",new _t(f,2));function x(){for(let y=0;y<t;y++)d(y);d(r===!1?t:0),v(),m()}function d(y){u=e.getPointAt(y/t,u);const _=o.normals[y],b=o.binormals[y];for(let w=0;w<=i;w++){const M=w/i*Math.PI*2,S=Math.sin(M),C=-Math.cos(M);c.x=C*_.x+S*b.x,c.y=C*_.y+S*b.y,c.z=C*_.z+S*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){const b=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),M=(i+1)*y+_,S=(i+1)*(y-1)+_;g.push(b,w,S),g.push(w,M,S)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)l.x=y/t,l.y=_/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Li(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function er(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(uh(i))i.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(uh(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function yn(s){const e={};for(let t=0;t<s.length;t++){const n=er(s[t]);for(const i in n)e[i]=n[i]}return e}function uh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function rm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function df(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const om={clone:er,merge:yn};var am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class lm extends Yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xt extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qn extends Xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class um extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hm extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dm extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function zi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Pr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function fm(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function hh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function pm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class ir{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class mm extends ir{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zs,endingEnd:zs}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hs:r=e,a=2*t-n;break;case ia:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hs:o=e,c=2*n-t;break;case ia:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,d=x*g,m=-p*d+2*p*x-p*g,v=(1+p)*d+(-1.5-2*p)*x+(-.5+p)*g+1,y=(-1-f)*d+(1.5+f)*x+.5*g,_=f*d-f*x;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+v*o[l+b]+y*o[c+b]+_*o[h+b];return r}}class ff extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}}class gm extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class _m extends ir{interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(n-t)/(i-t),x=1-g;for(let d=0;d!==a;++d)r[d]=o[l+d]*x+o[c+d]*g;return r}const p=a*2,f=e-1;for(let g=0;g!==a;++g){const x=o[l+g],d=o[c+g],m=f*p+g*2,v=h[m],y=h[m+1],_=e*p+g*2,b=u[_],w=u[_+1],M=vm(n,t,v,b,i);r[g]=pf(M,x,y,w,d)}return r}}function pf(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function xm(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function vm(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){const a=pf(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const c=xm(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}class ni{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zi(t,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zi(e.times,Array),values:zi(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Pr(e.settings)&&(n.settings={inTangents:zi(e.settings.inTangents,Array),outTangents:zi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new _m(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Wr:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case Su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return Su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Pr(this.settings)&&(dh(this.settings.inTangents,e),dh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Pr(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){dt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Dp(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Da,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,p=h-n,f=h+n;for(let g=0;g!==n;++g){const x=t[h+g];if(x!==t[p+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Pr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function dh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function fh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Wr;class sr extends ni{constructor(e,t,n){super(e,t,n)}}sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Vr;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;class mf extends ni{constructor(e,t,n,i){super(e,t,n,i)}}mf.prototype.ValueTypeName="color";class jr extends ni{constructor(e,t,n,i){super(e,t,n,i)}}jr.prototype.ValueTypeName="number";class Mm extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)ln.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Qr extends ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Mm(this.times,this.values,this.getValueSize(),e)}}Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;class rr extends ni{constructor(e,t,n){super(e,t,n)}}rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Vr;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;class da extends ni{constructor(e,t,n,i){super(e,t,n,i)}}da.prototype.ValueTypeName="vector";class yl{constructor(e="",t=-1,n=[],i=Vl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Sm(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ni.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=fm(c);c=hh(c,1,u),l=hh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new jr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let p=i[h];p||(i[h]=p=[]),p.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function ym(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return jr;case"vector":case"vector2":case"vector3":case"vector4":return da;case"color":return mf;case"quaternion":return Qr;case"bool":case"boolean":return sr;case"string":return rr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Sm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ym(s.type);if(s.times===void 0){const n=[],i=[];pm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Pr(s.settings)&&(t.settings={inTangents:zi(s.settings.inTangents,Float32Array),outTangents:zi(s.settings.outTangents,Float32Array)}),t}const Ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ph(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ph(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ph(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class bm{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const wm=new bm;class or{constructor(e){this.manager=e!==void 0?e:wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}or.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ti={};class Tm extends Error{constructor(e,t){super(e),this.response=t}}class gf extends or{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:i});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ti[e],h=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=p?parseInt(p):0,g=f!==0;let x=0;const d=new ReadableStream({start(m){v();function v(){h.read().then(({done:y,value:_})=>{if(y)m.close();else{x+=_.byteLength;const b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,M=u.length;w<M;w++){const S=u[w];S.onProgress&&S.onProgress(b)}m.enqueue(_),v()}},y=>{m.error(y)})}}});return new Response(d)}else throw new Tm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),p=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(p);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ai.add(`file:${e}`,l);const u=Ti[e];delete Ti[e];for(let h=0,p=u.length;h<p;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=Ti[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ti[e];for(let h=0,p=u.length;h<p;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Is=new WeakMap;class Em extends or{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Is.get(o);h===void 0&&(h=[],Is.set(o,h)),h.push({onLoad:t,onError:i})}return o}const a=qr("img");function c(){u(),t&&t(this);const h=Is.get(this)||[];for(let p=0;p<h.length;p++){const f=h[p];f.onLoad&&f.onLoad(this)}Is.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Ai.remove(`image:${e}`);const p=Is.get(this)||[];for(let f=0;f<p.length;f++){const g=p[f];g.onError&&g.onError(h)}Is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Am extends or{constructor(e){super(e)}load(e,t,n,i){const r=new nn,o=new Em(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ba extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Rm extends ba{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const lc=new gt,mh=new L,gh=new L;class ru{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(mh),gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Xr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fo=new L,Oo=new ln,si=new L;class _f extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Oo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fo,Oo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new L,_h=new Ae,xh=new Ae;class Sn extends _f{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,_h,xh),t.subVectors(xh,_h)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Cm extends ru{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Js*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Pm extends ba{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Lm extends ru{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class Im extends ba{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ou extends _f{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Nm extends ru{constructor(){super(new ou(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sl extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Nm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Br{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const uc=new WeakMap;class Dm extends or{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&it("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&it("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{uc.has(o)===!0?(i&&i(uc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),uc.set(c,l),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ns=-90,Ds=1;class bl extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Sn(Ns,Ds,e,t);i.layers=this.layers,this.add(i);const r=new Sn(Ns,Ds,e,t);r.layers=this.layers,this.add(r);const o=new Sn(Ns,Ds,e,t);o.layers=this.layers,this.add(o);const a=new Sn(Ns,Ds,e,t);a.layers=this.layers,this.add(a);const c=new Sn(Ns,Ds,e,t);c.layers=this.layers,this.add(c);const l=new Sn(Ns,Ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Um extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Fm{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){ln.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;ln.multiplyQuaternionsFlat(e,o,e,t,e,n),ln.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const au="\\[\\]\\.:\\/",Om=new RegExp("["+au+"]","g"),cu="[^"+au+"]",Bm="[^"+au.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",cu),zm=/(WCOD+)?/.source.replace("WCOD",Bm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Vm=new RegExp("^"+km+zm+Hm+Gm+"$"),Wm=["material","materials","bones","map"];class Xm{constructor(e,t,n){const i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ut{constructor(e,t,n){this.path=t,this.parsedPath=n||Ut.parseTrackName(t),this.node=Ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ut.Composite(e,t,n):new Ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(e){const t=Vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ut.Composite=Xm;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class qm{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:zs,endingEnd:zs};for(let l=0;l!==o;++l){const u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=yp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case bp:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Vl:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===Sp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Fd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Hs,i.endingEnd=Hs):(e?i.endingStart=this.zeroSlopeAtStart?Hs:zs:i.endingStart=ia,t?i.endingEnd=this.zeroSlopeAtEnd?Hs:zs:i.endingEnd=ia)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const Ym=new Float32Array(1);class $m extends Ki{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const p=i[h],f=p.name;let g=u[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const x=t&&t._propertyBindings[h].binding.parsedPath;g=new Fm(Ut.create(n,f,x),p.ValueTypeName,p.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,p=(e._localRoot||this._root).uuid;delete h[p],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new ff(new Float32Array(2),new Float32Array(2),1,Ym),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?yl.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Vl),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const u=new qm(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?yl.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const vh=new gt;class lu{constructor(e,t,n=0,i=1/0){this.ray=new no(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new $l,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(e,t=!0,n=[]){return wl(e,this,n,t),n.sort(Mh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)wl(e[i],this,n,t);return n.sort(Mh),n}}function Mh(s,e){return s.distance-e.distance}function wl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)wl(r[o],e,t,!0)}}function yh(s,e,t,n){const i=Km(n);switch(t){case Dd:return s*e;case kl:return s*e/i.components*i.byteLength;case zl:return s*e/i.components*i.byteLength;case ls:return s*e*2/i.components*i.byteLength;case Hl:return s*e*2/i.components*i.byteLength;case Ud:return s*e*3/i.components*i.byteLength;case Jn:return s*e*4/i.components*i.byteLength;case Gl:return s*e*4/i.components*i.byteLength;case qo:case Yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $o:case Ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Wc:return Math.max(s,16)*Math.max(e,8)/4;case Hc:case Vc:return Math.max(s,8)*Math.max(e,8)/2;case Xc:case qc:case $c:case Kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yc:case ta:case Zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case el:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case tl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case il:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case hl:case dl:case fl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case pl:case ml:return Math.ceil(s/4)*Math.ceil(e/4)*8;case na:case gl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Km(s){switch(s){case Nn:case Pd:return{byteLength:1,components:1};case Gr:case Ld:case di:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case hi:case Fl:case Hn:return{byteLength:4,components:1};case Id:case Nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xf(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Zm(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){const g=h[p],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,h[p]=x)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];s.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,$g=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o_=`#if defined( USE_POINTS_UV )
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
#endif`,a_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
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
#endif`,h_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v_=`#ifdef USE_NORMALMAP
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
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,F_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,B_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform float backgroundBlurriness;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,_x=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,vx=`#define PHONG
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
}`,Mx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,Sx=`#define TOON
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
}`,bx=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Jm,alphahash_pars_fragment:jm,alphamap_fragment:Qm,alphamap_pars_fragment:eg,alphatest_fragment:tg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:og,begin_vertex:ag,beginnormal_vertex:cg,bsdfs:lg,iridescence_fragment:ug,bumpmap_pars_fragment:hg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:_g,color_pars_vertex:xg,color_vertex:vg,common:Mg,defaultnormal_vertex:yg,displacementmap_pars_vertex:Sg,displacementmap_vertex:bg,emissivemap_fragment:wg,emissivemap_pars_fragment:Tg,colorspace_fragment:Eg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Pg,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Gg,envmap_vertex:Ig,fog_vertex:Ng,fog_pars_vertex:Dg,fog_fragment:Ug,fog_pars_fragment:Fg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Bg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:zg,lights_pars_begin:Hg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:$g,lights_fragment_begin:Kg,lights_fragment_maps:Zg,lights_fragment_end:Jg,lightprobes_pars_fragment:jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:e_,logdepthbuf_pars_vertex:t_,logdepthbuf_vertex:n_,map_fragment:i_,map_pars_fragment:s_,map_particle_fragment:r_,map_particle_pars_fragment:o_,metalnessmap_fragment:a_,metalnessmap_pars_fragment:c_,morphinstance_vertex:l_,morphcolor_vertex:u_,morphnormal_vertex:h_,morphtarget_pars_vertex:d_,morphtarget_vertex:f_,normal_fragment_begin:p_,normal_fragment_maps:m_,normal_pars_fragment:g_,normal_pars_vertex:__,normal_vertex:x_,normalmap_pars_fragment:v_,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:b_,opaque_fragment:w_,packing:T_,premultiplied_alpha_fragment:E_,project_vertex:A_,dithering_fragment:R_,dithering_pars_fragment:C_,roughnessmap_fragment:P_,roughnessmap_pars_fragment:L_,shadowmap_pars_fragment:I_,shadowmap_pars_vertex:N_,shadowmap_vertex:D_,shadowmask_pars_fragment:U_,skinbase_vertex:F_,skinning_pars_vertex:O_,skinning_vertex:B_,skinnormal_vertex:k_,specularmap_fragment:z_,specularmap_pars_fragment:H_,tonemapping_fragment:G_,tonemapping_pars_fragment:V_,transmission_fragment:W_,transmission_pars_fragment:X_,uv_pars_fragment:q_,uv_pars_vertex:Y_,uv_vertex:$_,worldpos_vertex:K_,background_vert:Z_,background_frag:J_,backgroundCube_vert:j_,backgroundCube_frag:Q_,cube_vert:ex,cube_frag:tx,depth_vert:nx,depth_frag:ix,distance_vert:sx,distance_frag:rx,equirect_vert:ox,equirect_frag:ax,linedashed_vert:cx,linedashed_frag:lx,meshbasic_vert:ux,meshbasic_frag:hx,meshlambert_vert:dx,meshlambert_frag:fx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:_x,meshphong_vert:xx,meshphong_frag:vx,meshphysical_vert:Mx,meshphysical_frag:yx,meshtoon_vert:Sx,meshtoon_frag:bx,points_vert:wx,points_frag:Tx,shadow_vert:Ex,shadow_frag:Ax,sprite_vert:Rx,sprite_frag:Cx},We={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},ai={basic:{uniforms:yn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:yn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:yn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:yn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:yn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:yn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:yn([We.points,We.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:yn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:yn([We.common,We.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:yn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:yn([We.sprite,We.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:yn([We.common,We.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:yn([We.lights,We.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};ai.physical={uniforms:yn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const Bo={r:0,b:0,g:0},Px=new gt,vf=new vt;vf.set(-1,0,0,0,1,0,0,0,1);function Lx(s,e,t,n,i,r){const o=new Xe(0);let a=i===!0?0:1,c,l,u=null,h=0,p=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const _=v.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(v){let y=!1;const _=f(v);_===null?d(o,a):_&&_.isColor&&(d(_,1),y=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,y){const _=f(y);_&&_.isCubeTexture?(l===void 0&&(l=new Lt(new tr(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:er(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,w,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vf),l.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Ft,(u!==_||h!==_.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,p=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Lt(new li(2,2),new Yi({name:"BackgroundMaterial",uniforms:er(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,p=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(Bo,df(s)),t.buffers.color.setClear(Bo.r,Bo.g,Bo.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,d(o,a)},render:g,addToRenderList:x,dispose:m}}function Ix(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let r=i,o=!1;function a(D,N,H,U,q){let Y=!1;const J=h(D,U,H,N);r!==J&&(r=J,l(r.object)),Y=f(D,U,H,q),Y&&g(D,U,H,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(D,N,H,U),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function u(D){return s.deleteVertexArray(D)}function h(D,N,H,U){const q=U.wireframe===!0;let Y=n[N.id];Y===void 0&&(Y={},n[N.id]=Y);const J=D.isInstancedMesh===!0?D.id:0;let ee=Y[J];ee===void 0&&(ee={},Y[J]=ee);let Q=ee[H.id];Q===void 0&&(Q={},ee[H.id]=Q);let ne=Q[q];return ne===void 0&&(ne=p(c()),Q[q]=ne),ne}function p(D){const N=[],H=[],U=[];for(let q=0;q<t;q++)N[q]=0,H[q]=0,U[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,N,H,U){const q=r.attributes,Y=N.attributes;let J=0;const ee=H.getAttributes();for(const Q in ee)if(ee[Q].location>=0){const ce=q[Q];let ue=Y[Q];if(ue===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(ue=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(ue=D.instanceColor)),ce===void 0||ce.attribute!==ue||ue&&ce.data!==ue.data)return!0;J++}return r.attributesNum!==J||r.index!==U}function g(D,N,H,U){const q={},Y=N.attributes;let J=0;const ee=H.getAttributes();for(const Q in ee)if(ee[Q].location>=0){let ce=Y[Q];ce===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor));const ue={};ue.attribute=ce,ce&&ce.data&&(ue.data=ce.data),q[Q]=ue,J++}r.attributes=q,r.attributesNum=J,r.index=U}function x(){const D=r.newAttributes;for(let N=0,H=D.length;N<H;N++)D[N]=0}function d(D){m(D,0)}function m(D,N){const H=r.newAttributes,U=r.enabledAttributes,q=r.attributeDivisors;H[D]=1,U[D]===0&&(s.enableVertexAttribArray(D),U[D]=1),q[D]!==N&&(s.vertexAttribDivisor(D,N),q[D]=N)}function v(){const D=r.newAttributes,N=r.enabledAttributes;for(let H=0,U=N.length;H<U;H++)N[H]!==D[H]&&(s.disableVertexAttribArray(H),N[H]=0)}function y(D,N,H,U,q,Y,J){J===!0?s.vertexAttribIPointer(D,N,H,q,Y):s.vertexAttribPointer(D,N,H,U,q,Y)}function _(D,N,H,U){x();const q=U.attributes,Y=H.getAttributes(),J=N.defaultAttributeValues;for(const ee in Y){const Q=Y[ee];if(Q.location>=0){let ne=q[ee];if(ne===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),ne!==void 0){const ce=ne.normalized,ue=ne.itemSize,fe=e.get(ne);if(fe===void 0)continue;const j=fe.buffer,he=fe.type,B=fe.bytesPerElement,X=he===s.INT||he===s.UNSIGNED_INT||ne.gpuType===Fl;if(ne.isInterleavedBufferAttribute){const G=ne.data,R=G.isInterleavedBuffer===!0?G.stride:G.itemSize,O=ne.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let I=0;I<Q.locationSize;I++)m(Q.location+I,G.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let I=0;I<Q.locationSize;I++)d(Q.location+I);s.bindBuffer(s.ARRAY_BUFFER,j);for(let I=0;I<Q.locationSize;I++)y(Q.location+I,ue/Q.locationSize,he,ce,R*B,(O+ue/Q.locationSize*I)*B,X)}else{if(ne.isInstancedBufferAttribute){for(let G=0;G<Q.locationSize;G++)m(Q.location+G,ne.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let G=0;G<Q.locationSize;G++)d(Q.location+G);s.bindBuffer(s.ARRAY_BUFFER,j);for(let G=0;G<Q.locationSize;G++)y(Q.location+G,ue/Q.locationSize,he,ce,ue*B,ue/Q.locationSize*G*B,X)}}else if(J!==void 0){const ce=J[ee];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(Q.location,ce);break;case 3:s.vertexAttrib3fv(Q.location,ce);break;case 4:s.vertexAttrib4fv(Q.location,ce);break;default:s.vertexAttrib1fv(Q.location,ce)}}}}v()}function b(){C();for(const D in n){const N=n[D];for(const H in N){const U=N[H];for(const q in U){const Y=U[q];for(const J in Y)u(Y[J].object),delete Y[J];delete U[q]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;const N=n[D.id];for(const H in N){const U=N[H];for(const q in U){const Y=U[q];for(const J in Y)u(Y[J].object),delete Y[J];delete U[q]}}delete n[D.id]}function M(D){for(const N in n){const H=n[N];for(const U in H){const q=H[U];if(q[D.id]===void 0)continue;const Y=q[D.id];for(const J in Y)u(Y[J].object),delete Y[J];delete q[D.id]}}}function S(D){for(const N in n){const H=n[N],U=D.isInstancedMesh===!0?D.id:0,q=H[U];if(q!==void 0){for(const Y in q){const J=q[Y];for(const ee in J)u(J[ee].object),delete J[ee];delete q[Y]}delete H[U],Object.keys(H).length===0&&delete n[N]}}}function C(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function Nx(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let p=0;for(let f=0;f<u;f++)p+=l[f];t.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==Jn&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const S=M===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Nn&&M!==Hn&&!S&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:b,samples:w}}function Ux(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Ei,a=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||n!==0||i;return i=p,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,f){const g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,m=s.get(h);if(!i||g===null||g.length===0||r&&!d)r?u(null):l();else{const v=r?0:n,y=v*4;let _=m.clippingState||null;c.value=_,_=u(g,p,y,f);for(let b=0;b!==y;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,f,g){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=c.value,g!==!0||d===null){const m=f+x*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(d,_),d[_+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}class uu extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ef(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new tr(5,5,5),r=new Yi({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Ws});r.uniforms.tEquirect.value=t;const o=new Lt(i,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=cn),new bl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Sh=256,Fx=3,Ox=20,Mf=256,yf=16,Bx=3,kx=new L,zx=new Xe;class fa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bl(1,10,null),this._boxMesh=new Lt(new tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=kx}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,p=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(zx));const d=new bl(n,i,u);return d.position.copy(a),d.update(c,e),c.autoClear=h,c.autoClearColor=p,c.autoClearDepth=f,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sh,Vd(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===Hr?this._setSize(e.image.length===0?Sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=bh(e,!1,!1),n=Math.log2(e)-Fx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ks||e.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hx(),this._integrationMaterial=Gx());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yf);for(let o=0;o<=n;o++){const a=fa.lodToRoughness(o,n);if(o>n-Bx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(Mf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vx());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function bh(s,e,t){return new uu(s,{minFilter:Zn,generateMipmaps:e,type:di,colorSpace:Dn,depthBuffer:t})}function so(s,e,t){return new Yi({name:s,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:En,blending:Ws,depthTest:!1,depthWrite:!1})}function Hx(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mf}u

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
	`)}function Gx(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yf}},`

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
	`)}function Vx(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function wh(){return so("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(){return so("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){const f=p.mapping;if(f===Ia||f===Na)if(e.has(p)){const g=e.get(p).texture;return a(g,p.mapping)}else{const g=p.image;if(g&&g.height>0){const x=new uu(g.height);return x.fromEquirectangularTexture(s,p),e.set(p,x),p.addEventListener("dispose",l),a(x.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const f=p.mapping,g=f===Ia||f===Na,x=f===Ks||f===Hr;if(g||x){let d=t.get(p);const m=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new fa(s)),d=g?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{const v=p.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new fa(s)),d=g?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",u),d.texture):null}}}return p}function a(p,f){return f===Ia?p.mapping=Ks:f===Na&&(p.mapping=Hr),p}function c(p){let f=0;const g=6;for(let x=0;x<g;x++)p[x]!==void 0&&f++;return f===g}function l(p){const f=p.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(p){const f=p.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Xx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&qs("WebGLRenderer: "+n+" extension not supported."),i}}}function qx(s,e,t,n){const i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const d in x)e.update(x[d],s.ARRAY_BUFFER)}function h(g){const x=g.index,d=g.attributes.position;let m=0;if(d===void 0)return;const v=x!==null?x.array.length:d.array.length/3-1,y=d.count>=65535?Yd:qd,_=new y(Math.ceil(v/3)*6,1),b=_.array;if(x!==null){const M=x.array;m=x.version;for(let S=0,C=0;S<v;S+=3){const A=M[S+0],D=M[S+1],N=M[S+2];b[C++]=A,b[C++]=D,b[C++]=D,b[C++]=N,b[C++]=N,b[C++]=A}}else{m=d.version;for(let M=0,S=0;M<v;M+=3){const C=M+0,A=M+1,D=M+2;b[S++]=C,b[S++]=A,b[S++]=A,b[S++]=D,b[S++]=D,b[S++]=C}}_.version=m;const w=r.get(g);w&&e.remove(w),r.set(g,_)}function p(g){const x=r.get(g);if(x){const d=g.index;d!==null&&x.version<d.version&&h(g)}else h(g);return r.get(g)}function f(){for(const g in i){const x=i[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:p,dispose:f}}function Yx(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){s.drawElements(n,p,r,h*o),t.update(p,n,1)}function l(h,p,f){f!==0&&(s.drawElementsInstanced(n,p,r,h*o,f),t.update(p,n,f))}function u(h,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,f);let x=0;for(let d=0;d<f;d++)x+=p[d];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function $x(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Kx(s,e,t){const n=new WeakMap,i=new kt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==h){let C=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const w=new Float32Array(_*b*4*h),M=new Wd(w,_,b,h);M.type=Hn,M.needsUpdate=!0;const S=y*4;for(let A=0;A<h;A++){const D=d[A],N=m[A],H=v[A],U=_*b*4*A;for(let q=0;q<D.count;q++){const Y=q*S;f===!0&&(i.fromBufferAttribute(D,q),w[U+Y+0]=i.x,w[U+Y+1]=i.y,w[U+Y+2]=i.z,w[U+Y+3]=0),g===!0&&(i.fromBufferAttribute(N,q),w[U+Y+4]=i.x,w[U+Y+5]=i.y,w[U+Y+6]=i.z,w[U+Y+7]=0),x===!0&&(i.fromBufferAttribute(H,q),w[U+Y+8]=i.x,w[U+Y+9]=i.y,w[U+Y+10]=i.z,w[U+Y+11]=H.itemSize===4?i.w:1)}}p={count:h,texture:M,size:new Ae(_,b)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Zx(s,e,t,n,i){let r=new WeakMap;function o(l){const u=i.render.frame,h=l.geometry,p=e.get(l,h);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return p}function a(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Jx={[Sd]:"LINEAR_TONE_MAPPING",[bd]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[Ul]:"ACES_FILMIC_TONE_MAPPING",[Ed]:"AGX_TONE_MAPPING",[Ad]:"NEUTRAL_TONE_MAPPING",[Td]:"CUSTOM_TONE_MAPPING"};function jx(s,e,t,n,i,r){const o=new ui(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const u=new qt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));const h=new lm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Lt(u,h),f=new ou(-1,1,1,-1,0,1);let g=null,x=null,d=!1,m,v=null,y=[],_=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),c!==null&&c.setSize(b,w);for(let M=0;M<y.length;M++){const S=y[M];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){y=b,_=y.length>0&&y[0].isRenderPass===!0;const w=o.width,M=o.height;y.length>0&&a===null&&(a=new ui(w,M,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new ui(w,M,{type:di,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&y.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new js(w,M),r===!0&&(l.format=Vi,l.type=Zs)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<y.length;C++){const A=y[C];A.setSize&&A.setSize(w,M),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(b,w){if(d||b.toneMapping===Ri&&y.length===0)return!1;if(v=w,w!==null){const M=w.width,S=w.height;(o.width!==M||o.height!==S)&&this.setSize(M,S)}return _===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Ri,!0},this.hasRenderPass=function(){return _},this.end=function(b,w){b.toneMapping=m,d=!0;let M=o,S=a;for(let C=0;C<y.length;C++){const A=y[C];A.enabled!==!1&&(A.render(b,S,M,w),A.needsSwap!==!1&&(M=S,S=S===a?c:a))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,h.defines={},Ct.getTransfer(g)===Ft&&(h.defines.SRGB_TRANSFER="");const C=Jx[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(v),b.render(p,f),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Sf=new nn,bf=new js(1,1),wf=new tf(1),Tf=new Wd,Ef=new s0,Af=new ef,Eh=[],Ah=[],Rh=new Float32Array(16),Ch=new Float32Array(9),Ph=new Float32Array(4);function ar(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Eh[i];if(r===void 0&&(r=new Float32Array(i),Eh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function wa(s,e){let t=Ah[e];t===void 0&&(t=new Int32Array(e),Ah[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Qx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ev(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function tv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function nv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function iv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Ph.set(n),s.uniformMatrix2fv(this.addr,!1,Ph),rn(t,n)}}function sv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Ch.set(n),s.uniformMatrix3fv(this.addr,!1,Ch),rn(t,n)}}function rv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Rh.set(n),s.uniformMatrix4fv(this.addr,!1,Rh),rn(t,n)}}function ov(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function av(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function cv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function lv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function uv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function dv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function Ta(s){return s.version===0&&(s.compareFunction=zd,s.needsUpdate=!0),s}function pv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ta(bf):r=Sf,t.setTexture2D(e||r,i)}function mv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ef,i)}function gv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ta(wf):r=Af,t.setTextureCube(e||r,i)}function _v(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Tf,i)}function xv(s){switch(s){case 5126:return Qx;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return uv;case 36294:return hv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}function vv(s,e){s.uniform1fv(this.addr,e)}function Mv(s,e){const t=ar(e,this.size,2);s.uniform2fv(this.addr,t)}function yv(s,e){const t=ar(e,this.size,3);s.uniform3fv(this.addr,t)}function Sv(s,e){const t=ar(e,this.size,4);s.uniform4fv(this.addr,t)}function bv(s,e){const t=ar(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function wv(s,e){const t=ar(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Tv(s,e){const t=ar(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ev(s,e){s.uniform1iv(this.addr,e)}function Av(s,e){s.uniform2iv(this.addr,e)}function Rv(s,e){s.uniform3iv(this.addr,e)}function Cv(s,e){s.uniform4iv(this.addr,e)}function Pv(s,e){s.uniform1uiv(this.addr,e)}function Lv(s,e){s.uniform2uiv(this.addr,e)}function Iv(s,e){s.uniform3uiv(this.addr,e)}function Nv(s,e){s.uniform4uiv(this.addr,e)}function Dv(s,e,t){const n=this.cache,i=e.length,r=wa(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ta(bf):o=Sf;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Uv(s,e,t){const n=this.cache,i=e.length,r=wa(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ef,r[o])}function Fv(s,e,t){const n=this.cache,i=e.length,r=wa(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Ta(wf):o=Af;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Ov(s,e,t){const n=this.cache,i=e.length,r=wa(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Tf,r[o])}function Bv(s){switch(s){case 5126:return vv;case 35664:return Mv;case 35665:return yv;case 35666:return Sv;case 35674:return bv;case 35675:return wv;case 35676:return Tv;case 5124:case 35670:return Ev;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Lv;case 36295:return Iv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}class kv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xv(t.type)}}class zv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bv(t.type)}}class Hv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const hc=/(\w+)(\])?(\[|\.)?/g;function Lh(s,e){s.seq.push(e),s.map[e.id]=e}function Gv(s,e,t){const n=s.name,i=n.length;for(hc.lastIndex=0;;){const r=hc.exec(n),o=hc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Lh(t,l===void 0?new kv(a,s,e):new zv(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Hv(a),Lh(t,h)),t=h}}}class Zo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Gv(a,c,this)}const i=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Ih(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Vv=37297;let Wv=0;function Xv(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Nh=new vt;function qv(s){Ct._getMatrix(Nh,Ct.workingColorSpace,s);const e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case ra:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Dh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xv(s.getShaderSource(e),a)}else return r}function Yv(s,e){const t=qv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const $v={[Sd]:"Linear",[bd]:"Reinhard",[wd]:"Cineon",[Ul]:"ACESFilmic",[Ed]:"AgX",[Ad]:"Neutral",[Td]:"Custom"};function Kv(s,e){const t=$v[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ko=new L;function Zv(){Ct.getLuminanceCoefficients(ko);const s=ko.x.toFixed(4),e=ko.y.toFixed(4),t=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function jv(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qv(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Lr(s){return s!==""}function Uh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(s){return s.replace(eM,tM)}function tM(s,e){const t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tl(t)}const nM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(s){return s.replace(nM,iM)}function iM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const sM={[Ir]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function rM(s){return sM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const oM={[Hr]:"ENVMAP_MODE_REFRACTION"};function aM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":oM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cM={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[xp]:"ENVMAP_BLENDING_MIX",[vp]:"ENVMAP_BLENDING_ADD"};function lM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":cM[s.combine]||"ENVMAP_BLENDING_NONE"}function uM(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=rM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=aM(t),h=lM(t),p=Jv(t),f=jv(r),g=i.createProgram();let x,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lr).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lr).join(`
`),d.length>0&&(d+=`
`)):(x=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),d=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Yv("linearToOutputTexel",t.outputColorSpace),Zv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),o=Tl(o),o=Uh(o,t),o=Fh(o,t),a=Tl(a),a=Uh(a,t),a=Fh(a,t),o=Oh(o),a=Oh(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=m+x+o,y=m+d+a,_=Ih(i,i.VERTEX_SHADER,v),b=Ih(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(A){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(_)||"",H=i.getShaderInfoLog(b)||"",U=D.trim(),q=N.trim(),Y=H.trim();let J=!0,ee=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,b);else{const Q=Dh(i,_,"vertex"),ne=Dh(i,b,"fragment");dt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+Q+`
`+ne)}else U!==""?it("WebGLProgram: Program Info Log:",U):(q===""||Y==="")&&(ee=!1);ee&&(A.diagnostics={runnable:J,programLog:U,vertexShader:{log:q,prefix:x},fragmentShader:{log:Y,prefix:d}})}i.deleteShader(_),i.deleteShader(b),M=new Zo(i,g),S=Qv(i,g)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,Vv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}let hM=0;class dM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new fM(e),t.set(e,n)),n}}class fM{constructor(e){this.id=hM++,this.code=e,this.usedTimes=0}}function pM(s){return s===ls||s===ta||s===na}function mM(s,e,t,n,i,r){const o=new $l,a=new dM,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,C,A,D,N){const H=A.fog,U=D.geometry,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,J=e.get(M.envMap||q,Y),ee=p[M.type];let Q=n.precision;M.precision!==null&&(Q=n.getMaxPrecision(M.precision),Q!==M.precision&&it("WebGLProgram.getParameters:",M.precision,"not supported, using",Q,"instead."));const ne=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=ne!==void 0?ne.length:0;let ue=0;U.morphAttributes.position!==void 0&&(ue=1),U.morphAttributes.normal!==void 0&&(ue=2),U.morphAttributes.color!==void 0&&(ue=3);let fe,j,he,B;if(ee){const He=ai[ee];fe=He.vertexShader,j=He.fragmentShader}else{fe=M.vertexShader,j=M.fragmentShader;const He=a.getVertexShaderStage(M),pt=a.getFragmentShaderStage(M);a.update(M,He,pt),he=He.id,B=pt.id}const X=s.getRenderTarget(),G=s.state.buffers.depth.getReversed(),R=D.isInstancedMesh===!0,O=D.isBatchedMesh===!0,I=!!M.map,K=!!M.matcap,se=!!J,W=se&&J.isPMREMTexture===!0,Z=!!M.aoMap,oe=!!M.lightMap,we=!!M.bumpMap&&M.wireframe===!1,be=!!M.normalMap,V=!!M.displacementMap,de=!!M.emissiveMap,xe=!!M.metalnessMap,le=!!M.roughnessMap,Pe=M.anisotropy>0,k=M.clearcoat>0,ct=M.diffuseRoughness>0,Ye=M.dispersion>0,rt=M.retroreflectivity>0,Le=M.iridescence>0,ft=M.sheen>0,Ve=M.transmission>0,tt=Pe&&!!M.anisotropyMap,P=k&&!!M.clearcoatMap,T=k&&!!M.clearcoatNormalMap,ie=k&&!!M.clearcoatRoughnessMap,Re=ct&&!!M.diffuseRoughnessMap,ye=Le&&!!M.iridescenceMap,Ue=Le&&!!M.iridescenceThicknessMap,Oe=ft&&!!M.sheenColorMap,_e=ft&&!!M.sheenRoughnessMap,me=!!M.specularMap,ve=!!M.specularColorMap,F=!!M.specularIntensityMap,Me=Ve&&!!M.transmissionMap,pe=Ve&&!!M.thicknessMap,ke=!!M.gradientMap,Ce=!!M.alphaMap,Fe=M.alphaTest>0,et=!!M.alphaHash,ut=!!M.extensions;let Ie=Ri;M.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ie=s.toneMapping);const je=W?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,lt={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:fe,fragmentShader:j,defines:M.defines,customVertexShaderID:he,customFragmentShaderID:B,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Q,batching:O,batchingColor:O&&D._colorsTexture!==null,instancing:R,instancingColor:R&&D.instanceColor!==null,instancingMorph:R&&D.morphTexture!==null,outputColorSpace:X===null?s.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:I,matcap:K,envMap:se,envMapMode:se&&J.mapping,envMapPMREM:W,envMapMaxLod:W?je.length-1:null,envMapSize:W?je[0].width:null,aoMap:Z,lightMap:oe,bumpMap:we,normalMap:be,displacementMap:V,emissiveMap:de,normalMapObjectSpace:be&&M.normalMapType===Ep,normalMapTangentSpace:be&&M.normalMapType===sa,packedNormalMap:be&&M.normalMapType===sa&&pM(M.normalMap.format),metalnessMap:xe,roughnessMap:le,anisotropy:Pe,anisotropyMap:tt,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:ie,diffuseRoughness:ct,diffuseRoughnessMap:Re,dispersion:Ye,retroreflection:rt,iridescence:Le,iridescenceMap:ye,iridescenceThicknessMap:Ue,sheen:ft,sheenColorMap:Oe,sheenRoughnessMap:_e,specularMap:me,specularColorMap:ve,specularIntensityMap:F,transmission:Ve,transmissionMap:Me,thicknessMap:pe,gradientMap:ke,opaque:M.transparent===!1&&M.blending===Nr&&M.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Fe,alphaHash:et,combine:M.combine,mapUv:I&&f(M.map.channel),aoMapUv:Z&&f(M.aoMap.channel),lightMapUv:oe&&f(M.lightMap.channel),bumpMapUv:we&&f(M.bumpMap.channel),normalMapUv:be&&f(M.normalMap.channel),displacementMapUv:V&&f(M.displacementMap.channel),emissiveMapUv:de&&f(M.emissiveMap.channel),metalnessMapUv:xe&&f(M.metalnessMap.channel),roughnessMapUv:le&&f(M.roughnessMap.channel),anisotropyMapUv:tt&&f(M.anisotropyMap.channel),clearcoatMapUv:P&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Re&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:_e&&f(M.sheenRoughnessMap.channel),specularMapUv:me&&f(M.specularMap.channel),specularColorMapUv:ve&&f(M.specularColorMap.channel),specularIntensityMapUv:F&&f(M.specularIntensityMap.channel),transmissionMapUv:Me&&f(M.transmissionMap.channel),thicknessMapUv:pe&&f(M.thicknessMap.channel),alphaMapUv:Ce&&f(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||Pe),vertexNormals:!!U.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(I||Ce),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||U.attributes.normal===void 0&&be===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:G,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ue,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ie,decodeVideoTexture:I&&M.map.isVideoTexture===!0&&Ct.getTransfer(M.map.colorSpace)===Ft,decodeVideoTextureEmissive:de&&M.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(M.emissiveMap.colorSpace)===Ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===kn,flipSided:M.side===En,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ut&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&M.extensions.multiDraw===!0||O)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function x(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(d(S,M),m(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function d(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function m(M,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){const S=p[M.type];let C;if(S){const A=ai[S];C=om.clone(A.uniforms)}else C=M.uniforms;return C}function y(M,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new uM(s,S,M,i),l.push(C),u.set(S,C)),C}function _(M){if(--M.usedTimes===0){const S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function b(M){a.remove(M)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:b,programs:l,dispose:w}}function gM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function _M(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function kh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,g,x,d,m){let v=s[e];return v===void 0?(v={id:p.id,object:p,geometry:f,material:g,materialVariant:o(p),groupOrder:x,renderOrder:p.renderOrder,z:d,group:m},s[e]=v):(v.id=p.id,v.object=p,v.geometry=f,v.material=g,v.materialVariant=o(p),v.groupOrder=x,v.renderOrder=p.renderOrder,v.z=d,v.group=m),e++,v}function c(p,f,g,x,d,m,v){v.reversedDepth===!0&&(d=-d);const y=a(p,f,g,x,d,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function l(p,f,g,x,d,m){const v=a(p,f,g,x,d,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function u(p,f){t.length>1&&t.sort(p||_M),n.length>1&&n.sort(f||kh),i.length>1&&i.sort(f||kh)}function h(){for(let p=e,f=s.length;p<f;p++){const g=s[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:h,sort:u}}function xM(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new zh,s.set(n,[o])):i>=r.length?(o=new zh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function vM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Xe};break;case"SpotLight":t={position:new L,direction:new L,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function MM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let yM=0;function SM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function bM(s){const e=new vM,t=MM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new gt,o=new gt;function a(l){let u=0,h=0,p=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,g=0,x=0,d=0,m=0,v=0,y=0,_=0,b=0,w=0,M=0,S=0,C=0,A=0;l.sort(SM);for(let N=0,H=l.length;N<H;N++){const U=l[N],q=U.color,Y=U.intensity,J=U.distance;let ee=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ls?ee=U.shadow.map.texture:ee=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=q.r*Y,h+=q.g*Y,p+=q.b*Y;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(U.sh.coefficients[Q],Y);A++}else if(U.isSunLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ne=U.shadow,ce=t.get(U);ce.shadowIntensity=ne.intensity,ce.shadowBias=ne.bias,ce.shadowNormalBias=ne.normalBias,ce.shadowRadius=ne.radius,ce.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[g]=ce,n.sunShadowMap[g]=ee;const ue=ne.getViewportCount();for(let fe=0;fe<ue;fe++)n.sunShadowMatrix[x+fe]=ne.getMatrix(fe),n.sunShadowCascade[x+fe]=ne._cascadeData[fe];x+=ue,g++}n.sun[f]=Q,f++}else if(U.isDirectionalLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ne=U.shadow,ce=t.get(U);ce.shadowIntensity=ne.intensity,ce.shadowBias=ne.bias,ce.shadowNormalBias=ne.normalBias,ce.shadowRadius=ne.radius,ce.shadowMapSize=ne.mapSize,n.directionalShadow[d]=ce,n.directionalShadowMap[d]=ee,n.directionalShadowMatrix[d]=U.shadow.matrix,b++}n.directional[d]=Q,d++}else if(U.isSpotLight){const Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(q).multiplyScalar(Y),Q.distance=J,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[v]=Q;const ne=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,ne.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[v]=ne.matrix,U.castShadow){const ce=t.get(U);ce.shadowIntensity=ne.intensity,ce.shadowBias=ne.bias,ce.shadowNormalBias=ne.normalBias,ce.shadowRadius=ne.radius,ce.shadowMapSize=ne.mapSize,n.spotShadow[v]=ce,n.spotShadowMap[v]=ee,M++}v++}else if(U.isRectAreaLight){const Q=e.get(U);Q.color.copy(q).multiplyScalar(Y),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[y]=Q,y++}else if(U.isPointLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){const ne=U.shadow,ce=t.get(U);ce.shadowIntensity=ne.intensity,ce.shadowBias=ne.bias,ce.shadowNormalBias=ne.normalBias,ce.shadowRadius=ne.radius,ce.shadowMapSize=ne.mapSize,ce.shadowCameraNear=ne.camera.near,ce.shadowCameraFar=ne.camera.far,n.pointShadow[m]=ce,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=U.shadow.matrix,w++}n.point[m]=Q,m++}else if(U.isHemisphereLight){const Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(Y),Q.groundColor.copy(U.groundColor).multiplyScalar(Y),n.hemi[_]=Q,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const D=n.hash;(D.sunLength!==f||D.directionalLength!==d||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==y||D.hemiLength!==_||D.numSunShadows!==g||D.numDirectionalShadows!==b||D.numPointShadows!==w||D.numSpotShadows!==M||D.numSpotMaps!==S||D.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=d,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,D.sunLength=f,D.directionalLength=d,D.pointLength=m,D.spotLength=v,D.rectAreaLength=y,D.hemiLength=_,D.numSunShadows=g,D.numDirectionalShadows=b,D.numPointShadows=w,D.numSpotShadows=M,D.numSpotMaps=S,D.numLightProbes=A,n.version=yM++)}function c(l,u){let h=0,p=0,f=0,g=0,x=0,d=0;const m=u.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){const _=l[v];if(_.isSunLight){const b=n.sun[h];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),h++}else if(_.isDirectionalLight){const b=n.directional[p];b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(_.isSpotLight){const b=n.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),g++}else if(_.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const b=n.hemi[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),d++}}}return{setup:a,setupView:c,state:n}}function Hh(s){const e=new bM(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),i.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function wM(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Hh(s),e.set(i,[a])):r>=o.length?(a=new Hh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const TM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EM=`uniform sampler2D shadow_pass;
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
}`,AM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],RM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Gh=new gt,br=new L,dc=new L;function CM(s,e,t){let n=new $r;const i=new Ae,r=new Ae,o=new kt,a=new hm,c=new dm,l={},u=t.maxTextureSize,h={[Wi]:En,[En]:Wi,[kn]:kn},p=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:TM,fragmentShader:EM}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new qt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Lt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let m=this.type;this.render=function(w,M,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===Qf&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);const C=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Ws),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const H=m!==this.type;H&&M.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(q=>q.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,q=w.length;U<q;U++){const Y=w[U],J=Y.shadow;if(J===void 0){it("WebGLShadowMap:",Y,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);const ee=J.getFrameExtents();i.multiply(ee),r.copy(J.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ee.x),i.x=r.x*ee.x,J.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ee.y),i.y=r.y*ee.y,J.mapSize.y=r.y));const Q=s.state.buffers.depth.getReversed();if(J.camera._reversedDepth=Q,J.map===null||H===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Ar){if(Y.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new ui(i.x,i.y,{format:ls,type:di,minFilter:cn,magFilter:cn,generateMipmaps:!1}),J.map.texture.name=Y.name+".shadowMap",J.map.depthTexture=new js(i.x,i.y,Hn),J.map.depthTexture.name=Y.name+".shadowMapDepth",J.map.depthTexture.format=Xi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=tn,J.map.depthTexture.magFilter=tn}else Y.isPointLight?(J.map=new uu(i.x),J.map.depthTexture=new tf(i.x,hi)):(J.map=new ui(i.x,i.y),J.map.depthTexture=new js(i.x,i.y,hi)),J.map.depthTexture.name=Y.name+".shadowMap",J.map.depthTexture.format=Xi,this.type===Ir?(J.map.depthTexture.compareFunction=Q?kd:Bd,J.map.depthTexture.minFilter=cn,J.map.depthTexture.magFilter=cn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=tn,J.map.depthTexture.magFilter=tn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==i.x||J.map.height!==i.y)&&J.map.setSize(i.x,i.y);const ne=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Y.isPointLight!==!0&&J.updateMatrices(Y,S);const ce=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:S.layers;for(let ue=0;ue<ne;ue++){const fe=J.getCamera(ue);if(Y.isPointLight){const j=J.camera,he=J.matrix,B=Y.distance||j.far;B!==j.far&&(j.far=B,j.updateProjectionMatrix()),br.setFromMatrixPosition(Y.matrixWorld),j.position.copy(br),dc.copy(j.position),dc.add(AM[ue]),j.up.copy(RM[ue]),j.lookAt(dc),j.updateMatrixWorld(),he.makeTranslation(-br.x,-br.y,-br.z),Gh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Gh,j.coordinateSystem,j.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)s.setRenderTarget(J.map,ue),s.clear();else{ue===0&&(s.setRenderTarget(J.map),s.clear());const j=J.getViewport(ue);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(o)}n=J.getFrustum(ue),_(M,S,fe,Y,ce,this.type)}J.isPointLightShadow!==!0&&this.type===Ar&&v(J,S),J.needsUpdate=!1}m=this.type,d.needsUpdate=!1,s.setRenderTarget(C,A,D)};function v(w,M){const S=e.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ui(i.x,i.y,{format:ls,type:di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(M,null,S,p,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(M,null,S,f,x,null)}function y(w,M,S,C){let A=null;const D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?c:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const N=A.uuid,H=M.uuid;let U=l[N];U===void 0&&(U={},l[N]=U);let q=U[H];q===void 0&&(q=A.clone(),U[H]=q,M.addEventListener("dispose",b)),A=q}if(A.visible=M.visible,A.wireframe=M.wireframe,C===Ar?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:h[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=s.properties.get(A);N.light=S}return A}function _(w,M,S,C,A,D){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Ar)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const U=e.update(w),q=w.material;if(Array.isArray(q)){const Y=U.groups;for(let J=0,ee=Y.length;J<ee;J++){const Q=Y[J],ne=q[Q.materialIndex];if(ne&&ne.visible){const ce=y(w,ne,C,D);w.onBeforeShadow(s,w,M,S,U,ce,Q),s.renderBufferDirect(S,null,U,ce,w,Q),w.onAfterShadow(s,w,M,S,U,ce,Q)}}}else if(q.visible){const Y=y(w,q,C,D);w.onBeforeShadow(s,w,M,S,U,Y,null),s.renderBufferDirect(S,null,U,Y,w,null),w.onAfterShadow(s,w,M,S,U,Y,null)}}const H=w.children;for(let U=0,q=H.length;U<q;U++)_(H[U],M,S,C,A,D)}function b(w){w.target.removeEventListener("dispose",b);for(const S in l){const C=l[S],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function PM(s,e){function t(){let F=!1;const Me=new kt;let pe=null;const ke=new kt(0,0,0,0);return{setMask:function(Ce){pe!==Ce&&!F&&(s.colorMask(Ce,Ce,Ce,Ce),pe=Ce)},setLocked:function(Ce){F=Ce},setClear:function(Ce,Fe,et,ut,Ie){Ie===!0&&(Ce*=ut,Fe*=ut,et*=ut),Me.set(Ce,Fe,et,ut),ke.equals(Me)===!1&&(s.clearColor(Ce,Fe,et,ut),ke.copy(Me))},reset:function(){F=!1,pe=null,ke.set(-1,0,0,0)}}}function n(){let F=!1,Me=!1,pe=null,ke=null,Ce=null;return{setReversed:function(Fe){if(Me!==Fe){const et=e.get("EXT_clip_control");Fe?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Me=Fe;const ut=Ce;Ce=null,this.setClear(ut)}},getReversed:function(){return Me},setTest:function(Fe){Fe?G(s.DEPTH_TEST):R(s.DEPTH_TEST)},setMask:function(Fe){pe!==Fe&&!F&&(s.depthMask(Fe),pe=Fe)},setFunc:function(Fe){if(Me&&(Fe=Op[Fe]),ke!==Fe){switch(Fe){case Dc:s.depthFunc(s.NEVER);break;case Uc:s.depthFunc(s.ALWAYS);break;case Fc:s.depthFunc(s.LESS);break;case zr:s.depthFunc(s.LEQUAL);break;case Oc:s.depthFunc(s.EQUAL);break;case Bc:s.depthFunc(s.GEQUAL);break;case kc:s.depthFunc(s.GREATER);break;case zc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ke=Fe}},setLocked:function(Fe){F=Fe},setClear:function(Fe){Ce!==Fe&&(Ce=Fe,Me&&(Fe=1-Fe),s.clearDepth(Fe))},reset:function(){F=!1,pe=null,ke=null,Ce=null,Me=!1}}}function i(){let F=!1,Me=null,pe=null,ke=null,Ce=null,Fe=null,et=null,ut=null,Ie=null;return{setTest:function(je){F||(je?G(s.STENCIL_TEST):R(s.STENCIL_TEST))},setMask:function(je){Me!==je&&!F&&(s.stencilMask(je),Me=je)},setFunc:function(je,lt,He){(pe!==je||ke!==lt||Ce!==He)&&(s.stencilFunc(je,lt,He),pe=je,ke=lt,Ce=He)},setOp:function(je,lt,He){(Fe!==je||et!==lt||ut!==He)&&(s.stencilOp(je,lt,He),Fe=je,et=lt,ut=He)},setLocked:function(je){F=je},setClear:function(je){Ie!==je&&(s.clearStencil(je),Ie=je)},reset:function(){F=!1,Me=null,pe=null,ke=null,Ce=null,Fe=null,et=null,ut=null,Ie=null}}}const r=new t,o=new n,a=new i;let c={};const l=new WeakMap;let u={},h={},p={},f=new WeakMap,g=[],x=null,d=!1,m=null,v=null,y=null,_=null,b=null,w=null,M=null,S=new Xe(0,0,0),C=0,A=!1,D=null,N=null,H=null,U=null,q=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,ee=0;const Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Q)[1]),J=ee>=1):Q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),J=ee>=2);let ne=null,ce={};const ue=s.getParameter(s.SCISSOR_BOX),fe=s.getParameter(s.VIEWPORT),j=new kt().fromArray(ue),he=new kt().fromArray(fe);function B(F,Me,pe,ke){const Ce=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(F,Fe),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<pe;et++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(Me,0,s.RGBA,1,1,ke,0,s.RGBA,s.UNSIGNED_BYTE,Ce):s.texImage2D(Me+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ce);return Fe}const X={};X[s.TEXTURE_2D]=B(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=B(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=B(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=B(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(s.DEPTH_TEST),o.setFunc(zr),we(!1),be(_u),G(s.CULL_FACE),Z(Ws);function G(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function R(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function O(F,Me){return p[F]!==Me?(s.bindFramebuffer(F,Me),p[F]=Me,F===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=Me),F===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=Me),!0):!1}function I(F,Me){let pe=g,ke=!1;if(F){pe=f.get(Me),pe===void 0&&(pe=[],f.set(Me,pe));const Ce=F.textures;if(pe.length!==Ce.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,et=Ce.length;Fe<et;Fe++)pe[Fe]=s.COLOR_ATTACHMENT0+Fe;pe.length=Ce.length,ke=!0}}else pe[0]!==s.BACK&&(pe[0]=s.BACK,ke=!0);ke&&s.drawBuffers(pe)}function K(F){return x!==F?(s.useProgram(F),x=F,!0):!1}const se={[ks]:s.FUNC_ADD,[tp]:s.FUNC_SUBTRACT,[np]:s.FUNC_REVERSE_SUBTRACT};se[ip]=s.MIN,se[sp]=s.MAX;const W={[rp]:s.ZERO,[op]:s.ONE,[ap]:s.SRC_COLOR,[Md]:s.SRC_ALPHA,[fp]:s.SRC_ALPHA_SATURATE,[hp]:s.DST_COLOR,[lp]:s.DST_ALPHA,[cp]:s.ONE_MINUS_SRC_COLOR,[yd]:s.ONE_MINUS_SRC_ALPHA,[dp]:s.ONE_MINUS_DST_COLOR,[up]:s.ONE_MINUS_DST_ALPHA,[pp]:s.CONSTANT_COLOR,[mp]:s.ONE_MINUS_CONSTANT_COLOR,[gp]:s.CONSTANT_ALPHA,[_p]:s.ONE_MINUS_CONSTANT_ALPHA};function Z(F,Me,pe,ke,Ce,Fe,et,ut,Ie,je){if(F===Ws){d===!0&&(R(s.BLEND),d=!1);return}if(d===!1&&(G(s.BLEND),d=!0),F!==ep){if(F!==m||je!==A){if((v!==ks||b!==ks)&&(s.blendEquation(s.FUNC_ADD),v=ks,b=ks),je)switch(F){case Nr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xu:s.blendFunc(s.ONE,s.ONE);break;case vu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:dt("WebGLState: Invalid blending: ",F);break}else switch(F){case Nr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case vu:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",F);break}y=null,_=null,w=null,M=null,S.set(0,0,0),C=0,m=F,A=je}return}Ce=Ce||Me,Fe=Fe||pe,et=et||ke,(Me!==v||Ce!==b)&&(s.blendEquationSeparate(se[Me],se[Ce]),v=Me,b=Ce),(pe!==y||ke!==_||Fe!==w||et!==M)&&(s.blendFuncSeparate(W[pe],W[ke],W[Fe],W[et]),y=pe,_=ke,w=Fe,M=et),(ut.equals(S)===!1||Ie!==C)&&(s.blendColor(ut.r,ut.g,ut.b,Ie),S.copy(ut),C=Ie),m=F,A=!1}function oe(F,Me){F.side===kn?R(s.CULL_FACE):G(s.CULL_FACE);let pe=F.side===En;Me&&(pe=!pe),we(pe),F.blending===Nr&&F.transparent===!1?Z(Ws):Z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const ke=F.stencilWrite;a.setTest(ke),ke&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),de(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):R(s.SAMPLE_ALPHA_TO_COVERAGE)}function we(F){D!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),D=F)}function be(F){F!==Jf?(G(s.CULL_FACE),F!==N&&(F===_u?s.cullFace(s.BACK):F===jf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):R(s.CULL_FACE),N=F}function V(F){F!==H&&(J&&s.lineWidth(F),H=F)}function de(F,Me,pe){F?(G(s.POLYGON_OFFSET_FILL),(U!==Me||q!==pe)&&(U=Me,q=pe,o.getReversed()&&(Me=-Me,pe=-pe),s.polygonOffset(Me,pe))):R(s.POLYGON_OFFSET_FILL)}function xe(F){F?G(s.SCISSOR_TEST):R(s.SCISSOR_TEST)}function le(F){F===void 0&&(F=s.TEXTURE0+Y-1),ne!==F&&(s.activeTexture(F),ne=F)}function Pe(F,Me,pe){pe===void 0&&(ne===null?pe=s.TEXTURE0+Y-1:pe=ne);let ke=ce[pe];ke===void 0&&(ke={type:void 0,texture:void 0},ce[pe]=ke),(ke.type!==F||ke.texture!==Me)&&(ne!==pe&&(s.activeTexture(pe),ne=pe),s.bindTexture(F,Me||X[F]),ke.type=F,ke.texture=Me)}function k(){const F=ce[ne];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Ye(){try{s.compressedTexImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function rt(){try{s.texSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Le(){try{s.texSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function ft(){try{s.compressedTexSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Ve(){try{s.compressedTexSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function tt(){try{s.texStorage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function P(){try{s.texStorage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function T(){try{s.texImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function ie(){try{s.texImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function Re(F){return h[F]!==void 0?h[F]:s.getParameter(F)}function ye(F,Me){h[F]!==Me&&(s.pixelStorei(F,Me),h[F]=Me)}function Ue(F){j.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function Oe(F){he.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function _e(F,Me){let pe=l.get(Me);pe===void 0&&(pe=new WeakMap,l.set(Me,pe));let ke=pe.get(F);ke===void 0&&(ke=s.getUniformBlockIndex(Me,F.name),s.uniformBlockBinding(Me,ke,ke),pe.set(F,ke))}function me(F,Me,pe){const Ce=l.get(Me).get(F);c[Ce]!==pe&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ce,pe),c[Ce]=pe)}function ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},ne=null,ce={},p={},c={},f=new WeakMap,g=[],x=null,d=!1,m=null,v=null,y=null,_=null,b=null,w=null,M=null,S=new Xe(0,0,0),C=0,A=!1,D=null,N=null,H=null,U=null,q=null,j.set(0,0,s.canvas.width,s.canvas.height),he.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:R,bindFramebuffer:O,drawBuffers:I,useProgram:K,setBlending:Z,setMaterial:oe,setFlipSided:we,setCullFace:be,setLineWidth:V,setPolygonOffset:de,setScissorTest:xe,activeTexture:le,bindTexture:Pe,unbindTexture:k,compressedTexImage2D:ct,compressedTexImage3D:Ye,texImage2D:T,texImage3D:ie,pixelStorei:ye,getParameter:Re,updateUBOMapping:_e,uniformBlockBinding:me,texStorage2D:tt,texStorage3D:P,texSubImage2D:rt,texSubImage3D:Le,compressedTexSubImage2D:ft,compressedTexSubImage3D:Ve,scissor:Ue,viewport:Oe,reset:ve}}function LM(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,u=new WeakMap,h=new Set;let p;const f=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):qr("canvas")}function v(P,T,ie){let Re=1;const ye=tt(P);if((ye.width>ie||ye.height>ie)&&(Re=ie/Math.max(ye.width,ye.height)),Re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Ue=Math.floor(Re*ye.width),Oe=Math.floor(Re*ye.height);p===void 0&&(p=m(Ue,Oe));const _e=T?m(Ue,Oe):p;return _e.width=Ue,_e.height=Oe,_e.getContext("2d").drawImage(P,0,0,Ue,Oe),it("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Ue+"x"+Oe+")."),_e}else return"data"in P&&it("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),P;return P}function y(P){return P.generateMipmaps}function _(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(P,T,ie,Re,ye,Ue=!1){if(P!==null){if(s[P]!==void 0)return s[P];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Oe;Re&&(Oe=e.get("EXT_texture_norm16"),Oe||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _e=T;if(T===s.RED&&(ie===s.FLOAT&&(_e=s.R32F),ie===s.HALF_FLOAT&&(_e=s.R16F),ie===s.UNSIGNED_BYTE&&(_e=s.R8),ie===s.UNSIGNED_SHORT&&Oe&&(_e=Oe.R16_EXT),ie===s.SHORT&&Oe&&(_e=Oe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(ie===s.UNSIGNED_BYTE&&(_e=s.R8UI),ie===s.UNSIGNED_SHORT&&(_e=s.R16UI),ie===s.UNSIGNED_INT&&(_e=s.R32UI),ie===s.BYTE&&(_e=s.R8I),ie===s.SHORT&&(_e=s.R16I),ie===s.INT&&(_e=s.R32I)),T===s.RG&&(ie===s.FLOAT&&(_e=s.RG32F),ie===s.HALF_FLOAT&&(_e=s.RG16F),ie===s.UNSIGNED_BYTE&&(_e=s.RG8),ie===s.UNSIGNED_SHORT&&Oe&&(_e=Oe.RG16_EXT),ie===s.SHORT&&Oe&&(_e=Oe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(ie===s.UNSIGNED_BYTE&&(_e=s.RG8UI),ie===s.UNSIGNED_SHORT&&(_e=s.RG16UI),ie===s.UNSIGNED_INT&&(_e=s.RG32UI),ie===s.BYTE&&(_e=s.RG8I),ie===s.SHORT&&(_e=s.RG16I),ie===s.INT&&(_e=s.RG32I)),T===s.RGB_INTEGER&&(ie===s.UNSIGNED_BYTE&&(_e=s.RGB8UI),ie===s.UNSIGNED_SHORT&&(_e=s.RGB16UI),ie===s.UNSIGNED_INT&&(_e=s.RGB32UI),ie===s.BYTE&&(_e=s.RGB8I),ie===s.SHORT&&(_e=s.RGB16I),ie===s.INT&&(_e=s.RGB32I)),T===s.RGBA_INTEGER&&(ie===s.UNSIGNED_BYTE&&(_e=s.RGBA8UI),ie===s.UNSIGNED_SHORT&&(_e=s.RGBA16UI),ie===s.UNSIGNED_INT&&(_e=s.RGBA32UI),ie===s.BYTE&&(_e=s.RGBA8I),ie===s.SHORT&&(_e=s.RGBA16I),ie===s.INT&&(_e=s.RGBA32I)),T===s.RGB&&(ie===s.UNSIGNED_SHORT&&Oe&&(_e=Oe.RGB16_EXT),ie===s.SHORT&&Oe&&(_e=Oe.RGB16_SNORM_EXT),ie===s.UNSIGNED_INT_5_9_9_9_REV&&(_e=s.RGB9_E5),ie===s.UNSIGNED_INT_10F_11F_11F_REV&&(_e=s.R11F_G11F_B10F)),T===s.RGBA){const me=Ue?ra:Ct.getTransfer(ye);ie===s.FLOAT&&(_e=s.RGBA32F),ie===s.HALF_FLOAT&&(_e=s.RGBA16F),ie===s.UNSIGNED_BYTE&&(_e=me===Ft?s.SRGB8_ALPHA8:s.RGBA8),ie===s.UNSIGNED_SHORT&&Oe&&(_e=Oe.RGBA16_EXT),ie===s.SHORT&&Oe&&(_e=Oe.RGBA16_SNORM_EXT),ie===s.UNSIGNED_SHORT_4_4_4_4&&(_e=s.RGBA4),ie===s.UNSIGNED_SHORT_5_5_5_1&&(_e=s.RGB5_A1)}return(_e===s.R16F||_e===s.R32F||_e===s.RG16F||_e===s.RG32F||_e===s.RGBA16F||_e===s.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function M(P,T){let ie;return P?T===null||T===hi||T===Zs?ie=s.DEPTH24_STENCIL8:T===Hn?ie=s.DEPTH32F_STENCIL8:T===Gr&&(ie=s.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hi||T===Zs?ie=s.DEPTH_COMPONENT24:T===Hn?ie=s.DEPTH_COMPONENT32F:T===Gr&&(ie=s.DEPTH_COMPONENT16),ie}function S(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=new WeakRef(P);n.get(P).__ref=T,g.add(T),x.register(P,T,T)}function A(P){const T=n.get(P).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function D(P){H(P.target)}function N(P){U(P.target)}function H(P){P.removeEventListener("dispose",D),A(P),Y(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function U(P){P.removeEventListener("dispose",N),A(P),ee(P)}function q(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):H(T))}g.clear(),h.clear()}function Y(P){const T=n.get(P);if(T.__webglInit===void 0)return;const ie=P.source,Re=f.get(ie);if(Re){const ye=Re[T.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&J(P),Object.keys(Re).length===0&&f.delete(ie)}n.remove(P)}function J(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const ie=P.source,Re=f.get(ie);delete Re[T.__cacheKey],o.memory.textures--}function ee(P){const T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ie=P.depthTexture;if(ie&&ie.renderTarget===P&&H(ie),P.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(T.__webglFramebuffer[ye]))for(let Ue=0;Ue<T.__webglFramebuffer[ye].length;Ue++)s.deleteFramebuffer(T.__webglFramebuffer[ye][Ue]);else s.deleteFramebuffer(T.__webglFramebuffer[ye]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ye])}else{if(Array.isArray(T.__webglFramebuffer))for(let ye=0;ye<T.__webglFramebuffer.length;ye++)s.deleteFramebuffer(T.__webglFramebuffer[ye]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ye=0;ye<T.__webglColorRenderbuffer.length;ye++)T.__webglColorRenderbuffer[ye]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ye]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Re=P.textures;for(let ye=0,Ue=Re.length;ye<Ue;ye++){const Oe=n.get(Re[ye]);Oe.__webglTexture&&(s.deleteTexture(Oe.__webglTexture),o.memory.textures--),n.remove(Re[ye])}n.remove(P)}let Q=0;function ne(){Q=0}function ce(){return Q}function ue(P){Q=P}function fe(){const P=Q;return P>=i.maxTextures&&it("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),Q+=1,P}function j(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function he(P,T){const ie=n.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ie.__version!==P.version){const Re=P.image;if(Re===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Re.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(ie,P,T);return}}else P.isExternalTexture&&(ie.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture,s.TEXTURE0+T)}function B(P,T){const ie=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ie.__version!==P.version){oe(ie,P,T);return}else P.isExternalTexture&&(ie.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ie.__webglTexture,s.TEXTURE0+T)}function X(P,T){const ie=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ie.__version!==P.version){oe(ie,P,T);return}t.bindTexture(s.TEXTURE_3D,ie.__webglTexture,s.TEXTURE0+T)}function G(P,T){const ie=n.get(P);if(P.version>0&&ie.__version!==P.version){we(ie,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture,s.TEXTURE0+T)}const R={[ei]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[ea]:s.MIRRORED_REPEAT},O={[tn]:s.NEAREST,[Cd]:s.NEAREST_MIPMAP_NEAREST,[Rr]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Xo]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},I={[Rp]:s.NEVER,[zd]:s.ALWAYS,[Cp]:s.LESS,[Bd]:s.LEQUAL,[Pp]:s.EQUAL,[kd]:s.GEQUAL,[Lp]:s.GREATER,[Ip]:s.NOTEQUAL};function K(P,T){if(T.type===Hn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===Xo||T.magFilter===Rr||T.magFilter===Zn||T.minFilter===cn||T.minFilter===Xo||T.minFilter===Rr||T.minFilter===Zn)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,R[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,R[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,R[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,O[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,O[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,I[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==Rr&&T.minFilter!==Zn||T.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function se(P,T){let ie=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",D),C(T));const Re=T.source;let ye=f.get(Re);ye===void 0&&(ye={},f.set(Re,ye));const Ue=j(T);if(Ue!==P.__cacheKey){ye[Ue]===void 0&&(ye[Ue]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),ye[Ue].usedTimes++;const Oe=ye[P.__cacheKey];Oe!==void 0&&(ye[P.__cacheKey].usedTimes--,Oe.usedTimes===0&&J(T)),P.__cacheKey=Ue,P.__webglTexture=ye[Ue].texture}return ie}function W(P,T,ie){return Math.floor(Math.floor(P/ie)/T)}function Z(P,T,ie,Re){const Ue=P.updateRanges;if(Ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,ie,Re,T.data);else{Ue.sort((F,Me)=>F.start-Me.start);let Oe=0;for(let F=1;F<Ue.length;F++){const Me=Ue[Oe],pe=Ue[F],ke=Me.start+Me.count,Ce=W(pe.start,T.width,4),Fe=W(Me.start,T.width,4);pe.start<=ke+1&&Ce===Fe&&W(pe.start+pe.count-1,T.width,4)===Ce?Me.count=Math.max(Me.count,pe.start+pe.count-Me.start):(++Oe,Ue[Oe]=pe)}Ue.length=Oe+1;const _e=t.getParameter(s.UNPACK_ROW_LENGTH),me=t.getParameter(s.UNPACK_SKIP_PIXELS),ve=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let F=0,Me=Ue.length;F<Me;F++){const pe=Ue[F],ke=Math.floor(pe.start/4),Ce=Math.ceil(pe.count/4),Fe=ke%T.width,et=Math.floor(ke/T.width),ut=Ce,Ie=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,et),t.texSubImage2D(s.TEXTURE_2D,0,Fe,et,ut,Ie,ie,Re,T.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,_e),t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,ve)}}function oe(P,T,ie){let Re=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Re=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Re=s.TEXTURE_3D);const ye=se(P,T),Ue=T.source;t.bindTexture(Re,P.__webglTexture,s.TEXTURE0+ie);const Oe=n.get(Ue);if(Ue.version!==Oe.__version||ye===!0){if(t.activeTexture(s.TEXTURE0+ie),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Ie=Ct.getPrimaries(Ct.workingColorSpace),je=T.colorSpace===Gi?null:Ct.getPrimaries(T.colorSpace),lt=T.colorSpace===Gi||Ie===je?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let me=v(T.image,!1,i.maxTextureSize);me=Ve(T,me);const ve=r.convert(T.format,T.colorSpace),F=r.convert(T.type);let Me=w(T.internalFormat,ve,F,T.normalized,T.colorSpace,T.isVideoTexture);K(Re,T);let pe;const ke=T.mipmaps,Ce=T.isVideoTexture!==!0,Fe=Oe.__version===void 0||ye===!0,et=Ue.dataReady,ut=S(T,me);if(T.isDepthTexture)Me=M(T.format===Vi,T.type),Fe&&(Ce?t.texStorage2D(s.TEXTURE_2D,1,Me,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,Me,me.width,me.height,0,ve,F,null));else if(T.isDataTexture)if(ke.length>0){Ce&&Fe&&t.texStorage2D(s.TEXTURE_2D,ut,Me,ke[0].width,ke[0].height);for(let Ie=0,je=ke.length;Ie<je;Ie++)pe=ke[Ie],Ce?et&&t.texSubImage2D(s.TEXTURE_2D,Ie,0,0,pe.width,pe.height,ve,F,pe.data):t.texImage2D(s.TEXTURE_2D,Ie,Me,pe.width,pe.height,0,ve,F,pe.data);T.generateMipmaps=!1}else Ce?(Fe&&t.texStorage2D(s.TEXTURE_2D,ut,Me,me.width,me.height),et&&Z(T,me,ve,F)):t.texImage2D(s.TEXTURE_2D,0,Me,me.width,me.height,0,ve,F,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ce&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Me,ke[0].width,ke[0].height,me.depth);for(let Ie=0,je=ke.length;Ie<je;Ie++)if(pe=ke[Ie],T.format!==Jn)if(ve!==null)if(Ce){if(et)if(T.layerUpdates.size>0){const lt=yh(pe.width,pe.height,T.format,T.type);for(const He of T.layerUpdates){const pt=pe.data.subarray(He*lt/pe.data.BYTES_PER_ELEMENT,(He+1)*lt/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ie,0,0,He,pe.width,pe.height,1,ve,pt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ie,0,0,0,pe.width,pe.height,me.depth,ve,pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ie,Me,pe.width,pe.height,me.depth,0,pe.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?et&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ie,0,0,0,pe.width,pe.height,me.depth,ve,F,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ie,Me,pe.width,pe.height,me.depth,0,ve,F,pe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ce&&Fe&&t.texStorage2D(s.TEXTURE_2D,ut,Me,ke[0].width,ke[0].height);for(let Ie=0,je=ke.length;Ie<je;Ie++)pe=ke[Ie],T.format!==Jn?ve!==null?Ce?et&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ie,0,0,pe.width,pe.height,ve,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,Ie,Me,pe.width,pe.height,0,pe.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?et&&t.texSubImage2D(s.TEXTURE_2D,Ie,0,0,pe.width,pe.height,ve,F,pe.data):t.texImage2D(s.TEXTURE_2D,Ie,Me,pe.width,pe.height,0,ve,F,pe.data)}else if(T.isDataArrayTexture)if(Ce){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Me,me.width,me.height,me.depth),et)if(T.layerUpdates.size>0){const Ie=yh(me.width,me.height,T.format,T.type);for(const je of T.layerUpdates){const lt=me.data.subarray(je*Ie/me.data.BYTES_PER_ELEMENT,(je+1)*Ie/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,je,me.width,me.height,1,ve,F,lt)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,ve,F,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,me.width,me.height,me.depth,0,ve,F,me.data);else if(T.isData3DTexture)Ce?(Fe&&t.texStorage3D(s.TEXTURE_3D,ut,Me,me.width,me.height,me.depth),et&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,ve,F,me.data)):t.texImage3D(s.TEXTURE_3D,0,Me,me.width,me.height,me.depth,0,ve,F,me.data);else if(T.isFramebufferTexture){if(Fe)if(Ce)t.texStorage2D(s.TEXTURE_2D,ut,Me,me.width,me.height);else{let Ie=me.width,je=me.height;for(let lt=0;lt<ut;lt++)t.texImage2D(s.TEXTURE_2D,lt,Me,Ie,je,0,ve,F,null),Ie>>=1,je>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const Ie=s.canvas;if(Ie.hasAttribute("layoutsubtree")||Ie.setAttribute("layoutsubtree","true"),me.parentNode!==Ie){Ie.appendChild(me),h.add(T),Ie.onpaint=je=>{const lt=je.changedElements;for(const He of h)lt.includes(He.image)&&(He.needsUpdate=!0)},Ie.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,me);else{const lt=s.RGBA,He=s.RGBA,pt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,lt,He,pt,me)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Ce&&Fe){const Ie=tt(ke[0]);t.texStorage2D(s.TEXTURE_2D,ut,Me,Ie.width,Ie.height)}for(let Ie=0,je=ke.length;Ie<je;Ie++)pe=ke[Ie],Ce?et&&t.texSubImage2D(s.TEXTURE_2D,Ie,0,0,ve,F,pe):t.texImage2D(s.TEXTURE_2D,Ie,Me,ve,F,pe);T.generateMipmaps=!1}else if(Ce){if(Fe){const Ie=tt(me);t.texStorage2D(s.TEXTURE_2D,ut,Me,Ie.width,Ie.height)}et&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,F,me)}else t.texImage2D(s.TEXTURE_2D,0,Me,ve,F,me);y(T)&&T.mipmapsAutoUpdate===!0&&_(Re),Oe.__version=Ue.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function we(P,T,ie){if(T.image.length!==6)return;const Re=se(P,T),ye=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+ie);const Ue=n.get(ye);if(ye.version!==Ue.__version||Re===!0){t.activeTexture(s.TEXTURE0+ie);const Oe=Ct.getPrimaries(Ct.workingColorSpace),_e=T.colorSpace===Gi?null:Ct.getPrimaries(T.colorSpace),me=T.colorSpace===Gi||Oe===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const ve=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,Me=[];for(let He=0;He<6;He++)!ve&&!F?Me[He]=v(T.image[He],!0,i.maxCubemapSize):Me[He]=F?T.image[He].image:T.image[He],Me[He]=Ve(T,Me[He]);const pe=Me[0],ke=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type);let Fe=w(T.internalFormat,ke,Ce,T.normalized,T.colorSpace);const et=T.isVideoTexture!==!0,ut=Ue.__version===void 0||Re===!0,Ie=ye.dataReady;let je=S(T,pe);K(s.TEXTURE_CUBE_MAP,T);let lt;if(T.isDepthTexture){if(Fe=M(T.format===Vi,T.type),ut)if(et)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Fe,pe.width,pe.height);else for(let He=0;He<6;He++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Fe,pe.width,pe.height,0,ke,Ce,null)}else if(ve){et&&ut&&t.texStorage2D(s.TEXTURE_CUBE_MAP,je,Fe,pe.width,pe.height);for(let He=0;He<6;He++){lt=Me[He].mipmaps;for(let pt=0;pt<lt.length;pt++){const Yt=lt[pt];T.format!==Jn?ke!==null?et?Ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,pt,0,0,Yt.width,Yt.height,ke,Yt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,pt,Fe,Yt.width,Yt.height,0,Yt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,pt,0,0,Yt.width,Yt.height,ke,Ce,Yt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,pt,Fe,Yt.width,Yt.height,0,ke,Ce,Yt.data)}}}else{if(lt=T.mipmaps,et&&ut){lt.length>0&&je++;const He=tt(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,je,Fe,He.width,He.height)}for(let He=0;He<6;He++)if(F){et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Me[He].width,Me[He].height,ke,Ce,Me[He].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Fe,Me[He].width,Me[He].height,0,ke,Ce,Me[He].data);for(let pt=0;pt<lt.length;pt++){const jt=lt[pt].image[He].image;et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,pt+1,0,0,jt.width,jt.height,ke,Ce,jt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,pt+1,Fe,jt.width,jt.height,0,ke,Ce,jt.data)}}else{et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ke,Ce,Me[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Fe,ke,Ce,Me[He]);for(let pt=0;pt<lt.length;pt++){const Yt=lt[pt];et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,pt+1,0,0,ke,Ce,Yt.image[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,pt+1,Fe,ke,Ce,Yt.image[He])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Ue.__version=ye.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function be(P,T,ie,Re,ye,Ue){const Oe=r.convert(ie.format,ie.colorSpace),_e=r.convert(ie.type),me=w(ie.internalFormat,Oe,_e,ie.normalized,ie.colorSpace),ve=n.get(T),F=n.get(ie);if(F.__renderTarget=T,!ve.__hasExternalTextures){const Me=Math.max(1,T.width>>Ue),pe=Math.max(1,T.height>>Ue);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,Ue,me,Me,pe,T.depth,0,Oe,_e,null):t.texImage2D(ye,Ue,me,Me,pe,0,Oe,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Le(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,ye,F.__webglTexture,0,rt(T)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Re,ye,F.__webglTexture,Ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function V(P,T,ie){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const Re=T.depthTexture,ye=Re&&Re.isDepthTexture?Re.type:null,Ue=M(T.stencilBuffer,ye),Oe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Le(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt(T),Ue,T.width,T.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt(T),Ue,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,P)}else{const Re=T.textures;for(let ye=0;ye<Re.length;ye++){const Ue=Re[ye],Oe=r.convert(Ue.format,Ue.colorSpace),_e=r.convert(Ue.type),me=w(Ue.internalFormat,Oe,_e,Ue.normalized,Ue.colorSpace);Le(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt(T),me,T.width,T.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt(T),me,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,me,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(P,T,ie){const Re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ye=n.get(T.depthTexture);ye.__renderTarget=T;const Ue=Re?T.depthTexture.image[0]:T.depthTexture.image;(!ye.__webglTexture||Ue.width!==T.width||Ue.height!==T.height)&&(Ue.width=T.width,Ue.height=T.height,T.depthTexture.needsUpdate=!0),Re?G(T.depthTexture,0):he(T.depthTexture,0);const Oe=ye.__webglTexture,_e=rt(T),me=Re?s.TEXTURE_CUBE_MAP_POSITIVE_X+ie:s.TEXTURE_2D,ve=T.depthTexture.format===Vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xi)Le(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,me,Oe,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,ve,me,Oe,0);else if(T.depthTexture.format===Vi)Le(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,me,Oe,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,ve,me,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(P){const T=n.get(P),ie=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Re=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Re){const ye=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Re.removeEventListener("dispose",ye)};Re.addEventListener("dispose",ye),T.__depthDisposeCallback=ye}T.__boundDepthTexture=Re}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(ie)for(let Re=0;Re<6;Re++)de(T.__webglFramebuffer[Re],P,Re);else P.texture.mipmaps.length>0?de(T.__webglFramebuffer[0],P,0):de(T.__webglFramebuffer,P,0);else if(ie){T.__webglDepthbuffer=[];for(let Re=0;Re<6;Re++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Re]),T.__webglDepthbuffer[Re]===void 0)T.__webglDepthbuffer[Re]=s.createRenderbuffer(),V(T.__webglDepthbuffer[Re],P,!1);else{const ye=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=T.__webglDepthbuffer[Re];s.bindRenderbuffer(s.RENDERBUFFER,Ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,Ue)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),V(T.__webglDepthbuffer,P,!1);else{const ye=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,Ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(P,T,ie){const Re=n.get(P);T!==void 0&&be(Re.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ie!==void 0&&xe(P)}function Pe(P){const T=P.texture,ie=n.get(P),Re=n.get(T);P.addEventListener("dispose",N),C(P);const ye=P.textures,Ue=P.isWebGLCubeRenderTarget===!0,Oe=ye.length>1;if(Oe||(Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture()),Re.__version=T.version,o.memory.textures++),Ue){ie.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(T.mipmaps.length>0){ie.__webglFramebuffer[_e]=[];for(let me=0;me<T.mipmaps.length;me++)ie.__webglFramebuffer[_e][me]=s.createFramebuffer()}else ie.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let _e=0;_e<T.mipmaps.length;_e++)ie.__webglFramebuffer[_e]=s.createFramebuffer()}else ie.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let _e=0,me=ye.length;_e<me;_e++){const ve=n.get(ye[_e]);ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Le(P)===!1){ie.__webglMultisampledFramebuffer=s.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let _e=0;_e<ye.length;_e++){const me=ye[_e];ie.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ie.__webglColorRenderbuffer[_e]);const ve=r.convert(me.format,me.colorSpace),F=r.convert(me.type),Me=w(me.internalFormat,ve,F,me.normalized,me.colorSpace,P.isXRRenderTarget===!0),pe=rt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,Me,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,ie.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(ie.__webglDepthRenderbuffer=s.createRenderbuffer(),V(ie.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(s.TEXTURE_CUBE_MAP,Re.__webglTexture),K(s.TEXTURE_CUBE_MAP,T);for(let _e=0;_e<6;_e++)if(T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)be(ie.__webglFramebuffer[_e][me],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,me);else be(ie.__webglFramebuffer[_e],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);y(T)?_(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let _e=0,me=ye.length;_e<me;_e++){const ve=ye[_e],F=n.get(ve);let Me=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,F.__webglTexture),K(Me,ve),be(ie.__webglFramebuffer,P,ve,s.COLOR_ATTACHMENT0+_e,Me,0),y(ve)&&_(Me)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_e=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,Re.__webglTexture),K(_e,T),T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)be(ie.__webglFramebuffer[me],P,T,s.COLOR_ATTACHMENT0,_e,me);else be(ie.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,_e,0);y(T)?_(_e):T.mipmaps.length>0&&s.texParameteri(_e,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&xe(P)}function k(P){const T=P.textures;for(let ie=0,Re=T.length;ie<Re;ie++){const ye=T[ie];if(y(ye)&&ye.mipmapsAutoUpdate===!0){const Ue=b(P),Oe=n.get(ye).__webglTexture;t.bindTexture(Ue,Oe),_(Ue),t.unbindTexture()}}}const ct=[];function Ye(P){if(P.samples>0){if(Le(P)===!1){const T=P.textures,ie=P.width,Re=P.height;let ye=s.COLOR_BUFFER_BIT;const Ue=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=n.get(P),_e=T.length>1;if(_e)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[ve]);const F=n.get(T[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,ie,Re,0,0,ie,Re,ye,s.NEAREST),c===!0&&(ct.length=0,ct.push(s.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ct.push(Ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[ve]);const F=n.get(T[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,F,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function rt(P){return Math.min(i.maxSamples,P.samples)}function Le(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Ve(P,T){const ie=P.colorSpace,Re=P.format,ye=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ie!==Dn&&ie!==Gi&&(Ct.getTransfer(ie)===Ft?(Re!==Jn||ye!==Nn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",ie)),T}function tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=fe,this.resetTextureUnits=ne,this.getTextureUnits=ce,this.setTextureUnits=ue,this.setTexture2D=he,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=le,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Le,this.dispose=q}function IM(s,e){function t(n,i=Gi){let r;const o=Ct.getTransfer(i);if(n===Nn)return s.UNSIGNED_BYTE;if(n===Ol)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Id)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pd)return s.BYTE;if(n===Ld)return s.SHORT;if(n===Gr)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===di)return s.HALF_FLOAT;if(n===Dd)return s.ALPHA;if(n===Ud)return s.RGB;if(n===Jn)return s.RGBA;if(n===Xi)return s.DEPTH_COMPONENT;if(n===Vi)return s.DEPTH_STENCIL;if(n===kl)return s.RED;if(n===zl)return s.RED_INTEGER;if(n===ls)return s.RG;if(n===Hl)return s.RG_INTEGER;if(n===Gl)return s.RGBA_INTEGER;if(n===qo||n===Yo||n===$o||n===Ko)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc||n===$c||n===Kc||n===ta||n===Zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$c)return r.COMPRESSED_R11_EAC;if(n===Kc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jc||n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===dl||n===fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===na||n===gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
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

}`;class UM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new nf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Yi({vertexShader:NM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FM extends Ki{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",d=new UM,m={},v=t.getContextAttributes();let y=null,_=null;const b=[],w=[],M=new Ae;let S=null,C=null;const A=new Sn;A.viewport=new kt;const D=new Sn;D.viewport=new kt;const N=[A,D],H=new Um;let U=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=b[j];return he===void 0&&(he=new Ha,b[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=b[j];return he===void 0&&(he=new Ha,b[j]=he),he.getGripSpace()},this.getHand=function(j){let he=b[j];return he===void 0&&(he=new Ha,b[j]=he),he.getHandSpace()};function Y(j){const he=w.indexOf(j.inputSource);if(he===-1)return;const B=b[he];B!==void 0&&(B.update(j.inputSource,j.frame,l||o),B.dispatchEvent({type:j.type,data:j.inputSource}))}function J(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",ee);for(let j=0;j<b.length;j++){const he=w[j];he!==null&&(w[j]=null,b[j].disconnect(he))}U=null,q=null,d.reset();for(const j in m)delete m[j];if(e.setRenderTarget(y),f=null,p=null,h=null,i=null,_=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),C!==null){const j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",J),i.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,X=null,G=null;v.depth&&(G=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=v.stencil?Vi:Xi,X=v.stencil?Zs:hi);const R={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(R),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new ui(p.textureWidth,p.textureHeight,{format:Jn,type:Nn,depthTexture:new js(p.textureWidth,p.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const B={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,B),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ui(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ee(j){for(let he=0;he<j.removed.length;he++){const B=j.removed[he],X=w.indexOf(B);X>=0&&(w[X]=null,b[X].disconnect(B))}for(let he=0;he<j.added.length;he++){const B=j.added[he];let X=w.indexOf(B);if(X===-1){for(let R=0;R<b.length;R++)if(R>=w.length){w.push(B),X=R;break}else if(w[R]===null){w[R]=B,X=R;break}if(X===-1)break}const G=b[X];G&&G.connect(B)}}function Q(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let he=j.near,B=j.far;d.texture!==null&&(d.depthNear>0&&(he=d.depthNear),d.depthFar>0&&(B=d.depthFar)),H.near=D.near=A.near=he,H.far=D.far=A.far=B,(U!==H.near||q!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),U=H.near,q=H.far),H.layers.mask=j.layers.mask|6,A.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;const X=j.parent,G=H.cameras;Q(H,X);for(let R=0;R<G.length;R++)Q(G[R],X);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),ne(j,H,X)};function ne(j,he,B){B===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(B.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Js*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(j){c=j,p!==null&&(p.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(H)},this.getCameraTexture=function(j){return m[j]};let ce=null;function ue(j,he){if(u=he.getViewerPose(l||o),g=he,u!==null){const B=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let X=!1;B.length!==H.cameras.length&&(H.cameras.length=0,X=!0);for(let I=0;I<B.length;I++){const K=B[I];let se=null;if(f!==null)se=f.getViewport(K);else{const Z=h.getViewSubImage(p,K);se=Z.viewport,I===0&&(e.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(_))}let W=N[I];W===void 0&&(W=new Sn,W.layers.enable(I),W.viewport=new kt,N[I]=W),W.matrix.fromArray(K.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(K.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(se.x,se.y,se.width,se.height),I===0&&(H.matrix.copy(W.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),X===!0&&H.cameras.push(W)}const G=i.enabledFeatures;if(G&&G.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const I=h.getDepthInformation(B[0]);I&&I.isValid&&I.texture&&d.init(I,i.renderState)}if(G&&G.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<B.length;I++){const K=B[I].camera;if(K){let se=m[K];se||(se=new nf,m[K]=se);const W=h.getCameraImage(K);se.sourceTexture=W}}}}for(let B=0;B<b.length;B++){const X=w[B],G=b[B];X!==null&&G!==void 0&&G.update(X,he,l||o)}ce&&ce(j,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}const fe=new xf;fe.setAnimationLoop(ue),this.setAnimationLoop=function(j){ce=j},this.dispose=function(){}}}const OM=new gt,Rf=new vt;Rf.set(-1,0,0,0,1,0,0,0,1);function BM(s,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,df(s)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function i(d,m,v,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),h(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),p(d,m),m.isMeshPhysicalMaterial&&f(d,m,_)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,v,y):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===En&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===En&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,_=v.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Rf),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,v,y){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=y*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function p(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function f(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){const v=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kM(s,e,t,n){let i={},r={};function o(v,y){const _=y.program;n.uniformBlockBinding(v,_,i[v.id])}function a(v,y){let _=i[v.id];_===void 0&&(g(v),_=c(v),i[v.id]=_,v.addEventListener("dispose",d));const b=y.program;n.updateUBOMapping(v,b);const w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){const y=s.createBuffer(),_=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(v){const y=i[v.id],_=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,M=_.length;w<M;w++){const S=_[w];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)u(S[C],w,C,b);else u(S,w,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,y,_,b){if(p(v,y,_,b)===!0){const w=v.__offset,M=v.value;if(Array.isArray(M)){let S=0;for(let C=0;C<M.length;C++){const A=M[C],D=x(A,!0);h(A,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function h(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function p(v,y,_,b){const w=v.value,M=y+"_"+_;if(Array.isArray(w)){b[M]===void 0&&(b[M]=[]);const S=b[M];let C=!1;for(let A=0;A<w.length;A++)f(w[A],S,A)===!0&&(C=!0);return C}return f(w,b,M)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{const b=y[_];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){const y=v.uniforms;let _=0;const b=16;for(let M=0,S=y.length;M<S;M++){const C=Array.isArray(y[M])?y[M]:[y[M]];for(let A=0,D=C.length;A<D;A++){const N=C[A],H=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(y[M])||Array.isArray(N.value);let q=_;for(let J=0,ee=H.length;J<ee;J++){const Q=H[J],ne=x(Q,U),ce=_%b,ue=ce%ne.boundary,fe=ce+ue;_+=ue,fe!==0&&b-fe<ne.storage&&(_+=b-fe),J===0&&(q=_),_+=ne.storage}const Y=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Y((_-q)/Float32Array.BYTES_PER_ELEMENT),N.__offset=q}}const w=_%b;return w>0&&(_+=b-w),v.__size=_,v.__cache={},this}function x(v,y){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):it("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function d(v){const y=v.target;y.removeEventListener("dispose",d),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:m}}const zM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ri=null;function HM(){return ri===null&&(ri=new Zl(zM,16,16,ls,di),ri.name="DFG_LUT",ri.minFilter=cn,ri.magFilter=cn,ri.wrapS=ci,ri.wrapT=ci,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}class GM{constructor(e={}){const{canvas:t=Up(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Nn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const x=f,d=new Set([Gl,Hl,zl]),m=new Set([Nn,hi,Gr,Zs,Ol,Bl]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let b=null,w=null;const M=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1,N=null,H=null,U=null,q=null;this._outputColorSpace=Ot;let Y=0,J=0,ee=null,Q=-1,ne=null;const ce=new kt,ue=new kt;let fe=null;const j=new Xe(0);let he=0,B=t.width,X=t.height,G=1,R=null,O=null;const I=new kt(0,0,B,X),K=new kt(0,0,B,X);let se=!1;const W=new $r,Z=new jl;let oe=!1,we=!1;const be=new gt,V=new L,de=new kt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Pe(){return ee===null?G:1}let k=n;function ct(E,$){return t.getContext(E,$)}let Ye,rt,Le,ft,Ve,tt,P,T,ie,Re,ye,Ue,Oe,_e,me,ve,F,Me,pe,ke,Ce,Fe,et;try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nl}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",He,!1),k===null){const $="webgl2";if(k=ct($,E),k===null)throw ct($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(E){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),dt("WebGLRenderer: "+E.message),E}function ut(){Ye=new Xx(k),Ye.init(),Ce=new IM(k,Ye),rt=new Dx(k,Ye,e,Ce),Le=new PM(k,Ye),rt.reversedDepthBuffer&&p&&Le.buffers.depth.setReversed(!0),H=k.createFramebuffer(),U=k.createFramebuffer(),q=k.createFramebuffer(),ft=new $x(k),Ve=new gM,tt=new LM(k,Ye,Le,Ve,rt,Ce,ft),P=new Wx(A),T=new Zm(k),Fe=new Ix(k,T),ie=new qx(k,T,ft,Fe),Re=new Zx(k,ie,T,Fe,ft),Me=new Kx(k,rt,tt),me=new Ux(Ve),ye=new mM(A,P,Ye,rt,Fe,me),Ue=new BM(A,Ve),Oe=new xM,_e=new wM(Ye),F=new Lx(A,P,Le,Re,g,c),ve=new CM(A,Re,rt),et=new kM(k,ft,rt,Le),pe=new Nx(k,Ye,ft),ke=new Yx(k,Ye,ft),ft.programs=ye.programs,A.capabilities=rt,A.extensions=Ye,A.properties=Ve,A.renderLists=Oe,A.shadowMap=ve,A.state=Le,A.info=ft}x!==Nn&&(C=new jx(x,t.width,t.height,a,i,r));const Ie=new FM(A,k);this.xr=Ie,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(B,X,!1))},this.getSize=function(E){return E.set(B,X)},this.setSize=function(E,$,ae=!0){if(Ie.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,X=$,t.width=Math.floor(E*G),t.height=Math.floor($*G),ae===!0&&(t.style.width=E+"px",t.style.height=$+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,$)},this.getDrawingBufferSize=function(E){return E.set(B*G,X*G).floor()},this.setDrawingBufferSize=function(E,$,ae){B=E,X=$,G=ae,t.width=Math.floor(E*ae),t.height=Math.floor($*ae),this.setViewport(0,0,E,$)},this.setEffects=function(E){if(x===Nn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let $=0;$<E.length;$++)if(E[$].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ce)},this.getViewport=function(E){return E.copy(I)},this.setViewport=function(E,$,ae,re){E.isVector4?I.set(E.x,E.y,E.z,E.w):I.set(E,$,ae,re),Le.viewport(ce.copy(I).multiplyScalar(Pe()).round())},this.getScissor=function(E){return E.copy(K)},this.setScissor=function(E,$,ae,re){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,$,ae,re),Le.scissor(ue.copy(K).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){Le.setScissorTest(se=E)},this.setOpaqueSort=function(E){R=E},this.setTransparentSort=function(E){O=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,$=!0,ae=!0){let re=0;if(E){let te=!1;if(ee!==null){const ze=ee.texture.format;te=d.has(ze)}if(te){const ze=ee.texture.type,qe=m.has(ze),Be=F.getClearColor(),Ge=F.getClearAlpha(),Qe=Be.r,ot=Be.g,yt=Be.b;qe?(v[0]=Qe,v[1]=ot,v[2]=yt,v[3]=Ge,k.clearBufferuiv(k.COLOR,0,v)):(y[0]=Qe,y[1]=ot,y[2]=yt,y[3]=Ge,k.clearBufferiv(k.COLOR,0,y))}else re|=k.COLOR_BUFFER_BIT}$&&(re|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(re|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&k.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),F.dispose(),Oe.dispose(),_e.dispose(),tt.dispose(),Ve.dispose(),P.dispose(),Re.dispose(),ie.dispose(),Fe.dispose(),et.dispose(),ye.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Ji),Ie.removeEventListener("sessionend",fs),Tn.stop()};function je(E){E.preventDefault(),oa("WebGLRenderer: Context Lost."),D=!0}function lt(){oa("WebGLRenderer: Context Restored."),D=!1;const E=ft.autoReset,$=ve.enabled,ae=ve.autoUpdate,re=ve.needsUpdate,te=ve.type;ut(),ft.autoReset=E,ve.enabled=$,ve.autoUpdate=ae,ve.needsUpdate=re,ve.type=te}function He(E){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){const $=E.target;$.removeEventListener("dispose",pt),Yt($)}function Yt(E){jt(E),Ve.remove(E)}function jt(E){const $=Ve.get(E).programs;$!==void 0&&($.forEach(function(ae){ye.releaseProgram(ae)}),E.isShaderMaterial&&ye.releaseShaderCache(E))}this.renderBufferDirect=function(E,$,ae,re,te,ze){$===null&&($=xe);const qe=te.isMesh&&te.matrixWorld.determinantAffine()<0,Be=ts(E,$,ae,re,te);Le.setMaterial(re,qe);let Ge=ae.index,Qe=1;if(re.wireframe===!0){if(Ge=ie.getWireframeAttribute(ae),Ge===void 0)return;Qe=2}const ot=ae.drawRange,yt=ae.attributes.position;let $e=ot.start*Qe,mt=(ot.start+ot.count)*Qe;ze!==null&&($e=Math.max($e,ze.start*Qe),mt=Math.min(mt,(ze.start+ze.count)*Qe)),Ge!==null?($e=Math.max($e,0),mt=Math.min(mt,Ge.count)):yt!=null&&($e=Math.max($e,0),mt=Math.min(mt,yt.count));const zt=mt-$e;if(zt<0||zt===1/0)return;Fe.setup(te,re,Be,ae,Ge);let Pt,xt=pe;if(Ge!==null&&(Pt=T.get(Ge),xt=ke,xt.setIndex(Pt)),te.isMesh)re.wireframe===!0?(Le.setLineWidth(re.wireframeLinewidth*Pe()),xt.setMode(k.LINES)):xt.setMode(k.TRIANGLES);else if(te.isLine){let Jt=re.linewidth;Jt===void 0&&(Jt=1),Le.setLineWidth(Jt*Pe()),te.isLineSegments?xt.setMode(k.LINES):te.isLineLoop?xt.setMode(k.LINE_LOOP):xt.setMode(k.LINE_STRIP)}else te.isPoints?xt.setMode(k.POINTS):te.isSprite&&xt.setMode(k.TRIANGLES);if(te.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))xt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Jt=te._multiDrawStarts,Je=te._multiDrawCounts,Qt=te._multiDrawCount,At=Ge?T.get(Ge).bytesPerElement:1,dn=Ve.get(re).currentProgram.getUniforms();for(let Ht=0;Ht<Qt;Ht++)dn.setValue(k,"_gl_DrawID",Ht),xt.render(Jt[Ht]/At,Je[Ht])}else if(te.isInstancedMesh)xt.renderInstances($e,zt,te.count);else if(ae.isInstancedBufferGeometry){const Jt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Je=Math.min(ae.instanceCount,Jt);xt.renderInstances($e,zt,Je)}else xt.render($e,zt)};function ii(E,$,ae,re){N!==null&&E.isNodeMaterial&&N.setObject(re,E),oe===!0&&me.setState(E,ae,!1),E.transparent===!0&&E.side===kn&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,_i(E,$,re),E.side=Wi,E.needsUpdate=!0,_i(E,$,re),E.side=kn):_i(E,$,re)}this.compile=function(E,$,ae=null){ae===null&&(ae=E),N!==null&&N.renderStart(E,$,ae),w=_e.get(ae),w.init($),S.push(w),ae.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),E!==ae&&E.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),we=this.localClippingEnabled,oe=me.init(this.clippingPlanes,we),oe===!0&&me.setGlobalState(this.clippingPlanes,$),N!==null&&ve.render(w.state.shadowsArray,ae,$);const re=new Set;return E.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const ze=te.material;if(ze)if(Array.isArray(ze))for(let qe=0;qe<ze.length;qe++){const Be=ze[qe];ii(Be,ae,$,te),re.add(Be)}else ii(ze,ae,$,te),re.add(ze)}),w=S.pop(),N!==null&&N.renderEnd(),re},this.compileAsync=function(E,$,ae=null){const re=this.compile(E,$,ae);return new Promise(te=>{function ze(){if(re.forEach(function(qe){const Ge=Ve.get(qe).currentProgram;(Ge===void 0||Ge.isReady())&&re.delete(qe)}),re.size===0){te(E);return}setTimeout(ze,10)}Ye.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Ii=null;function Zi(E){Ii&&Ii(E)}function Ji(){Tn.stop()}function fs(){Tn.start()}const Tn=new xf;Tn.setAnimationLoop(Zi),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(E){Ii=E,Ie.setAnimationLoop(E),E===null?Tn.stop():Tn.start()},Ie.addEventListener("sessionstart",Ji),Ie.addEventListener("sessionend",fs),this.render=function(E,$){if($!==void 0&&$.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,$);const ae=Ie.enabled===!0&&Ie.isPresenting===!0,re=C!==null&&(ee===null||ae)&&C.begin(A,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera($),$=Ie.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,$,ee),w=_e.get(E,S.length),w.init($),w.state.textureUnits=tt.getTextureUnits(),S.push(w),be.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Z.setFromArrayCamera($):W.setFromProjectionMatrix(be,jn,$.reversedDepth),we=this.localClippingEnabled,oe=me.init(this.clippingPlanes,we),b=Oe.get(E,M.length),b.init(),M.push(b),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){const qe=A.xr.getDepthSensingMesh();qe!==null&&mi(qe,$,-1/0,A.sortObjects)}mi(E,$,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(R,O),le=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,le&&F.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),oe===!0&&me.beginShadows();const te=w.state.shadowsArray;if(ve.render(te,E,$),oe===!0&&me.endShadows(),(re&&C.hasRenderPass())===!1){const qe=b.opaque,Be=b.transmissive;if(w.setupLights(),$.isArrayCamera){const Ge=$.cameras;if(Be.length>0)for(let Qe=0,ot=Ge.length;Qe<ot;Qe++){const yt=Ge[Qe];hn(qe,Be,E,yt)}le&&F.render(E);for(let Qe=0,ot=Ge.length;Qe<ot;Qe++){const yt=Ge[Qe];ji(b,E,yt,yt.viewport)}}else Be.length>0&&hn(qe,Be,E,$),le&&F.render(E),ji(b,E,$)}ee!==null&&J===0&&(tt.updateMultisampleRenderTarget(ee),tt.updateRenderTargetMipmap(ee)),re&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,$),Fe.resetDefaultState(),Q=-1,ne=null,S.pop(),S.length>0?(w=S[S.length-1],tt.setTextureUnits(w.state.textureUnits),oe===!0&&me.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,N!==null&&N.renderEnd()};function mi(E,$,ae,re){if(E.visible===!1)return;if(E.layers.test($.layers)){if(E.isGroup)ae=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update($);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const qe=$.isArrayCamera?Z:W;if(!E.frustumCulled||E.intersectsFrustum(qe)){re&&de.setFromMatrixPosition(E.matrixWorld).applyMatrix4(be);const Be=Re.update(E),Ge=E.material;Ge.visible&&b.push(E,Be,Ge,ae,de.z,null,$)}}else if(E.isMesh||E.isLine||E.isPoints){const qe=$.isArrayCamera?Z:W;if(!E.frustumCulled||E.intersectsFrustum(qe)){const Be=Re.update(E),Ge=E.material;if(re&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),de.copy(E.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),de.copy(Be.boundingSphere.center)),de.applyMatrix4(E.matrixWorld).applyMatrix4(be)),Array.isArray(Ge)){const Qe=Be.groups;for(let ot=0,yt=Qe.length;ot<yt;ot++){const $e=Qe[ot],mt=Ge[$e.materialIndex];mt&&mt.visible&&b.push(E,Be,mt,ae,de.z,$e,$)}}else Ge.visible&&b.push(E,Be,Ge,ae,de.z,null,$)}}}const ze=E.children;for(let qe=0,Be=ze.length;qe<Be;qe++)mi(ze[qe],$,ae,re)}function ji(E,$,ae,re){const{opaque:te,transmissive:ze,transparent:qe}=E;w.setupLightsView(ae),oe===!0&&me.setGlobalState(A.clippingPlanes,ae),re&&Le.viewport(ce.copy(re)),te.length>0&&Un(te,$,ae),ze.length>0&&Un(ze,$,ae),qe.length>0&&Un(qe,$,ae),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function hn(E,$,ae,re){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[re.id]===void 0){const $e=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[re.id]=new ui(1,1,{generateMipmaps:!0,type:$e?di:Nn,minFilter:Zn,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}const ze=w.state.transmissionRenderTarget[re.id],qe=re.viewport||ce;ze.setSize(qe.z*A.transmissionResolutionScale,qe.w*A.transmissionResolutionScale);const Be=A.getRenderTarget(),Ge=A.getActiveCubeFace(),Qe=A.getActiveMipmapLevel();A.setRenderTarget(ze),A.getClearColor(j),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),le&&F.render(ae);const ot=A.toneMapping;A.toneMapping=Ri;const yt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),w.setupLightsView(re),oe===!0&&me.setGlobalState(A.clippingPlanes,re),Un(E,ae,re),tt.updateMultisampleRenderTarget(ze),tt.updateRenderTargetMipmap(ze),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let mt=0,zt=$.length;mt<zt;mt++){const Pt=$[mt],{object:xt,geometry:Jt,material:Je,group:Qt}=Pt;if(Je.side===kn&&xt.layers.test(re.layers)){const At=Je.side;Je.side=En,Je.needsUpdate=!0,ps(xt,ae,re,Jt,Je,Qt),Je.side=At,Je.needsUpdate=!0,$e=!0}}$e===!0&&(tt.updateMultisampleRenderTarget(ze),tt.updateRenderTargetMipmap(ze))}A.setRenderTarget(Be,Ge,Qe),A.setClearColor(j,he),yt!==void 0&&(re.viewport=yt),A.toneMapping=ot}function Un(E,$,ae){const re=$.isScene===!0?$.overrideMaterial:null;for(let te=0,ze=E.length;te<ze;te++){const qe=E[te],{object:Be,geometry:Ge,group:Qe}=qe;let ot=qe.material;ot.allowOverride===!0&&re!==null&&(ot=re),Be.layers.test(ae.layers)&&ps(Be,$,ae,Ge,ot,Qe)}}function ps(E,$,ae,re,te,ze){N!==null&&te.isNodeMaterial&&N.setObject(E,te),E.onBeforeRender(A,$,ae,re,te,ze),E.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),te.onBeforeRender(A,$,ae,re,E,ze),te.transparent===!0&&te.side===kn&&te.forceSinglePass===!1?(te.side=En,te.needsUpdate=!0,A.renderBufferDirect(ae,$,re,te,E,ze),te.side=Wi,te.needsUpdate=!0,A.renderBufferDirect(ae,$,re,te,E,ze),te.side=kn):A.renderBufferDirect(ae,$,re,te,E,ze),E.onAfterRender(A,$,ae,re,te,ze)}function gi(E){let $=0;for(const ae of E)ae.texture!==null&&$++;return $}function _i(E,$,ae){$.isScene!==!0&&($=xe);const re=Ve.get(E),te=w.state.lights,ze=w.state.shadowsArray,qe=te.state.version,Be=ye.getParameters(E,te.state,ze,$,ae,w.state.lightProbeGridArray),Ge=ye.getProgramCacheKey(Be);let Qe=re.programs;re.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?$.environment:null,re.fog=$.fog;const ot=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;re.envMap=P.get(E.envMap||re.environment,ot),re.envMapRotation=re.environment!==null&&E.envMap===null?$.environmentRotation:E.envMapRotation,Qe===void 0&&(E.addEventListener("dispose",pt),Qe=new Map,re.programs=Qe,re.programVariants=new Map);let yt=Qe.get(Ge);if(yt!==void 0){if(re.currentProgram===yt&&re.lightsStateVersion===qe)return es(E,Be),yt}else Be.uniforms=ye.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,ae,Be),E.onBeforeCompile(Be,A),yt=ye.acquireProgram(Be,Ge),Qe.set(Ge,yt),re.uniforms=Be.uniforms;const $e=re.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&($e.clippingPlanes=me.uniform),es(E,Be),re.needsLights=gs(E),re.lightsStateVersion=qe,re.needsLights&&($e.ambientLightColor.value=te.state.ambient,$e.lightProbe.value=te.state.probe,$e.sunLights.value=te.state.sun,$e.sunLightShadows.value=te.state.sunShadow,$e.directionalLights.value=te.state.directional,$e.directionalLightShadows.value=te.state.directionalShadow,$e.spotLights.value=te.state.spot,$e.spotLightShadows.value=te.state.spotShadow,$e.rectAreaLights.value=te.state.rectArea,$e.ltc_1.value=te.state.rectAreaLTC1,$e.ltc_2.value=te.state.rectAreaLTC2,$e.pointLights.value=te.state.point,$e.pointLightShadows.value=te.state.pointShadow,$e.hemisphereLights.value=te.state.hemi,$e.sunShadowMatrix.value=te.state.sunShadowMatrix,$e.sunShadowCascade.value=te.state.sunShadowCascade,$e.directionalShadowMatrix.value=te.state.directionalShadowMatrix,$e.spotLightMatrix.value=te.state.spotLightMatrix,$e.spotLightMap.value=te.state.spotLightMap,$e.pointShadowMatrix.value=te.state.pointShadowMatrix),re.numLightProbeGrids=gi(w.state.lightProbeGridArray),re.currentProgram=yt,re.uniformsList=null,yt}function ms(E,$,ae,re,te){const ze=Ve.get(E),qe=ze.currentProgram.id+","+re+","+te;let Be=ze.programVariants.get(qe);return Be===void 0?(Be=_i(E,$,ae),ze.programVariants.set(qe,Be)):(ze.currentProgram=Be,ze.uniformsList=null,ze.outputColorSpace=re,ze.toneMapping=te),Be}function Qi(E){if(E.uniformsList===null){const $=E.currentProgram.getUniforms();E.uniformsList=Zo.seqWithValue($.seq,E.uniforms)}return E.uniformsList}function es(E,$){const ae=Ve.get(E);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function ts(E,$,ae,re,te){$.isScene!==!0&&($=xe),tt.resetTextureUnits();const ze=$.fog,qe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?$.environment:null,Be=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ct.workingColorSpace,Ge=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Qe=P.get(re.envMap||qe,Ge),ot=re.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,yt=!!ae.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),$e=!!ae.morphAttributes.position,mt=!!ae.morphAttributes.normal,zt=!!ae.morphAttributes.color;let Pt=Ri;re.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Pt=A.toneMapping);const xt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Jt=xt!==void 0?xt.length:0,Je=Ve.get(re),Qt=w.state.lights;if(oe===!0&&(we===!0||E!==ne)){const St=E===ne&&re.id===Q;me.setState(re,E,St)}let At=!1,dn=!1;re.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Qt.state.version||te.isBatchedMesh&&Je.batching===!1||!te.isBatchedMesh&&Je.batching===!0||te.isBatchedMesh&&Je.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Je.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Je.instancing===!1||!te.isInstancedMesh&&Je.instancing===!0||te.isSkinnedMesh&&Je.skinning===!1||!te.isSkinnedMesh&&Je.skinning===!0||te.isInstancedMesh&&Je.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Je.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Je.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Je.instancingMorph===!1&&te.morphTexture!==null||Je.envMap!==Qe||re.fog===!0&&Je.fog!==ze||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==me.numPlanes||Je.numIntersection!==me.numIntersection)||Je.vertexAlphas!==ot||Je.vertexTangents!==yt||Je.morphTargets!==$e||Je.morphNormals!==mt||Je.morphColors!==zt||Je.morphTargetsCount!==Jt||Je.numLightProbeGrids!==gi(w.state.lightProbeGridArray)?At=!0:(Je.outputColorSpace!==Be||Je.toneMapping!==Pt)&&(dn=!0):(At=!0,Je.__version=re.version);let Ht=Je.currentProgram;(At===!0||dn===!0)&&(Ht=dn===!0?ms(re,$,te,Be,Pt):_i(re,$,te),N&&re.isNodeMaterial&&N.onUpdateProgram(re,Ht,Je));let An=!1,Te=!1,Ze=!1;const nt=Ht.getUniforms(),ht=Je.uniforms;if(Le.useProgram(Ht.program)&&(An=!0,Te=!0,Ze=!0),re.id!==Q&&(Q=re.id,Te=!0),An||ne!==E){Le.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),nt.setValue(k,"projectionMatrix",E.projectionMatrix),nt.setValue(k,"viewMatrix",E.matrixWorldInverse);const at=nt.map.cameraPosition;at!==void 0&&at.setValue(k,V.setFromMatrixPosition(E.matrixWorld)),rt.logarithmicDepthBuffer&&nt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&nt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),ne!==E&&(ne=E,Te=!0,Ze=!0)}if(Je.needsLights&&(Qt.state.sunShadowMap.length>0&&nt.setValue(k,"sunShadowMap",Qt.state.sunShadowMap,tt),Qt.state.directionalShadowMap.length>0&&nt.setValue(k,"directionalShadowMap",Qt.state.directionalShadowMap,tt),Qt.state.spotShadowMap.length>0&&nt.setValue(k,"spotShadowMap",Qt.state.spotShadowMap,tt),Qt.state.pointShadowMap.length>0&&nt.setValue(k,"pointShadowMap",Qt.state.pointShadowMap,tt)),te.isSkinnedMesh){nt.setOptional(k,te,"bindMatrix"),nt.setOptional(k,te,"bindMatrixInverse");const St=te.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),nt.setValue(k,"boneTexture",St.boneTexture,tt))}te.isBatchedMesh&&(nt.setOptional(k,te,"batchingTexture"),nt.setValue(k,"batchingTexture",te._matricesTexture,tt),nt.setOptional(k,te,"batchingIdTexture"),nt.setValue(k,"batchingIdTexture",te._indirectTexture,tt),nt.setOptional(k,te,"batchingColorTexture"),te._colorsTexture!==null&&nt.setValue(k,"batchingColorTexture",te._colorsTexture,tt));const Nt=ae.morphAttributes;if((Nt.position!==void 0||Nt.normal!==void 0||Nt.color!==void 0)&&Me.update(te,ae,Ht),(Te||Je.receiveShadow!==te.receiveShadow)&&(Je.receiveShadow=te.receiveShadow,nt.setValue(k,"receiveShadow",te.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&$.environment!==null&&(ht.envMapIntensity.value=$.environmentIntensity),ht.dfgLUT!==void 0&&(ht.dfgLUT.value=HM()),Te){if(nt.setValue(k,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&xi(ht,Ze),ze&&re.fog===!0&&Ue.refreshFogUniforms(ht,ze),Ue.refreshMaterialUniforms(ht,re,G,X,w.state.transmissionRenderTarget[E.id]),Je.needsLights&&Je.numLightProbeGrids>0){const St=_;let at=0;for(const Vt of w.state.lightProbeGridArray)Vt.texture!==null&&(St.textures[at]=Vt.texture,St.min[at]=Vt.boundingBox.min,St.max[at]=Vt.boundingBox.max,St.resolution[at]=Vt.resolution,at++);for(const Vt in St)St[Vt].length=at;ht.probesSH.value=St.textures,ht.probesMin.value=St.min,ht.probesMax.value=St.max,ht.probesResolution.value=St.resolution}Zo.upload(k,Qi(Je),ht,tt)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Zo.upload(k,Qi(Je),ht,tt),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&nt.setValue(k,"center",te.center),nt.setValue(k,"modelViewMatrix",te.modelViewMatrix),nt.setValue(k,"normalMatrix",te.normalMatrix),nt.setValue(k,"modelMatrix",te.matrixWorld),re.uniformsGroups!==void 0){const St=re.uniformsGroups;for(let at=0,Vt=St.length;at<Vt;at++){const pn=St[at];et.update(pn,Ht),et.bind(pn,Ht)}}return Ht}function xi(E,$){E.ambientLightColor.needsUpdate=$,E.lightProbe.needsUpdate=$,E.sunLights.needsUpdate=$,E.sunLightShadows.needsUpdate=$,E.directionalLights.needsUpdate=$,E.directionalLightShadows.needsUpdate=$,E.pointLights.needsUpdate=$,E.pointLightShadows.needsUpdate=$,E.spotLights.needsUpdate=$,E.spotLightShadows.needsUpdate=$,E.rectAreaLights.needsUpdate=$,E.hemisphereLights.needsUpdate=$}function gs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,$,ae){const re=Ve.get(E);re.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ve.get(E.texture).__webglTexture=$,Ve.get(E.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ae,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,$){const ae=Ve.get(E);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(E,$=0,ae=0){ee=E,Y=$,J=ae;let re=null,te=!1,ze=!1;if(E){const Be=Ve.get(E);if(Be.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(k.FRAMEBUFFER,Be.__webglFramebuffer),ce.copy(E.viewport),ue.copy(E.scissor),fe=E.scissorTest,Le.viewport(ce),Le.scissor(ue),Le.setScissorTest(fe),Q=-1;return}else if(Be.__webglFramebuffer===void 0)tt.setupRenderTarget(E);else if(Be.__hasExternalTextures)tt.rebindTextures(E,Ve.get(E.texture).__webglTexture,Ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ot=E.depthTexture;if(Be.__boundDepthTexture!==ot){if(ot!==null&&Ve.has(ot)&&(E.width!==ot.image.width||E.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(E)}}const Ge=E.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ze=!0);const Qe=Ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qe[$])?re=Qe[$][ae]:re=Qe[$],te=!0):E.samples>0&&tt.useMultisampledRTT(E)===!1?re=Ve.get(E).__webglMultisampledFramebuffer:Array.isArray(Qe)?re=Qe[ae]:re=Qe,ce.copy(E.viewport),ue.copy(E.scissor),fe=E.scissorTest}else ce.copy(I).multiplyScalar(G).floor(),ue.copy(K).multiplyScalar(G).floor(),fe=se;if(ae!==0&&(re=H),Le.bindFramebuffer(k.FRAMEBUFFER,re)&&Le.drawBuffers(E,re),Le.viewport(ce),Le.scissor(ue),Le.setScissorTest(fe),te){const Be=Ve.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,Be.__webglTexture,ae)}else if(ze){const Be=$;for(let Ge=0;Ge<E.textures.length;Ge++){const Qe=Ve.get(E.textures[Ge]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ge,Qe.__webglTexture,ae,Be)}}else if(E!==null&&ae!==0){const Be=Ve.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Be.__webglTexture,ae)}Q=-1};function ns(E){const $=Ve.get(E);return($.__readFormat!==E.format||$.__readType!==E.type)&&($.__readFormat=E.format,$.__readType=E.type,$.__formatReadable=rt.textureFormatReadable(E.format),$.__typeReadable=rt.textureTypeReadable(E.type)),$}this.readRenderTargetPixels=function(E,$,ae,re,te,ze,qe,Be=0){if(!(E&&E.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Le.bindFramebuffer(k.FRAMEBUFFER,Ge);try{const Qe=E.textures[Be],ot=Qe.format,yt=Qe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Be);const $e=ns(Qe);if($e.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=E.width-re&&ae>=0&&ae<=E.height-te&&k.readPixels($,ae,re,te,Ce.convert(ot),Ce.convert(yt),ze)}finally{const Qe=ee!==null?Ve.get(ee).__webglFramebuffer:null;Le.bindFramebuffer(k.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(E,$,ae,re,te,ze,qe,Be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if($>=0&&$<=E.width-re&&ae>=0&&ae<=E.height-te){Le.bindFramebuffer(k.FRAMEBUFFER,Ge);const Qe=E.textures[Be],ot=Qe.format,yt=Qe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Be);const $e=ns(Qe);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.bufferData(k.PIXEL_PACK_BUFFER,ze.byteLength,k.STREAM_READ),k.readPixels($,ae,re,te,Ce.convert(ot),Ce.convert(yt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const zt=ee!==null?Ve.get(ee).__webglFramebuffer:null;Le.bindFramebuffer(k.FRAMEBUFFER,zt);const Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Fp(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ze),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(mt),k.deleteSync(Pt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,$=null,ae=0){const re=Math.pow(2,-ae),te=Math.floor(E.image.width*re),ze=Math.floor(E.image.height*re),qe=$!==null?$.x:0,Be=$!==null?$.y:0;tt.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,ae,0,0,qe,Be,te,ze),Le.unbindTexture()},this.copyTextureToTexture=function(E,$,ae=null,re=null,te=0,ze=0){let qe,Be,Ge,Qe,ot,yt,$e,mt,zt;const Pt=E.isCompressedTexture?E.mipmaps[ze]:E.image;if(ae!==null)qe=ae.max.x-ae.min.x,Be=ae.max.y-ae.min.y,Ge=ae.isBox3?ae.max.z-ae.min.z:1,Qe=ae.min.x,ot=ae.min.y,yt=ae.isBox3?ae.min.z:0;else{const nt=Math.pow(2,-te);qe=Math.floor(Pt.width*nt),Be=Math.floor(Pt.height*nt),E.isDataArrayTexture?Ge=Pt.depth:E.isData3DTexture?Ge=Math.floor(Pt.depth*nt):Ge=1,Qe=0,ot=0,yt=0}re!==null?($e=re.x,mt=re.y,zt=re.z):($e=0,mt=0,zt=0);const xt=Ce.convert($.format),Jt=Ce.convert($.type);let Je;$.isData3DTexture?(tt.setTexture3D($,0),Je=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(tt.setTexture2DArray($,0),Je=k.TEXTURE_2D_ARRAY):(tt.setTexture2D($,0),Je=k.TEXTURE_2D),Le.activeTexture(k.TEXTURE0),Le.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),Le.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Le.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);const Qt=Le.getParameter(k.UNPACK_ROW_LENGTH),At=Le.getParameter(k.UNPACK_IMAGE_HEIGHT),dn=Le.getParameter(k.UNPACK_SKIP_PIXELS),Ht=Le.getParameter(k.UNPACK_SKIP_ROWS),An=Le.getParameter(k.UNPACK_SKIP_IMAGES);Le.pixelStorei(k.UNPACK_ROW_LENGTH,Pt.width),Le.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt.height),Le.pixelStorei(k.UNPACK_SKIP_PIXELS,Qe),Le.pixelStorei(k.UNPACK_SKIP_ROWS,ot),Le.pixelStorei(k.UNPACK_SKIP_IMAGES,yt);const Te=E.isDataArrayTexture||E.isData3DTexture,Ze=$.isDataArrayTexture||$.isData3DTexture;if(E.isDepthTexture){const nt=Ve.get(E),ht=Ve.get($),Nt=Ve.get(nt.__renderTarget),St=Ve.get(ht.__renderTarget);Le.bindFramebuffer(k.READ_FRAMEBUFFER,Nt.__webglFramebuffer),Le.bindFramebuffer(k.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let at=0;at<Ge;at++)Te&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ve.get(E).__webglTexture,te,yt+at),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ve.get($).__webglTexture,ze,zt+at)),k.blitFramebuffer(Qe,ot,Qe+qe,ot+Be,$e,mt,$e+qe,mt+Be,k.DEPTH_BUFFER_BIT,k.NEAREST);Le.bindFramebuffer(k.READ_FRAMEBUFFER,null),Le.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(te!==0||E.isRenderTargetTexture||Ve.has(E)){const nt=Ve.get(E),ht=Ve.get($);Le.bindFramebuffer(k.READ_FRAMEBUFFER,U),Le.bindFramebuffer(k.DRAW_FRAMEBUFFER,q);for(let Nt=0;Nt<Ge;Nt++)Te?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.__webglTexture,te,yt+Nt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,nt.__webglTexture,te),Ze?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ht.__webglTexture,ze,zt+Nt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ht.__webglTexture,ze),te!==0?k.blitFramebuffer(Qe,ot,Qe+qe,ot+Be,$e,mt,$e+qe,mt+Be,k.COLOR_BUFFER_BIT,k.NEAREST):Ze?k.copyTexSubImage3D(Je,ze,$e,mt,zt+Nt,Qe,ot,qe,Be):k.copyTexSubImage2D(Je,ze,$e,mt,Qe,ot,qe,Be);Le.bindFramebuffer(k.READ_FRAMEBUFFER,null),Le.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ze?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Je,ze,$e,mt,zt,qe,Be,Ge,xt,Jt,Pt.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D(Je,ze,$e,mt,zt,qe,Be,Ge,xt,Pt.data):k.texSubImage3D(Je,ze,$e,mt,zt,qe,Be,Ge,xt,Jt,Pt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ze,$e,mt,qe,Be,xt,Jt,Pt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ze,$e,mt,Pt.width,Pt.height,xt,Pt.data):k.texSubImage2D(k.TEXTURE_2D,ze,$e,mt,qe,Be,xt,Jt,Pt);Le.pixelStorei(k.UNPACK_ROW_LENGTH,Qt),Le.pixelStorei(k.UNPACK_IMAGE_HEIGHT,At),Le.pixelStorei(k.UNPACK_SKIP_PIXELS,dn),Le.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),Le.pixelStorei(k.UNPACK_SKIP_IMAGES,An),ze===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&k.generateMipmap(Je),Le.unbindTexture()},this.initRenderTarget=function(E){Ve.get(E).__webglFramebuffer===void 0&&tt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?tt.setTextureCube(E,0):E.isData3DTexture?tt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?tt.setTexture2DArray(E,0):tt.setTexture2D(E,0),Le.unbindTexture()},this.resetState=function(){Y=0,J=0,ee=null,Le.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}function Ea(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new qt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<s.length;++u){const h=s[u];let p=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0;const h=[];for(let p=0;p<s.length;++p){const f=s[p].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=s[p].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Vh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<h;++p){const f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][p]);const g=Vh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function Vh(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new un(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let p=0,f=u.count;p<f;p++)for(let g=0;g<t;g++){const x=u.getComponent(p,g);a.setComponent(p+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Wh(s,e){if(e===wp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===_l||e===Od){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===_l)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Cf(s){const e=new Map,t=new Map,n=s.clone();return Pf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Pf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Pf(s.children[n],e.children[n],t)}class Lf extends or{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new YM(t)}),this.register(function(t){return new $M(t)}),this.register(function(t){return new KM(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new JM(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new QM(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new qM(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new ZM(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new WM(t)}),this.register(function(t){return new Xh(t,Rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xh(t,Rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ay(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Br.extractUrlBase(e);o=Br.resolveURL(l,this.path)}else o=Br.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new gf(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===If){try{o[Rt.KHR_BINARY_GLTF]=new cy(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new yy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],p=r.extensionsRequired||[];switch(h){case Rt.KHR_MATERIALS_UNLIT:o[h]=new XM;break;case Rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new ly(r,this.dracoLoader);break;case Rt.KHR_TEXTURE_TRANSFORM:o[h]=new uy;break;case Rt.KHR_MESH_QUANTIZATION:o[h]=new hy;break;default:p.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function VM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Zt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class WM{constructor(e){this.parser=e,this.name=Rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Xe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Dn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Sl(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Im(u),l.distance=h;break;case"spot":l=new Pm(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),oi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class XM{constructor(){this.name=Rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Gn}extendParams(e,t,n){const i=[];e.color=new Xe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(i)}}class qM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class YM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(r,r)}return Promise.all(i)}}class $M{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class KM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class ZM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class JM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class jM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class QM{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(r[0],r[1],r[2],Dn),Promise.all(i)}}class ey{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class ty{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(r[0],r[1],r[2],Dn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(i)}}class ny{constructor(e){this.parser=e,this.name=Rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class iy{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?qn:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class sy{constructor(e){this.parser=e,this.name=Rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class ry{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class oy{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Xh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,p=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,p,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,p,i.mode,i.filter),f})})}else return null}}class ay{constructor(e){this.name=Rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Bn.TRIANGLES&&l.mode!==Bn.TRIANGLE_STRIP&&l.mode!==Bn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],p=l[0].count,f=[];for(const g of h){const x=new gt,d=new L,m=new ln,v=new L(1,1,1),y=new fn(g.geometry,g.material,p);for(let b=0;b<p;b++)c.TRANSLATION&&d.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,b),c.SCALE&&v.fromBufferAttribute(c.SCALE,b),y.setMatrixAt(b,x.compose(d,m,v));let _=null;for(const b in c)if(b==="_COLOR_0"){const w=c[b];y.instanceColor=new aa(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(_===null){const M=y.geometry;_=new qt,_.name=M.name;for(const S in M.attributes)_.setAttribute(S,M.attributes[S]);for(const S in M.morphAttributes)_.morphAttributes[S]=M.morphAttributes[S];M.index!==null&&_.setIndex(M.index),_.morphTargetsRelative=M.morphTargetsRelative;for(const S of M.groups)_.addGroup(S.start,S.count,S.materialIndex);M.boundingBox!==null&&(_.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(_.boundingSphere=M.boundingSphere.clone()),_.drawRange.start=M.drawRange.start,_.drawRange.count=M.drawRange.count,_.userData=Object.assign({},M.userData),y.geometry=_}const w=c[b];_.setAttribute(b,new aa(w.array,w.itemSize,w.normalized))}It.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const If="glTF",wr=12,qh={JSON:1313821514,BIN:5130562};class cy{constructor(e){this.name=Rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==If)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-wr,r=new DataView(e,wr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===qh.JSON){const l=new Uint8Array(e,wr+o,a);this.content=n.decode(l)}else if(c===qh.BIN){const l=wr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ly{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=El[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=El[u]||u.toLowerCase();if(o[u]!==void 0){const p=n.accessors[e.attributes[u]],f=$s[p.componentType];l[h]=f.name,c[h]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,p){i.decodeDracoFile(u,function(f){for(const g in f.attributes){const x=f.attributes[g],d=c[g];d!==void 0&&(x.normalized=d)}h(f)},a,l,Dn,p)})})}}class uy{constructor(){this.name=Rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class hy{constructor(){this.name=Rt.KHR_MESH_QUANTIZATION}}class Nf extends ir{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,p=h*h,f=p*h,g=e*l,x=g-l,d=-2*f+3*p,m=f-p,v=1-d,y=m-p+h;for(let _=0;_!==a;_++){const b=o[x+_+a],w=o[x+_+c]*u,M=o[g+_+a],S=o[g+_]*u;r[_]=v*b+y*w+d*M+m*S}return r}}const dy=new ln;class fy extends Nf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return dy.fromArray(r).normalize().toArray(r),r}}const Bn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yh={9728:tn,9729:cn,9984:Cd,9985:Xo,9986:Rr,9987:Zn},$h={33071:ci,33648:ea,10497:ei},fc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},El={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},py={CUBICSPLINE:void 0,LINEAR:Wr,STEP:Vr},pc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function my(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wi})),s.DefaultMaterial}function as(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const p=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(p)}if(i){const p=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(p)}if(r){const p=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(p)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],p=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=p),s.morphTargetsRelative=!0,s})}function _y(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xy(s){let e;const t=s.extensions&&s.extensions[Rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mc(t.attributes):e=s.indices+":"+mc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+mc(s.targets[n]);return e}function mc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Al(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const My=new gt;class yy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new VM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Am(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Dm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return as(r,a,i),oi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Rt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Br.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=fc[i.type],a=$s[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new un(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=fc[i.type],l=$s[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,p=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,d;if(f&&f!==h){const m=Math.floor(p/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let y=t.cache.get(v);y||(x=new l(a,m*f,i.count*f/u),y=new $d(x,f/u),t.cache.add(v,y)),d=new Yr(y,c,p%f/u,g)}else a===null?x=new l(i.count*c):x=new l(a,p,i.count*c),d=new un(x,c,g);if(i.sparse!==void 0){const m=fc.SCALAR,v=$s[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,b=new v(o[1],y,i.sparse.count*m),w=new l(o[2],_,i.sparse.count*c);a!==null&&(d=new un(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let M=0,S=b.length;M<S;M++){const C=b[M];if(d.setX(C,w[M*c]),c>=2&&d.setY(C,w[M*c+1]),c>=3&&d.setZ(C,w[M*c+2]),c>=4&&d.setW(C,w[M*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=g}return d})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const p=(r.samplers||{})[o.sampler]||{};return u.magFilter=Yh[p.magFilter]||cn,u.minFilter=Yh[p.minFilter]||Zn,u.wrapS=$h[p.wrapS]||ei,u.wrapT=$h[p.wrapT]||ei,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==cn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(p=>p.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(p){return new Promise(function(f,g){t.parse(p,f,g)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(p){l=!0;const f=new Blob([p],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(p){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(d){const m=new nn(d);m.needsUpdate=!0,f(m)}),t.load(Br.resolveURL(p,r.path),x,void 0,g)})})}const h=u.then(function(p){return l===!0&&a.revokeObjectURL(c),oi(p,o),p.userData.mimeType=o.mimeType||vy(o.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),p});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Rt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Qd,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new jd,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Xt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Rt.KHR_MATERIALS_UNLIT]){const h=i[Rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const p=h.baseColorFactor;a.color.setRGB(p[0],p[1],p[2],Dn),a.opacity=p[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Ot)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=kn);const u=r.alphaMode||pc.OPAQUE;if(u===pc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===pc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Gn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Gn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Gn){const h=r.emissiveFactor;a.emissive=new Xe().setRGB(h[0],h[1],h[2],Dn)}return r.emissiveTexture!==void 0&&o!==Gn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),oi(h,r),t.associations.set(h,{materials:e}),r.extensions&&as(i,h,r),h})}createUniqueName(e){const t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Kh(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=xy(l),h=i[u];if(h)o.push(h.promise);else{let p;l.extensions&&l.extensions[Rt.KHR_DRACO_MESH_COMPRESSION]?p=r(l):p=Kh(new qt,l,t),l.mode===Bn.TRIANGLE_STRIP?p=p.then(f=>Wh(f,Od)):l.mode===Bn.TRIANGLE_FAN&&(p=p.then(f=>Wh(f,_l))),i[u]={primitive:l,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?my(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const x=u[f],d=o[f];let m;const v=l[f];if(d.mode===Bn.TRIANGLES||d.mode===Bn.TRIANGLE_STRIP||d.mode===Bn.TRIANGLE_FAN||d.mode===void 0){const y=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&_?new Jd(x,v):new Lt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(d.mode===Bn.LINES)m=new T0(x,v);else if(d.mode===Bn.LINE_STRIP)m=new Ql(x,v);else if(d.mode===Bn.LINE_LOOP)m=new E0(x,v);else if(d.mode===Bn.POINTS)m=new A0(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(m.geometry.morphAttributes).length>0&&_y(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),oi(m,r),d.extensions&&as(i,m,d),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&as(i,h[0],r),h[0];const p=new bt;r.extensions&&as(i,p,r),t.associations.set(p,{meshes:e});for(let f=0,g=h.length;f<g;f++)p.add(h[f]);return p})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Sn(Mt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ou(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const p=new gt;r!==null&&p.fromArray(r.array,l*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jl(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,p=i.channels.length;h<p;h++){const f=i.channels[h],g=i.samplers[f.sampler],x=f.target,d=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",d)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const p=h[0],f=h[1],g=h[2],x=h[3],d=h[4],m=[];for(let y=0,_=p.length;y<_;y++){const b=p[y],w=f[y],M=g[y],S=x[y],C=d[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const A=n._createAnimationTracks(b,w,M,S,C);if(A)for(let D=0;D<A.length;D++)m.push(A[D])}const v=new yl(r,void 0,m);return oi(v,i),v})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],p=l[2];p!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(p,My)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){const f=u.userData.pivot,g=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Kl:l.length>1?u=new bt:l.length===1?u=l[0]:u=new It,u!==l[0])for(let h=0,p=l.length;h<p;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),oi(u,r),r.extensions&&as(n,u,r),r.matrix!==void 0){const h=new gt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new bt;n.name&&(r.name=i.createUniqueName(n.name)),oi(r,n),n.extensions&&as(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){const p=c[u];p.parent!==null?r.add(Cf(p)):r.add(p)}const l=u=>{const h=new Map;for(const[p,f]of i.associations)(p instanceof Vn||p instanceof nn)&&h.set(p,f);return u.traverse(p=>{const f=i.associations.get(p);f!=null&&h.set(p,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Bi[r.path]===Bi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Bi[r.path]){case Bi.weights:u=jr;break;case Bi.rotation:u=Qr;break;case Bi.translation:case Bi.scale:u=da;break;default:switch(n.itemSize){case 1:u=jr;break;case 2:case 3:default:u=da;break}break}const h=i.interpolation!==void 0?py[i.interpolation]:Wr,p=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){const x=new u(c[f]+"."+Bi[r.path],t.array,p,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Al(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Qr?fy:Nf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Sy(s,e,t){const n=e.attributes,i=new Wn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){const u=Al($s[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new L,c=new L;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const p=t.json.accessors[h.POSITION],f=p.min,g=p.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),p.normalized){const x=Al($s[p.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new fi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Kh(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=El[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ct.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),oi(s,e),Sy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?gy(s,e.targets,t):s})}const Dt=512,gc=Math.PI*2;function by(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}function _c(s,e){const t=Float32Array.from({length:s*s},()=>e()*2-1);return(n,i)=>{const r=n*s,o=i*s,a=Math.floor(r),c=Math.floor(o),l=r-a,u=o-c,h=l*l*(3-2*l),p=u*u*(3-2*u),f=c*s,g=(c+1)%s*s,x=(a+1)%s;return Mt.lerp(Mt.lerp(t[f+a],t[f+x],h),Mt.lerp(t[g+a],t[g+x],h),p)}}function Zh(){const s=document.createElement("canvas");s.width=Dt,s.height=Dt;const e=s.getContext("2d");if(!e)throw new Error("Clay surfaces need Canvas 2D.");return{canvas:s,context:e,image:e.createImageData(Dt,Dt)}}function Jh(s){const e=new Xn(s);return e.wrapS=e.wrapT=ei,e.anisotropy=4,e}function Df(){const s=by(248097),e=_c(9,s),t=_c(27,s),n=_c(92,s),i=new Float32Array(Dt*Dt);for(let l=0;l<Dt;l++)for(let u=0;u<Dt;u++){const h=u/Dt,p=l/Dt;i[l*Dt+u]=.63*e(h,p)+.15*t(h,p)+.032*n(h,p)}const r=(l,u,h,p,f)=>{const g=Math.sin(p),x=Math.cos(p);for(let d=-h;d<=h;d++)for(let m=-h;m<=h;m++){const v=(l+m+Dt)%Dt+(u+d+Dt)%Dt*Dt;i[v]+=f(m*x+d*g,-m*g+d*x)}};for(const[l,u,h,p]of[[125,172,-.46,1],[388,397,.81,.77]])r(l,u,81,h,(f,g)=>{const x=f/(52*p),d=g/(69*p),m=Math.max(0,1-x*x-d*d),v=Math.hypot(x+.27,d*.87+.48),y=Math.cos(v*gc*9+Math.sin(d*6+x)*.61),_=.55+.45*Math.sin(x*12+d*6+Math.cos(d*7));return m*m*(-.36+.18*y*_)});for(let l=0;l<34;l++){const u=7+s()*28,h=.1+s()*.19;r(Math.floor(s()*Dt),Math.floor(s()*Dt),Math.ceil(u+8),s()*gc,(p,f)=>{const g=Math.max(0,1-(p/u)**2),x=f-Math.sin(p/u*2.1)*4;return g**2*h*(-Math.exp(-x*x*.28)+.46*Math.exp(-((x-3)**2)*.21))})}for(let l=0;l<140;l++){const u=1.5+s()*5,h=.034+s()*.15;r(Math.floor(s()*Dt),Math.floor(s()*Dt),Math.ceil(u*2),s()*gc,(p,f)=>-h*Math.exp(-(p*p+f*f*1.6)/(u*u)))}const o=Zh(),a=Zh(),c=(l,u)=>i[(l+Dt)%Dt+(u+Dt)%Dt*Dt];for(let l=0;l<Dt;l++)for(let u=0;u<Dt;u++){const h=(l*Dt+u)*4,p=(c(u-1,l)-c(u+1,l))*2.45,f=(c(u,l+1)-c(u,l-1))*2.45,g=Math.hypot(p,f,1);o.image.data[h]=128+127*p/g,o.image.data[h+1]=128+127*f/g,o.image.data[h+2]=128+127/g,o.image.data[h+3]=255;const x=221+37*c(u,l)+13*t(u/Dt,l/Dt);a.image.data[h]=a.image.data[h+1]=a.image.data[h+2]=x,a.image.data[h+3]=255}return o.context.putImageData(o.image,0,0),a.context.putImageData(a.image,0,0),{normalMap:Jh(o.canvas),roughnessMap:Jh(a.canvas)}}const wy=""+new URL("Workbench_Continuous-PXsDK_iy.glb",import.meta.url).href,Tr=new L;function On(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Tr.copy(e),Tr[n]=0,Tr.normalize();const l=.5*o/(o+a),u=1-Tr.angleTo(s)/c;return Math.sign(Tr[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Aa extends tr{constructor(e=1,t=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,x=new L,d=.5/o;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[v+0]=On(x,l,"z","y",r,n),f[v+1]=1-On(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-On(x,l,"z","y",r,n),f[v+1]=1-On(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-On(x,l,"x","z",r,e),f[v+1]=On(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-On(x,l,"x","z",r,e),f[v+1]=1-On(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-On(x,l,"x","y",r,e),f[v+1]=1-On(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=On(x,l,"x","y",r,e),f[v+1]=1-On(x,l,"y","x",r,t);break}}static fromJSON(e){return new Aa(e.width,e.height,e.depth,e.segments,e.radius)}}function Ty(s,e){const t=(B,X=.7,G=0)=>new Xt({color:B,roughness:X,metalness:G}),n=t("#3d5148",.76),i=t("#22342f",.64),r=t("#293e36"),o=t("#d4c6a8",.77),a=t("#829676"),c=t("#b56c4a"),l=t("#bcbac0",.31,.62),u=t("#797a78",.45,.42),h=t("#a16b3f",.68);h.map=e,h.color.set("#e2bf91");const p=t("#ae824d",.74);p.map=e;const f=new bt;f.name="Full-scale studio props",s.add(f);const g=new Ei(new L(0,1,0),5.585),x=new Sn(32.8,16/9,.1,200);x.position.set(-4.9,21.4,23.8),x.lookAt(-4.9,-3.7,1.3),x.updateMatrixWorld(!0);function d(B,X,G,R){const O=new bt;O.name=B,f.add(O);const I=new lu;return I.setFromCamera(new Ae(2*X-1,1-2*G),x),I.ray.intersectPlane(g,O.position),O.rotation.y=R,O}function m(B,X,G,R=0,O=0,I=0){const K=new Lt(X,G);return K.position.set(R,O,I),K.castShadow=!0,K.receiveShadow=!0,B.add(K),K}function v(B,X,G,R,O,I=0,K=0,se=0,W=.08){return m(B,new Aa(X,G,R,3,Math.min(W,G*.48,X*.48,R*.48)),O,I,K,se)}function y(B,X,G){const R=document.createElement("canvas");R.width=B,R.height=X,G(R.getContext("2d"));const O=new Xn(R);return O.colorSpace=Ot,O.anisotropy=8,O}function _(B,X,G,R,O,I,K){const se=m(B,new li(X,G),new Xt({map:R,transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),O,I,K);return se.rotation.x=-Math.PI/2,se.castShadow=!1,se}function b(B,X,G,R,O,I,K,se="#f3ebd2",W=85){return _(B,X,G,y(256,128,Z=>{Z.fillStyle=se,Z.textAlign="center",Z.textBaseline="middle",Z.font="600 "+W+"px Arial",Z.fillText(R,128,65,248)}),O,I,K)}const w=d("Full-size pocket calculator",.52,.805,1.03);v(w,3.62,.38,6.65,i,0,.2,0,.24),v(w,3.56,.25,6.57,n,0,.42,0,.23),v(w,3.06,.105,1.23,r,0,.57,-2.22,.09);const M=y(640,240,B=>{B.fillStyle="#b5bc9e",B.fillRect(0,0,640,240);const X=B.createLinearGradient(0,0,0,240);X.addColorStop(0,"rgba(46,68,45,.18)"),X.addColorStop(.35,"rgba(255,255,230,.05)"),X.addColorStop(1,"rgba(255,255,230,.18)"),B.fillStyle=X,B.fillRect(0,0,640,240),B.fillStyle="#253c30",B.textAlign="right",B.textBaseline="middle",B.font="bold 125px Consolas, monospace",B.fillText("48",592,135),B.textAlign="left",B.font="30px Arial",B.fillText("M",27,36)});v(w,2.82,.08,1.04,t("#afbc9d",.25),0,.62,-2.22,.03),_(w,2.73,.96,M,0,.663,-2.22),b(w,2.5,.26,"POCKET  •  8 DIGIT",0,.557,-3,"#e7ddc7",58),[["MC","MR","M+","AC"],["7","8","9","÷"],["4","5","6","×"],["1","2","3","−"],["0",".","=","+"]].forEach((B,X)=>B.forEach((G,R)=>{const O=(R-1.5)*.8,I=-.92+X*.73,K=G==="AC"?c:G==="="||R===3?a:X===0?r:o;v(w,.7,.17,.58,i,O,.565,I,.085),v(w,.65,.155,.535,K,O,.68,I,.075),b(w,.6,.47,G,O,.759,I,X===0||R===3||G==="="?"#fff5db":"#28372d",G.length>1?61:98)}));const C=d("Transparent 30 cm metric ruler",.46,.125,.045);C.scale.set(1.36,1,1.22);const A=new qn({color:"#c0ddd0",roughness:.19,metalness:0,transparent:!0,opacity:.32,depthWrite:!1,clearcoat:1,clearcoatRoughness:.08}),D=new Xt({color:"#a5c8bd",roughness:.23,transparent:!0,opacity:.55,depthWrite:!1}),N=13.1,H=1.18,U=v(C,N,.105,H,A,0,.065,0,.04);U.castShadow=!1,U.renderOrder=2;for(const B of[-H/2,H/2]){const X=v(C,N,.07,.026,D,0,.075,B,.012);X.castShadow=!1}const q=y(2048,192,B=>{B.strokeStyle="#334d46",B.fillStyle="#253f38",B.lineWidth=1.8,B.font="27px Arial",B.textAlign="center",B.textBaseline="top";for(let X=0;X<=300;X++){const G=49+1950*X/300,R=X%10===0?62:X%5===0?43:24;B.beginPath(),B.moveTo(G,8),B.lineTo(G,8+R),B.stroke(),X%10===0&&B.fillText(String(X/10),G,81)}B.font="23px Arial",B.textAlign="left",B.fillText("cm",20,152),B.textAlign="right",B.fillText("30 cm  •  CLEAR",2020,151),B.strokeStyle="rgba(255,255,255,.73)",B.lineWidth=4,B.beginPath(),B.moveTo(8,186),B.lineTo(2040,186),B.stroke()}),Y=_(C,N,H,q,0,.126,0);Y.renderOrder=3;function J(B,X,G,R,O,I){const K=G.clone().sub(X),se=m(B,new us(O,R,K.length(),20),I);return se.position.copy(X.clone().add(G).multiplyScalar(.5)),se.quaternion.setFromUnitVectors(new L(0,1,0),K.normalize()),se}function ee(B,X,G,R=.19){J(B,new L(X,.2,0),new L(G,.2,0),R*.64,R,h);for(const O of[X+.12,G-.13])m(B,new wn(R,16,10),h,O,.2,0).scale.set(.53,1,1)}function Q(B,X,G,R=.065,O=.1){const I=new io;I.moveTo(X[0][0],-X[0][1]),X.slice(1).forEach(se=>I.lineTo(se[0],-se[1])),I.closePath();const K=m(B,new nr(I,{depth:R,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3,steps:1}),G,0,O,0);return K.rotation.x=-Math.PI/2,K}const ne=d("Broad wooden modelling tool",.21,.235,.18);ne.scale.setScalar(1.17),ee(ne,-2.8,.9,.18),Q(ne,[[.6,-.12],[1.55,-.28],[2.32,-.39],[2.75,-.25],[2.89,0],[2.74,.24],[2.28,.36],[1.52,.23],[.6,.11]],p,.07,.14);const ce=d("Steel ribbon pottery loop tool",.82,.845,-.17);ce.scale.setScalar(1.1),ee(ce,-2.9,.6,.205),J(ce,new L(.46,.2,0),new L(1.02,.2,0),.21,.16,l);const ue=new qi([[.96,0],[1.28,-.43],[2.12,-.59],[2.7,-.28],[2.81,0],[2.7,.28],[2.12,.59],[1.28,.43],[.96,0]].map(B=>new L(B[0],.14,B[1])),!1,"centripetal");m(ce,new Li(ue,40,.046,8,!1),l);const fe=d("Rounded metal palette sculpting spatula",.83,.165,-.22);fe.scale.setScalar(1.2),ee(fe,-2.5,.3,.18),J(fe,new L(.12,.2,0),new L(.84,.14,0),.18,.085,u),Q(fe,[[.65,-.07],[1.26,-.18],[2.03,-.25],[2.59,-.16],[2.74,0],[2.59,.16],[2.03,.25],[1.26,.18],[.65,.07]],l,.058,.1);const j=t("#bd7650",.95);for(const[B,X,G,R]of[[ce,2.15,.52,.09],[ne,2.47,.12,.1],[fe,2.19,-.12,.08]])m(B,new wn(R,10,8),j,X,.19,G).scale.set(1.9,.25,.95);function he(B,X,G,R=0,O=0,I=!1){const K=y(256,256,W=>{W.clearRect(0,0,256,256),W.filter="blur(13px)",W.fillStyle="rgba(50,29,14,.35)",I?(W.beginPath(),W.roundRect(32,30,192,196,23),W.fill()):(W.beginPath(),W.ellipse(128,128,99,57,0,0,Math.PI*2),W.fill())}),se=m(B,new li(X,G),new Gn({map:K,transparent:!0,depthWrite:!1}),R,.009,O);se.rotation.x=-Math.PI/2,se.castShadow=!1,se.receiveShadow=!1}return he(w,4.45,7.55,.14,.1,!0),he(ne,6.6,.94,.03,0),he(ce,6.6,1.03,.04,0),he(fe,6.3,.95,.03,0),document.documentElement.dataset.cwStudioProps=String(f.children.length),f}const xc={journey:"Start journey",practice:"Practice",workshop:"Clay Workshop",settings:"Settings"},$t=document.documentElement,Us=s=>(s=Mt.clamp(s,0,1),s*s*(3-2*s)),Pn=s=>s.replace(/[^a-z0-9]/gi,"").toLowerCase(),Ey={"Ivory hand kneaded clay":"#e4c29a","Sage hand pressed clay":"#60794c","Cream lettering":"#fff0cf","Umber lettering":"#57341e","Base earth":"#b17a56","Warm sandstone cap":"#d9a569","Dark wooden tool":"#95643d",Terracotta:"#c26038","Shaded sand":"#c9975b","Deep red clay":"#a54b2b","Natural blond sculptor workbench":"#c7986a","Logo sandstone clay tone 1":"#a9512c","Logo sandstone clay tone 2":"#b46236","Logo sandstone clay tone 3":"#9e4b2b","Logo sandstone clay tone 4":"#bd6b3b"},Ay=["#a85a40","#b98c4d","#b26b4e","#c3884e","#a45c43","#c99b60","#bb7052","#b68b5a"];function Ry(s,e,t){const n=s.camera,i=s.scene,r=matchMedia("(prefers-reduced-motion: reduce)").matches,o=new bt;o.name="Workbench physical interface",i.add(o),o.visible=!1;const a=new bt;o.add(a);const c=new bt;o.add(c);const l=new bt;o.add(l);const u=new Map,h=new Map,p=document.createElement("nav");p.id="cw-menu",p.setAttribute("aria-label","Clay Workbench menu"),document.body.append(p);const f=document.createElement("nav");f.id="cw-compact",f.setAttribute("aria-label","Clay Workbench compact menu"),f.innerHTML="<h1>Clay Leap</h1>",document.body.append(f);const g=document.createElement("button");g.id="cw-back",g.textContent="← Workbench",g.hidden=!0,document.body.append(g);const x=document.createElement("div");x.id="cw-loading",x.textContent="Preparing the clay workbench…",document.body.append(x),$t.classList.add("cw-loading");let d=!1,m=!1,v=!1,y=0,_=0,b="journey",w="title",M=!1,S=0,C="";const A=new L,D=new ln;let N=36;const H=new Map,U=new Map,q=Df();function Y(){const V=document.createElement("canvas");V.width=V.height=512;const de=V.getContext("2d"),xe=q.roughnessMap.image.getContext("2d").getImageData(0,0,512,512).data,le=de.createImageData(512,512);for(let k=0;k<512*512;k++){const ct=k%512,Ye=Math.floor(k/512),rt=Mt.clamp(234+(xe[k*4]-218)*.85+5*Math.sin(ct*.043+Ye*.038)+4*Math.cos(Ye*.063-ct*.026),177,255);le.data[k*4]=le.data[k*4+1]=le.data[k*4+2]=rt,le.data[k*4+3]=255}de.putImageData(le,0,0);const Pe=new Xn(V);return Pe.colorSpace=Ot,Pe.wrapS=Pe.wrapT=ei,Pe.anisotropy=4,Pe}function J(){const V=document.createElement("canvas");V.width=V.height=512;const de=V.getContext("2d");de.fillStyle="#b98a59",de.fillRect(0,0,512,512);let xe=77;const le=()=>(xe=Math.imul(xe,1664525)+1013904223>>>0)/4294967296;for(let k=0;k<420;k++){const ct=le()*512;de.fillStyle="rgba(98,65,37,"+(.025+le()*.075)+")",de.fillRect(0,ct,512,.4+le()*1.6)}const Pe=new Xn(V);return Pe.colorSpace=Ot,Pe.wrapS=Pe.wrapT=ei,Pe.anisotropy=4,Pe}const ee=Y(),Q=J(),ne=new Set,ce=Ty(o,Q),ue=new Map,fe=new Map;ce.traverse(V=>{if(V instanceof Lt){fe.set(V,V.castShadow);for(const de of Array.isArray(V.material)?V.material:[V.material])ue.has(de)||(ue.set(de,de.opacity),de.transparent||(de.alphaHash=!0,de.needsUpdate=!0))}});function j(V){ce.visible=V>.002;for(const[de,xe]of ue)de.opacity=xe*V;for(const[de,xe]of fe)de.castShadow=xe&&V>.82}function he(V){!(V instanceof Xt)||ne.has(V)||(ne.add(V),V.color.set(Ey[V.name]??"#b98150"),V.roughness=.92,V.metalness=0,V.name.toLowerCase().includes("wood")||V.name.toLowerCase().includes("workbench")?(V.map=Q,V.color.set("#ffffff"),V.roughness=.78):V.name!=="Cream lettering"&&V.name!=="Umber lettering"&&(V.map=ee,V.normalMap=q.normalMap,V.roughnessMap=q.roughnessMap,V.normalScale.setScalar(V.name.startsWith("Logo")?1.9:.78)),V.needsUpdate=!0)}const B=V=>V.startsWith("LogoLetter")||Pn(V).startsWith("logoletter")||Pn(V).startsWith("handpressedtitleplaque")||Pn(V).startsWith("claykey")||Object.values(xc).some(de=>Pn(de)===Pn(V));new Lf().loadAsync(wy).then(V=>{const de=[];V.scene.updateMatrixWorld(!0),V.scene.traverse(le=>{le instanceof Lt&&de.push(le)});for(const le of de){if(/^(sculptingtool|wiretool|claymodellingtool)/.test(Pn(le.name)))continue;const Pe=le.matrixWorld.clone();le.removeFromParent(),(B(le.name)?c:Pn(le.name).startsWith("canyonbase")?l:a).add(le),Pe.decompose(le.position,le.quaternion,le.scale),le.castShadow=!Pn(le.name).startsWith("workbench"),le.receiveShadow=!0;for(const Ye of Array.isArray(le.material)?le.material:[le.material])he(Ye);const ct=le.name.match(/LogoLetter[_ ]?(\d+)/i);if(ct){const Ye=Number(ct[1])-1;if(Ye>=0&&Ye<8){const rt=Le=>{const ft=Le.clone();return ft instanceof Xt&&(ft.color.set(Ay[Ye]),ft.name="Individual clay letter "+(Ye+1),ft.needsUpdate=!0),ft};le.material=Array.isArray(le.material)?le.material.map(rt):rt(le.material)}}for(const[Ye,rt]of Object.entries(xc))Pn(le.name)===Pn("Clay key "+rt)&&h.set(Ye,le);Pn(le.name)==="workbench"&&(le.scale.x*=1.8,le.scale.z*=2.65)}if(h.size!==4)throw Error("Missing physical menu tile");a.scale.setScalar(2.15),a.position.set(-5,-5.6,0),c.scale.setScalar(2.35),c.position.set(-8.4,-5.6,0),l.scale.set(3.2,1,1.95),l.position.set(-6.8,-5.62,0),o.updateMatrixWorld(!0),d=!0,x.hidden=!0,$t.classList.remove("cw-loading"),$t.dataset.cwReady="true",$t.dataset.cwLetters=String(de.filter(le=>Pn(le.name).startsWith("logoletter")).length);const xe=de.filter(le=>Pn(le.name).startsWith("logoletter")).sort((le,Pe)=>le.name.localeCompare(Pe.name)).map(le=>{const Pe=Array.isArray(le.material)?le.material[0]:le.material;return Pe instanceof Xt?"#"+Pe.color.getHexString():""});$t.dataset.cwLetterColors=xe.join(",")}).catch(V=>{console.error(V),x.hidden=!0,$t.classList.remove("cw-loading"),v=!0,$t.classList.remove("cw-title")});function X(){const V=n.aspect<.85,de=V?new L(0,32,26):new L(-4.9,21.4,23.8),xe=V?new L(0,-1,0):new L(-4.9,-3.7,1.3),le=new ln().setFromRotationMatrix(new gt().lookAt(de,xe,new L(0,1,0))),Pe=Mt.radToDeg(2*Math.atan(Math.tan(Mt.degToRad(32.8/2))*(16/9)/n.aspect));return{pos:de,q:le,fov:V?50:Pe}}function G(){if(!d||m||v||w!=="title")return;const V=[innerWidth,innerHeight,n.aspect].join("|");if(V!==C){C=V,n.updateMatrixWorld(!0);for(const[de,xe]of h){const le=new Wn().setFromObject(xe),Pe=[];for(const Ve of[le.min.x,le.max.x])for(const tt of[le.min.z,le.max.z])Pe.push(new L(Ve,le.max.y,tt).project(n));const k=Pe.map(Ve=>(Ve.x+.5*2)*innerWidth/2),ct=Pe.map(Ve=>(1-Ve.y)*innerHeight/2),Ye=Math.min(...k),rt=Math.max(...k),Le=Math.min(...ct),ft=Math.max(...ct);Object.assign(u.get(de).style,{left:(Ye+rt)/2+"px",top:(Le+ft)/2+"px",width:Math.max(44,rt-Ye)+"px",height:Math.max(44,ft-Le)+"px"})}}}function R(V){if(!(!d||m||w!=="title"||v)){if(V==="settings"){v=!0,g.hidden=!1,$t.classList.remove("cw-title");return}if(V==="workshop"){e(V);return}b=V,m=!0,M=!1,y=0,_=0,S=performance.now(),t(V),A.copy(n.position),D.copy(n.quaternion),N=n.fov,$t.classList.add("cw-flight"),$t.dataset.cwMode="flight",$t.dataset.cwChoice=V}}for(const[V,de]of Object.entries(xc)){const xe=V,le=document.createElement("button");le.setAttribute("aria-label",de),le.dataset.choice=V,le.addEventListener("click",()=>R(xe)),p.append(le),u.set(xe,le);const Pe=document.createElement("button");Pe.textContent=de,Pe.dataset.choice=V,Pe.addEventListener("click",()=>R(xe)),f.append(Pe)}g.addEventListener("click",()=>{v=!1,g.hidden=!0});function O(){$t.dataset.cwProgress=_.toFixed(4),$t.dataset.cwCameraX=n.position.x.toFixed(4),$t.dataset.cwCameraY=n.position.y.toFixed(4),$t.dataset.cwCameraZ=n.position.z.toFixed(4),$t.dataset.cwQuat=n.quaternion.toArray().map(V=>V.toFixed(6)).join(","),$t.dataset.cwFov=n.fov.toFixed(3)}function I(){for(const[V,de]of H)V.visible=de;H.clear();for(const[V,de]of U)V.opacity=de.opacity,V.transparent=de.transparent,V.depthWrite=de.depthWrite;U.clear()}function K(V){H.has(V)||H.set(V,V.visible),V.visible=!1}function se(V,de){if(de<=.002){K(V);return}de>=.998||V.traverse(xe=>{if(xe instanceof Lt)for(const le of Array.isArray(xe.material)?xe.material:[xe.material]){U.has(le)||U.set(le,{opacity:le.opacity,transparent:le.transparent,depthWrite:le.depthWrite});const Pe=U.get(le);le.opacity=Pe.opacity*de,le.transparent=!0,le.depthWrite=!1}})}function W(V,de){w=V;const xe=d&&V==="title"&&!v;if($t.classList.toggle("cw-title",xe),$t.classList.toggle("cw-flight",m),V!=="title"){v=!1,g.hidden=!0,o.visible=!1,m=!1,_=1,$t.dataset.cwMode="game",O();return}if(!xe){o.visible=!1,$t.dataset.cwMode="settings";return}if(o.visible=!0,m){y=Math.max(0,(performance.now()-S)/1e3),_=Math.min(1,y/(r?.01:1.85));const Pe=Us(_),k=n.position.clone(),ct=n.quaternion.clone(),Ye=n.fov,rt=A,Le=A.clone().add(new L(7,-2,-3)),ft=k.clone().add(new L(0,5,4)),Ve=k,tt=1-Pe;n.position.copy(rt).multiplyScalar(tt*tt*tt).addScaledVector(Le,3*tt*tt*Pe).addScaledVector(ft,3*tt*Pe*Pe).addScaledVector(Ve,Pe*Pe*Pe);const P=new L(0,0,-1).applyQuaternion(ct),T=k.clone().addScaledVector(P,-k.z/P.z),ie=new L(0,0,-1).applyQuaternion(D),ye=A.clone().addScaledVector(ie,-A.z/ie.z).lerp(T,Pe);_>=1?n.quaternion.copy(ct):n.lookAt(ye),n.fov=Mt.lerp(N,Ye,Pe),n.updateProjectionMatrix(),n.updateMatrixWorld(!0),_>=1&&!M&&(M=!0,queueMicrotask(()=>{m=!1,$t.classList.remove("cw-flight"),$t.classList.add("cw-reveal"),e(b),setTimeout(()=>$t.classList.remove("cw-reveal"),650)}))}else{const le=X();n.position.copy(le.pos),n.quaternion.copy(le.q),n.fov=le.fov,n.updateProjectionMatrix(),n.updateMatrixWorld(!0),y=0,_=0,$t.dataset.cwMode="title",G()}O()}const Z=i.fog instanceof va?i.fog:null,oe=(Z==null?void 0:Z.near)??18,we=(Z==null?void 0:Z.far)??53;function be(V){if(!d||V!=="title"||v){Z&&(Z.near=oe,Z.far=we),o.visible=!1;return}const de=m?Us((_-.37)/.4):0;a.position.y=-5.6,c.position.y=-5.6,l.position.y=-5.62,o.visible=!0,se(c,1-Us((_-.25)/.4)),se(a,1-de),j(1-Us((_-.36)/.26)),se(l,1-Us((_-.82)/.16)),Z&&(Z.near=Mt.lerp(95,oe,de),Z.far=Mt.lerp(150,we,de));const xe=Us((_-.43)/.48);for(const le of i.children)le!==o&&(le.userData.cwBackdrop?se(le,xe):le.userData.cwStone&&le.position.x>9.6&&_<.76&&K(le))}return{get flying(){return m},restore:I,cameraStep:W,beforeDraw:be}}function Cy(){const s=[],n=(_,b)=>.105*Math.sin(_*.71+b)+.074*Math.sin(_*1.83+b*2)+.046*Math.cos(_*2.91+b);for(let _=0;_<=28;_++){const b=_/28,w=-5.02+10.02*b,M=.17*Math.exp(-((w-1.75)**2)/.11)+.095*Math.exp(-((w+2.65)**2)/.12);s.push([w,1.78+n(_,1.2)-M+.075*Math.sin(w*.84)])}for(let _=0;_<=9;_++){const b=_/9,w=1.49-3.03*b,M=1-Mt.smoothstep(Math.abs(w-.23),.68,1.42),S=5.325-.2*(1-M)-.1*Math.sin(_*1.52+1.3)**2*(1-M);s.push([S,w])}for(let _=0;_<=28;_++){const b=_/28,w=4.99-10*b,M=.19*Math.exp(-((w+1.5)**2)/.14)+.13*Math.exp(-((w-3.02)**2)/.18);s.push([w,-1.79+n(_,3.6)+M+.045*Math.cos(w*1.5)])}for(let _=0;_<=9;_++){const b=_/9,w=-1.5+3.03*b;s.push([-5.26+.11*Math.sin(_*1.21+1.3)+.06*Math.cos(_*2.3),w])}const i=s.length,r=[],o=[],a=[],c=[],l=(_,b)=>{const w=Mt.smoothstep(Math.abs(b-.23),.64,1.72),M=.5+.5*Math.sin(_*3.1+b*2.2+.4)*Math.cos(b*4.3-_*.71);return-w*(.02+.065*M)},u=(_,b,w,M)=>{const S=.048*Math.sin(_*1.32+w*1.62)+.03*Math.sin(_*4.2-w*2.6)+.019*Math.cos(_*8.4+w*5.1),C=.045*Math.sin(b*35+_*1.2+Math.sin(w*2.5)),A=M?.94+S:.83+S+C;return[A,A*(M?.99:.95),A*(M?.96:.89)]},h=[{sx:.943,sz:.88,y:-.56,w:.7,top:!1},{sx:.971,sz:.94,y:-.45,w:1.05,top:!1},{sx:.99,sz:.965,y:-.32,w:.66,top:!1},{sx:1,sz:1.01,y:-.22,w:.85,top:!1},{sx:1,sz:1,y:-.1,w:.45,top:!1},{sx:.997,sz:.98,y:0,w:0,top:!0},{sx:.985,sz:.89,y:0,w:0,top:!0},{sx:.82,sz:.72,y:0,w:0,top:!0},{sx:.6,sz:.53,y:0,w:0,top:!0},{sx:.37,sz:.32,y:0,w:0,top:!0},{sx:.14,sz:.12,y:0,w:0,top:!0}];for(let _=0;_<h.length;_++){const b=h[_];for(let w=0;w<i;w++){const[M,S]=s[w],C=.024*Math.sin(w*.81+_*1.18)+.018*Math.cos(w*1.94-_*.74),A=Mt.clamp(M*b.sx+Math.sign(M)*C*b.w,-5.325,5.325),D=S*b.sz+Math.sign(S)*C*b.w,N=b.top?l(A,D):b.y+b.w*(.042*Math.sin(w*.55+_*.82)+.027*Math.cos(w*1.51-_));if(r.push(A,N,D),o.push(...u(A,N,D,b.top)),a.push(A/11.1+.5,D/4.6-N*.22+.5),_){const H=(_-1)*i+w,U=(_-1)*i+(w+1)%i,q=_*i+w,Y=_*i+(w+1)%i;c.push(H,U,q,U,Y,q)}}}const p=r.length/3;r.push(0,0,0),o.push(...u(0,0,0,!0)),a.push(.5,.5);const f=(h.length-1)*i;for(let _=0;_<i;_++)c.push(f+_,f+(_+1)%i,p);const g=r.length/3;r.push(0,-.56,0),o.push(.76,.72,.68),a.push(.5,.65);for(let _=0;_<i;_++)c.push(_,g,(_+1)%i);const x=new qt;x.setAttribute("position",new _t(r,3)),x.setAttribute("color",new _t(o,3)),x.setAttribute("uv",new _t(a,2)),x.setIndex(c),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();const d=new Lt(x,new Gn);d.updateMatrixWorld(!0);const m=new lu;let v=0,y=0;for(let _=0;_<=60;_++)for(const b of[-.28,.23,.64]){const w=-5+10.18*_/60;m.set(new L(w,1,b),new L(0,-1,0));const M=m.intersectObject(d,!1)[0];if(!M)throw Error("Starting slab walk lane missing support: "+w+","+b);y=Math.max(y,Math.abs(M.point.y)),v++}if(d.material.dispose(),y>.025)throw Error("Starting slab lane moved: "+y);return document.documentElement.dataset.cwSlabLane=JSON.stringify({samples:v,max:y,triangles:c.length/3,lip:x.boundingBox.max.x-4.05}),x}function Py(){const t=(f,g)=>{let x=Math.imul(f+193,1597334677)^Math.imul(g+619,3812015801);return x=Math.imul(x^x>>>16,2246822519),((x^x>>>13)>>>0)/4294967295},n=f=>f*f*(3-2*f),i=(f,g)=>{const x=Math.floor(f),d=Math.floor(g),m=n(f-x),v=n(g-d);return Mt.lerp(Mt.lerp(t(x,d),t(x+1,d),m),Mt.lerp(t(x,d+1),t(x+1,d+1),m),v)},r=new Float32Array(524288),o=new Float32Array(1024*512),a=[[-.25,.22,.16,.12],[.12,.67,.12,.08],[.57,.32,.2,-.08],[.78,.78,.16,.06],[.44,.87,.11,-.13],[.91,.24,.11,.17]];for(let f=0;f<512;f++)for(let g=0;g<1024;g++){const x=g/1023,d=f/511,m=i(x*5.9,d*3.8),v=i(x*12.5+7,d*8.7+2),y=i(x*34+11,d*18+9),_=d+.11*(m-.5)+.038*Math.sin(x*12+.5),w=.5+.5*Math.sin(_*31+x*3.4+.6*Math.sin(x*15+d*7)),M=Math.pow(w,6)*(.3+.7*i(x*9+3,d*4.3));let S=.78*(m-.5)+.33*(v-.5)+.12*(y-.5)+.05*(i(x*120,d*65)-.5)+.19*M,C=0;for(const[A,D,N,H]of a){const U=x-A,q=d-D,Y=U*Math.cos(H)+q*Math.sin(H),J=-U*Math.sin(H)+q*Math.cos(H),ee=Math.max(0,1-(Y/N)**2),Q=J-.012*Math.sin(Y/N*4);C+=ee*ee*(Math.exp(-((Q/.005)**2))-.45*Math.exp(-(((Q-.008)/.008)**2)))}S-=.25*C,r[f*1024+g]=S,o[f*1024+g]=.935+.075*(m-.5)+.06*(v-.5)+.023*(y-.5)-.033*M-.06*C}const c=Array.from({length:3},()=>{const f=document.createElement("canvas");f.width=1024,f.height=512;const g=f.getContext("2d");return{c:f,g,i:g.createImageData(1024,512)}}),l=(f,g)=>r[Mt.clamp(g,0,511)*1024+Mt.clamp(f,0,1023)];for(let f=0;f<512;f++)for(let g=0;g<1024;g++){const x=(f*1024+g)*4,d=o[f*1024+g],m=r[f*1024+g];c[0].i.data.set([255*d,255*d*.987,255*d*.963,255],x);const v=(l(g-1,f)-l(g+1,f))*6.5,y=(l(g,f+1)-l(g,f-1))*5,_=Math.hypot(v,y,1);c[1].i.data.set([128+127*v/_,128+127*y/_,128+127/_,255],x);const b=Mt.clamp(232+22*m,213,249);c[2].i.data.set([b,b,b,255],x)}const[u,h,p]=c.map(({c:f,g,i:x})=>{g.putImageData(x,0,0);const d=new Xn(f);return d.anisotropy=8,d});return u.colorSpace=Ot,{map:u,normalMap:h,roughnessMap:p}}const vc=[{sky:["#5194ac","#93bdbd","#ecd8ac","#edaf8b"],glow:"#fff2bc",fog:"#e4c7ab",landscape:["#a0a0aa","#a7867a","#94a093"],bank:["#af563d","#a7442f","#c2744b","#df8954"],stone:["#dc8957","#c6a355","#b5788c"],seam:["#b16248","#a07a43","#8f586f"],stream:["#6f9b91","#a7ba9b"],key:"#ffd6a3",keyHeight:8,fill:"#a9d6f0",cloud:"#e3e0c4",motif:["#657650","#859164","#a3a374"],accent:"#f4cf8e"},{sky:["#507e69","#83a992","#bece9d","#e1d9b6"],glow:"#eef6b7",fog:"#adc3a3",landscape:["#889b84","#5f8f74","#617e54"],bank:["#6e5f43","#5c5140","#92664a","#788b52"],stone:["#9cb969","#7fa795","#c19874"],seam:["#627c43","#4d7b71","#946747"],stream:["#5f9d8e","#a5c8a5"],key:"#f9eaba",keyHeight:10.8,fill:"#b4e6da",cloud:"#d9dfb5",motif:["#5c8646","#a35044","#e4d6b1"],accent:"#def0a1"},{sky:["#936f9a","#d28786","#f3bc77","#e38e63"],glow:"#fff0b2",fog:"#e8b095",landscape:["#b18b9f","#bd7d71","#98747d"],bank:["#a75555","#834550","#c27152","#d58862"],stone:["#ecac66","#d87972","#a982b0"],seam:["#aa623a","#8f444d","#6c567a"],stream:["#af7f87","#e3b297"],key:"#ffc587",keyHeight:5.9,fill:"#c4b4ed",cloud:"#edb8a2",motif:["#ad6556","#d48969","#674866"],accent:"#ffd18a"},{sky:["#24365e","#465d88","#7383aa","#b197af"],glow:"#ffcabc",fog:"#697ba1",landscape:["#7584a8","#556a94","#627fb0"],bank:["#3d6385","#414f83","#4a758f","#73a4ae"],stone:["#5db9bc","#7797e9","#d1ad80"],seam:["#486f96","#465e9c","#8e7680"],stream:["#47778f","#92d1cf"],key:"#ffcea5",keyHeight:7.6,fill:"#a8c7ff",cloud:"#8e90b3",motif:["#568b8c","#df9e60","#ffe4a1"],accent:"#83f0da"},{sky:["#1a2142","#2c3769","#5a5791","#a27887"],glow:"#dba9ee",fog:"#595581",landscape:["#69638a","#575781","#585388"],bank:["#564b78","#403c6a","#655184","#826699"],stone:["#a18acf","#7a9ed0","#e2a663"],seam:["#675480","#405877","#94704f"],stream:["#6761a0","#b3a4da"],key:"#ffc98d",keyHeight:9.5,fill:"#b0c1ff",cloud:"#81749f",motif:["#806bab","#c37457","#ffbd6e"],accent:"#ffc778"}],Ly=[[],[[0,-.77],[.53,-.75],[.79,-.62],[1,-.36],[.99,-.26],[.93,-.14],[.71,-.045],[.55,0],[0,0]],[[0,-.79],[.65,-.79],[.82,-.72],[.87,-.47],[1,-.4],[1,-.23],[.96,-.13],[.83,0],[0,0]],[[0,-.73],[.72,-.73],[.83,-.64],[.83,-.52],[.93,-.48],[.94,-.36],[.85,-.32],[.85,-.26],[1,-.22],[1,-.14],[.86,-.035],[.76,0],[0,0]],[[0,-.91],[.61,-.91],[.68,-.76],[.68,-.63],[.79,-.58],[.8,-.44],[.91,-.4],[.93,-.29],[1,-.23],[1,-.15],[.86,0],[0,0]]];function Iy(s,e){const t=Ly[s],n=s===2?6:s===4?8:24,i=new Sa(t.map(([c,l])=>new Ae(c,l)),n);i.scale(1.28+e*.025,1,1.02-e*.035),i.rotateY(s===2?Math.PI/6:.16+e*.16);const r=i.attributes.position,o=i.attributes.uv,a=new Float32Array(r.count*3);for(let c=0;c<r.count;c++){const l=r.getX(c),u=r.getY(c),h=r.getZ(c),p=1+.031*Math.sin(l*4.1+h*3.2+e*2+u*2)+.013*Math.cos(h*7.1-u*5);r.setXYZ(c,l*p,u,h*p),o.setXY(c,o.getX(c)*1.9+e*.34,o.getY(c)*.62+e*.19);const f=s>=3&&u<-.22&&u>-.55?.13:0,g=Math.max(.45,.97+u*.33-f+(p-1)*.6);a[c*3]=g,a[c*3+1]=g*(1-f*.3),a[c*3+2]=g*(1-f*.5)}return i.setAttribute("color",new un(a,3)),i.computeBoundingBox(),i.computeBoundingSphere(),i}function Ny({width:s,height:e,depth:t,radius:n=.25,segments:i=3,softness:r=.11,seed:o=1,flatTop:a=!1}){const c=new Aa(s,e,t,i,n),l=c.attributes.position,u=c.attributes.normal,h=c.attributes.uv,p=new Float32Array(l.count*3),f=Math.sin(o*53.19)*.75+.11,g=Math.cos(o*23.37)*.75+.42,x=new Xe;for(let d=0;d<l.count;d++){const m=l.getX(d),v=l.getY(d),y=l.getZ(d),_=u.getX(d),b=u.getY(d),w=u.getZ(d),M=Math.sin(m*2.05+v*1.73+y*1.7+o*1.7),S=Math.sin(m*3.15-v*2.45+y*2.3-o*2.3),C=v/e+.5,A=(1-Math.max(0,b)**2)*(.62+.38*Math.sin(Math.PI*C)),D=r*(.71*M+.29*S)*A,N=a?.91+.09*C:1,H=a?0:D*b*.7;l.setXYZ(d,m*N+_*D,v+H-(a?e/2:0),y*N+w*D);const U=Math.floor(d/(l.count/6)),q=U<2?t:s,Y=U===2||U===3?t:e;h.setXY(d,f+h.getX(d)*q/3,g+h.getY(d)*Y/3);const J=Math.sin(m*1.8+v*3.3+y*1.2+o)*.035+S*.025,ee=.89+.12*C+(.025+.025*A)*M+J*A;x.setRGB(ee,ee*(.96+.042*C),ee*(.93+.06*C)),p.set([x.r,x.g,x.b],d*3)}return l.needsUpdate=!0,c.setAttribute("color",new un(p,3)),c.computeBoundingBox(),c.computeBoundingSphere(),c}function Dy(){const s=new io;return s.moveTo(0,.24),s.quadraticCurveTo(.36,.26,.87,.12),s.lineTo(.69,-.015),s.lineTo(.83,-.17),s.quadraticCurveTo(.36,-.09,0,-.18),s.closePath(),new nr(s,{depth:.025,bevelEnabled:!0,bevelSize:.018,bevelThickness:.017,bevelSegments:1,curveSegments:5,steps:1})}function Uy(){const s=new qi([new L(-.95,.03,0),new L(-.91,.78,-.04),new L(-.59,1.68,.045),new L(.02,1.97,.07),new L(.65,1.66,-.06),new L(.96,.81,.02),new L(1.02,.04,0)]);return new Li(s,14,.24,7,!1)}function Fy(s){const e=new bt;s.add(e);const t=new It,n=new Xt({roughness:.93}),i=new Xt({roughness:.8,emissive:"#bc6d2c",emissiveIntensity:.55}),r=new wn(1,9,6),o=new us(.56,.78,1,7),a=new eu(1,1,7),c=Uy(),l=Dy(),u=Ny({width:.63,height:.34,depth:.55,radius:.14,segments:2,softness:.06}),h=new fn(r,n,90),p=new fn(o,n,32),f=new fn(a,n,16),g=new fn(c,n,8),x=new fn(l,n,8),d=new fn(r,i,32),m=[h,p,f,g,x,d];for(const ue of m)ue.frustumCulled=!1,ue.instanceMatrix.setUsage(Xs),ue.count=0,e.add(ue);const v=new bt;v.visible=!1,s.add(v);const y=new bt;v.add(y);const _=new Xt({color:"#bc6253",roughness:.89}),b=new Xt({color:"#bd795c",roughness:.94}),w=new Xt({color:"#956140",roughness:.91}),M=new Xt({color:"#f0bb59",roughness:.75}),S=new bt,C=new bt,A=new bt;function D(ue,fe,j,he,B,X,G=1,R=1,O=1){const I=new Lt(fe,j);return I.position.set(he,B,X),I.scale.set(G,R,O),ue.add(I),I}S.position.set(.62,1.35,.02),D(S,l,_,0,-.2,0),v.add(S),D(v,o,w,.62,.74,.02,.076,1.48,.076),D(v,r,M,.62,1.52,.02,.073,.088,.073),D(v,u,b,.62,.095,.02,.66,.64,.66),D(y,c,b,0,0,-.43,1.14,1.15,.94);for(const ue of[-1,1])D(y,u,b,ue*1.12,.13,-.43,1.12,1,1.05),D(y,r,M,ue*1.13,1.23,-.2,.08,.09,.074);C.position.set(-1.1,1.12,-.18),A.position.set(1.1,1.12,-.18),D(C,l,_,0,0,0,-.83,.88,1),D(A,l,_,0,0,0,.83,.88,1),y.add(C,A),D(y,r,M,.02,2.32,-.32,.16,.16,.105);const N=[new Xe,new Xe,new Xe],H=new Xe;let U=-1,q=0,Y=Number.NaN;function J(ue,fe,j){U=ue,q=fe,Y=Number.NaN;for(let he=0;he<N.length;he++)N[he].set(j.motif[he]);H.set(j.accent),_.color.copy(H).lerp(N[1],.45),b.color.set(j.stone[0]),M.color.copy(H),e.visible=U>=0}function ee(ue,fe,j,he,B,X,G,R,O=0,I=0){const K=ue.count;t.position.set(j,he,B),t.scale.set(X,G,R),t.rotation.set(0,I,O),t.updateMatrix(),ue.setMatrixAt(K,t.matrix),ue.setColorAt(K,fe),ue.count=K+1}function Q(ue,fe){if(v.visible&&v.position.x>ue-18&&v.position.x<ue+18){const he=Math.sin(fe*4.6);S.rotation.y=.14+.34*he,C.rotation.y=-.2-.27*he,A.rotation.y=.19+.31*Math.sin(fe*4.6+.9)}if(U<0)return;const j=Math.floor(ue/9);if(Y!==j){Y=j;for(const he of m)he.count=0;for(let he=-2;he<=3;he++){const B=Y+he,X=B*1.87+q*.77,G=B*9+3.15+Math.sin(X)*1.14,R=-2.87+Math.cos(X*.84)*.33,O=-6.9+Math.sin(X+1)*.51,I=.76+(1+Math.sin(X))*.22;if(U===0)ee(p,N[0],G,R+.58,O,.27,1.22,.29,-.12),ee(h,N[1],G-.04,R+1.17,O,.22,.25,.22),ee(h,N[1],G-.28,R+.64,O,.18,.37,.17,.6),ee(h,N[2],G+.31,R+.78,O,.17,.36,.16,-.55);else if(U===1){const K=I*3.25;ee(p,N[1],G+1.25,R+K*.31,O-5.3,.48,K*.74,.48);for(let se=0;se<3;se++)ee(h,N[0],G+1.23+(se-1)*.57,R+K*(.83+se%2*.13),O-5.1,.95,.92*I,.82,(se-1)*.15);for(let se=0;se<2+(q%5>2?1:0);se++){const W=(se-.5)*.6,Z=.56*I/(1+se*.28);ee(p,N[2],G+W,R+Z*.5,O,.16,Z,.16,W*.22),ee(h,N[1],G+W+.03,R+Z,O,Z*.65,Z*.35,Z*.66,-W*.19);for(let oe=0;oe<3;oe++)ee(h,N[0],G+W+.3+(oe-1)*.11,R+.21,O+.33,.066,.23+oe*.027,.071,(oe-1)*.58)}}else if(U===2)ee(g,N[0],G+1.1,R-.25,O-7.8,1.58*I,2.05*I,1.52,-.06,-.2),ee(h,N[1],G-.53,R+.08,O,.39,.19,.35,.19),ee(h,N[2],G-.12,R+.18,O,.27,.32,.22,-.21),ee(h,H,G-.21,R+.42,O,.19,.093,.14,-.13);else if(U===3){for(let K=0;K<3+(q%5>2?1:0);K++){const se=(.67+K*.18)*I,W=K*.27-.42;ee(p,N[0],G+W,R+se*.47,O,.075,se,.07,W*-.38),ee(d,N[2],G+W*1.16,R+se,O,.13,.18,.13,.19),ee(h,N[1],G+W*1.16,R+se-.15,O,.135,.057,.14)}ee(h,N[0],G+.83,R+.12,O+.53,.53,.16,.33,-.17),ee(d,H,G+1.44,R+.83,O-.4,.045,.047,.041)}else{const K=2.8*I;ee(f,N[0],G+1.1,R+K*.35,O-6.8,1.3,K,1.45,-.09),ee(d,N[1],G+1.28,R+K*.71,O-6.08,.34,.45,.48),ee(d,N[2],G+1.05,R+K*.83,O-6.65,.18,.21,.28),ee(p,N[0],G+.45,R+.63,O,.11,1.29,.1),ee(x,N[1],G+.45,R+1.05,O+.02,.78,.82,.74,-.14,.16),ee(d,N[2],G+.42,R+1.31,O,.095,.11,.095)}}for(const he of m)he.count&&(he.instanceMatrix.needsUpdate=!0,he.instanceColor&&(he.instanceColor.needsUpdate=!0))}}function ne(ue,fe,j,he){v.visible=ue,ue&&(y.visible=fe,v.position.set(j,he,fe?-.71:-.86))}function ce(){e.removeFromParent(),v.removeFromParent();for(const ue of m)ue.dispose();for(const ue of[r,o,a,c,l,u])ue.dispose();for(const ue of[n,i,_,b,w,M])ue.dispose()}return{setStage:J,update:Q,setCheckpoint:ne,dispose:ce}}const Oy="#f0d6cc",Ra=Math.PI*2;function By(){const s=document.createElement("canvas");s.width=640,s.height=512;const e=s.getContext("2d");if(!e)throw new Error("The canyon sky needs Canvas 2D.");const t=new Xn(s);t.colorSpace=Ot;const n=["#6395c2","#a9c8dd","#f8e5ca","#eeb5a7"],i=new Xe,r=new Xe;function o(a,c=0,l=-1){const u=c>0?(c-1)%5/4:0,h=l<=0?n:(a==null?void 0:a.sky)??n,p=e.createLinearGradient(0,0,0,512);a&&r.set(a.glow);for(let m=0;m<h.length;m++)i.set(h[m]),a&&i.lerp(r,u*(.025+m*.023)),p.addColorStop([0,.3,.64,1][m],i.getStyle());e.fillStyle=p,e.fillRect(0,0,640,512);const f=a?507-Math.sin(c*.62)*23:507,g=l===2?244-u*19:113-u*45,x=l<=0?"#fff0be":(a==null?void 0:a.glow)??"#fff2bc",d=e.createRadialGradient(f,g,8,f,g,l===2?222:176);if(d.addColorStop(0,x+(l===4?"96":"d5")),d.addColorStop(.19,x+(l===4?"44":"85")),d.addColorStop(1,x+"00"),e.fillStyle=d,e.fillRect(0,0,640,512),l<=0&&(e.beginPath(),e.arc(515,113,19,0,Ra),e.fillStyle="#fff1c8d8",e.fill()),l===4){for(let m=0;m<50+u*16;m++){const v=(m*71.53+17)%640,y=(m*31.71+19)%276,_=m%11===0?1.65:.8;e.fillStyle=m%4===0?"#f9e6b4":"#c9c3eb",e.globalAlpha=.4+m%5*.11,e.fillRect(v,y,_,_)}e.globalAlpha=1}t.needsUpdate=!0}return o(),{sky:t,paintSky:o}}function ky(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d");if(!e)throw new Error("Clay contact shadows need Canvas 2D.");const t=e.createRadialGradient(32,32,4,32,32,30);t.addColorStop(0,"#44251a88"),t.addColorStop(.5,"#52312262"),t.addColorStop(1,"#52312200"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new Xn(s);return n.colorSpace=Ot,n}function zy(s,e){const i=document.createElement("canvas");i.width=1536,i.height=768;const r=i.getContext("2d"),o=v=>.5+.5*Math.sin(v*1.61803+s*1.377),a=e===0?["#aa9dbd","#b7a8c6","#c6aac1","#b0a6c5"]:["#ce9ba4","#d8abaf","#d69c9b","#cba8bc"],c=e===0?["#ac9ebf","#b3a2bf","#c6a8c0","#a396bb"]:["#bc8c9a","#c799a0","#c3918c","#bca0b3"],l=e===0?"#eed9de":"#f2c8ba",u=e===0?[[-25,340,460],[225,190,290],[410,320,495],[660,170,255],[835,315,435],[1090,210,320],[1298,335,440],[1509,155,310]]:[[-25,280,440],[225,180,285],[410,260,485],[660,210,280],[835,355,375],[1090,170,335],[1298,320,430],[1509,145,290]];for(let v=-1;v<=1;v++){for(let y=0;y<u.length;y++){const[_,b,w]=u[y],M=_+v*1536,S=b*(.88+.18*o(y+1)),C=w*(e===0?.9:1.04)*(.8+.35*o(y+17)),A=768-C,D=M-S*.51,N=M+S*.52,H=o(y+20),U=o(y+8),q=o(y+11),Y=new Path2D;Y.moveTo(D-S*.28,788),Y.bezierCurveTo(D-S*.13,768-C*.34,D-S*.02,768-C*.45,D+S*.09,768-C*.52),Y.lineTo(D+S*.16,768-C*(.59+H*.08)),Y.quadraticCurveTo(D+S*.09,768-C*.7,D+S*.24,768-C*.75),Y.lineTo(D+S*(.2+.13*q),A+C*(.13+.1*U)),Y.quadraticCurveTo(D+S*.33,A+C*(.02+.09*H),D+S*.39,A+C*(.03+.09*q)),Y.lineTo(M+S*(.01+.08*U),A+C*(.018+.07*q)),Y.quadraticCurveTo(M+S*.21,A-C*(.02+.05*H),M+S*(.25+.08*q),A+C*(.06+.05*U)),Y.lineTo(M+S*(.3+.08*U),A+C*.22),Y.quadraticCurveTo(M+S*.46,A+C*.25,M+S*.46,768-C*.63),Y.lineTo(N+S*.08,768-C*.59),Y.quadraticCurveTo(N+S*.2,768-C*.4,N+S*.18,768-C*.32),Y.bezierCurveTo(N+S*.25,768-C*.26,N+S*.38,749,N+S*.42,788),Y.closePath();const J=r.createLinearGradient(0,A,0,768);J.addColorStop(0,a[y%4]),J.addColorStop(.53,c[y%4]),J.addColorStop(1,l),r.fillStyle=J,r.fill(Y),r.save(),r.clip(Y);const ee=new Path2D;ee.moveTo(M+S*.13,A-12),ee.bezierCurveTo(M+S*.12,A+C*.25,M+S*.34,A+C*.32,M+S*.15,A+C*.5),ee.lineTo(M+S*.42,A+C*.63),ee.lineTo(N+S*.48,783),ee.lineTo(N+S*.7,A-10),ee.closePath();const Q=r.createLinearGradient(M-S*.12,A,M+S*.57,A+C*.12);Q.addColorStop(0,"rgba(147,110,143,0)"),Q.addColorStop(.4,"rgba(147,110,143,0.04)"),Q.addColorStop(1,"rgba(147,110,143,0.23)"),r.globalAlpha=e===0?.28:.42,r.fillStyle=Q,r.fill(ee),r.globalAlpha=e===0?.015:.028,r.strokeStyle="#fff0dc",r.lineWidth=e===0?3.2:4.2;for(let ne=1;ne<=5;ne++){const ce=A+C*(.14+.15*ne)+q*8;r.beginPath(),r.moveTo(D-18,ce+C*.019),r.bezierCurveTo(M-S*.23,ce-4,M+S*.1,ce+9,N+S*.27,ce+2),r.stroke()}r.restore()}if(e===0){const y=570+v*1536,_=345,b=new Path2D;b.moveTo(y-182,778),b.lineTo(y-152,_+132),b.quadraticCurveTo(y-138,_+37,y-91,_+11),b.quadraticCurveTo(y-15,_-29,y+47,_+1),b.quadraticCurveTo(y+110,_+12,y+139,_+73),b.lineTo(y+194,778),b.closePath(),b.moveTo(y-91,776),b.lineTo(y-48,_+126),b.quadraticCurveTo(y-26,_+62,y+12,_+59),b.quadraticCurveTo(y+60,_+62,y+71,_+135),b.lineTo(y+100,776),b.closePath();const w=r.createLinearGradient(0,_,0,768);w.addColorStop(0,"#bba8c6"),w.addColorStop(.6,"#cbb0c9"),w.addColorStop(1,"#e4cccf"),r.fillStyle=w,r.fill(b,"evenodd")}}const h=document.createElement("canvas");h.width=1536,h.height=768;const p=h.getContext("2d"),f=36,g=document.createElement("canvas");g.width=1536+2*f,g.height=768;const x=g.getContext("2d");x.drawImage(i,f,0),x.drawImage(i,f-1536,0),x.drawImage(i,f+1536,0),p.filter=e===0?"blur(4.6px)":"blur(2.9px)",p.drawImage(g,-f,0),p.filter="none",p.globalCompositeOperation="destination-in";const d=p.createLinearGradient(0,768*.43,0,768);d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(.5,"rgba(0,0,0,.96)"),d.addColorStop(.81,"rgba(0,0,0,.58)"),d.addColorStop(1,"rgba(0,0,0,.04)"),p.fillStyle=d,p.fillRect(0,0,1536,768),p.globalCompositeOperation="source-over";const m=new Xn(h);return m.colorSpace=Ot,m.minFilter=Zn,m.magFilter=cn,m}function jh(s,e){const t=[[0,1.25],[.1,1.29],[.21,1.22],[.28,1.12],[.31,1.21],[.35,1.15],[.43,1.05],[.48,.96],[.51,1.02],[.56,.94],[.62,.86],[.65,.9],[.7,.77],[.76,.73],[.8,.78],[.84,.68],[.89,.62],[.92,.65],[.96,.57],[.985,.47],[1,.4]],n=40,i=[],r=[],o=[],a=[];for(let u=0;u<t.length;u++){const[h,p]=t[u];for(let f=0;f<n;f++){const g=f/n*Ra,x=Math.cos(g),d=Math.sin(g),m=1+.12*Math.sin(g*5+s)+.08*Math.cos(g*3+s),v=.018*Math.sin(g*4+u*.7+s)+.009*Math.cos(g*6+s),y=h*(.14*Math.sin(s)+.07*Math.sin(h*5+s));i.push(Math.sign(x)*Math.abs(x)**.83*p*m+y,h+v*(.3+.7*h),Math.sign(d)*Math.abs(d)**.83*p*(e?.66:.88)*m);const _=.85+.11*h+.037*Math.cos(g+.8)-.068*(u%4===2?1:0)-.025*Math.sin(g*3+u*.8);if(r.push(_,_*.985,_*.985),o.push(f/n*2,h*2),u){const b=(u-1)*n+f,w=(u-1)*n+(f+1)%n;a.push(b,b+n,w,w,b+n,w+n)}}}const c=(t.length-1)*n;for(let u=1;u<n-1;u++)a.push(c,c+u+1,c+u);const l=new qt;return l.setAttribute("position",new _t(i,3)),l.setAttribute("color",new _t(r,3)),l.setAttribute("uv",new _t(o,2)),l.setIndex(a),l.computeVertexNormals(),l.computeBoundingBox(),l.computeBoundingSphere(),l}function Ln(s,e,t,n,i=!1){const o=[],a=[],c=[],l=[],u=[];for(let m=0;m<n.length-1;m++){const[v,y]=n[m],[_,b]=n[m+1],w=Math.max(1,Math.ceil((_-v)/.17));for(let M=0;M<w;M++){const S=M/w;u.push([v+(_-v)*S,y+(b-y)*S])}}u.push([n[n.length-1][0],n[n.length-1][1]]);const h=u[0][0],p=u[u.length-1][0],f=i?.62:.47+.09*Math.sin(s*1.73);for(let m=0;m<u.length;m++){const[v,y]=u[m],_=(v-h)/(p-h),b=Math.sin(Math.PI*_)**.35;for(let w=0;w<48;w++){const M=w/48*Ra,S=Math.cos(M),C=Math.sin(M),A=1+.074*Math.sin(M*3+s)+.042*Math.sin(M*5+s*.67+_*2)+.022*Math.cos(M*9+s+m*.26)+.027*Math.sin(M*2+_*5+s),D=Math.exp(-Math.pow((_-(.31+.12*Math.sin(M*1.6+s)))/.023,2))*Math.max(0,Math.cos(M*2.1+s))*.8,N=Math.exp(-Math.pow((_-(.72+.075*Math.sin(M*3.6+s*.9)))/.031,2))*Math.max(0,Math.sin(M*2.35+s*.4))*.75,H=(D+N)*b,U=1+.021*Math.sin(M*8.1+_*12+s)+.018*Math.cos(M*3.2-_*8.5),q=y*A*U*(1-.055*H),Y=Math.sign(S)*Math.abs(S)**f*e*.5*q+(1-_)*.16*Math.sin(s)+.04*b*Math.cos(s*_*2),J=Math.sign(C)*Math.abs(C)**f*t*.5*q+(1-_)*.12*Math.cos(s),ee=i&&m===u.length-1?0:.045*Math.sin(M*4+s+_*4)*b;o.push(Y,v+ee,J);const Q=.04*Math.sin(_*18.5+s*.4)+.035*Math.sin(_*7.2+M*.8),ne=.03*Math.sin(M*7.5+_*20+s)+.02*Math.cos(M*3-_*11),ce=Math.max(.57,Math.min(1,.8+.18*_+Q+ne-.1*H));if(a.push(ce,ce*(.96+.035*_),ce*(.89+.1*_)),c.push(w/48*e*1.12,v/1.68+s*.11),m){const ue=(m-1)*48+w,fe=(m-1)*48+(w+1)%48;l.push(ue,ue+48,fe,fe,ue+48,fe+48)}}}const g=(u.length-1)*48,x=o.length/3;o.push(0,p,0),a.push(.99,.97,.95),c.push(.5,.5);for(let m=0;m<48;m++)l.push(x,g+(m+1)%48,g+m);const d=new qt;return d.setAttribute("position",new _t(o,3)),d.setAttribute("color",new _t(a,3)),d.setAttribute("uv",new _t(c,2)),d.setIndex(l),d.computeVertexNormals(),d.computeBoundingBox(),d.computeBoundingSphere(),d}function Hy(s){const e=new qi([new L(-2.55,-.2,.07),new L(-2.05,1.6,-.08),new L(-1.42,3,.04),new L(-.45,3.55,.14),new L(.55,3.48,-.02),new L(1.6,2.7,.15),new L(2.25,1.3,0),new L(2.62,-.25,.08)]),t=new Li(e,42,.69,14,!1),n=t.attributes.position,i=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){const o=n.getX(r),a=n.getY(r),c=n.getZ(r),l=.04*Math.sin(o*3.2+a*2.2+s)+.025*Math.cos(c*5+a*4),u=Math.floor(r/15),h=Math.min(1,u/42),p=e.getPointAt(h),f=1+.18*Math.sin(h*16+s)+.12*Math.cos(h*9.1+s);n.setXYZ(r,p.x+(o-p.x)*f+l,p.y+(a-p.y)*f+l*.45,p.z+(c-p.z)*f+l*.6);const g=.89+.07*Math.sin(a*4.2+.4)+.035*Math.cos(o*3+s);i.set([g,g*.98,g*.96],r*3)}return t.setAttribute("color",new un(i,3)),t.computeVertexNormals(),t.computeBoundingSphere(),t}function Mc(s,e,t){const{z:n,floor:i,stride:r,parallax:o,variation:a}=t,c=[[-.42,4.1,6.8,3.8],[.1,2.1,8.6,2.7],[.37,3.6,9,2.4],[.04,3.1,4.5,3.9],[.36,3.2,7.2,2.5],[-.29,2.9,5,3.1]],l=new It,u=[jh(2+a,!1),jh(8+a,!0)],h=[-1,0,1].map(()=>{const p=new bt;for(let f=0;f<u.length;f++){const g=new fn(u[f],e,c.length/2);for(let x=0;x<g.count;x++){const[d,m,v,y]=c[f*g.count+x],_=Math.sin(a*2+x+f)*1.16;l.position.set(d*r+_,i-Math.abs(_)*.47,n+(x-1)*1.8+f),l.scale.set(m*(1+a*.026),v*(1+_*.11),y),l.rotation.set(0,_*.37,0),l.updateMatrix(),g.setMatrixAt(x,l.matrix);const b=.95+Math.sin(x*2.3+f-a)*.035;g.setColorAt(x,new Xe(b,b*.985,b))}g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),p.add(g)}return p.userData.cwBackdrop=!0,s.add(p),p});return(p,f=!0)=>{const g=p*o,x=Math.round((p-g)/r);for(let d=0;d<h.length;d++)h[d].visible=f,h[d].position.x=(x+d-1)*r+g}}function Gy(s){const e=new d0,{sky:t,paintSky:n}=By();e.background=t,e.fog=new va(Oy,18,53);const i=new Sn(36,1,.1,115),r=new GM({canvas:s,antialias:!0,powerPreference:"high-performance"}),o=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,a=()=>Math.min(window.devicePixelRatio||1,o?1.25:2);r.setPixelRatio(a()),r.outputColorSpace=Ot,r.toneMapping=Ul,r.toneMappingExposure=1.08,r.shadowMap.enabled=!0,r.shadowMap.type=Ir,r.shadowMap.autoUpdate=!1;const c=new Rm("#c9e5f2","#a56852",1.27);e.add(c);const l=new Sl("#ffdeba",3.05);l.castShadow=!0,l.shadow.mapSize.set(1536,1536),Object.assign(l.shadow.camera,{left:-13,right:13,top:8,bottom:-8,near:1,far:36}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.016,l.shadow.bias=-18e-5,l.shadow.radius=4,l.shadow.intensity=.9;const u=new Sl("#b7dcf3",.66);u.position.set(4,4.5,-4),e.add(l,l.target,u);const h=Df(),p=document.createElement("canvas");p.width=p.height=512;const f=p.getContext("2d"),g=f.createImageData(512,512);let x=19087;const d=()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296);for(let z=0;z<512;z++)for(let ge=0;ge<512;ge++){const Se=244+4*Math.sin(ge*.041+z*.062)+3*Math.cos(ge*.13-z*.054)+6*(d()-.5),Ee=(z*512+ge)*4;g.data[Ee]=Se,g.data[Ee+1]=Se*.995,g.data[Ee+2]=Se*.982,g.data[Ee+3]=255}f.putImageData(g,0,0);for(let z=0;z<28;z++){const ge=d()*512,Se=d()*512,Ee=8+d()*27,De=d()*Math.PI*2;f.save(),f.translate(ge,Se),f.rotate(De),f.beginPath(),f.moveTo(-Ee*.5,0),f.quadraticCurveTo(-Ee*.1,-2,Ee*.15,1),f.quadraticCurveTo(Ee*.35,3,Ee*.5,0),f.lineWidth=.9+d()*.65,f.strokeStyle="rgba(125,90,64,.12)",f.stroke(),f.translate(0,1.5),f.strokeStyle="rgba(255,255,255,.24)",f.stroke(),f.restore()}for(let z=0;z<126;z++){const ge=d()*512,Se=d()*512,Ee=.55+d()*1.45;f.beginPath(),f.ellipse(ge,Se,Ee,Ee*.72,d()*3.2,0,Ra),f.fillStyle="rgba(133,99,74,.075)",f.fill()}const m=new Xn(p);m.colorSpace=Ot,m.wrapS=m.wrapT=ei,m.anisotropy=4;const v=new Set,y=new Set,_=z=>(y.add(z),z),b=(z,ge=.94,Se=.82)=>{const Ee=new Xt({color:z,roughness:ge,metalness:0,vertexColors:!0,...h,map:m,normalScale:new Ae(Se,Se)});return v.add(Ee),Ee},w=(z,ge=.94)=>{const Se=new Xt({color:z,roughness:ge});return v.add(Se),Se},M=z=>{const ge=new um({color:z,vertexColors:!0,emissive:z,emissiveIntensity:.13});return v.add(ge),ge},S=vc[0].landscape.map(M),C=Mc(e,S[0],{z:-36,floor:-9.2,stride:45,parallax:.72,variation:11}),A=Mc(e,S[1],{z:-24,floor:-8.4,stride:36,parallax:.46,variation:3}),D=Mc(e,S[2],{z:-21.5,floor:-11.35,stride:38,parallax:.22,variation:0}),N=b("#c98b7d",.99,.38),H=_(Hy(4.3)),U=new bt;U.userData.cwBackdrop=!0,e.add(U);const q=new bt;q.userData.cwBackdrop=!0,e.add(q);const Y=b("#c98063",.99,.4),J=_(Ln(217,3.18,2.2,[[-4.5,.7],[-3.9,.92],[-3.5,.84],[-3.2,.98],[-2.85,.91],[-2.3,.8],[-1.7,.74],[-1.4,.8],[-.7,.63],[0,.5]])),ee=_(Ln(268,4,2.8,[[-5.1,.95],[-4.3,.83],[-3.8,.79],[-3.72,.91],[-2.8,.86],[-2.65,.76],[-2.1,.69],[-1.6,.73],[-.7,.52],[0,.46]]));for(let z=0;z<3;z++){const ge=new bt;ge.position.set(11+z*23,-1.9,-10.8-z%2*1.6),q.add(ge);for(let Se=0;Se<2;Se++){const Ee=new Lt(Se?ee:J,Y);Ee.position.set(Se*2.55-.8,Se?-.55:-1.08,Se*.28),Ee.rotation.y=(z-Se)*.16,Ee.scale.set(Se?.83:1,1+z%2*.13,1),ge.add(Ee)}}const Q=[],ne=[];for(const z of[0,1]){const ge=zy(4.8+z*3.5,z);Q.push(ge);const Se=new Gn({map:ge,transparent:!0,opacity:z===0?.71:.88,depthWrite:!1,alphaTest:.008,toneMapped:!1,fog:!1});v.add(Se);const Ee=z===0?65:49,De=z===0?28:23,Ne=_(new li(Ee,De)),st=new bt;for(let wt=-1;wt<=1;wt++){const Ke=new Lt(Ne,Se);Ke.position.x=wt*Ee,Ke.renderOrder=z,st.add(Ke)}st.position.set(0,z===0?-.1:-2.6,z===0?-40:-29),st.userData.cwBackdrop=!0,e.add(st),ne.push({group:st,width:Ee,parallax:z===0?.76:.54})}const ce=_(new li(200,13)),ue=new Yi({transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{hazeColor:{value:new Xe("#f2c6bc")}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 hazeColor;varying vec2 vUv;void main(){float f=pow(1.-smoothstep(.10,.86,vUv.y),1.55)*.38;gl_FragColor=vec4(hazeColor,f);}"});v.add(ue);const fe=new Lt(ce,ue);fe.position.set(0,-3.65,-11.8),fe.renderOrder=3,fe.userData.cwBackdrop=!0,e.add(fe);for(let z=0;z<4;z++){const ge=new Lt(H,N);ge.position.set(z*45-32,-7.35,-23.1-z%2*3.5),ge.scale.set(1.46+z%2*.15,1.42+z%3*.12,1.45),ge.rotation.y=(z%2-.5)*.27,U.add(ge)}const j=b("#af563d"),he=b("#a7442f"),B=b("#c2744b"),X=b("#df8954",.98,.66),G=[b("#dc8957",.99,1.02),b("#c6a355",.99,.98),b("#b5788c",.99,1.02)],R=[b("#b16248"),b("#a07a43"),b("#8f586f")],O=w("#527b49"),I=w("#78974f"),K=w("#3d6a49"),se=w("#e9b769"),W=w("#eac4a0"),Z=w("#77493a"),oe=w("#cf7755",.99);oe.side=kn;const we=ky(),be=new Gn({map:we,transparent:!0,depthWrite:!1});v.add(be);const V=_(new li(1,1)),de=[j,he,B],xe=[0,1,2].map(z=>_(Ln(20+z*4,2.52+z*.03,2.24-z*.05,[[-.46,.72],[-.4,.86],[-.3,.95],[-.15,1],[-.065,.98],[0,.91]],!0))),le=[0,1,2].map(z=>_(Ln(43+z*7,2.31,2.03,[[-.65,.4+z*.05],[-.52,.57],[-.36,.7+z*.08],[-.25,.76],[-.19,.82],[-.02,.94],[.14,.96],[.27,.91]],!1))),Pe=[xe,...[1,2,3,4].map(z=>[0,1,2].map(ge=>_(Iy(z,ge))))],k=[],Ye=[[[-5.4,.77],[-4.75,.82],[-4.08,.94],[-3.62,.83],[-3.46,.7],[-2.8,.79],[-2.65,.83],[-2,.92],[-1.91,.77],[-1.2,.89],[-.49,.91]],[[-5.7,.62],[-5,.7],[-4.54,.91],[-4.43,.83],[-3.71,.68],[-3.5,.65],[-2.82,.76],[-2.39,.95],[-2.21,.83],[-1.36,.85],[-.49,.89]],[[-5.3,.91],[-4.55,.97],[-3.98,.74],[-3.83,.69],[-3.2,.82],[-2.85,.92],[-2.55,.8],[-1.98,.74],[-1.23,.97],[-.49,.92]],[[-5.8,.56],[-5,.67],[-4.8,.65],[-4.2,.84],[-3.8,.72],[-3.1,.77],[-2.8,.87],[-2.1,.73],[-1.7,.8],[-.49,.91]],[[-5.4,.96],[-4.8,.96],[-4.4,.86],[-3.9,.89],[-3.27,.8],[-2.99,.86],[-2.3,1],[-1.89,.94],[-1.26,.87],[-.49,.89]],[[-5.5,.65],[-4.9,.79],[-4.23,.76],[-3.89,.95],[-3.64,.89],[-3,.69],[-2.75,.76],[-2.25,.93],[-1.6,.81],[-.49,.93]]].map((z,ge)=>_(Ln(61+ge*17,2.33+ge%3*.12,2.03,z,!1)));let rt=0;const Le=_(Ln(146,1.12,1.41,[[-.38,.52],[-.27,.76],[-.12,1],[0,.89]],!0)),ft=b("#c96943",.99,1.1);let Ve=!1;const tt=z=>{if(z!==Ve){Ve=z;for(const ge of k)ge.support.visible=!z&&P<=0,ge.decor.visible=!z&&P<=0}};let P=-1;for(const z of le){const ge=z.attributes.position,Se=z.attributes.color,Ee=z.boundingBox.max.y;for(let De=0;De<ge.count;De++){const Ne=(ge.getY(De)-Ee+.14)/.18,st=1-.41*Math.exp(-Ne*Ne);Se.setXYZ(De,Se.getX(De)*st,Se.getY(De)*st,Se.getZ(De)*st)}}const T=(z,ge,Se,Ee,De,Ne,st=!0)=>{const wt=new Lt(ge,Se);return wt.position.set(Ee,De,Ne),wt.castShadow=wt.receiveShadow=st,z.add(wt),wt};function ie(z){const ge=Mt.euclideanModulo(z,3),Se=new bt,Ee=T(Se,le[ge],R[ge],-.035,-.55,-.052);Ee.rotation.set(0,-.05+ge*.05,-.02+ge*.02);const De=T(Se,Pe[Math.max(0,P)][ge],G[ge],0,0,0);Ee.visible=P<=0;const Ne=(Math.floor(rt/3)+rt%3*2)%Ye.length;rt++;const st=T(Se,Ye[Ne],ft,0,-.22,-.04);st.visible=!Ve&&P<=0,st.rotation.y=(Ne-2.5)*.085,st.scale.set(.94+Ne%3*.08,1+Ne%2*.042,.93+Ne%3*.055);const wt=new bt;Se.add(wt),wt.visible=!Ve&&P<=0;for(let Ke=0;Ke<2+Ne%3;Ke++){const Gt=T(wt,Me,Ke%2?W:X,-.76+Ke*.16,.055,-.49-Ne%2*.13);Gt.scale.set(.075+Ke*.018,.04+Ke*.012,.055+Ke*.013),Gt.rotation.set(.2*Ke,Ke*.5,.12*Ke)}if(Ne===1||Ne===3||Ne===5){const Ke=Ne===1?.83:-.88;for(let Gt=0;Gt<4;Gt++)Ce(wt,Gt%2?I:O,Ke+(Gt-1.5)*.055,.13,-.73,.046,.17+Gt%2*.06,.045,(Gt-1.5)*-.32)}return(Ne===0||Ne===2||Ne===5)&&(T(wt,Le,ft,Ne===2?-.81:.79,-1.63,-.1).rotation.set(.045,Ne*.11,-.07+Ne*.02),T(wt,Me,B,Ne===2?-1.04:.97,-1.58,.06).scale.set(.15,.11,.13)),Se.userData.cwStone=!0,k.push({top:De,root:Ee,support:st,decor:wt,variant:ge}),Se}const Re=_(Cy()),ye=Py(),Ue=X.clone();Object.assign(Ue,ye),Ue.normalScale.set(1.34,1.34),v.add(Ue);const Oe=T(e,Re,Ue,-4.05,0,-.23),_e=[[],[],[]],me=new It,ve=[{h:1.52,w:[3.55,3.83,3.8],shift:0},{h:1.7,w:[2.94,4.38,4],shift:-.09},{h:2.16,w:[4.07,3.2,4.1],shift:-.12}];let F=-.43;for(let z=0;z<ve.length;z++){const{h:ge,w:Se,shift:Ee}=ve[z];let De=1.19+Ee;for(let Ne=0;Ne<Se.length;Ne++){const st=Se[Ne],wt=Ln(102+z*17+Ne*9,st,3.46+z*.09,[[-ge,.71],[-ge*.93,.85],[-ge*.77,.94],[-ge*.56,1],[-ge*.34,.99],[-ge*.17,.96],[0,.89]]);wt.computeBoundingBox();const Ke=wt.boundingBox.max.x;me.position.set(De-Ke,F+.035*Math.sin(Ne*2.4+z),-.24+Ne*.028+z*.05),me.rotation.set(0,.012*Math.sin(Ne*2+z),.016*Math.cos(Ne*2.1+z)),me.scale.set(1,1,1),me.updateMatrix(),_e[(z+Ne)%3].push(wt.clone().applyMatrix4(me.matrix)),De-=st*.9,wt.dispose()}F-=ge*.91}for(let z=0;z<3;z++){const ge=Ea(_e[z]);ge&&T(e,_(ge),de[z],0,0,0);for(const Se of _e[z])Se.dispose()}const Me=_(new ya(1,2)),pe=_(new wn(1,10,7)),ke=_(new us(.07,.12,1,8)),Ce=(z,ge,Se,Ee,De,Ne,st,wt,Ke,Gt=!0)=>{const vn=T(z,pe,ge,Se,Ee,De,Gt);return vn.scale.set(Ne,st,wt),vn.rotation.z=Ke,vn},Fe=(z,ge,Se,Ee,De,Ne,st,wt)=>{const Ke=T(z,Me,ge,Se,Ee,De);Ke.scale.set(Ne,st,wt),Ke.rotation.set(.18,Se*.7,De*.2)},et=(z,ge,Se,Ee,De,Ne)=>{const st=T(z,V,be,ge,Se,Ee,!1);st.rotation.x=-Math.PI*.5,st.scale.set(De,Ne,1)},ut=document.createElement("canvas");ut.width=ut.height=128;const Ie=ut.getContext("2d"),je=Ie.createRadialGradient(64,64,7,64,64,62);je.addColorStop(0,"rgba(64,30,20,.84)"),je.addColorStop(.33,"rgba(73,34,20,.65)"),je.addColorStop(.68,"rgba(80,39,26,.25)"),je.addColorStop(1,"rgba(80,39,26,0)"),Ie.fillStyle=je,Ie.fillRect(0,0,128,128);const lt=new Xn(ut);lt.colorSpace=Ot;const He=new Gn({map:lt,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});v.add(He);const pt=new Lt(V,He);pt.rotation.x=-Math.PI*.5,pt.renderOrder=1,e.add(pt);const Yt=He.clone();v.add(Yt);const jt=new Lt(V,Yt);jt.rotation.x=-Math.PI*.5,jt.renderOrder=1,e.add(jt);const ii=new lu,Ii=new L(0,-1,0),Zi=new L;function Ji(z,ge,Se){const Ee=[Oe,...k.filter(Ne=>{var st;return((st=Ne.top.parent)==null?void 0:st.visible)&&Math.abs(Ne.top.parent.position.x-z)<2.75}).map(Ne=>Ne.top)];for(const Ne of Ee)Ne.updateWorldMatrix(!0,!1);Zi.set(z,Se+2.1,ge),ii.set(Zi,Ii),ii.far=4.1;const De=ii.intersectObjects(Ee,!1).find(Ne=>Math.abs(Ne.point.y-Se)<.17);return De==null?void 0:De.point.y}function fs(z,ge,Se,Ee){const De=Math.abs(z-Se),Ne=Math.max(0,ge-Ee),st=(1-Mt.smoothstep(De,.27,.77))*(1-Mt.smoothstep(Ne,.05,.8)),wt=Ji(z,.04,Ee);pt.visible=st>.015&&wt!==void 0,jt.visible=!1;const Ke=document.documentElement.dataset;if(Ke.nickShadowVisible=String(pt.visible),Ke.nickShadowOpacity=String(st),!pt.visible)return;pt.position.set(z,wt+.024,.04),pt.scale.set(1.03+Ne*.28,.76+Ne*.19,1),He.opacity=st*.91;const Gt=z+.46+Ne*.26,vn=-.28-Ne*.12,hr=Ji(Gt,vn,Ee);hr!==void 0&&Math.abs(z-Se)<.8&&(jt.visible=!0,jt.position.set(Gt,hr+.023,vn),jt.scale.set(1.42+Ne*.27,.62+Ne*.18,1),jt.rotation.set(-Math.PI*.5,0,.47),Yt.opacity=st*.52),Ke.nickShadowReceiverY=String(wt),Ke.nickShadowX=String(z),Ke.shadowTestOff==="true"&&(pt.visible=!1,jt.visible=!1)}const Tn=new bt;Tn.position.set(-5.9,0,-.85),e.add(Tn),et(e,-5.9,.009,-.74,2.75,1.6);for(let z=0;z<11;z++){const ge=z*2.39,Se=.37+Math.sin(z*1.76)*.13,Ee=.4+z%5*.155,De=.13+z%3*.027,Ne=Ce(Tn,[O,K,I][z%3],Math.cos(ge)*Se,Ee*.67,Math.sin(ge)*Se,De,Ee,.105,-Math.cos(ge)*(.37+Se));Ne.rotation.x=Math.sin(ge)*.46}const mi=T(e,ke,Z,-6.62,.58,-.97);mi.scale.set(.37,1.13,.37),mi.rotation.z=.12;for(let z=0;z<5;z++){const ge=Ce(e,se,-6.69+Math.sin(z*2.45)*.13,1.16+z*.066,-.97,.15-z*.013,.058,.074,Math.cos(z)*.32);ge.rotation.y=z*1.7}for(let z=0;z<18;z++){const ge=-8.75+z*.52,Se=.075+z%4*.025,Ee=z%2?.84+.08*Math.sin(z):-1.47;Fe(e,z%3?W:Z,ge,.034+Se*.15,Ee,Se,Se*.56,Se*.72)}const ji=_(Ln(73,3.3,1.3,[[-.38,.65],[-.29,.81],[-.14,1],[0,.91]],!0)),hn=T(e,ji,j,-4.5,-2.08,1.51);hn.rotation.z=-.035;for(let z=0;z<4;z++){const ge=_(Ln(81+z*7,.42+z*.1,.5+z*.075,[[-.24,.56],[-.16,.95],[.06,1],[.19,.82],[.26,.5]],!1)),Se=-5.65+z*.26;T(e,ge,z%2?B:j,Se,-1.98,1.84+z%2*.13)}const Un=new bt;Un.position.set(-3.57,-2.08,1.68),e.add(Un);const ps=w("#3f7547");for(let z=0;z<8;z++){const ge=z*2.4,Se=Math.sin(ge)*.16,Ee=Math.cos(ge)*.12,De=.32+.1*(z%3);Ce(Un,z%3?ps:I,Ee,De*.62,Se,.085,De,.078,-Math.cos(ge)*.62).rotation.x=Math.sin(ge)*.52}for(let z=0;z<3;z++){const ge=new bt;ge.position.set(-7.9+z*.32,0,-1.23),e.add(ge);for(let Se=0;Se<5;Se++){const Ee=.18+.065*(Se%3);Ce(ge,Se%2?I:O,Math.sin(Se*2)*.1,Ee*.6,Math.cos(Se*2)*.07,.046,Ee,.047,Math.sin(Se*2)*.54)}}const gi=new bt;gi.position.set(-7.65,0,-.95),e.add(gi);const _i=w("#a2653c"),ms=new us(.07,.1,1,10);_(ms);function Qi(z,ge,Se){const Ee=T(gi,ms,_i,0,0,0);Ee.position.copy(z).add(ge).multiplyScalar(.5);const De=ge.clone().sub(z);Ee.scale.set(Se,De.length(),Se),Ee.quaternion.setFromUnitVectors(new L(0,1,0),De.normalize())}Qi(new L(0,0,0),new L(-.02,.95,.01),1.45);const es=[[-.4,1.33,0],[.25,1.49,-.08],[.42,1.23,.14]];for(let z=0;z<es.length;z++){const[ge,Se,Ee]=es[z],De=new L(ge,Se,Ee);Qi(new L(-.02,.72+z*.06,.01),De,.85);for(let Ne=0;Ne<7;Ne++){const st=Ne*2.39,wt=.15+Ne%3*.06,Ke=Ce(gi,Ne%3?O:I,ge+Math.cos(st)*.1,Se+wt*.45,Ee+Math.sin(st)*.1,.045,wt,.05,-Math.cos(st)*.84);Ke.rotation.x=Math.sin(st)*.62}}const ts=new bt;ts.position.set(-.83,0,-1.37),e.add(ts);const xi=[_(Ln(231,.68,.49,[[-.23,.7],[-.14,1],[0,.72]],!0)),_(Ln(234,.46,.34,[[-.17,.66],[-.09,1],[0,.71]],!0)),_(Ln(241,.29,.26,[[-.12,.65],[-.06,1],[0,.65]],!0))];let gs=0;for(let z=0;z<xi.length;z++){const ge=xi[z],Se=-ge.boundingBox.min.y;gs+=Se*.9;const Ee=T(ts,ge,z===1?B:j,Math.sin(z*1.3)*.04,gs,0);Ee.rotation.y=z*.35}const ns=T(e,ke,Z,-2.58,.7,-1.17);ns.scale.set(.5,1.4,.49),ns.rotation.z=-.067,Ce(e,se,-2.535,1.45,-1.17,.083,.089,.086,0);const E=_(new li(.68,.32,8,3));E.translate(.34,0,0);const $=T(e,E,oe,-2.54,1.19,-1.15),ae=$.geometry.attributes.position,re=$.geometry.attributes.normal,te=new Float32Array(ae.count);for(let z=0;z<ae.count;z++){const ge=ae.getX(z)/.68,Se=ae.getY(z)/.16;ae.setX(z,ae.getX(z)-.13*(1-Math.abs(Se))*ge**5),ae.setY(z,ae.getY(z)*(1-ge*.21)-.041*ge),te[z]=ge}const ze=w("#faf1e1"),qe=_(new wn(1,22,16)),Be=qe.attributes.position;for(let z=0;z<Be.count;z++){const ge=Be.getX(z),Se=Be.getY(z),Ee=Be.getZ(z),De=1+.037*Math.sin(ge*7+Se*3+Ee*5)+.023*Math.sin(Ee*8-ge*3);Be.setXYZ(z,ge*De,Se*De,Ee*De)}qe.computeVertexNormals(),qe.computeBoundingSphere();const Ge=[];for(let z=0;z<5;z++){const ge=new bt,Se=5+z%2,Ee=new fn(qe,ze,Se);for(let De=0;De<Se;De++){const Ne=.72+Math.sin(De*1.6+z)*.15,st=Math.sin(De/(Se-1)*Math.PI);me.position.set((De-(Se-1)/2)*.5,st*(.4+z*.018),Math.cos(De)*.08),me.scale.set(Ne,.34+st*.39,.48+st*.16),me.rotation.z=.02*De,me.updateMatrix(),Ee.setMatrixAt(De,me.matrix)}Ee.computeBoundingSphere(),ge.add(Ee),ge.position.set(0,4.2+z%3*1.65,-22-z%3*5),ge.scale.setScalar(.8+z%3*.32),Ge.push(ge),ge.userData.cwBackdrop=!0,e.add(ge)}const Qe=_(Ln(57,4.7,2.8,[[-1.8,.65],[-1.35,.78],[-.95,.84],[-.65,.94],[-.27,1],[0,.96],[.35,.81]],!1)),ot=new fn(Qe,b("#ffffff",.98,.76),15),yt=new fn(Me,w("#ffffff"),35),$e=new fn(pe,w("#ffffff"),45),mt=["#b97b61","#945541","#8d523f"].map(z=>new Xe(z)),zt=["#c8976f","#ecc494","#865a48"].map(z=>new Xe(z)),Pt=["#657650","#859164","#a3a374"].map(z=>new Xe(z)),xt=new It;let Jt=Number.NaN;for(const z of[ot,yt,$e])z.frustumCulled=!1,z.instanceMatrix.setUsage(Xs),z.userData.cwBackdrop=!0,e.add(z);function Je(z){const ge=Math.round(z/8.5);if(ge!==Jt){Jt=ge;for(let Se=0;Se<5;Se++){const Ee=ge+Se-2,De=Mt.euclideanModulo(Ee,5),Ne=Ee*8.5+3.45,st=-2.84+Math.sin(Ee*1.72)*.41,wt=-6.85+Math.sin(Ee*.81)*.55;for(let Ke=0;Ke<3;Ke++)xt.position.set(Ne+Ke*.4,st-.31-Ke*1.13,wt-Ke*.22),xt.rotation.set(0,.12+.075*Math.sin(Ee+Ke),Ke*.035),xt.scale.set(1-Ke*.12,1+Ke*.22,1-Ke*.12),xt.updateMatrix(),ot.setMatrixAt(De*3+Ke,xt.matrix),ot.setColorAt(De*3+Ke,mt[Ke]);for(let Ke=0;Ke<7;Ke++){const Gt=.065+.09*(.5+.5*Math.sin(Ke*3.3+Ee));xt.position.set(Ne-1.2+Ke*.36,st+Gt*.29,wt+.65+Math.cos(Ke*2.31)*.22),xt.scale.set(Gt,Gt*.55,Gt*.82),xt.rotation.set(.09,Ke*1.12,Ke*.21),xt.updateMatrix(),yt.setMatrixAt(De*7+Ke,xt.matrix),yt.setColorAt(De*7+Ke,zt[Ke%zt.length])}for(let Ke=0;Ke<9;Ke++){const Gt=Math.floor(Ke/3),vn=Ke%3-1,hr=.16+.07*(1-Math.abs(vn))+.07*Math.sin(Ee+Ke);xt.position.set(Ne-1.25+Gt*.86+vn*.11,st+hr*.6,wt-.05-Gt*.22),xt.rotation.set(vn*.14,Gt*.5,-vn*.47),xt.scale.set(.07+.022*Math.abs(vn),hr,.073),xt.updateMatrix(),$e.setMatrixAt(De*9+Ke,xt.matrix),$e.setColorAt(De*9+Ke,Pt[Ke%Pt.length])}}for(const Se of[ot,yt,$e])Se.instanceMatrix.needsUpdate=!0,Se.instanceColor.needsUpdate=!0}}const Qt=w("#caa6a1"),At=w("#dec0ab"),dn=new fn(_(new wn(1,20,8)),Qt,9),Ht=new fn(pe,At,16);dn.frustumCulled=Ht.frustumCulled=!1,dn.instanceMatrix.setUsage(Xs),Ht.instanceMatrix.setUsage(Xs),dn.userData.cwBackdrop=!0,Ht.userData.cwBackdrop=!0,e.add(dn,Ht);const An=Fy(e),Te=new It;let Ze=Number.NaN;function nt(z,ge){const Se=Math.floor(z/4.6);if(Se!==Ze){Ze=Se;for(let Ee=0;Ee<dn.count;Ee++){const De=(Se+Ee-4)*4.6,Ne=De*.13;Te.position.set(De,-8.7,-4.1+Math.sin(Ne)*1.45),Te.scale.set(3.4,.12,1.52+Math.cos(Ne)*.21),Te.rotation.set(0,-Math.cos(Ne)*.18,0),Te.updateMatrix(),dn.setMatrixAt(Ee,Te.matrix)}dn.instanceMatrix.needsUpdate=!0}for(let Ee=0;Ee<Ht.count;Ee++){const De=z+Mt.euclideanModulo(Ee*2.7+ge*.41-z,43.2)-21.6,Ne=De*.13;Te.position.set(De,-8.575,-4.1+Math.sin(Ne)*1.45+Math.sin(Ee*3.1)*.64),Te.scale.set(.18+Ee%4*.14,.012,.027),Te.rotation.set(0,-Math.cos(Ne)*.18,0),Te.updateMatrix(),Ht.setMatrixAt(Ee,Te.matrix)}Ht.instanceMatrix.needsUpdate=!0}let ht=0,Nt=!0,St=!1,at=Number.NaN,Vt=0,pn=0,Bt,mn=9,gn=7;const vi=new Xe,ro=[j,he,B,X];function lr(z){if(z===Bt)return;Bt=z;const ge=z===null?-1:Math.max(0,Math.min(4,Math.floor((z-1)/5))),Se=ge<=0?{...vc[0],sky:["#6395c2","#a9c8dd","#f8e5ca","#eeb5a7"],glow:"#fff0be",fog:"#f0d3ce",landscape:["#b9a9c6","#c49da9","#d8a49e"],bank:["#cf6940","#c45836","#d17b48","#e8a267"],stone:["#df9a63","#d3ae68","#c98783"],seam:["#b9684b","#b9694b","#b36649"],stream:["#c7a8a7","#f1d3b5"],key:"#ffd9b2",keyHeight:8.2,fill:"#b4d9fa",cloud:"#fff0dc",motif:["#537b49","#b6533e","#dcb16b"],accent:"#f8cd8a"}:vc[Math.max(0,ge)];U.visible=ge<=0,fe.visible=ge<=0,q.visible=ge<=0;for(const De of ne)De.group.visible=ge<=0;const Ee=z===null?0:(z-1)%5/4;if(P!==ge){P=ge;for(const{top:De,root:Ne,support:st,decor:wt,variant:Ke}of k)De.geometry=Pe[Math.max(0,P)][Ke],Ne.visible=P<=0,st.visible=P<=0&&!Ve,wt.visible=P<=0&&!Ve}n(z===null?void 0:Se,z??0,P),vi.set(Se.accent),e.fog.color.set(Se.fog).lerp(vi,Ee*.075);for(let De=0;De<ro.length;De++)ro[De].color.set(Se.bank[De]).lerp(vi,Ee*(De===3?.12:.055));Ue.color.copy(X.color);for(let De=0;De<G.length;De++)G[De].color.set(Se.stone[De]).lerp(vi,Ee*.15),R[De].color.set(Se.seam[De]),S[De].color.set(Se.landscape[De]).lerp(vi,Ee*.07),S[De].emissive.copy(S[De].color),mt[De].set(P<=0?["#bd745c","#b66b54","#ab624e"][De]:Se.bank[De]).lerp(vi,Ee*.05),Pt[De].set(P<=0?["#657650","#859164","#a3a374"][De]:Se.motif[0]).lerp(vi,De*.075);l.color.set(Se.key),mn=z===null?9:Se.keyHeight+Ee*(ge===0?2.9:1.1),gn=P===2?10.6:7,c.color.set(P<=0?"#c9e5f2":Se.fill),c.groundColor.set(P<=0?"#b87a64":Se.bank[2]),c.intensity=P>=3?1.23:1.35,u.color.set(Se.fill),ze.color.set(Se.cloud);for(const De of Ge)De.visible=P!==4;oe.color.set(P<=0?"#cf7755":Se.motif[1]),Qt.color.set(Se.stream[0]),At.color.set(Se.stream[1]),An.setStage(P<=0?-1:P,z??0,Se),An.setCheckpoint(!1,!1,0,0),Jt=Number.NaN,at=Number.NaN,Nt=!0}function ur(z,ge,Se){C(z,P>0),A(z,P>0),D(z);for(const Ne of ne)Ne.group.position.x=Math.round(z*(1-Ne.parallax)/Ne.width)*Ne.width+z*Ne.parallax;U.position.x=Math.round(z*.54/62)*62+z*.46,fe.position.x=z,nt(z,ge),An.update(z,ge),St=Se;const Ee=Math.round(z*4)/4;Ee!==at&&(at=Ee,l.position.set(Ee-gn,mn,7.8),l.target.position.set(Ee,-1.6,0),Nt=!0);const De=ge*.19;for(let Ne=0;Ne<Ge.length;Ne++){const st=Ne*12.3+Math.sin(Ne*2.1)*1.9+De;Ge[Ne].position.x=z+Mt.euclideanModulo(st-z*.55+28,64)-28}Je(z),Tn.rotation.z=.028*Math.sin(ge*1.5);for(let Ne=0;Ne<ae.count;Ne++){const st=te[Ne],wt=st*5.1-ge*4.3,Ke=Math.sin(wt),Gt=(Ke+st*5.1*Math.cos(wt))*.125,vn=Math.hypot(Gt,1);ae.setZ(Ne,Ke*.085*st),re.setXYZ(Ne,-Gt/vn,0,1/vn)}ae.needsUpdate=!0,re.needsUpdate=!0}function oo(){if(r.shadowMap.needsUpdate=ht%2===0&&(Nt||St||ht%4===0),r.render(e,i),ht%20===0){const z=document.documentElement.dataset;z.artDrawCalls=String(r.info.render.calls),z.artTriangles=String(r.info.render.triangles)}ht%2===0&&(Nt=!1),ht++}function Pa(z,ge){const Se=a();z===Vt&&ge===pn&&Se===r.getPixelRatio()||(Vt=z,pn=ge,r.setPixelRatio(Se),r.setSize(z,ge,!1),i.aspect=z/Math.max(1,ge),i.updateProjectionMatrix())}function La(){An.dispose(),e.traverse(z=>{z instanceof fn&&z.dispose(),z instanceof Lt&&y.add(z.geometry)});for(const z of y)z.dispose();for(const z of v)z.dispose();h.normalMap.dispose(),h.roughnessMap.dispose(),m.dispose();for(const z of Q)z.dispose();we.dispose(),lt.dispose(),ye.map.dispose(),ye.normalMap.dispose(),ye.roughnessMap.dispose(),t.dispose(),l.shadow.dispose(),r.dispose(),e.clear()}return lr(null),{scene:e,renderer:r,camera:i,clayMaps:h,makeStone:ie,setArtBranching:tt,updateFootContact:fs,update:ur,render:oo,resize:Pa,dispose:La,setStage:lr,setCheckpoint:An.setCheckpoint}}const Uf=s=>Mt.clamp(s,0,1),Rl=s=>(s=Uf(s),s*s*(3-2*s)),Hi=(s,e,t)=>s+(e-s)*t,Qh=s=>s.replace(/[^A-Za-z0-9]/g,"").toLowerCase(),yc=2.91,Sc=.7,Jo=14;function Vy(s){return s<5.2?s:s<6.8?5.2+2*(s-5.2):s<9.7?s+1.6:s<11.3?11.3+2*(s-9.7):s+3.2}const bc=new L(0,1,0);function ed(s,e){for(let t=1;t<e.length;t++)if(s<e[t][0])return Hi(e[t-1][1],e[t][1],Rl((s-e[t-1][0])/(e[t][0]-e[t-1][0])));return e.at(-1)[1]}function pa(s){return{from:s,to:s,u:1,lift:0}}function td(s,e,t,n,i,r=!1){const o=t/4,a=s-e,c=Math.min(3,Math.floor(a/o)),l=Uf((a-c*o)/o),u=r?["R","L","R","L"]:["L","R","L","R"],h=[n,Hi(n,i,.33),Hi(n,i,.66),i,i];let p=n,f=n;for(let v=0;v<c;v++)u[v]==="L"?p=h[v+1]:f=h[v+1];const g=u[c],x={from:g==="L"?p:f,to:h[c+1],u:Rl(l),lift:.026*Math.sin(Math.PI*l)**2},d=[n,Hi(n,i,.165),Hi(n,i,.495),Hi(n,i,.83),i],m=Hi(d[c],d[c+1],Rl(l));return{heading:m,phase:r?"turn-back":"turn-toward-viewer",pitch:0,yaw:Mt.clamp((i-m)*.33,-.26,.26),swing:g,left:g==="L"?x:pa(p),right:g==="R"?x:pa(f),step:c+1}}function wc(s){const e=Vy((s%Jo+Jo)%Jo),t=ed(e,[[0,-.11],[.85,-.31],[2.1,-.25],[2.85,.05],[3.55,.39],[4.55,.31],[5.2,.05],[8.4,-.025],[9.2,-.08],[10.7,.015],[11.3,.025],[14.5,0],[15.3,-.1],[17.2,-.11]]);let n;if(e>=5.2&&e<8.4)n=td(e,5.2,3.2,yc,Sc);else if(e>=11.3&&e<14.5)n=td(e,11.3,3.2,Sc,yc,!0);else{const i=e>=8.4&&e<11.3?Sc:yc,r=e<2.4?"look-up-at-sun":e<5.2?"look-down-over-cliff":e<11.3?"three-quarter-pause":"look-out-across-canyon",o=ed(e,[[0,-.08],[.85,-.25],[2.2,-.21],[3.5,-.36],[4.45,-.3],[5.2,-.27],[8.4,0],[9.4,.06],[10.7,.03],[11.3,.27],[14.5,0],[15.5,.08],[17.2,-.08]]);n={heading:i,phase:r,pitch:t,yaw:o,swing:"none",left:pa(i),right:pa(i),step:0}}return n.pitch=t,n}function Wy(s){const e=new Map;for(const[d,m]of s)e.set(d,{p:m.position.clone(),q:m.quaternion.clone(),s:m.scale.clone()});let t=0,n=0,i=!1,r=wc(0);const o=[...s.keys()].filter(d=>/def(thigh|shin|foot|toe|pelvis)/.test(d)),a=d=>s.get(Qh(d)),c=d=>d.getWorldPosition(new L),l=d=>d.getWorldQuaternion(new ln);function u(d,m){const v=d.parent,y=v?l(v).invert().multiply(m):m;d.quaternion.copy(y),d.updateWorldMatrix(!0,!0)}function h(d,m,v=!1){const y=s.get(d),_=e.get(d);!y||!_||(y.position.lerp(_.p,m),v||(y.quaternion.slerp(_.q,m),y.scale.lerp(_.s,m)))}function p(d,m,v,y){const _=a("DEF-thigh."+m),b=a("DEF-shin."+m),w=a("DEF-foot."+m),M=c(_),S=c(b),C=c(w),A=S.clone().sub(M),D=C.clone().sub(S),N=C.clone().sub(M).normalize(),H=A.clone().addScaledVector(N,-A.dot(N)).normalize(),U=A.clone().cross(D).normalize(),q=Hi(v.from,v.to,v.u)-y,Y=d.worldToLocal(C.clone()).applyAxisAngle(bc,q),J=new L(Y.x,0,Y.z).normalize();return Y.addScaledVector(J,.008*4*v.u*(1-v.u)),Y.y+=v.lift,{u:_,e:b,h:w,A:M,B:S,C,lenA:A.length(),lenB:D.length(),upperQ:l(_),shinQ:l(b),footQ:l(w),pole:H,normal:U,target:d.localToWorld(Y),yaw:q}}function f(d,m,v,y,_){const b=(w,M)=>{const S=w.clone().normalize(),C=M.clone().addScaledVector(S,-M.dot(S)).normalize(),A=C.clone().cross(S).normalize();return new ln().setFromRotationMatrix(new gt().makeBasis(S,A,C))};return b(v,y).multiply(b(d,m).invert()).multiply(_)}function g(d){const m=c(d.u),v=d.target.clone().sub(m),y=v.clone().normalize(),_=Mt.clamp(v.length(),Math.abs(d.lenA-d.lenB)+5e-5,d.lenA+d.lenB-5e-5),b=d.pole.clone().applyAxisAngle(bc,d.yaw);b.addScaledVector(y,-b.dot(y)).normalize();const w=(d.lenA*d.lenA-d.lenB*d.lenB+_*_)/(2*_),M=Math.sqrt(Math.max(0,d.lenA*d.lenA-w*w)),S=m.clone().addScaledVector(y,w).addScaledVector(b,M),C=m.clone().addScaledVector(y,_),A=S.clone().sub(m),D=C.clone().sub(S),N=A.clone().cross(D).normalize();u(d.u,f(d.B.clone().sub(d.A),d.normal,A,N,d.upperQ)),u(d.e,f(d.C.clone().sub(d.B),d.normal,D,N,d.shinQ)),u(d.h,new ln().setFromAxisAngle(bc,d.yaw).multiply(d.footQ));const H=c(d.h);return{error:H.distanceTo(d.target),world:H,target:d.target}}function x(d,m,v){d&&Math.abs(v)>1e-5&&u(d,new ln().setFromAxisAngle(m,v).multiply(l(d)))}return{reset(){t=0,n=0,i=!1,r=wc(0)},advanceTitle(d,m){return m&&(i||(n=0,t=1),n=(n+Math.min(.1,Math.max(0,d)))%Jo,r=wc(n)),i=m,r.heading},apply(d,m,v,y){const _=document.documentElement.dataset;if(_.nickTitleScratch="0",!y){if(v){t=Math.min(1,t+m/.16);for(const J of o)h(J,t);h(Qh("DEF-spine"),t,!0)}else t=0;d.updateWorldMatrix(!0,!0);const q=a("DEF-toe.L"),Y=a("DEF-toe.R");if(q&&Y){const J=d.worldToLocal(c(q)),ee=d.worldToLocal(c(Y));_.nickIdleFootDelta=Math.abs(J.y-ee.y).toFixed(5),_.nickIdleToeDepthDelta=Math.abs(J.z-ee.z).toFixed(5)}_.nickIdleStanceBlend=t.toFixed(3),_.nickTitlePhase="",_.nickTitleSwing="none";return}for(const q of e.keys())h(q,1);d.updateWorldMatrix(!0,!0);const b=a("DEF-foot.L"),w=a("DEF-foot.R");if(!b||!w)return;const M=p(d,"L",r.left,r.heading),S=p(d,"R",r.right,r.heading);if(r.swing!=="none"){const q=r.swing==="L"?r.left:r.right,Y=r.swing==="L"?S:M,J=Math.sin(Math.PI*q.u),ee=d.worldToLocal(Y.target.clone());ee.y=0,ee.normalize().multiplyScalar(.012*J),d.position.x=ee.x*d.scale.x,d.position.z=ee.z*d.scale.z,d.position.y=-.009*J*d.scale.y,d.updateWorldMatrix(!0,!0);let Q=0;for(const ne of[M,S]){const ce=c(ne.u),ue=ce.y-ne.target.y,fe=ce.x-ne.target.x,j=ce.z-ne.target.z,he=ne.lenA*ne.lenA+ne.lenB*ne.lenB+2*ne.lenA*ne.lenB*Math.cos(Mt.degToRad(11));Q=Math.max(Q,ue-Math.sqrt(Math.max(1e-5,he-fe*fe-j*j)))}d.position.y-=Math.max(0,Q),d.updateWorldMatrix(!0,!0)}const C=r.swing==="none"?{error:0,world:c(b),target:c(b)}:g(M),A=r.swing==="none"?{error:0,world:c(w),target:c(w)}:g(S);d.updateWorldMatrix(!0,!0);const D=d.localToWorld(new L(1,0,0)).sub(d.localToWorld(new L)).normalize(),N=d.localToWorld(new L(0,1,0)).sub(d.localToWorld(new L)).normalize(),H=a("DEF-spine.005"),U=a("DEF-spine.006");x(H,N,r.yaw*.26),x(H,D,r.pitch*.22),x(U,N,r.yaw*.74),x(U,D,r.pitch*.78),_.nickTitlePhase=r.phase,_.nickTitleAge=n.toFixed(3),_.nickTitleStep=String(r.step),_.nickTitleSwing=r.swing,_.nickTitlePitch=r.pitch.toFixed(4),_.nickTitleYaw=r.yaw.toFixed(4),_.nickTitleFootL=[C.world.x,C.world.y,C.world.z].map(q=>q.toFixed(5)).join(","),_.nickTitleFootR=[A.world.x,A.world.y,A.world.z].map(q=>q.toFixed(5)).join(","),_.nickTitleSupportError=(r.swing==="L"?A.error:r.swing==="R"?C.error:Math.max(C.error,A.error)).toFixed(5),_.nickTitleLift=Math.max(r.left.lift,r.right.lift).toFixed(4)}}}const Ff=.064,Of=Ff*.85,Xy=Of*1.3,qy=new Ma([.058,.063,Ff,.061,.057,Of,.06,.068,Xy,.069,.063,.046,0].map((s,e)=>new Ae(e,s)));function Bf(s){const e=new qi([new L(s*.042,-.128,.012),new L(s*.055,-.202,.03),new L(s*.065,-.267,.057),new L(s*.063,-.348,.077),new L(s*.058,-.457,.078)]),t=24,n=12,i=n+1,r=new Li(e,t,1,n,!1),o=r.attributes.position,a=new L,c=new L,l=new Ae,u=new L(-s*.81,-.07,.58).normalize();for(let p=0;p<=t;p++){const f=p/t;e.getPointAt(f,a);const g=qy.getPoint(f,l).y,x=.024*Math.exp(-(((f-.62)/.12)**2)),d=.0022*Math.exp(-(((f-.85)/.085)**2));for(let m=0;m<=n;m++){const v=p*i+m;c.fromBufferAttribute(o,v).sub(a);const y=Math.max(0,c.dot(u)),_=Math.max(0,c.z)*Math.cos(c.x*9),b=p===t?0:g+x*y**5+d*_;o.setXYZ(v,a.x+c.x*b,a.y+c.y*b,a.z+c.z*b*.87)}}r.computeVertexNormals();const h=r.attributes.normal;for(let p=0;p<t;p++){const f=p*i,g=f+n;c.fromBufferAttribute(h,f).add(a.fromBufferAttribute(h,g)).normalize(),h.setXYZ(f,c.x,c.y,c.z),h.setXYZ(g,c.x,c.y,c.z)}e.getTangentAt(1,c);for(let p=t*i;p<o.count;p++)h.setXYZ(p,c.x,c.y,c.z);return r}const eo=[{id:"nick",name:"Nick",skin:"#c58d65",blush:"#bc765e",hair:"#3f2b23",hairLight:"#523627",shirt:"#f6f4ef",shoes:"#343333",style:"fringe",band:"#55777a"},{id:"leo",name:"Leo",skin:"#bd8257",blush:"#c56d60",hair:"#462d1e",hairLight:"#4d3221",shirt:"#f6f4ef",shoes:"#3a2518",style:"fringe",band:"#55777a"},{id:"sbu",name:"Sbu",skin:"#794a37",blush:"#98523f",hair:"#241a19",hairLight:"#382923",shirt:"#edf2ec",shoes:"#30434c",style:"fade",band:"#55777a"},{id:"nala",name:"Nala",skin:"#81503d",blush:"#9c5849",hair:"#261a20",hairLight:"#3d292e",shirt:"#faf1e7",shoes:"#39282d",style:"puffs",band:"#be6572"},{id:"mia",name:"Mia",skin:"#ecad87",blush:"#d9786a",hair:"#8f5232",hairLight:"#a86640",shirt:"#fff3e7",shoes:"#45302d",style:"pony",band:"#537e83"}],kf=eo[0].id;function zf(s){return eo.some(e=>e.id===s)}const cr={terracotta:"#bc6347",claySeam:"#8d4734",clayFlap:"#d98252",brass:"#f1be68",darkGold:"#a96a34",teal:"#347574",seaGlass:"#477d86",deepTeal:"#214851",amber:"#e2a555",cream:"#f5db91",plum:"#553946"};function Ca(s,e){const t=s.attributes.position,n=new Float32Array(t.count*3),i=new Xe(e);for(let o=0;o<t.count;o++){const a=.985+.033*Math.sin(23*t.getX(o)+14*t.getZ(o))*Math.cos(17*t.getY(o)-6*t.getZ(o));n[o*3]=i.r*a,n[o*3+1]=i.g*a,n[o*3+2]=i.b*a}if(s.setAttribute("color",new un(n,3)),!s.index)return s;const r=s.toNonIndexed();return s.dispose(),r}function bn(s,e,t,n=.9,i=0){const r=new wn(1,16,10),o=r.attributes.position;for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getY(a),u=o.getZ(a),h=1+.026*Math.sin(c*6+u)*Math.cos(l*5-u*3);o.setXYZ(a,Math.sign(c)*Math.abs(c)**n*t[0]*h,Math.sign(l)*Math.abs(l)**n*t[1]*h,Math.sign(u)*Math.abs(u)**n*t[2]*h)}return r.computeVertexNormals(),r.rotateZ(i),r.translate(...e),Ca(r,s)}function an(s,e,t,n=14,i=!1){const r=new qi(e.map(o=>new L(...o)),i);return Ca(new Li(r,n,t,6,i),s)}function Hf(s,e,t,n,i,r=1){const o=new su(t,n,6,20);return o.scale(1,r,1),o.rotateY(i),o.translate(...e),Ca(o,s)}function Yy(){const{terracotta:s,claySeam:e,clayFlap:t,brass:n,darkGold:i}=cr,r=[bn(e,[0,.756,-.223],[.184,.185,.116],.66,-.03),bn(s,[0,.745,-.262],[.178,.166,.102],.67,-.03),bn(t,[-.002,.849,-.308],[.168,.091,.048],.66,-.03),an(e,[[-.145,.831,-.337],[-.094,.792,-.351],[.01,.779,-.361],[.105,.794,-.354],[.154,.831,-.335]],.009),bn(i,[0,.773,-.363],[.03,.038,.012],.62),bn(n,[0,.766,-.372],[.024,.021,.011],.56)];for(const o of[-1,1])r.push(an(e,[[o*.131,.886,-.203],[o*.153,.969,-.089],[o*.15,.944,.127],[o*.152,.827,.16],[o*.167,.645,.135],[o*.187,.625,-.06],[o*.153,.638,-.256]],.019,18),bn(n,[o*.151,.82,.18],[.027,.02,.009],.6));return r}function $y(){const{amber:s,clayFlap:e,teal:t,cream:n}=cr,i=(o,a)=>Array.from({length:12},(c,l)=>{const u=l/12*Math.PI*2;return[Math.sin(u)*a,o+.009*Math.sin(u-.6),Math.cos(u)*a+.01]}),r=[an(s,i(.986,.131),.035,26,!0),an(t,i(.971,.151),.017,26,!0),an(n,i(1.001,.15),.007,26,!0),bn(e,[-.065,.925,.182],[.061,.042,.036],.78,-.27),bn(s,[-.06,.856,.19],[.061,.085,.028],.66,.12),an(t,[[-.116,.84,.21],[-.06,.835,.22],[-.006,.845,.21]],.012),an(n,[[-.111,.815,.207],[-.058,.809,.215],[-.012,.817,.205]],.006)];for(let o=0;o<4;o++){const a=-.106+o*.028;r.push(an(s,[[a,.805,.204],[a+.002,.787,.209],[a-.003,.771,.2]],.007,6))}for(let o=0;o<3;o++){const a=.903-o*.02;for(let c=0;c<3;c++){const l=-.087+c*.024;r.push(an(e,[[l-.007,a+.004,.215],[l,a-.006,.22],[l+.007,a+.003,.217]],.003,5))}}return r}function Ky(){const{plum:s,brass:e}=cr,t=[an(s,[[-.061,.017,.326],[-.034,.028,.334],[0,.031,.337],[.034,.028,.334],[.061,.017,.326]],.013)];for(const n of[-1,1])t.push(Hf(s,[n*.122,.015,.311],.063,.014,n*.36,.97),an(s,[[n*.188,.03,.286],[n*.235,.032,.236],[n*.273,.009,.142],[n*.291,-.024,.065]],.012),bn(e,[n*.186,.034,.299],[.014,.013,.008]));return t}function Zy(){const{plum:s,teal:e,deepTeal:t,brass:n}=cr,r=[an(t,[[-.31,-.01,-.028],[-.29,.103,-.116],[-.214,.173,-.213],[-.103,.225,-.229],[0,.233,-.239],[.103,.225,-.229],[.214,.173,-.213],[.29,.103,-.116],[.31,-.01,-.028]],.025,22)];for(const o of[-1,1])r.push(bn(s,[o*.295,-.058,-.039],[.04,.08,.061],.76),bn(e,[o*.324,-.058,-.047],[.037,.072,.056],.68),bn(n,[o*.353,-.058,-.045],[.008,.03,.024],.71));return r}function Jy(){const{teal:s,deepTeal:e,brass:t}=cr,n=24,i=5,r=Math.PI*2-.94,o=[],a=[],c=[],l=[];for(let h=0;h<=i;h++){const p=h/i;for(let f=0;f<=n;f++){const g=f/n,x=.47+g*r,d=(-Math.cos(x)+1)/2,m=Math.abs(Math.sin(x)),v=.009*Math.sin(x*6),y=Math.sin(p*Math.PI/2),_=[Math.sin(x)*(.129+(.149+v)*y),1.005-p*(.112+.149*d-.128*m)+v*p,Math.cos(x)*(.136+(.126+v)*y)];if(a.push(..._),c.push(g,p),h===i&&o.push(_),h<i&&f<n){const b=h*(n+1)+f,w=b+n+1;l.push(b,w,b+1,b+1,w,w+1)}}}const u=new qt;return u.setAttribute("position",new _t(a,3)),u.setAttribute("uv",new _t(c,2)),u.setIndex(l),u.computeVertexNormals(),[Ca(u,s),an(e,o,.013,26),an(e,[[-.121,.939,.225],[-.065,.934,.236],[0,.937,.244],[.065,.934,.236],[.121,.939,.225]],.014),bn(t,[0,.937,.254],[.032,.029,.012],.82),an(e,[[-.014,.949,.265],[.013,.949,.265],[-.004,.924,.265]],.004,6)]}function jy(){const{darkGold:s,brass:e,teal:t,seaGlass:n,cream:i}=cr,r=[an(s,[[-.229,.119,.226],[-.278,.132,.12],[-.273,.151,-.081],[-.176,.161,-.204],[0,.164,-.255],[.176,.161,-.204],[.273,.151,-.081],[.278,.132,.12],[.229,.119,.226]],.017,24),an(s,[[-.035,.126,.332],[0,.135,.348],[.035,.126,.332]],.016)];for(const o of[-1,1])r.push(bn(t,[o*.105,.131,.332],[.087,.055,.026],.83),Hf(e,[o*.099,.134,.352],.069,.012,o*.22,.72),bn(n,[o*.099,.135,.354],[.059,.041,.019],.88),an(i,[[o*.1-.024,.154,.37],[o*.1-.014,.162,.371],[o*.1+.005,.166,.37]],.005,6));return r}const Qy={satchel:Yy,scarf:$y,glasses:Ky,headphones:Zy,capelet:Jy,goggles:jy},e1={leo:{},sbu:{goggles:[0,.002,-.009],headphones:[0,0,.004]},nala:{goggles:[0,.003,-.006],headphones:[0,-.018,-.018],capelet:[0,0,.009]},mia:{goggles:[0,.005,.008],headphones:[0,-.002,-.01],satchel:[0,-.031,0]}};function t1(s){const e=new bt;e.name="Clay Workshop head mount";const t=new bt;t.name="Clay Workshop torso mount";const n=new Xt({...s,vertexColors:!0,roughness:.82,side:kn,normalScale:new Ae(.35,.35)}),i=new Map,r=new qt,o=new Lt(r,n);let a=null,c;function l(u,h){if(u===a&&h===c)return;if(a=u,c=h,!u||u==="speckled"||u==="jade"){o.removeFromParent();return}let p=i.get(u);if(!p){const x=Qy[u]();p=Ea(x);for(const d of x)d.dispose();i.set(u,p)}o.geometry=p,o.name=`Clay Workshop ${u}`;const f=e1[h][u];o.position.set((f==null?void 0:f[0])??0,(f==null?void 0:f[1])??0,(f==null?void 0:f[2])??0);const g=u==="glasses"||u==="headphones"||u==="goggles"?e:t;o.parent!==g&&g.add(o)}return{head:e,torso:t,setItem:l,dispose(){o.removeFromParent();for(const u of i.values())u.dispose();i.clear(),r.dispose(),n.dispose()}}}const In={navy:"#182234",sock:"#f4f2ed",sole:"#22150e",collar:"#fffdf6",shirtSeam:"#b9bac1",buttons:"#d6d1c8",gold:"#efb449",goldLight:"#fadc8c"};function n1(s,e=kf){const t=new bt;t.name="Clay explorer";const n=new bt;t.add(n);const i=new wn(1,14,10),r=i.toNonIndexed();i.dispose();const o=new Xt({vertexColors:!0,roughness:.82,...s,normalScale:new Ae(.35,.35)}),a=new Xt({color:"#2c1d1a",roughness:.12}),c=new Gn({color:"#fff8e9"}),l=new Map;function u(B,X,G){const R=B.attributes.position,O=new Float32Array(R.count*3),I=new Xe(X),K=G?new Xe(G):null;for(let se=0;se<R.count;se++){const W=R.getX(se),Z=R.getY(se),oe=R.getZ(se),we=.98+.038*Math.sin(29*W+19*oe)*Math.cos(23*Z-13*oe),be=K?.66*Mt.smoothstep(oe,.135,.226)*Math.exp(-(((Math.abs(W)-.18)/.08)**2+((Z+.075)/.067)**2)):0;O[se*3]=(I.r+(((K==null?void 0:K.r)??I.r)-I.r)*be)*we,O[se*3+1]=(I.g+(((K==null?void 0:K.g)??I.g)-I.g)*be)*we,O[se*3+2]=(I.b+(((K==null?void 0:K.b)??I.b)-I.b)*be)*we}return B.setAttribute("color",new un(O,3)),B}function h(B,X,G,R=1,O=0){const I=r.clone(),K=I.attributes.position,se=I.attributes.uv,W=Math.PI*(G[0]+G[2])/3,Z=Math.PI*G[1]/3,oe=.25+Math.sin(X[0]*5.6+X[1]*4.2)*.19,we=.32+Math.sin(X[2]*7.2-X[1]*5.1)*.21;for(let V=0;V<K.count;V++){const de=K.getX(V),xe=K.getY(V),le=K.getZ(V),Pe=1+.027*Math.sin(de*4+xe*2+1)*Math.cos(le*5-xe*3)+.011*Math.sin(xe*8+le*3+de*4);K.setXYZ(V,Math.sign(de)*Math.pow(Math.abs(de),R)*G[0]*Pe,Math.sign(xe)*Math.pow(Math.abs(xe),R)*G[1]*Pe,Math.sign(le)*Math.pow(Math.abs(le),R)*G[2]*Pe),se.setXY(V,oe+(se.getX(V)-.5)*W,we+(se.getY(V)-.5)*Z)}const be=I.attributes.normal;for(let V=0;V<be.count;V++){const de=K.getX(V),xe=K.getY(V),le=K.getZ(V),Pe=2/R-1,k=Math.sign(de)*Math.pow(Math.abs(de/G[0]),Pe)/G[0],ct=Math.sign(xe)*Math.pow(Math.abs(xe/G[1]),Pe)/G[1],Ye=Math.sign(le)*Math.pow(Math.abs(le/G[2]),Pe)/G[2],rt=Math.hypot(k,ct,Ye)||1;be.setXYZ(V,k/rt,ct/rt,Ye/rt)}return I.rotateZ(O),I.translate(...X),u(I,B)}function p(B,X,G,R=10){const O=new qi(X.map(se=>new L(...se))),I=new Li(O,R,G,6,!1),K=I.toNonIndexed();return I.dispose(),u(K,B)}function f(B){const X=Ea(B);for(const G of B)G.dispose();return X}function g(B){const X=new io;X.moveTo(B*.018,.961),X.quadraticCurveTo(B*.05,1.033,B*.093,1.003),X.quadraticCurveTo(B*.129,.981,B*.135,.951),X.lineTo(B*.094,.875),X.lineTo(B*.018,.961);const G=new nr(X,{depth:.008,bevelSize:.008,bevelThickness:.007,bevelSegments:2,steps:1,curveSegments:5}),R=G.attributes.position;for(let O=0;O<R.count;O++)R.setZ(O,R.getZ(O)+.186-(R.getY(O)-.875)*.32);return G.computeVertexNormals(),u(G,In.collar)}function x(B,X,G){const R=B.toNonIndexed();return B.dispose(),u(R,X,G)}function d(B,X,G,R=!1){B.computeVertexNormals();const O=B.attributes.normal,I=new L,K=new L,se=X+1;for(let W=0;W<=G;W++){const Z=W*se,oe=Z+X;if(R&&(W===0||W===G)){I.set(0,0,0);for(let we=Z;we<=oe;we++)I.add(K.fromBufferAttribute(O,we));I.normalize();for(let we=Z;we<=oe;we++)O.setXYZ(we,I.x,I.y,I.z)}else I.fromBufferAttribute(O,Z).add(K.fromBufferAttribute(O,oe)).normalize(),O.setXYZ(Z,I.x,I.y,I.z),O.setXYZ(oe,I.x,I.y,I.z)}}function m(B){const X=new wn(.31,56,44),G=X.attributes.position,R=X.attributes.uv;for(let O=0;O<G.count;O++){const I=G.getX(O),K=G.getY(O)*.882-.017,se=G.getZ(O),W=Mt.smoothstep(se,.06,.235),Z=Math.exp(-(((K+.091)/.098)**2)),oe=Mt.smoothstep(-K,.145,.292),we=Math.exp(-(((Math.abs(I)-.123)/.054)**2+((K-.015)/.043)**2)),be=Math.exp(-(((Math.abs(I)-.126)/.086)**2+((K-.076)/.037)**2)),V=Math.exp(-(((I-.01)/.042)**2+((K+.023)/.066)**2)),de=Math.exp(-(((I-.011)/.042)**2+((K+.057)/.032)**2)),xe=.0019*Math.sin(13*I+8*se)*Math.cos(15*K-8*se);G.setXYZ(O,I*(.962+.088*Z*W-.18*oe)+xe*I,K+xe,se*.928+.01+W*(.013*Z-.018*we+.008*be+.012*V+.034*de)),R.setXY(O,.24+R.getX(O)*.55,.15+R.getY(O)*.63)}return d(X,56,44,!0),x(X,B.skin,B.blush)}function v(B,X,G,R=0,O=0){const K=new Ma(X.map(([V,de])=>new Ae(V,de))).getPoints(20);for(const V of K)V.x=Math.max(0,V.x);const se=new Sa(K,24),W=se.attributes.position;for(let V=0;V<W.count;V++){const de=W.getX(V),xe=W.getY(V),le=W.getZ(V),Pe=1+.022*Math.sin(23*de+13*xe)*Math.cos(14*le-9*xe);W.setXYZ(V,de*Pe,xe,le*G*Pe+R+Math.max(0,le)*O)}se.computeVertexNormals();const Z=se.attributes.normal,oe=new L,we=new L,be=K.length*24;for(let V=0;V<K.length;V++)oe.fromBufferAttribute(Z,V).add(we.fromBufferAttribute(Z,be+V)).normalize(),Z.setXYZ(V,oe.x,oe.y,oe.z),Z.setXYZ(be+V,oe.x,oe.y,oe.z);return x(se,B)}function y(B,X,G,R=1){const O=new qi(X.map(we=>new L(...we))),I=24,K=12,se=new Li(O,I,1,K,!1),W=se.attributes.position,Z=new L,oe=new L;for(let we=0;we<=I;we++){const be=we/I;O.getPointAt(be,Z);const V=be*(G.length-1),de=Math.min(G.length-2,Math.floor(V)),xe=Mt.lerp(G[de],G[de+1],V-de);for(let le=0;le<=K;le++){const Pe=we*(K+1)+le;oe.fromBufferAttribute(W,Pe).sub(Z);const k=xe*(1+.025*Math.cos(le*2*Math.PI/K*3+be*9));W.setXYZ(Pe,Z.x+oe.x*k,Z.y+oe.y*k,Z.z+oe.z*k*R)}}return d(se,K,I),x(se,B)}function _(B,X,G=1){return[-.315*Math.cos(B)*Math.sin(X)*G,-.012+.312*Math.cos(X)*G,-.024+.319*Math.sin(B)*Math.sin(X)*G]}function b(B){const G=B.style==="fade"||B.style==="puffs",R=72,O=26,I=new wn(1,R,O,0,Math.PI*2,0,Math.PI*.75),K=I.attributes.position,se=I.attributes.uv;for(let Z=0;Z<K.count;Z++){const oe=se.getX(Z)*Math.PI*2,we=Math.sin(oe),be=1-se.getY(Z),de=((G?1.54-we*.33:1.81-we*.52)+.03*Math.cos(oe*3+.5)+.027*Math.sin(oe*6))*be,xe=Math.sin(de),le=Math.sin(oe*14+de*6+.8*Math.cos(oe*3)),Pe=.58*Math.cos(oe*17+de*15)+.42*Math.sin(oe*11-de*21),k=.012*Math.cos(oe*4+de*4)*xe,ct=G?.043*Pe*xe:-.03*le**6*xe,Ye=Mt.smoothstep(be,.7,.93),rt=Mt.smoothstep(be,.93,1),Le=_(oe,de,1+(ct+k)*(1-Ye)+Ye*.038-rt*.031);Le[0]+=.016*Math.sin(oe)*rt,Le[2]+=.014*Math.max(0,we)**2*Ye,K.setXYZ(Z,...Le)}d(I,R,O);const W=I.attributes.normal;for(let Z=0;Z<=R;Z++)W.setXYZ(Z,0,1,0);return x(I,B.hair)}function w(B,X){const O=new wn(1,32,16),I=O.attributes.position,K=O.attributes.uv;for(let se=0;se<I.count;se++){const W=I.getX(se),Z=I.getY(se),oe=I.getZ(se),we=K.getX(se)*8*Math.PI+Z*5.4,be=1+.115*Math.cos(we)*Math.sqrt(Math.max(0,1-Z*Z))+.057*Math.sin(Z*5+W*2);I.setXYZ(se,X*.283+W*.113*be+X*Z*.025,.222+Z*.121*be,-.176+oe*.109*be)}return d(O,32,16,!0),x(O,B)}function M(B){const{hair:X,hairLight:G,style:R,band:O}=B,I=[b(B)];if(R==="fringe"||R==="pony"){const K=R==="pony"?-1:1;for(let se=0;se<6;se++){const W=.67+se*.275,Z=Math.sin(Math.PI*(se+.5)/6);I.push(y(se===2?G:X,[_(W-.48*K,.47,.96),_(W-.3*K,.83,1.006),_(W-.1*K,1.11,1.032),_(W+.16*K,1.24+.125*Z,1.025),_(W+.29*K,1.27+.18*Z,.992)],[.004,.032,.041,.029,.001],.7))}}if(R==="puffs")for(const K of[-1,1])I.push(h(O,[K*.228,.175,-.151],[.073,.056,.07],.86)),I.push(w(X,K));return R==="pony"&&I.push(y(X,[[-.025,-.052,-.252],[-.063,-.09,-.318],[-.13,-.177,-.367],[-.177,-.264,-.372],[-.225,-.354,-.327]],[.035,.072,.092,.071,.002],.86),h(O,[-.065,-.089,-.326],[.073,.029,.064],.85),y(G,[[-.087,-.113,-.382],[-.15,-.199,-.44],[-.195,-.277,-.414],[-.218,-.327,-.361]],[.003,.016,.012,.001],.5)),I}function S(B){const{skin:X,hair:G,shirt:R,shoes:O,style:I}=B,K=I==="puffs",se=K||I==="pony",W=I==="fade",Z=[v(X,[[.081,.914],[.115,.984],[.1,1.103],[.116,1.133]],.92,.01),v(R,[[.153,.515],[.215,.54],[.222,.619],[.209,.69],[.229,.829],[.246,.898],[.209,.96],[.132,1.002],[.104,.993]],.78),v(In.navy,se?[[.158,.424],[.232,.43],[.258,.456],[.243,.541],[.222,.647],[.19,.672]]:[[.099,.409],[.202,.431],[.231,.501],[.222,.564],[.198,.574]],.78),v(In.collar,[[.103,.954],[.133,.964],[.141,.999],[.108,1.025],[.098,1.013]],.94,.001),g(-1),g(1)];if(K){Z.push(y(In.navy,[[0,.602,.137],[0,.687,.155],[0,.739,.161]],[.14,.143,.074],.24));for(const V of[-1,1])Z.push(y(In.navy,[[V*.101,.69,.163],[V*.124,.806,.166],[V*.144,.93,.143],[V*.142,.968,.1]],[.031,.039,.038,.013],.47))}else{Z.push(p(In.shirtSeam,[[0,.909,.193],[0,.83,.184],[.003,W?.797:.658,.17]],.0045,8));for(const[V,de]of W?[[.873,.19],[.82,.182]]:[[.871,.19],[.793,.18],[.714,.172]])Z.push(h(In.buttons,[.012,V,de],[.013,.013,.007]))}const oe=V=>f([y(R,[[-V*.054,.037,-.008],[V*.011,.005,.003],[V*.035,-.071,.01],[V*.053,-.161,.02]],[.034,.085,.087,.079,.073,.077,.07],.96),x(Bf(V),X)]),we=f([v(X,[[.062,-.309],[.067,-.273],[.071,-.2],[.074,-.136],[.086,-.051]],.97,.009),...se?[]:[v(In.navy,[[.074,-.168],[.094,-.171],[.103,-.151],[.107,-.072],[.112,-.012],[.09,.022]],.95)],v(In.sock,[[.063,-.369],[.072,-.345],[.072,-.293],[.079,-.281],[.078,-.258],[.069,-.254]],.99,.013),v(W?"#d5d7d1":In.sole,[[0,-.463],[.102,-.464],[.116,-.45],[.116,-.43],[.108,-.42],[0,-.42]],1.02,.046,.4),v(O,[[0,-.431],[.101,-.431],[.105,-.41],[.102,-.382],[.077,-.354],[.066,-.336],[0,-.332]],1.02,.049,.39)]),be=[m(B),...M(B),p(I==="fade"||I==="puffs"?"#925248":"#552b25",[[-.071,-.104,.271],[-.049,-.126,.283],[-.008,-.14,.286],[.033,-.137,.284],[.064,-.116,.276]],.0075,14)];for(const V of[-1,1])be.push(h(X,[V*.278,-.059,.012],[.047,.077,.048],.92,V*.2),p(G,[[V*.173,.08,.241],[V*.136,.093,.269],[V*.097,.083,.274]],.0095,8));return{torso:f(Z),arms:[oe(-1),oe(1)],leg:we,head:f(be),crownSeat:I==="fade"?.321:.324}}function C(B,X,G,R=!0){const O=new Lt(G,o);return O.name=X,O.castShadow=R,B.add(O),O}let A=e,D=S(eo.find(B=>B.id===e));l.set(e,D);const N=C(n,"School uniform",D.torso),H=[-1,1].map((B,X)=>{const G=new bt;return G.position.set(B*.22,.922,.007),n.add(G),{pivot:G,mesh:C(G,"Sleeve and clay hand",D.arms[X])}}),U=[-1,1].map(B=>{const X=new bt;return X.position.set(B*.125,.465,B*.046),n.add(X),{pivot:X,mesh:C(X,"School shoe and leg",D.leg)}}),q=new bt;q.position.set(.009,1.314,.019),n.add(q);const Y=C(q,"Sculpted head and hair",D.head),J=t1(s);q.add(J.head),n.add(J.torso);const ee=new wn(1,14,10),Q=[-1,1].map(B=>{const X=new bt;X.name="Blink pivot",X.position.set(B*.122,.012+B*.004,.265);const G=new Lt(ee,a);G.scale.set(.04,.048,.025);const R=new Lt(ee,c);return R.position.set(-.01,.016,.022),R.scale.setScalar(.008),X.add(G,R),q.add(X),X}),ne=new bt;ne.name="Ten-jump crown",ne.position.set(0,D.crownSeat,-.027);const ce=Array.from({length:18},(B,X)=>{const G=X*Math.PI/9;return[Math.sin(G)*.184,.021+(X%3===0?.09:0),Math.cos(G)*.155]});ce.push(ce[0]);const ue=f([h(In.gold,[0,0,0],[.195,.048,.167],.69),p(In.gold,ce,.042,45),h(In.goldLight,[0,.111,.154],[.041,.044,.042])]);C(ne,"Moulded amber crown",ue,!1),ne.visible=!1,q.add(ne);let fe=0,j=-1/0;function he(B,X,G,R,O=0,I=-1){R===0&&(j=-1/0),R>fe&&R%10===0&&(j=B),fe=R;const K=Mt.clamp(G,0,1),se=Math.floor(K*13)/13,W=Math.sin(B*3.7),Z=X==="flight"?Math.sin(Math.PI*se):0,oe=X==="flight"?Math.max(0,1-K/.14):0,we=X==="land"?Math.exp(-K*5)*Math.cos(K*9):0;n.scale.set(1+we*.15+oe*.08,1-we*.19-oe*.11+.1*Z+W*.013,1+we*.11+oe*.07),n.rotation.set(.012*W,1.04-.1*Z,-.11*Z-.085*oe),q.rotation.set(-.08*Z+.025*W,-.095+.08*Z,.065*Z-.055*we),H[0].pivot.rotation.set(-.13-Z*.82+we*.16,0,-.12-.6*Z),H[1].pivot.rotation.set(-.18-Z*1.13+we*.22,0,.095+.36*Z),I>=.2&&(H[1].pivot.rotation.x=-1.15+Math.sin(I*21)*.21,H[1].pivot.rotation.z=1.04),U[0].pivot.rotation.set(-.78*Z+.07*we,-.04,-.1*Z),U[1].pivot.rotation.set(-.12+.59*Z-.1*we,.12,.15*Z),U[0].pivot.position.z=-.046+.09*Z,U[1].pivot.position.z=.046-.085*Z,U[1].pivot.position.y=.465+.09*Z;const be=(B+.7)%3.8,V=be>3.63?1-.93*Math.sin((be-3.63)/.17*Math.PI):1;for(const le of Q)le.scale.y=V;const de=B-j,xe=O>=15;if(ne.visible=xe||de<1.65,ne.visible){const le=xe?1:Math.min(1,de*7),Pe=O>=75?1.16:O>=50?1.1:O>=30?1.05:1;ne.scale.setScalar(Pe*Math.max(.03,le+.19*Math.sin(Math.PI*le))),ne.rotation.z=xe?W*.02:Math.sin(de*9)*.15*Math.exp(-de*2),ne.position.y=D.crownSeat+(xe?0:.12*Math.exp(-de*2.5)*Math.sin(de*8))}}return he(0,"idle",0,0),{group:t,pose:he,equip(B){J.setItem(B,A)},setCharacter(B){if(B===A)return;let X=l.get(B);X||(X=S(eo.find(G=>G.id===B)),l.set(B,X)),A=B,D=X,N.geometry=X.torso,Y.geometry=X.head,H.forEach(({mesh:G},R)=>{G.geometry=X.arms[R]}),U.forEach(({mesh:G})=>{G.geometry=X.leg}),ne.position.y=X.crownSeat},dispose(){t.removeFromParent(),J.dispose();for(const B of l.values())for(const X of[B.torso,B.head,B.leg,...B.arms])X.dispose();r.dispose(),ee.dispose(),ue.dispose(),o.dispose(),a.dispose(),c.dispose()}}}const i1=""+new URL("Nick_ClayWorld_V1-CxH7Mwf0.glb",import.meta.url).href,nd="Game_Idle_ShakeOff_RT",s1="Game_Jog_RT",id=1.35;function r1(s){const e=Math.max(0,s)%14;return e<3.5?"Game_Idle_A_RT":e<7?"Game_Idle_Listening_RT":e<11.5?"Game_Idle_Subtle_RT":"Game_Idle_FoldArms_RT"}const Tc=1.04,zo=Math.PI/2,sd=1.8,rd=2.56;function o1(s,e,t,n){return s==="runup"||s==="anticipation"||s==="land"?zo:s==="flight"?zo+.1*Math.sin(Math.PI*Math.max(0,Math.min(1,n))):s==="wrong"?Tc:e.includes("Listening")?rd:e.includes("Subtle")?sd:e.includes("Jog")?zo:e.includes("FoldArms")||e.includes("ShakeOff")?Tc:e.includes("Jump")?zo:[Tc,sd,rd][Math.abs(t)%3]}function a1(s,e,t,n){const i=n==="waiting"||n==="audition"?1.7:n==="wrong"?2.2:4.2,r=(e-s)*(1-Math.exp(-8*Math.max(0,t)));return s+Math.max(-i*t,Math.min(i*t,r))}const c1=new Lf;let l1;const Wt=document.documentElement,Er=document.querySelector("#nick-motion-picker"),Fs="Game_Idle_A_RT",od="Game_M2M_Jump",Ho=.2,Ec=.72,u1=1.05,h1=s=>{const e=Mt.clamp(s,0,1);return e*e*(3-2*e)};function Ac(s){Wt.dataset.nickPreview=s;const e=document.getElementById("nick-preview-status");e&&(e.textContent=s)}function d1(...s){const e=ue=>String(ue)==="nick";let t=String(s[1]??"nick");const n=n1(s[0],e(t)?"leo":s[1]),i=n.group.children[0];if(!i)throw Error("Clay Leap explorer body missing");const r=[...i.children],o=new Map(r.map(ue=>[ue,ue.visible])),a=new Wn().setFromObject(n.group).getSize(new L).y,c=new Map,l=new Map;let u=!1,h,p,f,g="idle",x=Fs,d=0,m=1,v,y=Fs,_=0,b=Fs,w=0,M=1.04,S=0,C=-1,A=!1,D=0,N=-1,H=-1,U=!1;function q(){if(e(t)){for(const ue of r)ue.visible=!1;h&&(h.visible=!0)}else{for(const ue of r)ue.visible=o.get(ue)??!0;h&&(h.visible=!1)}}q(),Ac("Loading Nick Mesh2Motion candidate");function Y(ue,fe,j){const he=l.get(ue);if(!he)throw Error("Missing animation "+ue);he.enabled=!0,he.time=Mt.clamp(fe,0,Math.max(0,he.getClip().duration-1e-7)),he.setEffectiveWeight(j)}(l1??(l1=c1.loadAsync(i1))).then(ue=>{if(u)return;const fe=Cf(ue.scene);let j=0,he=0,B=0;if(fe.traverse(I=>{var K;I instanceof Kl&&(B++,c.set(I.name.replace(/[^A-Za-z0-9]/g,"").toLowerCase(),I)),I instanceof Lt&&(j+=(((K=I.geometry.index)==null?void 0:K.count)??I.geometry.attributes.position.count)/3,I.castShadow=!0,I.receiveShadow=!0),I instanceof Jd&&(he++,I.frustumCulled=!1)}),j!==40758||he!==11||B!==63||ue.animations.length!==20)throw Error("Model geometry/animation gate failed "+[j,he,B,ue.animations.length]);const X=new bt;X.name="Nick Relaxed Arms V1",X.add(fe),fe.updateMatrixWorld(!0);const G=new Wn().setFromObject(fe,!0),R=G.getSize(new L),O=G.getCenter(new L);if(!(R.y>0&&a>0))throw Error("Invalid Nick or explorer bounds");fe.position.sub(new L(O.x,G.min.y,O.z)),X.scale.setScalar(a/R.y),f=Wy(c),p=new $m(fe);for(const I of ue.animations){const K=p.clipAction(I);K.setLoop(Fd,1),K.clampWhenFinished=!0,K.play(),K.paused=!0,K.setEffectiveWeight(0),l.set(I.name,K)}Y(Fs,0,1),p.update(0),h=X,i.add(h),q(),Wt.dataset.nickTriangles=String(j),Wt.dataset.nickBones=String(B),Wt.dataset.nickSkins=String(he),Wt.dataset.nickClipSource="Mesh2Motion rebased to relaxed arms; preserved body and face",Wt.dataset.nickClips=String(l.size),Er&&(Er.disabled=!1),Ac("Nick ready | clay world")}).catch(ue=>{console.error("Nick model validation/load failed",ue),Ac("Nick unavailable - preview failed")});const J=new L,ee=new L,Q=new L;function ne(ue){const fe=X=>c.get(("DEF-"+X+"_"+ue).replace(/[^A-Za-z0-9]/g,"").toLowerCase()),j=fe("thigh"),he=fe("shin"),B=fe("foot");return!j||!he||!B?NaN:(j.getWorldPosition(J),he.getWorldPosition(ee),B.getWorldPosition(Q),180-Mt.radToDeg(J.sub(ee).angleTo(Q.sub(ee))))}function ce(){let ue=1/0;for(const fe of["L","R"]){const j=c.get(("DEFtoe"+fe).toLowerCase());j&&(ue=Math.min(ue,j.getWorldPosition(J).y))}return ue}return{...n,setCharacter(ue){t=String(ue),n.setCharacter(e(ue)?"leo":ue),v=void 0,g="idle",d=0,y=Fs,_=0,S=0,C=-1,A=!1,q()},pose(...ue){var le,Pe,k;if(n.pose(...ue),!e(t)||!h||!p||!l.size){q();return}q();const[fe,j,he]=ue,B=v===void 0?0:Mt.clamp(fe-v,0,.1);v=fe;const X=Wt.dataset.nickContextPlay==="true",G=Number(Wt.dataset.nickContextRun??"-1"),R=X&&G>=0,O=Number(Wt.dataset.nickContextCourse??"0"),I=Number(Wt.dataset.nickContextWrong??"0"),K=Number(Wt.dataset.nickContextPrompt??"0");O!==N&&(N=O,M=1.04,S=0,C=-1,A=!1,D=0,H=K),K!==H&&(H=K,S=0),I!==D&&(D=I,A=!0,C=-1,S=0);const se=(Er==null?void 0:Er.value)||"auto";(j!=="idle"||R)&&(S=0,C=-1),j==="idle"&&!R&&X&&(A&&(A=!1,C=0),C>=0?(C+=B,C*id>=(((le=l.get(nd))==null?void 0:le.getClip().duration)??2.458)&&(C=-1,S=0)):S+=B),R&&(A=!1,C=-1);let W,Z,oe;if(R)W=s1,Z=G*1.44%(((Pe=l.get(W))==null?void 0:Pe.getClip().duration)??1.166),oe="runup";else if(j==="idle"){const ct=X&&C>=0;W=ct?nd:se!=="auto"?se:X?r1(S):Fs,(g!=="idle"||U||W!==x)&&(x=W,d=0);const Ye=((k=l.get(W))==null?void 0:k.getClip().duration)??3;d=(d+B)%Ye,Z=ct?C*id:d,oe=ct?"wrong":se!=="auto"?"audition":"waiting"}else j==="flight"?(W=od,Z=he<0?Mt.clamp(Ho+he*.52,0,Ho):Ho+(Ec-Ho)*Mt.clamp(he,0,1),oe=he<0?"anticipation":"flight"):(W=od,Z=Ec+(u1-Ec)*Mt.clamp(he,0,1),oe="land");W!==y&&(b=y,w=_,m=0),m+=B;const be=b===W?1:h1(m/(oe==="runup"?.11:oe==="wrong"?.13:oe==="anticipation"?.075:.14));for(const ct of l.values())ct.setEffectiveWeight(0);Y(W,Z,be),be<1&&Y(b,w,1-be),Wt.dataset.nickBehaviour=oe,Wt.dataset.nickWaitSeconds=S.toFixed(3),Wt.dataset.nickRunProgress=G.toFixed(3);const V=Wt.dataset.nickContextTitle==="true",de=(f==null?void 0:f.advanceTitle(B,V))??2.91,xe=V?de:o1(oe,W,Number(Wt.dataset.nickContextStep??"0"),he);V&&(M=xe),V||(M=a1(M,xe,B,oe)),Wt.dataset.nickHeading=(M*180/Math.PI).toFixed(2),Wt.dataset.nickHeadingTarget=(xe*180/Math.PI).toFixed(2),p.update(0),i.scale.set(1,1,1),i.rotation.set(0,M,0),h.position.set(0,0,0),h.updateWorldMatrix(!0,!0),f==null||f.apply(h,B,j==="idle"&&!R,V),Wt.dataset.nickPose=R?"runup":j==="flight"&&he<0?"anticipation":j,Wt.dataset.nickClip=W,Wt.dataset.nickClipTime=Z.toFixed(4),Wt.dataset.nickKneeL=ne("L").toFixed(2),Wt.dataset.nickKneeR=ne("R").toFixed(2),Wt.dataset.nickRootX=n.group.position.x.toFixed(4),Wt.dataset.nickRootY=n.group.position.y.toFixed(4),Wt.dataset.nickToeY=ce().toFixed(4),y=W,_=Z,g=j,U=R},dispose(){u=!0,p==null||p.stopAllAction(),h==null||h.removeFromParent(),n.dispose()}}}const Rc=64,f1=["#bc7650","#d88450","#e3a465","#c65c47","#f3be72","#a96649"],p1=["#ffd381","#f6a04e","#f5bf51","#e98d70","#e5c49a"],hu=.38,ad=Math.atan(Math.PI/hu)/Math.PI,m1=1.56/(Math.exp(-hu*ad)*Math.sin(Math.PI*ad));function cd(s){const e=Mt.clamp(s,0,1);return m1*Math.exp(-hu*e)*Math.sin(Math.PI*e)}function g1(s){return s<0||s>=.46?1:1-.14*Math.min(1,s*48)*Math.exp(-s*10)*Math.cos(s*23)}function _1(s){var x;const e=new ya(1,1),t=e.attributes.position;for(let d=0;d<t.count;d++){const m=t.getX(d),v=t.getY(d),y=t.getZ(d),_=1+.12*Math.sin(m*3+v*2)*Math.cos(y*4);t.setXYZ(d,m*_,v*_*.68,y*_*.84)}const n=new Xt({roughness:.86}),i=new fn(e,n,Rc);i.name="Pooled clay crumbs",i.instanceMatrix.setUsage(Xs),i.frustumCulled=!1;const r=new It,o=f1.map(d=>new Xe(d)),a=p1.map(d=>new Xe(d)),c=["#f5ad2a","#ffd567","#fff0a5"].map(d=>new Xe(d)),l=Array.from({length:Rc},(d,m)=>{const v=o[m%o.length];return i.setColorAt(m,v),{x:0,y:0,z:0,floor:0,dx:0,dy:0,dz:0,size:0,spin:0,age:0,life:0,color:v}});(x=i.instanceColor)==null||x.setUsage(Xs),i.count=0,s.add(i);let u=0,h=48021;function p(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}function f(d,m,v,y){const _=y==="reward"||y==="gold",b=y==="hop",w=y==="gold"?c:_?a:o;for(let M=0;M<v;M++){const S=l[u];u=(u+1)%Rc,S.x=d+(p()-.5)*(_?1.02:.42),S.y=m+(_?.38:.05),S.z=.15+(p()-.5)*.65,S.floor=m,S.dx=(p()-.5)*(_?3.45:2.8)-(b?.6:0),S.dy=_?2.5+p()*1.7:.7+p()*(b?1.18:1.8),S.dz=(p()-.46)*1.55,S.size=(_?.052:.039)+p()*(_?.065:.068),S.spin=(p()-.5)*17,S.age=0,S.life=_?.67+p()*.6:.3+p()*.28,S.color=w[Math.floor(p()*w.length)]}}function g(d){let m=0;for(const v of l){if(v.age>=v.life||(v.age+=d,v.age>=v.life))continue;v.dy-=7.2*d,v.x+=v.dx*d,v.y+=v.dy*d,v.z+=v.dz*d,v.y<v.floor&&(v.y=v.floor,v.dy=Math.max(0,-v.dy*.28),v.dx*=.82,v.dz*=.82);const y=Math.min(1,(v.life-v.age)*6);r.position.set(v.x,v.y+v.size*.68,v.z),r.rotation.set(v.age*v.spin,v.spin*.23,v.age*v.spin*.69),r.scale.setScalar(v.size*y),r.updateMatrix(),i.setMatrixAt(m,r.matrix),i.setColorAt(m,v.color),m++}i.count=m,m>0&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0))}return{takeoff(d,m){f(d,m,5,"hop")},golden(d,m){f(d,m,16,"gold")},land(d,m,v){f(d,m,11,"land"),v&&f(d,m,18,"reward")},update:g,reset(){for(const d of l)d.life=0;u=0,h=48021,i.count=0},dispose(){i.removeFromParent(),i.dispose(),e.dispose(),n.dispose()}}}const Cc=[0,2,4,7,9],cs=Math.PI*2;function Os(s,e,t){const n=s.sampleRate,i=s.createBuffer(1,Math.ceil(n*e),n),r=i.getChannelData(0);for(let o=0;o<r.length;o++){const a=o/n,c=Math.min(1,a*450,(e-a)*140);r[o]=t(a)*c}return i}function x1(s){let e=891345,t=0;function n(){return e=Math.imul(e,1664525)+1013904223>>>0,t=t*.72+(e/2147483648-1)*.28,t}return{hop:Os(s,.155,i=>{const r=cs*(101*i+344*i*i);return(Math.sin(r)*.46+Math.sin(r*1.61)*.13+n()*.12)*Math.exp(-i*16)}),thud:Os(s,.165,i=>{const r=cs*(51*i+3.8*(1-Math.exp(-i*23)));return Math.sin(r)*.66*Math.exp(-i*27)+n()*.51*Math.exp(-i*55)}),bloop:Os(s,.24,i=>{const r=cs*(112*i+3.6*(1-Math.exp(-i*28)))+Math.sin(i*cs*15)*1.24*Math.exp(-i*11);return(Math.sin(r)*.67+Math.sin(r*2)*.16)*Math.exp(-i*16)+n()*.22*Math.exp(-i*56)}),marimba:Os(s,.5,i=>{const r=i*cs*261.6256;return .62*Math.sin(r)*Math.exp(-i*9)+.16*Math.sin(r*3.98)*Math.exp(-i*26)+.067*Math.sin(r*9.23)*Math.exp(-i*60)+n()*.12*Math.exp(-i*100)}),flow:Os(s,.31,i=>{const r=cs*329.628*i;return(1-Math.exp(-i*96))*(.23*Math.sin(r)*Math.exp(-i*11)+.09*Math.sin(r*2.01)*Math.exp(-i*17)+.04*Math.sin(r*3.96)*Math.exp(-i*34))}),ceramic:Os(s,.4,i=>{const r=cs*587.33*i;return .27*Math.sin(r)*Math.exp(-i*8)+.11*Math.sin(r*1.57)*Math.exp(-i*14)+.08*Math.sin(r*2.41)*Math.exp(-i*28)+.035*n()*Math.exp(-i*84)})}}function v1(){let s,e,t,n=!1,i=!1;function r(){if(!i){if(!s){const a=window,c=window.AudioContext??a.webkitAudioContext;if(!c)return;try{s=new c,e=s.createGain(),e.gain.value=n?0:.64;const l=s.createDynamicsCompressor();l.threshold.value=-13,l.ratio.value=5,e.connect(l).connect(s.destination),t=x1(s)}catch{return}}s.state==="suspended"&&s.resume().catch(()=>{})}}function o(a,c=1,l=0){if(!s||!e||!t||n||i)return;const u=s.createBufferSource();u.buffer=t[a],u.playbackRate.value=c,u.connect(e),u.onended=()=>u.disconnect(),u.start(s.currentTime+l)}return{unlock:r,setMuted(a){n=a,s&&e&&e.gain.setTargetAtTime(n?0:.64,s.currentTime,.015)},hop(){o("hop")},land(a){o("thud");const c=Math.max(0,Math.min(14,a-1)),l=Cc[c%Cc.length]+Math.floor(c/Cc.length)*12;o("marimba",2**((l+2)/12),.025),a>0&&a%10===0&&o("marimba",2**((l+9)/12),.103)},wrong(){o("bloop")},flow(a){o("flow",a===2?1.25:1,.045)},golden(){o("ceramic")},flag(){o("marimba",2**(4/12),.03)},complete(a){const c=[7,12,16];for(let l=0;l<Math.min(c.length,a);l++)o("marimba",2**(c[l]/12),.13+l*.115)},dispose(){i=!0,e==null||e.disconnect(),s&&s.state!=="closed"&&s.close().catch(()=>{}),e=void 0,t=void 0,s=void 0}}}const ld=["#ec814c","#97ba72","#f79f63","#61d0c2","#b590ed"],Cl=1.2;function M1(s){const e=new io;for(let l=0;l<10;l++){const u=Math.PI/2+l*Math.PI/5,h=l%2?.49:1,p=Math.cos(u)*h,f=Math.sin(u)*h;l===0?e.moveTo(p,f):e.lineTo(p,f)}e.closePath();const t=new nr(e,{depth:.31,bevelEnabled:!0,bevelSegments:1,bevelSize:.09,bevelThickness:.09}),n=new Xt({roughness:.81,metalness:0}),i=new fn(t,n,22),r=new Xe,o=new It;let a=0,c=0;return i.frustumCulled=!1,i.visible=!1,s.add(i),{start(l,u,h){a=l,c=u;for(let p=0;p<i.count;p++)r.set(p%3?"#ffd36f":ld[h]??ld[0]),i.setColorAt(p,r);i.instanceColor.needsUpdate=!0},apply(l,u){if(i.visible=u>=0&&u<Cl,l.rotation.y=0,!i.visible)return;const h=Math.min(1,u/.69);l.position.y+=.61*Math.sin(h*Math.PI),l.rotation.y=2*Math.PI*(h*h*(3-2*h));for(let p=0;p<i.count;p++){const f=p*2.39996,g=1.8+p%7*.38;o.position.set(a+Math.cos(f)*u*(1.05+p%4*.25),c+1.18+g*u-2.25*u*u,.11+Math.sin(f)*u*1.1),o.rotation.set(u*3.2+p,u*4.7,p+u*2.1),o.scale.setScalar((.064+p%4*.023)*Math.min(1,(Cl-u)*5)),o.updateMatrix(),i.setMatrixAt(p,o.matrix)}i.instanceMatrix.needsUpdate=!0},dispose(){i.removeFromParent(),i.dispose(),t.dispose(),n.dispose()}}}function y1(){const s=new bt;s.name="Personal Best Clay Ghost",s.visible=!1;const e=[];function t(f,g,x,d,m=0,v=m,y=x){const _=f.index?f.toNonIndexed():f.clone(),b=_.clone();f.dispose(),_.scale(...d).rotateZ(m).translate(...x),b.scale(...d).rotateZ(v).translate(...y);const w=new Xe(g),M=_.attributes.position.count,S=new Float32Array(M*3);for(let C=0;C<M;C++){const A=_.attributes.position.getX(C),D=_.attributes.position.getY(C),N=1+Math.sin(A*19+D*21)*.025;S[C*3]=w.r*N,S[C*3+1]=w.g*N,S[C*3+2]=w.b*N}_.setAttribute("color",new _t(S,3)),_.morphAttributes.position=[b.attributes.position],_.morphAttributes.normal=[b.attributes.normal],b.dispose(),e.push(_)}const n=()=>new wn(1,12,8),i=()=>new ua(.075,.19,3,8);t(n(),"#c7f3fc",[0,1.25,.01],[.277,.288,.245]),t(n(),"#80c3d4",[-.028,1.388,-.042],[.269,.166,.206],-.15),t(n(),"#c7f3fc",[.006,1.21,.246],[.047,.035,.036]),t(n(),"#b9e8f2",[0,.739,0],[.21,.259,.15]),t(n(),"#84c9d9",[0,.487,-.014],[.183,.097,.134]);for(const f of[-1,1])t(n(),"#528997",[f*.094,1.279,.234],[.024,.035,.019]),t(i(),"#b4e8f2",[f*.236,.715,.015],[1,1,.92],f*.26,f*.82,[f*.267,.77,.084]),t(Bf(f),"#b9e8f2",[f*.204,.678,.009],[.76,.76,.76],f*.26,f*.82,[f*.214,.741,.079]),t(new ua(.06,.21,3,8),"#8cd3e5",[f*.103,.269,f*.044],[1,1,1],f*-.08,f*-.46,[f*.117,.325,f*.097]),t(n(),"#71b6cc",[f*.114,.074,.056],[.091,.063,.14],0,f*-.29,[f*.149,.17,f*.098+.056]);const r=Ea(e);for(const f of e)f.dispose();const o=new Xt({vertexColors:!0,color:"#ccf6ff",emissive:"#64c5db",emissiveIntensity:.28,roughness:.82,metalness:.02,transparent:!0,opacity:.42,depthWrite:!1}),a=new Lt(r,o);a.castShadow=a.receiveShadow=!1,s.add(a);const c=document.createElement("canvas");c.width=144,c.height=80;const l=c.getContext("2d");l&&(l.beginPath(),l.moveTo(36,7),l.arcTo(136,7,136,71,31),l.arcTo(136,71,8,71,31),l.arcTo(8,71,8,7,31),l.arcTo(8,7,136,7,31),l.closePath(),l.fillStyle="#164756",l.fill(),l.lineWidth=4,l.strokeStyle="#a3e6ee",l.stroke(),l.font="bold 43px system-ui, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle="#e8fcfa",l.fillText("PB",72,40));const u=new Xn(c);u.colorSpace=Ot;const h=new Kd({map:u,depthWrite:!1,toneMapped:!1}),p=new v0(h);return p.position.set(0,1.83,.05),p.scale.set(.63,.35,1),s.add(p),{group:s,pose(f,g,x,d){const m=d?Math.sin(Math.PI*x):0;s.position.set(f,g,-.58),a.rotation.set(0,1.015-.1*m,-.18*m),a.scale.y=1+.08*m,a.morphTargetInfluences[0]=m,p.position.y=1.83+.13*m},dispose(){s.removeFromParent(),r.dispose(),o.dispose(),h.dispose(),u.dispose()}}}function S1(s){const e=new Map,t=new Map,n=new Xe("#ffc47d"),i=new Xe("#ffd36a"),r=document.createElement("canvas");r.width=r.height=128;const o=r.getContext("2d");if(o){o.fillStyle="#f5d9b9",o.fillRect(0,0,128,128);for(let d=0;d<96;d++)o.fillStyle=d%4===0?"#875b4b":"#b28466",o.globalAlpha=d%4===0?.55:.29,o.beginPath(),o.ellipse((d*47.93+5.1)%128,(d*73.29+13.8)%128,.44+d%5*.17,.48+d%7*.13,d,0,Math.PI*2),o.fill()}const a=new Xn(r);a.colorSpace=Ot,a.wrapS=a.wrapT=ei;const c=new Xt({color:"#ffc846",emissive:"#bd5906",emissiveIntensity:.22,roughness:.42,metalness:.25,vertexColors:!0,normalMap:(s==null?void 0:s.normalMap)??null,roughnessMap:(s==null?void 0:s.roughnessMap)??null,normalScale:new Ae(.51,.51)});c.name="Golden Glaze Stone";function l(d){const m=d==="speckled",v=new Xt({color:m?"#f2d4b8":"#6cbb9a",map:m?a:null,roughness:m?.84:.61,metalness:m?.02:.06,vertexColors:!0,...s,normalScale:new Ae(.64,.64)});v.name=m?"Speckled Stoneware Glaze":"Jade Celadon Glaze";const y=u(v);return h(y,v),y}function u(d){const m=d.clone();m.name="Kiln Flow",m.emissive.copy(n),m.emissiveIntensity=.065;const v=d.clone();return v.name="Master Kiln Flow",v.emissive.copy(i),v.emissiveIntensity=.12,[d,m,v]}function h(d,m){d[1].color.copy(m.color).lerp(n,.16),d[2].color.copy(m.color).lerp(i,.3)}const p=l("speckled"),f=l("jade");function g(d){if(e.has(d))return;const m=d.children[1];if(!(m instanceof Lt)||!(m.material instanceof Xt))return;const v=m.material;let y=t.get(v);y||(y=u(v),t.set(v,y)),e.set(d,{mesh:m,original:v,flow:y})}function x(d,m,v,y){const _=e.get(d);if(!_)return;if(v){_.mesh.material=c;return}const b=y==="speckled"?p:y==="jade"?f:_.flow;_.flow===b&&m&&b[m].color.copy(_.original.color).lerp(m===1?n:i,m===1?.16:.3),_.mesh.material=b[m]}return{bind:g,apply:x,shimmer(d){c.emissiveIntensity=.21+Math.sin(d*3.6)*.045},dispose(){for(const{mesh:d,original:m}of e.values())d.material=m;for(const d of t.values())d[1].dispose(),d[2].dispose();e.clear(),t.clear();for(const d of p)d.dispose();for(const d of f)d.dispose();c.dispose(),a.dispose()}}}const kr=[2,3,4,5,6,7,8,9,10,11,12],b1=[6,7,8,9,12];function jo(s){return`${s.left}x${s.right}`}function Pl(s,e){for(let t=s.length-1;t>0;t--){const n=Math.floor(e()*(t+1));[s[t],s[n]]=[s[n],s[t]]}return s}function w1(s,e=Math.random){const t=s==="mix"?kr:s==="tricky"?b1:[s];if(t.some(o=>!kr.includes(o)))throw new RangeError("Select a times table from 2 through 12.");const n=t.flatMap(o=>kr.map(a=>({left:o,right:a,answer:o*a})));let i=[],r=-1;return{next(o){i.length===0&&(i=Pl([...n],e));const a=u=>!(o!=null&&o.has(jo(u)));let c=i.findIndex(u=>a(u)&&u.answer!==r);c<0&&(c=i.findIndex(a));const l=c>=0?i.splice(c,1)[0]:n.find(u=>a(u)&&u.answer!==r)??n.find(a)??n.find(u=>u.answer!==r)??n[0];return r=l.answer,l}}}function T1(s,e=Math.random){const{left:t,right:n,answer:i}=s,r=new Set;function o(l,u){kr.includes(l)&&kr.includes(u)&&l*u!==i&&r.add(l*u)}o(t-1,n),o(t+1,n),o(t,n-1),o(t,n+1),r.size<2&&(o(t-1,n-1),o(t+1,n+1));const a=Pl([...r],e),c=[i,a[0],a[1]];return Pl(c,e),c}function E1(s,e){const n=[2,10,5,4,9,11,12,3,6,7,8].find(r=>r===s||r===e)??s,i=n===s?e:s;switch(n){case 2:return`Double ${i}: ${i} + ${i}.`;case 10:return`Ten groups of ${i}: multiply ${i} by 10.`;case 5:return`Find 10 × ${i}, then halve it.`;case 4:return`Double ${i}, then double again.`;case 8:return`Double ${i} three times.`;case 9:return`Find 10 × ${i}, then subtract ${i}.`;case 11:return`Find 10 × ${i}, then add ${i}.`;case 12:return`Add 10 × ${i} and 2 × ${i}.`;case 3:return`Double ${i}, then add ${i}.`;case 6:return`Add 5 × ${i} and 1 × ${i}.`;case 7:return`Add 5 × ${i} and 2 × ${i}.`;default:return`Think of ${s} groups of ${e}.`}}const Go=s=>`${Math.min(s.left,s.right)}x${Math.max(s.left,s.right)}`;function A1(s,e,t){const n=s[e];if(!n||t.has(Go(n)))return!1;t.add(Go(n));const i=e+4,r=s.filter(o=>!o.review&&Go(o)!==Go(n));for(;s.length<i;){const o=s.at(-1),a=r.find(c=>c.answer!==(o==null?void 0:o.answer))??r[0]??n;s.push({...a,review:!0})}return s.splice(i,0,{left:n.right,right:n.left,answer:n.answer,review:!0}),!0}function ud(s,e=Math.random){const t=w1(s,e),n=new Map,i=new Map;let r=0,o,a;return{next(){let c;for(const h of i.values())h.dueAfter<=r&&(!c||h.dueAfter<c.dueAfter)&&(c=h);if(c)return o=jo(c.fact),a=o,c.fact;a=void 0;const l=new Set(i.keys());o&&l.add(o);const u=t.next(l);return o=jo(u),u},record(c,l){const u=jo(c);if(l){if(r++,a===u){i.delete(u);const p=n.get(u);p&&(p.recovered=!0),a=void 0}return}const h=n.get(u)??{fact:c,misses:0,recovered:!1};h.misses++,h.recovered=!1,n.set(u,h),a=void 0,i.delete(u),i.set(u,{fact:c,dueAfter:r+4})},review(){return Array.from(n.values(),c=>({...c})).sort((c,l)=>l.misses-c.misses)}}}const Pc=60,R1=1e-9;function hd(s){let e=0,t=0,n=0,i=0,r=0,o=!1;return{advance(a){o||!Number.isFinite(a)||a<=0||(e+=a,s&&e>=Pc-R1&&(e=Pc,o=!0))},record(a){o||(a?(t++,i++,r=Math.max(i,r)):(n++,i=0))},snapshot(){const a=t+n;return{elapsed:e,remaining:s?Pc-e:1/0,correct:t,incorrect:n,accuracy:a===0?0:t/a*100,streak:i,bestStreak:r,factsPerMinute:e===0?0:t/e*60,finished:o}}}}const ma=12,Qo=[2,3,4,5,6,7,8,9,10,11,12],C1=[{name:"Sunlit Terracotta Canyon",badge:"☀",description:"Anchor Tables"},{name:"Mossy Forest Creek",badge:"♣",description:"Doubling Chain"},{name:"Golden Sunset Mesa",badge:"◆",description:"Pattern Tables"},{name:"Twilight Glaze Lagoon",badge:"☾",description:"Core & Tricky Tables"},{name:"Starlight Summit Kiln",badge:"✦",description:"12×12 Fluency Mastery"}],P1=[["×10","×10",[10],"Ten groups of a number make ten times that number."],["×5","×5",[5],"Multiply by ten, then halve."],["×2","×2",[2],"Double the other factor."],["×10 & ×5 Mix","×10 and ×5",[10,5],"A five-times fact is half the ten-times fact."],["Anchor Canyon Crossing","×2, ×5 and ×10",[2,5,10],"Choose your quickest anchor fact."],["×4","×4",[4],"Double twice to multiply by four."],["×8","×8",[8],"Double the four-times fact."],["×2 & ×4 Doubling","×2 and ×4",[2,4],"A four-times fact is twice the two-times fact."],["×4 & ×8 Doubling","×4 and ×8",[4,8],"Double the four-times fact to get the eight-times fact."],["Doubling Creek Crossing","×2, ×4 and ×8",[2,4,8],"Start by doubling. Repeat as needed for fours and eights."],["×9 (10× − 1×)","×9",[9],"Find ten groups, then subtract one group."],["×11","×11",[11],"Add one group to the ten-times fact."],["Square Numbers","2×2 to 12×12",Qo,"A square number has two equal factors.",!0],["×9 & ×11 Mix","×9 and ×11",[9,11],"Use ten groups. Take away one for nine or add one for eleven."],["Pattern Mesa Crossing","×9, ×10 and ×11",[9,10,11],"Look for a fact close to ten groups."],["×3","×3",[3],"Double, then add one group."],["×6","×6",[6],"Double the three-times fact or add one group to the five-times fact."],["×7","×7",[7],"Put five groups and two groups together."],["×12","×12",[12],"Add the ten-times and two-times facts."],["Tricky Lagoon Crossing","×3, ×6, ×7 and ×12",[3,6,7,12],"Build a tricky fact from an anchor fact you remember."],["6s, 7s & 8s Power Mix","×6, ×7 and ×8",[6,7,8],"Recall first. Split or double if you need a bridge."],["7s, 8s & 9s Gauntlet","×7, ×8 and ×9",[7,8,9],"Switch between splitting, doubling and subtracting from ten groups."],["8s, 9s & 12s Gauntlet","×8, ×9 and ×12",[8,9,12],"Recall a related fact if the product does not come to mind."],["12×12 Speed Run","All tables ×2–×12",Qo,"Aim for accurate recall across all the tables."],["Grand Clay Summit","All tables ×2–×12",Qo,"Choose the quickest reliable way to each product."]],Qn=P1.map(([s,e,t,n,i],r)=>{const o=Math.floor(r/5);return{id:r+1,title:s,focus:e,chapter:o,crossing:(r+1)%5===0,goal:(24-o)/10,tables:t,strategy:n,squares:i}});function to(s,e,t){return s>=1&&s<=Qn.length&&(t||s===1||(e[s-1]??0)>=2)}function ga(s,e=Math.random){var r;const t=[...s.tables];for(let o=t.length-1;o>0;o--){const a=Math.floor(e()*(o+1));[t[a],t[o]]=[t[o],t[a]]}const n=new Set,i=[];for(let o=0;o<ma;o++){const a=t[o%t.length],c=(r=i.at(-1))==null?void 0:r.answer,l=(s.squares?[a]:Qo).filter(g=>a*g!==c),u=l.filter(g=>!n.has(`${Math.min(a,g)}x${Math.max(a,g)}`)),h=u.length>0?u:l.length>0?l:[a],p=h[Math.floor(e()*h.length)];n.add(`${Math.min(a,p)}x${Math.max(a,p)}`);const f=o%2===1;i.push({left:f?p:a,right:f?a:p,answer:a*p})}return i}const dd=(s,e,t=!1)=>s==="type"&&e&&!t;function L1(s,e,t,n,i,r={}){const o=r.total??ma,a=r.firstTryCorrect??Math.max(0,s-e),c=s?Math.min(100,100*a/o):0,l=s>=o,u=c>=80,h=Number.isFinite(t)&&t>0&&t<=n*1e3,p=l?r.assisted||!u?1:(i?c===100:c>=90&&h)?3:2:0;let f;return l?r.assisted?f="1★ Complete — Score 2★ (80%+ accuracy) to unlock the next stage! Switch to Type to Leap for 2★–3★ mastery!":p===1?f="1★ Complete — Score 2★ (80%+ accuracy) to unlock the next stage!":p===3?f=i?"Spotless accuracy unlocked Star 3 in Calm Mode!":"You met the speed and accuracy goals for Star 3!":i?f="Finish with spotless accuracy for Star 3 in Calm Mode.":c<90?f="Aim for 90%+ first-try accuracy for Star 3.":!Number.isFinite(t)||t<=0?f=`Aim for ${n.toFixed(1)}s per jump for Star 3.`:f=`${(Math.ceil((t-n*1e3)/100)/10).toFixed(1)}s faster per jump for Star 3!`:f=`${o-s} more jumps to finish the stage.`,{stars:p,accuracy:c,averageMs:t,coaching:f}}const I1=8;function Gf(s){var r;const e=[...new Set(s.filter(o=>!o.assisted).map(o=>o.day))].slice(-2),t=(r=s.at(-1))==null?void 0:r.day,n=new Set([...e,t]),i=new Set;for(const o of n){const a=s.filter(l=>l.day===o);for(const l of a.filter(u=>!u.assisted).slice(-6))i.add(l);const c=a.at(-1);c!=null&&c.assisted&&i.add(c)}return s.filter(o=>i.has(o))}function N1(s=new Date){return[s.getFullYear(),String(s.getMonth()+1).padStart(2,"0"),String(s.getDate()).padStart(2,"0")].join("-")}function Vf(s){return Array.isArray(s)?Gf(s.flatMap(e=>{if(!e||typeof e!="object")return[];const{day:t,correct:n,assisted:i,calm:r,ms:o}=e;return typeof t!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(t)||typeof n!="boolean"||typeof i!="boolean"||typeof r!="boolean"||typeof o!="number"||!Number.isSafeInteger(o)||o<0?[]:[{day:t,correct:n,assisted:i,calm:r,ms:o}]})):[]}function D1(s,e,t,n,i={}){const r=Math.min(e.left,e.right),o=Math.max(e.left,e.right);if(!Number.isInteger(r)||!Number.isInteger(o)||r<2||o>12||!Number.isFinite(n)||n<0)return;const a=`${r}x${o}`,c=s[a]??(s[a]={attempts:0,correct:0,totalMs:0});c.attempts++,c.correct+=Number(t),c.totalMs+=Math.round(n),c.evidence=Gf([...c.evidence??[],{day:i.day??N1(),correct:t,assisted:i.assisted??!1,calm:i.calm??!1,ms:Math.round(n)}])}function U1(s){if(!s.length)return null;s.sort((t,n)=>t-n);const e=Math.floor(s.length/2);return s.length%2?s[e]:(s[e-1]+s[e])/2}function fd(s,e,t){const n=s.map(h=>(h.evidence??[]).filter(p=>!t||p.day===t)),i=n.flatMap(h=>h.filter(p=>!p.assisted)),r=i.filter(h=>h.correct),o=n.filter(h=>h.some(p=>!p.assisted)).length,a=i.length?100*r.length/i.length:null,c=U1(r.filter(h=>!h.calm).map(h=>h.ms)),l=n.some(h=>{const p=h.at(-1);return p&&(!p.correct||p.assisted)});let u="Unsampled";return o>=e&&a!==null&&(a<85||l?u="Developing":a>=90&&c!==null&&c<=2200?u="Automatic":u="Accurate"),{coverage:o,attempts:i.length,accuracy:a,medianMs:c,averageMs:c,status:u}}function Ll(s,e){const t=fd(s,e),i=[...new Set(s.flatMap(r=>(r.evidence??[]).filter(o=>o.correct&&!o.assisted).map(o=>o.day)))].filter(r=>fd(s,e,r).status==="Automatic");return{...t,durableCrossDay:t.status==="Automatic"&&i.length>=2}}function Wf(s){return Object.entries(s).filter(([,e])=>e.attempts>0).map(([e,t])=>{const[n,i]=e.split("x").map(Number),r=Ll([t],1),o=Math.max(0,(r.medianMs??2200)-2200)/1e3+(100-(r.accuracy??0))/20+(r.status==="Developing"?3:0);return{fact:{left:n,right:i,answer:n*i},history:t,...r,need:o}}).sort((e,t)=>t.need-e.need||(t.medianMs??0)-(e.medianMs??0)||e.fact.left-t.fact.left||e.fact.right-t.fact.right)}function du(s){const e=Wf(s),t=Array.from({length:11},(r,o)=>{const a=o+2,c=e.filter(({fact:l})=>l.left===a||l.right===a).map(l=>l.history);return{table:a,...Ll(c,I1)}}),n=e.filter(({status:r})=>r!=="Automatic").slice(0,5).map(({fact:r,medianMs:o,averageMs:a,accuracy:c,status:l,durableCrossDay:u})=>({fact:r,medianMs:o,averageMs:a,accuracy:c,status:l,durableCrossDay:u})),i=Array.from({length:11},(r,o)=>o+2).flatMap(r=>Array.from({length:13-r},(o,a)=>{const c=r+a,l=s[`${r}x${c}`];return{fact:{left:r,right:c,answer:r*c},...Ll(l?[l]:[],1)}}));return{tables:t,facts:n,allFacts:i}}function Xf(s,e=Math.random){const t=Wf(s);if(!t.length)return ga(Qn[0],e);const n=t.filter(({status:c})=>c!=="Automatic"),i=(n.length?n:t).slice(0,5),r=[],o=new Map;function a(c){const l=o.get(c)??0;o.set(c,l+1);const u=l%2===1;r.push(u?{left:c.right,right:c.left,answer:c.answer}:c)}for(const{fact:c}of i)a(c);for(;r.length<12;){const c=r.at(-1),l=i.filter(({fact:f})=>f.answer!==(c==null?void 0:c.answer)),u=l.length?l:i;let h=e()*u.reduce((f,g)=>f+1+g.need,0);const p=u.find(f=>(h-=1+f.need)<0)??u.at(-1);a(p.fact)}return r}function Lc(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function F1(s){const e={};if(!Lc(s))return e;for(const{id:t}of Qn){const n=s[t];if(!Lc(n))continue;const{stars:i,duration:r,jumps:o}=n;if(typeof i!="number"||!Number.isInteger(i)||i<1||i>3||typeof r!="number"||!Number.isSafeInteger(r)||r<=0||!Array.isArray(o)||o.length!==ma)continue;let a=0;const c=[];for(const l of o){if(!Lc(l))break;const{launch:u,land:h,lane:p}=l;if(typeof u!="number"||!Number.isSafeInteger(u)||u<a||typeof h!="number"||!Number.isSafeInteger(h)||h<=u||h>r||typeof p!="number"||!Number.isInteger(p)||p<0||p>2)break;c.push({launch:u,land:h,lane:p}),a=h}c.length===ma&&a===r&&(e[t]={stars:i,duration:r,jumps:c})}return e}function O1(s,e,t){const n=s[e];return n&&(t.stars<n.stars||t.stars===n.stars&&t.duration>=n.duration)?!1:(s[e]=t,!0)}function B1(s){const e={stone:0,progress:0,finished:!1};return function(n,i){const r=s[n];if(e.stone=0,e.progress=0,e.finished=!r||i>=r.duration,!r)return e;for(const o of r.jumps){if(i<o.land)return e.progress=Math.max(0,(i-o.launch)/(o.land-o.launch)),e;e.stone++}return e}}const ds=[{id:"satchel",name:"Explorer Satchel",kind:"wearable",goal:"Earn 5 Journey stars"},{id:"scarf",name:"Striped Clay Scarf",kind:"wearable",goal:"Earn 12 Journey stars"},{id:"glasses",name:"Round Scholar Glasses",kind:"wearable",goal:"Turn any 3 tables Automatic in Brain Map"},{id:"headphones",name:"Studio Clay Headphones",kind:"wearable",goal:"Earn 25 Journey stars"},{id:"capelet",name:"7-Table Explorer Capelet",kind:"wearable",goal:"Turn ×7 Automatic in Brain Map"},{id:"goggles",name:"8-Table Star Goggles",kind:"wearable",goal:"Turn ×8 Automatic in Brain Map"},{id:"speckled",name:"Speckled Stoneware Glaze",kind:"glaze",goal:"Earn 35 Journey stars"},{id:"jade",name:"Jade Celadon Glaze",kind:"glaze",goal:"Turn ×12 Automatic in Brain Map"}];function qf(s){const e=s&&typeof s=="object"?s:{},t=Array.isArray(e.unlocked)?e.unlocked:[],n=ds.filter(r=>t.includes(r.id)).map(r=>r.id);function i(r){var o;return((o=ds.find(a=>a.kind===r&&a.id===e[r]&&n.includes(a.id)))==null?void 0:o.id)??null}return{unlocked:n,wearable:i("wearable"),glaze:i("glaze")}}function k1(s,e,t){const n=du(t).tables.filter(o=>o.status==="Automatic").map(o=>o.table),i={satchel:e>=5,scarf:e>=12,glasses:n.length>=3,headphones:e>=25,capelet:n.includes(7),goggles:n.includes(8),speckled:e>=35,jade:n.includes(12)},r=ds.filter(o=>i[o.id]&&!s.unlocked.includes(o.id)).map(o=>o.id);return s.unlocked.push(...r),r}function z1(s,e){const t=ds.find(n=>n.id===e);return!t||!s.unlocked.includes(e)?!1:(s[t.kind]=s[t.kind]===e?null:e,!0)}const pd="canyon-art-direction-journey-v1",md=6,$i=["#bf684b","#287b74","#a17aab","#cf9b38","#3b73a6","#72843e"],Vs=s=>typeof s=="object"&&s!==null&&!Array.isArray(s);function Yf(s){return s.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim().replace(/\s+/gu," ").slice(0,18).trim()}function Il(s,e){var n,i;const t=Yf(s);if(!t)throw new Error("Enter a short learner name.");return{id:((i=(n=globalThis.crypto)==null?void 0:n.randomUUID)==null?void 0:i.call(n))??`${Date.now()}-${Math.random().toString(36).slice(2)}`,name:t,color:$i.includes(e)?e:$i[0],calm:!1,character:kf,stars:{},diagnostics:{},workshop:qf(void 0),ghosts:{},ghostOn:!0}}function $f(s,e=!1){if(!Vs(s)||typeof s.name!="string"||!Yf(s.name))return null;const t=Il(s.name,typeof s.color=="string"?s.color:$i[0]);if(!e&&typeof s.id=="string"&&/^[a-zA-Z0-9-]{1,72}$/.test(s.id)&&(t.id=s.id),t.calm=s.calm===!0,zf(s.character)&&(t.character=s.character),t.workshop=qf(s.workshop),t.ghosts=F1(s.ghosts),t.ghostOn=s.ghostOn!==!1,Vs(s.stars))for(let n=1;n<=25;n++){const i=s.stars[n];typeof i=="number"&&Number.isInteger(i)&&i>=1&&i<=3&&(t.stars[n]=i)}if(Vs(s.diagnostics))for(let n=2;n<=12;n++)for(let i=n;i<=12;i++){const r=`${n}x${i}`,o=s.diagnostics[r];if(!Vs(o))continue;const{attempts:a,correct:c,totalMs:l}=o;typeof a=="number"&&Number.isSafeInteger(a)&&a>0&&typeof c=="number"&&Number.isSafeInteger(c)&&c>=0&&c<=a&&typeof l=="number"&&Number.isSafeInteger(l)&&l>=0&&(t.diagnostics[r]={attempts:a,correct:c,totalMs:l,evidence:Vf(o.evidence)})}return t}function Kf(s){let e=2166136261;for(const t of s)e=Math.imul(e^t,16777619);return(e>>>0).toString(36).padStart(7,"0")}function H1(s){const e=Array.from({length:25},(a,c)=>s.stars[c+1]??0).join("").replace(/0+$/,""),t=Object.entries(s.diagnostics).map(([a,c])=>{const[l,u]=a.split("x").map(Number);return[l*13+u,c.attempts,c.correct,c.totalMs,(c.evidence??[]).map(h=>[h.day,Number(h.correct)+2*Number(h.assisted)+4*Number(h.calm),h.ms])]}),n=[1,s.name,$i.indexOf(s.color),s.calm?1:0,e,t,s.character];(s.workshop.unlocked.length||Object.keys(s.ghosts).length||!s.ghostOn)&&n.push({workshop:s.workshop,ghosts:s.ghosts,ghostOn:s.ghostOn});const i=new TextEncoder().encode(JSON.stringify(n));let r="";for(const a of i)r+=String.fromCharCode(a);const o=btoa(r).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return`CLAY-${Kf(i)}.${o}`}function G1(s){if(s.length>48e3)throw new Error("This Save Code is too long.");const e=/^CLAY-([0-9a-z]{7})\.([A-Za-z0-9_-]+)$/.exec(s.trim());if(!e)throw new Error("Paste a complete CLAY Save Code.");try{const t=Uint8Array.from(atob(e[2].replace(/-/g,"+").replace(/_/g,"/")),g=>g.charCodeAt(0));if(Kf(t)!==e[1])throw new Error("checksum");const n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t));if(!Array.isArray(n)||n[0]!==1)throw new Error("version");const[,i,r,o,a,c,l,u]=n;if(!Number.isInteger(r)||!$i[r]||typeof a!="string"||!/^[0-3]{0,25}$/.test(a)||!Array.isArray(c)||c.length>66)throw new Error("format");const h=Object.fromEntries(Array.from(a,(g,x)=>[x+1,Number(g)])),p={};for(const g of c){if(!Array.isArray(g)||g.length!==4&&g.length!==5||!Number.isInteger(g[0]))throw new Error("fact");const[x,d,m,v,y]=g,_=Vf(Array.isArray(y)?y.map(b=>!Array.isArray(b)||b.length!==3||!Number.isInteger(b[1])||b[1]<0||b[1]>7?null:{day:b[0],correct:!!(b[1]&1),assisted:!!(b[1]&2),calm:!!(b[1]&4),ms:b[2]}):[]);p[`${Math.floor(x/13)}x${x%13}`]={attempts:d,correct:m,totalMs:v,evidence:_}}const f=$f({...Vs(u)?u:{},name:i,color:$i[r],calm:o===1,character:l,stars:h,diagnostics:p},!0);if(f)return f}catch{}throw new Error("This Save Code could not be verified. Copy it again and retry.")}function V1(s){if(!s)try{s=globalThis.localStorage}catch{}let e=[],t="",n=!1;try{const a=JSON.parse((s==null?void 0:s.getItem(pd))??"null");if(Vs(a)&&Array.isArray(a.profiles)){const c=new Set;e=a.profiles.slice(0,md).flatMap(l=>{const u=$f(l);return!u||c.has(u.id)?[]:(c.add(u.id),[u])}),t=typeof a.activeId=="string"?a.activeId:"",n=a.teacher===!0}}catch{}e.length||e.push(Il("Player 1",$i[0])),e.some(a=>a.id===t)||(t=e[0].id);function i(){try{s==null||s.setItem(pd,JSON.stringify({profiles:e,activeId:t,teacher:n}))}catch{}}function r(){return e.find(a=>a.id===t)}function o(a){if(e.length>=md)throw new Error("All six learner slots are in use.");return e.push(a),t=a.id,i(),a}return{list:()=>[...e],active:r,save:i,select(a){if(!e.some(c=>c.id===a))throw new Error("That learner is unavailable.");t=a,i()},add(a,c){return o(Il(a,c))},exportCode(){return H1(r())},importCode(a){return o(G1(a))},teacherUnlocked:()=>n,setTeacherUnlocked(a){n=a,i()}}}function W1(){let s=0;return{tier(){return s>=6?2:s>=3?1:0},upcomingGolden(){return s>0&&(s+1)%5===0},accept(e,t,n){return s=e&&(n||t<=2e3)?s+1:0,s>0&&s%5===0},reset(){s=0}}}const X1=["Rhythm Warm-Up","Brain Map Rescue","Journey Push"],gd=1.5;function q1(s){return Qn.find(e=>(s[e.id]??0)<2&&to(e.id,s,!1))??Qn.find(e=>(s[e.id]??0)<3&&to(e.id,s,!1))??Qn[Qn.length-1]}function Y1(s,e,t,n=Math.random){const i=ga(Qn[e.chapter*5],n);if(s===2)return ga(e,n);if(s===1)return(du(t).facts.length?Xf(t,n):i).slice(0,10);const r=Object.entries(t).filter(([,c])=>(c.evidence??[]).filter(l=>!l.assisted).length>=2&&(c.evidence??[]).filter(l=>!l.assisted&&l.correct).length/(c.evidence??[]).filter(l=>!l.assisted).length>=.9).sort(([,c],[,l])=>l.attempts-c.attempts||c.totalMs/c.attempts-l.totalMs/l.attempts).map(([c],l)=>{const[u,h]=c.split("x").map(Number);return{left:l%2?h:u,right:l%2?u:h,answer:u*h}}),o=new Set;return[...r,...i].filter(c=>o.has(c.answer)?!1:(o.add(c.answer),!0)).slice(0,8)}function $1(s,e,t){const n=`${Math.min(e.left,e.right)}x${Math.max(e.left,e.right)}`,i=s.get(n);i?(i.totalMs+=t,i.count++):s.set(n,{totalMs:t,count:1})}function K1(s,e){let t=0,n=0;for(const[i,r]of s){const o=e.get(i);o&&(t+=r.totalMs/r.count-o.totalMs/o.count,n++)}return n>0?Math.round(t/n):null}function Z1(s){const e=new L;let t=-3.3,n=0,i=0;return{update(r,o,a,c,l=!1,u=r,h=0,p=!1,f=!1){const g=s.aspect<.85,x=Math.max(g?1.65:2.3,(u-r)*.46),d=p?g?0:-2.35:c?g?-1.8:-3.35:r+x,m=p?g?-1.45:.75:c?g?-5.1:.15:o*.63+.59+h*.32,v=l?1:1-Math.exp(-Math.min(a,.055)*(c?4.8:10));i+=((f?1:0)-i)*v;const y=d*(1-i)+(s.aspect>=1.6?-.45:.65)*i;t+=(y-t)*v,n+=(m-n)*v;const _=p?g?8.6:7.4:g?Math.max(16.8,10.3/s.aspect):Math.max(c?13.2:14.5,17/s.aspect),w=s.aspect>=1.6&&!p?_*(c?1:.9)*(1+.115*i):_*(1+.24*i),M=g?58:36;return s.fov!==M&&(s.fov=M,s.updateProjectionMatrix()),s.position.set(t+(p?4.3:.53),n+w*(p?.13:s.aspect>=1.6?.105:.215),w),s.lookAt(t,n,0),s.updateMatrixWorld(),t},project(r,o,a,c,l,u){e.set(r,o,a).project(s),u.x=(e.x+1)*c/2,u.y=(1-e.y)*l/2}}}const Vo=1/120,Zf=.1;function J1(s){let e=0;return{step(t){for(e+=Math.min(Math.max(0,t),Zf);e+1e-9>=Vo;)s(Vo),e-=Vo;return Math.max(0,e/Vo)},reset(){e=0}}}function j1(s,e){const t=J1(s);let n=performance.now(),i=0,r=requestAnimationFrame(o);function o(a){const c=Math.max(0,(a-n)/1e3);n=a,i+=Math.min(c,Zf),e(t.step(c),c,i),r=requestAnimationFrame(o)}return{reset(){t.reset(),n=performance.now()},dispose(){cancelAnimationFrame(r)}}}function Q1(){let s="";return{get value(){return s},clear(){s=""},erase(){s=s.slice(0,-1)},push(e,t){s+=e;const n=String(t);return s===n?"correct":n.startsWith(s)?"pending":"wrong"}}}function eS(s){function e(t){if(!(t.repeat||t.altKey||t.ctrlKey||t.metaKey)){if(t.key==="Escape"){s.pause();return}s.active()&&(s.mode()==="stones"&&/^[1-3]$/.test(t.key)?(t.preventDefault(),s.stone(Number(t.key)-1)):s.mode()==="type"&&/^\d$/.test(t.key)?(t.preventDefault(),s.digit(t.key)):s.mode()==="type"&&t.key==="Enter"?(t.preventDefault(),s.submit()):s.mode()==="type"&&t.key==="Backspace"&&(t.preventDefault(),s.erase()))}}return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)}function tS(s){var x;const e=s.querySelector(".keypad-grip"),t=s.parentElement,n="clay-canyon-keypad-position-v1";let i=1;try{const d=localStorage.getItem(n);d!==null&&Number.isFinite(Number(d))&&(i=Math.max(0,Math.min(1,Number(d))))}catch{}let r=null,o=0,a=0;function c(){const d=t.getBoundingClientRect().width,m=Math.min(16,Math.max(4,(d-s.offsetWidth)/2));return{min:m,max:Math.max(m,d-s.offsetWidth-m)}}function l(){if(s.hidden||!s.offsetWidth)return;const{min:d,max:m}=c();s.style.left=Math.round(d+(m-d)*i)+"px",s.style.right="auto",s.dataset.horizontalPosition=String(i)}function u(d,m=!1){if(i=Math.max(0,Math.min(1,d)),l(),m)try{localStorage.setItem(n,String(i))}catch{}}e.addEventListener("pointerdown",d=>{r!==null||d.button!==0||(d.preventDefault(),r=d.pointerId,o=d.clientX,a=s.getBoundingClientRect().left-t.getBoundingClientRect().left,e.setPointerCapture(d.pointerId),s.classList.add("keypad-dragging"))}),e.addEventListener("pointermove",d=>{if(d.pointerId!==r)return;const{min:m,max:v}=c();v>m&&u((a+d.clientX-o-m)/(v-m))});function h(d){d.pointerId===r&&(r=null,s.classList.remove("keypad-dragging"),u(i,!0))}e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("lostpointercapture",h),e.addEventListener("keydown",d=>{const m={ArrowLeft:i-.1,ArrowRight:i+.1,Home:0,End:1};d.key in m?(d.preventDefault(),d.stopPropagation(),u(m[d.key],!0)):(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),d.stopPropagation())});let p=null;const f=new WeakMap,g=d=>d.target.closest("button[data-digit],button[data-action]");s.addEventListener("pointerdown",d=>{const m=g(d);if(d.pointerType==="mouse"&&m){f.delete(m);return}d.pointerType!=="touch"||p||!m||(p={id:d.pointerId,button:m,x:d.clientX,y:d.clientY})}),s.addEventListener("pointercancel",d=>{(p==null?void 0:p.id)===d.pointerId&&(f.set(p.button,performance.now()),p=null)}),s.addEventListener("pointerup",d=>{if((p==null?void 0:p.id)!==d.pointerId)return;const{button:m,x:v,y}=p;p=null,f.set(m,performance.now());const _=m.getBoundingClientRect();Math.hypot(d.clientX-v,d.clientY-y)<12&&d.clientX>=_.left&&d.clientX<=_.right&&d.clientY>=_.top&&d.clientY<=_.bottom&&m.getAttribute("aria-disabled")!=="true"&&!m.disabled&&(d.preventDefault(),m.click())}),s.addEventListener("click",d=>{var _;const m=g(d);if(!m||!d.isTrusted)return;const v=d.pointerType==="touch"||((_=d.sourceCapabilities)==null?void 0:_.firesTouchEvents),y=f.has(m)&&performance.now()-f.get(m)<900&&d.detail>0;(v||y)&&(d.preventDefault(),d.stopImmediatePropagation())},!0),new ResizeObserver(l).observe(t),new ResizeObserver(l).observe(s),new MutationObserver(l).observe(s,{attributes:!0,attributeFilter:["hidden"]}),(x=window.visualViewport)==null||x.addEventListener("resize",l),l()}const Ic=[{name:"Automatic",style:"automatic",mark:"◆"},{name:"Accurate",style:"getting-faster",mark:"▲"},{name:"Developing",style:"needs-practice",mark:"●"},{name:"Unsampled",style:"not-played",mark:"○"}];function nS(s,e){s.innerHTML=`<header class="journey-heading">
    <div><h2 id="modal-title">My Brain Map</h2><p>Independent first tries count. Practise at least 8 of 11 facts to reveal a table’s readiness.</p></div>
    <button class="journey-close" type="button" data-action="title" aria-label="Close My Brain Map">×</button>
  </header>
  <div class="brain-tables" aria-label="Table readiness"></div>
  <div class="brain-legend" aria-label="Readiness key">${Ic.map(i=>`<span class="${i.style}">${i.mark} ${i.name}</span>`).join("")}</div>
  <section class="brain-facts"><h3>Facts to Practise</h3><ul></ul></section>
  <button class="primary" type="button" data-action="weak-spots">Practice Weak Spots <span aria-hidden="true">→</span></button>`;const t=s.querySelector(".brain-tables");for(const i of e.tables){const r=document.createElement("div"),o=Ic.find(a=>a.name===i.status)??Ic[3];r.className=`brain-table ${o.style}`,r.title=`×${i.table}: ${o.name} · ${i.coverage}/11 independent facts${i.accuracy===null?"":` · ${Math.round(i.accuracy)}% first try`}${i.medianMs===null?"":` · ${(i.medianMs/1e3).toFixed(1)}s median`}${i.durableCrossDay?" · 2-Day Durable":""}`,r.setAttribute("aria-label",r.title),r.innerHTML=`<strong>×${i.table}</strong><span aria-hidden="true">${o.mark}</span><small style="font-size:.6rem;line-height:1.15">${i.coverage}/11</small>${i.durableCrossDay?'<small style="font-size:.56rem;line-height:1.1">2-Day Durable</small>':""}`,t.append(r)}const n=s.querySelector("ul");for(const i of e.facts.slice(0,5)){const r=document.createElement("li"),o=document.createElement("strong");o.textContent=`${i.fact.left} × ${i.fact.right}`;const a=document.createElement("span");a.textContent=`${i.status}${i.medianMs===null?"":` · ${(i.medianMs/1e3).toFixed(1)}s`}`,r.append(o,a),n.append(r)}if(!n.children.length){const i=document.createElement("li");i.textContent="Keep leaping to sample more facts across your tables.",n.append(i)}}const iS=["canyon","forest","mesa","lagoon","summit"];function sS(s,e,t,n,i){s.innerHTML=`
    <header class="journey-heading">
      <div><h2 id="modal-title">Journey Map</h2><p>Five chapters · 25 stages</p></div>
      <strong class="journey-total"></strong>
      <button class="journey-close" type="button" data-action="title" aria-label="Close journey map">×</button>
    </header>
    <div class="journey-chapters"></div>
    <footer class="journey-actions">
      <button class="clay-secondary teacher-toggle" type="button" data-action="teacher" aria-pressed="${i}">Teacher: Unlock All <span>${i?"On":"Off"}</span></button>
      <button class="clay-secondary" type="button" data-action="quick">Quick Practice <small>60s Sprint / Endless</small></button>
    </footer>`,s.querySelector(".journey-total").textContent=`${e.reduce((o,a)=>o+(n[a.id]??0),0)} / 75 ★`;const r=s.querySelector(".journey-chapters");t.forEach((o,a)=>{const c=document.createElement("section");c.className=`journey-band ${iS[a]}`;const l=document.createElement("div");l.className="chapter-heading";const u=document.createElement("span");u.className="chapter-badge",u.textContent=o.badge,u.setAttribute("aria-hidden","true");const h=document.createElement("div"),p=document.createElement("h3");p.textContent=o.name;const f=document.createElement("p");f.textContent=o.description,h.append(p,f),l.append(u,h);const g=document.createElement("ol");g.className="stage-nodes";for(const x of e.filter(d=>d.chapter===a)){const d=document.createElement("li"),m=document.createElement("button"),v=n[x.id]??0,y=to(x.id,n,i);m.type="button",m.dataset.stage=String(x.id),m.className=`stage-node${x.crossing?" stage-crossing":""}`,m.disabled=!y,m.setAttribute("aria-label",`Stage ${x.id} · ${x.title} · ${v} of 3 stars${y?"":" · Locked"}`),m.title=`${x.title} · ${x.focus}${x.crossing?" · Chapter Crossing":""}`;const _=document.createElement("span");_.className="stage-position",_.textContent=x.crossing?`${x.id} ⚑`:String(x.id);const b=document.createElement("span");b.className="stage-title",b.textContent=x.title;const w=document.createElement("span");w.className="stage-focus",w.textContent=x.focus,w.hidden=x.title===x.focus;const M=document.createElement("span");M.className="stage-rating",M.innerHTML=`<b>${"★".repeat(v)}</b>${"☆".repeat(3-v)}`,M.setAttribute("aria-hidden","true"),m.append(_,b,w,M),d.append(m),g.append(d)}c.append(l,g),r.append(c)})}const rS={satchel:"#a95a3e",scarf:"#bc7b31",glasses:"#76513e",headphones:"#765778",capelet:"#a35349",goggles:"#b98435",speckled:"#bf9b75",jade:"#61896b"};function oS(s,e){s.innerHTML=`<header class="journey-heading">
    <div><h2 id="modal-title">Clay Workshop</h2><p>Choose one accessory and one stone glaze.</p></div>
    <button class="journey-close" type="button" data-action="close-workshop" aria-label="Close Clay Workshop">×</button>
  </header>
  <div class="workshop-items"></div>`;const t=s.querySelector(".workshop-items");for(const n of ds){const i=e.unlocked.includes(n.id),r=n.id===(n.kind==="wearable"?e.wearable:e.glaze),o=document.createElement("div");o.className="workshop-item",o.dataset.kind=n.kind;const a=document.createElement("button");a.type="button",a.className="clay-secondary",a.dataset.item=n.id,a.disabled=!i,a.setAttribute("aria-label",n.name),a.setAttribute("aria-pressed",String(r));const c=document.createElement("i");c.className=`workshop-swatch ${n.id}`,c.style.setProperty("--item-color",rS[n.id]),c.setAttribute("aria-hidden","true");const l=document.createElement("span");l.className="workshop-item-details";const u=document.createElement("strong");u.textContent=n.name;const h=document.createElement("small");h.id=`workshop-${n.id}-status`,h.textContent=r?"Equipped · Tap to remove":i?"Tap to equip":`Locked · ${n.goal}`,a.setAttribute("aria-describedby",h.id),l.append(u,h),a.append(c,l),o.append(a),t.append(o)}}const _d=s=>`${s.left} × ${s.right}`,aS=[...Array.from({length:11},(s,e)=>`<option value="${e+2}">×${e+2} Table</option>`),'<option value="tricky">Tricky Tables · 6, 7, 8, 9, 12</option>','<option value="mix" selected>Full Mix · 2–12</option>'].join(""),cS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13 1a3 3 0 0 1 0 4m2-7a7 7 0 0 1 0 10"/></svg>',lS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12m6-12v12"/></svg>',Bs='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>',uS=["Terracotta","Lagoon","Glaze","Amber","Sky","Moss"],xd=(s=!1)=>`<button class="clay-secondary calm-toggle" data-action="calm" aria-pressed="${s}" type="button">Calm Mode <span>${s?"On":"Off"}</span></button>`,vd=s=>`<button class="clay-secondary ghost-toggle ${s}" data-action="ghost" aria-pressed="true" type="button" hidden>PB Ghost: <span>On</span></button>`;function hS(s,e){s.innerHTML=`
    <div class="top-controls">
      ${vd("ghost-hud")}
      <button class="icon-button" data-action="mute" aria-label="Mute sound" aria-pressed="false">${cS}</button>
      <button class="icon-button" data-action="pause" aria-label="Pause" hidden>${lS}</button>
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
          <div class="select-wrap"><select id="learner-color" name="color">${$i.map((R,O)=>`<option value="${R}">${uS[O]}</option>`).join("")}</select></div>
          <button class="clay-secondary" type="submit" data-action="add-profile">Add</button>
          <p class="profile-feedback" role="status" hidden></p>
        </form>
        <fieldset class="character-picker"><legend>Character</legend><div class="character-options">
          ${eo.map(({id:R,name:O,skin:I,hair:K})=>`<button type="button" data-character="${R}" aria-pressed="false">
            <span class="character-icon" aria-hidden="true" style="--skin:${I};--hair:${K}"></span>${O}</button>`).join("")}
        </div></fieldset>
        <nav class="start-nav" aria-label="Journey tools">
          <button class="clay-secondary" data-action="journey" type="button">Journey Map</button>
          <button class="clay-secondary" data-action="diagnostics" type="button">My Brain Map</button>
          <button class="clay-secondary" data-action="workshop" type="button">Clay Workshop</button>
          <button class="clay-secondary" data-action="save" type="button">Save Code</button>
        </nav>
        <button class="primary smart-start" data-action="smart" type="button" aria-describedby="smart-length">
          <span>Start Smart Session <small id="smart-length" aria-hidden="true">3 rounds · 30 core jumps</small></span>${Bs}
        </button>
        <div class="settings-form">
          <label class="field-label" for="table-picker">Choose your tables</label>
          <div class="select-wrap"><select id="table-picker">${aS}</select></div>
          <fieldset><legend>How to leap</legend><div class="pills">
            <button data-input="type" type="button">Type to Leap</button><button data-input="stones" type="button">3-Stone Tap</button>
          </div></fieldset>
          <fieldset><legend>Practice mode</legend><div class="pills">
            <button data-round="sprint" type="button">60s Sprint</button><button data-round="endless" type="button">Endless Flow</button>
          </div></fieldset>
        </div>
        <div class="quick-actions">
          ${xd()}
          <button class="clay-secondary quick-launch" data-action="start" type="button">Start leaping ${Bs}</button>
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
      ${[7,8,9,4,5,6,1,2,3,0].map(R=>`<button type="button" data-digit="${R}">${R}</button>`).join("")}
      <button type="button" data-action="erase" aria-label="Backspace">⌫</button>
      <button type="button" data-action="clear">Clear</button>
      <button type="button" data-action="submit" aria-label="Enter answer"><span aria-hidden="true">↵</span>Enter</button>
    </div>
    <div class="answers" aria-label="Choose a landing stone" hidden>
      ${[1,2,3].map(R=>`<button type="button" class="stone-answer" data-choice="${R-1}"><span class="answer-stamp"><span class="stone-key">${R}</span><strong></strong></span></button>`).join("")}
    </div>
    <div class="round-transition" role="status" aria-live="polite" hidden>
      <p class="clay-card round-banner"><span></span><strong></strong></p>
    </div>
    <div class="modal-backdrop" hidden>
  <section class="clay-card modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"></section>
    </div>`;function t(R){const O=s.querySelector(R);if(!O)throw new Error(`Missing HUD element ${R}`);return O}const n=t(".start-screen"),i=t(".play-hud"),r=t(".answers"),o=t(".clay-numpad"),a=[...o.querySelectorAll("button[data-digit], button[data-action]")];tS(o);const c=t("[data-action=pause]"),l=t("[data-action=mute]"),u=t(".top-controls"),h=t("#table-picker"),p=t("#learner-profile"),f=t("[data-action=toggle-add-profile]"),g=t("#learner-form"),x=t("#learner-name"),d=t("#fact"),m=t("#typed"),v=t("#run-time"),y=t("#run-mode"),_=t("#run-streak"),b=t("#feedback"),w=t("#strategy-coach");let M="";const S=t("#milestone"),C=t("#kiln-flow"),A=C.querySelector("span"),D=C.querySelector("small"),N=t(".round-transition"),H=t("#stage-progress"),U=t(".clock-stat"),q=t(".modal-backdrop"),Y=t(".modal-card"),J=[...r.querySelectorAll("button")];let ee="title",Q="type",ne=!1,ce=!0;const ue=J.map(()=>({x:NaN,y:NaN,width:NaN,height:NaN}));function fe(R,O){R.textContent!==O&&(R.textContent=O)}function j(R){g.hidden=!R,f.setAttribute("aria-expanded",String(R)),R&&x.focus()}function he(R,O=".primary"){G(R),Y.scrollTop=0,(Y.querySelector(O)??Y).focus({preventScroll:!0})}function B(){for(const R of s.querySelectorAll("[data-action=ghost]")){const O=R.classList.contains("ghost-hud");R.hidden=!ne||ee!==(O?"play":"pause"),R.setAttribute("aria-pressed",String(ce)),fe(R.querySelector("span"),ce?"On":"Off")}}function X(R){const O=t(".unlock-banner");O.hidden=!(R!=null&&R.length),R!=null&&R.length&&(fe(O.querySelector("strong"),R.length===1?"New Item Unlocked!":"New Items Unlocked!"),fe(O.querySelector("span"),R.join(" · ")))}s.addEventListener("click",R=>{const O=R.target.closest("button");if(!(!O||O.disabled)){if(O.dataset.input&&e.setting({input:O.dataset.input}),O.dataset.round&&e.setting({round:O.dataset.round}),O.dataset.choice!==void 0&&e.choose(Number(O.dataset.choice)),O.dataset.digit!==void 0&&e.digit(O.dataset.digit),O.dataset.stage!==void 0&&e.stage(Number(O.dataset.stage)),zf(O.dataset.character)&&e.setCharacter(O.dataset.character),O.dataset.item){const I=ds.find(({id:K})=>K===O.dataset.item);I&&e.equip(I.id)}switch(O.dataset.action){case"start":e.start();break;case"smart":e.smart();break;case"workshop":e.workshop();break;case"close-workshop":e.closeWorkshop();break;case"ghost":e.toggleGhost();break;case"pause":e.pause();break;case"title":e.title();break;case"mute":e.mute();break;case"erase":e.erase();break;case"clear":e.clear();break;case"submit":e.submit();break;case"journey":e.journey();break;case"diagnostics":e.diagnostics();break;case"save":e.saveCodes();break;case"quick":e.quick();break;case"next-stage":e.nextStage();break;case"replay-stage":e.replayStage();break;case"weak-spots":e.weakSpots();break;case"calm":e.setCalm(O.getAttribute("aria-pressed")!=="true");break;case"teacher":e.setTeacher(O.getAttribute("aria-pressed")!=="true");break;case"toggle-add-profile":j(g.hidden);break;case"copy-code":{const I=t("#export-code");I.select();const K=t(".save-feedback");navigator.clipboard?navigator.clipboard.writeText(I.value).then(()=>fe(K,"Code copied."),()=>fe(K,"Code selected. Use your device’s Copy command.")):fe(K,"Code selected. Use your device’s Copy command.");break}}}}),p.addEventListener("change",()=>e.selectProfile(p.value)),g.addEventListener("submit",R=>{R.preventDefault();const O=x.value.trim();if(!O)return;const I=t(".profile-feedback");try{e.addProfile(O,t("#learner-color").value),x.value="",I.hidden=!0,j(!1),p.focus()}catch(K){fe(I,K instanceof Error?K.message:"This learner could not be added."),I.hidden=!1}}),Y.addEventListener("submit",R=>{R.target.id==="save-import-form"&&(R.preventDefault(),e.importCode(t("#import-code").value))}),h.addEventListener("change",()=>{const R=h.value;e.setting({table:R==="tricky"||R==="mix"?R:Number(R)})}),Y.addEventListener("keydown",R=>{if(R.key!=="Tab")return;const O=[...Y.querySelectorAll("button:not(:disabled):not([hidden]), textarea, input, select")],I=O[0],K=O.at(-1);R.shiftKey&&document.activeElement===I&&K?(R.preventDefault(),K.focus()):!R.shiftKey&&document.activeElement===K&&I&&(R.preventDefault(),I.focus())});function G(R){const O=!q.hidden;ee=R,s.dataset.screen=R,n.hidden=R!=="title",i.hidden=R!=="play",c.hidden=R!=="play",r.hidden=R!=="play"||Q!=="stones",r.style.visibility="hidden",o.hidden=R!=="play"||Q!=="type",q.hidden=R==="title"||R==="play"||R==="transition",N.hidden=R!=="transition",q.classList.toggle("workshop-backdrop",R==="workshop"),Y.classList.toggle("journey-card",R==="journey"),Y.classList.toggle("brain-card",R==="diagnostics"),Y.classList.toggle("workshop-card",R==="workshop"),u.inert=!q.hidden||R==="transition",B(),O&&R==="play"&&c.focus({preventScroll:!0}),O&&R==="title"&&h.focus({preventScroll:!0})}return{setScreen:G,setCharacter(R){for(const O of s.querySelectorAll(".character-options button"))O.setAttribute("aria-pressed",String(O.dataset.character===R))},setProfiles(R,O,I){var K;t(".learner-row").hidden=!1,p.replaceChildren();for(const se of R){const W=document.createElement("option");W.value=se.id,W.textContent=se.name,p.append(W)}p.value=O,t(".avatar-dot").style.backgroundColor=((K=R.find(se=>se.id===O))==null?void 0:K.color)??"#c77839",f.disabled=R.length>=6,f.title=f.disabled?"All six learner slots are in use":"Add learner";for(const se of s.querySelectorAll("[data-action=calm]"))se.setAttribute("aria-pressed",String(I)),fe(se.querySelector("span"),I?"On":"Off")},settings(R){Q=R.input,h.value=String(R.table),r.hidden=ee!=="play"||Q!=="stones",o.hidden=ee!=="play"||Q!=="type",s.querySelectorAll("[data-input], [data-round]").forEach(O=>{const I=O.dataset.input===Q||O.dataset.round===R.round;O.setAttribute("aria-pressed",String(I))}),fe(t(".title-hint"),Q==="type"?"Type or tap your answer, then press Enter to jump.":"Choose a landing stone with a tap or 1, 2, 3."),t(".play-hint").hidden=Q==="type",fe(t(".play-hint"),M?`Try this: ${M}`:"Tap a stone or press 1, 2, 3")},setMuted(R){l.setAttribute("aria-pressed",String(R)),l.setAttribute("aria-label",R?"Unmute sound":"Mute sound")},fact(R,O){M="",w.hidden=!0,fe(t(".play-hint"),"Tap a stone or press 1, 2, 3"),fe(d,_d(R)),J.forEach((I,K)=>{fe(I.querySelector("strong"),String(O[K])),I.setAttribute("aria-label",`Stone ${K+1}, ${O[K]}`),I.classList.remove("wrong-stone")})},input(R,O){m.hidden=Q!=="type",fe(m,R||"?"),J.forEach(I=>{I.disabled=!O||I.classList.contains("wrong-stone")});for(const I of a)I.setAttribute("aria-disabled",String(!O));s.dataset.answering=String(O)},choiceVisibility(R){const O=R?"visible":"hidden";r.style.visibility!==O&&(r.style.visibility=O)},locate(R,O,I,K,se){const W=J[R],Z=ue[R],oe=Math.round(O-K/2),we=Math.round(I-se/2),be=Math.round(K),V=Math.round(se);(oe!==Z.x||we!==Z.y)&&(W.style.transform=`translate3d(${oe}px, ${we}px, 0)`),be!==Z.width&&(W.style.width=`${be}px`),V!==Z.height&&(W.style.height=`${V}px`),Z.x=oe,Z.y=we,Z.width=be,Z.height=V},wrong(R,O,I){M=I,fe(w,`Try this: ${I}`),w.hidden=!1,fe(t(".play-hint"),`Try this: ${I}`),fe(b,"Try again"),b.hidden=!1,s.classList.add("bonk"),O!==null&&J[O].classList.add("wrong-stone")},clearFeedback(){b.hidden=!0,s.classList.remove("bonk")},milestone(R){S.hidden=R===0,R&&fe(S,`${R} in a row!`)},kilnFlow(R,O){const I=R===0&&!O;C.hidden!==I&&(C.hidden=I),D.hidden===O&&(D.hidden=!O),I||fe(A,R===2?"Master Kiln Flow":R===1?"Kiln Flow":""),C.classList.toggle("master",R===2)},setGhost(R,O){R===ce&&O===ne||(ce=R,ne=O,B())},stageProgress(R,O,I){H.hidden=O<=0,U.hidden=I,O>0&&fe(H,`Jump ${Math.min(O,Math.max(1,R))} / ${O}`)},update(R,O,I=!1){U.hidden=I;const K=O==="sprint"?Math.ceil(R.remaining):Math.floor(R.elapsed);fe(v,`${Math.floor(K/60)}:${String(K%60).padStart(2,"0")}`),fe(y,H.hidden?O==="sprint"?"SPRINT":"FLOW":"JOURNEY"),fe(_,String(R.streak))},showPause(R,O=!1){Y.innerHTML=`<h2 id="modal-title">Take a breather</h2>
        ${xd(O)}
        <fieldset><legend>How to leap</legend><div class="pills">
        <button data-input="type" type="button" aria-pressed="${R.input==="type"}">Type to Leap</button>
        <button data-input="stones" type="button" aria-pressed="${R.input==="stones"}">3-Stone Tap</button>
        </div></fieldset>
        ${vd("ghost-pause")}
        <button class="primary" data-action="pause">Keep leaping ${Bs}</button>
        <button class="text-button" data-action="title">Practice setup</button>`,he("pause")},showJourney(R,O,I,K){var Z;const se=((Z=document.activeElement)==null?void 0:Z.dataset.action)==="teacher",W=ee==="journey"?Y.scrollTop:0;sS(Y,R,O,I,K),he("journey",se?"[data-action=teacher]":"[data-stage]:not(:disabled)"),Y.scrollTop=W},showDiagnostics(R){nS(Y,R),he("diagnostics",".journey-close")},showWorkshop(R){var se;const O=ee==="workshop",I=O?Y.scrollTop:0,K=O?(se=document.activeElement)==null?void 0:se.dataset.item:void 0;oS(Y,R),he("workshop",K?`[data-item=${K}]`:".journey-close"),Y.scrollTop=I},showRound(R,O){fe(N.querySelector("span"),`Round ${R} of 3`),fe(N.querySelector("strong"),O),G("transition")},showSmartSummary(R){const O=R.improvementMs,I=O===null?"—":Math.abs(O)<50?"Steady":`${(Math.abs(O)/1e3).toFixed(1)}s ${O>0?"faster":"slower"}`;Y.innerHTML=`<h2 id="modal-title">Smart Session Summary</h2>
        <div class="summary-stats smart-stats"><div><strong>${R.jumps}</strong><span>Total jumps</span></div>
        <div><strong>${I}</strong><span>${O===null?"No comparable facts yet":"On repeated facts"}</span></div>
        <div><strong>${R.stars} ★</strong><span>Journey result</span></div></div>
        <div class="unlock-banner" role="status" hidden><strong></strong><span></span></div>
        <button class="primary" type="button" data-action="smart">Start Smart Session Again ${Bs}</button>
        <div class="stage-actions"><button class="clay-secondary" type="button" data-action="workshop">Clay Workshop</button>
          <button class="clay-secondary" type="button" data-action="title">Practice setup</button></div>`,X(R.unlocked),he("summary")},showSave(R,O=""){Y.innerHTML=`<header class="journey-heading">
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
      </form><p class="save-feedback" role="status"></p>`,t("#export-code").value=R,fe(t(".save-feedback"),O),he("save",".journey-close")},showStageComplete(R){const O=Array.from({length:3},(I,K)=>`<span class="clay-star${K<R.stars?" earned":""}" style="--star-order:${K}" aria-hidden="true">${K<R.stars?"★":"☆"}</span>`).join("");Y.innerHTML=`<h2 id="modal-title">Stage Complete</h2>
        <p class="stage-complete-title"></p>
        <div class="stage-stars" role="img" aria-label="${R.stars} of 3 stars">${O}</div>
        <div class="summary-stats stage-results"><div><strong>${(R.averageMs/1e3).toFixed(1)}s</strong><span>Average / jump</span></div>
        <div><strong>${Math.round(R.accuracy)}%</strong><span>Accuracy</span></div></div>
        <p class="stage-coaching"></p>
        <div class="unlock-banner" role="status" hidden><strong></strong><span></span></div>
        ${R.next?`<button class="primary" type="button" data-action="next-stage">Next Stage ${Bs}</button>`:""}
        <div class="stage-actions"><button class="clay-secondary" type="button" data-action="replay-stage">Replay for 3★</button>
        <button class="clay-secondary" type="button" data-action="journey">Journey Map</button>
        <button class="clay-secondary stage-workshop" type="button" data-action="workshop">Clay Workshop</button></div>`,fe(t(".stage-complete-title"),R.title),fe(t(".stage-coaching"),R.coaching),X(R.unlocked),he("summary",R.next?"[data-action=next-stage]":"[data-action=replay-stage]")},showSummary(R,O){Y.innerHTML=`<h2 id="modal-title">Sprint complete</h2>
        <div class="summary-stats"><div><strong>${Math.round(R.factsPerMinute)}</strong><span>Facts / min</span></div>
        <div><strong>${Math.round(R.accuracy)}%</strong><span>Accuracy</span></div>
        <div><strong>${R.bestStreak}</strong><span>Best streak</span></div></div>
        <div class="review"><h3>Facts to review</h3><ul></ul></div>
        <button class="primary" data-action="start">Leap again ${Bs}</button>
        <button class="text-button" data-action="title">Practice setup</button>`;const I=Y.querySelector("ul"),K=O.length?O.map(({fact:se,misses:W,recovered:Z})=>({text:`${_d(se)} = ${se.answer}`,state:Z?"Recovered":`${W} ${W===1?"miss":"misses"}`})):[{text:"No missed facts this round.",state:""}];for(const se of K){const W=document.createElement("li"),Z=document.createElement("span"),oe=document.createElement("small");Z.textContent=se.text,oe.textContent=se.state,W.append(Z,oe),I.append(W)}G("summary"),Y.querySelector(".primary").focus()}}}const Wo=document.querySelector("#world"),ki=document.querySelector("#ui"),Nc=document.querySelector("#game");try{dS()}catch(s){console.error(s),ki.innerHTML='<div class="clay-card fatal" role="alert"><h2>Clay Leap needs WebGL 2</h2><p>Try opening this game in Edge or Chrome with graphics acceleration enabled.</p></div>'}function dS(){var An;const s=Gy(Wo),e=S1(s.clayMaps),t=W1(),n=y1();n.group.visible=!1,s.scene.add(n.group);const i=_1(s.scene),r=M1(s.scene),o=Z1(s.camera),a=v1(),c=Q1(),l=V1();let u=l.active();const h=d1(s.clayMaps,u.character);let p=He();s.scene.add(h.group);const f=Ry(s,Te=>{Te==="journey"?xi(1):Te==="practice"?Ie():Te==="workshop"&&Ii()},Te=>s.setStage(Te==="journey"?1:null)),g={input:"type",table:"mix",round:"sprint"},x=hS(ki,{start:Ie,pause:$,title:lt,mute:re,choose:Qe,setting:ae,digit:ze,erase:Be,clear:Ge,submit:qe,journey:Un,diagnostics:ps,saveCodes:gi,quick:lt,stage:xi,nextStage:gs,replayStage:ns,weakSpots:E,setCalm:ts,selectProfile:ms,addProfile:Qi,setTeacher:_i,importCode:es,setCharacter:jt,smart:Tn,workshop:Ii,closeWorkshop:Zi,equip:Ji,toggleGhost:fs});x.settings(g),x.setScreen("title");let d="title",m=!1;try{m=localStorage.getItem("canyon-art-muted")==="1"}catch{}x.setMuted(m),a.setMuted(m);const v=4.7,y=1.67,_=.52,b=.33,w=.58,M=12,S=Array.from({length:M},(Te,Ze)=>({index:-1,stones:Array.from({length:3},(nt,ht)=>{const Nt=s.makeStone((ht+Math.floor(Ze/2))%3);return e.bind(Nt),Nt.visible=!1,s.scene.add(Nt),Nt})})),C=s.makeStone(0);C.visible=!1,C.position.set(.77,.21,.55),C.scale.setScalar(.34),s.scene.add(C),e.bind(C);let A=ud(g.table),D=hd(!0),N=null,H=null,U=0,q=0,Y=!1,J=!1;const ee=new Set,Q=new Set;let ne=!1,ce=null,ue=[],fe,j,he=[],B=!0,X=!1,G=0;const R=new Set;let O="title",I=null,K=-1,se=0,W=0,Z=0,oe=0,we=!1,be=!1,V,de=[],xe=0;const le=4.15,Pe=1.34;let k=-1,ct=!1,Ye=0,rt=0;const Le=()=>String(u.character)==="nick";let ft=null,Ve=0,tt=-1,P=1/0,T=-1,ie=1,Re=0,ye=0,Ue=0,Oe=0,_e=0,me=!0;const ve={x:0,y:0,ground:0,lastX:0,lastY:0,lastGround:0},F={active:!1,time:0,fromX:0,fromY:0,x:0,y:0,lane:1,golden:!1,launched:0},Me=new Map,pe={x:0,y:0},ke={x:0,y:0};function Ce(Te,Ze){return Te*v+(Ze-1)*.56}function Fe(Te,Ze){return Math.sin(Te*.69)*.24+(1-Ze)*y}function et(Te=!1){Te||(V=H?H[xe]:A.next(),de=T1(V),B=!0,J=g.input==="stones",ee.clear(),x.fact(V,de)),we=!1,ki.dataset.step=String(xe),W=se,x.input("",!0),x.stageProgress(H?xe+1:0,(H==null?void 0:H.length)??0,u.calm),mt()}function ut(){xe=0,Me.clear(),ve.x=ve.y=ve.ground=ve.lastX=ve.lastY=ve.lastGround=0,rt++,Ye=0,k=-1,ct=!1,Le()&&(ve.x=ve.lastX=-le),F.active=!1,ft=null,Ve=0,tt=-1,P=1/0,T=-1,Re=0,ye=0,ce=null,ue=[],he=[],t.reset(),B=!0,q=0,Y=g.input==="stones",J=!1,ee.clear(),Q.clear(),X=!1,G=0,F.golden=!1,R.clear(),mt(),K=-1,se=W=Z=oe=0,we=!1,c.clear(),i.reset(),x.clearFeedback(),x.milestone(0),me=!0}function Ie(){I=null,je(null,null)}function je(Te,Ze){a.unlock(),hn(),N=Te,(I==null?void 0:I.round)===1&&(g.input="type",x.settings(g)),H=Ze?Ze.map(nt=>({...nt})):null,U=(Ze==null?void 0:Ze.length)??0,ne=!!Ze&&!Te,s.setStage((N==null?void 0:N.id)??null),ki.dataset.stageId=N?String(N.id):ne?"weak":"quick",I||delete ki.dataset.smartRound,A=ud(g.table),D=hd(!H&&g.round==="sprint"),ut(),fe=N?u.ghosts[N.id]:void 0,j=N&&fe?B1({[N.id]:fe}):void 0,x.setGhost(u.ghostOn,!!fe),d="play",x.setScreen(d),et(),x.update(D.snapshot(),H?"endless":g.round,u.calm),I||Ht.reset()}function lt(){hn(),H=null,N=null,ne=!1,I=null,delete ki.dataset.smartRound,fe=void 0,j=void 0,x.setGhost(u.ghostOn,!1),s.setStage(null),ut(),d="title",x.setScreen(d),pt()}function He(){return Object.values(u.stars).reduce((Te,Ze)=>Te+Ze,0)}function pt(){u=l.active(),p=He();const Te=u.workshop.unlocked.length;ii(),u.workshop.unlocked.length>Te&&l.save(),x.setProfiles(l.list(),u.id,u.calm),Yt(u.character)}function Yt(Te){h.setCharacter(Te),h.equip(u.workshop.wearable),x.setCharacter(Te),Wo.dataset.character=Te}function jt(Te){u.character!==Te&&(u.character=Te,Yt(Te),l.save())}function ii(){const Te=k1(u.workshop,p,u.diagnostics);for(const Ze of Te){const nt=ds.find(ht=>ht.id===Ze).name;ue.push(nt),I==null||I.unlocked.add(nt)}}function Ii(){O=d==="summary"?"summary":"title",hn(),d="workshop",me=!0,x.showWorkshop(u.workshop)}function Zi(){d==="workshop"&&(me=!0,O==="summary"&&ce?ji():lt())}function Ji(Te){d!=="workshop"||!z1(u.workshop,Te)||(h.equip(u.workshop.wearable),l.save(),x.showWorkshop(u.workshop))}function fs(){fe&&(u.ghostOn=!u.ghostOn,x.setGhost(u.ghostOn,!0),l.save())}function Tn(){a.unlock(),hn(),I={round:0,stage:q1(u.stars),banner:gd,jumps:0,stars:0,warm:new Map,push:new Map,unlocked:new Set},H=null,N=null,fe=void 0,j=void 0,s.setStage(null),ut(),mi()}function mi(){I&&(I.banner=gd,d="transition",ki.dataset.smartRound=String(I.round+1),x.showRound(I.round+1,X1[I.round]))}function ji(){ce&&(d="summary",I?x.showSmartSummary({jumps:I.jumps,improvementMs:K1(I.warm,I.push),unlocked:[...I.unlocked],stars:I.stars}):x.showStageComplete({title:(N==null?void 0:N.title)??"Weak Spots",next:!!N&&to(N.id+1,u.stars,l.teacherUnlocked()),...ce,unlocked:ue}))}function hn(){be&&(ii(),l.save()),be=!1}function Un(){hn(),d="journey",x.showJourney(Qn,C1,u.stars,l.teacherUnlocked())}function ps(){hn(),d="diagnostics",x.showDiagnostics(du(u.diagnostics))}function gi(){hn(),d="save",x.showSave(l.exportCode())}function _i(Te){l.setTeacherUnlocked(Te),Un()}function ms(Te){hn(),l.select(Te),pt()}function Qi(Te,Ze){hn(),l.add(Te,Ze),pt()}function es(Te){try{l.importCode(Te),pt(),x.showSave(l.exportCode(),"Learner imported into a separate slot.")}catch(Ze){x.showSave(l.exportCode(),Ze instanceof Error?Ze.message:"That save code could not be read.")}}function ts(Te){u.calm=Te,l.save(),pt(),x.stageProgress(H?Math.min(xe+1,H.length):0,(H==null?void 0:H.length)??0,u.calm)}function xi(Te){const Ze=Qn[Te-1];!Ze||!to(Te,u.stars,l.teacherUnlocked())||(I=null,je(Ze,ga(Ze)))}function gs(){N&&N.id<Qn.length?xi(N.id+1):Un()}function ns(){N?xi(N.id):ne?E():Ie()}function E(){I=null,je(null,Xf(u.diagnostics))}function $(){d==="play"?(hn(),d="pause",x.showPause(g,u.calm)):d==="pause"?(d="play",x.setScreen(d),x.input(c.value,te()),Ht.reset()):d==="workshop"?Zi():(d==="journey"||d==="diagnostics"||d==="save"||d==="transition")&&lt()}function ae(Te){(I==null?void 0:I.round)===1&&(d==="play"||d==="pause")&&Te.input==="stones"||(Te.input&&Te.input!==g.input&&c.clear(),Te.input==="stones"&&(d==="play"||d==="pause")&&(Y=!0,J=!0),Object.assign(g,Te),x.settings(g),x.input(c.value,te()))}function re(){m=!m,a.setMuted(m),m||a.unlock(),x.setMuted(m);try{localStorage.setItem("canyon-art-muted",m?"1":"0")}catch{}}function te(){return d==="play"&&Ve<=0&&ft===null&&(!H||xe<H.length)}function ze(Te){!te()||g.input!=="type"||!/^\d$/.test(Te)||c.value.length>=3||(c.push(Te,V.answer),x.input(c.value,!0))}function qe(){!te()||g.input!=="type"||!c.value||(c.value===String(V.answer)?yt(1):ot(null))}function Be(){!te()||g.input!=="type"||(c.erase(),x.input(c.value,!0))}function Ge(){!te()||g.input!=="type"||(c.clear(),x.input("",!0))}function Qe(Te){!te()||g.input!=="stones"||!Number.isInteger(Te)||Te<0||Te>2||ee.has(Te)||H&&!we||(de[Te]===V.answer?yt(Te):ot(Te))}function ot(Te){$e(!1),Le()&&Ye++,B=!1,Te!==null&&ee.add(Te),H&&A1(H,xe,Q),t.reset(),mt(),D.record(!1),H||A.record(V,!1),a.wrong(),c.clear(),tt=Te??1,Ve=w,x.wrong(V,Te,E1(V.left,V.right)),x.input("",!1)}function yt(Te){const Ze=$e(!0),nt=dd(g.input,B,J);H&&!H[xe].review&&B&&q++,X=t.accept(nt,Ze,u.calm),G=t.tier(),I&&nt&&(I.round===0||I.round===2)&&$1(I.round===0?I.warm:I.push,V,Ze),c.clear(),ft=Te,x.input("",!1),F.active||zt()}function $e(Te){const Ze=Math.max(1,Math.round(se-W));return D1(u.diagnostics,V,Te,Ze,{assisted:!dd(g.input,B,J),calm:u.calm}),be=!0,Z+=Ze,Te&&((!H||!H[xe].review)&&(oe+=Z),Z=0),Ze}function mt(){x.kilnFlow(t.tier(),F.active&&F.golden||X||t.upcomingGolden())}function zt(){if(ft!==null){if(Le()&&xe===0&&!ct){k<0&&(k=0);return}D.record(!0),H||A.record(V,!0),ye=D.snapshot().streak,F.active=!0,F.time=Le()&&xe===0?-.08:-12/60,F.fromX=ve.x,F.fromY=ve.ground,F.lane=ft,F.launched=Math.round(se),F.golden=X,X=!1,F.x=Ce(++xe,ft),F.y=Fe(xe,ft),Me.set(xe,ft),Me.delete(xe-M),R.delete(xe-M),F.golden&&R.add(xe),ft=null,a.hop(),G!==0&&a.flow(G),i.takeoff(ve.x,ve.ground),!H||xe<H.length?et():(ki.dataset.step=String(xe),x.input("",!1),x.choiceVisibility(!1),mt())}}function Pt(){ve.x=F.x,ve.y=ve.ground=F.y,F.active=!1,P=0,T=xe,ie=F.lane;const Te=ye>0&&ye%10===0;if(i.land(ve.x,ve.y,Te),a.land(ye),F.golden&&(i.golden(ve.x,ve.y),a.golden()),mt(),N&&he.push({launch:F.launched,land:Math.max(F.launched+1,Math.round(se)),lane:F.lane}),H&&xe===H.length){const Ze=D.snapshot();if(ce=L1(U,Ze.incorrect,oe/U,(N==null?void 0:N.goal)??2.2,u.calm,{assisted:Y,total:U,firstTryCorrect:q}),N){const nt=u.stars[N.id]??0;u.stars[N.id]=Math.max(nt,ce.stars),!Y&&H.length===U&&O1(u.ghosts,N.id,{stars:ce.stars,duration:he.at(-1).land,jumps:he}),I&&(I.stars=ce.stars)}I&&(I.jumps+=xe),p=He(),ii(),l.save(),be=!1,K=0,r.start(ve.x,ve.y,(N==null?void 0:N.chapter)??0),a.flag(),a.complete(ce.stars)}Te&&(Re=1.3,x.milestone(ye))}function xt(Te){if(d==="transition"&&I){I.banner-=Te,I.banner<=0&&je(I.round===2?I.stage:null,Y1(I.round,I.stage,u.diagnostics));return}if(!(d!=="play"&&d!=="title"&&d!=="workshop")&&(Ue+=Te,i.update(Te),d==="play")){if(ve.lastX=ve.x,ve.lastY=ve.y,ve.lastGround=ve.ground,P+=Te,K>=0&&(K+=Te,K>=Cl&&ce)){K=-1,I&&I.round<2?(I.round=I.round===0?1:2,mi()):ji();return}if(Re>0&&(Re-=Te,Re<=0&&x.milestone(0)),k>=0){k=Math.min(Pe,k+Te);const Ze=k/Pe,nt=(Ze<.15?Ze*Ze/.3:Ze-.075)/.925;ve.x=-le+le*nt,ve.y=ve.ground=0,k>=Pe&&(k=-1,ct=!0,ve.x=0,zt())}else if(F.active){F.time+=Te;const Ze=Math.max(0,Math.min(1,F.time/_));ve.x=F.fromX+(F.x-F.fromX)*Ze,ve.ground=F.fromY+(F.y-F.fromY)*Ze,ve.y=ve.ground+cd(Ze),Ze===1&&Pt()}else ft!==null&&P>=.05&&zt();Ve>0&&(Ve-=Te,Ve<=0&&(x.clearFeedback(),et(!0)))}}function Jt(){const Te=d==="workshop",Ze=g.input==="stones"&&d!=="title"&&!Te;s.setArtBranching(Ze||Te);const nt=Te?1:Math.max(1,xe-3),ht=t.upcomingGolden()||X,Nt=t.tier();for(let St=0;St<M;St++){const at=nt+St,Vt=S[at%M],pn=Me.get(at);if(Vt.index!==at){Vt.index=at;for(let Bt=0;Bt<3;Bt++)Vt.stones[Bt].position.set(Ce(at,Bt),Fe(at,Bt),0)}for(let Bt=0;Bt<3;Bt++){const mn=Vt.stones[Bt];if(mn.visible=Te?Bt===1:(!H||at<=H.length)&&(at<=xe?Bt===pn:Ze||Bt===1),mn.visible){const gn=!Te&&(R.has(at)||at===xe+1&&ht);e.apply(mn,!Te&&(at===xe||at===xe+1)?Nt:0,gn,u.workshop.glaze)}mn.scale.y=at===T&&Bt===ie?g1(P):1,mn.rotation.z=at===xe+1&&Bt===tt&&Ve>0?Math.sin((w-Ve)*44)*Ve*.13:0}}if(Ze&&d==="play"&&(!H||xe<H.length)){let St=!0;for(let at=0;at<3;at++){const Vt=Ce(xe+1,at),pn=Fe(xe+1,at);o.project(Vt,pn-.2,1.1,Oe,_e,pe),o.project(Vt+1.22,pn-.2,1.1,Oe,_e,ke);const Bt=Math.max(60,(ke.x-pe.x)*2),mn=Math.max(44,Bt*.39),gn=pe.y-mn*.17;x.locate(at,pe.x,gn,Bt,mn),St&&(St=pe.x-Bt/2>=3&&pe.x+Bt/2<=Oe-3&&gn-mn/2>=3&&gn+mn/2<=_e-3)}x.choiceVisibility(St),we=St}}function Je(){var pn;if(d!=="play"||!u.ghostOn||!N||!j||!fe){n.group.visible=!1;return}const Te=j(N.id,se),Ze=Te.stone>0?fe.jumps[Te.stone-1].lane:1,nt=((pn=fe.jumps[Te.stone])==null?void 0:pn.lane)??Ze,ht=Ce(Te.stone,Ze),Nt=Fe(Te.stone,Ze),St=Te.progress,at=ht+(Ce(Te.stone+1,nt)-ht)*St,Vt=Nt+(Fe(Te.stone+1,nt)-Nt)*St+cd(St);n.group.visible=!0,n.pose(at,Vt,St,St>0&&!Te.finished)}function Qt(Te,Ze,nt){if(f.restore(),d==="play"){se+=(k>=0?0:Ze)*1e3,!u.calm&&t.tier()&&te()&&se-W>2e3&&(t.reset(),mt()),D.advance(k>=0?0:Ze);const z=D.snapshot();x.update(z,H?"endless":g.round,u.calm),z.finished&&(d="summary",hn(),x.showSummary(z,A.review()))}const ht=d==="workshop",Nt=d!=="play"&&d!=="title"&&!ht,St=Nt?1:Te,at=ht?0:d==="title"&&Le()?-le:ve.lastX+(ve.x-ve.lastX)*St,Vt=ht?0:ve.lastY+(ve.y-ve.lastY)*St,pn=ht?0:ve.lastGround+(ve.ground-ve.lastGround)*St,Bt=ht?"idle":F.active?"flight":P<b?"land":"idle",mn=Bt==="flight"?F.time/_:Bt==="land"?P/b:0;h.group.position.set(at,Vt,0);const gn=document.documentElement.dataset;gn.nickContextPlay=String(d==="play"||f.flying),gn.nickContextTitle=String(d==="title"&&!f.flying),gn.nickContextCourse=String(rt),gn.nickContextWrong=String(Ye),gn.nickContextRun=String(k>=0?k/Pe:-1),gn.nickContextPrompt=String(W),gn.nickContextStep=String(xe),h.pose(Ue,Bt,mn,ht?0:ye,p,ht?-1:K),r.apply(h.group,ht?-1:K),Wo.dataset.phase!==Bt&&(Wo.dataset.phase=Bt);const vi=g.input==="stones"&&F.active?Ce(xe+1,1):at,ro=o.update(at,pn,Nt&&!me?0:Ze,d==="title"&&!f.flying,me||f.flying,vi,Vt-pn,ht,Le()&&xe===0&&(d==="play"||f.flying));f.cameraStep(d),me=!1,Jt(),C.visible=ht&&!!u.workshop.glaze,C.visible&&e.apply(C,0,!1,u.workshop.glaze);const lr=H?Me.get(H.length)??(g.input==="stones"&&xe===H.length-1?Math.max(0,de.indexOf(V.answer)):1):1,ur=(H==null?void 0:H.length)??12;s.setCheckpoint(!ht&&!!H&&xe>=ur-4,!!(N!=null&&N.crossing),Ce(ur,lr),Fe(ur,lr));const oo=F.active&&mn<.5,Pa=d==="title"?at:F.active?oo?F.fromX:F.x:ve.x,La=F.active?oo?F.fromY:F.y:ve.ground;s.updateFootContact(at,Vt,ht?0:Pa,ht?0:La),s.update(ro,nt,!Nt&&F.active),Je(),e.shimmer(nt),f.beforeDraw(d),s.render()}function At(){var nt,ht;const Te=Math.max(1,Math.floor(((nt=window.visualViewport)==null?void 0:nt.width)??window.innerWidth)),Ze=Math.max(1,Math.floor(((ht=window.visualViewport)==null?void 0:ht.height)??window.innerHeight));(Oe!==Te||_e!==Ze)&&(Oe=Te,_e=Ze,Nc.style.setProperty("--viewport-width",`${Oe}px`),Nc.style.setProperty("--viewport-height",`${_e}px`),Nc.classList.toggle("compact-landscape",Oe>_e&&_e<=700),me=!0),s.resize(Oe,_e)}eS({active:te,mode:()=>g.input,digit:ze,erase:Be,submit:qe,stone:Qe,pause:$});const dn=()=>{document.hidden&&d==="play"&&$()};document.addEventListener("visibilitychange",dn),window.addEventListener("pagehide",hn),window.addEventListener("resize",At),window.addEventListener("orientationchange",At),(An=window.visualViewport)==null||An.addEventListener("resize",At),At(),pt();const Ht=j1(xt,Qt)}
