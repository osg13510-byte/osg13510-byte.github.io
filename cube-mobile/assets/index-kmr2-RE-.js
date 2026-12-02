var Wl=Object.defineProperty;var Xl=(r,t,e)=>t in r?Wl(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var nt=(r,t,e)=>Xl(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ro="169",fi={ROTATE:0,DOLLY:1,PAN:2},$l=0,jo=1,Yl=2,rl=1,jl=2,ln=3,An=0,Le=1,tn=2,bn=0,di=1,Ko=2,qo=3,Zo=4,Kl=5,Gn=100,ql=101,Zl=102,Jl=103,Ql=104,tc=200,ec=201,nc=202,ic=203,zs=204,Gs=205,rc=206,sc=207,oc=208,ac=209,lc=210,cc=211,uc=212,hc=213,fc=214,Hs=0,ks=1,Vs=2,vi=3,Ws=4,Xs=5,$s=6,Ys=7,sl=0,dc=1,pc=2,Tn=0,mc=1,gc=2,vc=3,_c=4,xc=5,Mc=6,yc=7,ol=300,_i=301,xi=302,js=303,Ks=304,$r=306,qs=1e3,kn=1001,Zs=1002,Ve=1003,Sc=1004,tr=1005,je=1006,ts=1007,Vn=1008,dn=1009,al=1010,ll=1011,Ki=1012,Co=1013,Wn=1014,hn=1015,Ji=1016,Po=1017,Lo=1018,Mi=1020,cl=35902,ul=1021,hl=1022,Ke=1023,fl=1024,dl=1025,pi=1026,yi=1027,pl=1028,Uo=1029,ml=1030,Do=1031,Io=1033,Lr=33776,Ur=33777,Dr=33778,Ir=33779,Js=35840,Qs=35841,to=35842,eo=35843,no=36196,io=37492,ro=37496,so=37808,oo=37809,ao=37810,lo=37811,co=37812,uo=37813,ho=37814,fo=37815,po=37816,mo=37817,go=37818,vo=37819,_o=37820,xo=37821,Fr=36492,Mo=36494,yo=36495,gl=36283,So=36284,Eo=36285,bo=36286,Ec=3200,bc=3201,vl=0,Tc=1,Sn="",Je="srgb",Rn="srgb-linear",Fo="display-p3",Yr="display-p3-linear",Br="linear",se="srgb",zr="rec709",Gr="p3",Kn=7680,Jo=519,Ac=512,wc=513,Rc=514,_l=515,Cc=516,Pc=517,Lc=518,Uc=519,Qo=35044,ta="300 es",fn=2e3,Hr=2001;class Yn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ea=1234567;const mi=Math.PI/180,qi=180/Math.PI;function Ei(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Me[r&255]+Me[r>>8&255]+Me[r>>16&255]+Me[r>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]).toLowerCase()}function xe(r,t,e){return Math.max(t,Math.min(e,r))}function Oo(r,t){return(r%t+t)%t}function Dc(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ic(r,t,e){return r!==t?(e-r)/(t-r):0}function Xi(r,t,e){return(1-e)*r+e*t}function Fc(r,t,e,n){return Xi(r,t,1-Math.exp(-e*n))}function Oc(r,t=1){return t-Math.abs(Oo(r,t*2)-t)}function Nc(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Bc(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function zc(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Gc(r,t){return r+Math.random()*(t-r)}function Hc(r){return r*(.5-Math.random())}function kc(r){r!==void 0&&(ea=r);let t=ea+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vc(r){return r*mi}function Wc(r){return r*qi}function Xc(r){return(r&r-1)===0&&r!==0}function $c(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Yc(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function jc(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),h=s((t+n)/2),f=a((t+n)/2),u=s((t-n)/2),c=a((t-n)/2),d=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(o*f,l*u,l*c,o*h);break;case"YZY":r.set(l*c,o*f,l*u,o*h);break;case"ZXZ":r.set(l*u,l*c,o*f,o*h);break;case"XZX":r.set(o*f,l*p,l*d,o*h);break;case"YXY":r.set(l*d,o*f,l*p,o*h);break;case"ZYZ":r.set(l*p,l*d,o*f,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ui(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Re(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const na={DEG2RAD:mi,RAD2DEG:qi,generateUUID:Ei,clamp:xe,euclideanModulo:Oo,mapLinear:Dc,inverseLerp:Ic,lerp:Xi,damp:Fc,pingpong:Oc,smoothstep:Nc,smootherstep:Bc,randInt:zc,randFloat:Gc,randFloatSpread:Hc,seededRandom:kc,degToRad:Vc,radToDeg:Wc,isPowerOfTwo:Xc,ceilPowerOfTwo:$c,floorPowerOfTwo:Yc,setQuaternionFromProperEuler:jc,normalize:Re,denormalize:ui};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,s,a,o,l,h){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,h)}set(t,e,n,i,s,a,o,l,h){const f=this.elements;return f[0]=t,f[1]=i,f[2]=o,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],f=n[4],u=n[7],c=n[2],d=n[5],p=n[8],v=i[0],m=i[3],g=i[6],y=i[1],_=i[4],S=i[7],T=i[2],w=i[5],A=i[8];return s[0]=a*v+o*y+l*T,s[3]=a*m+o*_+l*w,s[6]=a*g+o*S+l*A,s[1]=h*v+f*y+u*T,s[4]=h*m+f*_+u*w,s[7]=h*g+f*S+u*A,s[2]=c*v+d*y+p*T,s[5]=c*m+d*_+p*w,s[8]=c*g+d*S+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*s*f+n*o*l+i*s*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],u=f*a-o*h,c=o*l-f*s,d=h*s-a*l,p=e*u+n*c+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*h-f*n)*v,t[2]=(o*n-i*a)*v,t[3]=c*v,t[4]=(f*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=d*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(es.makeScale(t,e)),this}rotate(t){return this.premultiply(es.makeRotation(-t)),this}translate(t,e){return this.premultiply(es.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const es=new Ft;function xl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function kr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Kc(){const r=kr("canvas");return r.style.display="block",r}const ia={};function Or(r){r in ia||(ia[r]=!0,console.warn(r))}function qc(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Zc(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jc(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ra=new Ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),sa=new Ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Oi={[Rn]:{transfer:Br,primaries:zr,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[Je]:{transfer:se,primaries:zr,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Yr]:{transfer:Br,primaries:Gr,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(sa),fromReference:r=>r.applyMatrix3(ra)},[Fo]:{transfer:se,primaries:Gr,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(sa),fromReference:r=>r.applyMatrix3(ra).convertLinearToSRGB()}},Qc=new Set([Rn,Yr]),te={enabled:!0,_workingColorSpace:Rn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Qc.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;const n=Oi[t].toReference,i=Oi[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return Oi[r].primaries},getTransfer:function(r){return r===Sn?Br:Oi[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(Oi[t].luminanceCoefficients)}};function gi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let qn;class tu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qn===void 0&&(qn=kr("canvas")),qn.width=t.width,qn.height=t.height;const n=qn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=gi(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let eu=0;class Ml{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(is(i[a].image)):s.push(is(i[a]))}else s=is(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function is(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?tu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nu=0;class Ue extends Yn{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=kn,i=kn,s=je,a=Vn,o=Ke,l=dn,h=Ue.DEFAULT_ANISOTROPY,f=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Ei(),this.name="",this.source=new Ml(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qs:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Zs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qs:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Zs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=ol;Ue.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,i=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,h=l[0],f=l[4],u=l[8],c=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(f-c)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+c)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(h+1)/2,S=(d+1)/2,T=(g+1)/2,w=(f+c)/4,A=(u+v)/4,D=(p+m)/4;return _>S&&_>T?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=w/n,s=A/n):S>T?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=w/i,s=D/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=A/s,i=D/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(c-f)*(c-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(c-f)/y,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iu extends Yn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ue(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ml(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yl extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ru extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],h=n[i+1],f=n[i+2],u=n[i+3];const c=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=f,t[e+3]=u;return}if(o===1){t[e+0]=c,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==c||h!==d||f!==p){let m=1-o;const g=l*c+h*d+f*p+u*v,y=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const T=Math.sqrt(_),w=Math.atan2(T,g*y);m=Math.sin(m*w)/T,o=Math.sin(o*w)/T}const S=o*y;if(l=l*m+c*S,h=h*m+d*S,f=f*m+p*S,u=u*m+v*S,m===1-o){const T=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=T,h*=T,f*=T,u*=T}}t[e]=l,t[e+1]=h,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],h=n[i+2],f=n[i+3],u=s[a],c=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+f*u+l*d-h*c,t[e+1]=l*p+f*c+h*u-o*d,t[e+2]=h*p+f*d+o*c-l*u,t[e+3]=f*p-o*u-l*c-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),f=o(i/2),u=o(s/2),c=l(n/2),d=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=c*f*u+h*d*p,this._y=h*d*u-c*f*p,this._z=h*f*p+c*d*u,this._w=h*f*u-c*d*p;break;case"YXZ":this._x=c*f*u+h*d*p,this._y=h*d*u-c*f*p,this._z=h*f*p-c*d*u,this._w=h*f*u+c*d*p;break;case"ZXY":this._x=c*f*u-h*d*p,this._y=h*d*u+c*f*p,this._z=h*f*p+c*d*u,this._w=h*f*u-c*d*p;break;case"ZYX":this._x=c*f*u-h*d*p,this._y=h*d*u+c*f*p,this._z=h*f*p-c*d*u,this._w=h*f*u+c*d*p;break;case"YZX":this._x=c*f*u+h*d*p,this._y=h*d*u+c*f*p,this._z=h*f*p-c*d*u,this._w=h*f*u-c*d*p;break;case"XZY":this._x=c*f*u-h*d*p,this._y=h*d*u-c*f*p,this._z=h*f*p+c*d*u,this._w=h*f*u+c*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],h=e[2],f=e[6],u=e[10],c=n+o+u;if(c>0){const d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-h)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+h)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+i*h-s*l,this._y=i*f+a*l+s*o-n*h,this._z=s*f+a*h+n*l-i*o,this._w=a*f-n*o-i*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const h=Math.sqrt(l),f=Math.atan2(h,o),u=Math.sin((1-e)*f)/h,c=Math.sin(e*f)/h;return this._w=a*u+this._w*c,this._x=n*u+this._x*c,this._y=i*u+this._y*c,this._z=s*u+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),f=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*h+a*u-o*f,this.y=n+l*f+o*h-s*u,this.z=i+l*u+s*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rs.copy(this).projectOnVector(t),this.sub(rs)}reflect(t){return this.sub(rs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rs=new R,oa=new bi;class Qi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xe):Xe.fromBufferAttribute(s,a),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ni),nr.subVectors(this.max,Ni),Zn.subVectors(t.a,Ni),Jn.subVectors(t.b,Ni),Qn.subVectors(t.c,Ni),mn.subVectors(Jn,Zn),gn.subVectors(Qn,Jn),Un.subVectors(Zn,Qn);let e=[0,-mn.z,mn.y,0,-gn.z,gn.y,0,-Un.z,Un.y,mn.z,0,-mn.x,gn.z,0,-gn.x,Un.z,0,-Un.x,-mn.y,mn.x,0,-gn.y,gn.x,0,-Un.y,Un.x,0];return!ss(e,Zn,Jn,Qn,nr)||(e=[1,0,0,0,1,0,0,0,1],!ss(e,Zn,Jn,Qn,nr))?!1:(ir.crossVectors(mn,gn),e=[ir.x,ir.y,ir.z],ss(e,Zn,Jn,Qn,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const nn=[new R,new R,new R,new R,new R,new R,new R,new R],Xe=new R,er=new Qi,Zn=new R,Jn=new R,Qn=new R,mn=new R,gn=new R,Un=new R,Ni=new R,nr=new R,ir=new R,Dn=new R;function ss(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Dn.fromArray(r,s);const o=i.x*Math.abs(Dn.x)+i.y*Math.abs(Dn.y)+i.z*Math.abs(Dn.z),l=t.dot(Dn),h=e.dot(Dn),f=n.dot(Dn);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}const su=new Qi,Bi=new R,os=new R;class jr{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):su.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bi.subVectors(t,this.center);const e=Bi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Bi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(os.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bi.copy(t.center).add(os)),this.expandByPoint(Bi.copy(t.center).sub(os))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const rn=new R,as=new R,rr=new R,vn=new R,ls=new R,sr=new R,cs=new R;class No{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rn.copy(this.origin).addScaledVector(this.direction,e),rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){as.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),vn.copy(this.origin).sub(as);const s=t.distanceTo(e)*.5,a=-this.direction.dot(rr),o=vn.dot(this.direction),l=-vn.dot(rr),h=vn.lengthSq(),f=Math.abs(1-a*a);let u,c,d,p;if(f>0)if(u=a*l-o,c=a*o-l,p=s*f,u>=0)if(c>=-p)if(c<=p){const v=1/f;u*=v,c*=v,d=u*(u+a*c+2*o)+c*(a*u+c+2*l)+h}else c=s,u=Math.max(0,-(a*c+o)),d=-u*u+c*(c+2*l)+h;else c=-s,u=Math.max(0,-(a*c+o)),d=-u*u+c*(c+2*l)+h;else c<=-p?(u=Math.max(0,-(-a*s+o)),c=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+c*(c+2*l)+h):c<=p?(u=0,c=Math.min(Math.max(-s,-l),s),d=c*(c+2*l)+h):(u=Math.max(0,-(a*s+o)),c=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+c*(c+2*l)+h);else c=a>0?-s:s,u=Math.max(0,-(a*c+o)),d=-u*u+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(as).addScaledVector(rr,c),d}intersectSphere(t,e){rn.subVectors(t.center,this.origin);const n=rn.dot(this.direction),i=rn.dot(rn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,i=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,i=(t.min.x-c.x)*h),f>=0?(s=(t.min.y-c.y)*f,a=(t.max.y-c.y)*f):(s=(t.max.y-c.y)*f,a=(t.min.y-c.y)*f),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-c.z)*u,l=(t.max.z-c.z)*u):(o=(t.max.z-c.z)*u,l=(t.min.z-c.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,rn)!==null}intersectTriangle(t,e,n,i,s){ls.subVectors(e,t),sr.subVectors(n,t),cs.crossVectors(ls,sr);let a=this.direction.dot(cs),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vn.subVectors(this.origin,t);const l=o*this.direction.dot(sr.crossVectors(vn,sr));if(l<0)return null;const h=o*this.direction.dot(ls.cross(vn));if(h<0||l+h>a)return null;const f=-o*vn.dot(cs);return f<0?null:this.at(f/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,s,a,o,l,h,f,u,c,d,p,v,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,h,f,u,c,d,p,v,m)}set(t,e,n,i,s,a,o,l,h,f,u,c,d,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=f,g[10]=u,g[14]=c,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ti.setFromMatrixColumn(t,0).length(),s=1/ti.setFromMatrixColumn(t,1).length(),a=1/ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const c=a*f,d=a*u,p=o*f,v=o*u;e[0]=l*f,e[4]=-l*u,e[8]=h,e[1]=d+p*h,e[5]=c-v*h,e[9]=-o*l,e[2]=v-c*h,e[6]=p+d*h,e[10]=a*l}else if(t.order==="YXZ"){const c=l*f,d=l*u,p=h*f,v=h*u;e[0]=c+v*o,e[4]=p*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=v+c*o,e[10]=a*l}else if(t.order==="ZXY"){const c=l*f,d=l*u,p=h*f,v=h*u;e[0]=c-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=v-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const c=a*f,d=a*u,p=o*f,v=o*u;e[0]=l*f,e[4]=p*h-d,e[8]=c*h+v,e[1]=l*u,e[5]=v*h+c,e[9]=d*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const c=a*l,d=a*h,p=o*l,v=o*h;e[0]=l*f,e[4]=v-c*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=d*u+p,e[10]=c-v*u}else if(t.order==="XZY"){const c=a*l,d=a*h,p=o*l,v=o*h;e[0]=l*f,e[4]=-u,e[8]=h*f,e[1]=c*u+v,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=v*u+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ou,t,au)}lookAt(t,e,n){const i=this.elements;return Fe.subVectors(t,e),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),_n.crossVectors(n,Fe),_n.lengthSq()===0&&(Math.abs(n.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),_n.crossVectors(n,Fe)),_n.normalize(),or.crossVectors(Fe,_n),i[0]=_n.x,i[4]=or.x,i[8]=Fe.x,i[1]=_n.y,i[5]=or.y,i[9]=Fe.y,i[2]=_n.z,i[6]=or.z,i[10]=Fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],f=n[1],u=n[5],c=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],_=n[7],S=n[11],T=n[15],w=i[0],A=i[4],D=i[8],F=i[12],M=i[1],E=i[5],z=i[9],k=i[13],$=i[2],Y=i[6],W=i[10],tt=i[14],X=i[3],ct=i[7],xt=i[11],Tt=i[15];return s[0]=a*w+o*M+l*$+h*X,s[4]=a*A+o*E+l*Y+h*ct,s[8]=a*D+o*z+l*W+h*xt,s[12]=a*F+o*k+l*tt+h*Tt,s[1]=f*w+u*M+c*$+d*X,s[5]=f*A+u*E+c*Y+d*ct,s[9]=f*D+u*z+c*W+d*xt,s[13]=f*F+u*k+c*tt+d*Tt,s[2]=p*w+v*M+m*$+g*X,s[6]=p*A+v*E+m*Y+g*ct,s[10]=p*D+v*z+m*W+g*xt,s[14]=p*F+v*k+m*tt+g*Tt,s[3]=y*w+_*M+S*$+T*X,s[7]=y*A+_*E+S*Y+T*ct,s[11]=y*D+_*z+S*W+T*xt,s[15]=y*F+_*k+S*tt+T*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],h=t[13],f=t[2],u=t[6],c=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15];return p*(+s*l*u-i*h*u-s*o*c+n*h*c+i*o*d-n*l*d)+v*(+e*l*d-e*h*c+s*a*c-i*a*d+i*h*f-s*l*f)+m*(+e*h*u-e*o*d-s*a*u+n*a*d+s*o*f-n*h*f)+g*(-i*o*f-e*l*u+e*o*c+i*a*u-n*a*c+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],u=t[9],c=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=u*m*h-v*c*h+v*l*d-o*m*d-u*l*g+o*c*g,_=p*c*h-f*m*h-p*l*d+a*m*d+f*l*g-a*c*g,S=f*v*h-p*u*h+p*o*d-a*v*d-f*o*g+a*u*g,T=p*u*l-f*v*l-p*o*c+a*v*c+f*o*m-a*u*m,w=e*y+n*_+i*S+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=y*A,t[1]=(v*c*s-u*m*s-v*i*d+n*m*d+u*i*g-n*c*g)*A,t[2]=(o*m*s-v*l*s+v*i*h-n*m*h-o*i*g+n*l*g)*A,t[3]=(u*l*s-o*c*s-u*i*h+n*c*h+o*i*d-n*l*d)*A,t[4]=_*A,t[5]=(f*m*s-p*c*s+p*i*d-e*m*d-f*i*g+e*c*g)*A,t[6]=(p*l*s-a*m*s-p*i*h+e*m*h+a*i*g-e*l*g)*A,t[7]=(a*c*s-f*l*s+f*i*h-e*c*h-a*i*d+e*l*d)*A,t[8]=S*A,t[9]=(p*u*s-f*v*s-p*n*d+e*v*d+f*n*g-e*u*g)*A,t[10]=(a*v*s-p*o*s+p*n*h-e*v*h-a*n*g+e*o*g)*A,t[11]=(f*o*s-a*u*s-f*n*h+e*u*h+a*n*d-e*o*d)*A,t[12]=T*A,t[13]=(f*v*i-p*u*i+p*n*c-e*v*c-f*n*m+e*u*m)*A,t[14]=(p*o*i-a*v*i-p*n*l+e*v*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-f*o*i+f*n*l-e*u*l-a*n*c+e*o*c)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,h=s*a,f=s*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,f*o+n,f*l-i*a,0,h*l-i*o,f*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,h=s+s,f=a+a,u=o+o,c=s*h,d=s*f,p=s*u,v=a*f,m=a*u,g=o*u,y=l*h,_=l*f,S=l*u,T=n.x,w=n.y,A=n.z;return i[0]=(1-(v+g))*T,i[1]=(d+S)*T,i[2]=(p-_)*T,i[3]=0,i[4]=(d-S)*w,i[5]=(1-(c+g))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(p+_)*A,i[9]=(m-y)*A,i[10]=(1-(c+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ti.set(i[0],i[1],i[2]).length();const a=ti.set(i[4],i[5],i[6]).length(),o=ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],$e.copy(this);const h=1/s,f=1/a,u=1/o;return $e.elements[0]*=h,$e.elements[1]*=h,$e.elements[2]*=h,$e.elements[4]*=f,$e.elements[5]*=f,$e.elements[6]*=f,$e.elements[8]*=u,$e.elements[9]*=u,$e.elements[10]*=u,e.setFromRotationMatrix($e),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=fn){const l=this.elements,h=2*s/(e-t),f=2*s/(n-i),u=(e+t)/(e-t),c=(n+i)/(n-i);let d,p;if(o===fn)d=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===Hr)d=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=fn){const l=this.elements,h=1/(e-t),f=1/(n-i),u=1/(a-s),c=(e+t)*h,d=(n+i)*f;let p,v;if(o===fn)p=(a+s)*u,v=-2*u;else if(o===Hr)p=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ti=new R,$e=new ie,ou=new R(0,0,0),au=new R(1,1,1),_n=new R,or=new R,Fe=new R,aa=new ie,la=new bi;class qe{constructor(t=0,e=0,n=0,i=qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],h=i[5],f=i[9],u=i[2],c=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return la.setFromEuler(this),this.setFromQuaternion(la,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qe.DEFAULT_ORDER="XYZ";class Bo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lu=0;const ca=new R,ei=new bi,sn=new ie,ar=new R,zi=new R,cu=new R,uu=new bi,ua=new R(1,0,0),ha=new R(0,1,0),fa=new R(0,0,1),da={type:"added"},hu={type:"removed"},ni={type:"childadded",child:null},us={type:"childremoved",child:null};class ve extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new R,e=new qe,n=new bi,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ft}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.multiply(ei),this}rotateOnWorldAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.premultiply(ei),this}rotateX(t){return this.rotateOnAxis(ua,t)}rotateY(t){return this.rotateOnAxis(ha,t)}rotateZ(t){return this.rotateOnAxis(fa,t)}translateOnAxis(t,e){return ca.copy(t).applyQuaternion(this.quaternion),this.position.add(ca.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ua,t)}translateY(t){return this.translateOnAxis(ha,t)}translateZ(t){return this.translateOnAxis(fa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(zi,ar,this.up):sn.lookAt(ar,zi,this.up),this.quaternion.setFromRotationMatrix(sn),i&&(sn.extractRotation(i.matrixWorld),ei.setFromRotationMatrix(sn),this.quaternion.premultiply(ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(da),ni.child=t,this.dispatchEvent(ni),ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hu),us.child=t,this.dispatchEvent(us),us.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(da),ni.child=t,this.dispatchEvent(ni),ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,t,cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){const u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),f=a(t.images),u=a(t.shapes),c=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),c.length>0&&(n.skeletons=c),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const h in o){const f=o[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new R(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ye=new R,on=new R,hs=new R,an=new R,ii=new R,ri=new R,pa=new R,fs=new R,ds=new R,ps=new R,ms=new le,gs=new le,vs=new le;class ke{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ye.subVectors(t,e),i.cross(Ye);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ye.subVectors(i,e),on.subVectors(n,e),hs.subVectors(t,e);const a=Ye.dot(Ye),o=Ye.dot(on),l=Ye.dot(hs),h=on.dot(on),f=on.dot(hs),u=a*h-o*o;if(u===0)return s.set(0,0,0),null;const c=1/u,d=(h*l-o*f)*c,p=(a*f-o*l)*c;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,an.x),l.addScaledVector(a,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return ms.setScalar(0),gs.setScalar(0),vs.setScalar(0),ms.fromBufferAttribute(t,e),gs.fromBufferAttribute(t,n),vs.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ms,s.x),a.addScaledVector(gs,s.y),a.addScaledVector(vs,s.z),a}static isFrontFacing(t,e,n,i){return Ye.subVectors(n,e),on.subVectors(t,e),Ye.cross(on).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),on.subVectors(this.a,this.b),Ye.cross(on).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ke.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;ii.subVectors(i,n),ri.subVectors(s,n),fs.subVectors(t,n);const l=ii.dot(fs),h=ri.dot(fs);if(l<=0&&h<=0)return e.copy(n);ds.subVectors(t,i);const f=ii.dot(ds),u=ri.dot(ds);if(f>=0&&u<=f)return e.copy(i);const c=l*u-f*h;if(c<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(ii,a);ps.subVectors(t,s);const d=ii.dot(ps),p=ri.dot(ps);if(p>=0&&d<=p)return e.copy(s);const v=d*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(ri,o);const m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return pa.subVectors(s,i),o=(u-f)/(u-f+(d-p)),e.copy(i).addScaledVector(pa,o);const g=1/(m+v+c);return a=v*g,o=c*g,e.copy(n).addScaledVector(ii,a).addScaledVector(ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},lr={h:0,s:0,l:0};function _s(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=Oo(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=_s(a,s,t+1/3),this.g=_s(a,s,t),this.b=_s(a,s,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=Sl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return te.fromWorkingColorSpace(ye.copy(this),t),Math.round(xe(ye.r*255,0,255))*65536+Math.round(xe(ye.g*255,0,255))*256+Math.round(xe(ye.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(ye.copy(this),e);const n=ye.r,i=ye.g,s=ye.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,h;const f=(o+a)/2;if(o===a)l=0,h=0;else{const u=a-o;switch(h=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=Je){te.fromWorkingColorSpace(ye.copy(this),t);const e=ye.r,n=ye.g,i=ye.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(lr);const n=Xi(xn.h,lr.h,e),i=Xi(xn.s,lr.s,e),s=Xi(xn.l,lr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ye=new jt;jt.NAMES=Sl;let fu=0;class Ti extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=di,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zs,this.blendDst=Gs,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==di&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zs&&(n.blendSrc=this.blendSrc),this.blendDst!==Gs&&(n.blendDst=this.blendDst),this.blendEquation!==Gn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class cn extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ce=new R,cr=new Et;class We{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qo,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qo&&(t.usage=this.usage),t}}class El extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bl extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}let du=0;const Ge=new ie,xs=new ve,si=new R,Oe=new Qi,Gi=new Qi,ge=new R;class Pe extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xl(t)?bl:El)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return xs.lookAt(t),xs.updateMatrix(),this.applyMatrix4(xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new fe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Oe.setFromBufferAttribute(s),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Gi.setFromBufferAttribute(o),this.morphTargetsRelative?(ge.addVectors(Oe.min,Gi.min),Oe.expandByPoint(ge),ge.addVectors(Oe.max,Gi.max),Oe.expandByPoint(ge)):(Oe.expandByPoint(Gi.min),Oe.expandByPoint(Gi.max))}Oe.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ge));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)ge.fromBufferAttribute(o,h),l&&(si.fromBufferAttribute(t,h),ge.add(si)),i=Math.max(i,n.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new R,l[D]=new R;const h=new R,f=new R,u=new R,c=new Et,d=new Et,p=new Et,v=new R,m=new R;function g(D,F,M){h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,F),u.fromBufferAttribute(n,M),c.fromBufferAttribute(s,D),d.fromBufferAttribute(s,F),p.fromBufferAttribute(s,M),f.sub(h),u.sub(h),d.sub(c),p.sub(c);const E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(E),o[D].add(v),o[F].add(v),o[M].add(v),l[D].add(m),l[F].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,F=y.length;D<F;++D){const M=y[D],E=M.start,z=M.count;for(let k=E,$=E+z;k<$;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const _=new R,S=new R,T=new R,w=new R;function A(D){T.fromBufferAttribute(i,D),w.copy(T);const F=o[D];_.copy(F),_.sub(T.multiplyScalar(T.dot(F))).normalize(),S.crossVectors(w,F);const E=S.dot(l[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,E)}for(let D=0,F=y.length;D<F;++D){const M=y[D],E=M.start,z=M.count;for(let k=E,$=E+z;k<$;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,d=n.count;c<d;c++)n.setXYZ(c,0,0,0);const i=new R,s=new R,a=new R,o=new R,l=new R,h=new R,f=new R,u=new R;if(t)for(let c=0,d=t.count;c<d;c+=3){const p=t.getX(c+0),v=t.getX(c+1),m=t.getX(c+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),f.subVectors(a,s),u.subVectors(i,s),f.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),o.add(f),l.add(f),h.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,d=e.count;c<d;c+=3)i.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),f.subVectors(a,s),u.subVectors(i,s),f.cross(u),n.setXYZ(c+0,f.x,f.y,f.z),n.setXYZ(c+1,f.x,f.y,f.z),n.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ge.fromBufferAttribute(t,e),ge.normalize(),t.setXYZ(e,ge.x,ge.y,ge.z)}toNonIndexed(){function t(o,l){const h=o.array,f=o.itemSize,u=o.normalized,c=new h.constructor(l.length*f);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let g=0;g<f;g++)c[p++]=h[d++]}return new We(c,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let f=0,u=h.length;f<u;f++){const c=h[f],d=t(c,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],f=[];for(let u=0,c=h.length;u<c;u++){const d=h[u];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const f=i[h];this.setAttribute(h,f.clone(e))}const s=t.morphAttributes;for(const h in s){const f=[],u=s[h];for(let c=0,d=u.length;c<d;c++)f.push(u[c].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,f=a.length;h<f;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ma=new ie,In=new No,ur=new jr,ga=new R,hr=new R,fr=new R,dr=new R,Ms=new R,pr=new R,va=new R,mr=new R;class Ee extends ve{constructor(t=new Pe,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){pr.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const f=o[l],u=s[l];f!==0&&(Ms.fromBufferAttribute(u,t),a?pr.addScaledVector(Ms,f):pr.addScaledVector(Ms.sub(e),f))}e.add(pr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),In.copy(t.ray).recast(t.near),!(ur.containsPoint(In.origin)===!1&&(In.intersectSphere(ur,ga)===null||In.origin.distanceToSquared(ga)>(t.far-t.near)**2))&&(ma.copy(s).invert(),In.copy(t.ray).applyMatrix4(ma),!(n.boundingBox!==null&&In.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,In)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,c=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=c.length;p<v;p++){const m=c[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,T=_;S<T;S+=3){const w=o.getX(S),A=o.getX(S+1),D=o.getX(S+2);i=gr(this,g,t,n,h,f,u,w,A,D),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const y=o.getX(m),_=o.getX(m+1),S=o.getX(m+2);i=gr(this,a,t,n,h,f,u,y,_,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=c.length;p<v;p++){const m=c[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,T=_;S<T;S+=3){const w=S,A=S+1,D=S+2;i=gr(this,g,t,n,h,f,u,w,A,D),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const y=m,_=m+1,S=m+2;i=gr(this,a,t,n,h,f,u,y,_,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function pu(r,t,e,n,i,s,a,o){let l;if(t.side===Le?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===An,o),l===null)return null;mr.copy(o),mr.applyMatrix4(r.matrixWorld);const h=e.ray.origin.distanceTo(mr);return h<e.near||h>e.far?null:{distance:h,point:mr.clone(),object:r}}function gr(r,t,e,n,i,s,a,o,l,h){r.getVertexPosition(o,hr),r.getVertexPosition(l,fr),r.getVertexPosition(h,dr);const f=pu(r,t,e,n,hr,fr,dr,va);if(f){const u=new R;ke.getBarycoord(va,hr,fr,dr,u),i&&(f.uv=ke.getInterpolatedAttribute(i,o,l,h,u,new Et)),s&&(f.uv1=ke.getInterpolatedAttribute(s,o,l,h,u,new Et)),a&&(f.normal=ke.getInterpolatedAttribute(a,o,l,h,u,new R),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const c={a:o,b:l,c:h,normal:new R,materialIndex:0};ke.getNormal(hr,fr,dr,c.normal),f.face=c,f.barycoord=u}return f}class Ai extends Pe{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],f=[],u=[];let c=0,d=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(u,2));function p(v,m,g,y,_,S,T,w,A,D,F){const M=S/A,E=T/D,z=S/2,k=T/2,$=w/2,Y=A+1,W=D+1;let tt=0,X=0;const ct=new R;for(let xt=0;xt<W;xt++){const Tt=xt*E-k;for(let Kt=0;Kt<Y;Kt++){const Zt=Kt*M-z;ct[v]=Zt*y,ct[m]=Tt*_,ct[g]=$,h.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[g]=w>0?1:-1,f.push(ct.x,ct.y,ct.z),u.push(Kt/A),u.push(1-xt/D),tt+=1}}for(let xt=0;xt<D;xt++)for(let Tt=0;Tt<A;Tt++){const Kt=c+Tt+Y*xt,Zt=c+Tt+Y*(xt+1),J=c+(Tt+1)+Y*(xt+1),st=c+(Tt+1)+Y*xt;l.push(Kt,Zt,st),l.push(Zt,J,st),X+=6}o.addGroup(d,X,F),d+=X,c+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Si(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ce(r){const t={};for(let e=0;e<r.length;e++){const n=Si(r[e]);for(const i in n)t[i]=n[i]}return t}function mu(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Tl(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const gu={clone:Si,merge:Ce};var vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Al extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mn=new R,_a=new Et,xa=new Et;class He extends Al{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qi*2*Math.atan(Math.tan(mi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z),Mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z)}getViewSize(t,e){return this.getViewBounds(t,_a,xa),e.subVectors(xa,_a)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mi*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const oi=-90,ai=1;class xu extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new He(oi,ai,t,e);i.layers=this.layers,this.add(i);const s=new He(oi,ai,t,e);s.layers=this.layers,this.add(s);const a=new He(oi,ai,t,e);a.layers=this.layers,this.add(a);const o=new He(oi,ai,t,e);o.layers=this.layers,this.add(o);const l=new He(oi,ai,t,e);l.layers=this.layers,this.add(l);const h=new He(oi,ai,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const h of e)this.remove(h);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,f]=this.children,u=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,f),t.setRenderTarget(u,c,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class wl extends Ue{constructor(t,e,n,i,s,a,o,l,h,f){t=t!==void 0?t:[],e=e!==void 0?e:_i,super(t,e,n,i,s,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mu extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ai(5,5,5),s=new wn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:bn});s.uniforms.tEquirect.value=e;const a=new Ee(i,s),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=je),new xu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const ys=new R,yu=new R,Su=new Ft;class Bn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ys.subVectors(n,e).cross(yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ys),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Su.getNormalMatrix(t),i=this.coplanarPoint(ys).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fn=new jr,vr=new R;class zo{constructor(t=new Bn,e=new Bn,n=new Bn,i=new Bn,s=new Bn,a=new Bn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],h=i[4],f=i[5],u=i[6],c=i[7],d=i[8],p=i[9],v=i[10],m=i[11],g=i[12],y=i[13],_=i[14],S=i[15];if(n[0].setComponents(l-s,c-h,m-d,S-g).normalize(),n[1].setComponents(l+s,c+h,m+d,S+g).normalize(),n[2].setComponents(l+a,c+f,m+p,S+y).normalize(),n[3].setComponents(l-a,c-f,m-p,S-y).normalize(),n[4].setComponents(l-o,c-u,m-v,S-_).normalize(),e===fn)n[5].setComponents(l+o,c+u,m+v,S+_).normalize();else if(e===Hr)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){return Fn.center.set(0,0,0),Fn.radius=.7071067811865476,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(vr.x=i.normal.x>0?t.max.x:t.min.x,vr.y=i.normal.y>0?t.max.y:t.min.y,vr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Rl(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Eu(r){const t=new WeakMap;function e(o,l){const h=o.array,f=o.usage,u=h.byteLength,c=r.createBuffer();r.bindBuffer(l,c),r.bufferData(l,h,f),o.onUploadCallback();let d;if(h instanceof Float32Array)d=r.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=r.SHORT;else if(h instanceof Uint32Array)d=r.UNSIGNED_INT;else if(h instanceof Int32Array)d=r.INT;else if(h instanceof Int8Array)d=r.BYTE;else if(h instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){const f=l.array,u=l.updateRanges;if(r.bindBuffer(h,o),u.length===0)r.bufferSubData(h,0,f);else{u.sort((d,p)=>d.start-p.start);let c=0;for(let d=1;d<u.length;d++){const p=u[c],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++c,u[c]=v)}u.length=c+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];r.bufferSubData(h,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:s,update:a}}class Kr extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,f=l+1,u=t/o,c=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<f;g++){const y=g*c-a;for(let _=0;_<h;_++){const S=_*u-s;p.push(S,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const _=y+h*g,S=y+h*(g+1),T=y+1+h*(g+1),w=y+1+h*g;d.push(_,S,w),d.push(S,T,w)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.width,t.height,t.widthSegments,t.heightSegments)}}var bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,Au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pu=`#ifdef USE_AOMAP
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
#endif`,Lu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uu=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nu=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yu=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ju=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ku=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,th="gl_FragColor = linearToOutputTexel( gl_FragColor );",eh=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ih=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rh=`#ifdef USE_ENVMAP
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
#endif`,sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ah=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ch=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hh=`#ifdef USE_GRADIENTMAP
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
}`,fh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mh=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,gh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Sh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Eh=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Th=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ah=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ch=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ph=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dh=`#if defined( USE_POINTS_UV )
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
#endif`,Ih=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Oh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zh=`#ifdef USE_MORPHTARGETS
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
#endif`,Gh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$h=`#ifdef USE_NORMALMAP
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
#endif`,Yh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,lf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,cf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hf=`#ifdef USE_SKINNING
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
#endif`,ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_f=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tf=`uniform sampler2D t2D;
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`#include <common>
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
}`,Lf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Uf=`#define DISTANCE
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
}`,Df=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`uniform float scale;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Bf=`#include <common>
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
}`,zf=`uniform vec3 diffuse;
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
}`,Gf=`#define LAMBERT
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
}`,Hf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kf=`#define MATCAP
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
}`,Vf=`#define MATCAP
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$f=`#define PHONG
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
}`,Yf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jf=`#define STANDARD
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
}`,Kf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,qf=`#define TOON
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
}`,Zf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jf=`uniform float size;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,td=`#include <common>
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
}`,ed=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nd=`uniform float rotation;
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
}`,id=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:bu,alphahash_pars_fragment:Tu,alphamap_fragment:Au,alphamap_pars_fragment:wu,alphatest_fragment:Ru,alphatest_pars_fragment:Cu,aomap_fragment:Pu,aomap_pars_fragment:Lu,batching_pars_vertex:Uu,batching_vertex:Du,begin_vertex:Iu,beginnormal_vertex:Fu,bsdfs:Ou,iridescence_fragment:Nu,bumpmap_pars_fragment:Bu,clipping_planes_fragment:zu,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:ku,color_fragment:Vu,color_pars_fragment:Wu,color_pars_vertex:Xu,color_vertex:$u,common:Yu,cube_uv_reflection_fragment:ju,defaultnormal_vertex:Ku,displacementmap_pars_vertex:qu,displacementmap_vertex:Zu,emissivemap_fragment:Ju,emissivemap_pars_fragment:Qu,colorspace_fragment:th,colorspace_pars_fragment:eh,envmap_fragment:nh,envmap_common_pars_fragment:ih,envmap_pars_fragment:rh,envmap_pars_vertex:sh,envmap_physical_pars_fragment:gh,envmap_vertex:oh,fog_vertex:ah,fog_pars_vertex:lh,fog_fragment:ch,fog_pars_fragment:uh,gradientmap_pars_fragment:hh,lightmap_pars_fragment:fh,lights_lambert_fragment:dh,lights_lambert_pars_fragment:ph,lights_pars_begin:mh,lights_toon_fragment:vh,lights_toon_pars_fragment:_h,lights_phong_fragment:xh,lights_phong_pars_fragment:Mh,lights_physical_fragment:yh,lights_physical_pars_fragment:Sh,lights_fragment_begin:Eh,lights_fragment_maps:bh,lights_fragment_end:Th,logdepthbuf_fragment:Ah,logdepthbuf_pars_fragment:wh,logdepthbuf_pars_vertex:Rh,logdepthbuf_vertex:Ch,map_fragment:Ph,map_pars_fragment:Lh,map_particle_fragment:Uh,map_particle_pars_fragment:Dh,metalnessmap_fragment:Ih,metalnessmap_pars_fragment:Fh,morphinstance_vertex:Oh,morphcolor_vertex:Nh,morphnormal_vertex:Bh,morphtarget_pars_vertex:zh,morphtarget_vertex:Gh,normal_fragment_begin:Hh,normal_fragment_maps:kh,normal_pars_fragment:Vh,normal_pars_vertex:Wh,normal_vertex:Xh,normalmap_pars_fragment:$h,clearcoat_normal_fragment_begin:Yh,clearcoat_normal_fragment_maps:jh,clearcoat_pars_fragment:Kh,iridescence_pars_fragment:qh,opaque_fragment:Zh,packing:Jh,premultiplied_alpha_fragment:Qh,project_vertex:tf,dithering_fragment:ef,dithering_pars_fragment:nf,roughnessmap_fragment:rf,roughnessmap_pars_fragment:sf,shadowmap_pars_fragment:of,shadowmap_pars_vertex:af,shadowmap_vertex:lf,shadowmask_pars_fragment:cf,skinbase_vertex:uf,skinning_pars_vertex:hf,skinning_vertex:ff,skinnormal_vertex:df,specularmap_fragment:pf,specularmap_pars_fragment:mf,tonemapping_fragment:gf,tonemapping_pars_fragment:vf,transmission_fragment:_f,transmission_pars_fragment:xf,uv_pars_fragment:Mf,uv_pars_vertex:yf,uv_vertex:Sf,worldpos_vertex:Ef,background_vert:bf,background_frag:Tf,backgroundCube_vert:Af,backgroundCube_frag:wf,cube_vert:Rf,cube_frag:Cf,depth_vert:Pf,depth_frag:Lf,distanceRGBA_vert:Uf,distanceRGBA_frag:Df,equirect_vert:If,equirect_frag:Ff,linedashed_vert:Of,linedashed_frag:Nf,meshbasic_vert:Bf,meshbasic_frag:zf,meshlambert_vert:Gf,meshlambert_frag:Hf,meshmatcap_vert:kf,meshmatcap_frag:Vf,meshnormal_vert:Wf,meshnormal_frag:Xf,meshphong_vert:$f,meshphong_frag:Yf,meshphysical_vert:jf,meshphysical_frag:Kf,meshtoon_vert:qf,meshtoon_frag:Zf,points_vert:Jf,points_frag:Qf,shadow_vert:td,shadow_frag:ed,sprite_vert:nd,sprite_frag:id},ht={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Qe={basic:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new jt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ce([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ce([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new jt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ce([ht.points,ht.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ce([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ce([ht.common,ht.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ce([ht.sprite,ht.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Ce([ht.common,ht.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Ce([ht.lights,ht.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Qe.physical={uniforms:Ce([Qe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const _r={r:0,b:0,g:0},On=new qe,rd=new ie;function sd(r,t,e,n,i,s,a){const o=new jt(0);let l=s===!0?0:1,h,f,u=null,c=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const S=p(y);S===null?g(o,l):S&&S.isColor&&(g(S,1),_=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,_){const S=p(_);S&&(S.isCubeTexture||S.mapping===$r)?(f===void 0&&(f=new Ee(new Ai(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Si(Qe.backgroundCube.uniforms),vertexShader:Qe.backgroundCube.vertexShader,fragmentShader:Qe.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),On.copy(_.backgroundRotation),On.x*=-1,On.y*=-1,On.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(rd.makeRotationFromEuler(On)),f.material.toneMapped=te.getTransfer(S.colorSpace)!==se,(u!==S||c!==S.version||d!==r.toneMapping)&&(f.material.needsUpdate=!0,u=S,c=S.version,d=r.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Ee(new Kr(2,2),new wn({name:"BackgroundMaterial",uniforms:Si(Qe.background.uniforms),vertexShader:Qe.background.vertexShader,fragmentShader:Qe.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=te.getTransfer(S.colorSpace)!==se,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||c!==S.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=S,c=S.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function g(y,_){y.getRGB(_r,Tl(r)),n.buffers.color.setClear(_r.r,_r.g,_r.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(o,l)},render:v,addToRenderList:m}}function od(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null);let s=i,a=!1;function o(M,E,z,k,$){let Y=!1;const W=u(k,z,E);s!==W&&(s=W,h(s.object)),Y=d(M,k,z,$),Y&&p(M,k,z,$),$!==null&&t.update($,r.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(M,E,z,k),$!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return r.createVertexArray()}function h(M){return r.bindVertexArray(M)}function f(M){return r.deleteVertexArray(M)}function u(M,E,z){const k=z.wireframe===!0;let $=n[M.id];$===void 0&&($={},n[M.id]=$);let Y=$[E.id];Y===void 0&&(Y={},$[E.id]=Y);let W=Y[k];return W===void 0&&(W=c(l()),Y[k]=W),W}function c(M){const E=[],z=[],k=[];for(let $=0;$<e;$++)E[$]=0,z[$]=0,k[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:z,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,E,z,k){const $=s.attributes,Y=E.attributes;let W=0;const tt=z.getAttributes();for(const X in tt)if(tt[X].location>=0){const xt=$[X];let Tt=Y[X];if(Tt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),xt===void 0||xt.attribute!==Tt||Tt&&xt.data!==Tt.data)return!0;W++}return s.attributesNum!==W||s.index!==k}function p(M,E,z,k){const $={},Y=E.attributes;let W=0;const tt=z.getAttributes();for(const X in tt)if(tt[X].location>=0){let xt=Y[X];xt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor));const Tt={};Tt.attribute=xt,xt&&xt.data&&(Tt.data=xt.data),$[X]=Tt,W++}s.attributes=$,s.attributesNum=W,s.index=k}function v(){const M=s.newAttributes;for(let E=0,z=M.length;E<z;E++)M[E]=0}function m(M){g(M,0)}function g(M,E){const z=s.newAttributes,k=s.enabledAttributes,$=s.attributeDivisors;z[M]=1,k[M]===0&&(r.enableVertexAttribArray(M),k[M]=1),$[M]!==E&&(r.vertexAttribDivisor(M,E),$[M]=E)}function y(){const M=s.newAttributes,E=s.enabledAttributes;for(let z=0,k=E.length;z<k;z++)E[z]!==M[z]&&(r.disableVertexAttribArray(z),E[z]=0)}function _(M,E,z,k,$,Y,W){W===!0?r.vertexAttribIPointer(M,E,z,$,Y):r.vertexAttribPointer(M,E,z,k,$,Y)}function S(M,E,z,k){v();const $=k.attributes,Y=z.getAttributes(),W=E.defaultAttributeValues;for(const tt in Y){const X=Y[tt];if(X.location>=0){let ct=$[tt];if(ct===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){const xt=ct.normalized,Tt=ct.itemSize,Kt=t.get(ct);if(Kt===void 0)continue;const Zt=Kt.buffer,J=Kt.type,st=Kt.bytesPerElement,yt=J===r.INT||J===r.UNSIGNED_INT||ct.gpuType===Co;if(ct.isInterleavedBufferAttribute){const gt=ct.data,Dt=gt.stride,Ut=ct.offset;if(gt.isInstancedInterleavedBuffer){for(let zt=0;zt<X.locationSize;zt++)g(X.location+zt,gt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let zt=0;zt<X.locationSize;zt++)m(X.location+zt);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let zt=0;zt<X.locationSize;zt++)_(X.location+zt,Tt/X.locationSize,J,xt,Dt*st,(Ut+Tt/X.locationSize*zt)*st,yt)}else{if(ct.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)g(X.location+gt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let gt=0;gt<X.locationSize;gt++)_(X.location+gt,Tt/X.locationSize,J,xt,Tt*st,Tt/X.locationSize*gt*st,yt)}}else if(W!==void 0){const xt=W[tt];if(xt!==void 0)switch(xt.length){case 2:r.vertexAttrib2fv(X.location,xt);break;case 3:r.vertexAttrib3fv(X.location,xt);break;case 4:r.vertexAttrib4fv(X.location,xt);break;default:r.vertexAttrib1fv(X.location,xt)}}}}y()}function T(){D();for(const M in n){const E=n[M];for(const z in E){const k=E[z];for(const $ in k)f(k[$].object),delete k[$];delete E[z]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const E=n[M.id];for(const z in E){const k=E[z];for(const $ in k)f(k[$].object),delete k[$];delete E[z]}delete n[M.id]}function A(M){for(const E in n){const z=n[E];if(z[M.id]===void 0)continue;const k=z[M.id];for(const $ in k)f(k[$].object),delete k[$];delete z[M.id]}}function D(){F(),a=!0,s!==i&&(s=i,h(s.object))}function F(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:F,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function ad(r,t,e){let n;function i(h){n=h}function s(h,f){r.drawArrays(n,h,f),e.update(f,n,1)}function a(h,f,u){u!==0&&(r.drawArraysInstanced(n,h,f,u),e.update(f,n,u))}function o(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,u);let d=0;for(let p=0;p<u;p++)d+=f[p];e.update(d,n,1)}function l(h,f,u,c){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h.length;p++)a(h[p],f[p],c[p]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,f,0,c,0,u);let p=0;for(let v=0;v<u;v++)p+=f[v];for(let v=0;v<c.length;v++)e.update(p,n,c[v])}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ld(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Ke&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const D=A===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==dn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hn&&!D)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);const u=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(c===!0){const A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}const d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:T,maxSamples:w}}function cd(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Bn,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){const d=u.length!==0||c||n!==0||i;return i=c,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,c){e=f(u,c,0)},this.setState=function(u,c,d){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=r.get(u);if(!i||p===null||p.length===0||s&&!m)s?f(null):h();else{const y=s?0:n,_=y*4;let S=g.clippingState||null;l.value=S,S=f(p,c,_,d);for(let T=0;T!==_;++T)S[T]=e[T];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,c,d,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,y=c.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,S=d;_!==v;++_,S+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ud(r){let t=new WeakMap;function e(a,o){return o===js?a.mapping=_i:o===Ks&&(a.mapping=xi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===js||o===Ks)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Mu(l.height);return h.fromEquirectangularTexture(r,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Cl extends Al{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const hi=4,Ma=[.125,.215,.35,.446,.526,.582],Hn=20,Ss=new Cl,ya=new jt;let Es=null,bs=0,Ts=0,As=!1;const zn=(1+Math.sqrt(5))/2,li=1/zn,Sa=[new R(-zn,li,0),new R(zn,li,0),new R(-li,0,zn),new R(li,0,zn),new R(0,zn,-li),new R(0,zn,li),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Ea{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Es=this._renderer.getRenderTarget(),bs=this._renderer.getActiveCubeFace(),Ts=this._renderer.getActiveMipmapLevel(),As=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Aa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ta(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Es,bs,Ts),this._renderer.xr.enabled=As,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_i||t.mapping===xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Es=this._renderer.getRenderTarget(),bs=this._renderer.getActiveCubeFace(),Ts=this._renderer.getActiveMipmapLevel(),As=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Ji,format:Ke,colorSpace:Rn,depthBuffer:!1},i=ba(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ba(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hd(s)),this._blurMaterial=fd(s,t,e)}return i}_compileMaterial(t){const e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Ss)}_sceneToCubeUV(t,e,n,i){const o=new He(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,c=f.toneMapping;f.getClearColor(ya),f.toneMapping=Tn,f.autoClear=!1;const d=new cn({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),p=new Ee(new Ai,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(ya),v=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(o.up.set(0,l[g],0),o.lookAt(h[g],0,0)):y===1?(o.up.set(0,0,l[g]),o.lookAt(0,h[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,h[g]));const _=this._cubeSize;xr(i,y*_,g>2?_:0,_,_),f.setRenderTarget(i),v&&f.render(p,o),f.render(t,o)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=c,f.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===_i||t.mapping===xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Aa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ta());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ee(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ss)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Sa[(i-s-1)%Sa.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new Ee(this._lodPlanes[i],h),c=h.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Hn-1),v=s/p,m=isFinite(s)?1+Math.floor(f*v):Hn;m>Hn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hn}`);const g=[];let y=0;for(let A=0;A<Hn;++A){const D=A/v,F=Math.exp(-D*D/2);g.push(F),A===0?y+=F:A<m&&(y+=2*F)}for(let A=0;A<g.length;A++)g[A]=g[A]/y;c.envMap.value=t.texture,c.samples.value=m,c.weights.value=g,c.latitudinal.value=a==="latitudinal",o&&(c.poleAxis.value=o);const{_lodMax:_}=this;c.dTheta.value=p,c.mipInt.value=_-n;const S=this._sizeLods[i],T=3*S*(i>_-hi?i-_+hi:0),w=4*(this._cubeSize-S);xr(e,T,w,3*S,2*S),l.setRenderTarget(e),l.render(u,Ss)}}function hd(r){const t=[],e=[],n=[];let i=r;const s=r-hi+1+Ma.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-hi?l=Ma[a-r+hi-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),f=-h,u=1+h,c=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,p=6,v=3,m=2,g=1,y=new Float32Array(v*p*d),_=new Float32Array(m*p*d),S=new Float32Array(g*p*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,D=w>2?0:-1,F=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];y.set(F,v*p*w),_.set(c,m*p*w);const M=[w,w,w,w,w,w];S.set(M,g*p*w)}const T=new Pe;T.setAttribute("position",new We(y,v)),T.setAttribute("uv",new We(_,m)),T.setAttribute("faceIndex",new We(S,g)),t.push(T),i>hi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ba(r,t,e){const n=new Xn(r,t,e);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function fd(r,t,e){const n=new Float32Array(Hn),i=new R(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ta(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Aa(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Go(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dd(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===js||l===Ks,f=l===_i||l===xi;if(h||f){let u=t.get(o);const c=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==c)return e===null&&(e=new Ea(r)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return h&&d&&d.height>0||f&&d&&i(d)?(e===null&&(e=new Ea(r)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const h=6;for(let f=0;f<h;f++)o[f]!==void 0&&l++;return l===h}function s(o){const l=o.target;l.removeEventListener("dispose",s);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function pd(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function md(r,t,e,n){const i={},s=new WeakMap;function a(u){const c=u.target;c.index!==null&&t.remove(c.index);for(const p in c.attributes)t.remove(c.attributes[p]);for(const p in c.morphAttributes){const v=c.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)t.remove(v[m])}c.removeEventListener("dispose",a),delete i[c.id];const d=s.get(c);d&&(t.remove(d),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(u,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,e.memory.geometries++),c}function l(u){const c=u.attributes;for(const p in c)t.update(c[p],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const v=d[p];for(let m=0,g=v.length;m<g;m++)t.update(v[m],r.ARRAY_BUFFER)}}function h(u){const c=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,S=y.length;_<S;_+=3){const T=y[_+0],w=y[_+1],A=y[_+2];c.push(T,w,w,A,A,T)}}else if(p!==void 0){const y=p.array;v=p.version;for(let _=0,S=y.length/3-1;_<S;_+=3){const T=_+0,w=_+1,A=_+2;c.push(T,w,w,A,A,T)}}else return;const m=new(xl(c)?bl:El)(c,1);m.version=v;const g=s.get(u);g&&t.remove(g),s.set(u,m)}function f(u){const c=s.get(u);if(c){const d=u.index;d!==null&&c.version<d.version&&h(u)}else h(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function gd(r,t,e){let n;function i(c){n=c}let s,a;function o(c){s=c.type,a=c.bytesPerElement}function l(c,d){r.drawElements(n,d,s,c*a),e.update(d,n,1)}function h(c,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,c*a,p),e.update(d,n,p))}function f(c,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,c,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function u(c,d,p,v){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)h(c[g]/a,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,c,0,v,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y];for(let y=0;y<v.length;y++)e.update(g,n,v[y])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function vd(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function _d(r,t,e){const n=new WeakMap,i=new le;function s(a,o,l){const h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let c=n.get(o);if(c===void 0||c.count!==u){let M=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;c!==void 0&&c.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let T=o.attributes.position.count*S,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*w*4*u),D=new yl(A,T,w,u);D.type=hn,D.needsUpdate=!0;const F=S*4;for(let E=0;E<u;E++){const z=g[E],k=y[E],$=_[E],Y=T*w*4*E;for(let W=0;W<z.count;W++){const tt=W*F;p===!0&&(i.fromBufferAttribute(z,W),A[Y+tt+0]=i.x,A[Y+tt+1]=i.y,A[Y+tt+2]=i.z,A[Y+tt+3]=0),v===!0&&(i.fromBufferAttribute(k,W),A[Y+tt+4]=i.x,A[Y+tt+5]=i.y,A[Y+tt+6]=i.z,A[Y+tt+7]=0),m===!0&&(i.fromBufferAttribute($,W),A[Y+tt+8]=i.x,A[Y+tt+9]=i.y,A[Y+tt+10]=i.z,A[Y+tt+11]=$.itemSize===4?i.w:1)}}c={count:u,texture:D,size:new Et(T,w)},n.set(o,c),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<h.length;m++)p+=h[m];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",c.size)}return{update:s}}function xd(r,t,e,n){let i=new WeakMap;function s(l){const h=n.render.frame,f=l.geometry,u=t.get(l,f);if(i.get(u)!==h&&(t.update(u),i.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const c=l.skeleton;i.get(c)!==h&&(c.update(),i.set(c,h))}return u}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:a}}class Pl extends Ue{constructor(t,e,n,i,s,a,o,l,h,f=pi){if(f!==pi&&f!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===pi&&(n=Wn),n===void 0&&f===yi&&(n=Mi),super(null,i,s,a,o,l,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ll=new Ue,wa=new Pl(1,1),Ul=new yl,Dl=new ru,Il=new wl,Ra=[],Ca=[],Pa=new Float32Array(16),La=new Float32Array(9),Ua=new Float32Array(4);function wi(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Ra[i];if(s===void 0&&(s=new Float32Array(i),Ra[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function de(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function pe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function qr(r,t){let e=Ca[t];e===void 0&&(e=new Int32Array(t),Ca[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Md(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function yd(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;r.uniform2fv(this.addr,t),pe(e,t)}}function Sd(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;r.uniform3fv(this.addr,t),pe(e,t)}}function Ed(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;r.uniform4fv(this.addr,t),pe(e,t)}}function bd(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;Ua.set(n),r.uniformMatrix2fv(this.addr,!1,Ua),pe(e,n)}}function Td(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;La.set(n),r.uniformMatrix3fv(this.addr,!1,La),pe(e,n)}}function Ad(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;Pa.set(n),r.uniformMatrix4fv(this.addr,!1,Pa),pe(e,n)}}function wd(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Rd(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;r.uniform2iv(this.addr,t),pe(e,t)}}function Cd(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;r.uniform3iv(this.addr,t),pe(e,t)}}function Pd(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;r.uniform4iv(this.addr,t),pe(e,t)}}function Ld(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Ud(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;r.uniform2uiv(this.addr,t),pe(e,t)}}function Dd(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;r.uniform3uiv(this.addr,t),pe(e,t)}}function Id(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;r.uniform4uiv(this.addr,t),pe(e,t)}}function Fd(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(wa.compareFunction=_l,s=wa):s=Ll,e.setTexture2D(t||s,i)}function Od(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Dl,i)}function Nd(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Il,i)}function Bd(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ul,i)}function zd(r){switch(r){case 5126:return Md;case 35664:return yd;case 35665:return Sd;case 35666:return Ed;case 35674:return bd;case 35675:return Td;case 35676:return Ad;case 5124:case 35670:return wd;case 35667:case 35671:return Rd;case 35668:case 35672:return Cd;case 35669:case 35673:return Pd;case 5125:return Ld;case 36294:return Ud;case 36295:return Dd;case 36296:return Id;case 35678:case 36198:case 36298:case 36306:case 35682:return Fd;case 35679:case 36299:case 36307:return Od;case 35680:case 36300:case 36308:case 36293:return Nd;case 36289:case 36303:case 36311:case 36292:return Bd}}function Gd(r,t){r.uniform1fv(this.addr,t)}function Hd(r,t){const e=wi(t,this.size,2);r.uniform2fv(this.addr,e)}function kd(r,t){const e=wi(t,this.size,3);r.uniform3fv(this.addr,e)}function Vd(r,t){const e=wi(t,this.size,4);r.uniform4fv(this.addr,e)}function Wd(r,t){const e=wi(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Xd(r,t){const e=wi(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function $d(r,t){const e=wi(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Yd(r,t){r.uniform1iv(this.addr,t)}function jd(r,t){r.uniform2iv(this.addr,t)}function Kd(r,t){r.uniform3iv(this.addr,t)}function qd(r,t){r.uniform4iv(this.addr,t)}function Zd(r,t){r.uniform1uiv(this.addr,t)}function Jd(r,t){r.uniform2uiv(this.addr,t)}function Qd(r,t){r.uniform3uiv(this.addr,t)}function tp(r,t){r.uniform4uiv(this.addr,t)}function ep(r,t,e){const n=this.cache,i=t.length,s=qr(e,i);de(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Ll,s[a])}function np(r,t,e){const n=this.cache,i=t.length,s=qr(e,i);de(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Dl,s[a])}function ip(r,t,e){const n=this.cache,i=t.length,s=qr(e,i);de(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Il,s[a])}function rp(r,t,e){const n=this.cache,i=t.length,s=qr(e,i);de(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Ul,s[a])}function sp(r){switch(r){case 5126:return Gd;case 35664:return Hd;case 35665:return kd;case 35666:return Vd;case 35674:return Wd;case 35675:return Xd;case 35676:return $d;case 5124:case 35670:return Yd;case 35667:case 35671:return jd;case 35668:case 35672:return Kd;case 35669:case 35673:return qd;case 5125:return Zd;case 36294:return Jd;case 36295:return Qd;case 36296:return tp;case 35678:case 36198:case 36298:case 36306:case 35682:return ep;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return rp}}class op{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zd(e.type)}}class ap{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sp(e.type)}}class lp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const ws=/(\w+)(\])?(\[|\.)?/g;function Da(r,t){r.seq.push(t),r.map[t.id]=t}function cp(r,t,e){const n=r.name,i=n.length;for(ws.lastIndex=0;;){const s=ws.exec(n),a=ws.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){Da(e,h===void 0?new op(o,r,t):new ap(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new lp(o),Da(e,u)),e=u}}}class Nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);cp(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Ia(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const up=37297;let hp=0;function fp(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function dp(r){const t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(r);let n;switch(t===e?n="":t===Gr&&e===zr?n="LinearDisplayP3ToLinearSRGB":t===zr&&e===Gr&&(n="LinearSRGBToLinearDisplayP3"),r){case Rn:case Yr:return[n,"LinearTransferOETF"];case Je:case Fo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Fa(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+fp(r.getShaderSource(t),a)}else return i}function pp(r,t){const e=dp(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function mp(r,t){let e;switch(t){case mc:e="Linear";break;case gc:e="Reinhard";break;case vc:e="Cineon";break;case _c:e="ACESFilmic";break;case Mc:e="AgX";break;case yc:e="Neutral";break;case xc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mr=new R;function gp(){te.getLuminanceCoefficients(Mr);const r=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vp(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ki).join(`
`)}function _p(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xp(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ki(r){return r!==""}function Oa(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Na(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function To(r){return r.replace(Mp,Sp)}const yp=new Map;function Sp(r,t){let e=Bt[t];if(e===void 0){const n=yp.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return To(e)}const Ep=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ba(r){return r.replace(Ep,bp)}function bp(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function za(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tp(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ln&&(t="SHADOWMAP_TYPE_VSM"),t}function Ap(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case _i:case xi:t="ENVMAP_TYPE_CUBE";break;case $r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wp(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case xi:t="ENVMAP_MODE_REFRACTION";break}return t}function Rp(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case sl:t="ENVMAP_BLENDING_MULTIPLY";break;case dc:t="ENVMAP_BLENDING_MIX";break;case pc:t="ENVMAP_BLENDING_ADD";break}return t}function Cp(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Pp(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Tp(e),h=Ap(e),f=wp(e),u=Rp(e),c=Cp(e),d=vp(e),p=_p(s),v=i.createProgram();let m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ki).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ki).join(`
`),g.length>0&&(g+=`
`)):(m=[za(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),g=[za(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Tn?mp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,pp("linearToOutputTexel",e.outputColorSpace),gp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ki).join(`
`)),a=To(a),a=Oa(a,e),a=Na(a,e),o=To(o),o=Oa(o,e),o=Na(o,e),a=Ba(a),o=Ba(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===ta?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ta?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=y+m+a,S=y+g+o,T=Ia(i,i.VERTEX_SHADER,_),w=Ia(i,i.FRAGMENT_SHADER,S);i.attachShader(v,T),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(E){if(r.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(T).trim(),$=i.getShaderInfoLog(w).trim();let Y=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,T,w);else{const tt=Fa(i,T,"vertex"),X=Fa(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+tt+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||$==="")&&(W=!1);W&&(E.diagnostics={runnable:Y,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:$,prefix:g}})}i.deleteShader(T),i.deleteShader(w),D=new Nr(i,v),F=xp(i,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let F;this.getAttributes=function(){return F===void 0&&A(this),F};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,up)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}let Lp=0;class Up{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dp(t),e.set(t,n)),n}}class Dp{constructor(t){this.id=Lp++,this.code=t,this.usedTimes=0}}function Ip(r,t,e,n,i,s,a){const o=new Bo,l=new Up,h=new Set,f=[],u=i.logarithmicDepthBuffer,c=i.reverseDepthBuffer,d=i.vertexTextures;let p=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return h.add(M),M===0?"uv":`uv${M}`}function g(M,E,z,k,$){const Y=k.fog,W=$.geometry,tt=M.isMeshStandardMaterial?k.environment:null,X=(M.isMeshStandardMaterial?e:t).get(M.envMap||tt),ct=X&&X.mapping===$r?X.image.height:null,xt=v[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const Tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Kt=Tt!==void 0?Tt.length:0;let Zt=0;W.morphAttributes.position!==void 0&&(Zt=1),W.morphAttributes.normal!==void 0&&(Zt=2),W.morphAttributes.color!==void 0&&(Zt=3);let J,st,yt,gt;if(xt){const me=Qe[xt];J=me.vertexShader,st=me.fragmentShader}else J=M.vertexShader,st=M.fragmentShader,l.update(M),yt=l.getVertexShaderID(M),gt=l.getFragmentShaderID(M);const Dt=r.getRenderTarget(),Ut=$.isInstancedMesh===!0,zt=$.isBatchedMesh===!0,kt=!!M.map,Ot=!!M.matcap,N=!!X,be=!!M.aoMap,Vt=!!M.lightMap,Gt=!!M.bumpMap,Ct=!!M.normalMap,Jt=!!M.displacementMap,Rt=!!M.emissiveMap,P=!!M.metalnessMap,b=!!M.roughnessMap,V=M.anisotropy>0,Z=M.clearcoat>0,it=M.dispersion>0,q=M.iridescence>0,St=M.sheen>0,ut=M.transmission>0,_t=V&&!!M.anisotropyMap,$t=Z&&!!M.clearcoatMap,rt=Z&&!!M.clearcoatNormalMap,pt=Z&&!!M.clearcoatRoughnessMap,Pt=q&&!!M.iridescenceMap,Lt=q&&!!M.iridescenceThicknessMap,Mt=St&&!!M.sheenColorMap,Ht=St&&!!M.sheenRoughnessMap,It=!!M.specularMap,ee=!!M.specularColorMap,G=!!M.specularIntensityMap,mt=ut&&!!M.transmissionMap,j=ut&&!!M.thicknessMap,Q=!!M.gradientMap,dt=!!M.alphaMap,ft=M.alphaTest>0,Wt=!!M.alphaHash,ae=!!M.extensions;let _e=Tn;M.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(_e=r.toneMapping);const Yt={shaderID:xt,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:st,defines:M.defines,customVertexShaderID:yt,customFragmentShaderID:gt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:zt,batchingColor:zt&&$._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&$.instanceColor!==null,instancingMorph:Ut&&$.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Dt===null?r.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Rn,alphaToCoverage:!!M.alphaToCoverage,map:kt,matcap:Ot,envMap:N,envMapMode:N&&X.mapping,envMapCubeUVHeight:ct,aoMap:be,lightMap:Vt,bumpMap:Gt,normalMap:Ct,displacementMap:d&&Jt,emissiveMap:Rt,normalMapObjectSpace:Ct&&M.normalMapType===Tc,normalMapTangentSpace:Ct&&M.normalMapType===vl,metalnessMap:P,roughnessMap:b,anisotropy:V,anisotropyMap:_t,clearcoat:Z,clearcoatMap:$t,clearcoatNormalMap:rt,clearcoatRoughnessMap:pt,dispersion:it,iridescence:q,iridescenceMap:Pt,iridescenceThicknessMap:Lt,sheen:St,sheenColorMap:Mt,sheenRoughnessMap:Ht,specularMap:It,specularColorMap:ee,specularIntensityMap:G,transmission:ut,transmissionMap:mt,thicknessMap:j,gradientMap:Q,opaque:M.transparent===!1&&M.blending===di&&M.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:Wt,combine:M.combine,mapUv:kt&&m(M.map.channel),aoMapUv:be&&m(M.aoMap.channel),lightMapUv:Vt&&m(M.lightMap.channel),bumpMapUv:Gt&&m(M.bumpMap.channel),normalMapUv:Ct&&m(M.normalMap.channel),displacementMapUv:Jt&&m(M.displacementMap.channel),emissiveMapUv:Rt&&m(M.emissiveMap.channel),metalnessMapUv:P&&m(M.metalnessMap.channel),roughnessMapUv:b&&m(M.roughnessMap.channel),anisotropyMapUv:_t&&m(M.anisotropyMap.channel),clearcoatMapUv:$t&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&m(M.sheenRoughnessMap.channel),specularMapUv:It&&m(M.specularMap.channel),specularColorMapUv:ee&&m(M.specularColorMap.channel),specularIntensityMapUv:G&&m(M.specularIntensityMap.channel),transmissionMapUv:mt&&m(M.transmissionMap.channel),thicknessMapUv:j&&m(M.thicknessMap.channel),alphaMapUv:dt&&m(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ct||V),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!W.attributes.uv&&(kt||dt),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:c,skinning:$.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Kt,morphTextureStride:Zt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:_e,decodeVideoTexture:kt&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===Le,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ae&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&M.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Yt.vertexUv1s=h.has(1),Yt.vertexUv2s=h.has(2),Yt.vertexUv3s=h.has(3),h.clear(),Yt}function y(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const z in M.defines)E.push(z),E.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(_(E,M),S(E,M),E.push(r.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function _(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function S(M,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.alphaToCoverage&&o.enable(20),M.push(o.mask)}function T(M){const E=v[M.type];let z;if(E){const k=Qe[E];z=gu.clone(k.uniforms)}else z=M.uniforms;return z}function w(M,E){let z;for(let k=0,$=f.length;k<$;k++){const Y=f[k];if(Y.cacheKey===E){z=Y,++z.usedTimes;break}}return z===void 0&&(z=new Pp(r,E,M,s),f.push(z)),z}function A(M){if(--M.usedTimes===0){const E=f.indexOf(M);f[E]=f[f.length-1],f.pop(),M.destroy()}}function D(M){l.remove(M)}function F(){l.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:T,acquireProgram:w,releaseProgram:A,releaseShaderCache:D,programs:f,dispose:F}}function Fp(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Op(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ga(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ha(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,c,d,p,v,m){let g=r[t];return g===void 0?(g={id:u.id,object:u,geometry:c,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},r[t]=g):(g.id=u.id,g.object=u,g.geometry=c,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=v,g.group=m),t++,g}function o(u,c,d,p,v,m){const g=a(u,c,d,p,v,m);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):e.push(g)}function l(u,c,d,p,v,m){const g=a(u,c,d,p,v,m);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):e.unshift(g)}function h(u,c){e.length>1&&e.sort(u||Op),n.length>1&&n.sort(c||Ga),i.length>1&&i.sort(c||Ga)}function f(){for(let u=t,c=r.length;u<c;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:f,sort:h}}function Np(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Ha,r.set(n,[a])):i>=s.length?(a=new Ha,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Bp(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new jt};break;case"SpotLight":e={position:new R,direction:new R,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function zp(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Gp=0;function Hp(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function kp(r){const t=new Bp,e=zp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new R);const i=new R,s=new ie,a=new ie;function o(h){let f=0,u=0,c=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,y=0,_=0,S=0,T=0,w=0,A=0;h.sort(Hp);for(let F=0,M=h.length;F<M;F++){const E=h[F],z=E.color,k=E.intensity,$=E.distance,Y=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=z.r*k,u+=z.g*k,c+=z.b*k;else if(E.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(E.sh.coefficients[W],k);A++}else if(E.isDirectionalLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const tt=E.shadow,X=e.get(E);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=E.shadow.matrix,y++}n.directional[d]=W,d++}else if(E.isSpotLight){const W=t.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(z).multiplyScalar(k),W.distance=$,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[v]=W;const tt=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,tt.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[v]=tt.matrix,E.castShadow){const X=e.get(E);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=Y,S++}v++}else if(E.isRectAreaLight){const W=t.get(E);W.color.copy(z).multiplyScalar(k),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=W,m++}else if(E.isPointLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){const tt=E.shadow,X=e.get(E);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=E.shadow.matrix,_++}n.point[p]=W,p++}else if(E.isHemisphereLight){const W=t.get(E);W.skyColor.copy(E.color).multiplyScalar(k),W.groundColor.copy(E.groundColor).multiplyScalar(k),n.hemi[g]=W,g++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=c;const D=n.hash;(D.directionalLength!==d||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==g||D.numDirectionalShadows!==y||D.numPointShadows!==_||D.numSpotShadows!==S||D.numSpotMaps!==T||D.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=S+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,D.directionalLength=d,D.pointLength=p,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=g,D.numDirectionalShadows=y,D.numPointShadows=_,D.numSpotShadows=S,D.numSpotMaps=T,D.numLightProbes=A,n.version=Gp++)}function l(h,f){let u=0,c=0,d=0,p=0,v=0;const m=f.matrixWorldInverse;for(let g=0,y=h.length;g<y;g++){const _=h[g];if(_.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),u++}else if(_.isSpotLight){const S=n.spot[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const S=n.rectArea[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const S=n.point[c];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),c++}else if(_.isHemisphereLight){const S=n.hemi[v];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function ka(r){const t=new kp(r),e=[],n=[];function i(f){h.camera=f,e.length=0,n.length=0}function s(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Vp(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new ka(r),t.set(i,[o])):s>=a.length?(o=new ka(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Wp extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ec,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xp extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function jp(r,t,e){let n=new zo;const i=new Et,s=new Et,a=new le,o=new Wp({depthPacking:bc}),l=new Xp,h={},f=e.maxTextureSize,u={[An]:Le,[Le]:An,[tn]:tn},c=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:$p,fragmentShader:Yp}),d=c.clone();d.defines.HORIZONTAL_PASS=1;const p=new Pe;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ee(p,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let g=this.type;this.render=function(w,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const F=r.getRenderTarget(),M=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),z=r.state;z.setBlending(bn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=g!==ln&&this.type===ln,$=g===ln&&this.type!==ln;for(let Y=0,W=w.length;Y<W;Y++){const tt=w[Y],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ct=X.getFrameExtents();if(i.multiply(ct),s.copy(X.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/ct.x),i.x=s.x*ct.x,X.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/ct.y),i.y=s.y*ct.y,X.mapSize.y=s.y)),X.map===null||k===!0||$===!0){const Tt=this.type!==ln?{minFilter:Ve,magFilter:Ve}:{};X.map!==null&&X.map.dispose(),X.map=new Xn(i.x,i.y,Tt),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}r.setRenderTarget(X.map),r.clear();const xt=X.getViewportCount();for(let Tt=0;Tt<xt;Tt++){const Kt=X.getViewport(Tt);a.set(s.x*Kt.x,s.y*Kt.y,s.x*Kt.z,s.y*Kt.w),z.viewport(a),X.updateMatrices(tt,Tt),n=X.getFrustum(),S(A,D,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===ln&&y(X,D),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(F,M,E)};function y(w,A){const D=t.update(v);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xn(i.x,i.y)),c.uniforms.shadow_pass.value=w.map.texture,c.uniforms.resolution.value=w.mapSize,c.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(A,null,D,c,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(A,null,D,d,v,null)}function _(w,A,D,F){let M=null;const E=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)M=E;else if(M=D.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=M.uuid,k=A.uuid;let $=h[z];$===void 0&&($={},h[z]=$);let Y=$[k];Y===void 0&&(Y=M.clone(),$[k]=Y,A.addEventListener("dispose",T)),M=Y}if(M.visible=A.visible,M.wireframe=A.wireframe,F===ln?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=r.properties.get(M);z.light=D}return M}function S(w,A,D,F,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ln)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const k=t.update(w),$=w.material;if(Array.isArray($)){const Y=k.groups;for(let W=0,tt=Y.length;W<tt;W++){const X=Y[W],ct=$[X.materialIndex];if(ct&&ct.visible){const xt=_(w,ct,F,M);w.onBeforeShadow(r,w,A,D,k,xt,X),r.renderBufferDirect(D,null,k,xt,w,X),w.onAfterShadow(r,w,A,D,k,xt,X)}}}else if($.visible){const Y=_(w,$,F,M);w.onBeforeShadow(r,w,A,D,k,Y,null),r.renderBufferDirect(D,null,k,Y,w,null),w.onAfterShadow(r,w,A,D,k,Y,null)}}const z=w.children;for(let k=0,$=z.length;k<$;k++)S(z[k],A,D,F,M)}function T(w){w.target.removeEventListener("dispose",T);for(const D in h){const F=h[D],M=w.target.uuid;M in F&&(F[M].dispose(),delete F[M])}}}const Kp={[Hs]:ks,[Vs]:$s,[Ws]:Ys,[vi]:Xs,[ks]:Hs,[$s]:Vs,[Ys]:Ws,[Xs]:vi};function qp(r){function t(){let G=!1;const mt=new le;let j=null;const Q=new le(0,0,0,0);return{setMask:function(dt){j!==dt&&!G&&(r.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){G=dt},setClear:function(dt,ft,Wt,ae,_e){_e===!0&&(dt*=ae,ft*=ae,Wt*=ae),mt.set(dt,ft,Wt,ae),Q.equals(mt)===!1&&(r.clearColor(dt,ft,Wt,ae),Q.copy(mt))},reset:function(){G=!1,j=null,Q.set(-1,0,0,0)}}}function e(){let G=!1,mt=!1,j=null,Q=null,dt=null;return{setReversed:function(ft){mt=ft},setTest:function(ft){ft?yt(r.DEPTH_TEST):gt(r.DEPTH_TEST)},setMask:function(ft){j!==ft&&!G&&(r.depthMask(ft),j=ft)},setFunc:function(ft){if(mt&&(ft=Kp[ft]),Q!==ft){switch(ft){case Hs:r.depthFunc(r.NEVER);break;case ks:r.depthFunc(r.ALWAYS);break;case Vs:r.depthFunc(r.LESS);break;case vi:r.depthFunc(r.LEQUAL);break;case Ws:r.depthFunc(r.EQUAL);break;case Xs:r.depthFunc(r.GEQUAL);break;case $s:r.depthFunc(r.GREATER);break;case Ys:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=ft}},setLocked:function(ft){G=ft},setClear:function(ft){dt!==ft&&(r.clearDepth(ft),dt=ft)},reset:function(){G=!1,j=null,Q=null,dt=null}}}function n(){let G=!1,mt=null,j=null,Q=null,dt=null,ft=null,Wt=null,ae=null,_e=null;return{setTest:function(Yt){G||(Yt?yt(r.STENCIL_TEST):gt(r.STENCIL_TEST))},setMask:function(Yt){mt!==Yt&&!G&&(r.stencilMask(Yt),mt=Yt)},setFunc:function(Yt,me,De){(j!==Yt||Q!==me||dt!==De)&&(r.stencilFunc(Yt,me,De),j=Yt,Q=me,dt=De)},setOp:function(Yt,me,De){(ft!==Yt||Wt!==me||ae!==De)&&(r.stencilOp(Yt,me,De),ft=Yt,Wt=me,ae=De)},setLocked:function(Yt){G=Yt},setClear:function(Yt){_e!==Yt&&(r.clearStencil(Yt),_e=Yt)},reset:function(){G=!1,mt=null,j=null,Q=null,dt=null,ft=null,Wt=null,ae=null,_e=null}}}const i=new t,s=new e,a=new n,o=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,c=[],d=null,p=!1,v=null,m=null,g=null,y=null,_=null,S=null,T=null,w=new jt(0,0,0),A=0,D=!1,F=null,M=null,E=null,z=null,k=null;const $=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,W=0;const tt=r.getParameter(r.VERSION);tt.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Y=W>=1):tt.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Y=W>=2);let X=null,ct={};const xt=r.getParameter(r.SCISSOR_BOX),Tt=r.getParameter(r.VIEWPORT),Kt=new le().fromArray(xt),Zt=new le().fromArray(Tt);function J(G,mt,j,Q){const dt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(G,ft),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Wt=0;Wt<j;Wt++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(mt,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(mt+Wt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return ft}const st={};st[r.TEXTURE_2D]=J(r.TEXTURE_2D,r.TEXTURE_2D,1),st[r.TEXTURE_CUBE_MAP]=J(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[r.TEXTURE_2D_ARRAY]=J(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),st[r.TEXTURE_3D]=J(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),yt(r.DEPTH_TEST),s.setFunc(vi),Vt(!1),Gt(jo),yt(r.CULL_FACE),N(bn);function yt(G){h[G]!==!0&&(r.enable(G),h[G]=!0)}function gt(G){h[G]!==!1&&(r.disable(G),h[G]=!1)}function Dt(G,mt){return f[G]!==mt?(r.bindFramebuffer(G,mt),f[G]=mt,G===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=mt),G===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ut(G,mt){let j=c,Q=!1;if(G){j=u.get(mt),j===void 0&&(j=[],u.set(mt,j));const dt=G.textures;if(j.length!==dt.length||j[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Wt=dt.length;ft<Wt;ft++)j[ft]=r.COLOR_ATTACHMENT0+ft;j.length=dt.length,Q=!0}}else j[0]!==r.BACK&&(j[0]=r.BACK,Q=!0);Q&&r.drawBuffers(j)}function zt(G){return d!==G?(r.useProgram(G),d=G,!0):!1}const kt={[Gn]:r.FUNC_ADD,[ql]:r.FUNC_SUBTRACT,[Zl]:r.FUNC_REVERSE_SUBTRACT};kt[Jl]=r.MIN,kt[Ql]=r.MAX;const Ot={[tc]:r.ZERO,[ec]:r.ONE,[nc]:r.SRC_COLOR,[zs]:r.SRC_ALPHA,[lc]:r.SRC_ALPHA_SATURATE,[oc]:r.DST_COLOR,[rc]:r.DST_ALPHA,[ic]:r.ONE_MINUS_SRC_COLOR,[Gs]:r.ONE_MINUS_SRC_ALPHA,[ac]:r.ONE_MINUS_DST_COLOR,[sc]:r.ONE_MINUS_DST_ALPHA,[cc]:r.CONSTANT_COLOR,[uc]:r.ONE_MINUS_CONSTANT_COLOR,[hc]:r.CONSTANT_ALPHA,[fc]:r.ONE_MINUS_CONSTANT_ALPHA};function N(G,mt,j,Q,dt,ft,Wt,ae,_e,Yt){if(G===bn){p===!0&&(gt(r.BLEND),p=!1);return}if(p===!1&&(yt(r.BLEND),p=!0),G!==Kl){if(G!==v||Yt!==D){if((m!==Gn||_!==Gn)&&(r.blendEquation(r.FUNC_ADD),m=Gn,_=Gn),Yt)switch(G){case di:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ko:r.blendFunc(r.ONE,r.ONE);break;case qo:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zo:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case di:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ko:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case qo:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zo:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}g=null,y=null,S=null,T=null,w.set(0,0,0),A=0,v=G,D=Yt}return}dt=dt||mt,ft=ft||j,Wt=Wt||Q,(mt!==m||dt!==_)&&(r.blendEquationSeparate(kt[mt],kt[dt]),m=mt,_=dt),(j!==g||Q!==y||ft!==S||Wt!==T)&&(r.blendFuncSeparate(Ot[j],Ot[Q],Ot[ft],Ot[Wt]),g=j,y=Q,S=ft,T=Wt),(ae.equals(w)===!1||_e!==A)&&(r.blendColor(ae.r,ae.g,ae.b,_e),w.copy(ae),A=_e),v=G,D=!1}function be(G,mt){G.side===tn?gt(r.CULL_FACE):yt(r.CULL_FACE);let j=G.side===Le;mt&&(j=!j),Vt(j),G.blending===di&&G.transparent===!1?N(bn):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),i.setMask(G.colorWrite);const Q=G.stencilWrite;a.setTest(Q),Q&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Jt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):gt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(G){F!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),F=G)}function Gt(G){G!==$l?(yt(r.CULL_FACE),G!==M&&(G===jo?r.cullFace(r.BACK):G===Yl?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):gt(r.CULL_FACE),M=G}function Ct(G){G!==E&&(Y&&r.lineWidth(G),E=G)}function Jt(G,mt,j){G?(yt(r.POLYGON_OFFSET_FILL),(z!==mt||k!==j)&&(r.polygonOffset(mt,j),z=mt,k=j)):gt(r.POLYGON_OFFSET_FILL)}function Rt(G){G?yt(r.SCISSOR_TEST):gt(r.SCISSOR_TEST)}function P(G){G===void 0&&(G=r.TEXTURE0+$-1),X!==G&&(r.activeTexture(G),X=G)}function b(G,mt,j){j===void 0&&(X===null?j=r.TEXTURE0+$-1:j=X);let Q=ct[j];Q===void 0&&(Q={type:void 0,texture:void 0},ct[j]=Q),(Q.type!==G||Q.texture!==mt)&&(X!==j&&(r.activeTexture(j),X=j),r.bindTexture(G,mt||st[G]),Q.type=G,Q.texture=mt)}function V(){const G=ct[X];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Z(){try{r.compressedTexImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{r.compressedTexImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{r.texSubImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{r.texSubImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{r.texStorage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{r.texStorage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{r.texImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{r.texImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(G){Kt.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),Kt.copy(G))}function Mt(G){Zt.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),Zt.copy(G))}function Ht(G,mt){let j=l.get(mt);j===void 0&&(j=new WeakMap,l.set(mt,j));let Q=j.get(G);Q===void 0&&(Q=r.getUniformBlockIndex(mt,G.name),j.set(G,Q))}function It(G,mt){const Q=l.get(mt).get(G);o.get(mt)!==Q&&(r.uniformBlockBinding(mt,Q,G.__bindingPointIndex),o.set(mt,Q))}function ee(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},X=null,ct={},f={},u=new WeakMap,c=[],d=null,p=!1,v=null,m=null,g=null,y=null,_=null,S=null,T=null,w=new jt(0,0,0),A=0,D=!1,F=null,M=null,E=null,z=null,k=null,Kt.set(0,0,r.canvas.width,r.canvas.height),Zt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}return{buffers:{color:i,depth:s,stencil:a},enable:yt,disable:gt,bindFramebuffer:Dt,drawBuffers:Ut,useProgram:zt,setBlending:N,setMaterial:be,setFlipSided:Vt,setCullFace:Gt,setLineWidth:Ct,setPolygonOffset:Jt,setScissorTest:Rt,activeTexture:P,bindTexture:b,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:it,texImage2D:pt,texImage3D:Pt,updateUBOMapping:Ht,uniformBlockBinding:It,texStorage2D:$t,texStorage3D:rt,texSubImage2D:q,texSubImage3D:St,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Lt,viewport:Mt,reset:ee}}function Va(r,t,e,n){const i=Zp(n);switch(e){case ul:return r*t;case fl:return r*t;case dl:return r*t*2;case pl:return r*t/i.components*i.byteLength;case Uo:return r*t/i.components*i.byteLength;case ml:return r*t*2/i.components*i.byteLength;case Do:return r*t*2/i.components*i.byteLength;case hl:return r*t*3/i.components*i.byteLength;case Ke:return r*t*4/i.components*i.byteLength;case Io:return r*t*4/i.components*i.byteLength;case Lr:case Ur:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Ir:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qs:case eo:return Math.max(r,16)*Math.max(t,8)/4;case Js:case to:return Math.max(r,8)*Math.max(t,8)/2;case no:case io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ro:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ao:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case lo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case co:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case uo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ho:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case fo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case po:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case mo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case go:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case vo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case xo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Fr:case Mo:case yo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case gl:case So:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Eo:case bo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(r){switch(r){case dn:case al:return{byteLength:1,components:1};case Ki:case ll:case Ji:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case Wn:case Co:case hn:return{byteLength:4,components:1};case cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Jp(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Et,f=new WeakMap;let u;const c=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,b){return d?new OffscreenCanvas(P,b):kr("canvas")}function v(P,b,V){let Z=1;const it=Rt(P);if((it.width>V||it.height>V)&&(Z=V/Math.max(it.width,it.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(Z*it.width),St=Math.floor(Z*it.height);u===void 0&&(u=p(q,St));const ut=b?p(q,St):u;return ut.width=q,ut.height=St,ut.getContext("2d").drawImage(P,0,0,q,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+q+"x"+St+")."),ut}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function m(P){return P.generateMipmaps&&P.minFilter!==Ve&&P.minFilter!==je}function g(P){r.generateMipmap(P)}function y(P,b,V,Z,it=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=b;if(b===r.RED&&(V===r.FLOAT&&(q=r.R32F),V===r.HALF_FLOAT&&(q=r.R16F),V===r.UNSIGNED_BYTE&&(q=r.R8)),b===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.R8UI),V===r.UNSIGNED_SHORT&&(q=r.R16UI),V===r.UNSIGNED_INT&&(q=r.R32UI),V===r.BYTE&&(q=r.R8I),V===r.SHORT&&(q=r.R16I),V===r.INT&&(q=r.R32I)),b===r.RG&&(V===r.FLOAT&&(q=r.RG32F),V===r.HALF_FLOAT&&(q=r.RG16F),V===r.UNSIGNED_BYTE&&(q=r.RG8)),b===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RG8UI),V===r.UNSIGNED_SHORT&&(q=r.RG16UI),V===r.UNSIGNED_INT&&(q=r.RG32UI),V===r.BYTE&&(q=r.RG8I),V===r.SHORT&&(q=r.RG16I),V===r.INT&&(q=r.RG32I)),b===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(q=r.RGB16UI),V===r.UNSIGNED_INT&&(q=r.RGB32UI),V===r.BYTE&&(q=r.RGB8I),V===r.SHORT&&(q=r.RGB16I),V===r.INT&&(q=r.RGB32I)),b===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),V===r.UNSIGNED_INT&&(q=r.RGBA32UI),V===r.BYTE&&(q=r.RGBA8I),V===r.SHORT&&(q=r.RGBA16I),V===r.INT&&(q=r.RGBA32I)),b===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),b===r.RGBA){const St=it?Br:te.getTransfer(Z);V===r.FLOAT&&(q=r.RGBA32F),V===r.HALF_FLOAT&&(q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(q=St===se?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(P,b){let V;return P?b===null||b===Wn||b===Mi?V=r.DEPTH24_STENCIL8:b===hn?V=r.DEPTH32F_STENCIL8:b===Ki&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wn||b===Mi?V=r.DEPTH_COMPONENT24:b===hn?V=r.DEPTH_COMPONENT32F:b===Ki&&(V=r.DEPTH_COMPONENT16),V}function S(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ve&&P.minFilter!==je?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function T(P){const b=P.target;b.removeEventListener("dispose",T),A(b),b.isVideoTexture&&f.delete(b)}function w(P){const b=P.target;b.removeEventListener("dispose",w),F(b)}function A(P){const b=n.get(P);if(b.__webglInit===void 0)return;const V=P.source,Z=c.get(V);if(Z){const it=Z[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&D(P),Object.keys(Z).length===0&&c.delete(V)}n.remove(P)}function D(P){const b=n.get(P);r.deleteTexture(b.__webglTexture);const V=P.source,Z=c.get(V);delete Z[b.__cacheKey],a.memory.textures--}function F(P){const b=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let it=0;it<b.__webglFramebuffer[Z].length;it++)r.deleteFramebuffer(b.__webglFramebuffer[Z][it]);else r.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)r.deleteFramebuffer(b.__webglFramebuffer[Z]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=P.textures;for(let Z=0,it=V.length;Z<it;Z++){const q=n.get(V[Z]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(P)}let M=0;function E(){M=0}function z(){const P=M;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),M+=1,P}function k(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function $(P,b){const V=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(V,P,b);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+b)}function Y(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Zt(V,P,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+b)}function W(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Zt(V,P,b);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+b)}function tt(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){J(V,P,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+b)}const X={[qs]:r.REPEAT,[kn]:r.CLAMP_TO_EDGE,[Zs]:r.MIRRORED_REPEAT},ct={[Ve]:r.NEAREST,[Sc]:r.NEAREST_MIPMAP_NEAREST,[tr]:r.NEAREST_MIPMAP_LINEAR,[je]:r.LINEAR,[ts]:r.LINEAR_MIPMAP_NEAREST,[Vn]:r.LINEAR_MIPMAP_LINEAR},xt={[Ac]:r.NEVER,[Uc]:r.ALWAYS,[wc]:r.LESS,[_l]:r.LEQUAL,[Rc]:r.EQUAL,[Lc]:r.GEQUAL,[Cc]:r.GREATER,[Pc]:r.NOTEQUAL};function Tt(P,b){if(b.type===hn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===je||b.magFilter===ts||b.magFilter===tr||b.magFilter===Vn||b.minFilter===je||b.minFilter===ts||b.minFilter===tr||b.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,X[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,X[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,X[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ct[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ct[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,xt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ve||b.minFilter!==tr&&b.minFilter!==Vn||b.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Kt(P,b){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",T));const Z=b.source;let it=c.get(Z);it===void 0&&(it={},c.set(Z,it));const q=k(b);if(q!==P.__cacheKey){it[q]===void 0&&(it[q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[q].usedTimes++;const St=it[P.__cacheKey];St!==void 0&&(it[P.__cacheKey].usedTimes--,St.usedTimes===0&&D(b)),P.__cacheKey=q,P.__webglTexture=it[q].texture}return V}function Zt(P,b,V){let Z=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=r.TEXTURE_3D);const it=Kt(P,b),q=b.source;e.bindTexture(Z,P.__webglTexture,r.TEXTURE0+V);const St=n.get(q);if(q.version!==St.__version||it===!0){e.activeTexture(r.TEXTURE0+V);const ut=te.getPrimaries(te.workingColorSpace),_t=b.colorSpace===Sn?null:te.getPrimaries(b.colorSpace),$t=b.colorSpace===Sn||ut===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let rt=v(b.image,!1,i.maxTextureSize);rt=Jt(b,rt);const pt=s.convert(b.format,b.colorSpace),Pt=s.convert(b.type);let Lt=y(b.internalFormat,pt,Pt,b.colorSpace,b.isVideoTexture);Tt(Z,b);let Mt;const Ht=b.mipmaps,It=b.isVideoTexture!==!0,ee=St.__version===void 0||it===!0,G=q.dataReady,mt=S(b,rt);if(b.isDepthTexture)Lt=_(b.format===yi,b.type),ee&&(It?e.texStorage2D(r.TEXTURE_2D,1,Lt,rt.width,rt.height):e.texImage2D(r.TEXTURE_2D,0,Lt,rt.width,rt.height,0,pt,Pt,null));else if(b.isDataTexture)if(Ht.length>0){It&&ee&&e.texStorage2D(r.TEXTURE_2D,mt,Lt,Ht[0].width,Ht[0].height);for(let j=0,Q=Ht.length;j<Q;j++)Mt=Ht[j],It?G&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,Mt.width,Mt.height,pt,Pt,Mt.data):e.texImage2D(r.TEXTURE_2D,j,Lt,Mt.width,Mt.height,0,pt,Pt,Mt.data);b.generateMipmaps=!1}else It?(ee&&e.texStorage2D(r.TEXTURE_2D,mt,Lt,rt.width,rt.height),G&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,rt.width,rt.height,pt,Pt,rt.data)):e.texImage2D(r.TEXTURE_2D,0,Lt,rt.width,rt.height,0,pt,Pt,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){It&&ee&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Lt,Ht[0].width,Ht[0].height,rt.depth);for(let j=0,Q=Ht.length;j<Q;j++)if(Mt=Ht[j],b.format!==Ke)if(pt!==null)if(It){if(G)if(b.layerUpdates.size>0){const dt=Va(Mt.width,Mt.height,b.format,b.type);for(const ft of b.layerUpdates){const Wt=Mt.data.subarray(ft*dt/Mt.data.BYTES_PER_ELEMENT,(ft+1)*dt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,ft,Mt.width,Mt.height,1,pt,Wt,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,Mt.width,Mt.height,rt.depth,pt,Mt.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,j,Lt,Mt.width,Mt.height,rt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?G&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,Mt.width,Mt.height,rt.depth,pt,Pt,Mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,j,Lt,Mt.width,Mt.height,rt.depth,0,pt,Pt,Mt.data)}else{It&&ee&&e.texStorage2D(r.TEXTURE_2D,mt,Lt,Ht[0].width,Ht[0].height);for(let j=0,Q=Ht.length;j<Q;j++)Mt=Ht[j],b.format!==Ke?pt!==null?It?G&&e.compressedTexSubImage2D(r.TEXTURE_2D,j,0,0,Mt.width,Mt.height,pt,Mt.data):e.compressedTexImage2D(r.TEXTURE_2D,j,Lt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?G&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,Mt.width,Mt.height,pt,Pt,Mt.data):e.texImage2D(r.TEXTURE_2D,j,Lt,Mt.width,Mt.height,0,pt,Pt,Mt.data)}else if(b.isDataArrayTexture)if(It){if(ee&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Lt,rt.width,rt.height,rt.depth),G)if(b.layerUpdates.size>0){const j=Va(rt.width,rt.height,b.format,b.type);for(const Q of b.layerUpdates){const dt=rt.data.subarray(Q*j/rt.data.BYTES_PER_ELEMENT,(Q+1)*j/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,pt,Pt,dt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,Pt,rt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Lt,rt.width,rt.height,rt.depth,0,pt,Pt,rt.data);else if(b.isData3DTexture)It?(ee&&e.texStorage3D(r.TEXTURE_3D,mt,Lt,rt.width,rt.height,rt.depth),G&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,Pt,rt.data)):e.texImage3D(r.TEXTURE_3D,0,Lt,rt.width,rt.height,rt.depth,0,pt,Pt,rt.data);else if(b.isFramebufferTexture){if(ee)if(It)e.texStorage2D(r.TEXTURE_2D,mt,Lt,rt.width,rt.height);else{let j=rt.width,Q=rt.height;for(let dt=0;dt<mt;dt++)e.texImage2D(r.TEXTURE_2D,dt,Lt,j,Q,0,pt,Pt,null),j>>=1,Q>>=1}}else if(Ht.length>0){if(It&&ee){const j=Rt(Ht[0]);e.texStorage2D(r.TEXTURE_2D,mt,Lt,j.width,j.height)}for(let j=0,Q=Ht.length;j<Q;j++)Mt=Ht[j],It?G&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,pt,Pt,Mt):e.texImage2D(r.TEXTURE_2D,j,Lt,pt,Pt,Mt);b.generateMipmaps=!1}else if(It){if(ee){const j=Rt(rt);e.texStorage2D(r.TEXTURE_2D,mt,Lt,j.width,j.height)}G&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt,Pt,rt)}else e.texImage2D(r.TEXTURE_2D,0,Lt,pt,Pt,rt);m(b)&&g(Z),St.__version=q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function J(P,b,V){if(b.image.length!==6)return;const Z=Kt(P,b),it=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+V);const q=n.get(it);if(it.version!==q.__version||Z===!0){e.activeTexture(r.TEXTURE0+V);const St=te.getPrimaries(te.workingColorSpace),ut=b.colorSpace===Sn?null:te.getPrimaries(b.colorSpace),_t=b.colorSpace===Sn||St===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const $t=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let Q=0;Q<6;Q++)!$t&&!rt?pt[Q]=v(b.image[Q],!0,i.maxCubemapSize):pt[Q]=rt?b.image[Q].image:b.image[Q],pt[Q]=Jt(b,pt[Q]);const Pt=pt[0],Lt=s.convert(b.format,b.colorSpace),Mt=s.convert(b.type),Ht=y(b.internalFormat,Lt,Mt,b.colorSpace),It=b.isVideoTexture!==!0,ee=q.__version===void 0||Z===!0,G=it.dataReady;let mt=S(b,Pt);Tt(r.TEXTURE_CUBE_MAP,b);let j;if($t){It&&ee&&e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Ht,Pt.width,Pt.height);for(let Q=0;Q<6;Q++){j=pt[Q].mipmaps;for(let dt=0;dt<j.length;dt++){const ft=j[dt];b.format!==Ke?Lt!==null?It?G&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,ft.width,ft.height,Lt,ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,Ht,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,ft.width,ft.height,Lt,Mt,ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,Ht,ft.width,ft.height,0,Lt,Mt,ft.data)}}}else{if(j=b.mipmaps,It&&ee){j.length>0&&mt++;const Q=Rt(pt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Ht,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){It?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,pt[Q].width,pt[Q].height,Lt,Mt,pt[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ht,pt[Q].width,pt[Q].height,0,Lt,Mt,pt[Q].data);for(let dt=0;dt<j.length;dt++){const Wt=j[dt].image[Q].image;It?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,Wt.width,Wt.height,Lt,Mt,Wt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,Ht,Wt.width,Wt.height,0,Lt,Mt,Wt.data)}}else{It?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Lt,Mt,pt[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ht,Lt,Mt,pt[Q]);for(let dt=0;dt<j.length;dt++){const ft=j[dt];It?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,Lt,Mt,ft.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,Ht,Lt,Mt,ft.image[Q])}}}m(b)&&g(r.TEXTURE_CUBE_MAP),q.__version=it.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function st(P,b,V,Z,it,q){const St=s.convert(V.format,V.colorSpace),ut=s.convert(V.type),_t=y(V.internalFormat,St,ut,V.colorSpace);if(!n.get(b).__hasExternalTextures){const rt=Math.max(1,b.width>>q),pt=Math.max(1,b.height>>q);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,q,_t,rt,pt,b.depth,0,St,ut,null):e.texImage2D(it,q,_t,rt,pt,0,St,ut,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),Gt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,it,n.get(V).__webglTexture,0,Vt(b)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,it,n.get(V).__webglTexture,q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function yt(P,b,V){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){const Z=b.depthTexture,it=Z&&Z.isDepthTexture?Z.type:null,q=_(b.stencilBuffer,it),St=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=Vt(b);Gt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,q,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,q,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,q,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,P)}else{const Z=b.textures;for(let it=0;it<Z.length;it++){const q=Z[it],St=s.convert(q.format,q.colorSpace),ut=s.convert(q.type),_t=y(q.internalFormat,St,ut,q.colorSpace),$t=Vt(b);V&&Gt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,_t,b.width,b.height):Gt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$t,_t,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,_t,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function gt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);const Z=n.get(b.depthTexture).__webglTexture,it=Vt(b);if(b.depthTexture.format===pi)Gt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0,it):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0);else if(b.depthTexture.format===yi)Gt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0,it):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Dt(P){const b=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",it)};Z.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=Z}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");gt(b.__webglFramebuffer,P)}else if(V){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=r.createRenderbuffer(),yt(b.__webglDepthbuffer[Z],P,!1);else{const it=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,q)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),yt(b.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,it),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,it)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ut(P,b,V){const Z=n.get(P);b!==void 0&&st(Z.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Dt(P)}function zt(P){const b=P.texture,V=n.get(P),Z=n.get(b);P.addEventListener("dispose",w);const it=P.textures,q=P.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=b.version,a.memory.textures++),q){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let _t=0;_t<b.mipmaps.length;_t++)V.__webglFramebuffer[ut][_t]=r.createFramebuffer()}else V.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)V.__webglFramebuffer[ut]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(St)for(let ut=0,_t=it.length;ut<_t;ut++){const $t=n.get(it[ut]);$t.__webglTexture===void 0&&($t.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&Gt(P)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const _t=it[ut];V.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);const $t=s.convert(_t.format,_t.colorSpace),rt=s.convert(_t.type),pt=y(_t.internalFormat,$t,rt,_t.colorSpace,P.isXRRenderTarget===!0),Pt=Vt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Pt,pt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),yt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),Tt(r.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)st(V.__webglFramebuffer[ut][_t],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else st(V.__webglFramebuffer[ut],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(b)&&g(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ut=0,_t=it.length;ut<_t;ut++){const $t=it[ut],rt=n.get($t);e.bindTexture(r.TEXTURE_2D,rt.__webglTexture),Tt(r.TEXTURE_2D,$t),st(V.__webglFramebuffer,P,$t,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,0),m($t)&&g(r.TEXTURE_2D)}e.unbindTexture()}else{let ut=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,Z.__webglTexture),Tt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)st(V.__webglFramebuffer[_t],P,b,r.COLOR_ATTACHMENT0,ut,_t);else st(V.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,ut,0);m(b)&&g(ut),e.unbindTexture()}P.depthBuffer&&Dt(P)}function kt(P){const b=P.textures;for(let V=0,Z=b.length;V<Z;V++){const it=b[V];if(m(it)){const q=P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,St=n.get(it).__webglTexture;e.bindTexture(q,St),g(q),e.unbindTexture()}}}const Ot=[],N=[];function be(P){if(P.samples>0){if(Gt(P)===!1){const b=P.textures,V=P.width,Z=P.height;let it=r.COLOR_BUFFER_BIT;const q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(P),ut=b.length>1;if(ut)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const $t=n.get(b[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$t,0)}r.blitFramebuffer(0,0,V,Z,0,0,V,Z,it,r.NEAREST),l===!0&&(Ot.length=0,N.length=0,Ot.push(r.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ot.push(q),N.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const $t=n.get(b[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,$t,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Vt(P){return Math.min(i.maxSamples,P.samples)}function Gt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(P){const b=a.render.frame;f.get(P)!==b&&(f.set(P,b),P.update())}function Jt(P,b){const V=P.colorSpace,Z=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Rn&&V!==Sn&&(te.getTransfer(V)===se?(Z!==Ke||it!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=E,this.setTexture2D=$,this.setTexture2DArray=Y,this.setTexture3D=W,this.setTextureCube=tt,this.rebindTextures=Ut,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Gt}function Qp(r,t){function e(n,i=Sn){let s;const a=te.getTransfer(i);if(n===dn)return r.UNSIGNED_BYTE;if(n===Po)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===cl)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===al)return r.BYTE;if(n===ll)return r.SHORT;if(n===Ki)return r.UNSIGNED_SHORT;if(n===Co)return r.INT;if(n===Wn)return r.UNSIGNED_INT;if(n===hn)return r.FLOAT;if(n===Ji)return r.HALF_FLOAT;if(n===ul)return r.ALPHA;if(n===hl)return r.RGB;if(n===Ke)return r.RGBA;if(n===fl)return r.LUMINANCE;if(n===dl)return r.LUMINANCE_ALPHA;if(n===pi)return r.DEPTH_COMPONENT;if(n===yi)return r.DEPTH_STENCIL;if(n===pl)return r.RED;if(n===Uo)return r.RED_INTEGER;if(n===ml)return r.RG;if(n===Do)return r.RG_INTEGER;if(n===Io)return r.RGBA_INTEGER;if(n===Lr||n===Ur||n===Dr||n===Ir)if(a===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Lr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Lr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Js||n===Qs||n===to||n===eo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Js)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===ro)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===no||n===io)return a===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ro)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===so||n===oo||n===ao||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===vo||n===_o||n===xo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===so)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ho)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fr||n===Mo||n===yo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Fr)return a===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===So||n===Eo||n===bo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===So)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class tm extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class En extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const em={type:"move"};class Rs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],c=f.position.distanceTo(u.position),d=.02,p=.005;h.inputState.pinching&&c>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(em)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const nm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,im=`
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

}`;class rm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ue,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new wn({vertexShader:nm,fragmentShader:im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Kr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sm extends Yn{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,h=null,f=null,u=null,c=null,d=null,p=null;const v=new rm,m=e.getContextAttributes();let g=null,y=null;const _=[],S=[],T=new Et;let w=null;const A=new He;A.layers.enable(1),A.viewport=new le;const D=new He;D.layers.enable(2),D.viewport=new le;const F=[A,D],M=new tm;M.layers.enable(1),M.layers.enable(2);let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=_[J];return st===void 0&&(st=new Rs,_[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=_[J];return st===void 0&&(st=new Rs,_[J]=st),st.getGripSpace()},this.getHand=function(J){let st=_[J];return st===void 0&&(st=new Rs,_[J]=st),st.getHandSpace()};function k(J){const st=S.indexOf(J.inputSource);if(st===-1)return;const yt=_[st];yt!==void 0&&(yt.update(J.inputSource,J.frame,h||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",Y);for(let J=0;J<_.length;J++){const st=S[J];st!==null&&(S[J]=null,_[J].disconnect(st))}E=null,z=null,v.reset(),t.setRenderTarget(g),d=null,c=null,u=null,i=null,y=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",$),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Ke,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,yt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?yi:pi,yt=m.stencil?Mi:Wn);const Dt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};u=new XRWebGLBinding(i,e),c=u.createProjectionLayer(Dt),i.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),y=new Xn(c.textureWidth,c.textureHeight,{format:Ke,type:dn,depthTexture:new Pl(c.textureWidth,c.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(J){for(let st=0;st<J.removed.length;st++){const yt=J.removed[st],gt=S.indexOf(yt);gt>=0&&(S[gt]=null,_[gt].disconnect(yt))}for(let st=0;st<J.added.length;st++){const yt=J.added[st];let gt=S.indexOf(yt);if(gt===-1){for(let Ut=0;Ut<_.length;Ut++)if(Ut>=S.length){S.push(yt),gt=Ut;break}else if(S[Ut]===null){S[Ut]=yt,gt=Ut;break}if(gt===-1)break}const Dt=_[gt];Dt&&Dt.connect(yt)}}const W=new R,tt=new R;function X(J,st,yt){W.setFromMatrixPosition(st.matrixWorld),tt.setFromMatrixPosition(yt.matrixWorld);const gt=W.distanceTo(tt),Dt=st.projectionMatrix.elements,Ut=yt.projectionMatrix.elements,zt=Dt[14]/(Dt[10]-1),kt=Dt[14]/(Dt[10]+1),Ot=(Dt[9]+1)/Dt[5],N=(Dt[9]-1)/Dt[5],be=(Dt[8]-1)/Dt[0],Vt=(Ut[8]+1)/Ut[0],Gt=zt*be,Ct=zt*Vt,Jt=gt/(-be+Vt),Rt=Jt*-be;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Rt),J.translateZ(Jt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Dt[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const P=zt+Jt,b=kt+Jt,V=Gt-Rt,Z=Ct+(gt-Rt),it=Ot*kt/b*P,q=N*kt/b*P;J.projectionMatrix.makePerspective(V,Z,it,q,P,b),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ct(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let st=J.near,yt=J.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),M.near=D.near=A.near=st,M.far=D.far=A.far=yt,(E!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,z=M.far);const gt=J.parent,Dt=M.cameras;ct(M,gt);for(let Ut=0;Ut<Dt.length;Ut++)ct(Dt[Ut],gt);Dt.length===2?X(M,A,D):M.projectionMatrix.copy(A.projectionMatrix),xt(J,M,gt)};function xt(J,st,yt){yt===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qi*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(J){l=J,c!==null&&(c.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Tt=null;function Kt(J,st){if(f=st.getViewerPose(h||a),p=st,f!==null){const yt=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let gt=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,gt=!0);for(let Ut=0;Ut<yt.length;Ut++){const zt=yt[Ut];let kt=null;if(d!==null)kt=d.getViewport(zt);else{const N=u.getViewSubImage(c,zt);kt=N.viewport,Ut===0&&(t.setRenderTargetTextures(y,N.colorTexture,c.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(y))}let Ot=F[Ut];Ot===void 0&&(Ot=new He,Ot.layers.enable(Ut),Ot.viewport=new le,F[Ut]=Ot),Ot.matrix.fromArray(zt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(zt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(kt.x,kt.y,kt.width,kt.height),Ut===0&&(M.matrix.copy(Ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),gt===!0&&M.cameras.push(Ot)}const Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Ut=u.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,i.renderState)}}for(let yt=0;yt<_.length;yt++){const gt=S[yt],Dt=_[yt];gt!==null&&Dt!==void 0&&Dt.update(gt,st,h||a)}Tt&&Tt(J,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}const Zt=new Rl;Zt.setAnimationLoop(Kt),this.setAnimationLoop=function(J){Tt=J},this.dispose=function(){}}}const Nn=new qe,om=new ie;function am(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Tl(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,_,S){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),f(m,g)):g.isMeshStandardMaterial?(s(m,g),c(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Le&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Le&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=t.get(g),_=y.envMap,S=y.envMapRotation;_&&(m.envMap.value=_,Nn.copy(S),Nn.x*=-1,Nn.y*=-1,Nn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Nn.y*=-1,Nn.z*=-1),m.envMapRotation.value.setFromMatrix4(om.makeRotationFromEuler(Nn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function c(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Le&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function lm(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const S=_.program;n.uniformBlockBinding(y,S)}function h(y,_){let S=i[y.id];S===void 0&&(p(y),S=f(y),i[y.id]=S,y.addEventListener("dispose",m));const T=_.program;n.updateUBOMapping(y,T);const w=t.render.frame;s[y.id]!==w&&(c(y),s[y.id]=w)}function f(y){const _=u();y.__bindingPointIndex=_;const S=r.createBuffer(),T=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,T,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,S),S}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(y){const _=i[y.id],S=y.uniforms,T=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let w=0,A=S.length;w<A;w++){const D=Array.isArray(S[w])?S[w]:[S[w]];for(let F=0,M=D.length;F<M;F++){const E=D[F];if(d(E,w,F,T)===!0){const z=E.__offset,k=Array.isArray(E.value)?E.value:[E.value];let $=0;for(let Y=0;Y<k.length;Y++){const W=k[Y],tt=v(W);typeof W=="number"||typeof W=="boolean"?(E.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,z+$,E.__data)):W.isMatrix3?(E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0):(W.toArray(E.__data,$),$+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,_,S,T){const w=y.value,A=_+"_"+S;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const D=T[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return T[A]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function p(y){const _=y.uniforms;let S=0;const T=16;for(let A=0,D=_.length;A<D;A++){const F=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,E=F.length;M<E;M++){const z=F[M],k=Array.isArray(z.value)?z.value:[z.value];for(let $=0,Y=k.length;$<Y;$++){const W=k[$],tt=v(W),X=S%T,ct=X%tt.boundary,xt=X+ct;S+=ct,xt!==0&&T-xt<tt.storage&&(S+=T-xt),z.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=tt.storage}}}const w=S%T;return w>0&&(S+=T-w),y.__size=S,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const S=a.indexOf(_.__bindingPointIndex);a.splice(S,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function g(){for(const y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:h,dispose:g}}class cm{constructor(t={}){const{canvas:e=Kc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=a;const d=new Uint32Array(4),p=new Int32Array(4);let v=null,m=null;const g=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Tn,this.toneMappingExposure=1;const _=this;let S=!1,T=0,w=0,A=null,D=-1,F=null;const M=new le,E=new le;let z=null;const k=new jt(0);let $=0,Y=e.width,W=e.height,tt=1,X=null,ct=null;const xt=new le(0,0,Y,W),Tt=new le(0,0,Y,W);let Kt=!1;const Zt=new zo;let J=!1,st=!1;const yt=new ie,gt=new ie,Dt=new R,Ut=new le,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function Ot(){return A===null?tt:1}let N=n;function be(x,C){return e.getContext(x,C)}try{const x={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ro}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),N===null){const C="webgl2";if(N=be(C,x),N===null)throw be(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Vt,Gt,Ct,Jt,Rt,P,b,V,Z,it,q,St,ut,_t,$t,rt,pt,Pt,Lt,Mt,Ht,It,ee,G;function mt(){Vt=new pd(N),Vt.init(),It=new Qp(N,Vt),Gt=new ld(N,Vt,t,It),Ct=new qp(N),Gt.reverseDepthBuffer&&Ct.buffers.depth.setReversed(!0),Jt=new vd(N),Rt=new Fp,P=new Jp(N,Vt,Ct,Rt,Gt,It,Jt),b=new ud(_),V=new dd(_),Z=new Eu(N),ee=new od(N,Z),it=new md(N,Z,Jt,ee),q=new xd(N,it,Z,Jt),Lt=new _d(N,Gt,P),rt=new cd(Rt),St=new Ip(_,b,V,Vt,Gt,ee,rt),ut=new am(_,Rt),_t=new Np,$t=new Vp(Vt),Pt=new sd(_,b,V,Ct,q,c,l),pt=new jp(_,q,Gt),G=new lm(N,Jt,Gt,Ct),Mt=new ad(N,Vt,Jt),Ht=new gd(N,Vt,Jt),Jt.programs=St.programs,_.capabilities=Gt,_.extensions=Vt,_.properties=Rt,_.renderLists=_t,_.shadowMap=pt,_.state=Ct,_.info=Jt}mt();const j=new sm(_,N);this.xr=j,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const x=Vt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Vt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(x){x!==void 0&&(tt=x,this.setSize(Y,W,!1))},this.getSize=function(x){return x.set(Y,W)},this.setSize=function(x,C,L=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=x,W=C,e.width=Math.floor(x*tt),e.height=Math.floor(C*tt),L===!0&&(e.style.width=x+"px",e.style.height=C+"px"),this.setViewport(0,0,x,C)},this.getDrawingBufferSize=function(x){return x.set(Y*tt,W*tt).floor()},this.setDrawingBufferSize=function(x,C,L){Y=x,W=C,tt=L,e.width=Math.floor(x*L),e.height=Math.floor(C*L),this.setViewport(0,0,x,C)},this.getCurrentViewport=function(x){return x.copy(M)},this.getViewport=function(x){return x.copy(xt)},this.setViewport=function(x,C,L,O){x.isVector4?xt.set(x.x,x.y,x.z,x.w):xt.set(x,C,L,O),Ct.viewport(M.copy(xt).multiplyScalar(tt).round())},this.getScissor=function(x){return x.copy(Tt)},this.setScissor=function(x,C,L,O){x.isVector4?Tt.set(x.x,x.y,x.z,x.w):Tt.set(x,C,L,O),Ct.scissor(E.copy(Tt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(x){Ct.setScissorTest(Kt=x)},this.setOpaqueSort=function(x){X=x},this.setTransparentSort=function(x){ct=x},this.getClearColor=function(x){return x.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(x=!0,C=!0,L=!0){let O=0;if(x){let U=!1;if(A!==null){const K=A.texture.format;U=K===Io||K===Do||K===Uo}if(U){const K=A.texture.type,et=K===dn||K===Wn||K===Ki||K===Mi||K===Po||K===Lo,lt=Pt.getClearColor(),ot=Pt.getClearAlpha(),vt=lt.r,bt=lt.g,at=lt.b;et?(d[0]=vt,d[1]=bt,d[2]=at,d[3]=ot,N.clearBufferuiv(N.COLOR,0,d)):(p[0]=vt,p[1]=bt,p[2]=at,p[3]=ot,N.clearBufferiv(N.COLOR,0,p))}else O|=N.COLOR_BUFFER_BIT}C&&(O|=N.DEPTH_BUFFER_BIT,N.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),L&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),$t.dispose(),Rt.dispose(),b.dispose(),V.dispose(),q.dispose(),ee.dispose(),G.dispose(),St.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ri),j.removeEventListener("sessionend",Ci),Ze.stop()};function Q(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const x=Jt.autoReset,C=pt.enabled,L=pt.autoUpdate,O=pt.needsUpdate,U=pt.type;mt(),Jt.autoReset=x,pt.enabled=C,pt.autoUpdate=L,pt.needsUpdate=O,pt.type=U}function ft(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Wt(x){const C=x.target;C.removeEventListener("dispose",Wt),ae(C)}function ae(x){_e(x),Rt.remove(x)}function _e(x){const C=Rt.get(x).programs;C!==void 0&&(C.forEach(function(L){St.releaseProgram(L)}),x.isShaderMaterial&&St.releaseShaderCache(x))}this.renderBufferDirect=function(x,C,L,O,U,K){C===null&&(C=zt);const et=U.isMesh&&U.matrixWorld.determinant()<0,lt=B(x,C,L,O,U);Ct.setMaterial(O,et);let ot=L.index,vt=1;if(O.wireframe===!0){if(ot=it.getWireframeAttribute(L),ot===void 0)return;vt=2}const bt=L.drawRange,at=L.attributes.position;let Nt=bt.start*vt,ne=(bt.start+bt.count)*vt;K!==null&&(Nt=Math.max(Nt,K.start*vt),ne=Math.min(ne,(K.start+K.count)*vt)),ot!==null?(Nt=Math.max(Nt,0),ne=Math.min(ne,ot.count)):at!=null&&(Nt=Math.max(Nt,0),ne=Math.min(ne,at.count));const oe=ne-Nt;if(oe<0||oe===1/0)return;ee.setup(U,O,lt,L,ot);let Te,Xt=Mt;if(ot!==null&&(Te=Z.get(ot),Xt=Ht,Xt.setIndex(Te)),U.isMesh)O.wireframe===!0?(Ct.setLineWidth(O.wireframeLinewidth*Ot()),Xt.setMode(N.LINES)):Xt.setMode(N.TRIANGLES);else if(U.isLine){let At=O.linewidth;At===void 0&&(At=1),Ct.setLineWidth(At*Ot()),U.isLineSegments?Xt.setMode(N.LINES):U.isLineLoop?Xt.setMode(N.LINE_LOOP):Xt.setMode(N.LINE_STRIP)}else U.isPoints?Xt.setMode(N.POINTS):U.isSprite&&Xt.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Xt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const At=U._multiDrawStarts,ue=U._multiDrawCounts,qt=U._multiDrawCount,Ae=ot?Z.get(ot).bytesPerElement:1,Ie=Rt.get(O).currentProgram.getUniforms();for(let he=0;he<qt;he++)Ie.setValue(N,"_gl_DrawID",he),Xt.render(At[he]/Ae,ue[he])}else if(U.isInstancedMesh)Xt.renderInstances(Nt,oe,U.count);else if(L.isInstancedBufferGeometry){const At=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,ue=Math.min(L.instanceCount,At);Xt.renderInstances(Nt,oe,ue)}else Xt.render(Nt,oe)};function Yt(x,C,L){x.transparent===!0&&x.side===tn&&x.forceSinglePass===!1?(x.side=Le,x.needsUpdate=!0,jn(x,C,L),x.side=An,x.needsUpdate=!0,jn(x,C,L),x.side=tn):jn(x,C,L)}this.compile=function(x,C,L=null){L===null&&(L=x),m=$t.get(L),m.init(C),y.push(m),L.traverseVisible(function(U){U.isLight&&U.layers.test(C.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),x!==L&&x.traverseVisible(function(U){U.isLight&&U.layers.test(C.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();const O=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const K=U.material;if(K)if(Array.isArray(K))for(let et=0;et<K.length;et++){const lt=K[et];Yt(lt,L,U),O.add(lt)}else Yt(K,L,U),O.add(K)}),y.pop(),m=null,O},this.compileAsync=function(x,C,L=null){const O=this.compile(x,C,L);return new Promise(U=>{function K(){if(O.forEach(function(et){Rt.get(et).currentProgram.isReady()&&O.delete(et)}),O.size===0){U(x);return}setTimeout(K,10)}Vt.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let me=null;function De(x){me&&me(x)}function Ri(){Ze.stop()}function Ci(){Ze.start()}const Ze=new Rl;Ze.setAnimationLoop(De),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(x){me=x,j.setAnimationLoop(x),x===null?Ze.stop():Ze.start()},j.addEventListener("sessionstart",Ri),j.addEventListener("sessionend",Ci),this.render=function(x,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(C),C=j.getCamera()),x.isScene===!0&&x.onBeforeRender(_,x,C,A),m=$t.get(x,y.length),m.init(C),y.push(m),gt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),Zt.setFromProjectionMatrix(gt),st=this.localClippingEnabled,J=rt.init(this.clippingPlanes,st),v=_t.get(x,g.length),v.init(),g.push(v),j.enabled===!0&&j.isPresenting===!0){const K=_.xr.getDepthSensingMesh();K!==null&&Pi(K,C,-1/0,_.sortObjects)}Pi(x,C,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(X,ct),kt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,kt&&Pt.addToRenderList(v,x),this.info.render.frame++,J===!0&&rt.beginShadows();const L=m.state.shadowsArray;pt.render(L,x,C),J===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=v.opaque,U=v.transmissive;if(m.setupLights(),C.isArrayCamera){const K=C.cameras;if(U.length>0)for(let et=0,lt=K.length;et<lt;et++){const ot=K[et];Ui(O,U,x,ot)}kt&&Pt.render(x);for(let et=0,lt=K.length;et<lt;et++){const ot=K[et];Li(v,x,ot,ot.viewport)}}else U.length>0&&Ui(O,U,x,C),kt&&Pt.render(x),Li(v,x,C);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),x.isScene===!0&&x.onAfterRender(_,x,C),ee.resetDefaultState(),D=-1,F=null,y.pop(),y.length>0?(m=y[y.length-1],J===!0&&rt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function Pi(x,C,L,O){if(x.visible===!1)return;if(x.layers.test(C.layers)){if(x.isGroup)L=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(C);else if(x.isLight)m.pushLight(x),x.castShadow&&m.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Zt.intersectsSprite(x)){O&&Ut.setFromMatrixPosition(x.matrixWorld).applyMatrix4(gt);const et=q.update(x),lt=x.material;lt.visible&&v.push(x,et,lt,L,Ut.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Zt.intersectsObject(x))){const et=q.update(x),lt=x.material;if(O&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ut.copy(x.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),Ut.copy(et.boundingSphere.center)),Ut.applyMatrix4(x.matrixWorld).applyMatrix4(gt)),Array.isArray(lt)){const ot=et.groups;for(let vt=0,bt=ot.length;vt<bt;vt++){const at=ot[vt],Nt=lt[at.materialIndex];Nt&&Nt.visible&&v.push(x,et,Nt,L,Ut.z,at)}}else lt.visible&&v.push(x,et,lt,L,Ut.z,null)}}const K=x.children;for(let et=0,lt=K.length;et<lt;et++)Pi(K[et],C,L,O)}function Li(x,C,L,O){const U=x.opaque,K=x.transmissive,et=x.transparent;m.setupLightsView(L),J===!0&&rt.setGlobalState(_.clippingPlanes,L),O&&Ct.viewport(M.copy(O)),U.length>0&&Cn(U,C,L),K.length>0&&Cn(K,C,L),et.length>0&&Cn(et,C,L),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Ui(x,C,L,O){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[O.id]===void 0&&(m.state.transmissionRenderTarget[O.id]=new Xn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Ji:dn,minFilter:Vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const K=m.state.transmissionRenderTarget[O.id],et=O.viewport||M;K.setSize(et.z,et.w);const lt=_.getRenderTarget();_.setRenderTarget(K),_.getClearColor(k),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),kt&&Pt.render(L);const ot=_.toneMapping;_.toneMapping=Tn;const vt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),m.setupLightsView(O),J===!0&&rt.setGlobalState(_.clippingPlanes,O),Cn(x,L,O),P.updateMultisampleRenderTarget(K),P.updateRenderTargetMipmap(K),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let at=0,Nt=C.length;at<Nt;at++){const ne=C[at],oe=ne.object,Te=ne.geometry,Xt=ne.material,At=ne.group;if(Xt.side===tn&&oe.layers.test(O.layers)){const ue=Xt.side;Xt.side=Le,Xt.needsUpdate=!0,Di(oe,L,O,Te,Xt,At),Xt.side=ue,Xt.needsUpdate=!0,bt=!0}}bt===!0&&(P.updateMultisampleRenderTarget(K),P.updateRenderTargetMipmap(K))}_.setRenderTarget(lt),_.setClearColor(k,$),vt!==void 0&&(O.viewport=vt),_.toneMapping=ot}function Cn(x,C,L){const O=C.isScene===!0?C.overrideMaterial:null;for(let U=0,K=x.length;U<K;U++){const et=x[U],lt=et.object,ot=et.geometry,vt=O===null?et.material:O,bt=et.group;lt.layers.test(L.layers)&&Di(lt,C,L,ot,vt,bt)}}function Di(x,C,L,O,U,K){x.onBeforeRender(_,C,L,O,U,K),x.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(_,C,L,O,x,K),U.transparent===!0&&U.side===tn&&U.forceSinglePass===!1?(U.side=Le,U.needsUpdate=!0,_.renderBufferDirect(L,C,O,U,x,K),U.side=An,U.needsUpdate=!0,_.renderBufferDirect(L,C,O,U,x,K),U.side=tn):_.renderBufferDirect(L,C,O,U,x,K),x.onAfterRender(_,C,L,O,U,K)}function jn(x,C,L){C.isScene!==!0&&(C=zt);const O=Rt.get(x),U=m.state.lights,K=m.state.shadowsArray,et=U.state.version,lt=St.getParameters(x,U.state,K,C,L),ot=St.getProgramCacheKey(lt);let vt=O.programs;O.environment=x.isMeshStandardMaterial?C.environment:null,O.fog=C.fog,O.envMap=(x.isMeshStandardMaterial?V:b).get(x.envMap||O.environment),O.envMapRotation=O.environment!==null&&x.envMap===null?C.environmentRotation:x.envMapRotation,vt===void 0&&(x.addEventListener("dispose",Wt),vt=new Map,O.programs=vt);let bt=vt.get(ot);if(bt!==void 0){if(O.currentProgram===bt&&O.lightsStateVersion===et)return Fi(x,lt),bt}else lt.uniforms=St.getUniforms(x),x.onBeforeCompile(lt,_),bt=St.acquireProgram(lt,ot),vt.set(ot,bt),O.uniforms=lt.uniforms;const at=O.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(at.clippingPlanes=rt.uniform),Fi(x,lt),O.needsLights=H(x),O.lightsStateVersion=et,O.needsLights&&(at.ambientLightColor.value=U.state.ambient,at.lightProbe.value=U.state.probe,at.directionalLights.value=U.state.directional,at.directionalLightShadows.value=U.state.directionalShadow,at.spotLights.value=U.state.spot,at.spotLightShadows.value=U.state.spotShadow,at.rectAreaLights.value=U.state.rectArea,at.ltc_1.value=U.state.rectAreaLTC1,at.ltc_2.value=U.state.rectAreaLTC2,at.pointLights.value=U.state.point,at.pointLightShadows.value=U.state.pointShadow,at.hemisphereLights.value=U.state.hemi,at.directionalShadowMap.value=U.state.directionalShadowMap,at.directionalShadowMatrix.value=U.state.directionalShadowMatrix,at.spotShadowMap.value=U.state.spotShadowMap,at.spotLightMatrix.value=U.state.spotLightMatrix,at.spotLightMap.value=U.state.spotLightMap,at.pointShadowMap.value=U.state.pointShadowMap,at.pointShadowMatrix.value=U.state.pointShadowMatrix),O.currentProgram=bt,O.uniformsList=null,bt}function Ii(x){if(x.uniformsList===null){const C=x.currentProgram.getUniforms();x.uniformsList=Nr.seqWithValue(C.seq,x.uniforms)}return x.uniformsList}function Fi(x,C){const L=Rt.get(x);L.outputColorSpace=C.outputColorSpace,L.batching=C.batching,L.batchingColor=C.batchingColor,L.instancing=C.instancing,L.instancingColor=C.instancingColor,L.instancingMorph=C.instancingMorph,L.skinning=C.skinning,L.morphTargets=C.morphTargets,L.morphNormals=C.morphNormals,L.morphColors=C.morphColors,L.morphTargetsCount=C.morphTargetsCount,L.numClippingPlanes=C.numClippingPlanes,L.numIntersection=C.numClipIntersection,L.vertexAlphas=C.vertexAlphas,L.vertexTangents=C.vertexTangents,L.toneMapping=C.toneMapping}function B(x,C,L,O,U){C.isScene!==!0&&(C=zt),P.resetTextureUnits();const K=C.fog,et=O.isMeshStandardMaterial?C.environment:null,lt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Rn,ot=(O.isMeshStandardMaterial?V:b).get(O.envMap||et),vt=O.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,bt=!!L.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),at=!!L.morphAttributes.position,Nt=!!L.morphAttributes.normal,ne=!!L.morphAttributes.color;let oe=Tn;O.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(oe=_.toneMapping);const Te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Xt=Te!==void 0?Te.length:0,At=Rt.get(O),ue=m.state.lights;if(J===!0&&(st===!0||x!==F)){const ze=x===F&&O.id===D;rt.setState(O,x,ze)}let qt=!1;O.version===At.__version?(At.needsLights&&At.lightsStateVersion!==ue.state.version||At.outputColorSpace!==lt||U.isBatchedMesh&&At.batching===!1||!U.isBatchedMesh&&At.batching===!0||U.isBatchedMesh&&At.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&At.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&At.instancing===!1||!U.isInstancedMesh&&At.instancing===!0||U.isSkinnedMesh&&At.skinning===!1||!U.isSkinnedMesh&&At.skinning===!0||U.isInstancedMesh&&At.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&At.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&At.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&At.instancingMorph===!1&&U.morphTexture!==null||At.envMap!==ot||O.fog===!0&&At.fog!==K||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==rt.numPlanes||At.numIntersection!==rt.numIntersection)||At.vertexAlphas!==vt||At.vertexTangents!==bt||At.morphTargets!==at||At.morphNormals!==Nt||At.morphColors!==ne||At.toneMapping!==oe||At.morphTargetsCount!==Xt)&&(qt=!0):(qt=!0,At.__version=O.version);let Ae=At.currentProgram;qt===!0&&(Ae=jn(O,C,U));let Ie=!1,he=!1,Pn=!1;const re=Ae.getUniforms(),Be=At.uniforms;if(Ct.useProgram(Ae.program)&&(Ie=!0,he=!0,Pn=!0),O.id!==D&&(D=O.id,he=!0),Ie||F!==x){Gt.reverseDepthBuffer?(yt.copy(x.projectionMatrix),Zc(yt),Jc(yt),re.setValue(N,"projectionMatrix",yt)):re.setValue(N,"projectionMatrix",x.projectionMatrix),re.setValue(N,"viewMatrix",x.matrixWorldInverse);const ze=re.map.cameraPosition;ze!==void 0&&ze.setValue(N,Dt.setFromMatrixPosition(x.matrixWorld)),Gt.logarithmicDepthBuffer&&re.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&re.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),F!==x&&(F=x,he=!0,Pn=!0)}if(U.isSkinnedMesh){re.setOptional(N,U,"bindMatrix"),re.setOptional(N,U,"bindMatrixInverse");const ze=U.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),re.setValue(N,"boneTexture",ze.boneTexture,P))}U.isBatchedMesh&&(re.setOptional(N,U,"batchingTexture"),re.setValue(N,"batchingTexture",U._matricesTexture,P),re.setOptional(N,U,"batchingIdTexture"),re.setValue(N,"batchingIdTexture",U._indirectTexture,P),re.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&re.setValue(N,"batchingColorTexture",U._colorsTexture,P));const Ln=L.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Lt.update(U,L,Ae),(he||At.receiveShadow!==U.receiveShadow)&&(At.receiveShadow=U.receiveShadow,re.setValue(N,"receiveShadow",U.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Be.envMap.value=ot,Be.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&C.environment!==null&&(Be.envMapIntensity.value=C.environmentIntensity),he&&(re.setValue(N,"toneMappingExposure",_.toneMappingExposure),At.needsLights&&I(Be,Pn),K&&O.fog===!0&&ut.refreshFogUniforms(Be,K),ut.refreshMaterialUniforms(Be,O,tt,W,m.state.transmissionRenderTarget[x.id]),Nr.upload(N,Ii(At),Be,P)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Nr.upload(N,Ii(At),Be,P),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&re.setValue(N,"center",U.center),re.setValue(N,"modelViewMatrix",U.modelViewMatrix),re.setValue(N,"normalMatrix",U.normalMatrix),re.setValue(N,"modelMatrix",U.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const ze=O.uniformsGroups;for(let Qr=0,Vl=ze.length;Qr<Vl;Qr++){const Yo=ze[Qr];G.update(Yo,Ae),G.bind(Yo,Ae)}}return Ae}function I(x,C){x.ambientLightColor.needsUpdate=C,x.lightProbe.needsUpdate=C,x.directionalLights.needsUpdate=C,x.directionalLightShadows.needsUpdate=C,x.pointLights.needsUpdate=C,x.pointLightShadows.needsUpdate=C,x.spotLights.needsUpdate=C,x.spotLightShadows.needsUpdate=C,x.rectAreaLights.needsUpdate=C,x.hemisphereLights.needsUpdate=C}function H(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(x,C,L){Rt.get(x.texture).__webglTexture=C,Rt.get(x.depthTexture).__webglTexture=L;const O=Rt.get(x);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=L===void 0,O.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,C){const L=Rt.get(x);L.__webglFramebuffer=C,L.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(x,C=0,L=0){A=x,T=C,w=L;let O=!0,U=null,K=!1,et=!1;if(x){const ot=Rt.get(x);if(ot.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),O=!1;else if(ot.__webglFramebuffer===void 0)P.setupRenderTarget(x);else if(ot.__hasExternalTextures)P.rebindTextures(x,Rt.get(x.texture).__webglTexture,Rt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const at=x.depthTexture;if(ot.__boundDepthTexture!==at){if(at!==null&&Rt.has(at)&&(x.width!==at.image.width||x.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(x)}}const vt=x.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(et=!0);const bt=Rt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(bt[C])?U=bt[C][L]:U=bt[C],K=!0):x.samples>0&&P.useMultisampledRTT(x)===!1?U=Rt.get(x).__webglMultisampledFramebuffer:Array.isArray(bt)?U=bt[L]:U=bt,M.copy(x.viewport),E.copy(x.scissor),z=x.scissorTest}else M.copy(xt).multiplyScalar(tt).floor(),E.copy(Tt).multiplyScalar(tt).floor(),z=Kt;if(Ct.bindFramebuffer(N.FRAMEBUFFER,U)&&O&&Ct.drawBuffers(x,U),Ct.viewport(M),Ct.scissor(E),Ct.setScissorTest(z),K){const ot=Rt.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+C,ot.__webglTexture,L)}else if(et){const ot=Rt.get(x.texture),vt=C||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ot.__webglTexture,L||0,vt)}D=-1},this.readRenderTargetPixels=function(x,C,L,O,U,K,et){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=Rt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&et!==void 0&&(lt=lt[et]),lt){Ct.bindFramebuffer(N.FRAMEBUFFER,lt);try{const ot=x.texture,vt=ot.format,bt=ot.type;if(!Gt.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=x.width-O&&L>=0&&L<=x.height-U&&N.readPixels(C,L,O,U,It.convert(vt),It.convert(bt),K)}finally{const ot=A!==null?Rt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(x,C,L,O,U,K,et){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=Rt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&et!==void 0&&(lt=lt[et]),lt){const ot=x.texture,vt=ot.format,bt=ot.type;if(!Gt.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(C>=0&&C<=x.width-O&&L>=0&&L<=x.height-U){Ct.bindFramebuffer(N.FRAMEBUFFER,lt);const at=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.bufferData(N.PIXEL_PACK_BUFFER,K.byteLength,N.STREAM_READ),N.readPixels(C,L,O,U,It.convert(vt),It.convert(bt),0);const Nt=A!==null?Rt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Nt);const ne=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await qc(N,ne,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,K),N.deleteBuffer(at),N.deleteSync(ne),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,C=null,L=0){x.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),C=arguments[0]||null,x=arguments[1]);const O=Math.pow(2,-L),U=Math.floor(x.image.width*O),K=Math.floor(x.image.height*O),et=C!==null?C.x:0,lt=C!==null?C.y:0;P.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,L,0,0,et,lt,U,K),Ct.unbindTexture()},this.copyTextureToTexture=function(x,C,L=null,O=null,U=0){x.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,x=arguments[1],C=arguments[2],U=arguments[3]||0,L=null);let K,et,lt,ot,vt,bt;L!==null?(K=L.max.x-L.min.x,et=L.max.y-L.min.y,lt=L.min.x,ot=L.min.y):(K=x.image.width,et=x.image.height,lt=0,ot=0),O!==null?(vt=O.x,bt=O.y):(vt=0,bt=0);const at=It.convert(C.format),Nt=It.convert(C.type);P.setTexture2D(C,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,C.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,C.unpackAlignment);const ne=N.getParameter(N.UNPACK_ROW_LENGTH),oe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Te=N.getParameter(N.UNPACK_SKIP_PIXELS),Xt=N.getParameter(N.UNPACK_SKIP_ROWS),At=N.getParameter(N.UNPACK_SKIP_IMAGES),ue=x.isCompressedTexture?x.mipmaps[U]:x.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,ue.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ue.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,lt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ot),x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,vt,bt,K,et,at,Nt,ue.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,vt,bt,ue.width,ue.height,at,ue.data):N.texSubImage2D(N.TEXTURE_2D,U,vt,bt,K,et,at,Nt,ue),N.pixelStorei(N.UNPACK_ROW_LENGTH,ne),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Te),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,At),U===0&&C.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),Ct.unbindTexture()},this.copyTextureToTexture3D=function(x,C,L=null,O=null,U=0){x.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),L=arguments[0]||null,O=arguments[1]||null,x=arguments[2],C=arguments[3],U=arguments[4]||0);let K,et,lt,ot,vt,bt,at,Nt,ne;const oe=x.isCompressedTexture?x.mipmaps[U]:x.image;L!==null?(K=L.max.x-L.min.x,et=L.max.y-L.min.y,lt=L.max.z-L.min.z,ot=L.min.x,vt=L.min.y,bt=L.min.z):(K=oe.width,et=oe.height,lt=oe.depth,ot=0,vt=0,bt=0),O!==null?(at=O.x,Nt=O.y,ne=O.z):(at=0,Nt=0,ne=0);const Te=It.convert(C.format),Xt=It.convert(C.type);let At;if(C.isData3DTexture)P.setTexture3D(C,0),At=N.TEXTURE_3D;else if(C.isDataArrayTexture||C.isCompressedArrayTexture)P.setTexture2DArray(C,0),At=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,C.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,C.unpackAlignment);const ue=N.getParameter(N.UNPACK_ROW_LENGTH),qt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ae=N.getParameter(N.UNPACK_SKIP_PIXELS),Ie=N.getParameter(N.UNPACK_SKIP_ROWS),he=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,oe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ot),N.pixelStorei(N.UNPACK_SKIP_ROWS,vt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,bt),x.isDataTexture||x.isData3DTexture?N.texSubImage3D(At,U,at,Nt,ne,K,et,lt,Te,Xt,oe.data):C.isCompressedArrayTexture?N.compressedTexSubImage3D(At,U,at,Nt,ne,K,et,lt,Te,oe.data):N.texSubImage3D(At,U,at,Nt,ne,K,et,lt,Te,Xt,oe),N.pixelStorei(N.UNPACK_ROW_LENGTH,ue),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ae),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ie),N.pixelStorei(N.UNPACK_SKIP_IMAGES,he),U===0&&C.generateMipmaps&&N.generateMipmap(At),Ct.unbindTexture()},this.initRenderTarget=function(x){Rt.get(x).__webglFramebuffer===void 0&&P.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?P.setTextureCube(x,0):x.isData3DTexture?P.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?P.setTexture2DArray(x,0):P.setTexture2D(x,0),Ct.unbindTexture()},this.resetState=function(){T=0,w=0,A=null,Ct.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Fo?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===Yr?"display-p3":"srgb"}}class um extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ne extends Ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vr=new R,Wr=new R,Wa=new ie,Hi=new No,yr=new jr,Cs=new R,Xa=new R;class hm extends ve{constructor(t=new Pe,e=new Ne){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Vr.fromBufferAttribute(e,i-1),Wr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Vr.distanceTo(Wr);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(i),yr.radius+=s,t.ray.intersectsSphere(yr)===!1)return;Wa.copy(i).invert(),Hi.copy(t.ray).applyMatrix4(Wa);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,f=n.index,c=n.attributes.position;if(f!==null){const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=h){const g=f.getX(v),y=f.getX(v+1),_=Sr(this,t,Hi,l,g,y);_&&e.push(_)}if(this.isLineLoop){const v=f.getX(p-1),m=f.getX(d),g=Sr(this,t,Hi,l,v,m);g&&e.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=h){const g=Sr(this,t,Hi,l,v,v+1);g&&e.push(g)}if(this.isLineLoop){const v=Sr(this,t,Hi,l,p-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Sr(r,t,e,n,i,s){const a=r.geometry.attributes.position;if(Vr.fromBufferAttribute(a,i),Wr.fromBufferAttribute(a,s),e.distanceSqToSegment(Vr,Wr,Cs,Xa)>n)return;Cs.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Cs);if(!(l<t.near||l>t.far))return{distance:l,point:Xa.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const $a=new R,Ya=new R;class Ps extends hm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)$a.fromBufferAttribute(e,i),Ya.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$a.distanceTo(Ya);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const f=n[i],c=n[i+1]-f,d=(a-f)/c;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new Et:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,i=[],s=[],a=[],o=new R,l=new ie;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new R)}s[0]=new R,a[0]=new R;let h=Number.MAX_VALUE;const f=Math.abs(i[0].x),u=Math.abs(i[0].y),c=Math.abs(i[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),c<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(xe(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(xe(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fl extends pn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=l-this.aX,d=h-this.aY;l=c*f-d*u+this.aX,h=c*u+d*f+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fm extends Fl{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ho(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){i(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,f,u){let c=(a-s)/h-(o-s)/(h+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+u)+(l-o)/u;c*=f,d*=f,i(a,o,c,d)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const Er=new R,Ls=new Ho,Us=new Ho,Ds=new Ho;class Ao extends pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,f;this.closed||o>0?h=i[(o-1)%s]:(Er.subVectors(i[0],i[1]).add(i[0]),h=Er);const u=i[o%s],c=i[(o+1)%s];if(this.closed||o+2<s?f=i[(o+2)%s]:(Er.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=Er),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(c),d),m=Math.pow(c.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Ls.initNonuniformCatmullRom(h.x,u.x,c.x,f.x,p,v,m),Us.initNonuniformCatmullRom(h.y,u.y,c.y,f.y,p,v,m),Ds.initNonuniformCatmullRom(h.z,u.z,c.z,f.z,p,v,m)}else this.curveType==="catmullrom"&&(Ls.initCatmullRom(h.x,u.x,c.x,f.x,this.tension),Us.initCatmullRom(h.y,u.y,c.y,f.y,this.tension),Ds.initCatmullRom(h.z,u.z,c.z,f.z,this.tension));return n.set(Ls.calc(l),Us.calc(l),Ds.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ja(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function dm(r,t){const e=1-r;return e*e*t}function pm(r,t){return 2*(1-r)*r*t}function mm(r,t){return r*r*t}function $i(r,t,e,n){return dm(r,t)+pm(r,e)+mm(r,n)}function gm(r,t){const e=1-r;return e*e*e*t}function vm(r,t){const e=1-r;return 3*e*e*r*t}function _m(r,t){return 3*(1-r)*r*r*t}function xm(r,t){return r*r*r*t}function Yi(r,t,e,n,i){return gm(r,t)+vm(r,e)+_m(r,n)+xm(r,i)}class Mm extends pn{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Yi(t,i.x,s.x,a.x,o.x),Yi(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ym extends pn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Yi(t,i.x,s.x,a.x,o.x),Yi(t,i.y,s.y,a.y,o.y),Yi(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sm extends pn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Em extends pn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bm extends pn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set($i(t,i.x,s.x,a.x),$i(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ol extends pn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set($i(t,i.x,s.x,a.x),$i(t,i.y,s.y,a.y),$i(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tm extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],h=i[a],f=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(ja(o,l.x,h.x,f.x,u.x),ja(o,l.y,h.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Et().fromArray(i))}return this}}var Am=Object.freeze({__proto__:null,ArcCurve:fm,CatmullRomCurve3:Ao,CubicBezierCurve:Mm,CubicBezierCurve3:ym,EllipseCurve:Fl,LineCurve:Sm,LineCurve3:Em,QuadraticBezierCurve:bm,QuadraticBezierCurve3:Ol,SplineCurve:Tm});class Zr extends Pe{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),s=Math.floor(s);const f=[],u=[],c=[],d=[];let p=0;const v=[],m=n/2;let g=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(d,2));function y(){const S=new R,T=new R;let w=0;const A=(e-t)/n;for(let D=0;D<=s;D++){const F=[],M=D/s,E=M*(e-t)+t;for(let z=0;z<=i;z++){const k=z/i,$=k*l+o,Y=Math.sin($),W=Math.cos($);T.x=E*Y,T.y=-M*n+m,T.z=E*W,u.push(T.x,T.y,T.z),S.set(Y,A,W).normalize(),c.push(S.x,S.y,S.z),d.push(k,1-M),F.push(p++)}v.push(F)}for(let D=0;D<i;D++)for(let F=0;F<s;F++){const M=v[F][D],E=v[F+1][D],z=v[F+1][D+1],k=v[F][D+1];t>0&&(f.push(M,E,k),w+=3),e>0&&(f.push(E,z,k),w+=3)}h.addGroup(g,w,0),g+=w}function _(S){const T=p,w=new Et,A=new R;let D=0;const F=S===!0?t:e,M=S===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,m*M,0),c.push(0,M,0),d.push(.5,.5),p++;const E=p;for(let z=0;z<=i;z++){const $=z/i*l+o,Y=Math.cos($),W=Math.sin($);A.x=F*W,A.y=m*M,A.z=F*Y,u.push(A.x,A.y,A.z),c.push(0,M,0),w.x=Y*.5+.5,w.y=W*.5*M+.5,d.push(w.x,w.y),p++}for(let z=0;z<i;z++){const k=T+z,$=E+z;S===!0?f.push($,$+1,k):f.push($+1,$,k),D+=3}h.addGroup(g,D,S===!0?1:2),g+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ko extends Zr{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ko(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const br=new R,Tr=new R,Is=new R,Ar=new ke;class wm extends Pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),s=Math.cos(mi*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],f=["a","b","c"],u=new Array(3),c={},d=[];for(let p=0;p<l;p+=3){a?(h[0]=a.getX(p),h[1]=a.getX(p+1),h[2]=a.getX(p+2)):(h[0]=p,h[1]=p+1,h[2]=p+2);const{a:v,b:m,c:g}=Ar;if(v.fromBufferAttribute(o,h[0]),m.fromBufferAttribute(o,h[1]),g.fromBufferAttribute(o,h[2]),Ar.getNormal(Is),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const _=(y+1)%3,S=u[y],T=u[_],w=Ar[f[y]],A=Ar[f[_]],D=`${S}_${T}`,F=`${T}_${S}`;F in c&&c[F]?(Is.dot(c[F].normal)<=s&&(d.push(w.x,w.y,w.z),d.push(A.x,A.y,A.z)),c[F]=null):D in c||(c[D]={index0:h[y],index1:h[_],normal:Is.clone()})}}for(const p in c)if(c[p]){const{index0:v,index1:m}=c[p];br.fromBufferAttribute(o,v),Tr.fromBufferAttribute(o,m),d.push(br.x,br.y,br.z),d.push(Tr.x,Tr.y,Tr.z)}this.setAttribute("position",new fe(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Vo extends Pe{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],h=[],f=[];let u=t;const c=(e-t)/i,d=new R,p=new Et;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const g=s+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,f.push(p.x,p.y)}u+=c}for(let v=0;v<i;v++){const m=v*(n+1);for(let g=0;g<n;g++){const y=g+m,_=y,S=y+n+1,T=y+n+2,w=y+1;o.push(_,S,w),o.push(S,T,w)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wo extends Pe{constructor(t=new Ol(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,h=new Et;let f=new R;const u=[],c=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(d,2));function v(){for(let _=0;_<e;_++)m(_);m(s===!1?e:0),y(),g()}function m(_){f=t.getPointAt(_/e,f);const S=a.normals[_],T=a.binormals[_];for(let w=0;w<=i;w++){const A=w/i*Math.PI*2,D=Math.sin(A),F=-Math.cos(A);l.x=F*S.x+D*T.x,l.y=F*S.y+D*T.y,l.z=F*S.z+D*T.z,l.normalize(),c.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let S=1;S<=i;S++){const T=(i+1)*(_-1)+(S-1),w=(i+1)*_+(S-1),A=(i+1)*_+S,D=(i+1)*(_-1)+S;p.push(T,w,D),p.push(w,A,D)}}function y(){for(let _=0;_<=e;_++)for(let S=0;S<=i;S++)h.x=_/e,h.y=S/i,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wo(new Am[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Rm extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nl extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Fs=new ie,Ka=new R,qa=new R;class Cm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ka.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ka),qa.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qa),e.updateMatrixWorld(),Fs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Pm extends Cm{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Za extends Nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Pm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Lm extends Nl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ja=new ie;class Um{constructor(t,e,n=0,i=1/0){this.ray=new No(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Bo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ja.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ja),this}intersectObject(t,e=!0,n=[]){return wo(t,this,n,e),n.sort(Qa),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)wo(t[i],this,n,e);return n.sort(Qa),n}}function Qa(r,t){return r.distance-t.distance}function wo(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)wo(s[a],t,e,!0)}}class Dm extends Yn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ro}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ro);const Os={type:"change"},Xo={type:"start"},$o={type:"end"},tl=1e-6,Qt={NONE:-1,ROTATE:0,ZOOM:1,PAN:2,TOUCH_ROTATE:3,TOUCH_ZOOM_PAN:4},wr=new Et,yn=new Et,Im=new R,Rr=new R,Ns=new R,ci=new bi,el=new R,Cr=new R,Bs=new R,Pr=new R;class Fm extends Dm{constructor(t,e=null){super(t,e),this.enabled=!0,this.screen={left:0,top:0,width:0,height:0},this.rotateSpeed=1,this.zoomSpeed=1.2,this.panSpeed=.3,this.noRotate=!1,this.noZoom=!1,this.noPan=!1,this.staticMoving=!1,this.dynamicDampingFactor=.2,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.keys=["KeyA","KeyS","KeyD"],this.mouseButtons={LEFT:fi.ROTATE,MIDDLE:fi.DOLLY,RIGHT:fi.PAN},this.state=Qt.NONE,this.keyState=Qt.NONE,this.target=new R,this._lastPosition=new R,this._lastZoom=1,this._touchZoomDistanceStart=0,this._touchZoomDistanceEnd=0,this._lastAngle=0,this._eye=new R,this._movePrev=new Et,this._moveCurr=new Et,this._lastAxis=new R,this._zoomStart=new Et,this._zoomEnd=new Et,this._panStart=new Et,this._panEnd=new Et,this._pointers=[],this._pointerPositions={},this._onPointerMove=Nm.bind(this),this._onPointerDown=Om.bind(this),this._onPointerUp=Bm.bind(this),this._onPointerCancel=zm.bind(this),this._onContextMenu=$m.bind(this),this._onMouseWheel=Xm.bind(this),this._onKeyDown=Hm.bind(this),this._onKeyUp=Gm.bind(this),this._onTouchStart=Ym.bind(this),this._onTouchMove=jm.bind(this),this._onTouchEnd=Km.bind(this),this._onMouseDown=km.bind(this),this._onMouseMove=Vm.bind(this),this._onMouseUp=Wm.bind(this),this._target0=this.target.clone(),this._position0=this.object.position.clone(),this._up0=this.object.up.clone(),this._zoom0=this.object.zoom,e!==null&&(this.connect(),this.handleResize()),this.update()}connect(){window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerCancel),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="none"}disconnect(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerCancel),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}handleResize(){const t=this.domElement.getBoundingClientRect(),e=this.domElement.ownerDocument.documentElement;this.screen.left=t.left+window.pageXOffset-e.clientLeft,this.screen.top=t.top+window.pageYOffset-e.clientTop,this.screen.width=t.width,this.screen.height=t.height}update(){this._eye.subVectors(this.object.position,this.target),this.noRotate||this._rotateCamera(),this.noZoom||this._zoomCamera(),this.noPan||this._panCamera(),this.object.position.addVectors(this.target,this._eye),this.object.isPerspectiveCamera?(this._checkDistances(),this.object.lookAt(this.target),this._lastPosition.distanceToSquared(this.object.position)>tl&&(this.dispatchEvent(Os),this._lastPosition.copy(this.object.position))):this.object.isOrthographicCamera?(this.object.lookAt(this.target),(this._lastPosition.distanceToSquared(this.object.position)>tl||this._lastZoom!==this.object.zoom)&&(this.dispatchEvent(Os),this._lastPosition.copy(this.object.position),this._lastZoom=this.object.zoom)):console.warn("THREE.TrackballControls: Unsupported camera type.")}reset(){this.state=Qt.NONE,this.keyState=Qt.NONE,this.target.copy(this._target0),this.object.position.copy(this._position0),this.object.up.copy(this._up0),this.object.zoom=this._zoom0,this.object.updateProjectionMatrix(),this._eye.subVectors(this.object.position,this.target),this.object.lookAt(this.target),this.dispatchEvent(Os),this._lastPosition.copy(this.object.position),this._lastZoom=this.object.zoom}_panCamera(){if(yn.copy(this._panEnd).sub(this._panStart),yn.lengthSq()){if(this.object.isOrthographicCamera){const t=(this.object.right-this.object.left)/this.object.zoom/this.domElement.clientWidth,e=(this.object.top-this.object.bottom)/this.object.zoom/this.domElement.clientWidth;yn.x*=t,yn.y*=e}yn.multiplyScalar(this._eye.length()*this.panSpeed),Rr.copy(this._eye).cross(this.object.up).setLength(yn.x),Rr.add(Im.copy(this.object.up).setLength(yn.y)),this.object.position.add(Rr),this.target.add(Rr),this.staticMoving?this._panStart.copy(this._panEnd):this._panStart.add(yn.subVectors(this._panEnd,this._panStart).multiplyScalar(this.dynamicDampingFactor))}}_rotateCamera(){Pr.set(this._moveCurr.x-this._movePrev.x,this._moveCurr.y-this._movePrev.y,0);let t=Pr.length();t?(this._eye.copy(this.object.position).sub(this.target),el.copy(this._eye).normalize(),Cr.copy(this.object.up).normalize(),Bs.crossVectors(Cr,el).normalize(),Cr.setLength(this._moveCurr.y-this._movePrev.y),Bs.setLength(this._moveCurr.x-this._movePrev.x),Pr.copy(Cr.add(Bs)),Ns.crossVectors(Pr,this._eye).normalize(),t*=this.rotateSpeed,ci.setFromAxisAngle(Ns,t),this._eye.applyQuaternion(ci),this.object.up.applyQuaternion(ci),this._lastAxis.copy(Ns),this._lastAngle=t):!this.staticMoving&&this._lastAngle&&(this._lastAngle*=Math.sqrt(1-this.dynamicDampingFactor),this._eye.copy(this.object.position).sub(this.target),ci.setFromAxisAngle(this._lastAxis,this._lastAngle),this._eye.applyQuaternion(ci),this.object.up.applyQuaternion(ci)),this._movePrev.copy(this._moveCurr)}_zoomCamera(){let t;this.state===Qt.TOUCH_ZOOM_PAN?(t=this._touchZoomDistanceStart/this._touchZoomDistanceEnd,this._touchZoomDistanceStart=this._touchZoomDistanceEnd,this.object.isPerspectiveCamera?this._eye.multiplyScalar(t):this.object.isOrthographicCamera?(this.object.zoom=na.clamp(this.object.zoom/t,this.minZoom,this.maxZoom),this._lastZoom!==this.object.zoom&&this.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")):(t=1+(this._zoomEnd.y-this._zoomStart.y)*this.zoomSpeed,t!==1&&t>0&&(this.object.isPerspectiveCamera?this._eye.multiplyScalar(t):this.object.isOrthographicCamera?(this.object.zoom=na.clamp(this.object.zoom/t,this.minZoom,this.maxZoom),this._lastZoom!==this.object.zoom&&this.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")),this.staticMoving?this._zoomStart.copy(this._zoomEnd):this._zoomStart.y+=(this._zoomEnd.y-this._zoomStart.y)*this.dynamicDampingFactor)}_getMouseOnScreen(t,e){return wr.set((t-this.screen.left)/this.screen.width,(e-this.screen.top)/this.screen.height),wr}_getMouseOnCircle(t,e){return wr.set((t-this.screen.width*.5-this.screen.left)/(this.screen.width*.5),(this.screen.height+2*(this.screen.top-e))/this.screen.width),wr}_addPointer(t){this._pointers.push(t)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e].pointerId==t.pointerId){this._pointers.splice(e,1);return}}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0].pointerId?this._pointers[1]:this._pointers[0];return this._pointerPositions[e.pointerId]}_checkDistances(){(!this.noZoom||!this.noPan)&&(this._eye.lengthSq()>this.maxDistance*this.maxDistance&&(this.object.position.addVectors(this.target,this._eye.setLength(this.maxDistance)),this._zoomStart.copy(this._zoomEnd)),this._eye.lengthSq()<this.minDistance*this.minDistance&&(this.object.position.addVectors(this.target,this._eye.setLength(this.minDistance)),this._zoomStart.copy(this._zoomEnd)))}}function Om(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r))}function Nm(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function Bm(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchEnd(r):this._onMouseUp(),this._removePointer(r),this._pointers.length===0&&(this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp)))}function zm(r){this._removePointer(r)}function Gm(){this.enabled!==!1&&(this.keyState=Qt.NONE,window.addEventListener("keydown",this._onKeyDown))}function Hm(r){this.enabled!==!1&&(window.removeEventListener("keydown",this._onKeyDown),this.keyState===Qt.NONE&&(r.code===this.keys[Qt.ROTATE]&&!this.noRotate?this.keyState=Qt.ROTATE:r.code===this.keys[Qt.ZOOM]&&!this.noZoom?this.keyState=Qt.ZOOM:r.code===this.keys[Qt.PAN]&&!this.noPan&&(this.keyState=Qt.PAN)))}function km(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case fi.DOLLY:this.state=Qt.ZOOM;break;case fi.ROTATE:this.state=Qt.ROTATE;break;case fi.PAN:this.state=Qt.PAN;break;default:this.state=Qt.NONE}const e=this.keyState!==Qt.NONE?this.keyState:this.state;e===Qt.ROTATE&&!this.noRotate?(this._moveCurr.copy(this._getMouseOnCircle(r.pageX,r.pageY)),this._movePrev.copy(this._moveCurr)):e===Qt.ZOOM&&!this.noZoom?(this._zoomStart.copy(this._getMouseOnScreen(r.pageX,r.pageY)),this._zoomEnd.copy(this._zoomStart)):e===Qt.PAN&&!this.noPan&&(this._panStart.copy(this._getMouseOnScreen(r.pageX,r.pageY)),this._panEnd.copy(this._panStart)),this.dispatchEvent(Xo)}function Vm(r){const t=this.keyState!==Qt.NONE?this.keyState:this.state;t===Qt.ROTATE&&!this.noRotate?(this._movePrev.copy(this._moveCurr),this._moveCurr.copy(this._getMouseOnCircle(r.pageX,r.pageY))):t===Qt.ZOOM&&!this.noZoom?this._zoomEnd.copy(this._getMouseOnScreen(r.pageX,r.pageY)):t===Qt.PAN&&!this.noPan&&this._panEnd.copy(this._getMouseOnScreen(r.pageX,r.pageY))}function Wm(){this.state=Qt.NONE,this.dispatchEvent($o)}function Xm(r){if(this.enabled!==!1&&this.noZoom!==!0){switch(r.preventDefault(),r.deltaMode){case 2:this._zoomStart.y-=r.deltaY*.025;break;case 1:this._zoomStart.y-=r.deltaY*.01;break;default:this._zoomStart.y-=r.deltaY*25e-5;break}this.dispatchEvent(Xo),this.dispatchEvent($o)}}function $m(r){this.enabled!==!1&&r.preventDefault()}function Ym(r){switch(this._trackPointer(r),this._pointers.length){case 1:this.state=Qt.TOUCH_ROTATE,this._moveCurr.copy(this._getMouseOnCircle(this._pointers[0].pageX,this._pointers[0].pageY)),this._movePrev.copy(this._moveCurr);break;default:this.state=Qt.TOUCH_ZOOM_PAN;const t=this._pointers[0].pageX-this._pointers[1].pageX,e=this._pointers[0].pageY-this._pointers[1].pageY;this._touchZoomDistanceEnd=this._touchZoomDistanceStart=Math.sqrt(t*t+e*e);const n=(this._pointers[0].pageX+this._pointers[1].pageX)/2,i=(this._pointers[0].pageY+this._pointers[1].pageY)/2;this._panStart.copy(this._getMouseOnScreen(n,i)),this._panEnd.copy(this._panStart);break}this.dispatchEvent(Xo)}function jm(r){switch(this._trackPointer(r),this._pointers.length){case 1:this._movePrev.copy(this._moveCurr),this._moveCurr.copy(this._getMouseOnCircle(r.pageX,r.pageY));break;default:const t=this._getSecondPointerPosition(r),e=r.pageX-t.x,n=r.pageY-t.y;this._touchZoomDistanceEnd=Math.sqrt(e*e+n*n);const i=(r.pageX+t.x)/2,s=(r.pageY+t.y)/2;this._panEnd.copy(this._getMouseOnScreen(i,s));break}}function Km(r){switch(this._pointers.length){case 0:this.state=Qt.NONE;break;case 1:this.state=Qt.TOUCH_ROTATE,this._moveCurr.copy(this._getMouseOnCircle(r.pageX,r.pageY)),this._movePrev.copy(this._moveCurr);break;case 2:this.state=Qt.TOUCH_ZOOM_PAN;for(let t=0;t<this._pointers.length;t++)if(this._pointers[t].pointerId!==r.pointerId){const e=this._pointerPositions[this._pointers[t].pointerId];this._moveCurr.copy(this._getMouseOnCircle(e.x,e.y)),this._movePrev.copy(this._moveCurr);break}break}this.dispatchEvent($o)}const wt={UP:16777215,DOWN:16766208,FRONT:39752,BACK:18093,RIGHT:11997748,LEFT:16734208,INTERNAL:1579552},un=class un{constructor(t=3){nt(this,"size");nt(this,"group");nt(this,"cubies",[]);nt(this,"cubieSize",1);nt(this,"gap",.02);nt(this,"currentFocusMode","all");nt(this,"isFreePlayMode",!1);nt(this,"hideTrajectory",!1);nt(this,"activeTargets",[]);nt(this,"activeMoveFace",null);nt(this,"isTargetCompleted",!1);nt(this,"isRotating",!1);nt(this,"lockedSourceCubie",null);nt(this,"lockedSourceMatIndex",-1);nt(this,"lockedAnchorItems",[]);nt(this,"startPosInfo",null);nt(this,"startGhostGroup");nt(this,"startGhostFrame");nt(this,"trajectoryLine");nt(this,"targetIndicatorGroup");nt(this,"pointerArrow");nt(this,"pointerFrame");nt(this,"highlightedCubies",[]);nt(this,"hoveredCubie",null);nt(this,"hoveredMaterialIndex",-1);this.size=t,this.group=new En,this.group.name="RubiksCubeGroup",this.targetIndicatorGroup=new En,this.targetIndicatorGroup.name="TargetIndicatorGroup",this.targetIndicatorGroup.visible=!1,this.pointerArrow=new En,this.pointerArrow.name="PointerArrow";const e=new ko(.22,.42,20);e.translate(0,.21,0);const n=new cn({color:16498468,transparent:!0,opacity:1}),i=new Ee(e,n),s=new Zr(.085,.085,.46,16);s.translate(0,-.23,0);const a=new cn({color:16096779,transparent:!0,opacity:1}),o=new Ee(s,a);this.pointerArrow.add(i),this.pointerArrow.add(o),this.targetIndicatorGroup.add(this.pointerArrow);const l=.48,h=new Float32Array([-l,-l,0,l,-l,0,l,-l,0,l,l,0,l,l,0,-l,l,0,-l,l,0,-l,-l,0]),f=new Pe;f.setAttribute("position",new We(h,3));const u=new Ne({color:16498468,linewidth:3});this.pointerFrame=new Ps(f,u),this.targetIndicatorGroup.add(this.pointerFrame),this.startGhostGroup=new En,this.startGhostGroup.name="StartGhostGroup",this.startGhostGroup.visible=!1;const c=.49,d=new Float32Array([-c,-c,0,c,-c,0,c,-c,0,c,c,0,c,c,0,-c,c,0,-c,c,0,-c,-c,0,-c,-c,0,-c+.16,-c+.16,0,c,-c,0,c-.16,-c+.16,0,c,c,0,c-.16,c-.16,0,-c,c,0,-c+.16,c-.16,0]),p=new Pe;p.setAttribute("position",new We(d,3));const v=new Ne({color:61695,transparent:!0,opacity:.95,linewidth:3});this.startGhostFrame=new Ps(p,v),this.startGhostGroup.add(this.startGhostFrame);const m=new Vo(.08,.2,24),g=new cn({color:61695,transparent:!0,opacity:.95,side:tn}),y=new Ee(m,g);this.startGhostGroup.add(y),this.group.add(this.startGhostGroup);const _=new Pe,S=new cn({color:61695,transparent:!0,opacity:1});this.trajectoryLine=new Ee(_,S),this.trajectoryLine.name="TrajectoryTube",this.trajectoryLine.visible=!1,this.group.add(this.trajectoryLine),this.buildCube()}buildCube(){this.dispose();const t=this.size,e=(t-1)/2,n=this.cubieSize+this.gap,i=new Ai(this.cubieSize,this.cubieSize,this.cubieSize),s=new wm(i);for(let a=0;a<t;a++)for(let o=0;o<t;o++)for(let l=0;l<t;l++){const h=a===0||a===t-1,f=o===0||o===t-1,u=l===0||l===t-1;if(!h&&!f&&!u)continue;const c=[this.createStickerMaterial(a===t-1?wt.RIGHT:wt.INTERNAL),this.createStickerMaterial(a===0?wt.LEFT:wt.INTERNAL),this.createStickerMaterial(o===t-1?wt.UP:wt.INTERNAL),this.createStickerMaterial(o===0?wt.DOWN:wt.INTERNAL),this.createStickerMaterial(l===t-1?wt.FRONT:wt.INTERNAL),this.createStickerMaterial(l===0?wt.BACK:wt.INTERNAL)],d=new Ee(i,c);d.castShadow=!0,d.receiveShadow=!0;const p=new Ne({color:1120295,linewidth:2}),v=new Ps(s,p);d.add(v);const m=(a-e)*n,g=(o-e)*n,y=(l-e)*n;d.position.set(m,g,y),d.userData={gridX:a,gridY:o,gridZ:l,isCubie:!0,edgeLine:v},this.cubies.push(d),this.group.add(d)}this.applyFocusMode(this.currentFocusMode)}createStickerMaterial(t){const e=new Rm({color:t,roughness:.25,metalness:.1,emissive:new jt(0),emissiveIntensity:0});return e.userData={originalColor:t},e}applyFocusMode(t){var s,a;this.currentFocusMode=t;const e=this.size,n=(e-1)/2,i=this.cubieSize+this.gap;for(const o of this.cubies){const l=Math.round(o.position.x/i+n),h=Math.round(o.position.y/i+n),f=Math.round(o.position.z/i+n);let u=!0;switch(t){case"all":u=!0;break;case"daisy":const p=h===e-1&&l===1&&f===1,v=h===e-1&&(l===1&&f!==1||f===1&&l!==1);u=p||v;break;case"cross":const m=h===0&&(l===1&&f!==1||f===1&&l!==1||l===1&&f===1),g=h===e-1&&(l===1&&f!==1||f===1&&l!==1||l===1&&f===1);u=m||g;break;case"first_layer":u=h===0;break;case"second_layer":u=h===0||h===1;break;case"oll":u=h===e-1;break;case"pll":u=e===2?!0:h===e-1;break;case"centers":if(e===4){const y=l===1||l===2,_=h===1||h===2,S=f===1||f===2;u=y&&_||_&&S||y&&S}else u=!0;break;case"edges":e===4?u=(l===0||l===3?1:0)+(h===0||h===3?1:0)+(f===0||f===3?1:0)===2:u=!0;break;case"parity":u=h===e-1&&(f===e-1||f===0);break}const c=u&&t!=="all";if(Array.isArray(o.material))for(const p of o.material){const v=((s=p.userData)==null?void 0:s.originalColor)??p.color.getHex();if(v!==wt.INTERNAL)if(p.color.setHex(v),c){const m=v===16777215?14742270:v;p.emissive.setHex(m),p.emissiveIntensity=.65,p.userData.isFocused=!0}else p.emissive.setHex(0),p.emissiveIntensity=0,p.userData.isFocused=!1}const d=(a=o.userData)==null?void 0:a.edgeLine;d&&d.material instanceof Ne&&(c?d.material.color.setHex(3718648):d.material.color.setHex(1120295))}}setTargetStickers(t,e=null,n=!1,i=!1){if(this.activeTargets=t,this.activeMoveFace=e,this.isTargetCompleted=n,t.length===0&&!e&&!n){this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1,this.lockedAnchorItems=[],this.startPosInfo=null,this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1),this.targetIndicatorGroup&&(this.targetIndicatorGroup.parent&&this.targetIndicatorGroup.parent.remove(this.targetIndicatorGroup),this.targetIndicatorGroup.visible=!1),this.restoreOriginalColors(),this.applyFocusMode(this.currentFocusMode);return}t.length>0&&(i||!this.lockedSourceCubie||!this.cubies.includes(this.lockedSourceCubie)||this.lockedSourceMatIndex===-1)&&this.lockSourceTarget(t)}findCubieAndMatIndex(t){var s,a;const e=this.size,n=this.cubieSize+this.gap,i=(e-1)/2;for(const o of this.cubies){const l=Math.round(o.position.x/n+i),h=Math.round(o.position.y/n+i),f=Math.round(o.position.z/n+i);if(l===t.x&&h===t.y&&f===t.z){let u=-1;if(Array.isArray(o.material)){if(t.face)for(let c=0;c<o.material.length;c++){const p=(s=o.material[c].userData)==null?void 0:s.originalColor;if(!p||p===wt.INTERNAL)continue;const v=un.LOCAL_NORMALS[c].clone().applyQuaternion(o.quaternion).normalize();if(this.getFaceFromNormal(v)===t.face){u=c;break}}if(u===-1){let c=-1;for(let d=0;d<o.material.length;d++){const v=(a=o.material[d].userData)==null?void 0:a.originalColor;if(!(!v||v===wt.INTERNAL)&&(c===-1&&(c=d),v===wt.DOWN)){u=d;break}}u===-1&&(u=c)}}return{cubie:o,matIndex:u}}}return null}lockSourceTarget(t){const e=t.find(s=>(s.role||"source")==="source")||t[0];if(!e){this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1,this.lockedAnchorItems=[];return}const n=this.findCubieAndMatIndex(e);if(n){if(this.lockedSourceCubie=n.cubie,this.lockedSourceMatIndex=n.matIndex,this.lockedSourceMatIndex>=0){const s=un.LOCAL_NORMALS[this.lockedSourceMatIndex],a=s.clone().applyQuaternion(n.cubie.quaternion).normalize(),l=s.clone().multiplyScalar(this.cubieSize*.5).clone().applyQuaternion(n.cubie.quaternion).add(n.cubie.position);this.startPosInfo={worldPos:l,worldNormal:a}}}else this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1;this.lockedAnchorItems=[];const i=t.filter(s=>s.role==="anchor");for(const s of i){const a=this.findCubieAndMatIndex(s);a&&a.matIndex>=0&&this.lockedAnchorItems.push(a)}}getFaceFromNormal(t){return t.y>.5?"U":t.y<-.5?"D":t.z>.5?"F":t.z<-.5?"B":t.x>.5?"R":t.x<-.5?"L":null}setArrowPointingAtFace(t){const e=t.clone().negate().normalize();e.y<-.999?this.pointerArrow.quaternion.setFromAxisAngle(new R(0,0,1),Math.PI):e.y>.999?this.pointerArrow.quaternion.identity():this.pointerArrow.quaternion.setFromUnitVectors(new R(0,1,0),e)}getMoveTangentDirection(t,e,n){const i=t.includes("'"),s=t.replace(/[^A-Za-z]/g,"").replace(/w$/i,"").toUpperCase(),a=new R;switch(s){case"R":a.set(i?1:-1,0,0);break;case"L":a.set(i?-1:1,0,0);break;case"U":a.set(0,i?1:-1,0);break;case"D":a.set(0,i?-1:1,0);break;case"F":a.set(0,0,i?1:-1);break;case"B":a.set(0,0,i?-1:1);break;default:return new R(0,1,0)}const o=n?e.clone().add(n.clone().multiplyScalar(.5)):e,l=new R().crossVectors(a,o);if(n&&l.projectOnPlane(n),l.lengthSq()<.001){const h=new R().crossVectors(a,new R(0,0,1));return n&&h.projectOnPlane(n),h.lengthSq()>.001?h.normalize():new R(0,1,0)}return l.normalize()}isCubieInActiveMoveLayer(t,e,n){if(!this.activeMoveFace||this.isTargetCompleted)return!1;const i=this.size,s=this.activeMoveFace.replace(/2'?$/,"").replace(/'$/,"");if(s.startsWith("2")&&i===4){const l=s.slice(1,2).toUpperCase();if(l==="R")return t===i-2;if(l==="L")return t===1;if(l==="U")return e===i-2;if(l==="D")return e===1;if(l==="F")return n===i-2;if(l==="B")return n===1}const a=s.endsWith("w")||/^[rludfb]$/.test(s),o=s.replace(/w$/i,"").toUpperCase();if(a&&i>=3){if(o==="R")return t===i-1||t===i-2;if(o==="L")return t===0||t===1;if(o==="U")return e===i-1||e===i-2;if(o==="D")return e===0||e===1;if(o==="F")return n===i-1||n===i-2;if(o==="B")return n===0||n===1}return o==="R"?t===i-1:o==="L"?t===0:o==="U"?e===i-1:o==="D"?e===0:o==="F"?n===i-1:o==="B"?n===0:!1}getCameraVisibleMatIndex(t,e){var o;if(!Array.isArray(t.material)||e<0)return e;const i=un.LOCAL_NORMALS[e].clone().applyQuaternion(t.quaternion).normalize(),s=this.getFaceFromNormal(i);if(s==="U"||s==="F"||s==="R")return e;const a=["F","U","R"];for(const l of a)for(let h=0;h<t.material.length;h++){const u=(o=t.material[h].userData)==null?void 0:o.originalColor;if(!u||u===wt.INTERNAL)continue;const c=un.LOCAL_NORMALS[h].clone().applyQuaternion(t.quaternion).normalize();if(this.getFaceFromNormal(c)===l)return h}return e}clearAllTargetEffects(){this.activeTargets=[],this.activeMoveFace=null,this.isTargetCompleted=!1,this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1,this.lockedAnchorItems=[],this.startPosInfo=null,this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1),this.targetIndicatorGroup&&(this.targetIndicatorGroup.parent&&this.targetIndicatorGroup.parent.remove(this.targetIndicatorGroup),this.targetIndicatorGroup.visible=!1),this.restoreOriginalColors(),this.applyFocusMode("all")}clearTrajectory(){this.trajectoryLine&&(this.trajectoryLine.visible=!1)}updatePulseAnimation(t){var h,f,u,c,d,p;if(this.isFreePlayMode){((h=this.targetIndicatorGroup)!=null&&h.visible||this.lockedSourceCubie)&&this.clearAllTargetEffects();return}if(this.isRotating){this.trajectoryLine&&(this.trajectoryLine.visible=!1);return}if(this.activeTargets.length===0&&!this.activeMoveFace&&!this.isTargetCompleted){this.targetIndicatorGroup.visible&&(this.targetIndicatorGroup.visible=!1,this.restoreOriginalColors());return}const e=this.size,n=this.cubieSize+this.gap,i=(e-1)/2,s=.5+.5*Math.sin(t*.007),a=.5+.5*Math.sin(t*.015);let o=null;const l=this.isTargetCompleted?[]:this.activeTargets.filter(v=>v.role==="destination");for(const v of this.cubies){const m=Math.round(v.position.x/n+i),g=Math.round(v.position.y/n+i),y=Math.round(v.position.z/n+i),_=v===this.lockedSourceCubie,S=this.lockedAnchorItems.filter(D=>D.cubie===v),T=l.find(D=>D.x===m&&D.y===g&&D.z===y),w=this.isCubieInActiveMoveLayer(m,g,y),A=(f=v.userData)==null?void 0:f.edgeLine;if(_){const F=this.isTargetCompleted||!this.activeMoveFace||!w?this.getCameraVisibleMatIndex(v,this.lockedSourceMatIndex):this.lockedSourceMatIndex;if(A&&A.material instanceof Ne&&A.material.color.setHex(this.isTargetCompleted?65437:s>.5?16498468:16096779),Array.isArray(v.material))for(let M=0;M<v.material.length;M++){const E=v.material[M],z=(u=E.userData)==null?void 0:u.originalColor;if(!(!z||z===wt.INTERNAL))if(M===this.lockedSourceMatIndex||M===F){if(E.color.setHex(z),E.emissive.setHex(16777215),E.emissiveIntensity=1.2+.8*s+.2*a,M===F){const k=un.LOCAL_NORMALS[M],$=k.clone().applyQuaternion(v.quaternion).normalize();o={cubie:v,worldNormal:$,localNormal:k,inMoveLayer:w}}}else E.color.setHex(z).multiplyScalar(.6),E.emissive.setHex(0),E.emissiveIntensity=0}}else if(S.length>0){if(A&&A.material instanceof Ne&&A.material.color.setHex(this.isTargetCompleted?65437:3718648),Array.isArray(v.material))for(let D=0;D<v.material.length;D++){const F=v.material[D],M=(c=F.userData)==null?void 0:c.originalColor;if(!M||M===wt.INTERNAL)continue;if(S.some(z=>z.matIndex===D)){F.color.setHex(M);const z=M===16777215?14742270:M;F.emissive.setHex(z),F.emissiveIntensity=this.isTargetCompleted?.8+.3*s:.55+.25*s}else F.color.setHex(M).multiplyScalar(.5),F.emissive.setHex(0),F.emissiveIntensity=0}}else if(T){if(A&&A.material instanceof Ne&&A.material.color.setHex(3718648),Array.isArray(v.material))for(let D=0;D<v.material.length;D++){const F=v.material[D],M=(d=F.userData)==null?void 0:d.originalColor;if(!M||M===wt.INTERNAL)continue;const z=un.LOCAL_NORMALS[D].clone().applyQuaternion(v.quaternion).normalize(),k=this.getFaceFromNormal(z);!T.face||T.face===k?(F.color.setHex(M),F.emissive.setHex(959977),F.emissiveIntensity=.5+.4*s):(F.color.setHex(M).multiplyScalar(.35),F.emissive.setHex(0),F.emissiveIntensity=0)}}else if(A&&A.material instanceof Ne&&A.material.color.setHex(w?165063:1976635),Array.isArray(v.material))for(const D of v.material){const F=(p=D.userData)==null?void 0:p.originalColor;!F||F===wt.INTERNAL||(D.color.setHex(F).multiplyScalar(w?.42:.28),D.emissive.setHex(0),D.emissiveIntensity=0)}}if(o){this.targetIndicatorGroup.visible=!0;const{cubie:v,worldNormal:m,localNormal:g,inMoveLayer:y}=o;this.targetIndicatorGroup.parent!==v&&v.add(this.targetIndicatorGroup);const _=g.clone().multiplyScalar(this.cubieSize*.5),S=_.clone().add(g.clone().multiplyScalar(.015));this.pointerFrame.position.copy(S),g.z<-.999?this.pointerFrame.quaternion.setFromAxisAngle(new R(0,1,0),Math.PI):this.pointerFrame.quaternion.setFromUnitVectors(new R(0,0,1),g);const T=1+.08*s;if(this.pointerFrame.scale.set(T,T,1),this.isTargetCompleted||!this.activeMoveFace||!y){const F=.54+.2*Math.abs(Math.sin(t*.01)),M=_.clone().add(g.clone().multiplyScalar(F));this.pointerArrow.position.copy(M),this.pointerArrow.scale.set(1.18,1.18,1.18),this.setArrowPointingAtFace(g);const E=this.isTargetCompleted?65437:3718648;this.pointerArrow.traverse(z=>{z instanceof Ee&&z.material instanceof cn&&(z.material.opacity=1,z.material.color.setHex(E))}),this.pointerFrame.material instanceof Ne&&this.pointerFrame.material.color.setHex(E)}else{this.pointerArrow.scale.set(1,1,1);let D=new R(0,1,0);this.activeMoveFace&&(D=this.getMoveTangentDirection(this.activeMoveFace,v.position,m));const F=D.clone().applyQuaternion(v.quaternion.clone().invert()).normalize(),M=850,E=t%M/M,k=(1-Math.pow(1-E,2.5)-.35)*.42;let $=1;E>.8?$=1-(E-.8)/.2:E<.15&&($=E/.15),this.pointerArrow.traverse(W=>{W instanceof Ee&&W.material instanceof cn&&(W.material.opacity=$,W.material.color.setHex(16498468))}),this.pointerFrame.material instanceof Ne&&this.pointerFrame.material.color.setHex(16498468);const Y=_.clone().add(g.clone().multiplyScalar(.32)).add(F.clone().multiplyScalar(k));this.pointerArrow.position.copy(Y),F.y<-.999?this.pointerArrow.quaternion.setFromAxisAngle(new R(0,0,1),Math.PI):F.y>.999?this.pointerArrow.quaternion.identity():this.pointerArrow.quaternion.setFromUnitVectors(new R(0,1,0),F)}const A=_.clone().applyQuaternion(v.quaternion).add(v.position);if(this.startPosInfo&&!this.hideTrajectory)if(this.startPosInfo.worldPos.distanceTo(A)>.15){this.startGhostGroup.visible=!0,this.startGhostGroup.position.copy(this.startPosInfo.worldPos.clone().add(this.startPosInfo.worldNormal.clone().multiplyScalar(.02))),this.startPosInfo.worldNormal.z<-.999?this.startGhostGroup.quaternion.setFromAxisAngle(new R(0,1,0),Math.PI):this.startGhostGroup.quaternion.setFromUnitVectors(new R(0,0,1),this.startPosInfo.worldNormal),this.startGhostFrame.material instanceof Ne&&(this.startGhostFrame.material.opacity=.85+.15*s,this.startGhostFrame.material.color.setHex(this.isTargetCompleted?65437:61695));const F=this.createSafeTrajectoryCurve(this.startPosInfo.worldPos,this.startPosInfo.worldNormal,A,m);this.trajectoryLine.geometry.dispose(),this.trajectoryLine.geometry=new Wo(F,56,.068,12,!1),this.trajectoryLine.visible=!0,this.trajectoryLine.material instanceof cn&&(this.trajectoryLine.material.color.setHex(this.isTargetCompleted?65437:61695),this.trajectoryLine.material.opacity=1)}else this.startGhostGroup.visible=!1,this.trajectoryLine.visible=!1;else this.startGhostGroup.visible=!1,this.trajectoryLine.visible=!1}else this.targetIndicatorGroup.parent&&this.targetIndicatorGroup.parent.remove(this.targetIndicatorGroup),this.targetIndicatorGroup.visible=!1,this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1)}createSafeTrajectoryCurve(t,e,n,i){const s=this.size*(this.cubieSize+this.gap)*.5,a=s+.95,o=t.clone().add(e.clone().multiplyScalar(.06)),l=n.clone().add(i.clone().multiplyScalar(.06)),h=t.clone().add(e.clone().multiplyScalar(.68)),f=n.clone().add(i.clone().multiplyScalar(.68)),u=o.distanceTo(l),c=e.dot(i),d=(_,S,T)=>{Math.abs(S.x)>.5&&(_.x=Math.sign(S.x)*T),Math.abs(S.y)>.5&&(_.y=Math.sign(S.y)*T),Math.abs(S.z)>.5&&(_.z=Math.sign(S.z)*T)};let p;if(c>.75){const _=o.clone().add(l).multiplyScalar(.5),S=Math.max(.95,u*.62),T=o.clone().lerp(_,.5).add(e.clone().multiplyScalar(S*.78)),w=_.clone().add(e.clone().multiplyScalar(S)),A=_.clone().lerp(l,.5).add(i.clone().multiplyScalar(S*.78));p=[o,T,w,A,l]}else if(c<-.5){const S=o.clone().add(l).multiplyScalar(.5).clone();Math.abs(e.x)>.5&&(S.x=0),Math.abs(e.y)>.5&&(S.y=0),Math.abs(e.z)>.5&&(S.z=0);const T=new R;if(S.lengthSq()>.05){const F=Math.abs(S.x),M=Math.abs(S.y),E=Math.abs(S.z);M>=F&&M>=E?T.set(0,Math.sign(S.y)||1,0):E>=F&&E>=M?T.set(0,0,Math.sign(S.z)||1):T.set(Math.sign(S.x)||1,0,0)}else Math.abs(e.y)<.5?T.set(0,1,0):T.set(0,0,1);const w=o.clone().lerp(l,.25);d(w,e,a+.1),d(w,T,a+.1);const A=o.clone().lerp(l,.5);d(A,T,a+.28);const D=o.clone().lerp(l,.75);d(D,i,a+.1),d(D,T,a+.1),p=[o,h,w,A,D,f,l]}else{const _=o.clone().lerp(l,.5);d(_,e,a+.15),d(_,i,a+.15);const S=h.clone().lerp(_,.5);d(S,e,a);const T=_.clone().lerp(f,.5);d(T,i,a),p=[o,h,S,_,T,f,l]}const m=new Ao(p,!1,"centripetal",.5).getPoints(32),g=s+.58,y=e.clone().add(i);for(let _=3;_<m.length-3;_++){const S=m[_];if(Math.abs(S.x)<g&&Math.abs(S.y)<g&&Math.abs(S.z)<g){const T=Math.abs(S.x)+Math.abs(y.x)*.6,w=Math.abs(S.y)+Math.abs(y.y)*.6,A=Math.abs(S.z)+Math.abs(y.z)*.6;w>=T&&w>=A?S.y=(Math.sign(y.y)||Math.sign(S.y)||1)*g:A>=T&&A>=w?S.z=(Math.sign(y.z)||Math.sign(S.z)||1)*g:S.x=(Math.sign(y.x)||Math.sign(S.x)||1)*g}}return new Ao(m,!1,"centripetal",.5)}restoreOriginalColors(){var t,e;for(const n of this.cubies){if(Array.isArray(n.material))for(const s of n.material){const a=(t=s.userData)==null?void 0:t.originalColor;!a||a===wt.INTERNAL||(s.color.setHex(a),s.emissive.setHex(0),s.emissiveIntensity=0)}const i=(e=n.userData)==null?void 0:e.edgeLine;i&&i.material instanceof Ne&&i.material.color.setHex(1120295)}}highlightSticker(t,e){var n;if(!(this.hoveredCubie===t&&this.hoveredMaterialIndex===e)&&(this.clearStickerHighlight(),Array.isArray(t.material)&&t.material[e])){const i=t.material[e];if(((n=i.userData)==null?void 0:n.originalColor)===wt.INTERNAL||i.color.getHex()===wt.INTERNAL)return;i.emissive.copy(i.color).lerp(new jt(16777215),.3),i.emissiveIntensity=.85,this.hoveredCubie=t,this.hoveredMaterialIndex=e}}clearStickerHighlight(){var t,e;if(this.hoveredCubie&&this.hoveredMaterialIndex>=0){if(Array.isArray(this.hoveredCubie.material)){const n=this.hoveredCubie.material[this.hoveredMaterialIndex];if(n){const i=((t=n.userData)==null?void 0:t.originalColor)??n.color.getHex();if((e=n.userData)!=null&&e.isFocused){const s=i===16777215?14742270:i;n.emissive.setHex(s),n.emissiveIntensity=.65}else n.emissive.setHex(0),n.emissiveIntensity=0}}this.hoveredCubie=null,this.hoveredMaterialIndex=-1}}highlightLayer(t,e){this.clearHighlight();const i=(this.size-1)/2,s=this.cubieSize+this.gap,a=e.map(l=>(l-i)*s),o=s*.45;for(const l of this.cubies){const h=l.position[t];if(a.some(u=>Math.abs(h-u)<o)&&(this.highlightedCubies.push(l),Array.isArray(l.material)))for(const u of l.material)u.emissive.setHex(3718648),u.emissiveIntensity=.65}}clearHighlight(){var t,e;for(const n of this.highlightedCubies)if(Array.isArray(n.material))for(const i of n.material){const s=((t=i.userData)==null?void 0:t.originalColor)??i.color.getHex();if((e=i.userData)!=null&&e.isFocused){const a=s===16777215?14742270:s;i.emissive.setHex(a),i.emissiveIntensity=.65}else i.emissive.setHex(0),i.emissiveIntensity=0}this.highlightedCubies=[]}setSize(t){this.size!==t&&(this.size=t,this.buildCube())}applyStickerFaces(t){var o;const e=this.size,n=this.cubieSize+this.gap,i=(e-1)/2,s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],a=l=>{switch(l){case"U":return wt.UP;case"D":return wt.DOWN;case"F":return wt.FRONT;case"B":return wt.BACK;case"R":return wt.RIGHT;case"L":return wt.LEFT;default:return wt.UP}};for(const l of this.cubies){const h=Math.round(l.position.x/n+i),f=Math.round(l.position.y/n+i),u=Math.round(l.position.z/n+i);if(Array.isArray(l.material))for(let c=0;c<l.material.length;c++){const d=l.material[c],p=(o=d.userData)==null?void 0:o.originalColor;if(!p||p===wt.INTERNAL)continue;const v=s[c].clone().applyQuaternion(l.quaternion).normalize();v.x=Math.round(v.x),v.y=Math.round(v.y),v.z=Math.round(v.z);let m=null,g=0,y=0;if(v.y>.5?(m="U",g=u,y=h):v.y<-.5?(m="D",g=e-1-u,y=h):v.z>.5?(m="F",g=e-1-f,y=h):v.z<-.5?(m="B",g=e-1-f,y=e-1-h):v.x>.5?(m="R",g=e-1-f,y=e-1-u):v.x<-.5&&(m="L",g=e-1-f,y=u),m&&t[m]&&t[m][g]&&t[m][g][y]){const _=t[m][g][y],S=a(_);d.color.setHex(S),d.userData.originalColor=S}}}}dispose(){this.clearStickerHighlight(),this.clearHighlight(),this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1);for(const t of this.cubies)Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose(),t.geometry.dispose(),this.group.remove(t);this.cubies=[]}};nt(un,"LOCAL_NORMALS",[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)]);let $n=un;class qm{constructor(){nt(this,"ctx",null);nt(this,"enabled",!0)}initContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t}this.ctx.state==="suspended"&&this.ctx.resume()}playTurnStart(){if(this.enabled&&(this.initContext(),!!this.ctx))try{const t=this.ctx.currentTime,e=this.ctx.sampleRate*.08,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let l=0;l<e;l++)i[l]=Math.random()*2-1;const s=this.ctx.createBufferSource();s.buffer=n;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400,t),a.Q.setValueAtTime(3,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.08,t),o.gain.exponentialRampToValueAtTime(.001,t+.08),s.connect(a),a.connect(o),o.connect(this.ctx.destination),s.start(t),s.stop(t+.08)}catch{}}playSnap(){if(this.enabled&&(this.initContext(),!!this.ctx))try{const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(650,t),e.frequency.exponentialRampToValueAtTime(160,t+.04),n.gain.setValueAtTime(.25,t),n.gain.exponentialRampToValueAtTime(.001,t+.04),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.04);const i=this.ctx.sampleRate*.03,s=this.ctx.createBuffer(1,i,this.ctx.sampleRate),a=s.getChannelData(0);for(let f=0;f<i;f++)a[f]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=s;const l=this.ctx.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(2500,t);const h=this.ctx.createGain();h.gain.setValueAtTime(.12,t),h.gain.exponentialRampToValueAtTime(.001,t+.03),o.connect(l),l.connect(h),h.connect(this.ctx.destination),o.start(t),o.stop(t+.03)}catch{}}playCompleteFanfare(){if(this.enabled&&(this.initContext(),!!this.ctx))try{const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,i)=>{const s=t+i*.12,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.2,s),o.gain.exponentialRampToValueAtTime(.001,s+.35),a.connect(o),o.connect(this.ctx.destination),a.start(s),a.stop(s+.35)})}catch{}}}class Zi{static parseAlgorithm(t,e){const n=t.replace(/[()[\]]/g," ").trim().split(/\s+/).filter(s=>s.length>0),i=[];for(const s of n){const a=this.parseToken(s,e);i.push(...a)}return i}static parseToken(t,e){if(/^[xyz][2']?$/i.test(t))return[];const n=/2'?$/.test(t),i=t.endsWith("'"),s=t.replace(/2?'?$/,""),a=this.createSingleMove(s,i,e,t);return a?(n&&(a.turns=2),[a]):[]}static createSingleMove(t,e,n,i){const s=n;if(s===3){if(t==="M")return{axis:"x",layerIndices:[1],direction:e?-1:1,name:i};if(t==="E")return{axis:"y",layerIndices:[1],direction:e?-1:1,name:i};if(t==="S")return{axis:"z",layerIndices:[1],direction:e?1:-1,name:i}}const a=t.endsWith("w")||/^[rludfb]$/.test(t),o=t.replace("w","").toUpperCase();if(a&&s>=3)switch(o){case"U":return{axis:"y",layerIndices:[s-1,s-2],direction:e?1:-1,name:i};case"D":return{axis:"y",layerIndices:[0,1],direction:e?-1:1,name:i};case"R":return{axis:"x",layerIndices:[s-1,s-2],direction:e?1:-1,name:i};case"L":return{axis:"x",layerIndices:[0,1],direction:e?-1:1,name:i};case"F":return{axis:"z",layerIndices:[s-1,s-2],direction:e?1:-1,name:i};case"B":return{axis:"z",layerIndices:[0,1],direction:e?-1:1,name:i}}if(t.startsWith("2")&&s===4)switch(t.slice(1,2).toUpperCase()){case"U":return{axis:"y",layerIndices:[s-2],direction:e?1:-1,name:i};case"D":return{axis:"y",layerIndices:[1],direction:e?-1:1,name:i};case"R":return{axis:"x",layerIndices:[s-2],direction:e?1:-1,name:i};case"L":return{axis:"x",layerIndices:[1],direction:e?-1:1,name:i};case"F":return{axis:"z",layerIndices:[s-2],direction:e?1:-1,name:i};case"B":return{axis:"z",layerIndices:[1],direction:e?-1:1,name:i}}switch(t.toUpperCase()){case"U":return{axis:"y",layerIndices:[s-1],direction:e?1:-1,name:i};case"D":return{axis:"y",layerIndices:[0],direction:e?-1:1,name:i};case"R":return{axis:"x",layerIndices:[s-1],direction:e?1:-1,name:i};case"L":return{axis:"x",layerIndices:[0],direction:e?-1:1,name:i};case"F":return{axis:"z",layerIndices:[s-1],direction:e?1:-1,name:i};case"B":return{axis:"z",layerIndices:[0],direction:e?-1:1,name:i};default:return null}}static getInverseMove(t){let e=t.name;return t.name.endsWith("'")?e=t.name.slice(0,-1):t.name.endsWith("2")?e=t.name:e=`${t.name}'`,{axis:t.axis,layerIndices:[...t.layerIndices],direction:t.direction===1?-1:1,name:e,turns:t.turns||1}}}class Xr{constructor(){nt(this,"history",[])}recordMove(t){t&&this.history.push(t)}clear(){this.history=[]}getHistory(){return[...this.history]}static invertMove(t){return t.endsWith("'")?t.slice(0,-1):t.endsWith("2")?t:t+"'"}static parseMove(t){let e=t,n=1;return t.endsWith("'")?(e=t.slice(0,-1),n=3):t.endsWith("2")&&(e=t.slice(0,-1),n=2),{base:e,amount:n}}static formatMove(t,e){const n=e%4;return n===0?null:n===1?t:n===2?t+"2":n===3?t+"'":null}static optimizeMoves(t){if(t.length===0)return[];let e=[...t],n=!0;for(;n;){n=!1;const i=[];for(let s=0;s<e.length;s++){if(s<e.length-1){const a=this.parseMove(e[s]),o=this.parseMove(e[s+1]);if(a.base===o.base){const l=this.formatMove(a.base,a.amount+o.amount);l&&i.push(l),s++,n=!0;continue}}i.push(e[s])}e=i}return e}getOptimizedSolution(){if(this.history.length===0)return[];const t=this.history.slice().reverse().map(e=>Xr.invertMove(e));return Xr.optimizeMoves(t)}}class Jr{constructor(t){nt(this,"cube");nt(this,"pivot");nt(this,"sound");nt(this,"tracker",new Xr);nt(this,"isTracking",!0);nt(this,"isRotating",!1);nt(this,"queue",[]);nt(this,"animationDuration",420);nt(this,"recoilAngle",.045);nt(this,"originalGroupRotation",new qe);nt(this,"onMoveStart");nt(this,"onMoveComplete");this.cube=t,this.pivot=new ve,this.pivot.name="RotationPivot",this.cube.group.add(this.pivot),this.sound=new qm}applyMove(t){return new Promise(e=>{if(this.isRotating){this.queue.push({move:t,resolve:e});return}this.executeMove(t,e)})}applyMoveInstant(t){const n=(this.cube.size-1)/2,i=this.cube.cubieSize+this.cube.gap,s=t.layerIndices.map(f=>(f-n)*i),a=[],o=i*.45;for(const f of this.cube.cubies){const u=f.position[t.axis];s.some(c=>Math.abs(u-c)<o)&&a.push(f)}this.pivot.rotation.set(0,0,0),this.pivot.position.set(0,0,0),this.pivot.quaternion.identity();for(const f of a)this.pivot.attach(f);const l=t.turns||1,h=Math.PI/2*t.direction*l;this.pivot.rotation[t.axis]=h,this.pivot.updateMatrixWorld(!0),this.finishMove(a)}executeMove(t,e){this.isRotating=!0,this.onMoveStart&&this.onMoveStart(t),this.sound.playTurnStart();const i=(this.cube.size-1)/2,s=this.cube.cubieSize+this.cube.gap,a=t.layerIndices.map(v=>(v-i)*s),o=[],l=s*.45;for(const v of this.cube.cubies){const m=v.position[t.axis];a.some(y=>Math.abs(m-y)<l)&&o.push(v)}this.pivot.rotation.set(0,0,0),this.pivot.position.set(0,0,0),this.pivot.quaternion.identity();for(const v of o)this.pivot.attach(v);this.cube.isRotating=!0;const h=t.turns||1,f=Math.PI/2*t.direction*h,u=this.animationDuration*(h===2?1.35:1),c=performance.now();this.originalGroupRotation.copy(this.cube.group.rotation);const d=-t.direction*this.recoilAngle,p=v=>{const m=v-c,g=Math.min(m/u,1),y=1-Math.pow(1-g,3),_=f*y;t.axis==="x"?this.pivot.rotation.x=_:t.axis==="y"?this.pivot.rotation.y=_:t.axis==="z"&&(this.pivot.rotation.z=_);const S=Math.sin(g*Math.PI)*Math.pow(1-g,.7),T=d*S;if(t.axis==="x"?this.cube.group.rotation.x=this.originalGroupRotation.x+T:t.axis==="y"?this.cube.group.rotation.y=this.originalGroupRotation.y+T:t.axis==="z"&&(this.cube.group.rotation.z=this.originalGroupRotation.z+T),g<1)requestAnimationFrame(p);else if(t.axis==="x"?this.pivot.rotation.x=f:t.axis==="y"?this.pivot.rotation.y=f:t.axis==="z"&&(this.pivot.rotation.z=f),this.pivot.updateMatrixWorld(!0),this.cube.group.rotation.copy(this.originalGroupRotation),this.cube.group.updateMatrixWorld(!0),this.finishMove(o),this.isRotating=!1,this.sound.playSnap(),this.isTracking&&this.tracker.recordMove(t.name),this.onMoveComplete&&this.onMoveComplete(t),e&&e(),this.queue.length>0){const w=this.queue.shift();this.executeMove(w.move,w.resolve)}};requestAnimationFrame(p)}finishMove(t){const n=(this.cube.size-1)/2,i=this.cube.cubieSize+this.cube.gap;for(const s of t)this.cube.group.attach(s),s.position.x=(Math.round(s.position.x/i+n)-n)*i,s.position.y=(Math.round(s.position.y/i+n)-n)*i,s.position.z=(Math.round(s.position.z/i+n)-n)*i,this.snapQuaternion(s),s.updateMatrixWorld(!0);this.cube.group.updateMatrixWorld(!0),this.cube.isRotating=!1,this.cube.applyFocusMode(this.cube.currentFocusMode)}snapQuaternion(t){const n=new ie().makeRotationFromQuaternion(t.quaternion).elements,i=new R(n[0],n[1],n[2]),s=new R(n[4],n[5],n[6]),a=new R(n[8],n[9],n[10]),o=h=>{h.x=Math.round(h.x),h.y=Math.round(h.y),h.z=Math.round(h.z),h.normalize()};o(i),o(s),o(a);const l=new ie().makeBasis(i,s,a);t.quaternion.setFromRotationMatrix(l)}parseNotation(t){const e=Zi.parseToken(t,this.cube.size);return e.length>0?e[0]:null}generateScramble(t=20){if(this.cube.size===4){const s=["U","U'","U2","D","D'","D2","R","R'","R2","L","L'","L2","F","F'","F2","B","B'","B2","Rw","Rw'","Rw2","Lw","Lw'","Lw2","Uw","Uw'","Uw2","Dw","Dw'","Dw2","Fw","Fw'","Fw2","Bw","Bw'","Bw2"],a=[];let o="";for(let l=0;l<t;l++){let h=null,f="";do f=s[Math.floor(Math.random()*s.length)],h=this.parseNotation(f);while(!h||h.axis===o);o=h.axis,a.push(f)}return a.map(l=>this.parseNotation(l)).filter(Boolean)}const e=["U","U'","D","D'","R","R'","L","L'","F","F'","B","B'"],n=[];let i="";for(let s=0;s<t;s++){let a="",o=null;do a=e[Math.floor(Math.random()*e.length)],o=this.parseNotation(a);while(!o||o.axis===i);i=o.axis,n.push(o)}return n}}class Zm{constructor(t,e,n,i,s){nt(this,"domElement");nt(this,"camera");nt(this,"cube");nt(this,"rotator");nt(this,"controls");nt(this,"raycaster");nt(this,"mouse");nt(this,"allowFaceRotation",!1);nt(this,"onTargetInteracted");nt(this,"isPointerDown",!1);nt(this,"startPointerPos",new Et);nt(this,"selectedCubie",null);nt(this,"hitNormal",null);nt(this,"dragThreshold",12);this.domElement=t,this.camera=e,this.cube=n,this.rotator=i,this.controls=s,this.raycaster=new Um,this.mouse=new Et,this.bindEvents()}bindEvents(){this.domElement.addEventListener("pointerdown",this.onPointerDown.bind(this),{capture:!0}),window.addEventListener("pointermove",this.onPointerMove.bind(this),{capture:!0}),window.addEventListener("pointerup",this.onPointerUp.bind(this),{capture:!0}),window.addEventListener("pointercancel",this.onPointerUp.bind(this),{capture:!0})}updateMousePos(t){const e=this.domElement.getBoundingClientRect();this.mouse.x=(t.clientX-e.left)/e.width*2-1,this.mouse.y=-((t.clientY-e.top)/e.height)*2+1,this.raycaster.setFromCamera(this.mouse,this.camera)}onPointerDown(t){if(this.rotator.isRotating){t.stopPropagation();return}if(this.updateMousePos(t),!this.allowFaceRotation){if(this.cube.targetIndicatorGroup.visible&&this.onTargetInteracted){const n=this.raycaster.intersectObjects(this.cube.targetIndicatorGroup.children,!0),i=this.raycaster.intersectObjects(this.cube.cubies,!1);let s=n.length>0;if(!s&&i.length>0){const a=i[0].object,o=this.cube.cubieSize+this.cube.gap,l=(this.cube.size-1)/2,h=Math.round(a.position.x/o+l),f=Math.round(a.position.y/o+l),u=Math.round(a.position.z/o+l);s=this.cube.activeTargets.some(c=>c.x===h&&c.y===f&&c.z===u)}if(s){this.onTargetInteracted(),this.controls.enabled=!1,t.stopPropagation(),t.stopImmediatePropagation();return}}this.controls.enabled=!0,this.isPointerDown=!1,this.selectedCubie=null;return}const e=this.raycaster.intersectObjects(this.cube.cubies,!1);if(e.length>0){const n=e[0];if(!n.face)return;this.selectedCubie=n.object;const i=new Ft().getNormalMatrix(this.selectedCubie.matrixWorld);this.hitNormal=n.face.normal.clone().applyMatrix3(i).normalize(),this.hitNormal.x=Math.round(this.hitNormal.x),this.hitNormal.y=Math.round(this.hitNormal.y),this.hitNormal.z=Math.round(this.hitNormal.z),this.startPointerPos.set(t.clientX,t.clientY),this.isPointerDown=!0,this.controls.enabled=!1,t.stopPropagation(),t.stopImmediatePropagation()}else this.cube.clearStickerHighlight(),this.controls.enabled=!0,this.isPointerDown=!1,this.selectedCubie=null}onPointerMove(t){if(this.updateMousePos(t),!this.allowFaceRotation){if(this.cube.targetIndicatorGroup.visible&&this.raycaster.intersectObjects(this.cube.targetIndicatorGroup.children,!0).length>0){this.domElement.style.cursor="pointer";return}this.domElement.style.cursor="grab";return}if(!this.isPointerDown){const s=this.raycaster.intersectObjects(this.cube.cubies,!1);if(s.length>0&&s[0].face){const a=s[0],o=a.face.materialIndex;this.cube.highlightSticker(a.object,o),this.domElement.style.cursor="pointer"}else this.cube.clearStickerHighlight(),this.domElement.style.cursor="grab";return}if(!this.selectedCubie||!this.hitNormal||(t.stopPropagation(),this.rotator.isRotating))return;const e=t.clientX-this.startPointerPos.x,n=t.clientY-this.startPointerPos.y;if(Math.hypot(e,n)>this.dragThreshold){this.cube.clearStickerHighlight();const s=new Et(e,n),a=this.determineAccurateMove(this.selectedCubie,this.hitNormal,s);a&&this.rotator.applyMove(a),this.resetPointerState()}}onPointerUp(t){this.isPointerDown&&t&&t.stopPropagation(),this.resetPointerState()}resetPointerState(){this.isPointerDown=!1,this.selectedCubie=null,this.hitNormal=null,this.cube.clearStickerHighlight(),this.controls.enabled=!0}determineAccurateMove(t,e,n){const i=this.cube.size,s=(i-1)/2,a=this.cube.cubieSize+this.cube.gap,o=M=>Math.max(0,Math.min(i-1,Math.round(M/a+s))),l={x:o(t.position.x),y:o(t.position.y),z:o(t.position.z)};let h,f;Math.abs(e.x)>.5?(h=new R(0,1,0),f=new R(0,0,1)):Math.abs(e.y)>.5?(h=new R(1,0,0),f=new R(0,0,1)):(h=new R(1,0,0),f=new R(0,1,0));const u=new R;t.getWorldPosition(u);const c=u.clone().project(this.camera),d=u.clone().add(h).project(this.camera),p=u.clone().add(f).project(this.camera),v=new Et(d.x-c.x,-(d.y-c.y)).normalize(),m=new Et(p.x-c.x,-(p.y-c.y)).normalize(),g=n.clone().normalize(),y=g.dot(v),_=g.dot(m);let S;Math.abs(y)>=Math.abs(_)?S=h.clone().multiplyScalar(Math.sign(y)):S=f.clone().multiplyScalar(Math.sign(_));const T=new R().crossVectors(e,S);let w,A;if(Math.abs(T.x)>.5)w="x",A=T.x>0?1:-1;else if(Math.abs(T.y)>.5)w="y",A=T.y>0?1:-1;else if(Math.abs(T.z)>.5)w="z",A=T.z>0?1:-1;else return null;const D=l[w],F=this.getWCANotation(w,D,A,i);return{axis:w,layerIndices:[D],direction:A,name:F}}getWCANotation(t,e,n,i){if(t==="x"){if(e===i-1)return n===-1?"R":"R'";if(e===0)return n===1?"L":"L'";if(i===4){if(e===2)return n===-1?"2R":"2R'";if(e===1)return n===1?"2L":"2L'"}else if(i===3&&e===1)return n===-1?"M'":"M"}else if(t==="y"){if(e===i-1)return n===-1?"U":"U'";if(e===0)return n===1?"D":"D'";if(i===4){if(e===2)return n===-1?"2U":"2U'";if(e===1)return n===1?"2D":"2D'"}else if(i===3&&e===1)return n===1?"E":"E'"}else if(t==="z"){if(e===i-1)return n===-1?"F":"F'";if(e===0)return n===1?"B":"B'";if(i===4){if(e===2)return n===-1?"2F":"2F'";if(e===1)return n===1?"2B":"2B'"}else if(i===3&&e===1)return n===-1?"S":"S'"}return`Move_${t}_${e}_${n}`}}var Bl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function zl(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Gl={exports:{}};(function(r,t){(function(n,i){r.exports=i()})(Bl,function(){return function(e){var n={};function i(s){if(n[s])return n[s].exports;var a=n[s]={i:s,l:!1,exports:{}};return e[s].call(a.exports,a,a.exports,i),a.l=!0,a.exports}return i.m=e,i.c=n,i.i=function(s){return s},i.d=function(s,a,o){i.o(s,a)||Object.defineProperty(s,a,{configurable:!1,enumerable:!0,get:o})},i.n=function(s){var a=s&&s.__esModule?function(){return s.default}:function(){return s};return i.d(a,"a",a),a},i.o=function(s,a){return Object.prototype.hasOwnProperty.call(s,a)},i.p="",i(i.s=33)}([function(e,n,i){var s=i(12),a=i.n(s),o=i(14),l=i(4);const h={f:"s",r:"mprime",u:"eprime",d:"e",l:"m",b:"sprime"},f=F=>{if(typeof F!="string")throw new TypeError("move must be a string");let M=F[0].toLowerCase();if(M==="f")return"front";if(M==="r")return"right";if(M==="u")return"up";if(M==="d")return"down";if(M==="l")return"left";if(M==="b")return"back"};n.a=f;const u=F=>{if(typeof F!="string")throw new TypeError("face must be a string");if(F=F.toLowerCase(),!["front","right","up","down","left","back"].includes(F))throw new Error(`${F} is not valid face`);return F[0]};n.f=u;const c=F=>(F=F.toLowerCase()[0],h[F]);n.g=c;const d=F=>{F=F.toLowerCase();for(let M of Object.keys(h)){let E=h[M];if(F===E)return M}},p=(F,M={})=>{let E=v(F);return M.upperCase&&(E=E.map(z=>z[0].toUpperCase()+z.slice(1))),M.orientation&&(E=_(E,M.orientation)),M.reverse&&(E=D(E)),typeof F=="string"?E.join(" "):E};n.d=p;const v=F=>(typeof F=="string"&&(F=F.split(" ")),F=F.filter(M=>M!==""),F.map(M=>{let E=M.toLowerCase().includes("prime"),z=M.includes("2");return M=M[0],z?M=M[0]+"2":E&&(M=M+"prime"),M}));n.h=v;const m=(F,M,E)=>{E=S(E),E=T(E,F);let z=new o.a(F),k=new o.a(M),$=w(E);A([z,k],$);let Y=new l.a(a()([],z.normal(),k.normal())).getAxis(),W=l.a.getAngle(z.normal(),k.normal());if(Y==="x"&&W>0)return"down";if(Y==="x"&&W<0)return"up";if(Y==="y"&&W>0)return"right";if(Y==="y"&&W<0)return"left";if(W===0)return"front";if(W===Math.PI)return"back"};n.c=m;const g=(F,M,E)=>{E=S(E),E=T(E,F);let z=new o.a(F),k=w(E);A([z],k);let $=new o.a(M),{axis:Y,angle:W}=l.a.getRotationFromNormals(z.normal(),$.normal());z.rotate(Y,W);let tt=k.map(X=>l.a.reverseRotation(X)).reverse();return A([z],tt),z.toString()};n.e=g;const y=(F,M,E)=>{const z=new o.a(F),k=new o.a(M),$=new o.a(E);let Y=z.vector.getAxis(),[W,tt]=[k.vector.getAxis(),$.vector.getAxis()];if([W.toLowerCase(),tt.toLowerCase()].includes(Y.toLowerCase()))throw new Error(`moving ${z} from ${k} to ${$} is not possible.`);let X=u(F).toUpperCase(),ct=l.a.getAngle(k.normal(),$.normal());if(z.vector.getMagnitude()<0&&(ct*=-1),ct===0)return"";if(Math.abs(ct)===Math.PI)return`${X} ${X}`;if(ct<0)return`${X}`;if(ct>0)return`${X}Prime`};n.b=y;const _=(F,M)=>{M=S(M);let E=w(M);return E.reverse().map(z=>l.a.reverseRotation(z)),F.map(z=>{let k=z.toLowerCase().includes("prime"),$=z.includes("2"),Y=z[0]===z[0].toLowerCase(),W=["m","e","s"].includes(z[0].toLowerCase());$&&(z=z.replace("2",""));let tt;if(W){let ct=f(d(z));tt=new o.a(ct)}else{let ct=f(z[0]);tt=new o.a(ct)}A([tt],E);let X;return W?X=c(tt.toString()):X=tt.toString()[0],Y||(X=X.toUpperCase()),$&&(X=X+"2"),k&&!W&&(X+="prime"),X})};function S(F){let M={};return Object.keys(F).forEach(E=>{M[E.toLowerCase()]=F[E].toLowerCase()}),M}function T(F,M){let E=Object.keys(F);if(E.length<=1&&["front","back"].includes(E[0]))throw new Error(`Orientation object "${F}" is ambiguous. Please specify one of these faces: "up", "right", "down", "left"`);let z=F;return F={},E.forEach(k=>{["front","back"].includes(k)||(F[k]=z[k])}),F.front=M.toLowerCase(),F}function w(F){if(Object.keys(F)<=1)throw new Error(`Orientation object "${F}" is ambiguous. Please specify 2 faces.`);let M=Object.keys(F),E=M.map(Y=>new o.a(F[Y])),z=M.map(Y=>new o.a(Y)),k=l.a.getRotationFromNormals(E[0].normal(),E[0].orientTo(z[0]).normal());E[1].rotate(k.axis,k.angle);let $=l.a.getRotationFromNormals(E[1].normal(),E[1].orientTo(z[1]).normal());if(Math.abs($.angle)===Math.PI){let Y=new o.a(M[0]).vector.getAxis();$.axis=Y}return[k,$]}function A(F,M){for(let E of F)for(let z of M)E.rotate(z.axis,z.angle)}function D(F){const M=[];for(let E of F)E=E.includes("prime")?E[0]:E[0]+"prime",M.push(E);return typeof moves=="string"?M.join(" "):M}},function(e,n,i){i.d(n,"a",function(){return h});var s=i(6),a=i(2),o=i(0);const l="fffffffffrrrrrrrrruuuuuuuuudddddddddlllllllllbbbbbbbbb";class h{static Solved(){return new h(l)}static FromMoves(u){const c=h.Solved();return c.move(u),c}static Scrambled(){let u=h.Solved(),c=h.getRandomMoves(25);return u.move(c),u}static reverseMoves(u){return h.transformMoves(u,{reverse:!0})}static transformMoves(u,c={}){return i.i(o.d)(u,c)}static getRandomMoves(u=25){let c=[],d=["F","Fprime","R","Rprime","U","Uprime","D","Dprime","L","Lprime","B","Bprime"];for(;c.length<u;){for(let p=0;p<u-c.length;p++){let v=~~(Math.random()*d.length);c.push(d[v])}c=i.i(a.a)(c).split(" ")}return c.join(" ")}constructor(u){if(u.length!==9*6)throw new Error("Wrong number of colors provided");this._notationToRotation={f:{axis:"z",mag:-1},r:{axis:"x",mag:-1},u:{axis:"y",mag:-1},d:{axis:"y",mag:1},l:{axis:"x",mag:1},b:{axis:"z",mag:1},m:{axis:"x",mag:1},e:{axis:"y",mag:1},s:{axis:"z",mag:-1}},this._build(u)}getFace(u){if(typeof u!="string")throw new Error(`"face" must be a string (received: ${u})`);u=u.toLowerCase()[0];let c,d,p,v,m;if(u==="f")[c,d,p,v]=["Y","X",-1,1],m=this._cubies.filter(g=>g.getZ()===1);else if(u==="r")[c,d,p,v]=["Y","Z",-1,-1],m=this._cubies.filter(g=>g.getX()===1);else if(u==="u")[c,d,p,v]=["Z","X",1,1],m=this._cubies.filter(g=>g.getY()===1);else if(u==="d")[c,d,p,v]=["Z","X",-1,1],m=this._cubies.filter(g=>g.getY()===-1);else if(u==="l")[c,d,p,v]=["Y","Z",-1,1],m=this._cubies.filter(g=>g.getX()===-1);else if(u==="b")[c,d,p,v]=["Y","X",-1,-1],m=this._cubies.filter(g=>g.getZ()===-1);else if(["m","e","s"].includes(u))return this._getMiddleCubiesForMove(u);return m.sort((g,y)=>{let _=g[`get${c}`]()*p,S=g[`get${d}`]()*v,T=y[`get${c}`]()*p,w=y[`get${d}`]()*v;return _<T?-1:_>T?1:S<w?-1:1})}getCubie(u){return this._cubies.find(c=>{if(u.length!=c.faces().length)return!1;for(let d of u)if(!c.faces().includes(d))return!1;return!0})}corners(){return this._cubies.filter(u=>u.isCorner())}edges(){return this._cubies.filter(u=>u.isEdge())}middles(){return this._cubies.filter(u=>u.isMiddle())}move(u,c={}){typeof u=="string"&&(u=u.split(" ")),u=i.i(o.d)(u,c);for(let d of u){let p=d[0];if(!p)continue;let v=d.toLowerCase().includes("prime"),m=p===p.toLowerCase(),g=d.includes("2"),{axis:y,mag:_}=this._getRotationForFace(p),S=this.getFace(p);if(v&&(_*=-1),g&&(_*=2),m){let T=i.i(o.g)(p),w=this._getMiddleCubiesForMove(T);S=[...S,...w]}for(let T of S)T.rotate(y,_)}}isSolved(){return this.toString()===l}toString(){let u="",c=["front","right","up","down","left","back"];for(let d of c){let p=this.getFace(d);for(let v of p)u+=v.getColorOfFace(d)}return u}clone(){return new h(this.toString())}_build(u){this._cubies=[],this._populateCube();let c=this._parseColors(u);for(let d of Object.keys(c)){let p=c[d];this._colorFace(d,p)}}_populateCube(){for(let u=-1;u<=1;u++)for(let c=-1;c<=1;c++)for(let d=-1;d<=1;d++){if(u===0&&c===0&&d===0)continue;let p=new s.a({position:[u,c,d]});this._cubies.push(p)}}_parseColors(u){let c={front:[],right:[],up:[],down:[],left:[],back:[]},d;for(let p=0;p<u.length;p++){let v=u[p];p<9?d="front":p<9*2?d="right":p<9*3?d="up":p<9*4?d="down":p<9*5?d="left":d="back",c[d].push(v)}return c}_colorFace(u,c){let d=this.getFace(u);for(let p=0;p<c.length;p++)d[p].colorFace(u,c[p])}_getRotationForFace(u){if(typeof u!="string")throw new Error(`"face" must be a string (received: ${u})`);return u=u.toLowerCase(),{axis:this._notationToRotation[u].axis,mag:this._notationToRotation[u].mag*Math.PI/2}}_getMiddleCubiesForMove(u){u=u[0].toLowerCase();let c;return u==="m"?c=["left","right"]:u==="e"?c=["up","down"]:u==="s"&&(c=["front","back"]),this._cubies.filter(d=>!d.hasFace(c[0])&&!d.hasFace(c[1]))}}},function(e,n,i){i.d(n,"a",function(){return l});var s=i(19),a=i.n(s);const o={F:"B",R:"L",U:"D"},l=h=>{typeof h=="string"&&(h=h.split(" "));const f={compare(u,c){return u[0]===c[0]},combine(u,c){const d=u.includes("2")?2:u.includes("prime")?-1:1,p=c.includes("2")?2:c.includes("prime")?-1:1;let v=d+p;if(v===4&&(v=0),v===-2&&(v=2),v===3&&(v=-1),v===0)return"";let m=v===2?"2":v===-1?"prime":"";return`${u[0]}${m}`},cancel(u){return u===""},ignore(u,c){return o[u[0]]===c[0]||o[c[0]]===u[0]}};return a()(h,f).join(" ")}},function(e,n,i){i.d(n,"a",function(){return o});var s=i(1),a=i(0);class o{constructor(h,f={}){this.cube=typeof h=="string"?new s.a(h):h,this.options=f,this.partition={},this.partitions=[],this.totalMoves=[],this._afterEachCallbacks=[]}move(h,f){typeof h=="string"&&(h=h.split(" ")),this.cube.move(h,f),h=i.i(a.d)(h,f);for(let u of h)this.totalMoves.push(u)}afterEach(h){this._afterEachCallbacks.push(h)}_triggerAfterEach(...h){this._afterEachCallbacks.forEach(f=>f(...h))}_solve(h={}){this.partition={},this.partition.cubies=h;let{corner:f,edge:u}=h;return this.partition.caseNumber=this._getCaseNumber({corner:f,edge:u}),this._solveCase(this.partition.caseNumber,{corner:f,edge:u}),this.partition.moves=this.totalMoves,this.totalMoves=[],this._overrideAfterEach||this._triggerAfterEach(this.partition,this.phase),this.partition}_solveCase(h,f={}){let{corner:u,edge:c}=f;this[`_solveCase${h}`]({corner:u,edge:c})}}},function(e,n,i){i.d(n,"a",function(){return m});var s=i(22),a=i.n(s),o=i(12),l=i.n(o),h=i(26),f=i.n(h),u=i(27),c=i.n(u),d=i(28),p=i.n(d);const v={x:f.a,y:c.a,z:p.a};class m{static FromString(y){return new m(y.split(" ").map(_=>parseInt(_)))}static areEqual(y,_){return y[0]===_[0]&&y[1]===_[1]&&y[2]===_[2]}static getAngle(y,_){let S=a()(y,_),T=l()([],y,_),w=new m(T).getMagnitude();return w?S*w:S}static getRotationFromNormals(y,_){let S=new m(l()([],y,_)).getAxis(),T=m.getAngle(y,_);if(!S){let w=["x","y","z"];w.splice(w.indexOf(new m(y).getAxis()),1),S=w[0]}return{axis:S,angle:T}}static reverseRotation(y){return y.angle*=-1,y}constructor(y){this.set(y)}toArray(){return this.vector}set(y){typeof y>"u"||(this.vector=y.map(_=>Math.round(_)))}setX(y){this.vector[0]=y}setY(y){this.vector[1]=y}setZ(y){this.vector[2]=y}getX(){return this.toArray()[0]}getY(){return this.toArray()[1]}getZ(){return this.toArray()[2]}isAxis(){let y=0;for(let _ of this.vector)_===0&&(y+=1);return y===2}getAxis(){if(this.isAxis()){if(this.vector[0]!==0)return"x";if(this.vector[1]!==0)return"y";if(this.vector[2]!==0)return"z"}}getMagnitude(){if(this.isAxis())return this[`get${this.getAxis().toUpperCase()}`]()}rotate(y,_){return y=y.toLowerCase(),this.set(v[y]([],this.vector,[0,0,0],_)),this}}},function(e,n,i){i.d(n,"a",function(){return a});var s=i(15);class a extends s.a{solve({corner:l,edge:h}){return this._solve({corner:l,edge:h})}}},function(e,n,i){i.d(n,"a",function(){return o});var s=i(4),a=i(14);class o{static FromFaces(h){let f=new s.a([0,0,0]),u={};for(let c of h){if(!c)continue;let d=new a.a(c),p=d.vector.getAxis().toUpperCase();f[`set${p}`](d.vector.getMagnitude()),u[c.toLowerCase()]=d.toString()[0].toLowerCase()}return new o({position:f.toArray(),colorMap:u})}constructor({position:h,colorMap:f={}}){this.position(h),this.colorMap={},Object.keys(f).forEach(u=>{let c=f[u];this.colorFace(u,c)})}clone(){return new o({position:this.position(),colorMap:this.colorMap})}position(h){if(typeof h>"u")return this.vector?this.vector.toArray():this.vector;this.vector=new s.a(h)}getX(){return this.vector.getX()}getY(){return this.vector.getY()}getZ(){return this.vector.getZ()}isCorner(){return Object.keys(this.colorMap).length===3}isEdge(){return Object.keys(this.colorMap).length===2}isMiddle(){return Object.keys(this.colorMap).length===1}colors(){return Object.keys(this.colorMap).map(h=>this.colorMap[h])}hasColor(h){h=h.toLowerCase();for(let f of Object.keys(this.colorMap))if(this.colorMap[f]===h)return!0;return!1}hasFace(h){return h=h.toLowerCase(),Object.keys(this.colorMap).includes(h)}colorFace(h,f){return h=h.toLowerCase(),f=f.toLowerCase(),this.colorMap[h]=f,this}getColorOfFace(h){return h=h.toLowerCase(),this.colorMap[h]}getFaceOfColor(h){return h=h.toLowerCase(),Object.keys(this.colorMap).find(f=>this.colorMap[f]===h)}faces(){return Object.keys(this.colorMap)}rotate(h,f){this.vector.rotate(h,f);let u={};for(let c of Object.keys(this.colorMap)){let d=this.colorMap[c],v=new a.a(c).rotate(h,f).normal().join(" "),m=a.a.FromNormal(v).toString().toLowerCase();u[m]=d}this.colorMap={},Object.keys(u).forEach(c=>this.colorFace(c,u[c]))}}},function(e,n,i){i.d(n,"a",function(){return f});var s=i(3),a=i(1),o=i(0);const l="u",h=u=>a.a.reverseMoves(u);class f extends s.a{constructor(...c){super(...c),this.phase="cross"}solve(){let c=this._getCrossEdges();for(let d of c){let p=this._solve({edge:d});this.partitions.push(p)}return this.partitions}isSolved(){let c=this._getCrossEdges();for(let d of c)if(!this.isEdgeSolved(d))return!1;return!0}isEdgeSolved(c){let d=c.colors().find(g=>g!=="u");const v=c.faces().find(g=>g!=="up")[0]===d;return c.getColorOfFace("up")==="u"&&v}_getCrossEdges(){return this.cube.edges().filter(c=>c.hasColor(l))}_getCaseNumber({edge:c}){if(c.getColorOfFace("up")===l)return 1;if(c.getColorOfFace("down")===l)return 2;if(c.faces().includes("up"))return 3;if(c.faces().includes("down"))return 4;let d=c.getFaceOfColor(l),p=c.getFaceOfColor(c.colors().find(m=>m!==l)),v=i.i(o.c)(d,p,{up:"up"});if(v==="right")return 5;if(v==="left")return 6}_solveCase1({edge:c}){if(this.isEdgeSolved(c))return;let d=c.faces().find(p=>p!=="up");this.move(`${d} ${d}`,{upperCase:!0}),this._solveCase2({edge:c})}_solveCase2({edge:c}){let d=this._case1And2Helper({edge:c},2);this.move(d,{upperCase:!0})}_solveCase3({edge:c}){let d=this._case3And4Helper({edge:c},3);this.move(d,{upperCase:!0}),this._solveCase5({edge:c})}_solveCase4({edge:c}){let d=i.i(o.b)("down",c.getFaceOfColor("u"),i.i(o.a)(c.getColorOfFace("down")));this.move(d,{upperCase:!0});let p=h(c.getFaceOfColor("u"));this.move(p,{upperCase:!0}),this._solveCase5({edge:c})}_solveCase5({edge:c}){let d=this._case5And6Helper({edge:c},5);this.move(d,{upperCase:!0})}_solveCase6({edge:c}){let d=this._case5And6Helper({edge:c},6);this.move(d,{upperCase:!0})}_case1And2Helper({edge:c},d){let p=d===1?"up":"down",v=c.faces().find(y=>y!==p),m=i.i(o.a)(c.getColorOfFace(v)),g=i.i(o.b)(p,v,m);if(d===2){let y=i.i(o.f)(m);g+=` ${y} ${y}`}return g}_case3And4Helper({edge:c},d){let p=c.faces().find(v=>!["up","down"].includes(v));return d===4&&(p=h(p)),p}_case5And6Helper({edge:c},d){let p=c.colors().find(_=>_!=="u"),v=c.getFaceOfColor(p),m=i.i(o.a)(p),g=i.i(o.b)("up",v,m),y=i.i(o.f)(v);return d===6&&(y=h(y)),`${h(g)} ${y} ${g}`}_getPartitionBefore({edge:c}){return{edge:c.clone()}}_getPartitionAfter({edge:c}){return{edge:c}}}},function(e,n,i){i.d(n,"a",function(){return c});var s=i(1),a=i(15),o=i(34),l=i(35),h=i(36),f=i(0);const u=d=>s.a.reverseMoves(d);class c extends a.a{constructor(...p){super(...p),this.subCaseOptions=Object.assign(this.options,{_overrideAfterEach:!0})}solve(){return this.partitions=[],this.getAllPairs().forEach(({corner:v,edge:m})=>{let g=this._solve({corner:v,edge:m});this.partitions.push(g)}),this.partitions}isSolved(){let p=this.getAllPairs();for(let v of p)if(!this.isPairSolved(v))return!1;return!0}getAllPairs(){let p=this.cube.corners().filter(g=>g.hasColor("u")),v=this.cube.edges().filter(g=>!g.hasColor("u")&&!g.hasColor("d")),m=[];for(let g of v){let y=p.find(_=>{let S=g.colors();return _.hasColor(S[0])&&_.hasColor(S[1])});m.push({edge:g,corner:y})}return m}_getCaseNumber({corner:p,edge:v}){if(p.faces().includes("down")){if(v.faces().includes("down"))return 1;if(!v.faces().includes("down")&&!v.faces().includes("up"))return 2}if(p.faces().includes("up")){if(v.faces().includes("down"))return 3;if(!v.faces().includes("down")&&!v.faces().includes("up"))return 4}throw new Error("Could not find a top level F2L case")}_solveCase1({corner:p,edge:v}){let g=new o.a(this.cube,this.subCaseOptions).solve({corner:p,edge:v});this.totalMoves=g.moves,this.partition.caseNumber=[this.partition.caseNumber,g.caseNumber]}_solveCase2({corner:p,edge:v}){let g=new l.a(this.cube,this.subCaseOptions).solve({corner:p,edge:v});this.totalMoves=g.moves,this.partition.caseNumber=[this.partition.caseNumber,g.caseNumber]}_solveCase3({corner:p,edge:v}){let g=new h.a(this.cube,this.subCaseOptions).solve({corner:p,edge:v});this.totalMoves=g.moves,this.partition.caseNumber=[this.partition.caseNumber,g.caseNumber]}_solveCase4({corner:p,edge:v}){if(this.isPairSolved({corner:p,edge:v}))return;let m;p.faces().includes(v.faces()[0])&&p.faces().includes(v.faces()[1])?m=new o.a(this.cube,this.subCaseOptions):m=new l.a(this.cube,this.subCaseOptions);let g=p.faces().filter(T=>T!=="up"),_=i.i(f.c)(g[0],g[1],{up:"down"})==="right"?g[1]:g[0];this.move(`${_} D ${u(_)}`,{upperCase:!0});let S=m.solve({corner:p,edge:v});this.partition.caseNumber=[this.partition.caseNumber,S.caseNumber],this.totalMoves=[...this.totalMoves,...S.moves]}}},function(e,n,i){i.d(n,"a",function(){return l}),i(1);var s=i(3),a=i(0);const o="00000000";class l extends s.a{constructor(...f){super(...f),this.phase="oll",this.algorithms={[o]:"",21000110:"F R U RPrime UPrime FPrime",21211010:"F R U RPrime UPrime FPrime F R U RPrime UPrime FPrime",10201020:"R U2 RPrime UPrime R U RPrime UPrime R UPrime RPrime","01112000":"F U R UPrime RPrime FPrime",11102120:"F U R UPrime RPrime U R UPrime RPrime FPrime",1121e4:"RPrime UPrime FPrime U F R",11102021:"FPrime LPrime UPrime L U LPrime UPrime L U F",10011110:"R L2 BPrime L BPrime LPrime B2 L BPrime L RPrime","00202121":"LPrime R2 B RPrime B R B2 RPrime B RPrime L","01111111":"F U R UPrime RPrime FPrime L F U FPrime UPrime LPrime",21212101:"F U R UPrime RPrime FPrime R B U BPrime UPrime RPrime",21211111:"F R U RPrime UPrime FPrime B U L UPrime LPrime BPrime",20201010:"R U2 R2 UPrime R2 UPrime R2 U2 R","01101110":"R B RPrime L U LPrime UPrime R BPrime RPrime",21002120:"LPrime BPrime L RPrime UPrime R U LPrime B L",21001100:"RPrime F R U RPrime UPrime FPrime U R","01000100":"R U RPrime UPrime MPrime U R UPrime rPrime","01010101":"M U R U RPrime UPrime M2 U R UPrime rPrime",10211021:"F R U RPrime UPrime R U RPrime UPrime FPrime B U L UPrime LPrime BPrime",11000120:"R U RPrime UPrime RPrime F R FPrime",10000020:"LPrime BPrime R B L BPrime RPrime B",20001e3:"B LPrime BPrime R B L BPrime RPrime","00112001":"RPrime UPrime RPrime F R FPrime U R",21112111:"R U2 RPrime RPrime F R FPrime U2 RPrime F R FPrime",10002101:"R U2 RPrime RPrime F R FPrime R U2 RPrime",21110101:"M U R U RPrime UPrime MPrime RPrime F R FPrime",11212010:"F LPrime U2 L U2 L F2 LPrime F","01110020":"R U RPrime U R UPrime RPrime UPrime RPrime F R FPrime",10012100:"RPrime UPrime R UPrime RPrime U R U R BPrime RPrime B",10112021:"RPrime UPrime R UPrime RPrime U FPrime U F R","01110121":"F U R UPrime RPrime FPrime F U FPrime UPrime FPrime L F LPrime","01112101":"F U R UPrime RPrime FPrime B U BPrime UPrime SPrime U B UPrime bPrime",21212e3:"lPrime U2 L U LPrime U l","01212020":"r U RPrime U R U2 rPrime","00202020":"R U RPrime U R U2 RPrime",10101e3:"RPrime UPrime R URprime RPrime U2 R","01001021":"RPrime U R U2 RPrime UPrime FPrime U F U R",10200101:"R UPrime RPrime U2 R U B UPrime BPrime UPrime RPrime",21102011:"r U RPrime U R UPrime RPrime U R U2 rPrime",21112010:"lPrime UPrime L UPrime LPrime U L UPrime LPrime U2 l",11100011:"r U2 RPrime UPrime R UPrime rPrime",11012e3:"F R UPrime RPrime UPrime R U RPrime FPrime",11001011:"lPrime UPrime L UPrime LPrime U2 l","01010000":"r U RPrime UPrime M U R UPrime RPrime","01002110":"R U RPrime UPrime BPrime RPrime F R FPrime B","01202120":"L FPrime LPrime UPrime L F LPrime FPrime U F",11001110:"RPrime F R U RPrime FPrime R F UPrime FPrime",102e5:"R2 D RPrime U2 R DPrime RPrime U2 RPrime",20112011:"RPrime U2 R2 U RPrime U R U2 BPrime RPrime B",10000121:"R U BPrime UPrime RPrime U R B RPrime",11000021:"RPrime UPrime F U R UPrime RPrime FPrime R","01100120":"L FPrime LPrime UPrime L U F UPrime LPrime",11112020:"RPrime F R2 FPrime U2 FPrime U2 F RPrime",20110100:"BPrime RPrime B LPrime BPrime R R BPrime RPrime B2 L",20100101:"B L BPrime R B L2 B L B2 RPrime","01101011":"FPrime UPrime F L FPrime LPrime U L F LPrime",21012020:"F U FPrime RPrime F R UPrime RPrime FPrime R"}}isSolved(){return this.getOllString()===o}solve(){return this._solve()}_getCaseNumber(){return this.getOllString()}_solveCase(f){let u=this.findPattern(f),c=this.getAlgorithm(u),d=this._getFrontFace(f,u);this.move(c,{orientation:{up:"down",front:d}})}getOllString(){let f=[];return this._getOllCubies().forEach(c=>{let d=this._getCubieOrientation(c);f.push(d)}),f.join("")}findPattern(f){typeof f>"u"&&(f=this.getOllString());for(let u=0;u<4;u++){if(typeof this.algorithms[f]=="string")return f;f=this._rotateOllStringLeft(f)}throw new Error(`No pattern found for oll string "${f}"`)}getAlgorithm(f){if(typeof f>"u"&&(f=this.getPattern(f)),typeof this.algorithms[f]>"u")throw new Error(`No algorithm found for pattern "${f}"`);return this.algorithms[f]}_getOllCubies(){return[["front","down","right"],["front","down"],["front","down","left"],["left","down"],["left","down","back"],["back","down"],["back","down","right"],["right","down"]].map(u=>this.cube.getCubie(u))}_getCubieOrientation(f){if(f.getColorOfFace("down")==="d")return 0;if(f.isEdge())return 1;let[u,c]=f.faces().filter(v=>v!=="down"),p=i.i(a.c)(u,c,{up:"down"})==="right"?c:u;return f.getColorOfFace(p)==="d"?1:2}_getFrontFace(f,u){let c=["front","left","back","right"];for(let d=0;d<4;d++){if(f===u)return c[d];f=this._rotateOllStringLeft(f)}throw new Error(`OLL string "${f}" does not resolve to the pattern "${u}"`)}_rotateOllStringLeft(f){return f.slice(2)+f.slice(0,2)}_getPartitionBefore(){return this.getOllString()}_getPartitionAfter(){return null}}},function(e,n,i){i.d(n,"a",function(){return l});var s=i(3),a=i(0);const o="0 0 0 0 0 0 0 0";class l extends s.a{constructor(...f){super(...f),this.phase="pll",this.algorithms={[o]:"","2 -1 1 -1 1 0 0 2":"R2 F2 RPrime BPrime R F2 RPrime B RPrime","-1 1 -1 2 2 0 0 1":"R BPrime R F2 RPrime B R F2 R2","1 -1 2 2 0 0 1 -1":"R UPrime R U R U R UPrime RPrime UPrime R2","-1 1 -1 1 0 0 2 2":"R2 U R U RPrime UPrime RPrime UPrime RPrime U RPrime","2 2 2 2 2 2 2 2":"M M U M M U2 M M U M M","0 1 1 1 1 0 2 2":"R U RPrime UPrime RPrime F R2 UPrime RPrime UPrime R U RPrime FPrime","1 0 2 0 1 0 0 0":"R U2 RPrime UPrime R U2 LPrime U RPrime UPrime L","0 2 2 0 1 1 1 1":"F R UPrime RPrime UPrime R U RPrime FPrime R U RPrime UPrime RPrime F R FPrime","1 -1 -1 2 -1 -1 1 0":"RPrime U2 R U2 RPrime F R U RPrime UPrime RPrime FPrime R2","0 1 -1 -1 2 -1 -1 1":"R UPrime RPrime UPrime R U R D RPrime UPrime R DPrime RPrime U2 RPrime","0 2 -1 -1 -1 -1 2 0":"RPrime U RPrime UPrime BPrime D BPrime DPrime B2 RPrime BPrime R B R","2 -1 -1 -1 -1 2 0 0":"RPrime UPrime FPrime R U RPrime UPrime RPrime F R2 UPrime RPrime UPrime R U RPrime U R","-1 2 2 2 -1 2 0 2":"L U LPrime B2 uPrime B UPrime BPrime U BPrime u B2","2 -1 2 0 2 -1 2 2":"RPrime UPrime R B2 u BPrime U B UPrime B uPrime B2","2 -1 1 1 0 1 1 -1":"R2 uPrime R UPrime R U RPrime u R2 B UPrime BPrime","1 0 1 1 -1 2 -1 1":"R2 u RPrime U RPrime UPrime R uPrime R2 FPrime U F","1 -1 -1 1 1 -1 -1 1":"U RPrime UPrime R UPrime R U R UPrime RPrime U R U R2 UPrime RPrime","0 1 0 0 0 1 0 2":"LPrime U2 L U LPrime U2 R UPrime L U RPrime","1 1 -1 -1 1 1 -1 -1":"R BPrime RPrime F R B RPrime FPrime R B RPrime F R BPrime RPrime FPrime","2 0 2 0 2 0 2 0":"R U RPrime U R U RPrime FPrime R U RPrime UPrime RPrime F R2 UPrime RPrime U2 R UPrime RPrime","0 2 0 2 0 2 0 2":"RPrime U R UPrime RPrime FPrime UPrime F R U RPrime F RPrime FPrime R UPrime R"}}solve(){return this._solve()}_getCaseNumber(){return this.getPllString()}_solveCase(f){let u=this.findPattern(f),c=this.getAlgorithm(u),d=this._getFrontFace(f,u);this.move(c,{orientation:{up:"down",front:d}});let p=this.cube.getCubie(["down","front"]),v="front",m=i.i(a.a)(p.getColorOfFace(v)),g=i.i(a.b)("down",v,m);this.move(g)}isSolved(){return this.cube.isSolved()}getPllString(){let f=[],u=this._getPllCubies(),c=["front","left","back","right"];for(let d=0;d<u.length;d++){let p=u[d],v=u[d+1],m=c[~~(d/2)],g=p.getColorOfFace(m);v||(v=u[0]);let y=v.getColorOfFace(m),_=i.i(a.a)(g),S=i.i(a.a)(y),T=i.i(a.c)(_,S,{up:"down"});T==="front"&&(T=0),T==="right"&&(T=1),T==="left"&&(T=-1),T==="back"&&(T=2),f.push(T)}return f.join(" ")}findPattern(f){let u=f;typeof f>"u"&&(f=this.getPllString());for(let c=0;c<4;c++){if(typeof this.algorithms[f]=="string")return f;f=this._rotatePllStringLeft(f)}throw new Error(`No pattern found for pll string "${u}"`)}getAlgorithm(f){if(typeof f>"u"&&(f=this.findPattern(f)),typeof this.algorithms[f]>"u")throw new Error(`No algorithm found for pattern "${f}"`);return this.algorithms[f]}_getPllCubies(){return[["front","down","right"],["front","down"],["front","down","left"],["left","down"],["left","down","back"],["back","down"],["back","down","right"],["right","down"]].map(u=>this.cube.getCubie(u))}_getCubiePermutation(f){let u=f.faces().find(v=>v!=="down"),c=i.i(a.a)(f.getColorOfFace(u)),d=i.i(a.b)("down",u,c);d=d.toLowerCase();let p;return d===""?p=0:d.includes("prime")?p=1:d.split(" ").length>1?p=2:p=-1,p}_rotatePllStringLeft(f){let u=f.split(" ").map(c=>parseInt(c));return[...u.slice(2),...u.slice(0,2)].join(" ")}_getFrontFace(f,u){let c=["front","left","back","right"];for(let d=0;d<4;d++){if(f===u)return c[d];f=this._rotatePllStringLeft(f)}throw new Error(`OLL string "${f}" does not resolve to the pattern "${u}"`)}}},function(e,n,i){e.exports=function(){return/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-PRZcf-nqry=><]/g}},function(e,n){e.exports=i;function i(s,a,o){var l=a[0],h=a[1],f=a[2],u=o[0],c=o[1],d=o[2];return s[0]=h*d-f*c,s[1]=f*u-l*d,s[2]=l*c-h*u,s}},function(e,n){var i=e.exports={},s,a;function o(){throw new Error("setTimeout has not been defined")}function l(){throw new Error("clearTimeout has not been defined")}(function(){try{typeof setTimeout=="function"?s=setTimeout:s=o}catch{s=o}try{typeof clearTimeout=="function"?a=clearTimeout:a=l}catch{a=l}})();function h(_){if(s===setTimeout)return setTimeout(_,0);if((s===o||!s)&&setTimeout)return s=setTimeout,setTimeout(_,0);try{return s(_,0)}catch{try{return s.call(null,_,0)}catch{return s.call(this,_,0)}}}function f(_){if(a===clearTimeout)return clearTimeout(_);if((a===l||!a)&&clearTimeout)return a=clearTimeout,clearTimeout(_);try{return a(_)}catch{try{return a.call(null,_)}catch{return a.call(this,_)}}}var u=[],c=!1,d,p=-1;function v(){!c||!d||(c=!1,d.length?u=d.concat(u):p=-1,u.length&&m())}function m(){if(!c){var _=h(v);c=!0;for(var S=u.length;S;){for(d=u,u=[];++p<S;)d&&d[p].run();p=-1,S=u.length}d=null,c=!1,f(_)}}i.nextTick=function(_){var S=new Array(arguments.length-1);if(arguments.length>1)for(var T=1;T<arguments.length;T++)S[T-1]=arguments[T];u.push(new g(_,S)),u.length===1&&!c&&h(m)};function g(_,S){this.fun=_,this.array=S}g.prototype.run=function(){this.fun.apply(null,this.array)},i.title="browser",i.browser=!0,i.env={},i.argv=[],i.version="",i.versions={};function y(){}i.on=y,i.addListener=y,i.once=y,i.off=y,i.removeListener=y,i.removeAllListeners=y,i.emit=y,i.prependListener=y,i.prependOnceListener=y,i.listeners=function(_){return[]},i.binding=function(_){throw new Error("process.binding is not supported")},i.cwd=function(){return"/"},i.chdir=function(_){throw new Error("process.chdir is not supported")},i.umask=function(){return 0}},function(e,n,i){i.d(n,"a",function(){return o});var s=i(4);const a={front:"0 0 1",right:"1 0 0",up:"0 1 0",down:"0 -1 0",left:"-1 0 0",back:"0 0 -1"};class o{static FromNormal(h){return typeof h=="string"&&(h=s.a.FromString(h).toArray()),new o(o.getFace(h))}static getNormal(h){return s.a.FromString(a[h]).toArray()}static getFace(h){typeof h=="string"&&(h=s.a.FromString(h).toArray());for(let f of Object.keys(a))if(h.join(" ")===a[f])return f}constructor(h){if(typeof h!="string")throw new Error(`"face" must be a string (received: ${h})`);h=h.toLowerCase(),this.vector=s.a.FromString(a[h])}normal(){return this.vector.toArray()}toString(){return o.getFace(this.normal())}orientTo(h){typeof h=="string"&&(h=new o(h));let{axis:f,angle:u}=s.a.getRotationFromNormals(this.normal(),h.normal());return this.vector.rotate(f,u),this}rotate(h,f){return this.vector.rotate(h,f),this}}o.FRONT=new o("FRONT"),o.RIGHT=new o("RIGHT"),o.UP=new o("UP"),o.DOWN=new o("DOWN"),o.LEFT=new o("LEFT"),o.BACK=new o("BACK")},function(e,n,i){i.d(n,"a",function(){return h});var s=i(3),a=i(1),o=i(0);const l=f=>a.a.reverseMoves(f);class h extends s.a{constructor(...u){super(...u),this.phase="f2l"}colorsMatch({corner:u,edge:c}){let d=c.colors();return!!(u.colors().includes(d[0])&&u.colors().includes(d[1]))}isPairSolved({corner:u,edge:c}){if(!this.isPairMatched({corner:u,edge:c})||u.getFaceOfColor("u")!=="up")return!1;for(let d of c.colors())if(c.getFaceOfColor(d)!==i.i(o.a)(d))return!1;return!0}isPairMatched({corner:u,edge:c}){if(!this.colorsMatch({corner:u,edge:c}))return!1;for(let d of c.colors())if(u.getFaceOfColor(d)!==c.getFaceOfColor(d))return!1;return!0}isPairSeparated({corner:u,edge:c}){if(!this.colorsMatch({corner:u,edge:c})||["up","down"].includes(u.getFaceOfColor("u"))||!c.faces().includes("down"))return!1;let d=u.colors().find(v=>v!=="u"&&u.getFaceOfColor(v)!=="down");return c.getFaceOfColor(d)!=="down"?!1:i.i(o.c)(u.getFaceOfColor(d),c.getFaceOfColor(u.getColorOfFace("down")),{up:"up"})==="back"}solveMatchedPair({corner:u,edge:c}){if(!this.isPairMatched({corner:u,edge:c}))throw new Error("Pair is not matched");let d=c.colors().find(w=>c.getFaceOfColor(w)!=="down"),p=i.i(o.c)(c.getFaceOfColor(d),u.getFaceOfColor("u"),{up:"down"})==="left",v=i.i(o.a)(d),m=u.getFaceOfColor(d),g=i.i(o.e)(v,p?"left":"right",{up:"down"}),y=i.i(o.b)("down",m,g),_=p?v:l(v),T=[y,_,p?"DPrime":"D",l(_)].join(" ");return this.move(T,{upperCase:!0}),T}solveSeparatedPair({corner:u,edge:c}){if(!this.isPairSeparated({corner:u,edge:c}))throw new Error("Pair is not separated");let d=c.colors().find(T=>c.getFaceOfColor(T)!=="down"),p=i.i(o.c)(u.getFaceOfColor("u"),c.getFaceOfColor(d),{up:"down"}).toUpperCase()==="LEFT",v=u.getFaceOfColor("u"),m=i.i(o.a)(d),g=i.i(o.b)("down",v,m),y=i.i(o.f)(m);y=p?l(y):y;let S=[g,y,p?"DPrime":"D",l(y)].join(" ");return this.move(S,{upperCase:!0}),S}_getPartitionBefore({corner:u,edge:c}){return{corner:u.clone(),edge:c.clone()}}_getPartitionAfter({corner:u,edge:c}){return{corner:u,edge:c}}}},function(e,n,i){i.d(n,"a",function(){return c});var s=i(1),a=i(7),o=i(8),l=i(9),h=i(10),f=i(0),u=i(2);class c{constructor(p,v){if(p instanceof s.a)this.cube=p;else if(typeof p=="string")p.split(" ").length>1||p.length<=6?(this.cube=s.a.Solved(),this.cube.move(p)):this.cube=new s.a(p);else throw new Error('"cubeState" is not a valid cubeState. Please provide a list of scramble moves or a string representing a cube state');this.options=v,this.phases=["cross","f2l","oll","pll"],this.progress={},this.phases.forEach(g=>this.progress[g]=[]);const m=(g,y)=>{this._updateProgress(g,y)};this.currentPhase=null,this.currentSolver=null,this.crossSolver=new a.a(this.cube,this.options),this.f2lSolver=new o.a(this.cube,this.options),this.ollSolver=new l.a(this.cube,this.options),this.pllSolver=new h.a(this.cube,this.options),this.afterEach("all",m)}afterEach(p,v){if(typeof p=="function"?(v=p,p="all"):typeof p=="string"&&(p==="all"?p=this.phases.slice():p=[p]),typeof v!="function")throw new Error('"afterEach" callback is not a function.');for(let m of p)if(!this.phases.includes(m))throw new Error(`Phase "${m}" isn't recognized. Please specify "cross", "f2l", "oll", "pll", or "all".`);for(let m of p)this[`${m}Solver`].afterEach(v)}solve(){this.currentPhase="cross",this.currentSolver=this.crossSolver,this.crossSolver.solve(),this.currentPhase="f2l",this.currentSolver=this.f2lSolver,this.f2lSolver.solve(),this.currentPhase="oll",this.currentSolver=this.ollSolver,this.ollSolver.solve(),this.currentPhase="pll",this.currentSolver=this.pllSolver,this.pllSolver.solve()}getMoves(){let p=[];return Object.keys(this.progress).forEach(v=>{this.progress[v].forEach(g=>p.push(...g.moves))}),p=i.i(f.h)(p),p.join(" ")}getPartitions(){let p={};return Object.keys(this.progress).forEach(m=>{let g=this.progress[m];if(g.length===1)p[m]=i.i(u.a)(g[0].moves);else{let y=[];this.progress[m].forEach(_=>{y.push(i.i(u.a)(_.moves))}),p[m]=y}}),p}isCrossEdgeSolved(p){return this.crossSolver.isEdgeSolved(p)}isF2LPairSolved({corner:p,edge:v}){return this.f2lSolver.isPairSolved({corner:p,edge:v})}isOLLSolved(){return this.ollSolver.isSolved()}isPLLSolved(){return this.pllSolver.isSolved()}_updateProgress(p,v){this.progress[v].push(p)}}},function(e,n,i){(function(s){function a(){var o={modifiers:{reset:[0,0],bold:[1,22],dim:[2,22],italic:[3,23],underline:[4,24],inverse:[7,27],hidden:[8,28],strikethrough:[9,29]},colors:{black:[30,39],red:[31,39],green:[32,39],yellow:[33,39],blue:[34,39],magenta:[35,39],cyan:[36,39],white:[37,39],gray:[90,39]},bgColors:{bgBlack:[40,49],bgRed:[41,49],bgGreen:[42,49],bgYellow:[43,49],bgBlue:[44,49],bgMagenta:[45,49],bgCyan:[46,49],bgWhite:[47,49]}};return o.colors.grey=o.colors.gray,Object.keys(o).forEach(function(l){var h=o[l];Object.keys(h).forEach(function(f){var u=h[f];o[f]=h[f]={open:"\x1B["+u[0]+"m",close:"\x1B["+u[1]+"m"}}),Object.defineProperty(o,l,{value:h,enumerable:!1})}),o}Object.defineProperty(s,"exports",{enumerable:!0,get:a})}).call(n,i(32)(e))},function(e,n,i){let s,a;const o={cancel(){return!1},ignore(){return!1}};class l{constructor(u,c){this.options=Object.assign({},o,c),this.options.DEBUG&&(s=i(20),a=c.DEBUG),this.input=u.slice(),this.output=[]}run(){if(this.input.length<=1)return this.input;this.temp=[this.input.shift()];let u,c,d;for(;this.temp.length>0;){h(()=>{console.log(s.bold("========= START =========")),this._logInfo(),console.log()});let p,v;if(this.temp.length===1){for(p=0,v=this.input[p];p<this.input.length&&this.options.ignore(this.temp[0],v);)v=this.input[++p];p<this.input.length&&this.temp.push(v)}if(h(()=>d=this.temp.slice()),this.temp.length===0){h(()=>{console.log(s.green("breaking")),console.log(s.bold("========= END =========")),console.log()});break}if(this.temp.length===1){this.output.push(this.temp.pop()),this.populateTempForward(),h(()=>{console.log(s.green("continuing")),this._logInfo(),console.log(s.bold("========= END =========")),console.log()});continue}if(this.options.compare(this.temp[0],this.temp[1])){p!==void 0&&this.input.splice(p,1);const m=this.options.combine(this.temp[0],this.temp[1]);h(()=>{u="Combining:",c=m}),this.temp=this.options.cancel(m)?[]:[m],this.populateTempBackward(),this.temp.length===0&&this.populateTempForward()}else this.output.push(this.temp.shift()),p!==void 0&&(p>0?this.temp=this.input.splice(0,1):this.input.splice(p,1)),h(()=>u="Skipping:");h(()=>{console.log(s.green(u),d),console.log(s.green("value:"),c),console.log(),this._logInfo(),console.log(s.bold("========= END =========")),console.log(),u=null,c=null,d=null})}return h(()=>{console.log(s.bold.green("========= FINAL =========")),this._logInfo(),console.log(s.bold.green("========= FINAL =========")),console.log()}),this.output}populateTempBackward(){this.output.length>0&&this.temp.unshift(this.output.pop())}populateTempForward(){this.input.length>0&&this.temp.push(this.input.shift())}_logInfo(){console.log(s.bold("output"),this.output),console.log(s.bold("temp"),this.temp),console.log(s.bold("input"),this.input)}}e.exports=l;function h(f){a&&f&&f()}},function(e,n,i){const s=i(18);e.exports=(o,l={})=>(a(o,l),new s(o,l).run());function a(o,l){if(!o)throw new Error("Why are you even importing this.");if(!l.compare)throw new Error("options.compare callback must be present");if(!l.combine)throw new Error("options.combine callback must be present")}},function(e,n,i){(function(s){var a=i(21),o=i(17),l=i(30),h=i(29),f=i(31),u=Object.defineProperties,c=s.platform==="win32"&&!/^xterm/i.test(s.env.TERM);function d(_){this.enabled=!_||_.enabled===void 0?f:_.enabled}c&&(o.blue.open="\x1B[94m");var p=function(){var _={};return Object.keys(o).forEach(function(S){o[S].closeRe=new RegExp(a(o[S].close),"g"),_[S]={get:function(){return m.call(this,this._styles.concat(S))}}}),_}(),v=u(function(){},p);function m(_){var S=function(){return g.apply(S,arguments)};return S._styles=_,S.enabled=this.enabled,S.__proto__=v,S}function g(){var _=arguments,S=_.length,T=S!==0&&String(arguments[0]);if(S>1)for(var w=1;w<S;w++)T+=" "+_[w];if(!this.enabled||!T)return T;var A=this._styles,D=A.length,F=o.dim.open;for(c&&(A.indexOf("gray")!==-1||A.indexOf("grey")!==-1)&&(o.dim.open="");D--;){var M=o[A[D]];T=M.open+T.replace(M.closeRe,M.open)+M.close}return o.dim.open=F,T}function y(){var _={};return Object.keys(p).forEach(function(S){_[S]={get:function(){return m.call(this,[S])}}}),_}u(d.prototype,y()),e.exports=new d,e.exports.styles=o,e.exports.hasColor=h,e.exports.stripColor=l,e.exports.supportsColor=f}).call(n,i(13))},function(e,n,i){var s=/[|\\{}()[\]^$+*?.]/g;e.exports=function(a){if(typeof a!="string")throw new TypeError("Expected a string");return a.replace(s,"\\$&")}},function(e,n,i){e.exports=l;var s=i(24),a=i(25),o=i(23);function l(h,f){var u=s(h[0],h[1],h[2]),c=s(f[0],f[1],f[2]);a(u,u),a(c,c);var d=o(u,c);return d>1?0:Math.acos(d)}},function(e,n){e.exports=i;function i(s,a){return s[0]*a[0]+s[1]*a[1]+s[2]*a[2]}},function(e,n){e.exports=i;function i(s,a,o){var l=new Float32Array(3);return l[0]=s,l[1]=a,l[2]=o,l}},function(e,n){e.exports=i;function i(s,a){var o=a[0],l=a[1],h=a[2],f=o*o+l*l+h*h;return f>0&&(f=1/Math.sqrt(f),s[0]=a[0]*f,s[1]=a[1]*f,s[2]=a[2]*f),s}},function(e,n){e.exports=i;function i(s,a,o,l){var h=o[1],f=o[2],u=a[1]-h,c=a[2]-f,d=Math.sin(l),p=Math.cos(l);return s[0]=a[0],s[1]=h+u*p-c*d,s[2]=f+u*d+c*p,s}},function(e,n){e.exports=i;function i(s,a,o,l){var h=o[0],f=o[2],u=a[0]-h,c=a[2]-f,d=Math.sin(l),p=Math.cos(l);return s[0]=h+c*d+u*p,s[1]=a[1],s[2]=f+c*p-u*d,s}},function(e,n){e.exports=i;function i(s,a,o,l){var h=o[0],f=o[1],u=a[0]-h,c=a[1]-f,d=Math.sin(l),p=Math.cos(l);return s[0]=h+u*p-c*d,s[1]=f+u*d+c*p,s[2]=a[2],s}},function(e,n,i){var s=i(11),a=new RegExp(s().source);e.exports=a.test.bind(a)},function(e,n,i){var s=i(11)();e.exports=function(a){return typeof a=="string"?a.replace(s,""):a}},function(e,n,i){(function(s){var a=s.argv,o=a.indexOf("--"),l=function(h){h="--"+h;var f=a.indexOf(h);return f!==-1&&(o!==-1?f<o:!0)};e.exports=function(){return"FORCE_COLOR"in s.env?!0:l("no-color")||l("no-colors")||l("color=false")?!1:l("color")||l("colors")||l("color=true")||l("color=always")?!0:s.stdout&&!s.stdout.isTTY?!1:s.platform==="win32"||"COLORTERM"in s.env?!0:s.env.TERM==="dumb"?!1:!!/^screen|^xterm|^vt100|color|ansi|cygwin|linux/i.test(s.env.TERM)}()}).call(n,i(13))},function(e,n){e.exports=function(i){return i.webpackPolyfill||(i.deprecate=function(){},i.paths=[],i.children||(i.children=[]),Object.defineProperty(i,"loaded",{enumerable:!0,get:function(){return i.l}}),Object.defineProperty(i,"id",{enumerable:!0,get:function(){return i.i}}),i.webpackPolyfill=1),i}},function(e,n,i){Object.defineProperty(n,"__esModule",{value:!0});var s=i(16),a=i(2);i.d(n,"Solver",function(){return s.a});var o=i(6);i.d(n,"Cubie",function(){return o.a});var l=i(1);i.d(n,"RubiksCube",function(){return l.a});var h=i(7);i.d(n,"CrossSolver",function(){return h.a});var f=i(8);i.d(n,"F2LSolver",function(){return f.a});var u=i(9);i.d(n,"OLLSolver",function(){return u.a});var c=i(10);i.d(n,"PLLSolver",function(){return c.a}),i.d(n,"algorithmShortener",function(){return a.a}),n.default=(d,p={})=>{let v=new s.a(d,p);return v.solve(),p.partitioned?v.getPartitions():i.i(a.a)(v.getMoves())}},function(e,n,i){i.d(n,"a",function(){return h});var s=i(1),a=i(5),o=i(0);const l=f=>s.a.reverseMoves(f);class h extends a.a{_getCaseNumber({corner:u,edge:c}){if(this.isPairMatched({corner:u,edge:c}))return 1;if(this.isPairSeparated({corner:u,edge:c}))return 2;let d;c.faces().forEach(m=>{u.faces().includes(m)&&m!=="down"&&(d=m)});let p=u.colors().find(m=>m!=="u"&&m!==u.getColorOfFace("down")),v=c.colors().find(m=>c.getFaceOfColor(m)!=="down");return u.getFaceOfColor("u")==="down"?d?u.getColorOfFace(d)===c.getColorOfFace(d)?3:4:5:p===v?d?6:7:d?d===u.getFaceOfColor("u")?8:9:10}_solveCase1({corner:u,edge:c}){return this.solveMatchedPair({corner:u,edge:c})}_solveCase2({corner:u,edge:c}){return this.solveSeparatedPair({corner:u,edge:c})}_solveCase3({corner:u,edge:c}){let d=c.faces().find(w=>w!=="down"),p=i.i(o.a)(c.getColorOfFace("down")),v=i.i(o.e)(p,"back",{up:"down"}),m=u.getFaceOfColor(c.getColorOfFace("down")),g=i.i(o.e)(d,m,{up:"down"})==="left",y=i.i(o.b)("down",d,v),_=i.i(o.a)(c.getColorOfFace(d)),S=g?"D":"DPrime";_=g?_:l(_);let T=`${y} ${_} ${_} D D `;T+=`${_} ${S} ${l(_)} ${S} ${_} ${_}`,this.move(T,{upperCase:!0})}_solveCase4({corner:u,edge:c}){let d=c.faces().find(_=>_!=="down"),p=i.i(o.a)(c.getColorOfFace(d)),v=u.faces().find(_=>!c.faces().includes(_)),m=i.i(o.e)(v,d,{up:"down"})==="left",g=i.i(o.b)("down",d,p),y=i.i(o.f)(p);y=m?l(y):y,this.move(`${g} ${y} D D ${l(y)}`,{upperCase:!0}),this.solveSeparatedPair({corner:u,edge:c})}_solveCase5({corner:u,edge:c}){let d=c.colors().find(A=>c.getFaceOfColor(A)!=="down"),p=c.colors().find(A=>c.getFaceOfColor(A)==="down"),v=i.i(o.e)(i.i(o.a)(d),i.i(o.a)(p),{up:"down"})==="right",m=c.getFaceOfColor(d),g=i.i(o.a)(d),y=i.i(o.b)("down",m,g);this.move(y,{upperCase:!0});let _=u.getFaceOfColor(d),S=g,T=i.i(o.b)("down",_,S),w=v?l(g):g;this.move(`${w} ${T} ${l(w)}`,{upperCase:!0}),this.solveMatchedPair({corner:u,edge:c})}_solveCase6({corner:u,edge:c}){let d=c.colors().find(S=>c.getFaceOfColor(S)!=="down"),p=c.getFaceOfColor(d),v=i.i(o.a)(c.getColorOfFace("down")),m=i.i(o.c)(p,u.getFaceOfColor(d),{up:"down"})==="left",g=i.i(o.b)("down",p,v),y=m?v:l(v),_=m?"DPrime":"D";this.move(`${g} ${y} ${_} ${l(y)}`,{upperCase:!0}),this.solveSeparatedPair({corner:u,edge:c})}_solveCase7({corner:u,edge:c}){let d=c.colors().find(w=>c.getFaceOfColor(w)!=="down"),p=u.getFaceOfColor("u"),v=i.i(o.a)(d),m=i.i(o.c)(u.getFaceOfColor(d),u.getFaceOfColor("u"),{up:"down"})==="left",g=i.i(o.b)("down",p,v);this.move(g,{upperCase:!0});let y=c.getFaceOfColor(d),_=u.getFaceOfColor(d),S=m?u.getFaceOfColor("u"):l(u.getFaceOfColor("u")),T=i.i(o.b)("down",y,_);this.move(`${S} ${T} ${l(S)}`,{upperCase:!0}),this.solveMatchedPair({corner:u,edge:c})}_solveCase8({corner:u,edge:c}){let d=c.colors().find(T=>c.getFaceOfColor(T)!=="down"),p=c.colors().find(T=>c.getFaceOfColor(T)==="down"),v=u.getFaceOfColor(p),m=i.i(o.a)(d),g=i.i(o.c)(v,u.getFaceOfColor("u"),{up:"down"})==="left",y=i.i(o.b)("down",v,m),_=g?l(m):m,S=g?"D":"DPrime";this.move(`${y} ${_} ${S} ${l(_)}`,{upperCase:!0}),this.solveSeparatedPair({corner:u,edge:c})}_solveCase9({corner:u,edge:c}){let d=c.colors().find(_=>c.getFaceOfColor(_)==="down"),p=u.getFaceOfColor("u"),v=i.i(o.a)(d),m=i.i(o.c)(u.getFaceOfColor(d),p,{up:"down"})==="left",g=i.i(o.b)("down",p,v),y=m?v:l(v);this.move(`${g} ${y} D D ${l(y)}`,{upperCase:!0}),this.solveSeparatedPair({corner:u,edge:c})}_solveCase10({corner:u,edge:c}){let d=c.colors().find(A=>c.getFaceOfColor(A)!=="down"),p=c.colors().find(A=>c.getFaceOfColor(A)==="down"),v=u.getFaceOfColor("u"),m=i.i(o.a)(p),g=i.i(o.c)(u.getFaceOfColor(p),u.getFaceOfColor("u"),{up:"down"})==="left",y=i.i(o.b)("down",v,m);this.move(y,{upperCase:!0});let _=c.getFaceOfColor(d),S=i.i(o.a)(d),T=g?m:l(m),w=i.i(o.b)("down",_,S);this.move(`${T} ${w} ${l(T)}`,{upperCase:!0}),this.solveSeparatedPair({corner:u,edge:c})}}},function(e,n,i){i.d(n,"a",function(){return h});var s=i(1),a=i(5),o=i(0);const l=f=>s.a.reverseMoves(f);class h extends a.a{_getCaseNumber({corner:u,edge:c}){let d=u.faces().filter(w=>w!=="down"),p=c.faces(),v=i.i(o.c)(d[0],d[1],{up:"down"}),m=i.i(o.c)(p[0],p[1],{up:"down"}),g=v==="right"?d[1]:d[0],y=m==="right"?p[1]:p[0];if(u.getFaceOfColor("u")==="down")return u.getColorOfFace(g)===c.getColorOfFace(y)?1:2;let _=u.colors().find(w=>w!=="u"&&w!==u.getColorOfFace("down")),T=i.i(o.c)(u.getFaceOfColor(_),u.getFaceOfColor("u"),{up:"down"})==="left"?c.getColorOfFace(y):c.colors().find(w=>c.getFaceOfColor(w)!==y);return _===T?3:4}_solveCase1({corner:u,edge:c}){let d=c.colors()[0],p=u.getFaceOfColor(d),v=c.getFaceOfColor(d),m=i.i(o.b)("down",p,v);this.move(m,{upperCase:!0});let[g,y]=c.faces(),S=i.i(o.c)(g,y,{up:"down"})==="right"?y:g;this.move(`${S} DPrime ${l(S)}`,{upperCase:!0}),this.solveMatchedPair({corner:u,edge:c})}_solveCase2({corner:u,edge:c}){let d=u.getFaceOfColor(c.colors()[0]),p=c.getFaceOfColor(c.colors()[1]),v=i.i(o.b)("down",d,p);this.move(v,{upperCase:!0});let m=i.i(o.c)(c.faces()[0],c.faces()[1],{up:"down"}),g=c.faces()[m==="right"?1:0];this.move(`${g} D ${l(g)} DPrime`,{upperCase:!0}),this.move(`${g} D ${l(g)}`,{upperCase:!0}),this.solveSeparatedPair({corner:u,edge:c})}_solveCase3({corner:u,edge:c}){this._case3And4Helper({corner:u,edge:c},3)}_solveCase4({corner:u,edge:c}){this._case3And4Helper({corner:u,edge:c},4)}_case3And4Helper({corner:u,edge:c},d){let p=u.getColorOfFace("down"),v=u.colors().find(D=>![p,"u"].includes(D)),m=d===3?v:p,g=i.i(o.c)(u.getFaceOfColor(v),u.getFaceOfColor("u"),{up:"down"})==="left",y=u.getFaceOfColor("u"),_=c.getFaceOfColor(m),S=i.i(o.b)("down",y,_),T=g?_:l(_),w=g?"DPrime":"D";w=d===4?l(w):w,this.move(`${S} ${T} ${w} ${l(T)}`,{upperCase:!0}),this[`solve${d===3?"Matched":"Separated"}Pair`]({corner:u,edge:c})}}},function(e,n,i){i.d(n,"a",function(){return h});var s=i(1),a=i(5),o=i(0);const l=f=>s.a.reverseMoves(f);class h extends a.a{_getCaseNumber({corner:u,edge:c}){return u.getColorOfFace("up")==="u"?1:2}_solveCase1({corner:u,edge:c}){let d=u.faces().filter(D=>D!=="up"),p=i.i(o.c)(d[0],d[1],{up:"down"}),[v,m]=p==="right"?d:d.reverse(),g=c.faces().find(D=>D!=="down"),y=c.getColorOfFace(g),_=i.i(o.e)(u.getFaceOfColor(y),y===u.getColorOfFace(m)?"right":"left",{up:"down"}),S=y===u.getColorOfFace(v),T=i.i(o.b)("down",g,_),w=S?m:l(v),A=S?"DPrime":"D";this.move(`${T} ${w} ${A} ${l(w)}`,{upperCase:!0}),this.solveMatchedPair({corner:u,edge:c})}_solveCase2({corner:u,edge:c}){let d=u.colors().find(A=>A!=="u"&&u.getFaceOfColor(A)!=="up"),p=c.faces().find(A=>A!=="down"),v=c.getColorOfFace(p),m=d!==v,g=u.getFaceOfColor(m?d:"u"),y=i.i(o.b)("down",p,g),_=i.i(o.c)(u.getFaceOfColor(d),u.getFaceOfColor("u"),{up:"down"})==="left",S=_?"DPrime":"D",T=u.getFaceOfColor("u");T=_?l(T):T,this.move(`${y} ${T} ${S} ${l(T)}`,{upperCase:!0}),this[`solve${m?"Matched":"Separated"}Pair`]({corner:u,edge:c})}}}])})})(Gl);var Jm=Gl.exports;const Qm=zl(Jm);var Hl={exports:{}};(function(r,t){(function(e,n){r.exports=n()})(Bl,function(){function e(B,I){var H,x=Object.keys(B);return Object.getOwnPropertySymbols&&(H=Object.getOwnPropertySymbols(B),I&&(H=H.filter(function(C){return Object.getOwnPropertyDescriptor(B,C).enumerable})),x.push.apply(x,H)),x}function n(B){for(var I=1;I<arguments.length;I++){var H=arguments[I]!=null?arguments[I]:{};I%2?e(Object(H),!0).forEach(function(x){var C,L;C=B,x=H[L=x],L in C?Object.defineProperty(C,L,{value:x,enumerable:!0,configurable:!0,writable:!0}):C[L]=x}):Object.getOwnPropertyDescriptors?Object.defineProperties(B,Object.getOwnPropertyDescriptors(H)):e(Object(H)).forEach(function(x){Object.defineProperty(B,x,Object.getOwnPropertyDescriptor(H,x))})}return B}function i(B,I){if(!(B instanceof I))throw new TypeError("Cannot call a class as a function")}function s(B,I){for(var H=0;H<I.length;H++){var x=I[H];x.enumerable=x.enumerable||!1,x.configurable=!0,"value"in x&&(x.writable=!0),Object.defineProperty(B,x.key,x)}}function a(B,I,H){return I&&s(B.prototype,I),B}function o(B){return(o=Object.setPrototypeOf?Object.getPrototypeOf:function(I){return I.__proto__||Object.getPrototypeOf(I)})(B)}function l(B,I){return(l=Object.setPrototypeOf||function(H,x){return H.__proto__=x,H})(B,I)}function h(B,I){return!I||typeof I!="object"&&typeof I!="function"?function(H){if(H===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return H}(B):I}function f(B){var I=function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}();return function(){var H,x=o(B);return h(this,I?(H=o(this).constructor,Reflect.construct(x,arguments,H)):x.apply(this,arguments))}}function u(B,I){return function(H){if(Array.isArray(H))return H}(B)||function(H,x){var C=H==null?null:typeof Symbol<"u"&&H[Symbol.iterator]||H["@@iterator"];if(C!=null){var L,O,U=[],K=!0,et=!1;try{for(C=C.call(H);!(K=(L=C.next()).done)&&(U.push(L.value),!x||U.length!==x);K=!0);}catch(lt){et=!0,O=lt}finally{try{K||C.return==null||C.return()}finally{if(et)throw O}}return U}}(B,I)||function(H,x){if(H){if(typeof H=="string")return c(H,x);var C=Object.prototype.toString.call(H).slice(8,-1);return(C=C==="Object"&&H.constructor?H.constructor.name:C)==="Map"||C==="Set"?Array.from(H):C==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(C)?c(H,x):void 0}}(B,I)||function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function c(B,I){(I==null||I>B.length)&&(I=B.length);for(var H=0,x=new Array(I);H<I;H++)x[H]=B[H];return x}function d(B,I){return Math.floor(Math.random()*(I-B+1))+B}function p(B,I){var H=B.slice(0);H[I[0]]=B[I[I.length-1]];for(var x=1;x<I.length;x+=1)H[I[x]]=B[I[x-1]];return H}function v(B,I,H){for(var x=3<arguments.length&&arguments[3]!==void 0&&arguments[3],C=kt(I.length),L=Math.floor(B/C),O=B%C,U=[],K=0;K<H;K+=1)U.push(-1);for(var et=1;et<I.length;et+=1)for(var lt=O%(et+1),O=Math.floor(O/(et+1));0<lt;)Vt(I,0,et),--lt;var ot=I.length-1;if(x)for(var vt=0;vt<H;vt+=1){var bt=N(H-1-vt,ot+1);0<=L-bt&&(U[vt]=I[I.length-1-ot],L-=bt,--ot)}else for(var at=H-1;0<=at;--at){var Nt=N(at,ot+1);0<=L-Nt&&(U[at]=I[ot],L-=Nt,--ot)}return U}function m(B){return/^([FRUBLDfrubldxyzMSE][2']?\s*)+$/.test(B)}function g(B){B=B.reduce(function(C,L){var O=L.charAt(0),U=P[L.charAt(1)];if(b[O]){for(var K=0;K<=U;K+=1)C=C.concat(b[O]);return C}return C.concat(L)},[]);for(var I=[],H=[],x=B.length-1;0<=x;--x)(function(C){var L=B[C].charAt(0),O=P[B[C].charAt(1)];if("xyz".includes(L)){H.unshift(B[C]);for(var U=0;U<=O;U+=1)I=I.map(function(K){return V[L]["FRUBLD".indexOf(K[0])]+K.charAt(1)})}else I.unshift(B[C])})(x);return[I,H]}function y(x){var I=1<arguments.length&&arguments[1]!==void 0&&arguments[1];if(!m(x))throw new Error("Invalid algorithm provided to algorithm parser");var H=[],x=(C=u(g(x.match(/[FRUBLDfrubldxyzMSE][2']?/g)),2))[0],C=C[1];return x.forEach(function(U){var O="FRUBLD".indexOf(U.charAt(0)),U=P[U.charAt(1)];H.push(3*O+U)}),I?[H,C]:H}function _(B){var I="";return B.forEach(function(H){switch(I+=" ",I+="FRUBLD".charAt(Math.floor(H/3)),H%3){case 1:I+="2";break;case 2:I+="'"}}),I.trim()}function S(B,I){var H=Math.floor(I/3),x=Ht[H],C=I%3,L=G(B,I);if((H===0||H===3)&&C%2==0)for(var O=0;O<4;O+=1)L[x[O]]=(L[x[O]]+1)%2;return L}function T(B,I){var H=Math.floor(I/3),x=It[H],C=I%3,L=mt(B,I);if(H!==2&&H!==5&&C%2==0)for(var O=0;O<4;O+=1)L[x[O]]=(L[x[O]]+(O+1)%2+1)%3;return L}function w(B){return new Q({name:B.name,moves:B.moves,defaultIndex:Rt([0,1,2,3,4,5,6,7],B.affected,B.reversed),size:B.size||kt(8)/kt(8-B.affected.length),getVector:function(I){return v(I,B.affected.slice(),8,B.reversed)},cubieMove:mt,getIndex:function(I){return Rt(I,B.affected,B.reversed)}})}function A(B){return new Q({name:B.name,moves:B.moves,defaultIndex:Rt([0,1,2,3,4,5,6,7,8,9,10,11],B.affected,B.reversed),size:B.size||kt(12)/kt(12-B.affected.length),getVector:function(I){return v(I,B.affected.slice(),12,B.reversed)},cubieMove:G,getIndex:function(I){return Rt(I,B.affected,B.reversed)}})}function D(B,I,H){for(var x=[],C=Math.pow(H,I-1),L=Math.pow(H,I-B.length-1),O=0;O<C&&x.length<L;O+=1)(function(U){var K=Ct(U,I,H);B.every(function(et){return K[et]===0})&&x.push(U)})(O);return x}function F(B){return new Q({name:B.name,size:2048,solvedIndexes:D(B.affected,12,2),getVector:function(I){return Ct(I,12,2)},cubieMove:S,getIndex:function(I){return Gt(I,2)}})}function M(B){return new Q({name:B.name,size:2187,solvedIndexes:D(B.affected,8,3),getVector:function(I){return Ct(I,8,3)},cubieMove:T,getIndex:function(I){return Gt(I,3)}})}function E(B){return Wt.solve({scramble:B})}function z(B){return ae.solve({scramble:B})}function k(B){return _e.solve({scramble:B})}function $(B){return Ze.solve({scramble:B})}function Y(B,I){for(var H,x,C,L,O=2<arguments.length&&arguments[2]!==void 0?arguments[2]:B,U=3<arguments.length&&arguments[3]!==void 0?arguments[3]:I,K=4<arguments.length&&arguments[4]!==void 0&&arguments[4],et=5<arguments.length&&arguments[5]!==void 0&&arguments[5];H=Li(O,2,12),x=Ui(B,12),K&&(x=Cn(x)),C=Li(U,3,8),L=Ui(I,8),et&&(L=Cn(L)),Jt(x)!==Jt(L););return Ci(H,x,C,L)}function W(){return Y([Z,it,q,St],[],[],[rt,pt,Pt,Lt],!1,!0)}function tt(){for(var B,I,H,x;B=Ct(d(0,2048),12,2),H=Ct(d(0,2187),8,3),I=v(d(0,479001600),[0,1,2,3,4,5,6,7,8,9,10,11],12),x=v(d(0,40320),[0,1,2,3,4,5,6,7],8),Jt(I)!==Jt(x););return Ci(B,I,H,x)}function X(){return Y([Z,it,q,St,ut,_t],[rt,pt,Pt,Lt])}function ct(){return Y([],[0,1,2,3,4,5,6,7])}function xt(){return Y([0,1,2,3,4,5,6,7,8,9,10,11],[])}function Tt(){return Y(Di,[],Di,[],!1,!0)}function Kt(){return Y([Z,it,q,St,$t],[rt,pt,Pt,Lt,Mt])}function Zt(){return Y([Z,it,q,St],[rt,pt,Pt,Lt],[],[])}function J(){return Y(jn,Ii,[],Ii)}function st(){return Y([Z,it,q,St,$t],Fi,[],Fi)}var yt,gt,Dt,Ut,zt=[],kt=function B(I){return I===0||I===1?1:(0<zt[I]||(zt[I]=B(I-1)*I),zt[I])},Ot=[],N=function(B,I){if(B<I)return 0;for(;B>=Ot.length;){for(var H=Ot.length,x=[],C=x[0]=1,L=H-1;C<H;C+=1)x[C]=Ot[L][C-1]+Ot[L][C];x[H]=1,Ot.push(x)}return Ot[B][I]},be=function(B,I,H){for(var x=B[I],C=I;C<H;C+=1)B[C]=B[C+1];B[H]=x},Vt=function(B,I,H){for(var x=B[H],C=H;I<C;--C)B[C]=B[C-1];B[I]=x},Gt=function(B,I){for(var H=0,x=0;x<B.length-1;x+=1)H=I*H+B[x];return H},Ct=function(B,I,H){for(var x=[],C=0,L=I-2;0<=L;--L){var O=B%H;B=Math.floor(B/H),C+=x[L]=O}return x[I-1]=(H-C%H)%H,x},Jt=function(B){for(var I=0,H=B.length-1;0<H;--H)for(var x=H-1;0<=x;--x)B[x]>B[H]&&(I+=1);return I%2},Rt=function(B,I){var H=B.length-1,x=0,C=1,L=[];if(2<arguments.length&&arguments[2]!==void 0&&arguments[2])for(var O=B.length-1;0<=O;--O)0<=I.indexOf(B[O])&&(H=Math.min(H,B[O]),x+=N(B.length-1-O,C),L.unshift(B[O]),C+=1);else for(var U=0;U<B.length;U+=1)0<=I.indexOf(B[U])&&(H=Math.min(H,B[U]),x+=N(U,C),L.push(B[U]),C+=1);for(var K=0,et=L.length-1;0<et;--et){for(var lt=0;L[et]!==I[et];)be(L,0,et),lt+=1;K=(et+1)*K+lt}return kt(I.length)*x+K},P={"":0,2:1,"'":2},b={f:["z","B"],r:["x","L"],u:["y","D"],b:["z'","F"],l:["x'","R"],d:["y'","U"],M:["x'","R","L'"],S:["z","F'","B"],E:["y'","U","D'"]},V={x:"DRFULB",y:"RBULFD",z:"FULBDR"},Z=0,it=1,q=2,St=3,ut=5,_t=7,$t=8,rt=0,pt=1,Pt=2,Lt=3,Mt=4,Ht=[[1,8,5,9],[0,11,4,8],[1,2,3,0],[3,10,7,11],[2,9,6,10],[5,4,7,6]],It=[[1,0,4,5],[0,3,7,4],[0,1,2,3],[3,2,6,7],[2,1,5,6],[5,4,7,6]],ee=function(B,I,H){for(var x=B,C=H[Math.floor(I/3)],L=I%3,O=0;O<=L;O+=1)x=p(x,C);return x},G=function(B,I){return ee(B,I,Ht)},mt=function(B,I){return ee(B,I,It)},j=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],Q=function(){function B(I){var H,x,C,L,O=this;i(this,B),this.name=I.name,this.size=I.size,this.defaultIndex=I.defaultIndex||0,this.solvedIndexes=I.solvedIndexes||[this.defaultIndex],I.doMove&&(this.doMove=function(U,K){return I.doMove(O.table,U,K)}),I.table?this.table=I.table:(x=I.getVector,C=I.cubieMove,L=I.getIndex,H=function(U,K){return U=x(U),U=C(U,K),L(U)},this.createMoveTable(I.size,H,I.moves))}return a(B,[{key:"doMove",value:function(I,H){return this.table[I][H]}},{key:"createMoveTable",value:function(I,H){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:j;this.table=[];for(var C=0;C<I;C+=1)this.table.push([]);for(var L=0;L<I;L+=1)for(var O=0;O<x.length;O+=1){var U,K,et=x[O];this.table[L][et]||(U=H(L,et),K=et-et%3*2+2,this.table[L][et]=U,this.table[U][K]=L)}}}]),B}(),dt=function(){function B(I,H){i(this,B),this.computePruningTable(I,H)}return a(B,[{key:"setPruningValue",value:function(I,H){this.table[I>>3]^=(15^H)<<((7&I)<<2)}},{key:"getPruningValue",value:function(I){return this.table[I>>3]>>((7&I)<<2)&15}},{key:"computePruningTable",value:function(I,H){var x=I.reduce(function(he,Pn){return he*Pn.size},1);this.table=[];for(var C=0;C<x+7>>3;C+=1)this.table.push(-1);for(var L=0,O=0,U=[1],K=1;K<I.length;K+=1)U.push(I[K-1].size*U[K-1]);for(var et,lt,ot,vt=(et=I.map(function(he){return he.solvedIndexes}),lt=[],ot=et.length-1,function he(Pn,re){for(var Be=0;Be<et[re].length;Be+=1){var Ln=Pn.slice(0);Ln.push(et[re][Be]),re===ot?lt.push(Ln):he(Ln,re+1)}}([],0),lt),bt=0;bt<vt.length;bt+=1){for(var at=0,Nt=0;Nt<vt[bt].length;Nt+=1)at+=U[Nt]*vt[bt][Nt];this.setPruningValue(at,0),O+=1}for(;O!==x;){var ne=x/2<O,oe=ne?15:L,Te=ne?L:15;L+=1;for(var Xt=0;Xt<x;Xt+=1)if(this.getPruningValue(Xt)===oe)for(var At=0;At<H.length;At+=1){for(var ue=H[At],qt=Xt,Ae=0,Ie=U.length-1;0<=Ie;--Ie)Ae+=U[Ie]*I[Ie].doMove(Math.floor(qt/U[Ie]),ue),qt%=U[Ie];if(this.getPruningValue(Ae)===Te){if(O+=1,ne){this.setPruningValue(Xt,L);break}this.setPruningValue(Ae,L)}}}}}]),B}(),ft=function(){function B(I){var H=1<arguments.length&&arguments[1]!==void 0?arguments[1]:j;i(this,B),this.createTables=I,this.moves=H}return a(B,[{key:"initialize",value:function(){var I,H,x=this;this.initialized||(this.initialized=!0,I=(H=this.createTables()).moveTables,H=H.pruningTables,this.moveTables=I,this.pruningTables=[],H.forEach(function(C){var L=C.map(function(U){return x.moveTables.map(function(K){return K.name}).indexOf(U)});L.sort(function(U,K){return x.moveTables[U].size-x.moveTables[K].size});var O=[];L.forEach(function(U){return O.push(x.moveTables[U])}),C=new dt(O,x.moves),x.pruningTables.push({pruningTable:C,moveTableIndexes:L})}))}},{key:"handleSolution",value:function(I,H){return{solution:I,indexes:H}}},{key:"search",value:function(I,H,x,C){for(var L=0,O=0;O<this.pruningTables.length;O+=1){for(var U=I[this.pruningTables[O].moveTableIndexes[0]],K=1,et=1;et<this.pruningTables[O].moveTableIndexes.length;et+=1)K*=this.moveTables[this.pruningTables[O].moveTableIndexes[et-1]].size,U+=I[this.pruningTables[O].moveTableIndexes[et]]*K;var lt=this.pruningTables[O].pruningTable.getPruningValue(U);if(H<lt)return!1;L<lt&&(L=lt)}if(L===0)return this.handleSolution(C,I);if(0<H)for(var ot=0;ot<this.moves.length;ot+=1){var vt=this.moves[ot];if(Math.floor(vt/3)!==Math.floor(x/3)&&Math.floor(vt/3)!==Math.floor(x/3)-3){for(var bt=[],at=0;at<I.length;at+=1)bt.push(this.moveTables[at].doMove(I[at],vt));var Nt=this.search(bt,H-1,vt,C.concat([vt]));if(Nt)return Nt}}return!1}},{key:"solve",value:function(I){var H=this;this.initialize(),this.settings=n({maxDepth:22,lastMove:null,format:!0},I);var x,C=this.settings.indexes||[];if(this.settings.scramble){var L=u(y(this.settings.scramble,!0),2),I=L[0],L=L[1];0<L.length&&(x=function(ot){if(!m(ot))throw new Error("Invalid algorithm provided to algorithm parser");return ot.match(/[FRUBLDfrubldxyzMSE][2']?/g).reverse().map(function(at){var bt=at.charAt(0),at=P[at.charAt(1)],at=at-at%3*2+2;return at==1?"".concat(bt,"2"):at==2?"".concat(bt,"'"):bt}).join(" ")}(L.join(" ")));for(var O=0;O<this.moveTables.length;O+=1)C.push(this.moveTables[O].defaultIndex);I.forEach(function(ot){for(var vt=0;vt<C.length;vt+=1)C[vt]=H.moveTables[vt].doMove(C[vt],ot)})}for(var U=0;U<=this.settings.maxDepth;U+=1){var K=this.search(C,U,this.settings.lastMove,[]);if(K){if(this.settings.format){var et=_(K.solution);return x?_(y("".concat(x," ").concat(et))):et}return K}}return!1}}]),B}(),Wt=new ft(function(){return{moveTables:[A({name:"EdgePermutation",affected:[4,5,6,7]}),F({name:"EdgeOrientation",affected:[4,5,6,7]})],pruningTables:[["EdgePermutation"],["EdgeOrientation"]]}}),ae=new ft(function(){return{moveTables:[F({name:"EdgeOrientation",affected:[0,1,2,3,4,5,6,7,8,9,10,11]}),A({name:"EdgePermutation",affected:[5,7]})],pruningTables:[["EdgeOrientation"],["EdgePermutation"]]}}),_e=new ft(function(){return{moveTables:[F({name:"EdgeOrientation",affected:[6,9,10]}),M({name:"CornerOrientation",affected:[5,6]}),A({name:"EdgePermutation",affected:[6,9,10]}),w({name:"CornerPermutation",affected:[5,6]})],pruningTables:[["EdgeOrientation","CornerPermutation"],["CornerOrientation","CornerPermutation"],["EdgePermutation","CornerPermutation"]]}}),Yt=[1,10,4,13,6,7,8,15,16,17],me=new ft(function(){Ut=[];for(var B=0;B<336;B+=1){Ut.push([]);for(var I=0;I<336;I+=1)Ut[B][I]=function(H,x){for(var C=v(H,[0,1,2],12),L=v(x,[3,4,5],12),O=0;O<8;O+=1)if(C[O]!==-1){if(L[O]!==-1)return-1;L[O]=C[O]}return Rt(L,[0,1,2,3,4,5])}(B,I)}return{moveTables:[new Q({name:"slicePermutation",size:24,table:Dt.table}),yt,gt,A({name:"URToDF",size:20160,moves:Yt,affected:[0,1,2,3,4,5]})],pruningTables:[["slicePermutation","parity","URFToDLF"],["slicePermutation","parity","URToDF"]]}},Yt),De=new(function(){(function(H,x){if(typeof x!="function"&&x!==null)throw new TypeError("Super expression must either be null or a function");H.prototype=Object.create(x&&x.prototype,{constructor:{value:H,writable:!0,configurable:!0}}),x&&l(H,x)})(I,ft);var B=f(I);function I(){var H;i(this,I);for(var x=arguments.length,C=new Array(x),L=0;L<x;L++)C[L]=arguments[L];return(H=B.call.apply(B,[this].concat(C))).maxDepth=22,H.solution=null,H}return a(I,[{key:"handleSolution",value:function(H,x){var C=H.slice(-1)[0];if(C%2==0&&Math.floor(C/3)===6&&Math.floor(C/3)===15)return!1;if(C=me.solve({indexes:[x[3],x[4],x[5],Ut[x[6]][x[7]]],maxDepth:this.maxDepth-H.length,lastMove:C,format:!1}),C){if(this.solution=H.concat(C.solution),this.maxDepth<=this.settings.maxDepth)return{solution:this.solution,indexes:x};this.maxDepth=this.solution.length-1}return!1}}]),I}())(function(){return yt=new Q({name:"parity",size:2,table:[[1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1],[0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]]}),gt=w({name:"URFToDLF",affected:[0,1,2,3,4,5]}),Dt=A({name:"slice",affected:[8,9,10,11],reversed:!0}),me.initialize(),{moveTables:[new Q({name:"slicePosition",size:495,table:Dt.table,doMove:function(B,I,H){return Math.floor(B[24*I][H]/24)}}),M({name:"twist",affected:[0,1,2,3,4,5,6,7]}),F({name:"flip",affected:[0,1,2,3,4,5,6,7,8,9,10,11]}),Dt,yt,gt,A({name:"URToUL",affected:[0,1,2]}),A({name:"UBToDF",affected:[3,4,5]})],pruningTables:[["slicePosition","flip"],["slicePosition","twist"]]}}),Ri=function(B){var I=1<arguments.length&&arguments[1]!==void 0?arguments[1]:22;return Array.isArray(B)?De.solve({indexes:B,maxDepth:I}):De.solve({scramble:B,maxDepth:I})},Ci=function(B,I,H,x){return Ri([Math.floor(Rt(I,[8,9,10,11],!0)/24),Gt(H,3),Gt(B,2),Rt(I,[8,9,10,11],!0),Jt(x),Rt(x,[0,1,2,3,4,5]),Rt(I,[0,1,2]),Rt(I,[3,4,5])])},Ze=new ft(function(){return{moveTables:[A({name:"EdgePermutation",affected:[4,5,6,7,9]}),F({name:"EdgeOrientation",affected:[4,5,6,7,9]}),w({name:"CornerPermutation",affected:[5]}),M({name:"CornerOrientation",affected:[5]})],pruningTables:[["EdgePermutation","CornerPermutation"],["EdgeOrientation","CornerOrientation"]]}}),Pi=[0,1,2,3],Li=function(B,I,H){var x=Ct(d(0,Math.pow(I,B.length-1)),B.length,I),C=Array(H).fill(0);return B.forEach(function(L,O){C[L]=x[O]}),C},Ui=function(B,I){var H=v(d(0,kt(B.length)),B.slice(0),B.length),x=[0,1,2,3,4,5,6,7,8,9,10,11].slice(0,I);return B.forEach(function(C,L){x[C]=H[L]}),x},Cn=function(B,I){I=I||d(0,4);for(var H=0;H<I;H+=1)B=p(B,Pi);return B},Di=[Z,it,q,St,ut,_t],jn=[Z,it,q,St],Ii=[rt,pt,Pt,Lt],Fi=[rt,pt,Pt,Lt,Mt];return{solve:function(B){var I=1<arguments.length&&arguments[1]!==void 0?arguments[1]:"kociemba",H={kociemba:Ri,cross:E,eoline:z,fb:k,xcross:$};if(H[I])return H[I](B);throw new Error("Specified solver does not exist.")},scramble:function(){var B=0<arguments.length&&arguments[0]!==void 0?arguments[0]:"3x3",I={"3x3":tt,"2gll":W,cmll:X,corners:ct,edges:xt,lse:Tt,lsll:Kt,pll:Zt,zbll:J,zzls:st};if(I[B])return I[B]();throw new Error("Specified scrambler does not exist.")},initialize:function(B){var I={cross:Wt,eoline:ae,fb:_e,xcross:Ze};if(B==="kociemba")De.initialize(),me.initialize();else{if(!I[B])throw new Error("Specified solver does not exist.");I[B].initialize()}}}})})(Hl);var tg=Hl.exports;const eg=zl(tg);class en{constructor(t){nt(this,"cube");this.cube=t}scan3x3State(){var a;const t=this.cube.size;if(t!==3)throw new Error("自動解法ソルバーは現在 3×3×3 スタンダードに対応しています");const e={U:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},D:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},F:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},B:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},R:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},L:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))}},n=this.cube.cubieSize+this.cube.gap,i=(t-1)/2,s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)];for(const o of this.cube.cubies){const l=Math.round(o.position.x/n+i),h=Math.round(o.position.y/n+i),f=Math.round(o.position.z/n+i);if(Array.isArray(o.material))for(let u=0;u<o.material.length;u++){const d=(a=o.material[u].userData)==null?void 0:a.originalColor;if(!d||d===wt.INTERNAL)continue;const p=s[u].clone().applyQuaternion(o.quaternion).normalize();p.x=Math.round(p.x),p.y=Math.round(p.y),p.z=Math.round(p.z);const v=this.getColorChar(d);p.y>.5?e.U.stickers[f][l]=v:p.y<-.5?e.D.stickers[2-f][l]=v:p.z>.5?e.F.stickers[2-h][l]=v:p.z<-.5?e.B.stickers[2-h][2-l]=v:p.x>.5?e.R.stickers[2-h][2-f]=v:p.x<-.5&&(e.L.stickers[2-h][f]=v)}}return e}getColorChar(t){switch(t){case wt.UP:return"Y";case wt.DOWN:return"W";case wt.FRONT:return"G";case wt.BACK:return"B";case wt.RIGHT:return"R";case wt.LEFT:return"O";default:return"?"}}isSolved(){var n;const t=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],e={};for(const i of this.cube.cubies)if(Array.isArray(i.material))for(let s=0;s<i.material.length;s++){const o=(n=i.material[s].userData)==null?void 0:n.originalColor;if(!o||o===wt.INTERNAL)continue;const l=t[s].clone().applyQuaternion(i.quaternion).normalize();let h=null;if(l.y>.5?h="U":l.y<-.5?h="D":l.z>.5?h="F":l.z<-.5?h="B":l.x>.5?h="R":l.x<-.5&&(h="L"),!!h){if(e[h]===void 0)e[h]=o;else if(e[h]!==o)return!1}}return!0}scan4x4TPRString(t){var c;const e=this.cube.size;if(e!==4)return"";const n=this.cube.cubieSize+this.cube.gap,i=(e-1)/2,s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],a={U:Array.from({length:4},()=>new Array(4).fill("")),R:Array.from({length:4},()=>new Array(4).fill("")),F:Array.from({length:4},()=>new Array(4).fill("")),D:Array.from({length:4},()=>new Array(4).fill("")),L:Array.from({length:4},()=>new Array(4).fill("")),B:Array.from({length:4},()=>new Array(4).fill(""))},o={[wt.UP]:"U",[wt.DOWN]:"D",[wt.FRONT]:"F",[wt.BACK]:"B",[wt.RIGHT]:"R",[wt.LEFT]:"L"},l={U:new R(0,1,0),D:new R(0,-1,0),R:new R(1,0,0),L:new R(-1,0,0),F:new R(0,0,1),B:new R(0,0,-1)},h={};for(const[d,p]of Object.entries(o)){const v=Number(d),m=l[p].clone();t&&m.applyMatrix4(t).round();let g="U";m.y>.5?g="U":m.y<-.5?g="D":m.x>.5?g="R":m.x<-.5?g="L":m.z>.5?g="F":m.z<-.5&&(g="B"),h[v]=g}for(const d of this.cube.cubies){const p=d.position.clone();t&&p.applyMatrix4(t);const v=Math.round(p.x/n+i),m=Math.round(p.y/n+i),g=Math.round(p.z/n+i);if(Array.isArray(d.material))for(let y=0;y<d.material.length;y++){const S=(c=d.material[y].userData)==null?void 0:c.originalColor;if(!S||S===wt.INTERNAL)continue;const T=s[y].clone().applyQuaternion(d.quaternion);t&&T.applyMatrix4(t),T.normalize(),T.x=Math.round(T.x),T.y=Math.round(T.y),T.z=Math.round(T.z);const w=h[S]||"U";T.y>.5?a.U[g][v]=w:T.y<-.5?a.D[3-g][v]=w:T.z>.5?a.F[3-m][v]=w:T.z<-.5?a.B[3-m][3-v]=w:T.x>.5?a.R[3-m][3-g]=w:T.x<-.5&&(a.L[3-m][g]=w)}}const f=["U","R","F","D","L","B"];let u="";for(const d of f)for(let p=0;p<4;p++)for(let v=0;v<4;v++)u+=a[d][p][v];return u}getSolverInputString(){const t=this.scan3x3State(),e={[t.F.stickers[1][1]]:"f",[t.R.stickers[1][1]]:"r",[t.U.stickers[1][1]]:"u",[t.D.stickers[1][1]]:"d",[t.L.stickers[1][1]]:"l",[t.B.stickers[1][1]]:"b"},n=i=>{let s="";for(let a=0;a<3;a++)for(let o=0;o<3;o++){const l=t[i].stickers[a][o];s+=e[l]||"f"}return s};return[n("F"),n("R"),n("U"),n("D"),n("L"),n("B")].join("")}diagnoseDaisy(){const t=this.scan3x3State(),n=[{name:"奥 (UB)",char:t.U.stickers[0][1]},{name:"手前 (UF)",char:t.U.stickers[2][1]},{name:"左 (UL)",char:t.U.stickers[1][0]},{name:"右 (UR)",char:t.U.stickers[1][2]}].filter(i=>i.char==="W").length;if(n===4)return{isCompleted:!0,completedCount:4,hintTitle:"🎉 デイジー完成！お見事です！",hintDescription:"上面に4枚の白エッジが集まりました！次は Step 2（白クロス）へ進みましょう！"};if(t.F.stickers[1][2]==="W")return t.U.stickers[1][2]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 手前右の2階にある白ブロックに注目！",hintDescription:"白が前を向いていますが、右上にすでに白があります。まず上面を回して（U）空席を作ってから、右を上へ（R）上げましょう！",recommendedMove:"U",targetStickers:[{x:2,y:1,z:2,face:"F",role:"source",label:"動かす白"},{x:2,y:2,z:1,face:"U",role:"destination",label:"空き席を作るターゲット"}]}:{isCompleted:!1,completedCount:n,hintTitle:"👀 手前右の2階にある白ブロックに注目！",hintDescription:"白が前を向いています！右の面を上へ（R）回すだけで、1手で黄色センターの横に入ります！",recommendedMove:"R",targetStickers:[{x:2,y:1,z:2,face:"F",role:"source",label:"動かす白"},{x:2,y:2,z:1,face:"U",role:"destination",label:"合流先スロット"}]};if(t.R.stickers[1][0]==="W")return t.U.stickers[2][1]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 右手前の2階にある白ブロックに注目！",hintDescription:"白が右を向いていますが、手前上がすでに白です。上面を回して（U）空席を作ってから、前面（F）を回しましょう！",recommendedMove:"U",targetStickers:[{x:2,y:1,z:2,face:"R",role:"source",label:"動かす白"},{x:1,y:2,z:2,face:"U",role:"destination",label:"空き席を作るターゲット"}]}:{isCompleted:!1,completedCount:n,hintTitle:"👀 右手前の2階にある白ブロックに注目！",hintDescription:"白が右を向いています！前面を時計回り（F）に回すと、上面に入ります！",recommendedMove:"F",targetStickers:[{x:2,y:1,z:2,face:"R",role:"source",label:"動かす白"},{x:1,y:2,z:2,face:"U",role:"destination",label:"合流先スロット"}]};if(t.F.stickers[1][0]==="W"){const i=t.U.stickers[1][0]==="W";return{isCompleted:!1,completedCount:n,hintTitle:"👀 手前左の2階にある白ブロックに注目！",hintDescription:i?"左上にすでに白があります。上面（U）を回して空席を作ってから左面を上へ回しましょう！":"左面を上へ（L'）回すと1手で上面に入ります！",recommendedMove:i?"U":"L'",targetStickers:[{x:0,y:1,z:2,face:"F",role:"source",label:"動かす白"},{x:0,y:2,z:1,face:"U",role:"destination",label:"合流先"}]}}if(t.D.stickers[0][1]==="W"){const i=t.U.stickers[2][1]==="W";return{isCompleted:!1,completedCount:n,hintTitle:"👀 底面（一番下）の手前にある白ブロックに注目！",hintDescription:i?"白が真下を向いていますが真上が埋まっています。上面を回して（U）空席を手前に持ってきてから、前面を180度（F2）回しましょう！":"白が真下を向いています！前面を180度（F2）クルッと回すだけで真上の黄色面へ飛び乗ります！",recommendedMove:i?"U":"F2"}}if(t.D.stickers[1][2]==="W"){const i=t.U.stickers[1][2]==="W";return{isCompleted:!1,completedCount:n,hintTitle:"👀 底面（一番下）の右にある白ブロックに注目！",hintDescription:i?"右面真上を上面回転（U）で空けてから、右面を180度（R2）回しましょう！":"右面を180度（R2）回すだけで、真上の黄色面へ飛び乗ります！",recommendedMove:i?"U":"R2"}}return t.F.stickers[2][1]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 1階の手前にある白ブロックに注目！",hintDescription:"白が前（横）を向いています。まず前面（F）を回してブロックを「2階」へ引き上げましょう！そのあと上面の空席へ合流させます。",recommendedMove:"F"}:t.F.stickers[0][1]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 上面の手前にある裏返った白ブロックに注目！",hintDescription:"白が黄色側ではなく前を向いてしまっています。前面を90度倒して（F）一度2階へ落とし、上面をよけて入れ直しましょう！",recommendedMove:"F"}:{isCompleted:!1,completedCount:n,hintTitle:"👀 白エッジを探しましょう！",hintDescription:`現在上面には ${n} / 4 個の白があります。キューブを回して白エッジを探し、2階に持ち上げてから上面へ合流させましょう！`,recommendedMove:"U"}}scanAllWhiteEdges(){var a;if(this.cube.size!==3)return[];const e=this.cube.cubieSize+this.cube.gap,n=1,i=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],s=[];for(const o of this.cube.cubies){const l=Math.round(o.position.x/e+n),h=Math.round(o.position.y/e+n),f=Math.round(o.position.z/e+n);if((l!==1?1:0)+(h!==1?1:0)+(f!==1?1:0)!==2||!Array.isArray(o.material))continue;let c=!1,d="",p="",v=!1;for(let m=0;m<o.material.length;m++){const y=(a=o.material[m].userData)==null?void 0:a.originalColor;if(!y||y===wt.INTERNAL)continue;const _=i[m].clone().applyQuaternion(o.quaternion).normalize(),S=Math.round(_.x),T=Math.round(_.y),w=Math.round(_.z);y===wt.DOWN?(c=!0,T===1?(d="上向き (黄色面)",v=!0):T===-1?d="下向き (白面)":w===1?d="手前向き (緑面)":w===-1?d="奥向き (青面)":S===1?d="右向き (赤面)":S===-1&&(d="左向き (橙面)")):y===wt.FRONT?p="緑":y===wt.BACK?p="青":y===wt.RIGHT?p="赤":y===wt.LEFT?p="橙":y===wt.UP&&(p="黄")}if(c){const m=h===2&&v;let g=h===2?"上層 (3階)":h===1?"中層 (2階)":"底層 (1階)",y="";f===2&&l===1?y="手前":f===0&&l===1?y="奥":l===0&&f===1?y="左":l===2&&f===1?y="右":f===2&&l===2?y="手前右":f===2&&l===0?y="手前左":f===0&&l===2?y="奥右":f===0&&l===0&&(y="奥左");let _="";m?_="✅ デイジーに正しく入っています！":h===1?_="⭐【一番簡単】真上の席を空けてから、横の面を上に回すだけで入ります！":h===0?d.includes("下向き")?_="⭐【180度】真上の席を空けてから、その面をクルッと2回（180度）回すと真上に飛び乗ります！":_="⭐【横向き】まずその面を回して「2階」へ引き上げましょう！":h===2&&!v&&(_="⚠️【裏返り】一度手前を90度倒して「2階」へ落としてから入れ直しましょう！"),s.push({name:`白/${p}`,location:`${g} の ${y}`,whiteDirection:d,isSolved:m,actionAdvice:_,cubieGrid:{x:l,y:h,z:f}})}}return s}getUAlignmentToEmptySlot(t){const e=this.scan3x3State(),n={UB:e.U.stickers[0][1]==="W",UF:e.U.stickers[2][1]==="W",UL:e.U.stickers[1][0]==="W",UR:e.U.stickers[1][2]==="W"};if(!n[t])return"";const s={UR:{UB:"U",UF:"U'",UL:"U2"},UF:{UR:"U",UL:"U'",UB:"U2"},UL:{UF:"U",UB:"U'",UR:"U2"},UB:{UL:"U",UR:"U'",UF:"U2"}}[t];for(const[a,o]of Object.entries(s))if(!n[a])return o;return"U"}getInsertPlanForEdge(t){if(t.isSolved)return{moves:"",description:"この白ブロックはすでに上面に入っています！"};if(t.location.includes("中層 (2階)")){if(t.location.includes("手前右"))if(t.whiteDirection.includes("手前")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R`:"R",description:e?"上面を回して空席を手前右にセットし、右面を上へ回して合流！":"右面を上へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F`:"F",description:e?"上面を回して空席を手前にセットし、前面を回して合流！":"前面を時計回りに回して合流！"}}if(t.location.includes("手前左"))if(t.whiteDirection.includes("手前")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L'`:"L'",description:e?"上面を回して空席を手前左にセットし、左面を上へ回して合流！":"左面を上へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F'`:"F'",description:e?"上面を回して空席を手前にセットし、前面を反時計回りに回して合流！":"前面を反時計回りに回して合流！"}}if(t.location.includes("奥右"))if(t.whiteDirection.includes("奥")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R'`:"R'",description:e?"上面を回して空席を右にセットし、右面を奥へ回して合流！":"右面を奥へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B'`:"B'",description:e?"上面を回して空席を奥にセットし、後面を回して合流！":"後面を回して合流！"}}if(t.location.includes("奥左"))if(t.whiteDirection.includes("奥")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L`:"L",description:e?"上面を回して空席を左にセットし、左面を奥へ回して合流！":"左面を奥へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B`:"B",description:e?"上面を回して空席を奥にセットし、後面を回して合流！":"後面を回して合流！"}}}if(t.location.includes("底層 (1階)")&&t.whiteDirection.includes("下向き")){if(t.location.includes("手前")){const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F2`:"F2",description:e?"上面を回して空席を手前にセットし、180度回して真上へジャンプ！":"手前を180度回して真上へジャンプ！"}}if(t.location.includes("右")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R2`:"R2",description:e?"上面を回して空席を右にセットし、180度回して真上へジャンプ！":"右面を180度回して真上へジャンプ！"}}if(t.location.includes("奥")){const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B2`:"B2",description:e?"上面を回して空席を奥にセットし、180度回して真上へジャンプ！":"後面を180度回して真上へジャンプ！"}}if(t.location.includes("左")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L2`:"L2",description:e?"上面を回して空席を左にセットし、180度回して真上へジャンプ！":"左面を180度回して真上へジャンプ！"}}}if(t.location.includes("底層 (1階)")){if(t.location.includes("手前")){const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F U' R`:"F U' R",description:"前面を回して2階へ引き上げ、上面をよけて合流！"}}if(t.location.includes("右")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R U' B`:"R U' B",description:"右面を回して2階へ引き上げ、上面をよけて合流！"}}if(t.location.includes("奥")){const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B U' L`:"B U' L",description:"後面を回して2階へ引き上げ、上面をよけて合流！"}}if(t.location.includes("左")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L U' F`:"L U' F",description:"左面を回して2階へ引き上げ、上面をよけて合流！"}}}if(t.location.includes("上層 (3階)")){if(t.location.includes("手前"))return{moves:"F U' R",description:"前面を倒して2階へ落とし、上面をよけて右から入れ直す！"};if(t.location.includes("右"))return{moves:"R U' B",description:"右面を倒して2階へ落とし、上面をよけて奥から入れ直す！"};if(t.location.includes("奥"))return{moves:"B U' L",description:"後面を倒して2階へ落とし、上面をよけて左から入れ直す！"};if(t.location.includes("左"))return{moves:"L U' F",description:"左面を倒して2階へ落とし、上面をよけて手前から入れ直す！"}}return{moves:"U",description:"上面を回して位置調整"}}getFaceColorDetails(){var n;const t=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],e={U:{},D:{},F:{},B:{},R:{},L:{}};for(const i of this.cube.cubies)if(Array.isArray(i.material))for(let s=0;s<i.material.length;s++){const o=(n=i.material[s].userData)==null?void 0:n.originalColor;if(!o||o===wt.INTERNAL)continue;const l=t[s].clone().applyQuaternion(i.quaternion).normalize(),h=Math.round(l.x),f=Math.round(l.y),u=Math.round(l.z);let c=null;if(f>.5?c="U":f<-.5?c="D":u>.5?c="F":u<-.5?c="B":h>.5?c="R":h<-.5&&(c="L"),c){const d=this.getColorChar(o);e[c][d]=(e[c][d]||0)+1}}return e}diagnoseDaisyStep(){return this.diagnoseDaisy()}scan4x4Edges(){var a;const t=this.cube.size;if(t!==4)return[];const e=this.cube.cubieSize+this.cube.gap,n=(t-1)/2,i=[],s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)];for(const o of this.cube.cubies){const l=Math.round(o.position.x/e+n),h=Math.round(o.position.y/e+n),f=Math.round(o.position.z/e+n);if((l===0||l===3?1:0)+(h===0||h===3?1:0)+(f===0||f===3?1:0)!==2)continue;let c="",d=0,p="";h===3&&f===3?(c="UF",d=l===1?0:1,p=`上面・手前の${l===1?"左":"右"} (UF)`):h===3&&f===0?(c="UB",d=l===1?0:1,p=`上面・奥の${l===1?"左":"右"} (UB)`):h===3&&l===0?(c="UL",d=f===1?0:1,p=`上面・左の${f===1?"奥":"手前"} (UL)`):h===3&&l===3?(c="UR",d=f===1?0:1,p=`上面・右の${f===1?"奥":"手前"} (UR)`):h===0&&f===3?(c="DF",d=l===1?0:1,p=`底面・手前の${l===1?"左":"右"} (DF)`):h===0&&f===0?(c="DB",d=l===1?0:1,p=`底面・奥の${l===1?"左":"右"} (DB)`):h===0&&l===0?(c="DL",d=f===1?0:1,p=`底面・左の${f===1?"奥":"手前"} (DL)`):h===0&&l===3?(c="DR",d=f===1?0:1,p=`底面・右の${f===1?"奥":"手前"} (DR)`):f===3&&l===0?(c="FL",d=h===1?0:1,p=`手前・左の${h===2?"上段":"下段"} (FL)`):f===3&&l===3?(c="FR",d=h===1?0:1,p=`手前・右の${h===2?"上段":"下段"} (FR)`):f===0&&l===0?(c="BL",d=h===1?0:1,p=`奥・左の${h===2?"上段":"下段"} (BL)`):f===0&&l===3&&(c="BR",d=h===1?0:1,p=`奥・右の${h===2?"上段":"下段"} (BR)`);const v=[];if(Array.isArray(o.material))for(let g=0;g<o.material.length;g++){const _=(a=o.material[g].userData)==null?void 0:a.originalColor;if(!_||_===wt.INTERNAL)continue;const S=s[g].clone().applyQuaternion(o.quaternion).normalize(),T=Math.round(S.x),w=Math.round(S.y),A=Math.round(S.z);let D=null;if(w>.5?D="U":w<-.5?D="D":A>.5?D="F":A<-.5?D="B":T>.5?D="R":T<-.5&&(D="L"),D){const F=this.getColorChar(_),M={W:"白",Y:"黄",G:"緑",B:"青",R:"赤",O:"橙"};v.push({face:D,color:F,colorName:M[F]||F})}}const m=v.map(g=>g.color).sort().join("-");i.push({grid:{x:l,y:h,z:f},slotName:c,slotIndex:d,locationLabel:p,colors:v,colorKey:m,cubie:o})}return i}diagnose4x4Edges(){const t=this.scan4x4Edges();if(t.length===0)return{isAllPaired:!0,pairedCount:12};const e=["UF","UB","UL","UR","DF","DB","DL","DR","FL","FR","BL","BR"];let n=0;const i=[];for(const T of e){const w=t.filter(A=>A.slotName===T);if(w.length===2){const A=w[0],D=w[1],F=A.colorKey===D.colorKey,M=A.colors.every(E=>D.colors.some(z=>z.face===E.face&&z.color===E.color));F&&M?n++:i.push(T)}}if(n===12)return{isAllPaired:!0,pairedCount:12};let s=null;const a=["FL","FR","UF","DF","UL","UR","UB","DL","DR","DB","BL","BR"];for(const T of a){const w=t.filter(A=>A.slotName===T);for(const A of w){const D=t.find(F=>F!==A&&F.colorKey===A.colorKey);if(D){const F=!i.includes(A.slotName),M=!i.includes(D.slotName);if(!F||!M){s={p1:A,p2:D};break}}}if(s)break}if(!s)return{isAllPaired:!0,pairedCount:n};const{p1:o,p2:l}=s,h=o.colors.map(T=>T.colorName).join(" / ");let f="",u="",c="Uw' R U R' F R' F' R Uw",d="",p="";const v=o.slotName==="FL",m=l.slotName==="FR",g=o.slotName==="FR",y=l.slotName==="FL";if(v&&m||g&&y){const T=v?o:l,w=g?o:l;T.grid.y!==w.grid.y?(f="たすき掛け配置（対角・準備完了）",u="",c="Uw' R U R' F R' F' R Uw",d=`手前左(${T.locationLabel})と手前右(${w.locationLabel})に対角に配置されています！このまま基本合体手順を回せば一瞬で合体します。`,p="「Uw'」で左のピースを右へスライス合流させ、右面フリップ「R U R' F R' F' R」でエッジを反転後、「Uw」で元に戻して完成です！"):(f="同色平行配置（同じ高さに整列）",u="R U R' F R' F' R",c="Uw' R U R' F R' F' R Uw",d="手前左と手前右が同じ高さに並んでいます。このままスライスすると同じ向きで重なってしまうため、まず右面を反転（フリップ）させてたすき掛けにします。",p="セットアップ手順「R U R' F R' F' R」で右側の向きを裏返してから、スライス合体を行ってください。")}else{f="他面からのセットアップ（どの位置からでもOK）",d=`【${h}】のペアを作ります。ピース1は「${o.locationLabel}」、ピース2は「${l.locationLabel}」にあります。`;const T=[];o.slotName!=="FL"&&(o.slotName==="UF"?T.push("F'"):o.slotName==="DF"?T.push("F"):o.slotName==="UL"?T.push("L"):o.slotName==="DL"?T.push("L'"):T.push("U L")),l.slotName!=="FR"&&(l.slotName==="UF"?T.push("F"):l.slotName==="DF"?T.push("F'"):l.slotName==="UR"?T.push("R'"):l.slotName==="DR"?T.push("R"):T.push("U' R'")),u=T.join(" "),p="ピースを手前左(FL)と手前右(FR)のスロットに移動させてから、スライス合体手順「Uw' R U R' F R' F' R Uw」を実行します。"}const _=u?`${u} ${c}`.trim():c,S=[];return o.colors.forEach(T=>{S.push({x:o.grid.x,y:o.grid.y,z:o.grid.z,face:T.face,role:"source",label:`${o.colorKey} (P1)`})}),l.colors.forEach(T=>{S.push({x:l.grid.x,y:l.grid.y,z:l.grid.z,face:T.face,role:"destination",label:`${l.colorKey} (P2)`})}),{isAllPaired:!1,pairedCount:n,targetPair:{colorKey:o.colorKey,colorDisplayName:h,piece1:o,piece2:l,patternName:f,setupMoves:u,solveMoves:c,fullAlgorithm:_,description:d,advice:p,targetStickers:S}}}scan4x4CenterPieces(){var l;const t=this.cube.size;if(t!==4)return[];const e=[],n=this.cube.cubieSize+this.cube.gap,i=(t-1)/2,s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],a={U:"上面(U)",D:"底面(D)",F:"手前面(F)",B:"後面(B)",R:"右面(R)",L:"左面(L)"},o={W:"白",Y:"黄",G:"緑",B:"青",R:"赤",O:"橙"};for(const h of this.cube.cubies){const f=Math.round(h.position.x/n+i),u=Math.round(h.position.y/n+i),c=Math.round(h.position.z/n+i);if((f===0||f===3?1:0)+(u===0||u===3?1:0)+(c===0||c===3?1:0)!==1)continue;let p=null,v=0,m=0;if(u===3?(p="U",v=c===1?0:1,m=f===1?0:1):u===0?(p="D",v=c===2?0:1,m=f===1?0:1):c===3?(p="F",v=u===2?0:1,m=f===1?0:1):c===0?(p="B",v=u===2?0:1,m=f===2?0:1):f===3?(p="R",v=u===2?0:1,m=c===1?0:1):f===0&&(p="L",v=u===2?0:1,m=c===2?0:1),!p||!Array.isArray(h.material))continue;let g="";for(let y=0;y<h.material.length;y++){const S=(l=h.material[y].userData)==null?void 0:l.originalColor;if(!S||S===wt.INTERNAL)continue;const T=s[y].clone().applyQuaternion(h.quaternion).normalize(),w=Math.round(T.x),A=Math.round(T.y),D=Math.round(T.z);let F=null;if(A>.5?F="U":A<-.5?F="D":D>.5?F="F":D<-.5?F="B":w>.5?F="R":w<-.5&&(F="L"),F===p){g=this.getColorChar(S);break}}if(g){const y=v===0?"上段":"下段",_=m===0?"左側":"右側",S=`${a[p]} の 中央${y}${_}`;e.push({grid:{x:f,y:u,z:c},face:p,row:v,col:m,color:g,colorName:o[g]||g,locationLabel:S,cubie:h})}}return e}diagnose4x4Centers(){const t=this.scan4x4CenterPieces(),e=t.filter(l=>l.color==="W"),n={U:[],D:[],F:[],B:[],R:[],L:[]};e.forEach(l=>n[l.face].push(l));for(const[l,h]of Object.entries(n))if(h.length===4){const f=l;return{isWhiteCompleted:!0,whiteCount:4,barsCount:2,completedFace:f,stageTitle:"🎉 最初の白センター4マスが完成しています！",stageSubtitle:"中央の2×2ブロックが美しく揃いました",description:`${f}面に白の中央4マスが完成しています！次のステップは「反対側の黄色センターを作る」に進みましょう！`,advice:"白センターを下（底面）に向けて持つと、次の黄色センターが作りやすくなります。",targetStickers:h.map(u=>({x:u.grid.x,y:u.grid.y,z:u.grid.z,face:u.face,role:"anchor",label:"白センター完成"}))}}const i=[];for(const[l,h]of Object.entries(n)){const f=l;if(h.length>=2){const u=h[0],c=h[1];u.row===c.row?i.push({face:f,orientation:"horizontal",pieces:[u,c]}):u.col===c.col&&i.push({face:f,orientation:"vertical",pieces:[u,c]})}}if(i.length>=2){const l=i[0],h=i[1],f=[...l.pieces.map(u=>({x:u.grid.x,y:u.grid.y,z:u.grid.z,face:u.face,role:"source",label:"白バー1"})),...h.pieces.map(u=>({x:u.grid.x,y:u.grid.y,z:u.grid.z,face:u.face,role:"destination",label:"白バー2"}))];return{isWhiteCompleted:!1,whiteCount:4,barsCount:2,stageTitle:"⚡ 最終ステップ: 2本の白バーを並べて合体！",stageSubtitle:"1×2のバーが2本揃いました。あとは同じ面に並べるだけ！",description:`1本目のバーが【${l.face}面】、2本目のバーが【${h.face}面】にあります（光っている4枚）。
向きを合わせて内層回転（Rwなど）でスライド合流させると、白センター4マスが完成します！`,advice:"バーの向き（縦・横）を揃えてから合体させましょう。",targetStickers:f,algorithm:"Rw U2 Rw'"}}if(i.length===1){const l=i[0],h=l.pieces,f=e.filter(c=>!h.includes(c)),u=f.map((c,d)=>({x:c.grid.x,y:c.grid.y,z:c.grid.z,face:c.face,role:d===0?"source":"destination",label:`白ピース${d+1}`}));return{isWhiteCompleted:!1,whiteCount:4,barsCount:1,stageTitle:"🎯 ステップ2: 2本目の白バー（1×2）を作る",stageSubtitle:"1本目のバーが完成！残りの2枚を隣同士に合体させます",description:`1本目のバー（${l.face}面）ができました！
残りの白パーツは【${f.map(c=>c.locationLabel).join("】と【")}】にあります（光っている2枚）。
この2枚を同じ面の隣同士に合流させて「2本目のバー」を作りましょう！`,advice:"すでにできている1本目のバーを壊さないように、邪魔にならない面へ置いてから回しましょう。",targetStickers:u,algorithm:"F Rw U Rw'"}}const s=e[0]||t[0],a=e[1]||t[1],o=[];return s&&o.push({x:s.grid.x,y:s.grid.y,z:s.grid.z,face:s.face,role:"source",label:"白ピース1"}),a&&o.push({x:a.grid.x,y:a.grid.y,z:a.grid.z,face:a.face,role:"destination",label:"白ピース2"}),{isWhiteCompleted:!1,whiteCount:e.length,barsCount:0,stageTitle:"🔰 ステップ1: まず最初の白バー（1×2）を作る",stageSubtitle:"4×4攻略の第一歩！バラバラの白パーツから2枚を合体させます",description:`白の中央パーツは全部で4枚あります。
まず、光っている2つのピース【${(s==null?void 0:s.locationLabel)||""}】と【${(a==null?void 0:a.locationLabel)||""}】に注目してください！
最初の白センターを作るときは、他の面を壊す心配がないのでどこを回しても大丈夫です！外層や内層を回して、この2枚を隣同士（1×2の棒状）に合体させましょう！`,advice:"「同じ列に並べて内層回転(Rw)で寄せる」のが合体の基本テクニックです。",targetStickers:o,algorithm:"Rw U Rw'"}}}const Se=class Se{static extractCubeState(t){var o;const e=t.cubieSize+t.gap,n=.5,i=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],s={U:["","","",""],D:["","","",""],F:["","","",""],B:["","","",""],R:["","","",""],L:["","","",""]},a=l=>{switch(l){case 16777215:return"W";case 16766208:return"Y";case 39752:return"G";case 18093:return"B";case 11997748:return"R";case 16734208:return"O";default:return"?"}};for(const l of t.cubies){const h=Math.round(l.position.x/e+n),f=Math.round(l.position.y/e+n),u=Math.round(l.position.z/e+n);if(Array.isArray(l.material))for(let c=0;c<l.material.length;c++){const p=(o=l.material[c].userData)==null?void 0:o.originalColor;if(!p||p===1579552)continue;const v=i[c].clone().applyQuaternion(l.quaternion).normalize(),m=Math.round(v.x),g=Math.round(v.y),y=Math.round(v.z),_=a(p);g>.5?s.U[u*2+h]=_:g<-.5?s.D[(1-u)*2+h]=_:y>.5?s.F[(1-f)*2+h]=_:y<-.5?s.B[(1-f)*2+(1-h)]=_:m>.5?s.R[(1-f)*2+(1-u)]=_:m<-.5&&(s.L[(1-f)*2+u]=_)}}return["U","D","F","B","R","L"].map(l=>s[l].join("")).join("")}static applyPermutation(t,e){let n="";for(let i=0;i<24;i++)n+=t[e[i]];return n}static isStateSolved(t){if(t.length!==24)return!1;for(let e=0;e<6;e++){const n=t[e*4];if(t[e*4+1]!==n||t[e*4+2]!==n||t[e*4+3]!==n)return!1}return!0}static getTargetSolvedState(t){const e=t[6],n=t[15],i=t[22],s=this.OPPOSITE_COLORS[e]||"W",a=this.OPPOSITE_COLORS[n]||"G",o=this.OPPOSITE_COLORS[i]||"R";return s.repeat(4)+e.repeat(4)+a.repeat(4)+n.repeat(4)+o.repeat(4)+i.repeat(4)}static solve(t,e=11){if(this.isStateSolved(t))return[];const n=performance.now(),i=this.getTargetSolvedState(t),s=["U","U'","U2","R","R'","R2","F","F'","F2"],a=new Map,o=[t];a.set(t,{path:[],lastFace:""});const l=new Map,h=[i];l.set(i,{path:[],lastFace:""});for(let f=0;f<=6;f++){const u=o.length;for(let d=0;d<u;d++){const p=o.shift(),v=a.get(p);for(const m of s){if(m[0]===v.lastFace)continue;const g=this.applyPermutation(p,this.ALL_MOVES[m]);if(this.isStateSolved(g)){const y=[...v.path,m];return console.log(`[PocketCubeSolver] 2×2 BFS直接ゴール発見: 全${y.length}手 (${Math.round(performance.now()-n)}ms)`),y}if(l.has(g)){const y=l.get(g),_=[...v.path,m,...y.path.reverse().map(S=>this.INVERSE_MOVE[S])];return console.log(`[PocketCubeSolver] 2×2 双方向BFS交差発見: 全${_.length}手 (${Math.round(performance.now()-n)}ms)`),_}a.has(g)||(a.set(g,{path:[...v.path,m],lastFace:m[0]}),o.push(g))}}const c=h.length;for(let d=0;d<c;d++){const p=h.shift(),v=l.get(p);for(const m of s){if(m[0]===v.lastFace)continue;const g=this.applyPermutation(p,this.ALL_MOVES[m]);if(a.has(g)){const _=[...a.get(g).path,...[...v.path,m].reverse().map(S=>this.INVERSE_MOVE[S])];return console.log(`[PocketCubeSolver] 2×2 双方向BFS交差発見: 全${_.length}手 (${Math.round(performance.now()-n)}ms)`),_}l.has(g)||(l.set(g,{path:[...v.path,m],lastFace:m[0]}),h.push(g))}}}return null}};nt(Se,"MOVES_90",{U:[2,0,3,1,4,5,6,7,16,17,10,11,20,21,14,15,12,13,18,19,8,9,22,23],"U'":[1,3,0,2,4,5,6,7,20,21,10,11,16,17,14,15,8,9,18,19,12,13,22,23],R:[0,9,2,11,4,14,6,12,8,5,10,7,3,13,1,15,18,16,19,17,20,21,22,23],"R'":[0,14,2,12,4,9,6,11,8,1,10,3,7,13,5,15,17,19,16,18,20,21,22,23],F:[0,1,23,21,18,16,6,7,10,8,11,9,12,13,14,15,2,17,3,19,20,4,22,5],"F'":[0,1,16,18,21,23,6,7,9,11,8,10,12,13,14,15,5,17,4,19,20,3,22,2]}),nt(Se,"ALL_MOVES",{...Se.MOVES_90,U2:Se.MOVES_90.U.map((t,e)=>Se.MOVES_90.U[Se.MOVES_90.U[e]]),R2:Se.MOVES_90.R.map((t,e)=>Se.MOVES_90.R[Se.MOVES_90.R[e]]),F2:Se.MOVES_90.F.map((t,e)=>Se.MOVES_90.F[Se.MOVES_90.F[e]])}),nt(Se,"INVERSE_MOVE",{U:"U'","U'":"U",U2:"U2",R:"R'","R'":"R",R2:"R2",F:"F'","F'":"F",F2:"F2"}),nt(Se,"OPPOSITE_COLORS",{W:"Y",Y:"W",G:"B",B:"G",R:"O",O:"R"});let ji=Se;const Vi=["U","D","F","B","L","R"],nl=["U","U'","U2","D","D'","D2","F","F'","F2","B","B'","B2","L","L'","L2","R","R'","R2","Uw","Uw'","Uw2","Dw","Dw'","Dw2","Fw","Fw'","Fw2","Bw","Bw'","Bw2","Lw","Lw'","Lw2","Rw","Rw'","Rw2"];class Wi{static getPermutations(){if(this.permutations)return this.permutations;const t=new $n(4),e=new Jr(t),n=()=>{var h;const o=new en(t).scan4x4CenterPieces(),l=new Array(24).fill(-1);for(const f of o){const c=Vi.indexOf(f.face)*4+(f.row*2+f.col),d=(h=f.cubie.userData)==null?void 0:h.initialCenterIndex;d!==void 0&&(l[c]=d)}return l},i=()=>{const o=new en(t).scan4x4CenterPieces();for(const l of o){const f=Vi.indexOf(l.face)*4+(l.row*2+l.col);l.cubie.userData.initialCenterIndex=f}},s={};for(const a of nl){t.group.children.length=0,t.cubies.length=0;const o=new $n(4);t.group.add(...o.group.children),t.cubies=o.cubies,i();const l=Zi.parseAlgorithm(a,4);for(const u of l)e.applyMoveInstant(u);const h=n(),f=new Array(24).fill(0);for(let u=0;u<24;u++){const c=h[u];f[c]=u}s[a]=f}return this.permutations=s,s}static getWhiteBitmask(t){const n=new en(t).scan4x4CenterPieces();let i=0;for(const s of n)if(s.color==="W"){const o=Vi.indexOf(s.face)*4+(s.row*2+s.col);i|=1<<o}return i}static applyMove(t,e){let n=0;for(let i=0;i<24;i++)t&1<<i&&(n|=1<<e[i]);return n}static solve(t,e=["D","U"]){const n=this.getWhiteBitmask(t),i=this.getPermutations(),s=new Map;for(const c of e){const d=Vi.indexOf(c);s.set(15<<d*4,c)}for(const[c,d]of s.entries())if((n&c)===c)return{algorithm:[],targetFace:d};const a=[n],o=new Map;o.set(n,{move:"",parent:-1});let l=-1,h=e[0];for(;a.length>0;){const c=a.shift();let d=!1;for(const[p,v]of s.entries())if((c&p)===p){l=c,h=v,d=!0;break}if(d)break;for(const p of nl){const v=this.applyMove(c,i[p]);o.has(v)||(o.set(v,{move:p,parent:c}),a.push(v))}}if(l===-1)return{algorithm:[],targetFace:e[0]};const f=[];let u=l;for(;u!==n;){const c=o.get(u);f.unshift(c.move),u=c.parent}return{algorithm:f,targetFace:h}}static explainCurrentState(t,e,n=0){const a=new en(t).scan4x4CenterPieces().filter(v=>v.color==="W"),o={U:[],D:[],F:[],B:[],R:[],L:[]};a.forEach(v=>o[v.face].push(v));for(const[v,m]of Object.entries(o))if(m.length===4)return{title:"🎉 白センター4マス（2×2）が完成しました！",subtitle:`【${v}面】に中央4マスが綺麗に揃いました！`,description:`白の中央ブロック（2×2）の作成に成功しました！
4×4リダクション解法の最重要ステップ「最初のセンター」のクリアです！
次は、この白の真裏（反対側）にある「黄色センター」を作っていきましょう！`,advice:"白センターを下（底面）に向けて持つと、上面に黄色センターが作りやすくなります。",targets:m.map(y=>({x:y.grid.x,y:y.grid.y,z:y.grid.z,face:y.face,role:"anchor",label:"完成"}))};const l=[];for(const[v,m]of Object.entries(o)){const g=v;if(m.length>=2){const y=m[0],_=m[1];(y.row===_.row||y.col===_.col)&&l.push({face:g,pieces:[y,_]})}}const h={U:"上面(黄)",D:"底面(白)",F:"前面(緑)",B:"後面(青)",L:"左面(橙)",R:"右面(赤)"};if(l.length>=2){const v=l[0],m=l[1],g=[...v.pieces.map(y=>({x:y.grid.x,y:y.grid.y,z:y.grid.z,face:y.face,role:"source",label:"白バー1"})),...m.pieces.map(y=>({x:y.grid.x,y:y.grid.y,z:y.grid.z,face:y.face,role:"destination",label:"白バー2"}))];return{title:"⚡ 最終合体: 2本の白バー（1×2）を並べる！",subtitle:`白バーが2本完成！あとは並べて合体させるだけ（残り ${n} 手）`,description:`1本目の白バーが【${h[v.face]}】、2本目が【${h[m.face]}】にあります。
向きを揃えて内層回転（スライス）で合流させると、白センター4枚が一気に完成します！${e?`

▶ 次の手: 【 ${e} 】を回しましょう！`:""}`,advice:"バー同士を同じ面で横並びにするイメージです。",targets:g}}if(l.length===1){const v=l[0],m=a.filter(_=>!v.pieces.includes(_)),g=[...v.pieces.map(_=>({x:_.grid.x,y:_.grid.y,z:_.grid.z,face:_.face,role:"anchor",label:"1本目バー"})),...m.map((_,S)=>({x:_.grid.x,y:_.grid.y,z:_.grid.z,face:_.face,role:S===0?"source":"destination",label:`白パーツ${S+1}`}))],y=m.map(_=>_.locationLabel).join(" と ");return{title:"🎯 ステップ2: 2本目の白バー（1×2）を作る",subtitle:`1本目のバーが完成！残りの2枚を隣同士に合体（残り ${n} 手）`,description:`1本目のバーが【${h[v.face]}】に完成しています！
残りの白パーツ2枚は【${y}】にあります。
この2枚を隣同士に合わせて「2本目のバー」を作りましょう！${e?`

▶ 次の手: 【 ${e} 】を回しましょう！`:""}`,advice:"すでにできている1本目のバーを壊さない角度に逃がしながら回します。",targets:g}}const f=a[0],u=a[1],c=a.map((v,m)=>({x:v.grid.x,y:v.grid.y,z:v.grid.z,face:v.face,role:m<2?"source":"destination",label:`白ピース${m+1}`})),d=f?f.locationLabel:"中央",p=u?u.locationLabel:"中央";return{title:"🔰 ステップ1: まず最初の白バー（1×2）を作る",subtitle:`4×4攻略の第一歩！バラバラの白パーツから2枚を合体（残り ${n} 手）`,description:`白の中央パーツ4枚がバラバラの位置に散らばっています。
まずは、光っている【${d}】と【${p}】の2枚を隣同士（1×2の棒状）に合体させて「1本目のバー」を作りましょう！
最初の白センターを作るときは、他の面を壊す心配がないので自由に回せます！${e?`

▶ 次の手: 【 ${e} 】を回しましょう！`:""}`,advice:"「同じ列に並べて内層回転(Rwなど)で寄せる」のが合体の基本テクニックです。",targets:c}}}nt(Wi,"permutations",null);class il{static executeInstant(t,e,n){const i=Zi.parseAlgorithm(n,4);for(const s of i)e.applyMoveInstant(s)}static solveUDCenters(t,e){const n=Wi.solve(t,["D"]);n.algorithm.length>0&&this.executeInstant(t,e,n.algorithm.join(" "));const i=this.solveYellowCenter(t);return i.length>0&&this.executeInstant(t,e,i.join(" ")),{whiteAlgo:n.algorithm,yellowAlgo:i}}static solveYellowCenter(t){const e=Wi.getPermutations(),n=(p,v)=>{const m=v.split(" ");let g=p;for(const y of m){const _=e[y];let S=0;for(let T=0;T<24;T++)g&1<<T&&(S|=1<<_[T]);g=S}return g},i=["U","U'","U2","Rw U Rw'","Rw U' Rw'","Rw U2 Rw'","Rw' U Rw","Rw' U' Rw","Rw' U2 Rw","Lw U Lw'","Lw U' Lw'","Lw U2 Lw'","Lw' U Lw","Lw' U' Lw","Lw' U2 Lw","Fw U Fw'","Fw U' Fw'","Fw U2 Fw'","Fw' U Fw","Fw' U' Fw","Fw' U2 Fw","Bw U Bw'","Bw U' Bw'","Bw U2 Bw'","Bw' U Bw","Bw' U' Bw","Bw' U2 Bw","F","F'","F2","B","B'","B2","R","R'","R2","L","L'","L2"],s=15,o=new en(t).scan4x4CenterPieces();let l=0;for(const p of o)if(p.color==="Y"){const m=Vi.indexOf(p.face)*4+(p.row*2+p.col);l|=1<<m}if((l&s)===s)return[];const h=[l],f=new Map;f.set(l,{macro:"",parent:-1});let u=-1;for(;h.length>0;){const p=h.shift();if((p&s)===s){u=p;break}for(const v of i){const m=n(p,v);f.has(m)||(f.set(m,{macro:v,parent:p}),h.push(m))}}if(u===-1)return[];const c=[];let d=u;for(;d!==l;){const p=f.get(d);c.unshift(...p.macro.split(" ")),d=p.parent}return c}static solve(t){var u;const e=new $n(4);for(let c=0;c<t.cubies.length;c++)e.cubies[c].position.copy(t.cubies[c].position),e.cubies[c].quaternion.copy(t.cubies[c].quaternion),e.cubies[c].updateMatrixWorld(!0);const n=new Jr(e);n.isTracking=!1;const i=[],s=Wi.solve(e,["D"]);if(s.algorithm.length>0){const c=s.algorithm.join(" "),d=s.algorithm.map(v=>({moveNotation:v,explanation:v.includes("w")||v.includes("2")?"内層スライスを回して白パーツを寄せて合体！":"外層を回して位置や列を調整"})),p=Wi.explainCurrentState(e,(u=d[0])==null?void 0:u.moveNotation,d.length);i.push({id:"dyn-4x4-phase1-white",title:`🔰 Step 1: 白センター攻略（全${d.length}手 / あと${d.length}手）`,subtitle:"4×4攻略の第一歩！底面に白の中央2×2ブロックを作ります",phaseName:`【第1段階】白センター（全${d.length}手）`,category:"roadmap",cubeSize:4,algorithm:c,focusMode:"centers",targetBlockHint:p.advice,targetStickers:p.targets,goal:"白センター4マス（中央2×2ブロック）を底面(D面)に揃える",explanation:`現在のキューブから計算された、白センターを確実に揃える全${d.length}手です！
光っている白ピースに注目しながら「▶ 自動再生」または「1手進む」で進めましょう！`,fingerTrickTips:"内層スライス（Rwなど）で白パーツを寄せてバー（棒状）を作ります。",steps:d}),this.executeInstant(e,n,c)}const a=this.solveYellowCenter(e);if(a.length>0){const c=a.join(" "),d=a.map(g=>({moveNotation:g,explanation:g.includes("w")?"白を壊さないよう、上げて逃がして戻す定石スライス！":"上面で黄色の位置を調整"})),m=new en(e).scan4x4CenterPieces().filter(g=>g.color==="Y").map(g=>({x:g.grid.x,y:g.grid.y,z:g.grid.z,face:g.face,role:"source",label:"黄色センター"}));i.push({id:"dyn-4x4-phase1-yellow",title:`🎯 Step 2: 黄色センター攻略（全${d.length}手 / あと${d.length}手）`,subtitle:"白を壊さずに、反対側（上面）に黄色の中央2×2ブロックを作ります",phaseName:`【第2段階】黄色センター（全${d.length}手）`,category:"roadmap",cubeSize:4,algorithm:c,focusMode:"centers",targetBlockHint:"白を壊さないよう「上げて(Rw)・逃がして(U)・戻す(Rw')」のが定石テクニックです！",targetStickers:m,goal:"白センターを底面に保ったまま、上面(U面)に黄色センター4マスを揃える",explanation:`すでに底面(D面)に白センターが揃っています！
白を壊さないよう、スライスで黄色を上面に上げた後、上面を回して逃がしてからスライスを戻す（Rw U Rw'等）手順で、上面に黄色センターを完成させます！`,fingerTrickTips:"「Rw U2 Rw'」の重ねて回して戻す動きに注目してください！",steps:d}),this.executeInstant(e,n,c)}if(i.length===0)return null;const o=[];i.forEach(c=>{o.push(...c.algorithm.split(" ").filter(Boolean))});const l=o.map(c=>({moveNotation:c,explanation:"一気に全部完成に向けて自動回転！"})),h={id:"dyn-4x4-instant-full",title:`⚡ 4×4 一気に全部完成（全${o.length}手・ノンストップ全自動ソルブ！）`,subtitle:"途中で止まらず、最初から最後まで高速で一気に6面完成へ駆け抜けます！",phaseName:`【ノンストップ全自動】全${o.length}手一括完成`,category:"roadmap",cubeSize:4,algorithm:o.join(" "),focusMode:"all",goal:"4×4キューブを途中で止まらず一気に6面完全完成させる",explanation:`現在のキューブから計算された全${o.length}手の全自動手順です！「▶ 自動再生」または「⚡ 一気に全部完成！」を押すと、ノンストップで一気に完成まで走り切ります！`,fingerTrickTips:"再生速度を2.0xや4.0xにすると、さらにスピーディーに気持ちよく完成します！",steps:l};return i.unshift(h),{totalMoves:o.length,items:i}}}class kl{static optimize(t){if(!t||!t.trim())return"";let e=t.trim().split(/\s+/).filter(i=>i.length>0),n=!0;for(;n;){n=!1;const i=e.map(a=>this.parseToken(a)).filter(a=>a!==null),s=[];for(let a=0;a<i.length;a++){const o=i[a],l=this.LAYER_MAP[o.base];if(!l){s.push(o);continue}let h=!1;for(let f=s.length-1;f>=0;f--){const u=s[f],c=this.LAYER_MAP[u.base];if(!c||c.axis!==l.axis)break;if(u.base===o.base){const d=(u.amount+o.amount)%4;d===0?s.splice(f,1):u.amount=d,h=!0,n=!0;break}if(c.mask&l.mask)break}h||s.push(o)}e=s.map(a=>this.formatToken(a)).filter(Boolean)}return e.join(" ")}static parseToken(t){if(!t)return null;let e=t,n=1;return t.endsWith("2'")||t.endsWith("2")?(n=2,e=t.replace(/2'?$/,"")):t.endsWith("'")&&(n=3,e=t.replace(/'$/,"")),{base:e,amount:n}}static formatToken(t){const e=(t.amount%4+4)%4;return e===0?"":e===1?t.base:e===2?`${t.base}2`:e===3?`${t.base}'`:t.base}}nt(kl,"LAYER_MAP",{U:{axis:"Y",mask:1,sign:1},Uw:{axis:"Y",mask:3,sign:1},"2U":{axis:"Y",mask:2,sign:1},D:{axis:"Y",mask:8,sign:-1},Dw:{axis:"Y",mask:12,sign:-1},"2D":{axis:"Y",mask:4,sign:-1},R:{axis:"X",mask:1,sign:1},Rw:{axis:"X",mask:3,sign:1},"2R":{axis:"X",mask:2,sign:1},L:{axis:"X",mask:8,sign:-1},Lw:{axis:"X",mask:12,sign:-1},"2L":{axis:"X",mask:4,sign:-1},F:{axis:"Z",mask:1,sign:1},Fw:{axis:"Z",mask:3,sign:1},"2F":{axis:"Z",mask:2,sign:1},B:{axis:"Z",mask:8,sign:-1},Bw:{axis:"Z",mask:12,sign:-1},"2B":{axis:"Z",mask:4,sign:-1}});class ng{constructor(t,e){nt(this,"cube");nt(this,"rotator");nt(this,"scanner");nt(this,"solveMethod","optimal");this.cube=t,this.rotator=e,this.scanner=new en(t)}async solveCurrentCubeAsync(t,e="god"){return this.scanner.isSolved()?{totalMoves:0,items:[]}:this.cube.size===3?this.solve3x3():this.cube.size===2?this.solve2x2():this.cube.size===4?this.solve4x4Async(t,e):null}solveCurrentCube(){return this.scanner.isSolved()?{totalMoves:0,items:[]}:this.cube.size===3?this.solve3x3():this.cube.size===2?this.solve2x2():this.cube.size===4?this.solve4x4():null}async solve4x4Async(t,e="fast"){const n=performance.now();t&&t({current:0,total:1,percent:25,bestMovesCount:null,elapsedMs:0}),await new Promise(a=>setTimeout(a,20));const i=this.rotator?this.rotator.tracker.getOptimizedSolution():[];if(i.length>0){const o=kl.optimize(i.join(" ")).split(/\s+/).filter(Boolean);if(o.length>0){t&&t({current:1,total:1,percent:100,bestMovesCount:o.length,elapsedMs:Math.round(performance.now()-n)});const l=this.createLectureItem({id:"dyn-4x4-complete",title:`4×4 完全解法（全${o.length}手）`,subtitle:"6面すべてを完全に揃える最適化手順",phaseName:`4×4 完全解法（全${o.length}手）`,category:"roadmap",cubeSize:4,algorithm:o.join(" "),focusMode:"all",goal:"4×4キューブを6面すべて完全完成させる",explanation:`現在の盤面から6面完全完成までの全${o.length}手です。`});return{totalMoves:o.length,items:[l]}}}const s=il.solve(this.cube);return!s||s.items.length===0?null:{totalMoves:s.items[0].steps.length,items:[s.items[0]]}}solve2x2(){let t=[];try{const n=ji.extractCubeState(this.cube);if(ji.isStateSolved(n))return{totalMoves:0,items:[]};const i=ji.solve(n,11);i&&i.length>0&&(t=i,console.log(`[CubeSolver] 2×2 BFSステッカー直接解析で神の手発見: ${t.join(" ")}`))}catch(n){console.warn("[CubeSolver] 2×2 BFS solve warning:",n)}if(t.length===0&&this.rotator&&(t=this.rotator.tracker.getOptimizedSolution()),t.length===0)return alert("キューブの崩れ操作履歴がありません。「🎲 スクランブル」や回転操作を行ってから完全ソルブをお試しください！"),null;const e=[];return e.push(this.createLectureItem({id:"dyn-2x2-full",title:`🚀 2×2 完全ソルブ（全${t.length}手・神の手で6面完成！）`,subtitle:"どんな崩れ方からでも、全自動で最短ルート完成へナビゲート",phaseName:"【全自動ナビ】2×2完全完成一括ソルブ",category:"roadmap",cubeSize:2,algorithm:t.join(" "),focusMode:"all",goal:"2×2キューブを6面完全完成させる",explanation:`現在のキューブの配置から計算された全${t.length}手の最短手順です。「▶ 自動再生」を押せば一気に完成まで進みます！`,fingerTrickTips:"「1手進む」で指の動きをじっくり追うこともできます！"})),{totalMoves:t.length,items:e}}solve4x4(){const t=il.solve(this.cube);return!t||t.items.length===0?(this.scanner.isSolved()?alert("🎉 このキューブはすでに6面すべて揃っています！"):alert("白・黄センターは完成しています！次のステップへ進みましょう！"),null):{totalMoves:t.totalMoves,items:t.items}}solve3x3(){const e=(this.rotator?this.rotator.tracker.getHistory():[]).join(" ");if(this.solveMethod==="optimal"&&e.trim().length>0)try{console.log("Solving 3x3 with Kociemba Two-Phase Algorithm for scramble:",e);const n=eg.solve(e,"kociemba");if(n&&typeof n=="string"){const i=this.normalizeMoves(n),s=new $n(3);for(let l=0;l<this.cube.cubies.length;l++)s.cubies[l].position.copy(this.cube.cubies[l].position),s.cubies[l].quaternion.copy(this.cube.cubies[l].quaternion),s.cubies[l].updateMatrixWorld(!0);const a=new Jr(s),o=new en(s);for(const l of i){const h=a.parseNotation(l);h&&a.applyMoveInstant(h)}if(o.isSolved()){const l=[this.createLectureItem({id:"dyn-optimal-3x3",title:`👑 神の手・最短ソルブ（わずか全${i.length}手で6面完成！）`,subtitle:"Kociemba二段階探索アルゴリズムで、極限の最短ルートを一瞬で計算",phaseName:"【神の手・最少手数】Kociemba二段階探索",category:"roadmap",cubeSize:3,algorithm:i.join(" "),focusMode:"all",goal:"最小手数（神の数字＝20手前後）で一気に6面完成させる",explanation:`Herbert Kociembaの二段階探索アルゴリズムにより計算された極限の最短解法（全${i.length}手）です！「▶ 自動再生」でお楽しみください！`,fingerTrickTips:"再生速度を2.0xや4.0xにすると、あっという間に完成する爽快感を味わえます！"})];return{totalMoves:i.length,items:l}}else console.warn("Kociemba verification failed, falling back to CFOP sticker solver")}}catch(n){console.warn("Kociemba solve error, fallback to CFOP/Scanner:",n)}try{const n=this.scanner.getSolverInputString(),i=Qm(n,{partitioned:!0}),s=[];let a=0;const o=[];if(i.cross&&o.push(...this.normalizeMoves(i.cross.join(" "))),i.f2l&&i.f2l.forEach(l=>o.push(...this.normalizeMoves(l))),i.oll&&o.push(...this.normalizeMoves(i.oll)),i.pll&&o.push(...this.normalizeMoves(i.pll)),o.length>0&&s.push(this.createLectureItem({id:"dyn-cfop-full",title:`🚀 3×3 完全ソルブ（全${o.length}手で6面完全完成！）`,subtitle:"現在の崩れ状態から、全自動で一気に6面完成へナビゲート",phaseName:"【全自動ナビ】6面完全完成一括ソルブ",category:"roadmap",cubeSize:3,algorithm:o.join(" "),focusMode:"all",goal:"3×3キューブを6面完全完成させる",explanation:`現在のキューブの配置を解析し、CFOP法（クロス・F2L・OLL・PLL）の全${o.length}手で確実に6面完成まで導きます。「▶ 自動再生」を押せば一気に完成まで進みます！`,fingerTrickTips:"速度選択ボタン（2.0x, 4.0x）でお好みのスピードに切り替えてお楽しみください！"})),i.cross&&i.cross.length>0){const l=this.normalizeMoves(i.cross.join(" "));l.length>0&&(a+=l.length,s.push(this.createLectureItem({id:"dyn-cross",title:"🧩 ソルブ Step 1: 白の十字（クロス）",subtitle:"底面の白センターと側面の色を揃える",phaseName:"【フェーズ 1/4】白クロス完成",category:"roadmap",cubeSize:3,algorithm:l.join(" "),focusMode:"cross",goal:"底面に側面センターと一致した白の十字架を作る",explanation:"現在の崩れ状態から、白のエッジを底面へ集めて完璧な白クロスを作ります。",fingerTrickTips:"矢印やガイドの手順通りに1手ずつ確実に回しましょう。"})))}if(i.f2l&&i.f2l.length>0&&i.f2l.forEach((l,h)=>{const f=this.normalizeMoves(l);f.length>0&&(a+=f.length,s.push(this.createLectureItem({id:`dyn-f2l-${h+1}`,title:`🧩 ソルブ Step 2-${h+1}: F2L スロット (${h+1}/4)`,subtitle:"コーナーとエッジを合体させて下2層を埋める",phaseName:`【フェーズ 2/4】F2Lスロット ${h+1}/4`,category:"roadmap",cubeSize:3,algorithm:f.join(" "),focusMode:"second_layer",goal:`下2層のコーナーとエッジ（スロット ${h+1}）を揃える`,explanation:"上面でコーナーとエッジをペアにし、目的のスロットへ流し込みます。",fingerTrickTips:"右手・左手のリズムを意識してスムーズに流し込みましょう。"})))}),i.oll&&i.oll.trim().length>0){const l=this.normalizeMoves(i.oll);l.length>0&&(a+=l.length,s.push(this.createLectureItem({id:"dyn-oll",title:"🧩 ソルブ Step 3: 上面を黄色一色にする (OLL)",subtitle:"上面の角と辺の向きを一撃で揃える",phaseName:"【フェーズ 3/4】OLL上面一色",category:"roadmap",cubeSize:3,algorithm:l.join(" "),focusMode:"oll",goal:"上面の9マスすべてを黄色にする",explanation:"下2層を壊さずに上面の黄色を一気に揃えるアルゴリズムです。",fingerTrickTips:"流れるような一連の手順として一気に回すのがコツです。"})))}if(i.pll&&i.pll.trim().length>0){const l=this.normalizeMoves(i.pll);l.length>0&&(a+=l.length,s.push(this.createLectureItem({id:"dyn-pll",title:"🧩 ソルブ Step 4: 6面完全完成へ導く (PLL)",subtitle:"最後のパーツ位置を合わせ、感動のゴールへ！",phaseName:"【フェーズ 4/4】PLL完全完成",category:"roadmap",cubeSize:3,algorithm:l.join(" "),focusMode:"pll",goal:"すべての面の色を正しく一致させ、キューブを完成させる",explanation:"最後の仕上げです！このアルゴリズムを回し終えると、6面すべてが完全に揃います！",fingerTrickTips:"最後まで崩さず正確に回し切りましょう！"})))}return{totalMoves:a,items:s}}catch(n){console.error("CFOP solver error:",n);const i=this.rotator?this.rotator.tracker.getOptimizedSolution():[];return i.length>0?{totalMoves:i.length,items:[this.createLectureItem({id:"dyn-fallback",title:`🧩 完全完成ソルブ（全${i.length}手）`,subtitle:"操作履歴からの最短逆手順ナビゲーション",phaseName:"【全自動ナビ】完全完成",category:"roadmap",cubeSize:3,algorithm:i.join(" "),focusMode:"all",goal:"6面を完全完成させる",explanation:"崩れ状態から最短ルートで6面完成までナビゲートします。"})]}:(alert("キューブの状態解析に失敗しました。面のステッカー配置をご確認ください。"),null)}}normalizeMoves(t){return t.replace(/MPRIME2/gi,"M2").replace(/MPRIME/gi,"M'").replace(/prime/gi,"'").replace(/[()[\]]/g," ").trim().split(/\s+/).filter(e=>e.length>0)}createLectureItem(t){const n=this.normalizeMoves(t.algorithm).map(i=>({moveNotation:i,explanation:`${i} を回転させます`}));return{...t,steps:n}}are4x4CentersSolved(t){var a;const e=t.cubieSize+t.gap,n=3/2,i=[{normal:new R(0,1,0),name:"U"},{normal:new R(0,-1,0),name:"D"},{normal:new R(0,0,1),name:"F"},{normal:new R(0,0,-1),name:"B"},{normal:new R(1,0,0),name:"R"},{normal:new R(-1,0,0),name:"L"}],s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)];for(const o of i){const l=[];for(const h of t.cubies){const f=Math.round(h.position.x/e+n),u=Math.round(h.position.y/e+n),c=Math.round(h.position.z/e+n);let d=!1;if((o.name==="U"&&u===3&&(f===1||f===2)&&(c===1||c===2)||o.name==="D"&&u===0&&(f===1||f===2)&&(c===1||c===2)||o.name==="F"&&c===3&&(f===1||f===2)&&(u===1||u===2)||o.name==="B"&&c===0&&(f===1||f===2)&&(u===1||u===2)||o.name==="R"&&f===3&&(u===1||u===2)&&(c===1||c===2)||o.name==="L"&&f===0&&(u===1||u===2)&&(c===1||c===2))&&(d=!0),!(!d||!Array.isArray(h.material)))for(let p=0;p<h.material.length;p++){const m=(a=h.material[p].userData)==null?void 0:a.originalColor;if(!m||m===wt.INTERNAL)continue;s[p].clone().applyQuaternion(h.quaternion).normalize().dot(o.normal)>.8&&l.push(m)}}if(l.length!==4||!l.every(h=>h===l[0]))return!1}return!0}}function we(r=10){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(r)}catch{}}function ig(r){const t=/2'?$/.test(r),e=r.endsWith("'"),n=r.replace(/2?'?$/,""),i=n.startsWith("2"),s=!i&&(n.endsWith("w")||/^[rludfb]$/.test(n)),a=n.replace(/^2/,"").replace(/w$/i,"").toUpperCase(),o={R:"右面",L:"左面",U:"上面",D:"下面",F:"手前面",B:"奥面",M:"中央縦列",E:"中央横列",S:"中央前列"},l=i?"（内層のみ）":s?"（2層同時）":"",h=(o[a]||a)+l;return t?`${h}を180°回転`:e?`${h}を反時計回りに90°`:`${h}を時計回りに90°`}class rg{constructor(){nt(this,"container");nt(this,"scene");nt(this,"camera");nt(this,"renderer");nt(this,"controls");nt(this,"cube");nt(this,"rotator");nt(this,"interaction");nt(this,"solver");nt(this,"currentSize",3);nt(this,"scrambleCount",25);nt(this,"solveMethod3x3","optimal");nt(this,"playbackSpeed",1);nt(this,"guideActive",!1);nt(this,"guideSteps",[]);nt(this,"guideIndex",0);nt(this,"isAutoPlaying",!1);nt(this,"guideStartTime",0);nt(this,"isBusy",!1);nt(this,"toastEl",document.getElementById("toast"));nt(this,"toastTimer",null);nt(this,"guideHudEl",document.getElementById("guide-hud"));nt(this,"stageHintEl",document.getElementById("stage-hint"));nt(this,"solvingOverlayEl",document.getElementById("solving-overlay"));nt(this,"freeDockEl",document.getElementById("free-dock"));nt(this,"guideDockEl",document.getElementById("guide-dock"));nt(this,"movesRibbonEl",document.getElementById("moves-ribbon"));nt(this,"progressFillEl",document.getElementById("progress-fill"));nt(this,"hudPhaseEl",document.getElementById("hud-phase-label"));nt(this,"hudCounterEl",document.getElementById("hud-step-counter"));nt(this,"hudNotationEl",document.getElementById("hud-next-notation"));nt(this,"hudDescEl",document.getElementById("hud-next-desc"));nt(this,"playBtnEl",document.getElementById("guide-play-btn"));nt(this,"prevBtnEl",document.getElementById("guide-prev-btn"));nt(this,"nextBtnEl",document.getElementById("guide-next-btn"));nt(this,"restartBtnEl",document.getElementById("guide-restart-btn"));nt(this,"completeSheetEl",document.getElementById("complete-sheet"));nt(this,"method3x3GroupEl",document.getElementById("method-3x3-group"));const t=document.getElementById("canvas-container");if(!t)throw new Error("canvas-container not found");this.container=t,this.scene=new um;const e=Math.max(this.container.clientWidth,1),n=Math.max(this.container.clientHeight,1);this.camera=new He(42,e/n,.1,100),this.updateCameraDistance(this.currentSize),this.renderer=new cm({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setSize(e,n),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));const i=this.renderer.domElement;i.style.touchAction="none",this.container.appendChild(i),this.controls=new Fm(this.camera,i),this.controls.rotateSpeed=2.2,this.controls.zoomSpeed=1,this.controls.noPan=!0,this.controls.staticMoving=!1,this.controls.dynamicDampingFactor=.14,this.controls.minDistance=4.5,this.controls.maxDistance=18,this.setupLights(),this.cube=new $n(this.currentSize),this.scene.add(this.cube.group),this.rotator=new Jr(this.cube),this.rotator.animationDuration=280,this.interaction=new Zm(i,this.camera,this.cube,this.rotator,this.controls),this.interaction.allowFaceRotation=!0,this.solver=new ng(this.cube,this.rotator),this.solver.solveMethod=this.solveMethod3x3,this.bindUI(),window.addEventListener("resize",()=>this.onResize()),this.animate()}setupLights(){const t=new Lm(16777215,.9);this.scene.add(t);const e=new Za(16777215,1.05);e.position.set(6,10,8),this.scene.add(e);const n=new Za(14412542,.45);n.position.set(-7,-4,-6),this.scene.add(n)}updateCameraDistance(t){const e=t===2?6.2:t===3?7.8:9.6;this.camera.position.set(e*.68,e*.56,e*.78),this.camera.up.set(0,1,0),this.camera.lookAt(0,0,0)}resetView(){we(8),this.updateCameraDistance(this.currentSize),this.controls.target.set(0,0,0),this.controls.update()}onResize(){const t=Math.max(this.container.clientWidth,1),e=Math.max(this.container.clientHeight,1);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.controls.handleResize()}showToast(t,e=2200){this.toastEl.textContent=t,this.toastEl.classList.add("show"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("show"),this.toastTimer=null},e)}bindUI(){var i,s,a,o,l,h,f;document.querySelectorAll(".size-btn").forEach(u=>{u.addEventListener("click",()=>{if(this.isBusy||this.rotator.isRotating)return;const c=Number(u.dataset.size);c!==this.currentSize&&(we(10),this.switchCubeSize(c))})}),(i=document.getElementById("reset-view-btn"))==null||i.addEventListener("click",()=>this.resetView());const t=document.getElementById("sound-toggle-btn"),e=document.getElementById("sound-icon-on"),n=document.getElementById("sound-icon-off");t==null||t.addEventListener("click",()=>{we(8),this.rotator.sound.enabled=!this.rotator.sound.enabled,t.classList.toggle("active",this.rotator.sound.enabled),e&&(e.style.display=this.rotator.sound.enabled?"":"none"),n&&(n.style.display=this.rotator.sound.enabled?"none":""),this.showToast(this.rotator.sound.enabled?"効果音 ON":"効果音 OFF",1400)}),document.querySelectorAll("[data-scramble]").forEach(u=>{u.addEventListener("click",()=>{we(6),this.scrambleCount=Number(u.dataset.scramble)||25,document.querySelectorAll("[data-scramble]").forEach(c=>c.classList.toggle("active",c===u))})}),document.querySelectorAll("[data-method]").forEach(u=>{u.addEventListener("click",()=>{we(6),this.solveMethod3x3=u.dataset.method||"optimal",this.solver.solveMethod=this.solveMethod3x3,document.querySelectorAll("[data-method]").forEach(c=>c.classList.toggle("active",c===u))})}),(s=document.getElementById("scramble-btn"))==null||s.addEventListener("click",()=>this.scrambleCube()),(a=document.getElementById("reset-btn"))==null||a.addEventListener("click",()=>{this.isBusy||this.rotator.isRotating||(we(12),this.exitGuide(),this.cube.setSize(this.currentSize),this.rotator.tracker.clear(),this.showToast("揃った状態にリセットしました",1500))}),(o=document.getElementById("solve-btn"))==null||o.addEventListener("click",()=>this.startSolveGuide()),this.restartBtnEl.addEventListener("click",()=>this.restartGuide()),this.prevBtnEl.addEventListener("click",()=>this.stepPrev()),this.nextBtnEl.addEventListener("click",()=>this.stepNext()),this.playBtnEl.addEventListener("click",()=>this.toggleAutoPlay()),document.querySelectorAll(".speed-btn").forEach(u=>{u.addEventListener("click",()=>{we(6),this.playbackSpeed=Number(u.dataset.speed)||1,document.querySelectorAll(".speed-btn").forEach(c=>c.classList.toggle("active",c===u)),this.updateRotatorDuration()})}),(l=document.getElementById("guide-exit-btn"))==null||l.addEventListener("click",()=>{we(10),this.exitGuide()}),(h=document.getElementById("sheet-close-btn"))==null||h.addEventListener("click",()=>{this.completeSheetEl.style.display="none"}),(f=document.getElementById("sheet-scramble-btn"))==null||f.addEventListener("click",()=>{this.completeSheetEl.style.display="none",this.exitGuide(),this.scrambleCube()})}switchCubeSize(t){this.exitGuide(),this.currentSize=t,this.cube.setSize(t),this.rotator.tracker.clear(),this.updateCameraDistance(t),this.controls.target.set(0,0,0),this.controls.update(),document.querySelectorAll(".size-btn").forEach(e=>{const n=Number(e.dataset.size)===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),this.method3x3GroupEl.style.display=t===3?"flex":"none",this.showToast(`${t}×${t} に切り替えました`,1400)}async scrambleCube(){if(this.isBusy||this.rotator.isRotating)return;this.isBusy=!0,we(14),this.exitGuide();const t=this.rotator.generateScramble(this.scrambleCount),e=this.rotator.animationDuration;this.rotator.animationDuration=this.scrambleCount>=40?55:75;try{for(const n of t)await this.rotator.applyMove(n);this.showToast(`${t.length}手でスクランブルしました`,1600)}finally{this.rotator.animationDuration=e,this.isBusy=!1}}async startSolveGuide(){if(this.isBusy||this.rotator.isRotating)return;if(new en(this.cube).isSolved()){this.showToast("すでに6面すべて揃っています！");return}this.isBusy=!0,we(14),this.solvingOverlayEl.style.display="flex";const e=document.getElementById("solving-title"),n=document.getElementById("solving-sub");e&&(e.textContent=`${this.currentSize}×${this.currentSize} 解法を解析中...`),n&&(n.textContent="オフラインソルバーで手順を生成しています"),await new Promise(i=>setTimeout(i,40));try{this.solver.solveMethod=this.solveMethod3x3;const i=await this.solver.solveCurrentCubeAsync(void 0,"fast");if(!i||i.items.length===0){this.showToast("解法が見つかりませんでした。リセットして再試行してください");return}const s=[];for(const a of i.items){const o=a.phaseName||a.title||"解法ガイド";for(const l of a.steps){const h=this.rotator.parseNotation(l.moveNotation);h&&s.push({notation:l.moveNotation,move:h,phase:o,desc:l.explanation||ig(l.moveNotation)})}}if(s.length===0){this.showToast("すでに完成状態です！");return}this.guideSteps=s,this.guideIndex=0,this.guideActive=!0,this.isAutoPlaying=!1,this.guideStartTime=performance.now(),this.interaction.allowFaceRotation=!1,this.updateRotatorDuration(),this.freeDockEl.style.display="none",this.guideDockEl.style.display="flex",this.guideHudEl.style.display="block",this.stageHintEl.style.display="none",this.renderMovesRibbon(),this.updateGuideUI(),this.showToast(`全 ${s.length} 手の解法ガイドを生成しました`,1800)}catch(i){console.error("Solve failed:",i),this.showToast("解析中にエラーが発生しました")}finally{this.solvingOverlayEl.style.display="none",this.isBusy=!1}}renderMovesRibbon(){this.movesRibbonEl.innerHTML="",this.guideSteps.forEach((t,e)=>{const n=document.createElement("span");n.className="move-pill",n.dataset.index=String(e),n.textContent=t.notation,this.movesRibbonEl.appendChild(n)})}updateRotatorDuration(){this.rotator.animationDuration=Math.max(70,Math.round(340/this.playbackSpeed))}updateGuideUI(){const t=this.guideSteps.length,e=this.guideIndex,n=t>0?Math.round(e/t*100):0;if(this.progressFillEl.style.width=`${n}%`,this.hudCounterEl.textContent=`${e} / ${t}`,e<t){const s=this.guideSteps[e];this.hudPhaseEl.textContent=s.phase,this.hudNotationEl.textContent=s.notation,this.hudDescEl.textContent=s.desc}else this.hudPhaseEl.textContent="完了",this.hudNotationEl.textContent="🎉",this.hudDescEl.textContent="6面すべて揃いました！";this.movesRibbonEl.querySelectorAll(".move-pill").forEach((s,a)=>{s.classList.toggle("done",a<e),s.classList.toggle("current",a===e),a===e&&s.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}),this.prevBtnEl.disabled=e<=0||this.isAutoPlaying,this.restartBtnEl.disabled=e<=0||this.isAutoPlaying,this.nextBtnEl.disabled=e>=t||this.isAutoPlaying,this.playBtnEl.classList.toggle("playing",this.isAutoPlaying),this.playBtnEl.textContent=this.isAutoPlaying?"⏸ 一時停止":e>=t?"✓ 完了":"▶ 自動再生"}async stepNext(){if(!this.guideActive||this.rotator.isRotating||this.guideIndex>=this.guideSteps.length)return;we(8);const t=this.guideSteps[this.guideIndex];this.guideIndex++,this.updateGuideUI(),await this.rotator.applyMove(t.move),this.guideIndex>=this.guideSteps.length&&this.onGuideCompleted()}async stepPrev(){if(!this.guideActive||this.rotator.isRotating||this.guideIndex<=0)return;we(8),this.guideIndex--;const t=this.guideSteps[this.guideIndex],e=Zi.getInverseMove(t.move);this.updateGuideUI(),await this.rotator.applyMove(e)}async restartGuide(){if(!(!this.guideActive||this.rotator.isRotating||this.guideIndex<=0)){for(we(12),this.isAutoPlaying=!1;this.guideIndex>0;){this.guideIndex--;const t=this.guideSteps[this.guideIndex],e=Zi.getInverseMove(t.move);this.rotator.applyMoveInstant(e),this.rotator.tracker.recordMove(e.name)}this.updateGuideUI(),this.showToast("ガイドの最初に戻しました",1300)}}async toggleAutoPlay(){if(this.guideActive){if(we(10),this.isAutoPlaying){this.isAutoPlaying=!1,this.updateGuideUI();return}for(this.guideIndex>=this.guideSteps.length&&await this.restartGuide(),this.isAutoPlaying=!0,this.updateGuideUI();this.isAutoPlaying&&this.guideActive&&this.guideIndex<this.guideSteps.length;){const t=this.guideSteps[this.guideIndex];if(this.guideIndex++,this.updateGuideUI(),await this.rotator.applyMove(t.move),!this.isAutoPlaying||!this.guideActive)break;const e=Math.max(40,Math.round(140/this.playbackSpeed));await new Promise(n=>setTimeout(n,e))}this.isAutoPlaying=!1,this.updateGuideUI(),this.guideActive&&this.guideIndex>=this.guideSteps.length&&this.onGuideCompleted()}}onGuideCompleted(){we(25),new en(this.cube).isSolved()&&this.rotator.tracker.clear(),this.rotator.sound.playCompleteFanfare();const t=Math.max(.1,(performance.now()-this.guideStartTime)/1e3),e=document.getElementById("stat-moves"),n=document.getElementById("stat-size"),i=document.getElementById("stat-time");e&&(e.textContent=`${this.guideSteps.length} 手`),n&&(n.textContent=`${this.currentSize}×${this.currentSize}`),i&&(i.textContent=`${t.toFixed(1)} 秒`),this.completeSheetEl.style.display="flex"}exitGuide(){this.isAutoPlaying=!1,this.guideActive=!1,this.guideSteps=[],this.guideIndex=0,this.interaction.allowFaceRotation=!0,this.rotator.animationDuration=280,this.guideHudEl.style.display="none",this.guideDockEl.style.display="none",this.freeDockEl.style.display="flex",this.stageHintEl.style.display="inline-flex"}animate(){requestAnimationFrame(()=>this.animate()),this.controls.update(),this.renderer.render(this.scene,this.camera)}}window.addEventListener("DOMContentLoaded",()=>{new rg});
