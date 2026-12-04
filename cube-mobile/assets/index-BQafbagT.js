var xc=Object.defineProperty;var Mc=(r,t,e)=>t in r?xc(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var K=(r,t,e)=>Mc(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jo="169",Mi={ROTATE:0,DOLLY:1,PAN:2},yc=0,ma=1,Sc=2,Ul=1,Ec=2,hn=3,Ln=0,Ue=1,sn=2,Cn=0,yi=1,ga=2,va=3,_a=4,bc=5,Xn=100,wc=101,Ac=102,Tc=103,Rc=104,Cc=200,Pc=201,Lc=202,Uc=203,io=204,ro=205,Dc=206,Fc=207,Ic=208,Oc=209,Nc=210,Bc=211,zc=212,kc=213,Gc=214,so=0,oo=1,ao=2,wi=3,lo=4,co=5,uo=6,ho=7,Dl=0,Hc=1,Vc=2,Pn=0,Wc=1,Xc=2,$c=3,jc=4,Yc=5,Kc=6,qc=7,Fl=300,Ai=301,Ti=302,fo=303,po=304,os=306,mo=1e3,jn=1001,go=1002,Xe=1003,Zc=1004,fr=1005,Ze=1006,ps=1007,Yn=1008,gn=1009,Il=1010,Ol=1011,rr=1012,Yo=1013,qn=1014,pn=1015,ur=1016,Ko=1017,qo=1018,Ri=1020,Nl=35902,Bl=1021,zl=1022,Je=1023,kl=1024,Gl=1025,Si=1026,Ci=1027,Hl=1028,Zo=1029,Vl=1030,Jo=1031,Qo=1033,Wr=33776,Xr=33777,$r=33778,jr=33779,vo=35840,_o=35841,xo=35842,Mo=35843,yo=36196,So=37492,Eo=37496,bo=37808,wo=37809,Ao=37810,To=37811,Ro=37812,Co=37813,Po=37814,Lo=37815,Uo=37816,Do=37817,Fo=37818,Io=37819,Oo=37820,No=37821,Yr=36492,Bo=36494,zo=36495,Wl=36283,ko=36284,Go=36285,Ho=36286,Jc=3200,Qc=3201,Xl=0,tu=1,Tn="",nn="srgb",Dn="srgb-linear",ta="display-p3",as="display-p3-linear",Qr="linear",se="srgb",ts="rec709",es="p3",ti=7680,xa=519,eu=512,nu=513,iu=514,$l=515,ru=516,su=517,ou=518,au=519,Ma=35044,ya="300 es",mn=2e3,ns=2001;class Jn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sa=1234567;const Ei=Math.PI/180,sr=180/Math.PI;function Ui(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[r&255]+ye[r>>8&255]+ye[r>>16&255]+ye[r>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function Me(r,t,e){return Math.max(t,Math.min(e,r))}function ea(r,t){return(r%t+t)%t}function lu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function cu(r,t,e){return r!==t?(e-r)/(t-r):0}function Qi(r,t,e){return(1-e)*r+e*t}function uu(r,t,e,n){return Qi(r,t,1-Math.exp(-e*n))}function hu(r,t=1){return t-Math.abs(ea(r,t*2)-t)}function fu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function du(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function pu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function mu(r,t){return r+Math.random()*(t-r)}function gu(r){return r*(.5-Math.random())}function vu(r){r!==void 0&&(Sa=r);let t=Sa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _u(r){return r*Ei}function xu(r){return r*sr}function Mu(r){return(r&r-1)===0&&r!==0}function yu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Su(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Eu(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),u=s((t+n)/2),f=a((t+n)/2),h=s((t-n)/2),c=a((t-n)/2),d=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(o*f,l*h,l*c,o*u);break;case"YZY":r.set(l*c,o*f,l*h,o*u);break;case"ZXZ":r.set(l*h,l*c,o*f,o*u);break;case"XZX":r.set(o*f,l*p,l*d,o*u);break;case"YXY":r.set(l*d,o*f,l*p,o*u);break;case"ZYZ":r.set(l*p,l*d,o*f,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ce(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ea={DEG2RAD:Ei,RAD2DEG:sr,generateUUID:Ui,clamp:Me,euclideanModulo:ea,mapLinear:lu,inverseLerp:cu,lerp:Qi,damp:uu,pingpong:hu,smoothstep:fu,smootherstep:du,randInt:pu,randFloat:mu,randFloatSpread:gu,seededRandom:vu,degToRad:_u,radToDeg:xu,isPowerOfTwo:Mu,ceilPowerOfTwo:yu,floorPowerOfTwo:Su,setQuaternionFromProperEuler:Eu,normalize:Ce,denormalize:vi};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(t,e,n,i,s,a,o,l,u){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,u)}set(t,e,n,i,s,a,o,l,u){const f=this.elements;return f[0]=t,f[1]=i,f[2]=o,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],f=n[4],h=n[7],c=n[2],d=n[5],p=n[8],v=i[0],m=i[3],g=i[6],x=i[1],_=i[4],y=i[7],w=i[2],T=i[5],b=i[8];return s[0]=a*v+o*x+l*w,s[3]=a*m+o*_+l*T,s[6]=a*g+o*y+l*b,s[1]=u*v+f*x+h*w,s[4]=u*m+f*_+h*T,s[7]=u*g+f*y+h*b,s[2]=c*v+d*x+p*w,s[5]=c*m+d*_+p*T,s[8]=c*g+d*y+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],u=t[7],f=t[8];return e*a*f-e*o*u-n*s*f+n*o*l+i*s*u-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],u=t[7],f=t[8],h=f*a-o*u,c=o*l-f*s,d=u*s-a*l,p=e*h+n*c+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(i*u-f*n)*v,t[2]=(o*n-i*a)*v,t[3]=c*v,t[4]=(f*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=d*v,t[7]=(n*l-u*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*a+u*o)+a+t,-i*u,i*l,-i*(-u*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ms.makeScale(t,e)),this}rotate(t){return this.premultiply(ms.makeRotation(-t)),this}translate(t,e){return this.premultiply(ms.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ms=new It;function jl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function is(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bu(){const r=is("canvas");return r.style.display="block",r}const ba={};function Kr(r){r in ba||(ba[r]=!0,console.warn(r))}function wu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Au(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tu(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const wa=new It().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Aa=new It().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xi={[Dn]:{transfer:Qr,primaries:ts,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[nn]:{transfer:se,primaries:ts,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[as]:{transfer:Qr,primaries:es,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(Aa),fromReference:r=>r.applyMatrix3(wa)},[ta]:{transfer:se,primaries:es,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(Aa),fromReference:r=>r.applyMatrix3(wa).convertLinearToSRGB()}},Ru=new Set([Dn,as]),te={enabled:!0,_workingColorSpace:Dn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Ru.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;const n=Xi[t].toReference,i=Xi[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return Xi[r].primaries},getTransfer:function(r){return r===Tn?Qr:Xi[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(Xi[t].luminanceCoefficients)}};function bi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function gs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ei;class Cu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ei===void 0&&(ei=is("canvas")),ei.width=t.width,ei.height=t.height;const n=ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=is("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=bi(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pu=0;class Yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(vs(i[a].image)):s.push(vs(i[a]))}else s=vs(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function vs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Cu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lu=0;class De extends Jn{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=jn,i=jn,s=Ze,a=Yn,o=Je,l=gn,u=De.DEFAULT_ANISOTROPY,f=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Ui(),this.name="",this.source=new Yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mo:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mo:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Fl;De.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,i=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,u=l[0],f=l[4],h=l[8],c=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(f-c)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+c)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(u+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(u+1)/2,y=(d+1)/2,w=(g+1)/2,T=(f+c)/4,b=(h+v)/4,C=(p+m)/4;return _>y&&_>w?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=T/n,s=b/n):y>w?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=C/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=b/s,i=C/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(c-f)*(c-f));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(h-v)/x,this.z=(c-f)/x,this.w=Math.acos((u+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uu extends Jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new De(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Yl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends Uu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Kl extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Du extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],u=n[i+1],f=n[i+2],h=n[i+3];const c=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=u,t[e+2]=f,t[e+3]=h;return}if(o===1){t[e+0]=c,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||l!==c||u!==d||f!==p){let m=1-o;const g=l*c+u*d+f*p+h*v,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const w=Math.sqrt(_),T=Math.atan2(w,g*x);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}const y=o*x;if(l=l*m+c*y,u=u*m+d*y,f=f*m+p*y,h=h*m+v*y,m===1-o){const w=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=w,u*=w,f*=w,h*=w}}t[e]=l,t[e+1]=u,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],u=n[i+2],f=n[i+3],h=s[a],c=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+f*h+l*d-u*c,t[e+1]=l*p+f*c+u*h-o*d,t[e+2]=u*p+f*d+o*c-l*h,t[e+3]=f*p-o*h-l*c-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(i/2),h=o(s/2),c=l(n/2),d=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=c*f*h+u*d*p,this._y=u*d*h-c*f*p,this._z=u*f*p+c*d*h,this._w=u*f*h-c*d*p;break;case"YXZ":this._x=c*f*h+u*d*p,this._y=u*d*h-c*f*p,this._z=u*f*p-c*d*h,this._w=u*f*h+c*d*p;break;case"ZXY":this._x=c*f*h-u*d*p,this._y=u*d*h+c*f*p,this._z=u*f*p+c*d*h,this._w=u*f*h-c*d*p;break;case"ZYX":this._x=c*f*h-u*d*p,this._y=u*d*h+c*f*p,this._z=u*f*p-c*d*h,this._w=u*f*h+c*d*p;break;case"YZX":this._x=c*f*h+u*d*p,this._y=u*d*h+c*f*p,this._z=u*f*p-c*d*h,this._w=u*f*h-c*d*p;break;case"XZY":this._x=c*f*h-u*d*p,this._y=u*d*h-c*f*p,this._z=u*f*p+c*d*h,this._w=u*f*h+c*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],u=e[2],f=e[6],h=e[10],c=n+o+h;if(c>0){const d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-u)*d,this._z=(a-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+u)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(s-u)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(s+u)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,u=e._z,f=e._w;return this._x=n*f+a*o+i*u-s*l,this._y=i*f+a*l+s*o-n*u,this._z=s*f+a*u+n*l-i*o,this._w=a*f-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const u=Math.sqrt(l),f=Math.atan2(u,o),h=Math.sin((1-e)*f)/u,c=Math.sin(e*f)/u;return this._w=a*h+this._w*c,this._x=n*h+this._x*c,this._y=i*h+this._y*c,this._z=s*h+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ta.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ta.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,u=2*(a*i-o*n),f=2*(o*e-s*i),h=2*(s*n-a*e);return this.x=e+l*u+a*h-o*f,this.y=n+l*f+o*u-s*h,this.z=i+l*h+s*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _s.copy(this).projectOnVector(t),this.sub(_s)}reflect(t){return this.sub(_s.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _s=new R,Ta=new Di;class hr{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,je):je.fromBufferAttribute(s,a),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($i),pr.subVectors(this.max,$i),ni.subVectors(t.a,$i),ii.subVectors(t.b,$i),ri.subVectors(t.c,$i),_n.subVectors(ii,ni),xn.subVectors(ri,ii),Nn.subVectors(ni,ri);let e=[0,-_n.z,_n.y,0,-xn.z,xn.y,0,-Nn.z,Nn.y,_n.z,0,-_n.x,xn.z,0,-xn.x,Nn.z,0,-Nn.x,-_n.y,_n.x,0,-xn.y,xn.x,0,-Nn.y,Nn.x,0];return!xs(e,ni,ii,ri,pr)||(e=[1,0,0,0,1,0,0,0,1],!xs(e,ni,ii,ri,pr))?!1:(mr.crossVectors(_n,xn),e=[mr.x,mr.y,mr.z],xs(e,ni,ii,ri,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const on=[new R,new R,new R,new R,new R,new R,new R,new R],je=new R,dr=new hr,ni=new R,ii=new R,ri=new R,_n=new R,xn=new R,Nn=new R,$i=new R,pr=new R,mr=new R,Bn=new R;function xs(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Bn.fromArray(r,s);const o=i.x*Math.abs(Bn.x)+i.y*Math.abs(Bn.y)+i.z*Math.abs(Bn.z),l=t.dot(Bn),u=e.dot(Bn),f=n.dot(Bn);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}const Fu=new hr,ji=new R,Ms=new R;class ls{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);const e=ji.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ji,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ms.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(Ms)),this.expandByPoint(ji.copy(t.center).sub(Ms))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const an=new R,ys=new R,gr=new R,Mn=new R,Ss=new R,vr=new R,Es=new R;class na{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,an)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=an.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(an.copy(this.origin).addScaledVector(this.direction,e),an.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ys.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(ys);const s=t.distanceTo(e)*.5,a=-this.direction.dot(gr),o=Mn.dot(this.direction),l=-Mn.dot(gr),u=Mn.lengthSq(),f=Math.abs(1-a*a);let h,c,d,p;if(f>0)if(h=a*l-o,c=a*o-l,p=s*f,h>=0)if(c>=-p)if(c<=p){const v=1/f;h*=v,c*=v,d=h*(h+a*c+2*o)+c*(a*h+c+2*l)+u}else c=s,h=Math.max(0,-(a*c+o)),d=-h*h+c*(c+2*l)+u;else c=-s,h=Math.max(0,-(a*c+o)),d=-h*h+c*(c+2*l)+u;else c<=-p?(h=Math.max(0,-(-a*s+o)),c=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+c*(c+2*l)+u):c<=p?(h=0,c=Math.min(Math.max(-s,-l),s),d=c*(c+2*l)+u):(h=Math.max(0,-(a*s+o)),c=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+c*(c+2*l)+u);else c=a>0?-s:s,h=Math.max(0,-(a*c+o)),d=-h*h+c*(c+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ys).addScaledVector(gr,c),d}intersectSphere(t,e){an.subVectors(t.center,this.origin);const n=an.dot(this.direction),i=an.dot(an)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,c=this.origin;return u>=0?(n=(t.min.x-c.x)*u,i=(t.max.x-c.x)*u):(n=(t.max.x-c.x)*u,i=(t.min.x-c.x)*u),f>=0?(s=(t.min.y-c.y)*f,a=(t.max.y-c.y)*f):(s=(t.max.y-c.y)*f,a=(t.min.y-c.y)*f),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-c.z)*h,l=(t.max.z-c.z)*h):(o=(t.max.z-c.z)*h,l=(t.min.z-c.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,an)!==null}intersectTriangle(t,e,n,i,s){Ss.subVectors(e,t),vr.subVectors(n,t),Es.crossVectors(Ss,vr);let a=this.direction.dot(Es),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,t);const l=o*this.direction.dot(vr.crossVectors(Mn,vr));if(l<0)return null;const u=o*this.direction.dot(Ss.cross(Mn));if(u<0||l+u>a)return null;const f=-o*Mn.dot(Es);return f<0?null:this.at(f/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,s,a,o,l,u,f,h,c,d,p,v,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,u,f,h,c,d,p,v,m)}set(t,e,n,i,s,a,o,l,u,f,h,c,d,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=f,g[10]=h,g[14]=c,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/si.setFromMatrixColumn(t,0).length(),s=1/si.setFromMatrixColumn(t,1).length(),a=1/si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),f=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const c=a*f,d=a*h,p=o*f,v=o*h;e[0]=l*f,e[4]=-l*h,e[8]=u,e[1]=d+p*u,e[5]=c-v*u,e[9]=-o*l,e[2]=v-c*u,e[6]=p+d*u,e[10]=a*l}else if(t.order==="YXZ"){const c=l*f,d=l*h,p=u*f,v=u*h;e[0]=c+v*o,e[4]=p*o-d,e[8]=a*u,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=v+c*o,e[10]=a*l}else if(t.order==="ZXY"){const c=l*f,d=l*h,p=u*f,v=u*h;e[0]=c-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=v-c*o,e[2]=-a*u,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const c=a*f,d=a*h,p=o*f,v=o*h;e[0]=l*f,e[4]=p*u-d,e[8]=c*u+v,e[1]=l*h,e[5]=v*u+c,e[9]=d*u-p,e[2]=-u,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const c=a*l,d=a*u,p=o*l,v=o*u;e[0]=l*f,e[4]=v-c*h,e[8]=p*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-u*f,e[6]=d*h+p,e[10]=c-v*h}else if(t.order==="XZY"){const c=a*l,d=a*u,p=o*l,v=o*u;e[0]=l*f,e[4]=-h,e[8]=u*f,e[1]=c*h+v,e[5]=a*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*f,e[10]=v*h+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Iu,t,Ou)}lookAt(t,e,n){const i=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),yn.crossVectors(n,Oe),yn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),yn.crossVectors(n,Oe)),yn.normalize(),_r.crossVectors(Oe,yn),i[0]=yn.x,i[4]=_r.x,i[8]=Oe.x,i[1]=yn.y,i[5]=_r.y,i[9]=Oe.y,i[2]=yn.z,i[6]=_r.z,i[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],f=n[1],h=n[5],c=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],_=n[7],y=n[11],w=n[15],T=i[0],b=i[4],C=i[8],L=i[12],M=i[1],E=i[5],D=i[9],B=i[13],V=i[2],$=i[6],W=i[10],tt=i[14],j=i[3],ot=i[7],gt=i[11],wt=i[15];return s[0]=a*T+o*M+l*V+u*j,s[4]=a*b+o*E+l*$+u*ot,s[8]=a*C+o*D+l*W+u*gt,s[12]=a*L+o*B+l*tt+u*wt,s[1]=f*T+h*M+c*V+d*j,s[5]=f*b+h*E+c*$+d*ot,s[9]=f*C+h*D+c*W+d*gt,s[13]=f*L+h*B+c*tt+d*wt,s[2]=p*T+v*M+m*V+g*j,s[6]=p*b+v*E+m*$+g*ot,s[10]=p*C+v*D+m*W+g*gt,s[14]=p*L+v*B+m*tt+g*wt,s[3]=x*T+_*M+y*V+w*j,s[7]=x*b+_*E+y*$+w*ot,s[11]=x*C+_*D+y*W+w*gt,s[15]=x*L+_*B+y*tt+w*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],u=t[13],f=t[2],h=t[6],c=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15];return p*(+s*l*h-i*u*h-s*o*c+n*u*c+i*o*d-n*l*d)+v*(+e*l*d-e*u*c+s*a*c-i*a*d+i*u*f-s*l*f)+m*(+e*u*h-e*o*d-s*a*h+n*a*d+s*o*f-n*u*f)+g*(-i*o*f-e*l*h+e*o*c+i*a*h-n*a*c+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],u=t[7],f=t[8],h=t[9],c=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=h*m*u-v*c*u+v*l*d-o*m*d-h*l*g+o*c*g,_=p*c*u-f*m*u-p*l*d+a*m*d+f*l*g-a*c*g,y=f*v*u-p*h*u+p*o*d-a*v*d-f*o*g+a*h*g,w=p*h*l-f*v*l-p*o*c+a*v*c+f*o*m-a*h*m,T=e*x+n*_+i*y+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/T;return t[0]=x*b,t[1]=(v*c*s-h*m*s-v*i*d+n*m*d+h*i*g-n*c*g)*b,t[2]=(o*m*s-v*l*s+v*i*u-n*m*u-o*i*g+n*l*g)*b,t[3]=(h*l*s-o*c*s-h*i*u+n*c*u+o*i*d-n*l*d)*b,t[4]=_*b,t[5]=(f*m*s-p*c*s+p*i*d-e*m*d-f*i*g+e*c*g)*b,t[6]=(p*l*s-a*m*s-p*i*u+e*m*u+a*i*g-e*l*g)*b,t[7]=(a*c*s-f*l*s+f*i*u-e*c*u-a*i*d+e*l*d)*b,t[8]=y*b,t[9]=(p*h*s-f*v*s-p*n*d+e*v*d+f*n*g-e*h*g)*b,t[10]=(a*v*s-p*o*s+p*n*u-e*v*u-a*n*g+e*o*g)*b,t[11]=(f*o*s-a*h*s-f*n*u+e*h*u+a*n*d-e*o*d)*b,t[12]=w*b,t[13]=(f*v*i-p*h*i+p*n*c-e*v*c-f*n*m+e*h*m)*b,t[14]=(p*o*i-a*v*i-p*n*l+e*v*l+a*n*m-e*o*m)*b,t[15]=(a*h*i-f*o*i+f*n*l-e*h*l-a*n*c+e*o*c)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,u=s*a,f=s*o;return this.set(u*a+n,u*o-i*l,u*l+i*o,0,u*o+i*l,f*o+n,f*l-i*a,0,u*l-i*o,f*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,u=s+s,f=a+a,h=o+o,c=s*u,d=s*f,p=s*h,v=a*f,m=a*h,g=o*h,x=l*u,_=l*f,y=l*h,w=n.x,T=n.y,b=n.z;return i[0]=(1-(v+g))*w,i[1]=(d+y)*w,i[2]=(p-_)*w,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(c+g))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(p+_)*b,i[9]=(m-x)*b,i[10]=(1-(c+v))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=si.set(i[0],i[1],i[2]).length();const a=si.set(i[4],i[5],i[6]).length(),o=si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ye.copy(this);const u=1/s,f=1/a,h=1/o;return Ye.elements[0]*=u,Ye.elements[1]*=u,Ye.elements[2]*=u,Ye.elements[4]*=f,Ye.elements[5]*=f,Ye.elements[6]*=f,Ye.elements[8]*=h,Ye.elements[9]*=h,Ye.elements[10]*=h,e.setFromRotationMatrix(Ye),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=mn){const l=this.elements,u=2*s/(e-t),f=2*s/(n-i),h=(e+t)/(e-t),c=(n+i)/(n-i);let d,p;if(o===mn)d=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===ns)d=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=mn){const l=this.elements,u=1/(e-t),f=1/(n-i),h=1/(a-s),c=(e+t)*u,d=(n+i)*f;let p,v;if(o===mn)p=(a+s)*h,v=-2*h;else if(o===ns)p=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const si=new R,Ye=new ie,Iu=new R(0,0,0),Ou=new R(1,1,1),yn=new R,_r=new R,Oe=new R,Ra=new ie,Ca=new Di;class Qe{constructor(t=0,e=0,n=0,i=Qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],u=i[5],f=i[9],h=i[2],c=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ra.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ra,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qe.DEFAULT_ORDER="XYZ";class ia{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nu=0;const Pa=new R,oi=new Di,ln=new ie,xr=new R,Yi=new R,Bu=new R,zu=new Di,La=new R(1,0,0),Ua=new R(0,1,0),Da=new R(0,0,1),Fa={type:"added"},ku={type:"removed"},ai={type:"childadded",child:null},bs={type:"childremoved",child:null};class ve extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new R,e=new Qe,n=new Di,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new It}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.multiply(oi),this}rotateOnWorldAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.premultiply(oi),this}rotateX(t){return this.rotateOnAxis(La,t)}rotateY(t){return this.rotateOnAxis(Ua,t)}rotateZ(t){return this.rotateOnAxis(Da,t)}translateOnAxis(t,e){return Pa.copy(t).applyQuaternion(this.quaternion),this.position.add(Pa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(La,t)}translateY(t){return this.translateOnAxis(Ua,t)}translateZ(t){return this.translateOnAxis(Da,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xr.copy(t):xr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Yi,xr,this.up):ln.lookAt(xr,Yi,this.up),this.quaternion.setFromRotationMatrix(ln),i&&(ln.extractRotation(i.matrixWorld),oi.setFromRotationMatrix(ln),this.quaternion.premultiply(oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fa),ai.child=t,this.dispatchEvent(ai),ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),bs.child=t,this.dispatchEvent(bs),bs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fa),ai.child=t,this.dispatchEvent(ai),ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const h=l[u];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),u=a(t.textures),f=a(t.images),h=a(t.shapes),c=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),c.length>0&&(n.skeletons=c),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const u in o){const f=o[u];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new R(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ke=new R,cn=new R,ws=new R,un=new R,li=new R,ci=new R,Ia=new R,As=new R,Ts=new R,Rs=new R,Cs=new le,Ps=new le,Ls=new le;class We{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ke.subVectors(t,e),i.cross(Ke);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ke.subVectors(i,e),cn.subVectors(n,e),ws.subVectors(t,e);const a=Ke.dot(Ke),o=Ke.dot(cn),l=Ke.dot(ws),u=cn.dot(cn),f=cn.dot(ws),h=a*u-o*o;if(h===0)return s.set(0,0,0),null;const c=1/h,d=(u*l-o*f)*c,p=(a*f-o*l)*c;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,un.x),l.addScaledVector(a,un.y),l.addScaledVector(o,un.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Cs.setScalar(0),Ps.setScalar(0),Ls.setScalar(0),Cs.fromBufferAttribute(t,e),Ps.fromBufferAttribute(t,n),Ls.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Cs,s.x),a.addScaledVector(Ps,s.y),a.addScaledVector(Ls,s.z),a}static isFrontFacing(t,e,n,i){return Ke.subVectors(n,e),cn.subVectors(t,e),Ke.cross(cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ke.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Ke.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return We.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return We.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return We.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return We.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return We.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;li.subVectors(i,n),ci.subVectors(s,n),As.subVectors(t,n);const l=li.dot(As),u=ci.dot(As);if(l<=0&&u<=0)return e.copy(n);Ts.subVectors(t,i);const f=li.dot(Ts),h=ci.dot(Ts);if(f>=0&&h<=f)return e.copy(i);const c=l*h-f*u;if(c<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(li,a);Rs.subVectors(t,s);const d=li.dot(Rs),p=ci.dot(Rs);if(p>=0&&d<=p)return e.copy(s);const v=d*u-l*p;if(v<=0&&u>=0&&p<=0)return o=u/(u-p),e.copy(n).addScaledVector(ci,o);const m=f*p-d*h;if(m<=0&&h-f>=0&&d-p>=0)return Ia.subVectors(s,i),o=(h-f)/(h-f+(d-p)),e.copy(i).addScaledVector(Ia,o);const g=1/(m+v+c);return a=v*g,o=c*g,e.copy(n).addScaledVector(li,a).addScaledVector(ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Us(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=ea(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Us(a,s,t+1/3),this.g=Us(a,s,t),this.b=Us(a,s,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=ql[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return te.fromWorkingColorSpace(Se.copy(this),t),Math.round(Me(Se.r*255,0,255))*65536+Math.round(Me(Se.g*255,0,255))*256+Math.round(Me(Se.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Se.copy(this),e);const n=Se.r,i=Se.g,s=Se.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,u;const f=(o+a)/2;if(o===a)l=0,u=0;else{const h=a-o;switch(u=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=f,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=nn){te.fromWorkingColorSpace(Se.copy(this),t);const e=Se.r,n=Se.g,i=Se.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(Mr);const n=Qi(Sn.h,Mr.h,e),i=Qi(Sn.s,Mr.s,e),s=Qi(Sn.l,Mr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Se=new qt;qt.NAMES=ql;let Gu=0;class Fi extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=yi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=ro,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==ro&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fn extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ce=new R,yr=new bt;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ma,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ma&&(t.usage=this.usage),t}}class Zl extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jl extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hu=0;const He=new ie,Ds=new ve,ui=new R,Ne=new hr,Ki=new hr,ge=new R;class Le extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jl(t)?Jl:Zl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new It().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,n){return He.makeTranslation(t,e,n),this.applyMatrix4(He),this}scale(t,e,n){return He.makeScale(t,e,n),this.applyMatrix4(He),this}lookAt(t){return Ds.lookAt(t),Ds.updateMatrix(),this.applyMatrix4(Ds.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ui).negate(),this.translate(ui.x,ui.y,ui.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new fe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ne.setFromBufferAttribute(s),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(ge.addVectors(Ne.min,Ki.min),Ne.expandByPoint(ge),ge.addVectors(Ne.max,Ki.max),Ne.expandByPoint(ge)):(Ne.expandByPoint(Ki.min),Ne.expandByPoint(Ki.max))}Ne.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ge));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)ge.fromBufferAttribute(o,u),l&&(ui.fromBufferAttribute(t,u),ge.add(ui)),i=Math.max(i,n.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new R,l[C]=new R;const u=new R,f=new R,h=new R,c=new bt,d=new bt,p=new bt,v=new R,m=new R;function g(C,L,M){u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),c.fromBufferAttribute(s,C),d.fromBufferAttribute(s,L),p.fromBufferAttribute(s,M),f.sub(u),h.sub(u),d.sub(c),p.sub(c);const E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(E),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(E),o[C].add(v),o[L].add(v),o[M].add(v),l[C].add(m),l[L].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,L=x.length;C<L;++C){const M=x[C],E=M.start,D=M.count;for(let B=E,V=E+D;B<V;B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const _=new R,y=new R,w=new R,T=new R;function b(C){w.fromBufferAttribute(i,C),T.copy(w);const L=o[C];_.copy(L),_.sub(w.multiplyScalar(w.dot(L))).normalize(),y.crossVectors(T,L);const E=y.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,E)}for(let C=0,L=x.length;C<L;++C){const M=x[C],E=M.start,D=M.count;for(let B=E,V=E+D;B<V;B+=3)b(t.getX(B+0)),b(t.getX(B+1)),b(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,d=n.count;c<d;c++)n.setXYZ(c,0,0,0);const i=new R,s=new R,a=new R,o=new R,l=new R,u=new R,f=new R,h=new R;if(t)for(let c=0,d=t.count;c<d;c+=3){const p=t.getX(c+0),v=t.getX(c+1),m=t.getX(c+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),f.subVectors(a,s),h.subVectors(i,s),f.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,m),o.add(f),l.add(f),u.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let c=0,d=e.count;c<d;c+=3)i.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),f.subVectors(a,s),h.subVectors(i,s),f.cross(h),n.setXYZ(c+0,f.x,f.y,f.z),n.setXYZ(c+1,f.x,f.y,f.z),n.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ge.fromBufferAttribute(t,e),ge.normalize(),t.setXYZ(e,ge.x,ge.y,ge.z)}toNonIndexed(){function t(o,l){const u=o.array,f=o.itemSize,h=o.normalized,c=new u.constructor(l.length*f);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let g=0;g<f;g++)c[p++]=u[d++]}return new $e(c,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],u=t(l,n);e.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let f=0,h=u.length;f<h;f++){const c=u[f],d=t(c,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const u=n[l];t.data.attributes[l]=u.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let h=0,c=u.length;h<c;h++){const d=u[h];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const u in i){const f=i[u];this.setAttribute(u,f.clone(e))}const s=t.morphAttributes;for(const u in s){const f=[],h=s[u];for(let c=0,d=h.length;c<d;c++)f.push(h[c].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let u=0,f=a.length;u<f;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Oa=new ie,zn=new na,Sr=new ls,Na=new R,Er=new R,br=new R,wr=new R,Fs=new R,Ar=new R,Ba=new R,Tr=new R;class we extends ve{constructor(t=new Le,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Ar.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=o[l],h=s[l];f!==0&&(Fs.fromBufferAttribute(h,t),a?Ar.addScaledVector(Fs,f):Ar.addScaledVector(Fs.sub(e),f))}e.add(Ar)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),zn.copy(t.ray).recast(t.near),!(Sr.containsPoint(zn.origin)===!1&&(zn.intersectSphere(Sr,Na)===null||zn.origin.distanceToSquared(Na)>(t.far-t.near)**2))&&(Oa.copy(s).invert(),zn.copy(t.ray).applyMatrix4(Oa),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,c=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=c.length;p<v;p++){const m=c[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,w=_;y<w;y+=3){const T=o.getX(y),b=o.getX(y+1),C=o.getX(y+2);i=Rr(this,g,t,n,u,f,h,T,b,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);i=Rr(this,a,t,n,u,f,h,x,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=c.length;p<v;p++){const m=c[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,w=_;y<w;y+=3){const T=y,b=y+1,C=y+2;i=Rr(this,g,t,n,u,f,h,T,b,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const x=m,_=m+1,y=m+2;i=Rr(this,a,t,n,u,f,h,x,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Vu(r,t,e,n,i,s,a,o){let l;if(t.side===Ue?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Ln,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(r.matrixWorld);const u=e.ray.origin.distanceTo(Tr);return u<e.near||u>e.far?null:{distance:u,point:Tr.clone(),object:r}}function Rr(r,t,e,n,i,s,a,o,l,u){r.getVertexPosition(o,Er),r.getVertexPosition(l,br),r.getVertexPosition(u,wr);const f=Vu(r,t,e,n,Er,br,wr,Ba);if(f){const h=new R;We.getBarycoord(Ba,Er,br,wr,h),i&&(f.uv=We.getInterpolatedAttribute(i,o,l,u,h,new bt)),s&&(f.uv1=We.getInterpolatedAttribute(s,o,l,u,h,new bt)),a&&(f.normal=We.getInterpolatedAttribute(a,o,l,u,h,new R),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const c={a:o,b:l,c:u,normal:new R,materialIndex:0};We.getNormal(Er,br,wr,c.normal),f.face=c,f.barycoord=h}return f}class Ii extends Le{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],f=[],h=[];let c=0,d=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(h,2));function p(v,m,g,x,_,y,w,T,b,C,L){const M=y/b,E=w/C,D=y/2,B=w/2,V=T/2,$=b+1,W=C+1;let tt=0,j=0;const ot=new R;for(let gt=0;gt<W;gt++){const wt=gt*E-B;for(let Ht=0;Ht<$;Ht++){const jt=Ht*M-D;ot[v]=jt*x,ot[m]=wt*_,ot[g]=V,u.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[g]=T>0?1:-1,f.push(ot.x,ot.y,ot.z),h.push(Ht/b),h.push(1-gt/C),tt+=1}}for(let gt=0;gt<C;gt++)for(let wt=0;wt<b;wt++){const Ht=c+wt+$*gt,jt=c+wt+$*(gt+1),Q=c+(wt+1)+$*(gt+1),rt=c+(wt+1)+$*gt;l.push(Ht,jt,rt),l.push(jt,Q,rt),j+=6}o.addGroup(d,j,L),d+=j,c+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pi(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Pe(r){const t={};for(let e=0;e<r.length;e++){const n=Pi(r[e]);for(const i in n)t[i]=n[i]}return t}function Wu(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ql(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Xu={clone:Pi,merge:Pe};var $u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pi(t.uniforms),this.uniformsGroups=Wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class tc extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const En=new R,za=new bt,ka=new bt;class Ve extends tc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ei*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Ei*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,za,ka),e.subVectors(ka,za)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ei*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/u,i*=a.width/l,n*=a.height/u}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hi=-90,fi=1;class Yu extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ve(hi,fi,t,e);i.layers=this.layers,this.add(i);const s=new Ve(hi,fi,t,e);s.layers=this.layers,this.add(s);const a=new Ve(hi,fi,t,e);a.layers=this.layers,this.add(a);const o=new Ve(hi,fi,t,e);o.layers=this.layers,this.add(o);const l=new Ve(hi,fi,t,e);l.layers=this.layers,this.add(l);const u=new Ve(hi,fi,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const u of e)this.remove(u);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,f]=this.children,h=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,u),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,f),t.setRenderTarget(h,c,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ec extends De{constructor(t,e,n,i,s,a,o,l,u,f){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,n,i,s,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ku extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ec(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ii(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Cn});s.uniforms.tEquirect.value=e;const a=new we(i,s),o=e.minFilter;return e.minFilter===Yn&&(e.minFilter=Ze),new Yu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const Is=new R,qu=new R,Zu=new It;class Vn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Is.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Is),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zu.getNormalMatrix(t),i=this.coplanarPoint(Is).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const kn=new ls,Cr=new R;class ra{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,s=new Vn,a=new Vn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],u=i[4],f=i[5],h=i[6],c=i[7],d=i[8],p=i[9],v=i[10],m=i[11],g=i[12],x=i[13],_=i[14],y=i[15];if(n[0].setComponents(l-s,c-u,m-d,y-g).normalize(),n[1].setComponents(l+s,c+u,m+d,y+g).normalize(),n[2].setComponents(l+a,c+f,m+p,y+x).normalize(),n[3].setComponents(l-a,c-f,m-p,y-x).normalize(),n[4].setComponents(l-o,c-h,m-v,y-_).normalize(),e===mn)n[5].setComponents(l+o,c+h,m+v,y+_).normalize();else if(e===ns)n[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(t){return kn.center.set(0,0,0),kn.radius=.7071067811865476,kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Cr.x=i.normal.x>0?t.max.x:t.min.x,Cr.y=i.normal.y>0?t.max.y:t.min.y,Cr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nc(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Ju(r){const t=new WeakMap;function e(o,l){const u=o.array,f=o.usage,h=u.byteLength,c=r.createBuffer();r.bindBuffer(l,c),r.bufferData(l,u,f),o.onUploadCallback();let d;if(u instanceof Float32Array)d=r.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=r.SHORT;else if(u instanceof Uint32Array)d=r.UNSIGNED_INT;else if(u instanceof Int32Array)d=r.INT;else if(u instanceof Int8Array)d=r.BYTE;else if(u instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){const f=l.array,h=l.updateRanges;if(r.bindBuffer(u,o),h.length===0)r.bufferSubData(u,0,f);else{h.sort((d,p)=>d.start-p.start);let c=0;for(let d=1;d<h.length;d++){const p=h[c],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++c,h[c]=v)}h.length=c+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];r.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=t.get(o);if(u===void 0)t.set(o,e(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:a}}class cs extends Le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),u=o+1,f=l+1,h=t/o,c=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<f;g++){const x=g*c-a;for(let _=0;_<u;_++){const y=_*h-s;p.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const _=x+u*g,y=x+u*(g+1),w=x+1+u*(g+1),T=x+1+u*g;d.push(_,y,T),d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,th=`#ifdef USE_ALPHAHASH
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
#endif`,eh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ih=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sh=`#ifdef USE_AOMAP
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
#endif`,oh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ah=`#ifdef USE_BATCHING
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
#endif`,lh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fh=`#ifdef USE_IRIDESCENCE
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
#endif`,dh=`#ifdef USE_BUMPMAP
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
#endif`,ph=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_h=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sh=`#define PI 3.141592653589793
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
} // validated`,Eh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bh=`vec3 transformedNormal = objectNormal;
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
#endif`,wh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ah=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Th=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ch="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ph=`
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
}`,Lh=`#ifdef USE_ENVMAP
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
#endif`,Uh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Fh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ih=`#ifdef USE_ENVMAP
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
#endif`,Oh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kh=`#ifdef USE_GRADIENTMAP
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
}`,Gh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wh=`uniform bool receiveShadow;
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
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,$h=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qh=`PhysicalMaterial material;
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
#endif`,Zh=`struct PhysicalMaterial {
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
}`,Jh=`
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
#endif`,Qh=`#if defined( RE_IndirectDiffuse )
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ef=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cf=`#if defined( USE_POINTS_UV )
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
#endif`,uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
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
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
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
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Af=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,If=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bf=`float getShadowMask() {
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
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Gf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,td=`uniform sampler2D t2D;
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
}`,ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sd=`#include <common>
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
}`,od=`#if DEPTH_PACKING == 3200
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
}`,ad=`#define DISTANCE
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
}`,ld=`#define DISTANCE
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
}`,cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ud=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hd=`uniform float scale;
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
}`,fd=`uniform vec3 diffuse;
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
}`,dd=`#include <common>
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
}`,pd=`uniform vec3 diffuse;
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
}`,md=`#define LAMBERT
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
}`,gd=`#define LAMBERT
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
}`,vd=`#define MATCAP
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
}`,_d=`#define MATCAP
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
}`,xd=`#define NORMAL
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
}`,Md=`#define NORMAL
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
}`,yd=`#define PHONG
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
}`,Sd=`#define PHONG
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
}`,Ed=`#define STANDARD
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
}`,bd=`#define STANDARD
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
}`,wd=`#define TOON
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
}`,Ad=`#define TOON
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
}`,Td=`uniform float size;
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Cd=`#include <common>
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
}`,Pd=`uniform vec3 color;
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
}`,Ld=`uniform float rotation;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Qu,alphahash_pars_fragment:th,alphamap_fragment:eh,alphamap_pars_fragment:nh,alphatest_fragment:ih,alphatest_pars_fragment:rh,aomap_fragment:sh,aomap_pars_fragment:oh,batching_pars_vertex:ah,batching_vertex:lh,begin_vertex:ch,beginnormal_vertex:uh,bsdfs:hh,iridescence_fragment:fh,bumpmap_pars_fragment:dh,clipping_planes_fragment:ph,clipping_planes_pars_fragment:mh,clipping_planes_pars_vertex:gh,clipping_planes_vertex:vh,color_fragment:_h,color_pars_fragment:xh,color_pars_vertex:Mh,color_vertex:yh,common:Sh,cube_uv_reflection_fragment:Eh,defaultnormal_vertex:bh,displacementmap_pars_vertex:wh,displacementmap_vertex:Ah,emissivemap_fragment:Th,emissivemap_pars_fragment:Rh,colorspace_fragment:Ch,colorspace_pars_fragment:Ph,envmap_fragment:Lh,envmap_common_pars_fragment:Uh,envmap_pars_fragment:Dh,envmap_pars_vertex:Fh,envmap_physical_pars_fragment:Xh,envmap_vertex:Ih,fog_vertex:Oh,fog_pars_vertex:Nh,fog_fragment:Bh,fog_pars_fragment:zh,gradientmap_pars_fragment:kh,lightmap_pars_fragment:Gh,lights_lambert_fragment:Hh,lights_lambert_pars_fragment:Vh,lights_pars_begin:Wh,lights_toon_fragment:$h,lights_toon_pars_fragment:jh,lights_phong_fragment:Yh,lights_phong_pars_fragment:Kh,lights_physical_fragment:qh,lights_physical_pars_fragment:Zh,lights_fragment_begin:Jh,lights_fragment_maps:Qh,lights_fragment_end:tf,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:rf,logdepthbuf_vertex:sf,map_fragment:of,map_pars_fragment:af,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:uf,metalnessmap_pars_fragment:hf,morphinstance_vertex:ff,morphcolor_vertex:df,morphnormal_vertex:pf,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:vf,normal_fragment_maps:_f,normal_pars_fragment:xf,normal_pars_vertex:Mf,normal_vertex:yf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:wf,iridescence_pars_fragment:Af,opaque_fragment:Tf,packing:Rf,premultiplied_alpha_fragment:Cf,project_vertex:Pf,dithering_fragment:Lf,dithering_pars_fragment:Uf,roughnessmap_fragment:Df,roughnessmap_pars_fragment:Ff,shadowmap_pars_fragment:If,shadowmap_pars_vertex:Of,shadowmap_vertex:Nf,shadowmask_pars_fragment:Bf,skinbase_vertex:zf,skinning_pars_vertex:kf,skinning_vertex:Gf,skinnormal_vertex:Hf,specularmap_fragment:Vf,specularmap_pars_fragment:Wf,tonemapping_fragment:Xf,tonemapping_pars_fragment:$f,transmission_fragment:jf,transmission_pars_fragment:Yf,uv_pars_fragment:Kf,uv_pars_vertex:qf,uv_vertex:Zf,worldpos_vertex:Jf,background_vert:Qf,background_frag:td,backgroundCube_vert:ed,backgroundCube_frag:nd,cube_vert:id,cube_frag:rd,depth_vert:sd,depth_frag:od,distanceRGBA_vert:ad,distanceRGBA_frag:ld,equirect_vert:cd,equirect_frag:ud,linedashed_vert:hd,linedashed_frag:fd,meshbasic_vert:dd,meshbasic_frag:pd,meshlambert_vert:md,meshlambert_frag:gd,meshmatcap_vert:vd,meshmatcap_frag:_d,meshnormal_vert:xd,meshnormal_frag:Md,meshphong_vert:yd,meshphong_frag:Sd,meshphysical_vert:Ed,meshphysical_frag:bd,meshtoon_vert:wd,meshtoon_frag:Ad,points_vert:Td,points_frag:Rd,shadow_vert:Cd,shadow_frag:Pd,sprite_vert:Ld,sprite_frag:Ud},ht={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},rn={basic:{uniforms:Pe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Pe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new qt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Pe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Pe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Pe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new qt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Pe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Pe([ht.points,ht.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Pe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Pe([ht.common,ht.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Pe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Pe([ht.sprite,ht.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Pe([ht.common,ht.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Pe([ht.lights,ht.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};rn.physical={uniforms:Pe([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const Pr={r:0,b:0,g:0},Gn=new Qe,Dd=new ie;function Fd(r,t,e,n,i,s,a){const o=new qt(0);let l=s===!0?0:1,u,f,h=null,c=0,d=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const y=p(x);y===null?g(o,l):y&&y.isColor&&(g(y,1),_=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(x,_){const y=p(_);y&&(y.isCubeTexture||y.mapping===os)?(f===void 0&&(f=new we(new Ii(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Pi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Gn.copy(_.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Dd.makeRotationFromEuler(Gn)),f.material.toneMapped=te.getTransfer(y.colorSpace)!==se,(h!==y||c!==y.version||d!==r.toneMapping)&&(f.material.needsUpdate=!0,h=y,c=y.version,d=r.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new we(new cs(2,2),new Un({name:"BackgroundMaterial",uniforms:Pi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=te.getTransfer(y.colorSpace)!==se,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||c!==y.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,h=y,c=y.version,d=r.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null))}function g(x,_){x.getRGB(Pr,Ql(r)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(o,l)},render:v,addToRenderList:m}}function Id(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null);let s=i,a=!1;function o(M,E,D,B,V){let $=!1;const W=h(B,D,E);s!==W&&(s=W,u(s.object)),$=d(M,B,D,V),$&&p(M,B,D,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(M,E,D,B),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return r.createVertexArray()}function u(M){return r.bindVertexArray(M)}function f(M){return r.deleteVertexArray(M)}function h(M,E,D){const B=D.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let $=V[E.id];$===void 0&&($={},V[E.id]=$);let W=$[B];return W===void 0&&(W=c(l()),$[B]=W),W}function c(M){const E=[],D=[],B=[];for(let V=0;V<e;V++)E[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,E,D,B){const V=s.attributes,$=E.attributes;let W=0;const tt=D.getAttributes();for(const j in tt)if(tt[j].location>=0){const gt=V[j];let wt=$[j];if(wt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function p(M,E,D,B){const V={},$=E.attributes;let W=0;const tt=D.getAttributes();for(const j in tt)if(tt[j].location>=0){let gt=$[j];gt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor));const wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),V[j]=wt,W++}s.attributes=V,s.attributesNum=W,s.index=B}function v(){const M=s.newAttributes;for(let E=0,D=M.length;E<D;E++)M[E]=0}function m(M){g(M,0)}function g(M,E){const D=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;D[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),V[M]!==E&&(r.vertexAttribDivisor(M,E),V[M]=E)}function x(){const M=s.newAttributes,E=s.enabledAttributes;for(let D=0,B=E.length;D<B;D++)E[D]!==M[D]&&(r.disableVertexAttribArray(D),E[D]=0)}function _(M,E,D,B,V,$,W){W===!0?r.vertexAttribIPointer(M,E,D,V,$):r.vertexAttribPointer(M,E,D,B,V,$)}function y(M,E,D,B){v();const V=B.attributes,$=D.getAttributes(),W=E.defaultAttributeValues;for(const tt in $){const j=$[tt];if(j.location>=0){let ot=V[tt];if(ot===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){const gt=ot.normalized,wt=ot.itemSize,Ht=t.get(ot);if(Ht===void 0)continue;const jt=Ht.buffer,Q=Ht.type,rt=Ht.bytesPerElement,vt=Q===r.INT||Q===r.UNSIGNED_INT||ot.gpuType===Yo;if(ot.isInterleavedBufferAttribute){const _t=ot.data,Dt=_t.stride,Ut=ot.offset;if(_t.isInstancedInterleavedBuffer){for(let zt=0;zt<j.locationSize;zt++)g(j.location+zt,_t.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let zt=0;zt<j.locationSize;zt++)m(j.location+zt);r.bindBuffer(r.ARRAY_BUFFER,jt);for(let zt=0;zt<j.locationSize;zt++)_(j.location+zt,wt/j.locationSize,Q,gt,Dt*rt,(Ut+wt/j.locationSize*zt)*rt,vt)}else{if(ot.isInstancedBufferAttribute){for(let _t=0;_t<j.locationSize;_t++)g(j.location+_t,ot.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let _t=0;_t<j.locationSize;_t++)m(j.location+_t);r.bindBuffer(r.ARRAY_BUFFER,jt);for(let _t=0;_t<j.locationSize;_t++)_(j.location+_t,wt/j.locationSize,Q,gt,wt*rt,wt/j.locationSize*_t*rt,vt)}}else if(W!==void 0){const gt=W[tt];if(gt!==void 0)switch(gt.length){case 2:r.vertexAttrib2fv(j.location,gt);break;case 3:r.vertexAttrib3fv(j.location,gt);break;case 4:r.vertexAttrib4fv(j.location,gt);break;default:r.vertexAttrib1fv(j.location,gt)}}}}x()}function w(){C();for(const M in n){const E=n[M];for(const D in E){const B=E[D];for(const V in B)f(B[V].object),delete B[V];delete E[D]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const E=n[M.id];for(const D in E){const B=E[D];for(const V in B)f(B[V].object),delete B[V];delete E[D]}delete n[M.id]}function b(M){for(const E in n){const D=n[E];if(D[M.id]===void 0)continue;const B=D[M.id];for(const V in B)f(B[V].object),delete B[V];delete D[M.id]}}function C(){L(),a=!0,s!==i&&(s=i,u(s.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Od(r,t,e){let n;function i(u){n=u}function s(u,f){r.drawArrays(n,u,f),e.update(f,n,1)}function a(u,f,h){h!==0&&(r.drawArraysInstanced(n,u,f,h),e.update(f,n,h))}function o(u,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];e.update(d,n,1)}function l(u,f,h,c){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)a(u[p],f[p],c[p]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,f,0,c,0,h);let p=0;for(let v=0;v<h;v++)p+=f[v];for(let v=0;v<c.length;v++)e.update(p,n,c[v])}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Nd(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==Je&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const C=b===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==gn&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==pn&&!C)}function l(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const f=l(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const h=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(c===!0){const b=t.get("EXT_clip_control");b.clipControlEXT(b.LOWER_LEFT_EXT,b.ZERO_TO_ONE_EXT)}const d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function Bd(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Vn,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const d=h.length!==0||c||n!==0||i;return i=c,n=h.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,c){e=f(h,c,0)},this.setState=function(h,c,d){const p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=r.get(h);if(!i||p===null||p.length===0||s&&!m)s?f(null):u();else{const x=s?0:n,_=x*4;let y=g.clippingState||null;l.value=y,y=f(p,c,_,d);for(let w=0;w!==_;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,c,d,p){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,x=c.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function zd(r){let t=new WeakMap;function e(a,o){return o===fo?a.mapping=Ai:o===po&&(a.mapping=Ti),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===fo||o===po)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const u=new Ku(l.height);return u.fromEquirectangularTexture(r,a),t.set(a,u),a.addEventListener("dispose",i),e(u.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ic extends tc{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _i=4,Ga=[.125,.215,.35,.446,.526,.582],$n=20,Os=new ic,Ha=new qt;let Ns=null,Bs=0,zs=0,ks=!1;const Wn=(1+Math.sqrt(5))/2,di=1/Wn,Va=[new R(-Wn,di,0),new R(Wn,di,0),new R(-di,0,Wn),new R(di,0,Wn),new R(0,Wn,-di),new R(0,Wn,di),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Wa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ns=this._renderer.getRenderTarget(),Bs=this._renderer.getActiveCubeFace(),zs=this._renderer.getActiveMipmapLevel(),ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ja(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$a(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ns,Bs,zs),this._renderer.xr.enabled=ks,t.scissorTest=!1,Lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ti?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ns=this._renderer.getRenderTarget(),Bs=this._renderer.getActiveCubeFace(),zs=this._renderer.getActiveMipmapLevel(),ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:ur,format:Je,colorSpace:Dn,depthBuffer:!1},i=Xa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xa(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kd(s)),this._blurMaterial=Gd(s,t,e)}return i}_compileMaterial(t){const e=new we(this._lodPlanes[0],t);this._renderer.compile(e,Os)}_sceneToCubeUV(t,e,n,i){const o=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,c=f.toneMapping;f.getClearColor(Ha),f.toneMapping=Pn,f.autoClear=!1;const d=new fn({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),p=new we(new Ii,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Ha),v=!0);for(let g=0;g<6;g++){const x=g%3;x===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):x===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));const _=this._cubeSize;Lr(i,x*_,g>2?_:0,_,_),f.setRenderTarget(i),v&&f.render(p,o),f.render(t,o)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=c,f.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ai||t.mapping===Ti;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ja()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$a());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Os)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Va[(i-s-1)%Va.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new we(this._lodPlanes[i],u),c=u.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*$n-1),v=s/p,m=isFinite(s)?1+Math.floor(f*v):$n;m>$n&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$n}`);const g=[];let x=0;for(let b=0;b<$n;++b){const C=b/v,L=Math.exp(-C*C/2);g.push(L),b===0?x+=L:b<m&&(x+=2*L)}for(let b=0;b<g.length;b++)g[b]=g[b]/x;c.envMap.value=t.texture,c.samples.value=m,c.weights.value=g,c.latitudinal.value=a==="latitudinal",o&&(c.poleAxis.value=o);const{_lodMax:_}=this;c.dTheta.value=p,c.mipInt.value=_-n;const y=this._sizeLods[i],w=3*y*(i>_-_i?i-_+_i:0),T=4*(this._cubeSize-y);Lr(e,w,T,3*y,2*y),l.setRenderTarget(e),l.render(h,Os)}}function kd(r){const t=[],e=[],n=[];let i=r;const s=r-_i+1+Ga.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-_i?l=Ga[a-r+_i-1]:a===0&&(l=0),n.push(l);const u=1/(o-2),f=-u,h=1+u,c=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,v=3,m=2,g=1,x=new Float32Array(v*p*d),_=new Float32Array(m*p*d),y=new Float32Array(g*p*d);for(let T=0;T<d;T++){const b=T%3*2/3-1,C=T>2?0:-1,L=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];x.set(L,v*p*T),_.set(c,m*p*T);const M=[T,T,T,T,T,T];y.set(M,g*p*T)}const w=new Le;w.setAttribute("position",new $e(x,v)),w.setAttribute("uv",new $e(_,m)),w.setAttribute("faceIndex",new $e(y,g)),t.push(w),i>_i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xa(r,t,e){const n=new Zn(r,t,e);return n.texture.mapping=os,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Gd(r,t,e){const n=new Float32Array($n),i=new R(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sa(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function $a(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sa(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function ja(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function sa(){return`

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
	`}function Hd(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,u=l===fo||l===po,f=l===Ai||l===Ti;if(u||f){let h=t.get(o);const c=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==c)return e===null&&(e=new Wa(r)),h=u?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return u&&d&&d.height>0||f&&d&&i(d)?(e===null&&(e=new Wa(r)),h=u?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0;const u=6;for(let f=0;f<u;f++)o[f]!==void 0&&l++;return l===u}function s(o){const l=o.target;l.removeEventListener("dispose",s);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Vd(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Kr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Wd(r,t,e,n){const i={},s=new WeakMap;function a(h){const c=h.target;c.index!==null&&t.remove(c.index);for(const p in c.attributes)t.remove(c.attributes[p]);for(const p in c.morphAttributes){const v=c.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)t.remove(v[m])}c.removeEventListener("dispose",a),delete i[c.id];const d=s.get(c);d&&(t.remove(d),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(h,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,e.memory.geometries++),c}function l(h){const c=h.attributes;for(const p in c)t.update(c[p],r.ARRAY_BUFFER);const d=h.morphAttributes;for(const p in d){const v=d[p];for(let m=0,g=v.length;m<g;m++)t.update(v[m],r.ARRAY_BUFFER)}}function u(h){const c=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){const w=x[_+0],T=x[_+1],b=x[_+2];c.push(w,T,T,b,b,w)}}else if(p!==void 0){const x=p.array;v=p.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const w=_+0,T=_+1,b=_+2;c.push(w,T,T,b,b,w)}}else return;const m=new(jl(c)?Jl:Zl)(c,1);m.version=v;const g=s.get(h);g&&t.remove(g),s.set(h,m)}function f(h){const c=s.get(h);if(c){const d=h.index;d!==null&&c.version<d.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function Xd(r,t,e){let n;function i(c){n=c}let s,a;function o(c){s=c.type,a=c.bytesPerElement}function l(c,d){r.drawElements(n,d,s,c*a),e.update(d,n,1)}function u(c,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,c*a,p),e.update(d,n,p))}function f(c,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,c,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function h(c,d,p,v){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)u(c[g]/a,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,c,0,v,0,p);let g=0;for(let x=0;x<p;x++)g+=d[x];for(let x=0;x<v.length;x++)e.update(g,n,v[x])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function $d(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function jd(r,t,e){const n=new WeakMap,i=new le;function s(a,o,l){const u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let c=n.get(o);if(c===void 0||c.count!==h){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;c!==void 0&&c.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const b=new Float32Array(w*T*4*h),C=new Kl(b,w,T,h);C.type=pn,C.needsUpdate=!0;const L=y*4;for(let E=0;E<h;E++){const D=g[E],B=x[E],V=_[E],$=w*T*4*E;for(let W=0;W<D.count;W++){const tt=W*L;p===!0&&(i.fromBufferAttribute(D,W),b[$+tt+0]=i.x,b[$+tt+1]=i.y,b[$+tt+2]=i.z,b[$+tt+3]=0),v===!0&&(i.fromBufferAttribute(B,W),b[$+tt+4]=i.x,b[$+tt+5]=i.y,b[$+tt+6]=i.z,b[$+tt+7]=0),m===!0&&(i.fromBufferAttribute(V,W),b[$+tt+8]=i.x,b[$+tt+9]=i.y,b[$+tt+10]=i.z,b[$+tt+11]=V.itemSize===4?i.w:1)}}c={count:h,texture:C,size:new bt(w,T)},n.set(o,c),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<u.length;m++)p+=u[m];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",u)}l.getUniforms().setValue(r,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",c.size)}return{update:s}}function Yd(r,t,e,n){let i=new WeakMap;function s(l){const u=n.render.frame,f=l.geometry,h=t.get(l,f);if(i.get(h)!==u&&(t.update(h),i.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){const c=l.skeleton;i.get(c)!==u&&(c.update(),i.set(c,u))}return h}function a(){i=new WeakMap}function o(l){const u=l.target;u.removeEventListener("dispose",o),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:a}}class rc extends De{constructor(t,e,n,i,s,a,o,l,u,f=Si){if(f!==Si&&f!==Ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Si&&(n=qn),n===void 0&&f===Ci&&(n=Ri),super(null,i,s,a,o,l,f,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xe,this.minFilter=l!==void 0?l:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const sc=new De,Ya=new rc(1,1),oc=new Kl,ac=new Du,lc=new ec,Ka=[],qa=[],Za=new Float32Array(16),Ja=new Float32Array(9),Qa=new Float32Array(4);function Oi(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Ka[i];if(s===void 0&&(s=new Float32Array(i),Ka[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function de(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function pe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function us(r,t){let e=qa[t];e===void 0&&(e=new Int32Array(t),qa[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Kd(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function qd(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;r.uniform2fv(this.addr,t),pe(e,t)}}function Zd(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;r.uniform3fv(this.addr,t),pe(e,t)}}function Jd(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;r.uniform4fv(this.addr,t),pe(e,t)}}function Qd(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;Qa.set(n),r.uniformMatrix2fv(this.addr,!1,Qa),pe(e,n)}}function tp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;Ja.set(n),r.uniformMatrix3fv(this.addr,!1,Ja),pe(e,n)}}function ep(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;Za.set(n),r.uniformMatrix4fv(this.addr,!1,Za),pe(e,n)}}function np(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function ip(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;r.uniform2iv(this.addr,t),pe(e,t)}}function rp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;r.uniform3iv(this.addr,t),pe(e,t)}}function sp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;r.uniform4iv(this.addr,t),pe(e,t)}}function op(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function ap(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;r.uniform2uiv(this.addr,t),pe(e,t)}}function lp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;r.uniform3uiv(this.addr,t),pe(e,t)}}function cp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;r.uniform4uiv(this.addr,t),pe(e,t)}}function up(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Ya.compareFunction=$l,s=Ya):s=sc,e.setTexture2D(t||s,i)}function hp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ac,i)}function fp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||lc,i)}function dp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||oc,i)}function pp(r){switch(r){case 5126:return Kd;case 35664:return qd;case 35665:return Zd;case 35666:return Jd;case 35674:return Qd;case 35675:return tp;case 35676:return ep;case 5124:case 35670:return np;case 35667:case 35671:return ip;case 35668:case 35672:return rp;case 35669:case 35673:return sp;case 5125:return op;case 36294:return ap;case 36295:return lp;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return up;case 35679:case 36299:case 36307:return hp;case 35680:case 36300:case 36308:case 36293:return fp;case 36289:case 36303:case 36311:case 36292:return dp}}function mp(r,t){r.uniform1fv(this.addr,t)}function gp(r,t){const e=Oi(t,this.size,2);r.uniform2fv(this.addr,e)}function vp(r,t){const e=Oi(t,this.size,3);r.uniform3fv(this.addr,e)}function _p(r,t){const e=Oi(t,this.size,4);r.uniform4fv(this.addr,e)}function xp(r,t){const e=Oi(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Mp(r,t){const e=Oi(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function yp(r,t){const e=Oi(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Sp(r,t){r.uniform1iv(this.addr,t)}function Ep(r,t){r.uniform2iv(this.addr,t)}function bp(r,t){r.uniform3iv(this.addr,t)}function wp(r,t){r.uniform4iv(this.addr,t)}function Ap(r,t){r.uniform1uiv(this.addr,t)}function Tp(r,t){r.uniform2uiv(this.addr,t)}function Rp(r,t){r.uniform3uiv(this.addr,t)}function Cp(r,t){r.uniform4uiv(this.addr,t)}function Pp(r,t,e){const n=this.cache,i=t.length,s=us(e,i);de(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||sc,s[a])}function Lp(r,t,e){const n=this.cache,i=t.length,s=us(e,i);de(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ac,s[a])}function Up(r,t,e){const n=this.cache,i=t.length,s=us(e,i);de(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||lc,s[a])}function Dp(r,t,e){const n=this.cache,i=t.length,s=us(e,i);de(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||oc,s[a])}function Fp(r){switch(r){case 5126:return mp;case 35664:return gp;case 35665:return vp;case 35666:return _p;case 35674:return xp;case 35675:return Mp;case 35676:return yp;case 5124:case 35670:return Sp;case 35667:case 35671:return Ep;case 35668:case 35672:return bp;case 35669:case 35673:return wp;case 5125:return Ap;case 36294:return Tp;case 36295:return Rp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return Up;case 36289:case 36303:case 36311:case 36292:return Dp}}class Ip{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pp(e.type)}}class Op{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fp(e.type)}}class Np{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Gs=/(\w+)(\])?(\[|\.)?/g;function tl(r,t){r.seq.push(t),r.map[t.id]=t}function Bp(r,t,e){const n=r.name,i=n.length;for(Gs.lastIndex=0;;){const s=Gs.exec(n),a=Gs.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===i){tl(e,u===void 0?new Ip(o,r,t):new Op(o,r,t));break}else{let h=e.map[o];h===void 0&&(h=new Np(o),tl(e,h)),e=h}}}class qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Bp(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function el(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const zp=37297;let kp=0;function Gp(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Hp(r){const t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(r);let n;switch(t===e?n="":t===es&&e===ts?n="LinearDisplayP3ToLinearSRGB":t===ts&&e===es&&(n="LinearSRGBToLinearDisplayP3"),r){case Dn:case as:return[n,"LinearTransferOETF"];case nn:case ta:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function nl(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Gp(r.getShaderSource(t),a)}else return i}function Vp(r,t){const e=Hp(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Wp(r,t){let e;switch(t){case Wc:e="Linear";break;case Xc:e="Reinhard";break;case $c:e="Cineon";break;case jc:e="ACESFilmic";break;case Kc:e="AgX";break;case qc:e="Neutral";break;case Yc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ur=new R;function Xp(){te.getLuminanceCoefficients(Ur);const r=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $p(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function jp(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yp(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Zi(r){return r!==""}function il(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Kp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vo(r){return r.replace(Kp,Zp)}const qp=new Map;function Zp(r,t){let e=Bt[t];if(e===void 0){const n=qp.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vo(e)}const Jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(r){return r.replace(Jp,Qp)}function Qp(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ol(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function tm(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ec?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===hn&&(t="SHADOWMAP_TYPE_VSM"),t}function em(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ai:case Ti:t="ENVMAP_TYPE_CUBE";break;case os:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nm(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ti:t="ENVMAP_MODE_REFRACTION";break}return t}function im(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Dl:t="ENVMAP_BLENDING_MULTIPLY";break;case Hc:t="ENVMAP_BLENDING_MIX";break;case Vc:t="ENVMAP_BLENDING_ADD";break}return t}function rm(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function sm(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=tm(e),u=em(e),f=nm(e),h=im(e),c=rm(e),d=$p(e),p=jp(s),v=i.createProgram();let m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zi).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zi).join(`
`),g.length>0&&(g+=`
`)):(m=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),g=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Pn?Wp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Vp("linearToOutputTexel",e.outputColorSpace),Xp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=Vo(a),a=il(a,e),a=rl(a,e),o=Vo(o),o=il(o,e),o=rl(o,e),a=sl(a),o=sl(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=x+m+a,y=x+g+o,w=el(i,i.VERTEX_SHADER,_),T=el(i,i.FRAGMENT_SHADER,y);i.attachShader(v,w),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function b(E){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(v).trim(),B=i.getShaderInfoLog(w).trim(),V=i.getShaderInfoLog(T).trim();let $=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,w,T);else{const tt=nl(i,w,"vertex"),j=nl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+tt+`
`+j)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||V==="")&&(W=!1);W&&(E.diagnostics={runnable:$,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:g}})}i.deleteShader(w),i.deleteShader(T),C=new qr(i,v),L=Yp(i,v)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let L;this.getAttributes=function(){return L===void 0&&b(this),L};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,zp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=T,this}let om=0;class am{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lm(t),e.set(t,n)),n}}class lm{constructor(t){this.id=om++,this.code=t,this.usedTimes=0}}function cm(r,t,e,n,i,s,a){const o=new ia,l=new am,u=new Set,f=[],h=i.logarithmicDepthBuffer,c=i.reverseDepthBuffer,d=i.vertexTextures;let p=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return u.add(M),M===0?"uv":`uv${M}`}function g(M,E,D,B,V){const $=B.fog,W=V.geometry,tt=M.isMeshStandardMaterial?B.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||tt),ot=j&&j.mapping===os?j.image.height:null,gt=v[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ht=wt!==void 0?wt.length:0;let jt=0;W.morphAttributes.position!==void 0&&(jt=1),W.morphAttributes.normal!==void 0&&(jt=2),W.morphAttributes.color!==void 0&&(jt=3);let Q,rt,vt,_t;if(gt){const me=rn[gt];Q=me.vertexShader,rt=me.fragmentShader}else Q=M.vertexShader,rt=M.fragmentShader,l.update(M),vt=l.getVertexShaderID(M),_t=l.getFragmentShaderID(M);const Dt=r.getRenderTarget(),Ut=V.isInstancedMesh===!0,zt=V.isBatchedMesh===!0,Vt=!!M.map,Ot=!!M.matcap,z=!!j,Ae=!!M.aoMap,Wt=!!M.lightMap,kt=!!M.bumpMap,Ct=!!M.normalMap,Jt=!!M.displacementMap,Rt=!!M.emissiveMap,U=!!M.metalnessMap,A=!!M.roughnessMap,X=M.anisotropy>0,J=M.clearcoat>0,it=M.dispersion>0,Z=M.iridescence>0,Et=M.sheen>0,ut=M.transmission>0,Mt=X&&!!M.anisotropyMap,Yt=J&&!!M.clearcoatMap,st=J&&!!M.clearcoatNormalMap,pt=J&&!!M.clearcoatRoughnessMap,Pt=Z&&!!M.iridescenceMap,Lt=Z&&!!M.iridescenceThicknessMap,yt=Et&&!!M.sheenColorMap,Gt=Et&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,ee=!!M.specularColorMap,G=!!M.specularIntensityMap,mt=ut&&!!M.transmissionMap,Y=ut&&!!M.thicknessMap,et=!!M.gradientMap,dt=!!M.alphaMap,ft=M.alphaTest>0,Xt=!!M.alphaHash,ae=!!M.extensions;let _e=Pn;M.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(_e=r.toneMapping);const Kt={shaderID:gt,shaderType:M.type,shaderName:M.name,vertexShader:Q,fragmentShader:rt,defines:M.defines,customVertexShaderID:vt,customFragmentShaderID:_t,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:zt,batchingColor:zt&&V._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&V.instanceColor!==null,instancingMorph:Ut&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Dt===null?r.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Dn,alphaToCoverage:!!M.alphaToCoverage,map:Vt,matcap:Ot,envMap:z,envMapMode:z&&j.mapping,envMapCubeUVHeight:ot,aoMap:Ae,lightMap:Wt,bumpMap:kt,normalMap:Ct,displacementMap:d&&Jt,emissiveMap:Rt,normalMapObjectSpace:Ct&&M.normalMapType===tu,normalMapTangentSpace:Ct&&M.normalMapType===Xl,metalnessMap:U,roughnessMap:A,anisotropy:X,anisotropyMap:Mt,clearcoat:J,clearcoatMap:Yt,clearcoatNormalMap:st,clearcoatRoughnessMap:pt,dispersion:it,iridescence:Z,iridescenceMap:Pt,iridescenceThicknessMap:Lt,sheen:Et,sheenColorMap:yt,sheenRoughnessMap:Gt,specularMap:Ft,specularColorMap:ee,specularIntensityMap:G,transmission:ut,transmissionMap:mt,thicknessMap:Y,gradientMap:et,opaque:M.transparent===!1&&M.blending===yi&&M.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:Xt,combine:M.combine,mapUv:Vt&&m(M.map.channel),aoMapUv:Ae&&m(M.aoMap.channel),lightMapUv:Wt&&m(M.lightMap.channel),bumpMapUv:kt&&m(M.bumpMap.channel),normalMapUv:Ct&&m(M.normalMap.channel),displacementMapUv:Jt&&m(M.displacementMap.channel),emissiveMapUv:Rt&&m(M.emissiveMap.channel),metalnessMapUv:U&&m(M.metalnessMap.channel),roughnessMapUv:A&&m(M.roughnessMap.channel),anisotropyMapUv:Mt&&m(M.anisotropyMap.channel),clearcoatMapUv:Yt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&m(M.sheenRoughnessMap.channel),specularMapUv:Ft&&m(M.specularMap.channel),specularColorMapUv:ee&&m(M.specularColorMap.channel),specularIntensityMapUv:G&&m(M.specularIntensityMap.channel),transmissionMapUv:mt&&m(M.transmissionMap.channel),thicknessMapUv:Y&&m(M.thicknessMap.channel),alphaMapUv:dt&&m(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ct||X),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(Vt||dt),fog:!!$,useFog:M.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:c,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:jt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:_e,decodeVideoTexture:Vt&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===sn,flipSided:M.side===Ue,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ae&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&M.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Kt.vertexUv1s=u.has(1),Kt.vertexUv2s=u.has(2),Kt.vertexUv3s=u.has(3),u.clear(),Kt}function x(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)E.push(D),E.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(_(E,M),y(E,M),E.push(r.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function _(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function y(M,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.alphaToCoverage&&o.enable(20),M.push(o.mask)}function w(M){const E=v[M.type];let D;if(E){const B=rn[E];D=Xu.clone(B.uniforms)}else D=M.uniforms;return D}function T(M,E){let D;for(let B=0,V=f.length;B<V;B++){const $=f[B];if($.cacheKey===E){D=$,++D.usedTimes;break}}return D===void 0&&(D=new sm(r,E,M,s),f.push(D)),D}function b(M){if(--M.usedTimes===0){const E=f.indexOf(M);f[E]=f[f.length-1],f.pop(),M.destroy()}}function C(M){l.remove(M)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:w,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:f,dispose:L}}function um(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function hm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function al(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ll(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(h,c,d,p,v,m){let g=r[t];return g===void 0?(g={id:h.id,object:h,geometry:c,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:m},r[t]=g):(g.id=h.id,g.object=h,g.geometry=c,g.material=d,g.groupOrder=p,g.renderOrder=h.renderOrder,g.z=v,g.group=m),t++,g}function o(h,c,d,p,v,m){const g=a(h,c,d,p,v,m);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):e.push(g)}function l(h,c,d,p,v,m){const g=a(h,c,d,p,v,m);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):e.unshift(g)}function u(h,c){e.length>1&&e.sort(h||hm),n.length>1&&n.sort(c||al),i.length>1&&i.sort(c||al)}function f(){for(let h=t,c=r.length;h<c;h++){const d=r[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:f,sort:u}}function fm(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new ll,r.set(n,[a])):i>=s.length?(a=new ll,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function dm(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new qt};break;case"SpotLight":e={position:new R,direction:new R,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function pm(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let mm=0;function gm(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function vm(r){const t=new dm,e=pm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new R);const i=new R,s=new ie,a=new ie;function o(u){let f=0,h=0,c=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,x=0,_=0,y=0,w=0,T=0,b=0;u.sort(gm);for(let L=0,M=u.length;L<M;L++){const E=u[L],D=E.color,B=E.intensity,V=E.distance,$=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=D.r*B,h+=D.g*B,c+=D.b*B;else if(E.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(E.sh.coefficients[W],B);b++}else if(E.isDirectionalLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const tt=E.shadow,j=e.get(E);j.shadowIntensity=tt.intensity,j.shadowBias=tt.bias,j.shadowNormalBias=tt.normalBias,j.shadowRadius=tt.radius,j.shadowMapSize=tt.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=E.shadow.matrix,x++}n.directional[d]=W,d++}else if(E.isSpotLight){const W=t.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(D).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[v]=W;const tt=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,tt.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[v]=tt.matrix,E.castShadow){const j=e.get(E);j.shadowIntensity=tt.intensity,j.shadowBias=tt.bias,j.shadowNormalBias=tt.normalBias,j.shadowRadius=tt.radius,j.shadowMapSize=tt.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=$,y++}v++}else if(E.isRectAreaLight){const W=t.get(E);W.color.copy(D).multiplyScalar(B),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=W,m++}else if(E.isPointLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){const tt=E.shadow,j=e.get(E);j.shadowIntensity=tt.intensity,j.shadowBias=tt.bias,j.shadowNormalBias=tt.normalBias,j.shadowRadius=tt.radius,j.shadowMapSize=tt.mapSize,j.shadowCameraNear=tt.camera.near,j.shadowCameraFar=tt.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=E.shadow.matrix,_++}n.point[p]=W,p++}else if(E.isHemisphereLight){const W=t.get(E);W.skyColor.copy(E.color).multiplyScalar(B),W.groundColor.copy(E.groundColor).multiplyScalar(B),n.hemi[g]=W,g++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=c;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==x||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=x,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=b,n.version=mm++)}function l(u,f){let h=0,c=0,d=0,p=0,v=0;const m=f.matrixWorldInverse;for(let g=0,x=u.length;g<x;g++){const _=u[g];if(_.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(_.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const y=n.point[c];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),c++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function cl(r){const t=new vm(r),e=[],n=[];function i(f){u.camera=f,e.length=0,n.length=0}function s(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function _m(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new cl(r),t.set(i,[o])):s>=a.length?(o=new cl(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class xm extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mm extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sm=`uniform sampler2D shadow_pass;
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
}`;function Em(r,t,e){let n=new ra;const i=new bt,s=new bt,a=new le,o=new xm({depthPacking:Qc}),l=new Mm,u={},f=e.maxTextureSize,h={[Ln]:Ue,[Ue]:Ln,[sn]:sn},c=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:ym,fragmentShader:Sm}),d=c.clone();d.defines.HORIZONTAL_PASS=1;const p=new Le;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new we(p,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let g=this.type;this.render=function(T,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const L=r.getRenderTarget(),M=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Cn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=g!==hn&&this.type===hn,V=g===hn&&this.type!==hn;for(let $=0,W=T.length;$<W;$++){const tt=T[$],j=tt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const ot=j.getFrameExtents();if(i.multiply(ot),s.copy(j.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/ot.x),i.x=s.x*ot.x,j.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/ot.y),i.y=s.y*ot.y,j.mapSize.y=s.y)),j.map===null||B===!0||V===!0){const wt=this.type!==hn?{minFilter:Xe,magFilter:Xe}:{};j.map!==null&&j.map.dispose(),j.map=new Zn(i.x,i.y,wt),j.map.texture.name=tt.name+".shadowMap",j.camera.updateProjectionMatrix()}r.setRenderTarget(j.map),r.clear();const gt=j.getViewportCount();for(let wt=0;wt<gt;wt++){const Ht=j.getViewport(wt);a.set(s.x*Ht.x,s.y*Ht.y,s.x*Ht.z,s.y*Ht.w),D.viewport(a),j.updateMatrices(tt,wt),n=j.getFrustum(),y(b,C,j.camera,tt,this.type)}j.isPointLightShadow!==!0&&this.type===hn&&x(j,C),j.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(L,M,E)};function x(T,b){const C=t.update(v);c.defines.VSM_SAMPLES!==T.blurSamples&&(c.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Zn(i.x,i.y)),c.uniforms.shadow_pass.value=T.map.texture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(b,null,C,c,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(b,null,C,d,v,null)}function _(T,b,C,L){let M=null;const E=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)M=E;else if(M=C.isPointLight===!0?l:o,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const D=M.uuid,B=b.uuid;let V=u[D];V===void 0&&(V={},u[D]=V);let $=V[B];$===void 0&&($=M.clone(),V[B]=$,b.addEventListener("dispose",w)),M=$}if(M.visible=b.visible,M.wireframe=b.wireframe,L===hn?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:h[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=r.properties.get(M);D.light=C}return M}function y(T,b,C,L,M){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===hn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const B=t.update(T),V=T.material;if(Array.isArray(V)){const $=B.groups;for(let W=0,tt=$.length;W<tt;W++){const j=$[W],ot=V[j.materialIndex];if(ot&&ot.visible){const gt=_(T,ot,L,M);T.onBeforeShadow(r,T,b,C,B,gt,j),r.renderBufferDirect(C,null,B,gt,T,j),T.onAfterShadow(r,T,b,C,B,gt,j)}}}else if(V.visible){const $=_(T,V,L,M);T.onBeforeShadow(r,T,b,C,B,$,null),r.renderBufferDirect(C,null,B,$,T,null),T.onAfterShadow(r,T,b,C,B,$,null)}}const D=T.children;for(let B=0,V=D.length;B<V;B++)y(D[B],b,C,L,M)}function w(T){T.target.removeEventListener("dispose",w);for(const C in u){const L=u[C],M=T.target.uuid;M in L&&(L[M].dispose(),delete L[M])}}}const bm={[so]:oo,[ao]:uo,[lo]:ho,[wi]:co,[oo]:so,[uo]:ao,[ho]:lo,[co]:wi};function wm(r){function t(){let G=!1;const mt=new le;let Y=null;const et=new le(0,0,0,0);return{setMask:function(dt){Y!==dt&&!G&&(r.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){G=dt},setClear:function(dt,ft,Xt,ae,_e){_e===!0&&(dt*=ae,ft*=ae,Xt*=ae),mt.set(dt,ft,Xt,ae),et.equals(mt)===!1&&(r.clearColor(dt,ft,Xt,ae),et.copy(mt))},reset:function(){G=!1,Y=null,et.set(-1,0,0,0)}}}function e(){let G=!1,mt=!1,Y=null,et=null,dt=null;return{setReversed:function(ft){mt=ft},setTest:function(ft){ft?vt(r.DEPTH_TEST):_t(r.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!G&&(r.depthMask(ft),Y=ft)},setFunc:function(ft){if(mt&&(ft=bm[ft]),et!==ft){switch(ft){case so:r.depthFunc(r.NEVER);break;case oo:r.depthFunc(r.ALWAYS);break;case ao:r.depthFunc(r.LESS);break;case wi:r.depthFunc(r.LEQUAL);break;case lo:r.depthFunc(r.EQUAL);break;case co:r.depthFunc(r.GEQUAL);break;case uo:r.depthFunc(r.GREATER);break;case ho:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=ft}},setLocked:function(ft){G=ft},setClear:function(ft){dt!==ft&&(r.clearDepth(ft),dt=ft)},reset:function(){G=!1,Y=null,et=null,dt=null}}}function n(){let G=!1,mt=null,Y=null,et=null,dt=null,ft=null,Xt=null,ae=null,_e=null;return{setTest:function(Kt){G||(Kt?vt(r.STENCIL_TEST):_t(r.STENCIL_TEST))},setMask:function(Kt){mt!==Kt&&!G&&(r.stencilMask(Kt),mt=Kt)},setFunc:function(Kt,me,Fe){(Y!==Kt||et!==me||dt!==Fe)&&(r.stencilFunc(Kt,me,Fe),Y=Kt,et=me,dt=Fe)},setOp:function(Kt,me,Fe){(ft!==Kt||Xt!==me||ae!==Fe)&&(r.stencilOp(Kt,me,Fe),ft=Kt,Xt=me,ae=Fe)},setLocked:function(Kt){G=Kt},setClear:function(Kt){_e!==Kt&&(r.clearStencil(Kt),_e=Kt)},reset:function(){G=!1,mt=null,Y=null,et=null,dt=null,ft=null,Xt=null,ae=null,_e=null}}}const i=new t,s=new e,a=new n,o=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,c=[],d=null,p=!1,v=null,m=null,g=null,x=null,_=null,y=null,w=null,T=new qt(0,0,0),b=0,C=!1,L=null,M=null,E=null,D=null,B=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,W=0;const tt=r.getParameter(r.VERSION);tt.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(tt)[1]),$=W>=1):tt.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),$=W>=2);let j=null,ot={};const gt=r.getParameter(r.SCISSOR_BOX),wt=r.getParameter(r.VIEWPORT),Ht=new le().fromArray(gt),jt=new le().fromArray(wt);function Q(G,mt,Y,et){const dt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(G,ft),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xt=0;Xt<Y;Xt++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(mt,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(mt+Xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return ft}const rt={};rt[r.TEXTURE_2D]=Q(r.TEXTURE_2D,r.TEXTURE_2D,1),rt[r.TEXTURE_CUBE_MAP]=Q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[r.TEXTURE_2D_ARRAY]=Q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),rt[r.TEXTURE_3D]=Q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),vt(r.DEPTH_TEST),s.setFunc(wi),Wt(!1),kt(ma),vt(r.CULL_FACE),z(Cn);function vt(G){u[G]!==!0&&(r.enable(G),u[G]=!0)}function _t(G){u[G]!==!1&&(r.disable(G),u[G]=!1)}function Dt(G,mt){return f[G]!==mt?(r.bindFramebuffer(G,mt),f[G]=mt,G===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=mt),G===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ut(G,mt){let Y=c,et=!1;if(G){Y=h.get(mt),Y===void 0&&(Y=[],h.set(mt,Y));const dt=G.textures;if(Y.length!==dt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Xt=dt.length;ft<Xt;ft++)Y[ft]=r.COLOR_ATTACHMENT0+ft;Y.length=dt.length,et=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,et=!0);et&&r.drawBuffers(Y)}function zt(G){return d!==G?(r.useProgram(G),d=G,!0):!1}const Vt={[Xn]:r.FUNC_ADD,[wc]:r.FUNC_SUBTRACT,[Ac]:r.FUNC_REVERSE_SUBTRACT};Vt[Tc]=r.MIN,Vt[Rc]=r.MAX;const Ot={[Cc]:r.ZERO,[Pc]:r.ONE,[Lc]:r.SRC_COLOR,[io]:r.SRC_ALPHA,[Nc]:r.SRC_ALPHA_SATURATE,[Ic]:r.DST_COLOR,[Dc]:r.DST_ALPHA,[Uc]:r.ONE_MINUS_SRC_COLOR,[ro]:r.ONE_MINUS_SRC_ALPHA,[Oc]:r.ONE_MINUS_DST_COLOR,[Fc]:r.ONE_MINUS_DST_ALPHA,[Bc]:r.CONSTANT_COLOR,[zc]:r.ONE_MINUS_CONSTANT_COLOR,[kc]:r.CONSTANT_ALPHA,[Gc]:r.ONE_MINUS_CONSTANT_ALPHA};function z(G,mt,Y,et,dt,ft,Xt,ae,_e,Kt){if(G===Cn){p===!0&&(_t(r.BLEND),p=!1);return}if(p===!1&&(vt(r.BLEND),p=!0),G!==bc){if(G!==v||Kt!==C){if((m!==Xn||_!==Xn)&&(r.blendEquation(r.FUNC_ADD),m=Xn,_=Xn),Kt)switch(G){case yi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ga:r.blendFunc(r.ONE,r.ONE);break;case va:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _a:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case yi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ga:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case va:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _a:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}g=null,x=null,y=null,w=null,T.set(0,0,0),b=0,v=G,C=Kt}return}dt=dt||mt,ft=ft||Y,Xt=Xt||et,(mt!==m||dt!==_)&&(r.blendEquationSeparate(Vt[mt],Vt[dt]),m=mt,_=dt),(Y!==g||et!==x||ft!==y||Xt!==w)&&(r.blendFuncSeparate(Ot[Y],Ot[et],Ot[ft],Ot[Xt]),g=Y,x=et,y=ft,w=Xt),(ae.equals(T)===!1||_e!==b)&&(r.blendColor(ae.r,ae.g,ae.b,_e),T.copy(ae),b=_e),v=G,C=!1}function Ae(G,mt){G.side===sn?_t(r.CULL_FACE):vt(r.CULL_FACE);let Y=G.side===Ue;mt&&(Y=!Y),Wt(Y),G.blending===yi&&G.transparent===!1?z(Cn):z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),i.setMask(G.colorWrite);const et=G.stencilWrite;a.setTest(et),et&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Jt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):_t(r.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(G){L!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),L=G)}function kt(G){G!==yc?(vt(r.CULL_FACE),G!==M&&(G===ma?r.cullFace(r.BACK):G===Sc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):_t(r.CULL_FACE),M=G}function Ct(G){G!==E&&($&&r.lineWidth(G),E=G)}function Jt(G,mt,Y){G?(vt(r.POLYGON_OFFSET_FILL),(D!==mt||B!==Y)&&(r.polygonOffset(mt,Y),D=mt,B=Y)):_t(r.POLYGON_OFFSET_FILL)}function Rt(G){G?vt(r.SCISSOR_TEST):_t(r.SCISSOR_TEST)}function U(G){G===void 0&&(G=r.TEXTURE0+V-1),j!==G&&(r.activeTexture(G),j=G)}function A(G,mt,Y){Y===void 0&&(j===null?Y=r.TEXTURE0+V-1:Y=j);let et=ot[Y];et===void 0&&(et={type:void 0,texture:void 0},ot[Y]=et),(et.type!==G||et.texture!==mt)&&(j!==Y&&(r.activeTexture(Y),j=Y),r.bindTexture(G,mt||rt[G]),et.type=G,et.texture=mt)}function X(){const G=ot[j];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{r.compressedTexImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{r.texSubImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{r.texSubImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(){try{r.texStorage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{r.texStorage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{r.texImage2D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{r.texImage3D.apply(r,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(G){Ht.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),Ht.copy(G))}function yt(G){jt.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),jt.copy(G))}function Gt(G,mt){let Y=l.get(mt);Y===void 0&&(Y=new WeakMap,l.set(mt,Y));let et=Y.get(G);et===void 0&&(et=r.getUniformBlockIndex(mt,G.name),Y.set(G,et))}function Ft(G,mt){const et=l.get(mt).get(G);o.get(mt)!==et&&(r.uniformBlockBinding(mt,et,G.__bindingPointIndex),o.set(mt,et))}function ee(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},j=null,ot={},f={},h=new WeakMap,c=[],d=null,p=!1,v=null,m=null,g=null,x=null,_=null,y=null,w=null,T=new qt(0,0,0),b=0,C=!1,L=null,M=null,E=null,D=null,B=null,Ht.set(0,0,r.canvas.width,r.canvas.height),jt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}return{buffers:{color:i,depth:s,stencil:a},enable:vt,disable:_t,bindFramebuffer:Dt,drawBuffers:Ut,useProgram:zt,setBlending:z,setMaterial:Ae,setFlipSided:Wt,setCullFace:kt,setLineWidth:Ct,setPolygonOffset:Jt,setScissorTest:Rt,activeTexture:U,bindTexture:A,unbindTexture:X,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:pt,texImage3D:Pt,updateUBOMapping:Gt,uniformBlockBinding:Ft,texStorage2D:Yt,texStorage3D:st,texSubImage2D:Z,texSubImage3D:Et,compressedTexSubImage2D:ut,compressedTexSubImage3D:Mt,scissor:Lt,viewport:yt,reset:ee}}function ul(r,t,e,n){const i=Am(n);switch(e){case Bl:return r*t;case kl:return r*t;case Gl:return r*t*2;case Hl:return r*t/i.components*i.byteLength;case Zo:return r*t/i.components*i.byteLength;case Vl:return r*t*2/i.components*i.byteLength;case Jo:return r*t*2/i.components*i.byteLength;case zl:return r*t*3/i.components*i.byteLength;case Je:return r*t*4/i.components*i.byteLength;case Qo:return r*t*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case $r:case jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _o:case Mo:return Math.max(r,16)*Math.max(t,8)/4;case vo:case xo:return Math.max(r,8)*Math.max(t,8)/2;case yo:case So:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Eo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Io:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case No:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Yr:case Bo:case zo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Wl:case ko:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Go:case Ho:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Am(r){switch(r){case gn:case Il:return{byteLength:1,components:1};case rr:case Ol:case ur:return{byteLength:2,components:1};case Ko:case qo:return{byteLength:2,components:4};case qn:case Yo:case pn:return{byteLength:4,components:1};case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Tm(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new bt,f=new WeakMap;let h;const c=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,A){return d?new OffscreenCanvas(U,A):is("canvas")}function v(U,A,X){let J=1;const it=Rt(U);if((it.width>X||it.height>X)&&(J=X/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Z=Math.floor(J*it.width),Et=Math.floor(J*it.height);h===void 0&&(h=p(Z,Et));const ut=A?p(Z,Et):h;return ut.width=Z,ut.height=Et,ut.getContext("2d").drawImage(U,0,0,Z,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Et+")."),ut}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),U;return U}function m(U){return U.generateMipmaps&&U.minFilter!==Xe&&U.minFilter!==Ze}function g(U){r.generateMipmap(U)}function x(U,A,X,J,it=!1){if(U!==null){if(r[U]!==void 0)return r[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Z=A;if(A===r.RED&&(X===r.FLOAT&&(Z=r.R32F),X===r.HALF_FLOAT&&(Z=r.R16F),X===r.UNSIGNED_BYTE&&(Z=r.R8)),A===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(Z=r.R8UI),X===r.UNSIGNED_SHORT&&(Z=r.R16UI),X===r.UNSIGNED_INT&&(Z=r.R32UI),X===r.BYTE&&(Z=r.R8I),X===r.SHORT&&(Z=r.R16I),X===r.INT&&(Z=r.R32I)),A===r.RG&&(X===r.FLOAT&&(Z=r.RG32F),X===r.HALF_FLOAT&&(Z=r.RG16F),X===r.UNSIGNED_BYTE&&(Z=r.RG8)),A===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(Z=r.RG8UI),X===r.UNSIGNED_SHORT&&(Z=r.RG16UI),X===r.UNSIGNED_INT&&(Z=r.RG32UI),X===r.BYTE&&(Z=r.RG8I),X===r.SHORT&&(Z=r.RG16I),X===r.INT&&(Z=r.RG32I)),A===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),X===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),X===r.UNSIGNED_INT&&(Z=r.RGB32UI),X===r.BYTE&&(Z=r.RGB8I),X===r.SHORT&&(Z=r.RGB16I),X===r.INT&&(Z=r.RGB32I)),A===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),X===r.UNSIGNED_INT&&(Z=r.RGBA32UI),X===r.BYTE&&(Z=r.RGBA8I),X===r.SHORT&&(Z=r.RGBA16I),X===r.INT&&(Z=r.RGBA32I)),A===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),A===r.RGBA){const Et=it?Qr:te.getTransfer(J);X===r.FLOAT&&(Z=r.RGBA32F),X===r.HALF_FLOAT&&(Z=r.RGBA16F),X===r.UNSIGNED_BYTE&&(Z=Et===se?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(U,A){let X;return U?A===null||A===qn||A===Ri?X=r.DEPTH24_STENCIL8:A===pn?X=r.DEPTH32F_STENCIL8:A===rr&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qn||A===Ri?X=r.DEPTH_COMPONENT24:A===pn?X=r.DEPTH_COMPONENT32F:A===rr&&(X=r.DEPTH_COMPONENT16),X}function y(U,A){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==Xe&&U.minFilter!==Ze?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function w(U){const A=U.target;A.removeEventListener("dispose",w),b(A),A.isVideoTexture&&f.delete(A)}function T(U){const A=U.target;A.removeEventListener("dispose",T),L(A)}function b(U){const A=n.get(U);if(A.__webglInit===void 0)return;const X=U.source,J=c.get(X);if(J){const it=J[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&C(U),Object.keys(J).length===0&&c.delete(X)}n.remove(U)}function C(U){const A=n.get(U);r.deleteTexture(A.__webglTexture);const X=U.source,J=c.get(X);delete J[A.__cacheKey],a.memory.textures--}function L(U){const A=n.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let it=0;it<A.__webglFramebuffer[J].length;it++)r.deleteFramebuffer(A.__webglFramebuffer[J][it]);else r.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)r.deleteFramebuffer(A.__webglFramebuffer[J]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const X=U.textures;for(let J=0,it=X.length;J<it;J++){const Z=n.get(X[J]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(X[J])}n.remove(U)}let M=0;function E(){M=0}function D(){const U=M;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),M+=1,U}function B(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function V(U,A){const X=n.get(U);if(U.isVideoTexture&&Ct(U),U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){const J=U.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{jt(X,U,A);return}}e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+A)}function $(U,A){const X=n.get(U);if(U.version>0&&X.__version!==U.version){jt(X,U,A);return}e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+A)}function W(U,A){const X=n.get(U);if(U.version>0&&X.__version!==U.version){jt(X,U,A);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+A)}function tt(U,A){const X=n.get(U);if(U.version>0&&X.__version!==U.version){Q(X,U,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+A)}const j={[mo]:r.REPEAT,[jn]:r.CLAMP_TO_EDGE,[go]:r.MIRRORED_REPEAT},ot={[Xe]:r.NEAREST,[Zc]:r.NEAREST_MIPMAP_NEAREST,[fr]:r.NEAREST_MIPMAP_LINEAR,[Ze]:r.LINEAR,[ps]:r.LINEAR_MIPMAP_NEAREST,[Yn]:r.LINEAR_MIPMAP_LINEAR},gt={[eu]:r.NEVER,[au]:r.ALWAYS,[nu]:r.LESS,[$l]:r.LEQUAL,[iu]:r.EQUAL,[ou]:r.GEQUAL,[ru]:r.GREATER,[su]:r.NOTEQUAL};function wt(U,A){if(A.type===pn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ze||A.magFilter===ps||A.magFilter===fr||A.magFilter===Yn||A.minFilter===Ze||A.minFilter===ps||A.minFilter===fr||A.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(U,r.TEXTURE_WRAP_S,j[A.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,j[A.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,j[A.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,ot[A.magFilter]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,ot[A.minFilter]),A.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,gt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xe||A.minFilter!==fr&&A.minFilter!==Yn||A.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(U,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ht(U,A){let X=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",w));const J=A.source;let it=c.get(J);it===void 0&&(it={},c.set(J,it));const Z=B(A);if(Z!==U.__cacheKey){it[Z]===void 0&&(it[Z]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[Z].usedTimes++;const Et=it[U.__cacheKey];Et!==void 0&&(it[U.__cacheKey].usedTimes--,Et.usedTimes===0&&C(A)),U.__cacheKey=Z,U.__webglTexture=it[Z].texture}return X}function jt(U,A,X){let J=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=r.TEXTURE_3D);const it=Ht(U,A),Z=A.source;e.bindTexture(J,U.__webglTexture,r.TEXTURE0+X);const Et=n.get(Z);if(Z.version!==Et.__version||it===!0){e.activeTexture(r.TEXTURE0+X);const ut=te.getPrimaries(te.workingColorSpace),Mt=A.colorSpace===Tn?null:te.getPrimaries(A.colorSpace),Yt=A.colorSpace===Tn||ut===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let st=v(A.image,!1,i.maxTextureSize);st=Jt(A,st);const pt=s.convert(A.format,A.colorSpace),Pt=s.convert(A.type);let Lt=x(A.internalFormat,pt,Pt,A.colorSpace,A.isVideoTexture);wt(J,A);let yt;const Gt=A.mipmaps,Ft=A.isVideoTexture!==!0,ee=Et.__version===void 0||it===!0,G=Z.dataReady,mt=y(A,st);if(A.isDepthTexture)Lt=_(A.format===Ci,A.type),ee&&(Ft?e.texStorage2D(r.TEXTURE_2D,1,Lt,st.width,st.height):e.texImage2D(r.TEXTURE_2D,0,Lt,st.width,st.height,0,pt,Pt,null));else if(A.isDataTexture)if(Gt.length>0){Ft&&ee&&e.texStorage2D(r.TEXTURE_2D,mt,Lt,Gt[0].width,Gt[0].height);for(let Y=0,et=Gt.length;Y<et;Y++)yt=Gt[Y],Ft?G&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,yt.width,yt.height,pt,Pt,yt.data):e.texImage2D(r.TEXTURE_2D,Y,Lt,yt.width,yt.height,0,pt,Pt,yt.data);A.generateMipmaps=!1}else Ft?(ee&&e.texStorage2D(r.TEXTURE_2D,mt,Lt,st.width,st.height),G&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st.width,st.height,pt,Pt,st.data)):e.texImage2D(r.TEXTURE_2D,0,Lt,st.width,st.height,0,pt,Pt,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ft&&ee&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Lt,Gt[0].width,Gt[0].height,st.depth);for(let Y=0,et=Gt.length;Y<et;Y++)if(yt=Gt[Y],A.format!==Je)if(pt!==null)if(Ft){if(G)if(A.layerUpdates.size>0){const dt=ul(yt.width,yt.height,A.format,A.type);for(const ft of A.layerUpdates){const Xt=yt.data.subarray(ft*dt/yt.data.BYTES_PER_ELEMENT,(ft+1)*dt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,ft,yt.width,yt.height,1,pt,Xt,0,0)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,st.depth,pt,yt.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Lt,yt.width,yt.height,st.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?G&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,st.depth,pt,Pt,yt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Lt,yt.width,yt.height,st.depth,0,pt,Pt,yt.data)}else{Ft&&ee&&e.texStorage2D(r.TEXTURE_2D,mt,Lt,Gt[0].width,Gt[0].height);for(let Y=0,et=Gt.length;Y<et;Y++)yt=Gt[Y],A.format!==Je?pt!==null?Ft?G&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,yt.width,yt.height,pt,yt.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Lt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?G&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,yt.width,yt.height,pt,Pt,yt.data):e.texImage2D(r.TEXTURE_2D,Y,Lt,yt.width,yt.height,0,pt,Pt,yt.data)}else if(A.isDataArrayTexture)if(Ft){if(ee&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Lt,st.width,st.height,st.depth),G)if(A.layerUpdates.size>0){const Y=ul(st.width,st.height,A.format,A.type);for(const et of A.layerUpdates){const dt=st.data.subarray(et*Y/st.data.BYTES_PER_ELEMENT,(et+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,pt,Pt,dt)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,Pt,st.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Lt,st.width,st.height,st.depth,0,pt,Pt,st.data);else if(A.isData3DTexture)Ft?(ee&&e.texStorage3D(r.TEXTURE_3D,mt,Lt,st.width,st.height,st.depth),G&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,Pt,st.data)):e.texImage3D(r.TEXTURE_3D,0,Lt,st.width,st.height,st.depth,0,pt,Pt,st.data);else if(A.isFramebufferTexture){if(ee)if(Ft)e.texStorage2D(r.TEXTURE_2D,mt,Lt,st.width,st.height);else{let Y=st.width,et=st.height;for(let dt=0;dt<mt;dt++)e.texImage2D(r.TEXTURE_2D,dt,Lt,Y,et,0,pt,Pt,null),Y>>=1,et>>=1}}else if(Gt.length>0){if(Ft&&ee){const Y=Rt(Gt[0]);e.texStorage2D(r.TEXTURE_2D,mt,Lt,Y.width,Y.height)}for(let Y=0,et=Gt.length;Y<et;Y++)yt=Gt[Y],Ft?G&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,pt,Pt,yt):e.texImage2D(r.TEXTURE_2D,Y,Lt,pt,Pt,yt);A.generateMipmaps=!1}else if(Ft){if(ee){const Y=Rt(st);e.texStorage2D(r.TEXTURE_2D,mt,Lt,Y.width,Y.height)}G&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt,Pt,st)}else e.texImage2D(r.TEXTURE_2D,0,Lt,pt,Pt,st);m(A)&&g(J),Et.__version=Z.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Q(U,A,X){if(A.image.length!==6)return;const J=Ht(U,A),it=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+X);const Z=n.get(it);if(it.version!==Z.__version||J===!0){e.activeTexture(r.TEXTURE0+X);const Et=te.getPrimaries(te.workingColorSpace),ut=A.colorSpace===Tn?null:te.getPrimaries(A.colorSpace),Mt=A.colorSpace===Tn||Et===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Yt=A.isCompressedTexture||A.image[0].isCompressedTexture,st=A.image[0]&&A.image[0].isDataTexture,pt=[];for(let et=0;et<6;et++)!Yt&&!st?pt[et]=v(A.image[et],!0,i.maxCubemapSize):pt[et]=st?A.image[et].image:A.image[et],pt[et]=Jt(A,pt[et]);const Pt=pt[0],Lt=s.convert(A.format,A.colorSpace),yt=s.convert(A.type),Gt=x(A.internalFormat,Lt,yt,A.colorSpace),Ft=A.isVideoTexture!==!0,ee=Z.__version===void 0||J===!0,G=it.dataReady;let mt=y(A,Pt);wt(r.TEXTURE_CUBE_MAP,A);let Y;if(Yt){Ft&&ee&&e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Gt,Pt.width,Pt.height);for(let et=0;et<6;et++){Y=pt[et].mipmaps;for(let dt=0;dt<Y.length;dt++){const ft=Y[dt];A.format!==Je?Lt!==null?Ft?G&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,ft.width,ft.height,Lt,ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,Gt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,ft.width,ft.height,Lt,yt,ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,Gt,ft.width,ft.height,0,Lt,yt,ft.data)}}}else{if(Y=A.mipmaps,Ft&&ee){Y.length>0&&mt++;const et=Rt(pt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Gt,et.width,et.height)}for(let et=0;et<6;et++)if(st){Ft?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,pt[et].width,pt[et].height,Lt,yt,pt[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Gt,pt[et].width,pt[et].height,0,Lt,yt,pt[et].data);for(let dt=0;dt<Y.length;dt++){const Xt=Y[dt].image[et].image;Ft?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Xt.width,Xt.height,Lt,yt,Xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,Gt,Xt.width,Xt.height,0,Lt,yt,Xt.data)}}else{Ft?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Lt,yt,pt[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Gt,Lt,yt,pt[et]);for(let dt=0;dt<Y.length;dt++){const ft=Y[dt];Ft?G&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Lt,yt,ft.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,Gt,Lt,yt,ft.image[et])}}}m(A)&&g(r.TEXTURE_CUBE_MAP),Z.__version=it.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function rt(U,A,X,J,it,Z){const Et=s.convert(X.format,X.colorSpace),ut=s.convert(X.type),Mt=x(X.internalFormat,Et,ut,X.colorSpace);if(!n.get(A).__hasExternalTextures){const st=Math.max(1,A.width>>Z),pt=Math.max(1,A.height>>Z);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Mt,st,pt,A.depth,0,Et,ut,null):e.texImage2D(it,Z,Mt,st,pt,0,Et,ut,null)}e.bindFramebuffer(r.FRAMEBUFFER,U),kt(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,it,n.get(X).__webglTexture,0,Wt(A)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,it,n.get(X).__webglTexture,Z),e.bindFramebuffer(r.FRAMEBUFFER,null)}function vt(U,A,X){if(r.bindRenderbuffer(r.RENDERBUFFER,U),A.depthBuffer){const J=A.depthTexture,it=J&&J.isDepthTexture?J.type:null,Z=_(A.stencilBuffer,it),Et=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=Wt(A);kt(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,Z,A.width,A.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,Z,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Z,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Et,r.RENDERBUFFER,U)}else{const J=A.textures;for(let it=0;it<J.length;it++){const Z=J[it],Et=s.convert(Z.format,Z.colorSpace),ut=s.convert(Z.type),Mt=x(Z.internalFormat,Et,ut,Z.colorSpace),Yt=Wt(A);X&&kt(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,Mt,A.width,A.height):kt(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,Mt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function _t(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);const J=n.get(A.depthTexture).__webglTexture,it=Wt(A);if(A.depthTexture.format===Si)kt(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,it):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(A.depthTexture.format===Ci)kt(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,it):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Dt(U){const A=n.get(U),X=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const J=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){const it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=J}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");_t(A.__webglFramebuffer,U)}else if(X){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=r.createRenderbuffer(),vt(A.__webglDepthbuffer[J],U,!1);else{const it=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),vt(A.__webglDepthbuffer,U,!1);else{const J=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,it),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,it)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ut(U,A,X){const J=n.get(U);A!==void 0&&rt(J.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Dt(U)}function zt(U){const A=U.texture,X=n.get(U),J=n.get(A);U.addEventListener("dispose",T);const it=U.textures,Z=U.isWebGLCubeRenderTarget===!0,Et=it.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=A.version,a.memory.textures++),Z){X.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[ut]=[];for(let Mt=0;Mt<A.mipmaps.length;Mt++)X.__webglFramebuffer[ut][Mt]=r.createFramebuffer()}else X.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)X.__webglFramebuffer[ut]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(Et)for(let ut=0,Mt=it.length;ut<Mt;ut++){const Yt=n.get(it[ut]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),a.memory.textures++)}if(U.samples>0&&kt(U)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const Mt=it[ut];X.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[ut]);const Yt=s.convert(Mt.format,Mt.colorSpace),st=s.convert(Mt.type),pt=x(Mt.internalFormat,Yt,st,Mt.colorSpace,U.isXRRenderTarget===!0),Pt=Wt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,Pt,pt,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,X.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),vt(X.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),wt(r.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)rt(X.__webglFramebuffer[ut][Mt],U,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Mt);else rt(X.__webglFramebuffer[ut],U,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(A)&&g(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,Mt=it.length;ut<Mt;ut++){const Yt=it[ut],st=n.get(Yt);e.bindTexture(r.TEXTURE_2D,st.__webglTexture),wt(r.TEXTURE_2D,Yt),rt(X.__webglFramebuffer,U,Yt,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,0),m(Yt)&&g(r.TEXTURE_2D)}e.unbindTexture()}else{let ut=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ut=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),wt(ut,A),A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)rt(X.__webglFramebuffer[Mt],U,A,r.COLOR_ATTACHMENT0,ut,Mt);else rt(X.__webglFramebuffer,U,A,r.COLOR_ATTACHMENT0,ut,0);m(A)&&g(ut),e.unbindTexture()}U.depthBuffer&&Dt(U)}function Vt(U){const A=U.textures;for(let X=0,J=A.length;X<J;X++){const it=A[X];if(m(it)){const Z=U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Et=n.get(it).__webglTexture;e.bindTexture(Z,Et),g(Z),e.unbindTexture()}}}const Ot=[],z=[];function Ae(U){if(U.samples>0){if(kt(U)===!1){const A=U.textures,X=U.width,J=U.height;let it=r.COLOR_BUFFER_BIT;const Z=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Et=n.get(U),ut=A.length>1;if(ut)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);const Yt=n.get(A[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,X,J,0,0,X,J,it,r.NEAREST),l===!0&&(Ot.length=0,z.length=0,Ot.push(r.COLOR_ATTACHMENT0+Mt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ot.push(Z),z.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);const Yt=n.get(A[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const A=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Wt(U){return Math.min(i.maxSamples,U.samples)}function kt(U){const A=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(U){const A=a.render.frame;f.get(U)!==A&&(f.set(U,A),U.update())}function Jt(U,A){const X=U.colorSpace,J=U.format,it=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||X!==Dn&&X!==Tn&&(te.getTransfer(X)===se?(J!==Je||it!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function Rt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(u.width=U.naturalWidth||U.width,u.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(u.width=U.displayWidth,u.height=U.displayHeight):(u.width=U.width,u.height=U.height),u}this.allocateTextureUnit=D,this.resetTextureUnits=E,this.setTexture2D=V,this.setTexture2DArray=$,this.setTexture3D=W,this.setTextureCube=tt,this.rebindTextures=Ut,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=kt}function Rm(r,t){function e(n,i=Tn){let s;const a=te.getTransfer(i);if(n===gn)return r.UNSIGNED_BYTE;if(n===Ko)return r.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Nl)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return r.BYTE;if(n===Ol)return r.SHORT;if(n===rr)return r.UNSIGNED_SHORT;if(n===Yo)return r.INT;if(n===qn)return r.UNSIGNED_INT;if(n===pn)return r.FLOAT;if(n===ur)return r.HALF_FLOAT;if(n===Bl)return r.ALPHA;if(n===zl)return r.RGB;if(n===Je)return r.RGBA;if(n===kl)return r.LUMINANCE;if(n===Gl)return r.LUMINANCE_ALPHA;if(n===Si)return r.DEPTH_COMPONENT;if(n===Ci)return r.DEPTH_STENCIL;if(n===Hl)return r.RED;if(n===Zo)return r.RED_INTEGER;if(n===Vl)return r.RG;if(n===Jo)return r.RG_INTEGER;if(n===Qo)return r.RGBA_INTEGER;if(n===Wr||n===Xr||n===$r||n===jr)if(a===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===_o||n===xo||n===Mo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yo||n===So||n===Eo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===yo||n===So)return a===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Eo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bo||n===wo||n===Ao||n===To||n===Ro||n===Co||n===Po||n===Lo||n===Uo||n===Do||n===Fo||n===Io||n===Oo||n===No)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ro)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Io)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===No)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===Bo||n===zo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Yr)return a===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===ko||n===Go||n===Ho)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Cm extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Rn extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pm={type:"move"};class Hs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(u,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],c=f.position.distanceTo(h.position),d=.02,p=.005;u.inputState.pinching&&c>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Um=`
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

}`;class Dm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new De,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:Lm,fragmentShader:Um,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fm extends Jn{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,u=null,f=null,h=null,c=null,d=null,p=null;const v=new Dm,m=e.getContextAttributes();let g=null,x=null;const _=[],y=[],w=new bt;let T=null;const b=new Ve;b.layers.enable(1),b.viewport=new le;const C=new Ve;C.layers.enable(2),C.viewport=new le;const L=[b,C],M=new Cm;M.layers.enable(1),M.layers.enable(2);let E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=_[Q];return rt===void 0&&(rt=new Hs,_[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=_[Q];return rt===void 0&&(rt=new Hs,_[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=_[Q];return rt===void 0&&(rt=new Hs,_[Q]=rt),rt.getHandSpace()};function B(Q){const rt=y.indexOf(Q.inputSource);if(rt===-1)return;const vt=_[rt];vt!==void 0&&(vt.update(Q.inputSource,Q.frame,u||a),vt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",$);for(let Q=0;Q<_.length;Q++){const rt=y[Q];rt!==null&&(y[Q]=null,_[Q].disconnect(rt))}E=null,D=null,v.reset(),t.setRenderTarget(g),d=null,c=null,h=null,i=null,x=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0){const rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Zn(d.framebufferWidth,d.framebufferHeight,{format:Je,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,vt=null,_t=null;m.depth&&(_t=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Ci:Si,vt=m.stencil?Ri:qn);const Dt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:s};h=new XRWebGLBinding(i,e),c=h.createProjectionLayer(Dt),i.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),x=new Zn(c.textureWidth,c.textureHeight,{format:Je,type:gn,depthTexture:new rc(c.textureWidth,c.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await i.requestReferenceSpace(o),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Q){for(let rt=0;rt<Q.removed.length;rt++){const vt=Q.removed[rt],_t=y.indexOf(vt);_t>=0&&(y[_t]=null,_[_t].disconnect(vt))}for(let rt=0;rt<Q.added.length;rt++){const vt=Q.added[rt];let _t=y.indexOf(vt);if(_t===-1){for(let Ut=0;Ut<_.length;Ut++)if(Ut>=y.length){y.push(vt),_t=Ut;break}else if(y[Ut]===null){y[Ut]=vt,_t=Ut;break}if(_t===-1)break}const Dt=_[_t];Dt&&Dt.connect(vt)}}const W=new R,tt=new R;function j(Q,rt,vt){W.setFromMatrixPosition(rt.matrixWorld),tt.setFromMatrixPosition(vt.matrixWorld);const _t=W.distanceTo(tt),Dt=rt.projectionMatrix.elements,Ut=vt.projectionMatrix.elements,zt=Dt[14]/(Dt[10]-1),Vt=Dt[14]/(Dt[10]+1),Ot=(Dt[9]+1)/Dt[5],z=(Dt[9]-1)/Dt[5],Ae=(Dt[8]-1)/Dt[0],Wt=(Ut[8]+1)/Ut[0],kt=zt*Ae,Ct=zt*Wt,Jt=_t/(-Ae+Wt),Rt=Jt*-Ae;if(rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Rt),Q.translateZ(Jt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Dt[10]===-1)Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const U=zt+Jt,A=Vt+Jt,X=kt-Rt,J=Ct+(_t-Rt),it=Ot*Vt/A*U,Z=z*Vt/A*U;Q.projectionMatrix.makePerspective(X,J,it,Z,U,A),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ot(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let rt=Q.near,vt=Q.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(vt=v.depthFar)),M.near=C.near=b.near=rt,M.far=C.far=b.far=vt,(E!==M.near||D!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,D=M.far);const _t=Q.parent,Dt=M.cameras;ot(M,_t);for(let Ut=0;Ut<Dt.length;Ut++)ot(Dt[Ut],_t);Dt.length===2?j(M,b,C):M.projectionMatrix.copy(b.projectionMatrix),gt(Q,M,_t)};function gt(Q,rt,vt){vt===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(vt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=sr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(Q){l=Q,c!==null&&(c.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let wt=null;function Ht(Q,rt){if(f=rt.getViewerPose(u||a),p=rt,f!==null){const vt=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let _t=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,_t=!0);for(let Ut=0;Ut<vt.length;Ut++){const zt=vt[Ut];let Vt=null;if(d!==null)Vt=d.getViewport(zt);else{const z=h.getViewSubImage(c,zt);Vt=z.viewport,Ut===0&&(t.setRenderTargetTextures(x,z.colorTexture,c.ignoreDepthValues?void 0:z.depthStencilTexture),t.setRenderTarget(x))}let Ot=L[Ut];Ot===void 0&&(Ot=new Ve,Ot.layers.enable(Ut),Ot.viewport=new le,L[Ut]=Ot),Ot.matrix.fromArray(zt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(zt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Ut===0&&(M.matrix.copy(Ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),_t===!0&&M.cameras.push(Ot)}const Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Ut=h.getDepthInformation(vt[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,i.renderState)}}for(let vt=0;vt<_.length;vt++){const _t=y[vt],Dt=_[vt];_t!==null&&Dt!==void 0&&Dt.update(_t,rt,u||a)}wt&&wt(Q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}const jt=new nc;jt.setAnimationLoop(Ht),this.setAnimationLoop=function(Q){wt=Q},this.dispose=function(){}}}const Hn=new Qe,Im=new ie;function Om(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ql(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,x,_,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),f(m,g)):g.isMeshStandardMaterial?(s(m,g),c(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,_):g.isSpriteMaterial?u(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ue&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ue&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,Hn.copy(y),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),m.envMapRotation.value.setFromMatrix4(Im.makeRotationFromEuler(Hn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function c(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ue&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nm(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){const y=_.program;n.uniformBlockBinding(x,y)}function u(x,_){let y=i[x.id];y===void 0&&(p(x),y=f(x),i[x.id]=y,x.addEventListener("dispose",m));const w=_.program;n.updateUBOMapping(x,w);const T=t.render.frame;s[x.id]!==T&&(c(x),s[x.id]=T)}function f(x){const _=h();x.__bindingPointIndex=_;const y=r.createBuffer(),w=x.__size,T=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,w,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(x){const _=i[x.id],y=x.uniforms,w=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let T=0,b=y.length;T<b;T++){const C=Array.isArray(y[T])?y[T]:[y[T]];for(let L=0,M=C.length;L<M;L++){const E=C[L];if(d(E,T,L,w)===!0){const D=E.__offset,B=Array.isArray(E.value)?E.value:[E.value];let V=0;for(let $=0;$<B.length;$++){const W=B[$],tt=v(W);typeof W=="number"||typeof W=="boolean"?(E.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,D+V,E.__data)):W.isMatrix3?(E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0):(W.toArray(E.__data,V),V+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(x,_,y,w){const T=x.value,b=_+"_"+y;if(w[b]===void 0)return typeof T=="number"||typeof T=="boolean"?w[b]=T:w[b]=T.clone(),!0;{const C=w[b];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return w[b]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function p(x){const _=x.uniforms;let y=0;const w=16;for(let b=0,C=_.length;b<C;b++){const L=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,E=L.length;M<E;M++){const D=L[M],B=Array.isArray(D.value)?D.value:[D.value];for(let V=0,$=B.length;V<$;V++){const W=B[V],tt=v(W),j=y%w,ot=j%tt.boundary,gt=j+ot;y+=ot,gt!==0&&w-gt<tt.storage&&(y+=w-gt),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=tt.storage}}}const T=y%w;return T>0&&(y+=w-T),x.__size=y,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){const _=x.target;_.removeEventListener("dispose",m);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function g(){for(const x in i)r.deleteBuffer(i[x]);a=[],i={},s={}}return{bind:l,update:u,dispose:g}}class Bm{constructor(t={}){const{canvas:e=bu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=a;const d=new Uint32Array(4),p=new Int32Array(4);let v=null,m=null;const g=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Pn,this.toneMappingExposure=1;const _=this;let y=!1,w=0,T=0,b=null,C=-1,L=null;const M=new le,E=new le;let D=null;const B=new qt(0);let V=0,$=e.width,W=e.height,tt=1,j=null,ot=null;const gt=new le(0,0,$,W),wt=new le(0,0,$,W);let Ht=!1;const jt=new ra;let Q=!1,rt=!1;const vt=new ie,_t=new ie,Dt=new R,Ut=new le,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function Ot(){return b===null?tt:1}let z=n;function Ae(S,P){return e.getContext(S,P)}try{const S={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jo}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),z===null){const P="webgl2";if(z=Ae(P,S),z===null)throw Ae(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Wt,kt,Ct,Jt,Rt,U,A,X,J,it,Z,Et,ut,Mt,Yt,st,pt,Pt,Lt,yt,Gt,Ft,ee,G;function mt(){Wt=new Vd(z),Wt.init(),Ft=new Rm(z,Wt),kt=new Nd(z,Wt,t,Ft),Ct=new wm(z),kt.reverseDepthBuffer&&Ct.buffers.depth.setReversed(!0),Jt=new $d(z),Rt=new um,U=new Tm(z,Wt,Ct,Rt,kt,Ft,Jt),A=new zd(_),X=new Hd(_),J=new Ju(z),ee=new Id(z,J),it=new Wd(z,J,Jt,ee),Z=new Yd(z,it,J,Jt),Lt=new jd(z,kt,U),st=new Bd(Rt),Et=new cm(_,A,X,Wt,kt,ee,st),ut=new Om(_,Rt),Mt=new fm,Yt=new _m(Wt),Pt=new Fd(_,A,X,Ct,Z,c,l),pt=new Em(_,Z,kt),G=new Nm(z,Jt,kt,Ct),yt=new Od(z,Wt,Jt),Gt=new Xd(z,Wt,Jt),Jt.programs=Et.programs,_.capabilities=kt,_.extensions=Wt,_.properties=Rt,_.renderLists=Mt,_.shadowMap=pt,_.state=Ct,_.info=Jt}mt();const Y=new Fm(_,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const S=Wt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Wt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(S){S!==void 0&&(tt=S,this.setSize($,W,!1))},this.getSize=function(S){return S.set($,W)},this.setSize=function(S,P,F=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,W=P,e.width=Math.floor(S*tt),e.height=Math.floor(P*tt),F===!0&&(e.style.width=S+"px",e.style.height=P+"px"),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set($*tt,W*tt).floor()},this.setDrawingBufferSize=function(S,P,F){$=S,W=P,tt=F,e.width=Math.floor(S*F),e.height=Math.floor(P*F),this.setViewport(0,0,S,P)},this.getCurrentViewport=function(S){return S.copy(M)},this.getViewport=function(S){return S.copy(gt)},this.setViewport=function(S,P,F,N){S.isVector4?gt.set(S.x,S.y,S.z,S.w):gt.set(S,P,F,N),Ct.viewport(M.copy(gt).multiplyScalar(tt).round())},this.getScissor=function(S){return S.copy(wt)},this.setScissor=function(S,P,F,N){S.isVector4?wt.set(S.x,S.y,S.z,S.w):wt.set(S,P,F,N),Ct.scissor(E.copy(wt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(S){Ct.setScissorTest(Ht=S)},this.setOpaqueSort=function(S){j=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(S=!0,P=!0,F=!0){let N=0;if(S){let I=!1;if(b!==null){const q=b.texture.format;I=q===Qo||q===Jo||q===Zo}if(I){const q=b.texture.type,nt=q===gn||q===qn||q===rr||q===Ri||q===Ko||q===qo,ct=Pt.getClearColor(),at=Pt.getClearAlpha(),xt=ct.r,At=ct.g,lt=ct.b;nt?(d[0]=xt,d[1]=At,d[2]=lt,d[3]=at,z.clearBufferuiv(z.COLOR,0,d)):(p[0]=xt,p[1]=At,p[2]=lt,p[3]=at,z.clearBufferiv(z.COLOR,0,p))}else N|=z.COLOR_BUFFER_BIT}P&&(N|=z.DEPTH_BUFFER_BIT,z.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),F&&(N|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Mt.dispose(),Yt.dispose(),Rt.dispose(),A.dispose(),X.dispose(),Z.dispose(),ee.dispose(),G.dispose(),Et.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ni),Y.removeEventListener("sessionend",Bi),tn.stop()};function et(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const S=Jt.autoReset,P=pt.enabled,F=pt.autoUpdate,N=pt.needsUpdate,I=pt.type;mt(),Jt.autoReset=S,pt.enabled=P,pt.autoUpdate=F,pt.needsUpdate=N,pt.type=I}function ft(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){const P=S.target;P.removeEventListener("dispose",Xt),ae(P)}function ae(S){_e(S),Rt.remove(S)}function _e(S){const P=Rt.get(S).programs;P!==void 0&&(P.forEach(function(F){Et.releaseProgram(F)}),S.isShaderMaterial&&Et.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,F,N,I,q){P===null&&(P=zt);const nt=I.isMesh&&I.matrixWorld.determinant()<0,ct=k(S,P,F,N,I);Ct.setMaterial(N,nt);let at=F.index,xt=1;if(N.wireframe===!0){if(at=it.getWireframeAttribute(F),at===void 0)return;xt=2}const At=F.drawRange,lt=F.attributes.position;let Nt=At.start*xt,ne=(At.start+At.count)*xt;q!==null&&(Nt=Math.max(Nt,q.start*xt),ne=Math.min(ne,(q.start+q.count)*xt)),at!==null?(Nt=Math.max(Nt,0),ne=Math.min(ne,at.count)):lt!=null&&(Nt=Math.max(Nt,0),ne=Math.min(ne,lt.count));const oe=ne-Nt;if(oe<0||oe===1/0)return;ee.setup(I,N,ct,F,at);let Te,$t=yt;if(at!==null&&(Te=J.get(at),$t=Gt,$t.setIndex(Te)),I.isMesh)N.wireframe===!0?(Ct.setLineWidth(N.wireframeLinewidth*Ot()),$t.setMode(z.LINES)):$t.setMode(z.TRIANGLES);else if(I.isLine){let Tt=N.linewidth;Tt===void 0&&(Tt=1),Ct.setLineWidth(Tt*Ot()),I.isLineSegments?$t.setMode(z.LINES):I.isLineLoop?$t.setMode(z.LINE_LOOP):$t.setMode(z.LINE_STRIP)}else I.isPoints?$t.setMode(z.POINTS):I.isSprite&&$t.setMode(z.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)$t.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))$t.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Tt=I._multiDrawStarts,ue=I._multiDrawCounts,Zt=I._multiDrawCount,Re=at?J.get(at).bytesPerElement:1,Ie=Rt.get(N).currentProgram.getUniforms();for(let he=0;he<Zt;he++)Ie.setValue(z,"_gl_DrawID",he),$t.render(Tt[he]/Re,ue[he])}else if(I.isInstancedMesh)$t.renderInstances(Nt,oe,I.count);else if(F.isInstancedBufferGeometry){const Tt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ue=Math.min(F.instanceCount,Tt);$t.renderInstances(Nt,oe,ue)}else $t.render(Nt,oe)};function Kt(S,P,F){S.transparent===!0&&S.side===sn&&S.forceSinglePass===!1?(S.side=Ue,S.needsUpdate=!0,Qn(S,P,F),S.side=Ln,S.needsUpdate=!0,Qn(S,P,F),S.side=sn):Qn(S,P,F)}this.compile=function(S,P,F=null){F===null&&(F=S),m=Yt.get(F),m.init(P),x.push(m),F.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(m.pushLight(I),I.castShadow&&m.pushShadow(I))}),S!==F&&S.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(m.pushLight(I),I.castShadow&&m.pushShadow(I))}),m.setupLights();const N=new Set;return S.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const q=I.material;if(q)if(Array.isArray(q))for(let nt=0;nt<q.length;nt++){const ct=q[nt];Kt(ct,F,I),N.add(ct)}else Kt(q,F,I),N.add(q)}),x.pop(),m=null,N},this.compileAsync=function(S,P,F=null){const N=this.compile(S,P,F);return new Promise(I=>{function q(){if(N.forEach(function(nt){Rt.get(nt).currentProgram.isReady()&&N.delete(nt)}),N.size===0){I(S);return}setTimeout(q,10)}Wt.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let me=null;function Fe(S){me&&me(S)}function Ni(){tn.stop()}function Bi(){tn.start()}const tn=new nc;tn.setAnimationLoop(Fe),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(S){me=S,Y.setAnimationLoop(S),S===null?tn.stop():tn.start()},Y.addEventListener("sessionstart",Ni),Y.addEventListener("sessionend",Bi),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(P),P=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,P,b),m=Yt.get(S,x.length),m.init(P),x.push(m),_t.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),jt.setFromProjectionMatrix(_t),rt=this.localClippingEnabled,Q=st.init(this.clippingPlanes,rt),v=Mt.get(S,g.length),v.init(),g.push(v),Y.enabled===!0&&Y.isPresenting===!0){const q=_.xr.getDepthSensingMesh();q!==null&&zi(q,P,-1/0,_.sortObjects)}zi(S,P,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(j,ot),Vt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Vt&&Pt.addToRenderList(v,S),this.info.render.frame++,Q===!0&&st.beginShadows();const F=m.state.shadowsArray;pt.render(F,S,P),Q===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const N=v.opaque,I=v.transmissive;if(m.setupLights(),P.isArrayCamera){const q=P.cameras;if(I.length>0)for(let nt=0,ct=q.length;nt<ct;nt++){const at=q[nt];Gi(N,I,S,at)}Vt&&Pt.render(S);for(let nt=0,ct=q.length;nt<ct;nt++){const at=q[nt];ki(v,S,at,at.viewport)}}else I.length>0&&Gi(N,I,S,P),Vt&&Pt.render(S),ki(v,S,P);b!==null&&(U.updateMultisampleRenderTarget(b),U.updateRenderTargetMipmap(b)),S.isScene===!0&&S.onAfterRender(_,S,P),ee.resetDefaultState(),C=-1,L=null,x.pop(),x.length>0?(m=x[x.length-1],Q===!0&&st.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function zi(S,P,F,N){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)F=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||jt.intersectsSprite(S)){N&&Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);const nt=Z.update(S),ct=S.material;ct.visible&&v.push(S,nt,ct,F,Ut.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||jt.intersectsObject(S))){const nt=Z.update(S),ct=S.material;if(N&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ut.copy(S.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),Ut.copy(nt.boundingSphere.center)),Ut.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(ct)){const at=nt.groups;for(let xt=0,At=at.length;xt<At;xt++){const lt=at[xt],Nt=ct[lt.materialIndex];Nt&&Nt.visible&&v.push(S,nt,Nt,F,Ut.z,lt)}}else ct.visible&&v.push(S,nt,ct,F,Ut.z,null)}}const q=S.children;for(let nt=0,ct=q.length;nt<ct;nt++)zi(q[nt],P,F,N)}function ki(S,P,F,N){const I=S.opaque,q=S.transmissive,nt=S.transparent;m.setupLightsView(F),Q===!0&&st.setGlobalState(_.clippingPlanes,F),N&&Ct.viewport(M.copy(N)),I.length>0&&Fn(I,P,F),q.length>0&&Fn(q,P,F),nt.length>0&&Fn(nt,P,F),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Gi(S,P,F,N){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[N.id]===void 0&&(m.state.transmissionRenderTarget[N.id]=new Zn(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?ur:gn,minFilter:Yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const q=m.state.transmissionRenderTarget[N.id],nt=N.viewport||M;q.setSize(nt.z,nt.w);const ct=_.getRenderTarget();_.setRenderTarget(q),_.getClearColor(B),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Vt&&Pt.render(F);const at=_.toneMapping;_.toneMapping=Pn;const xt=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),m.setupLightsView(N),Q===!0&&st.setGlobalState(_.clippingPlanes,N),Fn(S,F,N),U.updateMultisampleRenderTarget(q),U.updateRenderTargetMipmap(q),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let lt=0,Nt=P.length;lt<Nt;lt++){const ne=P[lt],oe=ne.object,Te=ne.geometry,$t=ne.material,Tt=ne.group;if($t.side===sn&&oe.layers.test(N.layers)){const ue=$t.side;$t.side=Ue,$t.needsUpdate=!0,Hi(oe,F,N,Te,$t,Tt),$t.side=ue,$t.needsUpdate=!0,At=!0}}At===!0&&(U.updateMultisampleRenderTarget(q),U.updateRenderTargetMipmap(q))}_.setRenderTarget(ct),_.setClearColor(B,V),xt!==void 0&&(N.viewport=xt),_.toneMapping=at}function Fn(S,P,F){const N=P.isScene===!0?P.overrideMaterial:null;for(let I=0,q=S.length;I<q;I++){const nt=S[I],ct=nt.object,at=nt.geometry,xt=N===null?nt.material:N,At=nt.group;ct.layers.test(F.layers)&&Hi(ct,P,F,at,xt,At)}}function Hi(S,P,F,N,I,q){S.onBeforeRender(_,P,F,N,I,q),S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),I.onBeforeRender(_,P,F,N,S,q),I.transparent===!0&&I.side===sn&&I.forceSinglePass===!1?(I.side=Ue,I.needsUpdate=!0,_.renderBufferDirect(F,P,N,I,S,q),I.side=Ln,I.needsUpdate=!0,_.renderBufferDirect(F,P,N,I,S,q),I.side=sn):_.renderBufferDirect(F,P,N,I,S,q),S.onAfterRender(_,P,F,N,I,q)}function Qn(S,P,F){P.isScene!==!0&&(P=zt);const N=Rt.get(S),I=m.state.lights,q=m.state.shadowsArray,nt=I.state.version,ct=Et.getParameters(S,I.state,q,P,F),at=Et.getProgramCacheKey(ct);let xt=N.programs;N.environment=S.isMeshStandardMaterial?P.environment:null,N.fog=P.fog,N.envMap=(S.isMeshStandardMaterial?X:A).get(S.envMap||N.environment),N.envMapRotation=N.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,xt===void 0&&(S.addEventListener("dispose",Xt),xt=new Map,N.programs=xt);let At=xt.get(at);if(At!==void 0){if(N.currentProgram===At&&N.lightsStateVersion===nt)return Wi(S,ct),At}else ct.uniforms=Et.getUniforms(S),S.onBeforeCompile(ct,_),At=Et.acquireProgram(ct,at),xt.set(at,At),N.uniforms=ct.uniforms;const lt=N.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(lt.clippingPlanes=st.uniform),Wi(S,ct),N.needsLights=H(S),N.lightsStateVersion=nt,N.needsLights&&(lt.ambientLightColor.value=I.state.ambient,lt.lightProbe.value=I.state.probe,lt.directionalLights.value=I.state.directional,lt.directionalLightShadows.value=I.state.directionalShadow,lt.spotLights.value=I.state.spot,lt.spotLightShadows.value=I.state.spotShadow,lt.rectAreaLights.value=I.state.rectArea,lt.ltc_1.value=I.state.rectAreaLTC1,lt.ltc_2.value=I.state.rectAreaLTC2,lt.pointLights.value=I.state.point,lt.pointLightShadows.value=I.state.pointShadow,lt.hemisphereLights.value=I.state.hemi,lt.directionalShadowMap.value=I.state.directionalShadowMap,lt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,lt.spotShadowMap.value=I.state.spotShadowMap,lt.spotLightMatrix.value=I.state.spotLightMatrix,lt.spotLightMap.value=I.state.spotLightMap,lt.pointShadowMap.value=I.state.pointShadowMap,lt.pointShadowMatrix.value=I.state.pointShadowMatrix),N.currentProgram=At,N.uniformsList=null,At}function Vi(S){if(S.uniformsList===null){const P=S.currentProgram.getUniforms();S.uniformsList=qr.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function Wi(S,P){const F=Rt.get(S);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function k(S,P,F,N,I){P.isScene!==!0&&(P=zt),U.resetTextureUnits();const q=P.fog,nt=N.isMeshStandardMaterial?P.environment:null,ct=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Dn,at=(N.isMeshStandardMaterial?X:A).get(N.envMap||nt),xt=N.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,At=!!F.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),lt=!!F.morphAttributes.position,Nt=!!F.morphAttributes.normal,ne=!!F.morphAttributes.color;let oe=Pn;N.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(oe=_.toneMapping);const Te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$t=Te!==void 0?Te.length:0,Tt=Rt.get(N),ue=m.state.lights;if(Q===!0&&(rt===!0||S!==L)){const Ge=S===L&&N.id===C;st.setState(N,S,Ge)}let Zt=!1;N.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ue.state.version||Tt.outputColorSpace!==ct||I.isBatchedMesh&&Tt.batching===!1||!I.isBatchedMesh&&Tt.batching===!0||I.isBatchedMesh&&Tt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Tt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Tt.instancing===!1||!I.isInstancedMesh&&Tt.instancing===!0||I.isSkinnedMesh&&Tt.skinning===!1||!I.isSkinnedMesh&&Tt.skinning===!0||I.isInstancedMesh&&Tt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Tt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Tt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Tt.instancingMorph===!1&&I.morphTexture!==null||Tt.envMap!==at||N.fog===!0&&Tt.fog!==q||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==st.numPlanes||Tt.numIntersection!==st.numIntersection)||Tt.vertexAlphas!==xt||Tt.vertexTangents!==At||Tt.morphTargets!==lt||Tt.morphNormals!==Nt||Tt.morphColors!==ne||Tt.toneMapping!==oe||Tt.morphTargetsCount!==$t)&&(Zt=!0):(Zt=!0,Tt.__version=N.version);let Re=Tt.currentProgram;Zt===!0&&(Re=Qn(N,P,I));let Ie=!1,he=!1,In=!1;const re=Re.getUniforms(),ke=Tt.uniforms;if(Ct.useProgram(Re.program)&&(Ie=!0,he=!0,In=!0),N.id!==C&&(C=N.id,he=!0),Ie||L!==S){kt.reverseDepthBuffer?(vt.copy(S.projectionMatrix),Au(vt),Tu(vt),re.setValue(z,"projectionMatrix",vt)):re.setValue(z,"projectionMatrix",S.projectionMatrix),re.setValue(z,"viewMatrix",S.matrixWorldInverse);const Ge=re.map.cameraPosition;Ge!==void 0&&Ge.setValue(z,Dt.setFromMatrixPosition(S.matrixWorld)),kt.logarithmicDepthBuffer&&re.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&re.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),L!==S&&(L=S,he=!0,In=!0)}if(I.isSkinnedMesh){re.setOptional(z,I,"bindMatrix"),re.setOptional(z,I,"bindMatrixInverse");const Ge=I.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),re.setValue(z,"boneTexture",Ge.boneTexture,U))}I.isBatchedMesh&&(re.setOptional(z,I,"batchingTexture"),re.setValue(z,"batchingTexture",I._matricesTexture,U),re.setOptional(z,I,"batchingIdTexture"),re.setValue(z,"batchingIdTexture",I._indirectTexture,U),re.setOptional(z,I,"batchingColorTexture"),I._colorsTexture!==null&&re.setValue(z,"batchingColorTexture",I._colorsTexture,U));const On=F.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&Lt.update(I,F,Re),(he||Tt.receiveShadow!==I.receiveShadow)&&(Tt.receiveShadow=I.receiveShadow,re.setValue(z,"receiveShadow",I.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(ke.envMap.value=at,ke.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&P.environment!==null&&(ke.envMapIntensity.value=P.environmentIntensity),he&&(re.setValue(z,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&O(ke,In),q&&N.fog===!0&&ut.refreshFogUniforms(ke,q),ut.refreshMaterialUniforms(ke,N,tt,W,m.state.transmissionRenderTarget[S.id]),qr.upload(z,Vi(Tt),ke,U)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(qr.upload(z,Vi(Tt),ke,U),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&re.setValue(z,"center",I.center),re.setValue(z,"modelViewMatrix",I.modelViewMatrix),re.setValue(z,"normalMatrix",I.normalMatrix),re.setValue(z,"modelMatrix",I.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const Ge=N.uniformsGroups;for(let ds=0,_c=Ge.length;ds<_c;ds++){const pa=Ge[ds];G.update(pa,Re),G.bind(pa,Re)}}return Re}function O(S,P){S.ambientLightColor.needsUpdate=P,S.lightProbe.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function H(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(S,P,F){Rt.get(S.texture).__webglTexture=P,Rt.get(S.depthTexture).__webglTexture=F;const N=Rt.get(S);N.__hasExternalTextures=!0,N.__autoAllocateDepthBuffer=F===void 0,N.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,P){const F=Rt.get(S);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,F=0){b=S,w=P,T=F;let N=!0,I=null,q=!1,nt=!1;if(S){const at=Rt.get(S);if(at.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(z.FRAMEBUFFER,null),N=!1;else if(at.__webglFramebuffer===void 0)U.setupRenderTarget(S);else if(at.__hasExternalTextures)U.rebindTextures(S,Rt.get(S.texture).__webglTexture,Rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const lt=S.depthTexture;if(at.__boundDepthTexture!==lt){if(lt!==null&&Rt.has(lt)&&(S.width!==lt.image.width||S.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(S)}}const xt=S.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(nt=!0);const At=Rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(At[P])?I=At[P][F]:I=At[P],q=!0):S.samples>0&&U.useMultisampledRTT(S)===!1?I=Rt.get(S).__webglMultisampledFramebuffer:Array.isArray(At)?I=At[F]:I=At,M.copy(S.viewport),E.copy(S.scissor),D=S.scissorTest}else M.copy(gt).multiplyScalar(tt).floor(),E.copy(wt).multiplyScalar(tt).floor(),D=Ht;if(Ct.bindFramebuffer(z.FRAMEBUFFER,I)&&N&&Ct.drawBuffers(S,I),Ct.viewport(M),Ct.scissor(E),Ct.setScissorTest(D),q){const at=Rt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+P,at.__webglTexture,F)}else if(nt){const at=Rt.get(S.texture),xt=P||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,at.__webglTexture,F||0,xt)}C=-1},this.readRenderTargetPixels=function(S,P,F,N,I,q,nt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&nt!==void 0&&(ct=ct[nt]),ct){Ct.bindFramebuffer(z.FRAMEBUFFER,ct);try{const at=S.texture,xt=at.format,At=at.type;if(!kt.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-N&&F>=0&&F<=S.height-I&&z.readPixels(P,F,N,I,Ft.convert(xt),Ft.convert(At),q)}finally{const at=b!==null?Rt.get(b).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(S,P,F,N,I,q,nt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&nt!==void 0&&(ct=ct[nt]),ct){const at=S.texture,xt=at.format,At=at.type;if(!kt.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=S.width-N&&F>=0&&F<=S.height-I){Ct.bindFramebuffer(z.FRAMEBUFFER,ct);const lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.bufferData(z.PIXEL_PACK_BUFFER,q.byteLength,z.STREAM_READ),z.readPixels(P,F,N,I,Ft.convert(xt),Ft.convert(At),0);const Nt=b!==null?Rt.get(b).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,Nt);const ne=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await wu(z,ne,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,q),z.deleteBuffer(lt),z.deleteSync(ne),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,P=null,F=0){S.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,S=arguments[1]);const N=Math.pow(2,-F),I=Math.floor(S.image.width*N),q=Math.floor(S.image.height*N),nt=P!==null?P.x:0,ct=P!==null?P.y:0;U.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,F,0,0,nt,ct,I,q),Ct.unbindTexture()},this.copyTextureToTexture=function(S,P,F=null,N=null,I=0){S.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1],P=arguments[2],I=arguments[3]||0,F=null);let q,nt,ct,at,xt,At;F!==null?(q=F.max.x-F.min.x,nt=F.max.y-F.min.y,ct=F.min.x,at=F.min.y):(q=S.image.width,nt=S.image.height,ct=0,at=0),N!==null?(xt=N.x,At=N.y):(xt=0,At=0);const lt=Ft.convert(P.format),Nt=Ft.convert(P.type);U.setTexture2D(P,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,P.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,P.unpackAlignment);const ne=z.getParameter(z.UNPACK_ROW_LENGTH),oe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Te=z.getParameter(z.UNPACK_SKIP_PIXELS),$t=z.getParameter(z.UNPACK_SKIP_ROWS),Tt=z.getParameter(z.UNPACK_SKIP_IMAGES),ue=S.isCompressedTexture?S.mipmaps[I]:S.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,ue.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ue.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ct),z.pixelStorei(z.UNPACK_SKIP_ROWS,at),S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,I,xt,At,q,nt,lt,Nt,ue.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,I,xt,At,ue.width,ue.height,lt,ue.data):z.texSubImage2D(z.TEXTURE_2D,I,xt,At,q,nt,lt,Nt,ue),z.pixelStorei(z.UNPACK_ROW_LENGTH,ne),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Te),z.pixelStorei(z.UNPACK_SKIP_ROWS,$t),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Tt),I===0&&P.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Ct.unbindTexture()},this.copyTextureToTexture3D=function(S,P,F=null,N=null,I=0){S.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,N=arguments[1]||null,S=arguments[2],P=arguments[3],I=arguments[4]||0);let q,nt,ct,at,xt,At,lt,Nt,ne;const oe=S.isCompressedTexture?S.mipmaps[I]:S.image;F!==null?(q=F.max.x-F.min.x,nt=F.max.y-F.min.y,ct=F.max.z-F.min.z,at=F.min.x,xt=F.min.y,At=F.min.z):(q=oe.width,nt=oe.height,ct=oe.depth,at=0,xt=0,At=0),N!==null?(lt=N.x,Nt=N.y,ne=N.z):(lt=0,Nt=0,ne=0);const Te=Ft.convert(P.format),$t=Ft.convert(P.type);let Tt;if(P.isData3DTexture)U.setTexture3D(P,0),Tt=z.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)U.setTexture2DArray(P,0),Tt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,P.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,P.unpackAlignment);const ue=z.getParameter(z.UNPACK_ROW_LENGTH),Zt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Re=z.getParameter(z.UNPACK_SKIP_PIXELS),Ie=z.getParameter(z.UNPACK_SKIP_ROWS),he=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,oe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,at),z.pixelStorei(z.UNPACK_SKIP_ROWS,xt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,At),S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Tt,I,lt,Nt,ne,q,nt,ct,Te,$t,oe.data):P.isCompressedArrayTexture?z.compressedTexSubImage3D(Tt,I,lt,Nt,ne,q,nt,ct,Te,oe.data):z.texSubImage3D(Tt,I,lt,Nt,ne,q,nt,ct,Te,$t,oe),z.pixelStorei(z.UNPACK_ROW_LENGTH,ue),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Zt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Re),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ie),z.pixelStorei(z.UNPACK_SKIP_IMAGES,he),I===0&&P.generateMipmaps&&z.generateMipmap(Tt),Ct.unbindTexture()},this.initRenderTarget=function(S){Rt.get(S).__webglFramebuffer===void 0&&U.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?U.setTextureCube(S,0):S.isData3DTexture?U.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?U.setTexture2DArray(S,0):U.setTexture2D(S,0),Ct.unbindTexture()},this.resetState=function(){w=0,T=0,b=null,Ct.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ta?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===as?"display-p3":"srgb"}}class zm extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Be extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const rs=new R,ss=new R,hl=new ie,qi=new na,Dr=new ls,Vs=new R,fl=new R;class km extends ve{constructor(t=new Le,e=new Be){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)rs.fromBufferAttribute(e,i-1),ss.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=rs.distanceTo(ss);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(i),Dr.radius+=s,t.ray.intersectsSphere(Dr)===!1)return;hl.copy(i).invert(),qi.copy(t.ray).applyMatrix4(hl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,f=n.index,c=n.attributes.position;if(f!==null){const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=u){const g=f.getX(v),x=f.getX(v+1),_=Fr(this,t,qi,l,g,x);_&&e.push(_)}if(this.isLineLoop){const v=f.getX(p-1),m=f.getX(d),g=Fr(this,t,qi,l,v,m);g&&e.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=u){const g=Fr(this,t,qi,l,v,v+1);g&&e.push(g)}if(this.isLineLoop){const v=Fr(this,t,qi,l,p-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Fr(r,t,e,n,i,s){const a=r.geometry.attributes.position;if(rs.fromBufferAttribute(a,i),ss.fromBufferAttribute(a,s),e.distanceSqToSegment(rs,ss,Vs,fl)>n)return;Vs.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Vs);if(!(l<t.near||l>t.far))return{distance:l,point:fl.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const dl=new R,pl=new R;class Ws extends km{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)dl.fromBufferAttribute(e,i),pl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dl.distanceTo(pl);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,u;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),u=n[i]-a,u<0)o=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const f=n[i],c=n[i+1]-f,d=(a-f)/c;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new bt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,i=[],s=[],a=[],o=new R,l=new ie;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new R)}s[0]=new R,a[0]=new R;let u=Number.MAX_VALUE;const f=Math.abs(i[0].x),h=Math.abs(i[0].y),c=Math.abs(i[0].z);f<=u&&(u=f,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),c<=u&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Me(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Me(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class cc extends vn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=l-this.aX,d=u-this.aY;l=c*f-d*h+this.aX,u=c*h+d*f+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gm extends cc{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function oa(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,u){i(a,o,u*(o-s),u*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,u,f,h){let c=(a-s)/u-(o-s)/(u+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;c*=f,d*=f,i(a,o,c,d)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const Ir=new R,Xs=new oa,$s=new oa,js=new oa;class Wo extends vn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,f;this.closed||o>0?u=i[(o-1)%s]:(Ir.subVectors(i[0],i[1]).add(i[0]),u=Ir);const h=i[o%s],c=i[(o+1)%s];if(this.closed||o+2<s?f=i[(o+2)%s]:(Ir.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(u.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(c),d),m=Math.pow(c.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Xs.initNonuniformCatmullRom(u.x,h.x,c.x,f.x,p,v,m),$s.initNonuniformCatmullRom(u.y,h.y,c.y,f.y,p,v,m),js.initNonuniformCatmullRom(u.z,h.z,c.z,f.z,p,v,m)}else this.curveType==="catmullrom"&&(Xs.initCatmullRom(u.x,h.x,c.x,f.x,this.tension),$s.initCatmullRom(u.y,h.y,c.y,f.y,this.tension),js.initCatmullRom(u.z,h.z,c.z,f.z,this.tension));return n.set(Xs.calc(l),$s.calc(l),js.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ml(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function Hm(r,t){const e=1-r;return e*e*t}function Vm(r,t){return 2*(1-r)*r*t}function Wm(r,t){return r*r*t}function tr(r,t,e,n){return Hm(r,t)+Vm(r,e)+Wm(r,n)}function Xm(r,t){const e=1-r;return e*e*e*t}function $m(r,t){const e=1-r;return 3*e*e*r*t}function jm(r,t){return 3*(1-r)*r*r*t}function Ym(r,t){return r*r*r*t}function er(r,t,e,n,i){return Xm(r,t)+$m(r,e)+jm(r,n)+Ym(r,i)}class Km extends vn{constructor(t=new bt,e=new bt,n=new bt,i=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new bt){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(er(t,i.x,s.x,a.x,o.x),er(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qm extends vn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(er(t,i.x,s.x,a.x,o.x),er(t,i.y,s.y,a.y,o.y),er(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zm extends vn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jm extends vn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qm extends vn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(tr(t,i.x,s.x,a.x),tr(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uc extends vn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(tr(t,i.x,s.x,a.x),tr(t,i.y,s.y,a.y),tr(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tg extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],u=i[a],f=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(ml(o,l.x,u.x,f.x,h.x),ml(o,l.y,u.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new bt().fromArray(i))}return this}}var eg=Object.freeze({__proto__:null,ArcCurve:Gm,CatmullRomCurve3:Wo,CubicBezierCurve:Km,CubicBezierCurve3:qm,EllipseCurve:cc,LineCurve:Zm,LineCurve3:Jm,QuadraticBezierCurve:Qm,QuadraticBezierCurve3:uc,SplineCurve:tg});class hs extends Le{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;i=Math.floor(i),s=Math.floor(s);const f=[],h=[],c=[],d=[];let p=0;const v=[],m=n/2;let g=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(d,2));function x(){const y=new R,w=new R;let T=0;const b=(e-t)/n;for(let C=0;C<=s;C++){const L=[],M=C/s,E=M*(e-t)+t;for(let D=0;D<=i;D++){const B=D/i,V=B*l+o,$=Math.sin(V),W=Math.cos(V);w.x=E*$,w.y=-M*n+m,w.z=E*W,h.push(w.x,w.y,w.z),y.set($,b,W).normalize(),c.push(y.x,y.y,y.z),d.push(B,1-M),L.push(p++)}v.push(L)}for(let C=0;C<i;C++)for(let L=0;L<s;L++){const M=v[L][C],E=v[L+1][C],D=v[L+1][C+1],B=v[L][C+1];t>0&&(f.push(M,E,B),T+=3),e>0&&(f.push(E,D,B),T+=3)}u.addGroup(g,T,0),g+=T}function _(y){const w=p,T=new bt,b=new R;let C=0;const L=y===!0?t:e,M=y===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,m*M,0),c.push(0,M,0),d.push(.5,.5),p++;const E=p;for(let D=0;D<=i;D++){const V=D/i*l+o,$=Math.cos(V),W=Math.sin(V);b.x=L*W,b.y=m*M,b.z=L*$,h.push(b.x,b.y,b.z),c.push(0,M,0),T.x=$*.5+.5,T.y=W*.5*M+.5,d.push(T.x,T.y),p++}for(let D=0;D<i;D++){const B=w+D,V=E+D;y===!0?f.push(V,V+1,B):f.push(V+1,V,B),C+=3}u.addGroup(g,C,y===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class aa extends hs{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new aa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Or=new R,Nr=new R,Ys=new R,Br=new We;class ng extends Le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),s=Math.cos(Ei*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,u=[0,0,0],f=["a","b","c"],h=new Array(3),c={},d=[];for(let p=0;p<l;p+=3){a?(u[0]=a.getX(p),u[1]=a.getX(p+1),u[2]=a.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:v,b:m,c:g}=Br;if(v.fromBufferAttribute(o,u[0]),m.fromBufferAttribute(o,u[1]),g.fromBufferAttribute(o,u[2]),Br.getNormal(Ys),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,h[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){const _=(x+1)%3,y=h[x],w=h[_],T=Br[f[x]],b=Br[f[_]],C=`${y}_${w}`,L=`${w}_${y}`;L in c&&c[L]?(Ys.dot(c[L].normal)<=s&&(d.push(T.x,T.y,T.z),d.push(b.x,b.y,b.z)),c[L]=null):C in c||(c[C]={index0:u[x],index1:u[_],normal:Ys.clone()})}}for(const p in c)if(c[p]){const{index0:v,index1:m}=c[p];Or.fromBufferAttribute(o,v),Nr.fromBufferAttribute(o,m),d.push(Or.x,Or.y,Or.z),d.push(Nr.x,Nr.y,Nr.z)}this.setAttribute("position",new fe(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class la extends Le{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],u=[],f=[];let h=t;const c=(e-t)/i,d=new R,p=new bt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const g=s+m/n*a;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,f.push(p.x,p.y)}h+=c}for(let v=0;v<i;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,_=x,y=x+n+1,w=x+n+2,T=x+1;o.push(_,y,T),o.push(y,w,T)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ca extends Le{constructor(t=new uc(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,u=new bt;let f=new R;const h=[],c=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(d,2));function v(){for(let _=0;_<e;_++)m(_);m(s===!1?e:0),x(),g()}function m(_){f=t.getPointAt(_/e,f);const y=a.normals[_],w=a.binormals[_];for(let T=0;T<=i;T++){const b=T/i*Math.PI*2,C=Math.sin(b),L=-Math.cos(b);l.x=L*y.x+C*w.x,l.y=L*y.y+C*w.y,l.z=L*y.z+C*w.z,l.normalize(),c.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let y=1;y<=i;y++){const w=(i+1)*(_-1)+(y-1),T=(i+1)*_+(y-1),b=(i+1)*_+y,C=(i+1)*(_-1)+y;p.push(w,T,C),p.push(T,b,C)}}function x(){for(let _=0;_<=e;_++)for(let y=0;y<=i;y++)u.x=_/e,u.y=y/i,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ca(new eg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ig extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hc extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Ks=new ie,gl=new R,vl=new R;class rg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(gl),vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vl),e.updateMatrixWorld(),Ks.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ks),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ks)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sg extends rg{constructor(){super(new ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _l extends hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new sg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class og extends hc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const xl=new ie;class ag{constructor(t,e,n=0,i=1/0){this.ray=new na(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xl),this}intersectObject(t,e=!0,n=[]){return Xo(t,this,n,e),n.sort(Ml),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Xo(t[i],this,n,e);return n.sort(Ml),n}}function Ml(r,t){return r.distance-t.distance}function Xo(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)Xo(s[a],t,e,!0)}}class lg extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jo);const qs={type:"change"},ua={type:"start"},ha={type:"end"},yl=1e-6,Qt={NONE:-1,ROTATE:0,ZOOM:1,PAN:2,TOUCH_ROTATE:3,TOUCH_ZOOM_PAN:4},zr=new bt,bn=new bt,cg=new R,kr=new R,Zs=new R,pi=new Di,Sl=new R,Gr=new R,Js=new R,Hr=new R;class ug extends lg{constructor(t,e=null){super(t,e),this.enabled=!0,this.screen={left:0,top:0,width:0,height:0},this.rotateSpeed=1,this.zoomSpeed=1.2,this.panSpeed=.3,this.noRotate=!1,this.noZoom=!1,this.noPan=!1,this.staticMoving=!1,this.dynamicDampingFactor=.2,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.keys=["KeyA","KeyS","KeyD"],this.mouseButtons={LEFT:Mi.ROTATE,MIDDLE:Mi.DOLLY,RIGHT:Mi.PAN},this.state=Qt.NONE,this.keyState=Qt.NONE,this.target=new R,this._lastPosition=new R,this._lastZoom=1,this._touchZoomDistanceStart=0,this._touchZoomDistanceEnd=0,this._lastAngle=0,this._eye=new R,this._movePrev=new bt,this._moveCurr=new bt,this._lastAxis=new R,this._zoomStart=new bt,this._zoomEnd=new bt,this._panStart=new bt,this._panEnd=new bt,this._pointers=[],this._pointerPositions={},this._onPointerMove=fg.bind(this),this._onPointerDown=hg.bind(this),this._onPointerUp=dg.bind(this),this._onPointerCancel=pg.bind(this),this._onContextMenu=yg.bind(this),this._onMouseWheel=Mg.bind(this),this._onKeyDown=gg.bind(this),this._onKeyUp=mg.bind(this),this._onTouchStart=Sg.bind(this),this._onTouchMove=Eg.bind(this),this._onTouchEnd=bg.bind(this),this._onMouseDown=vg.bind(this),this._onMouseMove=_g.bind(this),this._onMouseUp=xg.bind(this),this._target0=this.target.clone(),this._position0=this.object.position.clone(),this._up0=this.object.up.clone(),this._zoom0=this.object.zoom,e!==null&&(this.connect(),this.handleResize()),this.update()}connect(){window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerCancel),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="none"}disconnect(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerCancel),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}handleResize(){const t=this.domElement.getBoundingClientRect(),e=this.domElement.ownerDocument.documentElement;this.screen.left=t.left+window.pageXOffset-e.clientLeft,this.screen.top=t.top+window.pageYOffset-e.clientTop,this.screen.width=t.width,this.screen.height=t.height}update(){this._eye.subVectors(this.object.position,this.target),this.noRotate||this._rotateCamera(),this.noZoom||this._zoomCamera(),this.noPan||this._panCamera(),this.object.position.addVectors(this.target,this._eye),this.object.isPerspectiveCamera?(this._checkDistances(),this.object.lookAt(this.target),this._lastPosition.distanceToSquared(this.object.position)>yl&&(this.dispatchEvent(qs),this._lastPosition.copy(this.object.position))):this.object.isOrthographicCamera?(this.object.lookAt(this.target),(this._lastPosition.distanceToSquared(this.object.position)>yl||this._lastZoom!==this.object.zoom)&&(this.dispatchEvent(qs),this._lastPosition.copy(this.object.position),this._lastZoom=this.object.zoom)):console.warn("THREE.TrackballControls: Unsupported camera type.")}reset(){this.state=Qt.NONE,this.keyState=Qt.NONE,this.target.copy(this._target0),this.object.position.copy(this._position0),this.object.up.copy(this._up0),this.object.zoom=this._zoom0,this.object.updateProjectionMatrix(),this._eye.subVectors(this.object.position,this.target),this.object.lookAt(this.target),this.dispatchEvent(qs),this._lastPosition.copy(this.object.position),this._lastZoom=this.object.zoom}_panCamera(){if(bn.copy(this._panEnd).sub(this._panStart),bn.lengthSq()){if(this.object.isOrthographicCamera){const t=(this.object.right-this.object.left)/this.object.zoom/this.domElement.clientWidth,e=(this.object.top-this.object.bottom)/this.object.zoom/this.domElement.clientWidth;bn.x*=t,bn.y*=e}bn.multiplyScalar(this._eye.length()*this.panSpeed),kr.copy(this._eye).cross(this.object.up).setLength(bn.x),kr.add(cg.copy(this.object.up).setLength(bn.y)),this.object.position.add(kr),this.target.add(kr),this.staticMoving?this._panStart.copy(this._panEnd):this._panStart.add(bn.subVectors(this._panEnd,this._panStart).multiplyScalar(this.dynamicDampingFactor))}}_rotateCamera(){Hr.set(this._moveCurr.x-this._movePrev.x,this._moveCurr.y-this._movePrev.y,0);let t=Hr.length();t?(this._eye.copy(this.object.position).sub(this.target),Sl.copy(this._eye).normalize(),Gr.copy(this.object.up).normalize(),Js.crossVectors(Gr,Sl).normalize(),Gr.setLength(this._moveCurr.y-this._movePrev.y),Js.setLength(this._moveCurr.x-this._movePrev.x),Hr.copy(Gr.add(Js)),Zs.crossVectors(Hr,this._eye).normalize(),t*=this.rotateSpeed,pi.setFromAxisAngle(Zs,t),this._eye.applyQuaternion(pi),this.object.up.applyQuaternion(pi),this._lastAxis.copy(Zs),this._lastAngle=t):!this.staticMoving&&this._lastAngle&&(this._lastAngle*=Math.sqrt(1-this.dynamicDampingFactor),this._eye.copy(this.object.position).sub(this.target),pi.setFromAxisAngle(this._lastAxis,this._lastAngle),this._eye.applyQuaternion(pi),this.object.up.applyQuaternion(pi)),this._movePrev.copy(this._moveCurr)}_zoomCamera(){let t;this.state===Qt.TOUCH_ZOOM_PAN?(t=this._touchZoomDistanceStart/this._touchZoomDistanceEnd,this._touchZoomDistanceStart=this._touchZoomDistanceEnd,this.object.isPerspectiveCamera?this._eye.multiplyScalar(t):this.object.isOrthographicCamera?(this.object.zoom=Ea.clamp(this.object.zoom/t,this.minZoom,this.maxZoom),this._lastZoom!==this.object.zoom&&this.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")):(t=1+(this._zoomEnd.y-this._zoomStart.y)*this.zoomSpeed,t!==1&&t>0&&(this.object.isPerspectiveCamera?this._eye.multiplyScalar(t):this.object.isOrthographicCamera?(this.object.zoom=Ea.clamp(this.object.zoom/t,this.minZoom,this.maxZoom),this._lastZoom!==this.object.zoom&&this.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")),this.staticMoving?this._zoomStart.copy(this._zoomEnd):this._zoomStart.y+=(this._zoomEnd.y-this._zoomStart.y)*this.dynamicDampingFactor)}_getMouseOnScreen(t,e){return zr.set((t-this.screen.left)/this.screen.width,(e-this.screen.top)/this.screen.height),zr}_getMouseOnCircle(t,e){return zr.set((t-this.screen.width*.5-this.screen.left)/(this.screen.width*.5),(this.screen.height+2*(this.screen.top-e))/this.screen.width),zr}_addPointer(t){this._pointers.push(t)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e].pointerId==t.pointerId){this._pointers.splice(e,1);return}}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0].pointerId?this._pointers[1]:this._pointers[0];return this._pointerPositions[e.pointerId]}_checkDistances(){(!this.noZoom||!this.noPan)&&(this._eye.lengthSq()>this.maxDistance*this.maxDistance&&(this.object.position.addVectors(this.target,this._eye.setLength(this.maxDistance)),this._zoomStart.copy(this._zoomEnd)),this._eye.lengthSq()<this.minDistance*this.minDistance&&(this.object.position.addVectors(this.target,this._eye.setLength(this.minDistance)),this._zoomStart.copy(this._zoomEnd)))}}function hg(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r))}function fg(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function dg(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchEnd(r):this._onMouseUp(),this._removePointer(r),this._pointers.length===0&&(this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp)))}function pg(r){this._removePointer(r)}function mg(){this.enabled!==!1&&(this.keyState=Qt.NONE,window.addEventListener("keydown",this._onKeyDown))}function gg(r){this.enabled!==!1&&(window.removeEventListener("keydown",this._onKeyDown),this.keyState===Qt.NONE&&(r.code===this.keys[Qt.ROTATE]&&!this.noRotate?this.keyState=Qt.ROTATE:r.code===this.keys[Qt.ZOOM]&&!this.noZoom?this.keyState=Qt.ZOOM:r.code===this.keys[Qt.PAN]&&!this.noPan&&(this.keyState=Qt.PAN)))}function vg(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Mi.DOLLY:this.state=Qt.ZOOM;break;case Mi.ROTATE:this.state=Qt.ROTATE;break;case Mi.PAN:this.state=Qt.PAN;break;default:this.state=Qt.NONE}const e=this.keyState!==Qt.NONE?this.keyState:this.state;e===Qt.ROTATE&&!this.noRotate?(this._moveCurr.copy(this._getMouseOnCircle(r.pageX,r.pageY)),this._movePrev.copy(this._moveCurr)):e===Qt.ZOOM&&!this.noZoom?(this._zoomStart.copy(this._getMouseOnScreen(r.pageX,r.pageY)),this._zoomEnd.copy(this._zoomStart)):e===Qt.PAN&&!this.noPan&&(this._panStart.copy(this._getMouseOnScreen(r.pageX,r.pageY)),this._panEnd.copy(this._panStart)),this.dispatchEvent(ua)}function _g(r){const t=this.keyState!==Qt.NONE?this.keyState:this.state;t===Qt.ROTATE&&!this.noRotate?(this._movePrev.copy(this._moveCurr),this._moveCurr.copy(this._getMouseOnCircle(r.pageX,r.pageY))):t===Qt.ZOOM&&!this.noZoom?this._zoomEnd.copy(this._getMouseOnScreen(r.pageX,r.pageY)):t===Qt.PAN&&!this.noPan&&this._panEnd.copy(this._getMouseOnScreen(r.pageX,r.pageY))}function xg(){this.state=Qt.NONE,this.dispatchEvent(ha)}function Mg(r){if(this.enabled!==!1&&this.noZoom!==!0){switch(r.preventDefault(),r.deltaMode){case 2:this._zoomStart.y-=r.deltaY*.025;break;case 1:this._zoomStart.y-=r.deltaY*.01;break;default:this._zoomStart.y-=r.deltaY*25e-5;break}this.dispatchEvent(ua),this.dispatchEvent(ha)}}function yg(r){this.enabled!==!1&&r.preventDefault()}function Sg(r){switch(this._trackPointer(r),this._pointers.length){case 1:this.state=Qt.TOUCH_ROTATE,this._moveCurr.copy(this._getMouseOnCircle(this._pointers[0].pageX,this._pointers[0].pageY)),this._movePrev.copy(this._moveCurr);break;default:this.state=Qt.TOUCH_ZOOM_PAN;const t=this._pointers[0].pageX-this._pointers[1].pageX,e=this._pointers[0].pageY-this._pointers[1].pageY;this._touchZoomDistanceEnd=this._touchZoomDistanceStart=Math.sqrt(t*t+e*e);const n=(this._pointers[0].pageX+this._pointers[1].pageX)/2,i=(this._pointers[0].pageY+this._pointers[1].pageY)/2;this._panStart.copy(this._getMouseOnScreen(n,i)),this._panEnd.copy(this._panStart);break}this.dispatchEvent(ua)}function Eg(r){switch(this._trackPointer(r),this._pointers.length){case 1:this._movePrev.copy(this._moveCurr),this._moveCurr.copy(this._getMouseOnCircle(r.pageX,r.pageY));break;default:const t=this._getSecondPointerPosition(r),e=r.pageX-t.x,n=r.pageY-t.y;this._touchZoomDistanceEnd=Math.sqrt(e*e+n*n);const i=(r.pageX+t.x)/2,s=(r.pageY+t.y)/2;this._panEnd.copy(this._getMouseOnScreen(i,s));break}}function bg(r){switch(this._pointers.length){case 0:this.state=Qt.NONE;break;case 1:this.state=Qt.TOUCH_ROTATE,this._moveCurr.copy(this._getMouseOnCircle(r.pageX,r.pageY)),this._movePrev.copy(this._moveCurr);break;case 2:this.state=Qt.TOUCH_ZOOM_PAN;for(let t=0;t<this._pointers.length;t++)if(this._pointers[t].pointerId!==r.pointerId){const e=this._pointerPositions[this._pointers[t].pointerId];this._moveCurr.copy(this._getMouseOnCircle(e.x,e.y)),this._movePrev.copy(this._moveCurr);break}break}this.dispatchEvent(ha)}const St={UP:16777215,DOWN:16766208,FRONT:39752,BACK:18093,RIGHT:11997748,LEFT:16734208,INTERNAL:1579552},en=class en{constructor(t=3){K(this,"size");K(this,"group");K(this,"cubies",[]);K(this,"cubieSize",1);K(this,"gap",.02);K(this,"currentFocusMode","all");K(this,"isFreePlayMode",!1);K(this,"hideTrajectory",!1);K(this,"activeTargets",[]);K(this,"activeMoveFace",null);K(this,"isTargetCompleted",!1);K(this,"isRotating",!1);K(this,"lockedSourceCubie",null);K(this,"lockedSourceMatIndex",-1);K(this,"lockedAnchorItems",[]);K(this,"startPosInfo",null);K(this,"startGhostGroup");K(this,"startGhostFrame");K(this,"trajectoryLine");K(this,"targetIndicatorGroup");K(this,"pointerArrow");K(this,"pointerFrame");K(this,"highlightedCubies",[]);K(this,"hoveredCubie",null);K(this,"hoveredMaterialIndex",-1);this.size=t,this.group=new Rn,this.group.name="RubiksCubeGroup",this.targetIndicatorGroup=new Rn,this.targetIndicatorGroup.name="TargetIndicatorGroup",this.targetIndicatorGroup.visible=!1,this.pointerArrow=new Rn,this.pointerArrow.name="PointerArrow";const e=new aa(.22,.42,20);e.translate(0,.21,0);const n=new fn({color:16498468,transparent:!0,opacity:1}),i=new we(e,n),s=new hs(.085,.085,.46,16);s.translate(0,-.23,0);const a=new fn({color:16096779,transparent:!0,opacity:1}),o=new we(s,a);this.pointerArrow.add(i),this.pointerArrow.add(o),this.targetIndicatorGroup.add(this.pointerArrow);const l=.48,u=new Float32Array([-l,-l,0,l,-l,0,l,-l,0,l,l,0,l,l,0,-l,l,0,-l,l,0,-l,-l,0]),f=new Le;f.setAttribute("position",new $e(u,3));const h=new Be({color:16498468,linewidth:3});this.pointerFrame=new Ws(f,h),this.targetIndicatorGroup.add(this.pointerFrame),this.startGhostGroup=new Rn,this.startGhostGroup.name="StartGhostGroup",this.startGhostGroup.visible=!1;const c=.49,d=new Float32Array([-c,-c,0,c,-c,0,c,-c,0,c,c,0,c,c,0,-c,c,0,-c,c,0,-c,-c,0,-c,-c,0,-c+.16,-c+.16,0,c,-c,0,c-.16,-c+.16,0,c,c,0,c-.16,c-.16,0,-c,c,0,-c+.16,c-.16,0]),p=new Le;p.setAttribute("position",new $e(d,3));const v=new Be({color:61695,transparent:!0,opacity:.95,linewidth:3});this.startGhostFrame=new Ws(p,v),this.startGhostGroup.add(this.startGhostFrame);const m=new la(.08,.2,24),g=new fn({color:61695,transparent:!0,opacity:.95,side:sn}),x=new we(m,g);this.startGhostGroup.add(x),this.group.add(this.startGhostGroup);const _=new Le,y=new fn({color:61695,transparent:!0,opacity:1});this.trajectoryLine=new we(_,y),this.trajectoryLine.name="TrajectoryTube",this.trajectoryLine.visible=!1,this.group.add(this.trajectoryLine),this.buildCube()}buildCube(){this.dispose();const t=this.size,e=(t-1)/2,n=this.cubieSize+this.gap,i=new Ii(this.cubieSize,this.cubieSize,this.cubieSize),s=new ng(i);for(let a=0;a<t;a++)for(let o=0;o<t;o++)for(let l=0;l<t;l++){const u=a===0||a===t-1,f=o===0||o===t-1,h=l===0||l===t-1;if(!u&&!f&&!h)continue;const c=[this.createStickerMaterial(a===t-1?St.RIGHT:St.INTERNAL),this.createStickerMaterial(a===0?St.LEFT:St.INTERNAL),this.createStickerMaterial(o===t-1?St.UP:St.INTERNAL),this.createStickerMaterial(o===0?St.DOWN:St.INTERNAL),this.createStickerMaterial(l===t-1?St.FRONT:St.INTERNAL),this.createStickerMaterial(l===0?St.BACK:St.INTERNAL)],d=new we(i,c);d.castShadow=!0,d.receiveShadow=!0;const p=new Be({color:1120295,linewidth:2}),v=new Ws(s,p);d.add(v);const m=(a-e)*n,g=(o-e)*n,x=(l-e)*n;d.position.set(m,g,x),d.userData={gridX:a,gridY:o,gridZ:l,isCubie:!0,edgeLine:v},this.cubies.push(d),this.group.add(d)}this.applyFocusMode(this.currentFocusMode)}createStickerMaterial(t){const e=new ig({color:t,roughness:.25,metalness:.1,emissive:new qt(0),emissiveIntensity:0});return e.userData={originalColor:t},e}applyFocusMode(t){var s,a;this.currentFocusMode=t;const e=this.size,n=(e-1)/2,i=this.cubieSize+this.gap;for(const o of this.cubies){const l=Math.round(o.position.x/i+n),u=Math.round(o.position.y/i+n),f=Math.round(o.position.z/i+n);let h=!0;switch(t){case"all":h=!0;break;case"daisy":const p=u===e-1&&l===1&&f===1,v=u===e-1&&(l===1&&f!==1||f===1&&l!==1);h=p||v;break;case"cross":const m=u===0&&(l===1&&f!==1||f===1&&l!==1||l===1&&f===1),g=u===e-1&&(l===1&&f!==1||f===1&&l!==1||l===1&&f===1);h=m||g;break;case"first_layer":h=u===0;break;case"second_layer":h=u===0||u===1;break;case"oll":h=u===e-1;break;case"pll":h=e===2?!0:u===e-1;break;case"centers":if(e===4){const x=l===1||l===2,_=u===1||u===2,y=f===1||f===2;h=x&&_||_&&y||x&&y}else h=!0;break;case"edges":e===4?h=(l===0||l===3?1:0)+(u===0||u===3?1:0)+(f===0||f===3?1:0)===2:h=!0;break;case"parity":h=u===e-1&&(f===e-1||f===0);break}const c=h&&t!=="all";if(Array.isArray(o.material))for(const p of o.material){const v=((s=p.userData)==null?void 0:s.originalColor)??p.color.getHex();if(v!==St.INTERNAL)if(p.color.setHex(v),c){const m=v===16777215?14742270:v;p.emissive.setHex(m),p.emissiveIntensity=.65,p.userData.isFocused=!0}else p.emissive.setHex(0),p.emissiveIntensity=0,p.userData.isFocused=!1}const d=(a=o.userData)==null?void 0:a.edgeLine;d&&d.material instanceof Be&&(c?d.material.color.setHex(3718648):d.material.color.setHex(1120295))}}setTargetStickers(t,e=null,n=!1,i=!1){if(this.activeTargets=t,this.activeMoveFace=e,this.isTargetCompleted=n,t.length===0&&!e&&!n){this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1,this.lockedAnchorItems=[],this.startPosInfo=null,this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1),this.targetIndicatorGroup&&(this.targetIndicatorGroup.parent&&this.targetIndicatorGroup.parent.remove(this.targetIndicatorGroup),this.targetIndicatorGroup.visible=!1),this.restoreOriginalColors(),this.applyFocusMode(this.currentFocusMode);return}t.length>0&&(i||!this.lockedSourceCubie||!this.cubies.includes(this.lockedSourceCubie)||this.lockedSourceMatIndex===-1)&&this.lockSourceTarget(t)}findCubieAndMatIndex(t){var s,a;const e=this.size,n=this.cubieSize+this.gap,i=(e-1)/2;for(const o of this.cubies){const l=Math.round(o.position.x/n+i),u=Math.round(o.position.y/n+i),f=Math.round(o.position.z/n+i);if(l===t.x&&u===t.y&&f===t.z){let h=-1;if(Array.isArray(o.material)){if(t.face)for(let c=0;c<o.material.length;c++){const p=(s=o.material[c].userData)==null?void 0:s.originalColor;if(!p||p===St.INTERNAL)continue;const v=en.LOCAL_NORMALS[c].clone().applyQuaternion(o.quaternion).normalize();if(this.getFaceFromNormal(v)===t.face){h=c;break}}if(h===-1){let c=-1;for(let d=0;d<o.material.length;d++){const v=(a=o.material[d].userData)==null?void 0:a.originalColor;if(!(!v||v===St.INTERNAL)&&(c===-1&&(c=d),v===St.DOWN)){h=d;break}}h===-1&&(h=c)}}return{cubie:o,matIndex:h}}}return null}lockSourceTarget(t){const e=t.find(s=>(s.role||"source")==="source")||t[0];if(!e){this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1,this.lockedAnchorItems=[];return}const n=this.findCubieAndMatIndex(e);if(n){if(this.lockedSourceCubie=n.cubie,this.lockedSourceMatIndex=n.matIndex,this.lockedSourceMatIndex>=0){const s=en.LOCAL_NORMALS[this.lockedSourceMatIndex],a=s.clone().applyQuaternion(n.cubie.quaternion).normalize(),l=s.clone().multiplyScalar(this.cubieSize*.5).clone().applyQuaternion(n.cubie.quaternion).add(n.cubie.position);this.startPosInfo={worldPos:l,worldNormal:a}}}else this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1;this.lockedAnchorItems=[];const i=t.filter(s=>s.role==="anchor");for(const s of i){const a=this.findCubieAndMatIndex(s);a&&a.matIndex>=0&&this.lockedAnchorItems.push(a)}}getFaceFromNormal(t){return t.y>.5?"U":t.y<-.5?"D":t.z>.5?"F":t.z<-.5?"B":t.x>.5?"R":t.x<-.5?"L":null}setArrowPointingAtFace(t){const e=t.clone().negate().normalize();e.y<-.999?this.pointerArrow.quaternion.setFromAxisAngle(new R(0,0,1),Math.PI):e.y>.999?this.pointerArrow.quaternion.identity():this.pointerArrow.quaternion.setFromUnitVectors(new R(0,1,0),e)}getMoveTangentDirection(t,e,n){const i=t.includes("'"),s=t.replace(/[^A-Za-z]/g,"").replace(/w$/i,"").toUpperCase(),a=new R;switch(s){case"R":a.set(i?1:-1,0,0);break;case"L":a.set(i?-1:1,0,0);break;case"U":a.set(0,i?1:-1,0);break;case"D":a.set(0,i?-1:1,0);break;case"F":a.set(0,0,i?1:-1);break;case"B":a.set(0,0,i?-1:1);break;default:return new R(0,1,0)}const o=n?e.clone().add(n.clone().multiplyScalar(.5)):e,l=new R().crossVectors(a,o);if(n&&l.projectOnPlane(n),l.lengthSq()<.001){const u=new R().crossVectors(a,new R(0,0,1));return n&&u.projectOnPlane(n),u.lengthSq()>.001?u.normalize():new R(0,1,0)}return l.normalize()}isCubieInActiveMoveLayer(t,e,n){if(!this.activeMoveFace||this.isTargetCompleted)return!1;const i=this.size,s=this.activeMoveFace.replace(/2'?$/,"").replace(/'$/,"");if(s.startsWith("2")&&i===4){const l=s.slice(1,2).toUpperCase();if(l==="R")return t===i-2;if(l==="L")return t===1;if(l==="U")return e===i-2;if(l==="D")return e===1;if(l==="F")return n===i-2;if(l==="B")return n===1}const a=s.endsWith("w")||/^[rludfb]$/.test(s),o=s.replace(/w$/i,"").toUpperCase();if(a&&i>=3){if(o==="R")return t===i-1||t===i-2;if(o==="L")return t===0||t===1;if(o==="U")return e===i-1||e===i-2;if(o==="D")return e===0||e===1;if(o==="F")return n===i-1||n===i-2;if(o==="B")return n===0||n===1}return o==="R"?t===i-1:o==="L"?t===0:o==="U"?e===i-1:o==="D"?e===0:o==="F"?n===i-1:o==="B"?n===0:!1}getCameraVisibleMatIndex(t,e){var o;if(!Array.isArray(t.material)||e<0)return e;const i=en.LOCAL_NORMALS[e].clone().applyQuaternion(t.quaternion).normalize(),s=this.getFaceFromNormal(i);if(s==="U"||s==="F"||s==="R")return e;const a=["F","U","R"];for(const l of a)for(let u=0;u<t.material.length;u++){const h=(o=t.material[u].userData)==null?void 0:o.originalColor;if(!h||h===St.INTERNAL)continue;const c=en.LOCAL_NORMALS[u].clone().applyQuaternion(t.quaternion).normalize();if(this.getFaceFromNormal(c)===l)return u}return e}clearAllTargetEffects(){this.activeTargets=[],this.activeMoveFace=null,this.isTargetCompleted=!1,this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1,this.lockedAnchorItems=[],this.startPosInfo=null,this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1),this.targetIndicatorGroup&&(this.targetIndicatorGroup.parent&&this.targetIndicatorGroup.parent.remove(this.targetIndicatorGroup),this.targetIndicatorGroup.visible=!1),this.restoreOriginalColors(),this.applyFocusMode("all")}clearTrajectory(){this.trajectoryLine&&(this.trajectoryLine.visible=!1)}updatePulseAnimation(t){var u,f,h,c,d,p;if(this.isFreePlayMode){((u=this.targetIndicatorGroup)!=null&&u.visible||this.lockedSourceCubie)&&this.clearAllTargetEffects();return}if(this.isRotating){this.trajectoryLine&&(this.trajectoryLine.visible=!1);return}if(this.activeTargets.length===0&&!this.activeMoveFace&&!this.isTargetCompleted){this.targetIndicatorGroup.visible&&(this.targetIndicatorGroup.visible=!1,this.restoreOriginalColors());return}const e=this.size,n=this.cubieSize+this.gap,i=(e-1)/2,s=.5+.5*Math.sin(t*.007),a=.5+.5*Math.sin(t*.015);let o=null;const l=this.isTargetCompleted?[]:this.activeTargets.filter(v=>v.role==="destination");for(const v of this.cubies){const m=Math.round(v.position.x/n+i),g=Math.round(v.position.y/n+i),x=Math.round(v.position.z/n+i),_=v===this.lockedSourceCubie,y=this.lockedAnchorItems.filter(C=>C.cubie===v),w=l.find(C=>C.x===m&&C.y===g&&C.z===x),T=this.isCubieInActiveMoveLayer(m,g,x),b=(f=v.userData)==null?void 0:f.edgeLine;if(_){const L=this.isTargetCompleted||!this.activeMoveFace||!T?this.getCameraVisibleMatIndex(v,this.lockedSourceMatIndex):this.lockedSourceMatIndex;if(b&&b.material instanceof Be&&b.material.color.setHex(this.isTargetCompleted?65437:s>.5?16498468:16096779),Array.isArray(v.material))for(let M=0;M<v.material.length;M++){const E=v.material[M],D=(h=E.userData)==null?void 0:h.originalColor;if(!(!D||D===St.INTERNAL))if(M===this.lockedSourceMatIndex||M===L){if(E.color.setHex(D),E.emissive.setHex(16777215),E.emissiveIntensity=1.2+.8*s+.2*a,M===L){const B=en.LOCAL_NORMALS[M],V=B.clone().applyQuaternion(v.quaternion).normalize();o={cubie:v,worldNormal:V,localNormal:B,inMoveLayer:T}}}else E.color.setHex(D).multiplyScalar(.6),E.emissive.setHex(0),E.emissiveIntensity=0}}else if(y.length>0){if(b&&b.material instanceof Be&&b.material.color.setHex(this.isTargetCompleted?65437:3718648),Array.isArray(v.material))for(let C=0;C<v.material.length;C++){const L=v.material[C],M=(c=L.userData)==null?void 0:c.originalColor;if(!M||M===St.INTERNAL)continue;if(y.some(D=>D.matIndex===C)){L.color.setHex(M);const D=M===16777215?14742270:M;L.emissive.setHex(D),L.emissiveIntensity=this.isTargetCompleted?.8+.3*s:.55+.25*s}else L.color.setHex(M).multiplyScalar(.5),L.emissive.setHex(0),L.emissiveIntensity=0}}else if(w){if(b&&b.material instanceof Be&&b.material.color.setHex(3718648),Array.isArray(v.material))for(let C=0;C<v.material.length;C++){const L=v.material[C],M=(d=L.userData)==null?void 0:d.originalColor;if(!M||M===St.INTERNAL)continue;const D=en.LOCAL_NORMALS[C].clone().applyQuaternion(v.quaternion).normalize(),B=this.getFaceFromNormal(D);!w.face||w.face===B?(L.color.setHex(M),L.emissive.setHex(959977),L.emissiveIntensity=.5+.4*s):(L.color.setHex(M).multiplyScalar(.35),L.emissive.setHex(0),L.emissiveIntensity=0)}}else if(b&&b.material instanceof Be&&b.material.color.setHex(T?165063:1976635),Array.isArray(v.material))for(const C of v.material){const L=(p=C.userData)==null?void 0:p.originalColor;!L||L===St.INTERNAL||(C.color.setHex(L).multiplyScalar(T?.42:.28),C.emissive.setHex(0),C.emissiveIntensity=0)}}if(o){this.targetIndicatorGroup.visible=!0;const{cubie:v,worldNormal:m,localNormal:g,inMoveLayer:x}=o;this.targetIndicatorGroup.parent!==v&&v.add(this.targetIndicatorGroup);const _=g.clone().multiplyScalar(this.cubieSize*.5),y=_.clone().add(g.clone().multiplyScalar(.015));this.pointerFrame.position.copy(y),g.z<-.999?this.pointerFrame.quaternion.setFromAxisAngle(new R(0,1,0),Math.PI):this.pointerFrame.quaternion.setFromUnitVectors(new R(0,0,1),g);const w=1+.08*s;if(this.pointerFrame.scale.set(w,w,1),this.isTargetCompleted||!this.activeMoveFace||!x){const L=.54+.2*Math.abs(Math.sin(t*.01)),M=_.clone().add(g.clone().multiplyScalar(L));this.pointerArrow.position.copy(M),this.pointerArrow.scale.set(1.18,1.18,1.18),this.setArrowPointingAtFace(g);const E=this.isTargetCompleted?65437:3718648;this.pointerArrow.traverse(D=>{D instanceof we&&D.material instanceof fn&&(D.material.opacity=1,D.material.color.setHex(E))}),this.pointerFrame.material instanceof Be&&this.pointerFrame.material.color.setHex(E)}else{this.pointerArrow.scale.set(1,1,1);let C=new R(0,1,0);this.activeMoveFace&&(C=this.getMoveTangentDirection(this.activeMoveFace,v.position,m));const L=C.clone().applyQuaternion(v.quaternion.clone().invert()).normalize(),M=850,E=t%M/M,B=(1-Math.pow(1-E,2.5)-.35)*.42;let V=1;E>.8?V=1-(E-.8)/.2:E<.15&&(V=E/.15),this.pointerArrow.traverse(W=>{W instanceof we&&W.material instanceof fn&&(W.material.opacity=V,W.material.color.setHex(16498468))}),this.pointerFrame.material instanceof Be&&this.pointerFrame.material.color.setHex(16498468);const $=_.clone().add(g.clone().multiplyScalar(.32)).add(L.clone().multiplyScalar(B));this.pointerArrow.position.copy($),L.y<-.999?this.pointerArrow.quaternion.setFromAxisAngle(new R(0,0,1),Math.PI):L.y>.999?this.pointerArrow.quaternion.identity():this.pointerArrow.quaternion.setFromUnitVectors(new R(0,1,0),L)}const b=_.clone().applyQuaternion(v.quaternion).add(v.position);if(this.startPosInfo&&!this.hideTrajectory)if(this.startPosInfo.worldPos.distanceTo(b)>.15){this.startGhostGroup.visible=!0,this.startGhostGroup.position.copy(this.startPosInfo.worldPos.clone().add(this.startPosInfo.worldNormal.clone().multiplyScalar(.02))),this.startPosInfo.worldNormal.z<-.999?this.startGhostGroup.quaternion.setFromAxisAngle(new R(0,1,0),Math.PI):this.startGhostGroup.quaternion.setFromUnitVectors(new R(0,0,1),this.startPosInfo.worldNormal),this.startGhostFrame.material instanceof Be&&(this.startGhostFrame.material.opacity=.85+.15*s,this.startGhostFrame.material.color.setHex(this.isTargetCompleted?65437:61695));const L=this.createSafeTrajectoryCurve(this.startPosInfo.worldPos,this.startPosInfo.worldNormal,b,m);this.trajectoryLine.geometry.dispose(),this.trajectoryLine.geometry=new ca(L,56,.068,12,!1),this.trajectoryLine.visible=!0,this.trajectoryLine.material instanceof fn&&(this.trajectoryLine.material.color.setHex(this.isTargetCompleted?65437:61695),this.trajectoryLine.material.opacity=1)}else this.startGhostGroup.visible=!1,this.trajectoryLine.visible=!1;else this.startGhostGroup.visible=!1,this.trajectoryLine.visible=!1}else this.targetIndicatorGroup.parent&&this.targetIndicatorGroup.parent.remove(this.targetIndicatorGroup),this.targetIndicatorGroup.visible=!1,this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1)}createSafeTrajectoryCurve(t,e,n,i){const s=this.size*(this.cubieSize+this.gap)*.5,a=s+.95,o=t.clone().add(e.clone().multiplyScalar(.06)),l=n.clone().add(i.clone().multiplyScalar(.06)),u=t.clone().add(e.clone().multiplyScalar(.68)),f=n.clone().add(i.clone().multiplyScalar(.68)),h=o.distanceTo(l),c=e.dot(i),d=(_,y,w)=>{Math.abs(y.x)>.5&&(_.x=Math.sign(y.x)*w),Math.abs(y.y)>.5&&(_.y=Math.sign(y.y)*w),Math.abs(y.z)>.5&&(_.z=Math.sign(y.z)*w)};let p;if(c>.75){const _=o.clone().add(l).multiplyScalar(.5),y=Math.max(.95,h*.62),w=o.clone().lerp(_,.5).add(e.clone().multiplyScalar(y*.78)),T=_.clone().add(e.clone().multiplyScalar(y)),b=_.clone().lerp(l,.5).add(i.clone().multiplyScalar(y*.78));p=[o,w,T,b,l]}else if(c<-.5){const y=o.clone().add(l).multiplyScalar(.5).clone();Math.abs(e.x)>.5&&(y.x=0),Math.abs(e.y)>.5&&(y.y=0),Math.abs(e.z)>.5&&(y.z=0);const w=new R;if(y.lengthSq()>.05){const L=Math.abs(y.x),M=Math.abs(y.y),E=Math.abs(y.z);M>=L&&M>=E?w.set(0,Math.sign(y.y)||1,0):E>=L&&E>=M?w.set(0,0,Math.sign(y.z)||1):w.set(Math.sign(y.x)||1,0,0)}else Math.abs(e.y)<.5?w.set(0,1,0):w.set(0,0,1);const T=o.clone().lerp(l,.25);d(T,e,a+.1),d(T,w,a+.1);const b=o.clone().lerp(l,.5);d(b,w,a+.28);const C=o.clone().lerp(l,.75);d(C,i,a+.1),d(C,w,a+.1),p=[o,u,T,b,C,f,l]}else{const _=o.clone().lerp(l,.5);d(_,e,a+.15),d(_,i,a+.15);const y=u.clone().lerp(_,.5);d(y,e,a);const w=_.clone().lerp(f,.5);d(w,i,a),p=[o,u,y,_,w,f,l]}const m=new Wo(p,!1,"centripetal",.5).getPoints(32),g=s+.58,x=e.clone().add(i);for(let _=3;_<m.length-3;_++){const y=m[_];if(Math.abs(y.x)<g&&Math.abs(y.y)<g&&Math.abs(y.z)<g){const w=Math.abs(y.x)+Math.abs(x.x)*.6,T=Math.abs(y.y)+Math.abs(x.y)*.6,b=Math.abs(y.z)+Math.abs(x.z)*.6;T>=w&&T>=b?y.y=(Math.sign(x.y)||Math.sign(y.y)||1)*g:b>=w&&b>=T?y.z=(Math.sign(x.z)||Math.sign(y.z)||1)*g:y.x=(Math.sign(x.x)||Math.sign(y.x)||1)*g}}return new Wo(m,!1,"centripetal",.5)}restoreOriginalColors(){var t,e;for(const n of this.cubies){if(Array.isArray(n.material))for(const s of n.material){const a=(t=s.userData)==null?void 0:t.originalColor;!a||a===St.INTERNAL||(s.color.setHex(a),s.emissive.setHex(0),s.emissiveIntensity=0)}const i=(e=n.userData)==null?void 0:e.edgeLine;i&&i.material instanceof Be&&i.material.color.setHex(1120295)}}highlightSticker(t,e){var n;if(!(this.hoveredCubie===t&&this.hoveredMaterialIndex===e)&&(this.clearStickerHighlight(),Array.isArray(t.material)&&t.material[e])){const i=t.material[e];if(((n=i.userData)==null?void 0:n.originalColor)===St.INTERNAL||i.color.getHex()===St.INTERNAL)return;i.emissive.copy(i.color).lerp(new qt(16777215),.3),i.emissiveIntensity=.85,this.hoveredCubie=t,this.hoveredMaterialIndex=e}}clearStickerHighlight(){var t,e;if(this.hoveredCubie&&this.hoveredMaterialIndex>=0){if(Array.isArray(this.hoveredCubie.material)){const n=this.hoveredCubie.material[this.hoveredMaterialIndex];if(n){const i=((t=n.userData)==null?void 0:t.originalColor)??n.color.getHex();if((e=n.userData)!=null&&e.isFocused){const s=i===16777215?14742270:i;n.emissive.setHex(s),n.emissiveIntensity=.65}else n.emissive.setHex(0),n.emissiveIntensity=0}}this.hoveredCubie=null,this.hoveredMaterialIndex=-1}}highlightLayer(t,e){this.clearHighlight();const i=(this.size-1)/2,s=this.cubieSize+this.gap,a=e.map(l=>(l-i)*s),o=s*.45;for(const l of this.cubies){const u=l.position[t];if(a.some(h=>Math.abs(u-h)<o)&&(this.highlightedCubies.push(l),Array.isArray(l.material)))for(const h of l.material)h.emissive.setHex(3718648),h.emissiveIntensity=.65}}clearHighlight(){var t,e;for(const n of this.highlightedCubies)if(Array.isArray(n.material))for(const i of n.material){const s=((t=i.userData)==null?void 0:t.originalColor)??i.color.getHex();if((e=i.userData)!=null&&e.isFocused){const a=s===16777215?14742270:s;i.emissive.setHex(a),i.emissiveIntensity=.65}else i.emissive.setHex(0),i.emissiveIntensity=0}this.highlightedCubies=[]}setSize(t){this.size!==t&&(this.size=t,this.buildCube())}applyStickerFaces(t){var o;this.buildCube();const e=this.size,n=this.cubieSize+this.gap,i=(e-1)/2,s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],a=l=>{switch(l){case"U":return St.UP;case"D":return St.DOWN;case"F":return St.FRONT;case"B":return St.BACK;case"R":return St.RIGHT;case"L":return St.LEFT;default:return St.UP}};for(const l of this.cubies){const u=Math.round(l.position.x/n+i),f=Math.round(l.position.y/n+i),h=Math.round(l.position.z/n+i);if(Array.isArray(l.material))for(let c=0;c<l.material.length;c++){const d=l.material[c],p=(o=d.userData)==null?void 0:o.originalColor;if(!p||p===St.INTERNAL)continue;const v=s[c].clone().applyQuaternion(l.quaternion).normalize();v.x=Math.round(v.x),v.y=Math.round(v.y),v.z=Math.round(v.z);let m=null,g=0,x=0;if(v.y>.5?(m="U",g=h,x=u):v.y<-.5?(m="D",g=e-1-h,x=u):v.z>.5?(m="F",g=e-1-f,x=u):v.z<-.5?(m="B",g=e-1-f,x=e-1-u):v.x>.5?(m="R",g=e-1-f,x=e-1-h):v.x<-.5&&(m="L",g=e-1-f,x=h),m&&t[m]&&t[m][g]&&t[m][g][x]){const _=t[m][g][x],y=a(_);d.color.setHex(y),d.userData.originalColor=y}}}}cloneWithStickers(){var e;const t=new en(this.size);for(let n=0;n<this.cubies.length&&n<t.cubies.length;n++){const i=this.cubies[n],s=t.cubies[n];if(s.position.copy(i.position),s.quaternion.copy(i.quaternion),s.updateMatrixWorld(!0),Array.isArray(i.material)&&Array.isArray(s.material))for(let a=0;a<i.material.length&&a<s.material.length;a++){const o=i.material[a],l=s.material[a],u=(e=o.userData)==null?void 0:e.originalColor;u!==void 0&&(l.color.setHex(u),l.userData.originalColor=u)}}return t}dispose(){this.clearStickerHighlight(),this.clearHighlight(),this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1);for(const t of this.cubies)Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose(),t.geometry.dispose(),this.group.remove(t);this.cubies=[]}};K(en,"LOCAL_NORMALS",[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)]);let or=en;class wg{constructor(){K(this,"ctx",null);K(this,"enabled",!0)}initContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t}this.ctx.state==="suspended"&&this.ctx.resume()}playTurnStart(){if(this.enabled&&(this.initContext(),!!this.ctx))try{const t=this.ctx.currentTime,e=this.ctx.sampleRate*.08,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let l=0;l<e;l++)i[l]=Math.random()*2-1;const s=this.ctx.createBufferSource();s.buffer=n;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400,t),a.Q.setValueAtTime(3,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.08,t),o.gain.exponentialRampToValueAtTime(.001,t+.08),s.connect(a),a.connect(o),o.connect(this.ctx.destination),s.start(t),s.stop(t+.08)}catch{}}playSnap(){if(this.enabled&&(this.initContext(),!!this.ctx))try{const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(650,t),e.frequency.exponentialRampToValueAtTime(160,t+.04),n.gain.setValueAtTime(.25,t),n.gain.exponentialRampToValueAtTime(.001,t+.04),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.04);const i=this.ctx.sampleRate*.03,s=this.ctx.createBuffer(1,i,this.ctx.sampleRate),a=s.getChannelData(0);for(let f=0;f<i;f++)a[f]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=s;const l=this.ctx.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(2500,t);const u=this.ctx.createGain();u.gain.setValueAtTime(.12,t),u.gain.exponentialRampToValueAtTime(.001,t+.03),o.connect(l),l.connect(u),u.connect(this.ctx.destination),o.start(t),o.stop(t+.03)}catch{}}playCompleteFanfare(){if(this.enabled&&(this.initContext(),!!this.ctx))try{const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,i)=>{const s=t+i*.12,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(n,s),o.gain.setValueAtTime(.2,s),o.gain.exponentialRampToValueAtTime(.001,s+.35),a.connect(o),o.connect(this.ctx.destination),a.start(s),a.stop(s+.35)})}catch{}}}class ar{static parseAlgorithm(t,e){const n=t.replace(/[()[\]]/g," ").trim().split(/\s+/).filter(s=>s.length>0),i=[];for(const s of n){const a=this.parseToken(s,e);i.push(...a)}return i}static parseToken(t,e){if(/^[xyz][2']?$/i.test(t))return[];const n=/2'?$/.test(t),i=t.endsWith("'"),s=t.replace(/2?'?$/,""),a=this.createSingleMove(s,i,e,t);return a?(n&&(a.turns=2),[a]):[]}static createSingleMove(t,e,n,i){const s=n;if(s===3){if(t==="M")return{axis:"x",layerIndices:[1],direction:e?-1:1,name:i};if(t==="E")return{axis:"y",layerIndices:[1],direction:e?-1:1,name:i};if(t==="S")return{axis:"z",layerIndices:[1],direction:e?1:-1,name:i}}const a=t.endsWith("w")||/^[rludfb]$/.test(t),o=t.replace("w","").toUpperCase();if(a&&s>=3)switch(o){case"U":return{axis:"y",layerIndices:[s-1,s-2],direction:e?1:-1,name:i};case"D":return{axis:"y",layerIndices:[0,1],direction:e?-1:1,name:i};case"R":return{axis:"x",layerIndices:[s-1,s-2],direction:e?1:-1,name:i};case"L":return{axis:"x",layerIndices:[0,1],direction:e?-1:1,name:i};case"F":return{axis:"z",layerIndices:[s-1,s-2],direction:e?1:-1,name:i};case"B":return{axis:"z",layerIndices:[0,1],direction:e?-1:1,name:i}}if(t.startsWith("2")&&s===4)switch(t.slice(1,2).toUpperCase()){case"U":return{axis:"y",layerIndices:[s-2],direction:e?1:-1,name:i};case"D":return{axis:"y",layerIndices:[1],direction:e?-1:1,name:i};case"R":return{axis:"x",layerIndices:[s-2],direction:e?1:-1,name:i};case"L":return{axis:"x",layerIndices:[1],direction:e?-1:1,name:i};case"F":return{axis:"z",layerIndices:[s-2],direction:e?1:-1,name:i};case"B":return{axis:"z",layerIndices:[1],direction:e?-1:1,name:i}}switch(t.toUpperCase()){case"U":return{axis:"y",layerIndices:[s-1],direction:e?1:-1,name:i};case"D":return{axis:"y",layerIndices:[0],direction:e?-1:1,name:i};case"R":return{axis:"x",layerIndices:[s-1],direction:e?1:-1,name:i};case"L":return{axis:"x",layerIndices:[0],direction:e?-1:1,name:i};case"F":return{axis:"z",layerIndices:[s-1],direction:e?1:-1,name:i};case"B":return{axis:"z",layerIndices:[0],direction:e?-1:1,name:i};default:return null}}static getInverseMove(t){let e=t.name;return t.name.endsWith("'")?e=t.name.slice(0,-1):t.name.endsWith("2")?e=t.name:e=`${t.name}'`,{axis:t.axis,layerIndices:[...t.layerIndices],direction:t.direction===1?-1:1,name:e,turns:t.turns||1}}}class lr{constructor(){K(this,"history",[])}recordMove(t){t&&this.history.push(t)}clear(){this.history=[]}getHistory(){return[...this.history]}static invertMove(t){return t.endsWith("'")?t.slice(0,-1):t.endsWith("2")?t:t+"'"}static parseMove(t){let e=t,n=1;return t.endsWith("'")?(e=t.slice(0,-1),n=3):t.endsWith("2")&&(e=t.slice(0,-1),n=2),{base:e,amount:n}}static formatMove(t,e){const n=e%4;return n===0?null:n===1?t:n===2?t+"2":n===3?t+"'":null}static optimizeMoves(t){if(t.length===0)return[];let e=[...t],n=!0;for(;n;){n=!1;const i=[];for(let s=0;s<e.length;s++){if(s<e.length-1){const a=this.parseMove(e[s]),o=this.parseMove(e[s+1]);if(a.base===o.base){const l=this.formatMove(a.base,a.amount+o.amount);l&&i.push(l),s++,n=!0;continue}}i.push(e[s])}e=i}return e}getOptimizedSolution(){if(this.history.length===0)return[];const t=this.history.slice().reverse().map(e=>lr.invertMove(e));return lr.optimizeMoves(t)}}class dn{constructor(t){K(this,"cube");K(this,"pivot");K(this,"sound");K(this,"tracker",new lr);K(this,"isTracking",!0);K(this,"isRotating",!1);K(this,"queue",[]);K(this,"animationDuration",420);K(this,"recoilAngle",.045);K(this,"originalGroupRotation",new Qe);K(this,"onMoveStart");K(this,"onMoveComplete");this.cube=t,this.pivot=new ve,this.pivot.name="RotationPivot",this.cube.group.add(this.pivot),this.sound=new wg}applyMove(t){return new Promise(e=>{if(this.isRotating){this.queue.push({move:t,resolve:e});return}this.executeMove(t,e)})}applyMoveInstant(t){const n=(this.cube.size-1)/2,i=this.cube.cubieSize+this.cube.gap,s=t.layerIndices.map(f=>(f-n)*i),a=[],o=i*.45;for(const f of this.cube.cubies){const h=f.position[t.axis];s.some(c=>Math.abs(h-c)<o)&&a.push(f)}this.pivot.rotation.set(0,0,0),this.pivot.position.set(0,0,0),this.pivot.quaternion.identity();for(const f of a)this.pivot.attach(f);const l=t.turns||1,u=Math.PI/2*t.direction*l;this.pivot.rotation[t.axis]=u,this.pivot.updateMatrixWorld(!0),this.finishMove(a)}executeMove(t,e){this.isRotating=!0,this.onMoveStart&&this.onMoveStart(t),this.sound.playTurnStart();const i=(this.cube.size-1)/2,s=this.cube.cubieSize+this.cube.gap,a=t.layerIndices.map(v=>(v-i)*s),o=[],l=s*.45;for(const v of this.cube.cubies){const m=v.position[t.axis];a.some(x=>Math.abs(m-x)<l)&&o.push(v)}this.pivot.rotation.set(0,0,0),this.pivot.position.set(0,0,0),this.pivot.quaternion.identity();for(const v of o)this.pivot.attach(v);this.cube.isRotating=!0;const u=t.turns||1,f=Math.PI/2*t.direction*u,h=this.animationDuration*(u===2?1.35:1),c=performance.now();this.originalGroupRotation.copy(this.cube.group.rotation);const d=-t.direction*this.recoilAngle,p=v=>{const m=v-c,g=Math.min(m/h,1),x=1-Math.pow(1-g,3),_=f*x;t.axis==="x"?this.pivot.rotation.x=_:t.axis==="y"?this.pivot.rotation.y=_:t.axis==="z"&&(this.pivot.rotation.z=_);const y=Math.sin(g*Math.PI)*Math.pow(1-g,.7),w=d*y;if(t.axis==="x"?this.cube.group.rotation.x=this.originalGroupRotation.x+w:t.axis==="y"?this.cube.group.rotation.y=this.originalGroupRotation.y+w:t.axis==="z"&&(this.cube.group.rotation.z=this.originalGroupRotation.z+w),g<1)requestAnimationFrame(p);else if(t.axis==="x"?this.pivot.rotation.x=f:t.axis==="y"?this.pivot.rotation.y=f:t.axis==="z"&&(this.pivot.rotation.z=f),this.pivot.updateMatrixWorld(!0),this.cube.group.rotation.copy(this.originalGroupRotation),this.cube.group.updateMatrixWorld(!0),this.finishMove(o),this.isRotating=!1,this.sound.playSnap(),this.isTracking&&this.tracker.recordMove(t.name),this.onMoveComplete&&this.onMoveComplete(t),e&&e(),this.queue.length>0){const T=this.queue.shift();this.executeMove(T.move,T.resolve)}};requestAnimationFrame(p)}finishMove(t){const n=(this.cube.size-1)/2,i=this.cube.cubieSize+this.cube.gap;for(const s of t)this.cube.group.attach(s),s.position.x=(Math.round(s.position.x/i+n)-n)*i,s.position.y=(Math.round(s.position.y/i+n)-n)*i,s.position.z=(Math.round(s.position.z/i+n)-n)*i,this.snapQuaternion(s),s.updateMatrixWorld(!0);this.cube.group.updateMatrixWorld(!0),this.cube.isRotating=!1,this.cube.applyFocusMode(this.cube.currentFocusMode)}snapQuaternion(t){const n=new ie().makeRotationFromQuaternion(t.quaternion).elements,i=new R(n[0],n[1],n[2]),s=new R(n[4],n[5],n[6]),a=new R(n[8],n[9],n[10]),o=u=>{u.x=Math.round(u.x),u.y=Math.round(u.y),u.z=Math.round(u.z),u.normalize()};o(i),o(s),o(a);const l=new ie().makeBasis(i,s,a);t.quaternion.setFromRotationMatrix(l)}parseNotation(t){const e=ar.parseToken(t,this.cube.size);return e.length>0?e[0]:null}generateScramble(t=20){if(this.cube.size===4){const s=["U","U'","U2","D","D'","D2","R","R'","R2","L","L'","L2","F","F'","F2","B","B'","B2","Rw","Rw'","Rw2","Lw","Lw'","Lw2","Uw","Uw'","Uw2","Dw","Dw'","Dw2","Fw","Fw'","Fw2","Bw","Bw'","Bw2"],a=[];let o="";for(let l=0;l<t;l++){let u=null,f="";do f=s[Math.floor(Math.random()*s.length)],u=this.parseNotation(f);while(!u||u.axis===o);o=u.axis,a.push(f)}return a.map(l=>this.parseNotation(l)).filter(Boolean)}const e=["U","U'","D","D'","R","R'","L","L'","F","F'","B","B'"],n=[];let i="";for(let s=0;s<t;s++){let a="",o=null;do a=e[Math.floor(Math.random()*e.length)],o=this.parseNotation(a);while(!o||o.axis===i);i=o.axis,n.push(o)}return n}}class Ag{constructor(t,e,n,i,s){K(this,"domElement");K(this,"camera");K(this,"cube");K(this,"rotator");K(this,"controls");K(this,"raycaster");K(this,"mouse");K(this,"allowFaceRotation",!1);K(this,"onTargetInteracted");K(this,"isPointerDown",!1);K(this,"startPointerPos",new bt);K(this,"selectedCubie",null);K(this,"hitNormal",null);K(this,"dragThreshold",12);this.domElement=t,this.camera=e,this.cube=n,this.rotator=i,this.controls=s,this.raycaster=new ag,this.mouse=new bt,this.bindEvents()}bindEvents(){this.domElement.addEventListener("pointerdown",this.onPointerDown.bind(this),{capture:!0}),window.addEventListener("pointermove",this.onPointerMove.bind(this),{capture:!0}),window.addEventListener("pointerup",this.onPointerUp.bind(this),{capture:!0}),window.addEventListener("pointercancel",this.onPointerUp.bind(this),{capture:!0})}updateMousePos(t){const e=this.domElement.getBoundingClientRect();this.mouse.x=(t.clientX-e.left)/e.width*2-1,this.mouse.y=-((t.clientY-e.top)/e.height)*2+1,this.raycaster.setFromCamera(this.mouse,this.camera)}onPointerDown(t){if(this.rotator.isRotating){t.stopPropagation();return}if(this.updateMousePos(t),!this.allowFaceRotation){if(this.cube.targetIndicatorGroup.visible&&this.onTargetInteracted){const n=this.raycaster.intersectObjects(this.cube.targetIndicatorGroup.children,!0),i=this.raycaster.intersectObjects(this.cube.cubies,!1);let s=n.length>0;if(!s&&i.length>0){const a=i[0].object,o=this.cube.cubieSize+this.cube.gap,l=(this.cube.size-1)/2,u=Math.round(a.position.x/o+l),f=Math.round(a.position.y/o+l),h=Math.round(a.position.z/o+l);s=this.cube.activeTargets.some(c=>c.x===u&&c.y===f&&c.z===h)}if(s){this.onTargetInteracted(),this.controls.enabled=!1,t.stopPropagation(),t.stopImmediatePropagation();return}}this.controls.enabled=!0,this.isPointerDown=!1,this.selectedCubie=null;return}const e=this.raycaster.intersectObjects(this.cube.cubies,!1);if(e.length>0){const n=e[0];if(!n.face)return;this.selectedCubie=n.object;const i=new It().getNormalMatrix(this.selectedCubie.matrixWorld);this.hitNormal=n.face.normal.clone().applyMatrix3(i).normalize(),this.hitNormal.x=Math.round(this.hitNormal.x),this.hitNormal.y=Math.round(this.hitNormal.y),this.hitNormal.z=Math.round(this.hitNormal.z),this.startPointerPos.set(t.clientX,t.clientY),this.isPointerDown=!0,this.controls.enabled=!1,t.stopPropagation(),t.stopImmediatePropagation()}else this.cube.clearStickerHighlight(),this.controls.enabled=!0,this.isPointerDown=!1,this.selectedCubie=null}onPointerMove(t){if(this.updateMousePos(t),!this.allowFaceRotation){if(this.cube.targetIndicatorGroup.visible&&this.raycaster.intersectObjects(this.cube.targetIndicatorGroup.children,!0).length>0){this.domElement.style.cursor="pointer";return}this.domElement.style.cursor="grab";return}if(!this.isPointerDown){const s=this.raycaster.intersectObjects(this.cube.cubies,!1);if(s.length>0&&s[0].face){const a=s[0],o=a.face.materialIndex;this.cube.highlightSticker(a.object,o),this.domElement.style.cursor="pointer"}else this.cube.clearStickerHighlight(),this.domElement.style.cursor="grab";return}if(!this.selectedCubie||!this.hitNormal||(t.stopPropagation(),this.rotator.isRotating))return;const e=t.clientX-this.startPointerPos.x,n=t.clientY-this.startPointerPos.y;if(Math.hypot(e,n)>this.dragThreshold){this.cube.clearStickerHighlight();const s=new bt(e,n),a=this.determineAccurateMove(this.selectedCubie,this.hitNormal,s);a&&this.rotator.applyMove(a),this.resetPointerState()}}onPointerUp(t){this.isPointerDown&&t&&t.stopPropagation(),this.resetPointerState()}resetPointerState(){this.isPointerDown=!1,this.selectedCubie=null,this.hitNormal=null,this.cube.clearStickerHighlight(),this.controls.enabled=!0}determineAccurateMove(t,e,n){const i=this.cube.size,s=(i-1)/2,a=this.cube.cubieSize+this.cube.gap,o=M=>Math.max(0,Math.min(i-1,Math.round(M/a+s))),l={x:o(t.position.x),y:o(t.position.y),z:o(t.position.z)};let u,f;Math.abs(e.x)>.5?(u=new R(0,1,0),f=new R(0,0,1)):Math.abs(e.y)>.5?(u=new R(1,0,0),f=new R(0,0,1)):(u=new R(1,0,0),f=new R(0,1,0));const h=new R;t.getWorldPosition(h);const c=h.clone().project(this.camera),d=h.clone().add(u).project(this.camera),p=h.clone().add(f).project(this.camera),v=new bt(d.x-c.x,-(d.y-c.y)).normalize(),m=new bt(p.x-c.x,-(p.y-c.y)).normalize(),g=n.clone().normalize(),x=g.dot(v),_=g.dot(m);let y;Math.abs(x)>=Math.abs(_)?y=u.clone().multiplyScalar(Math.sign(x)):y=f.clone().multiplyScalar(Math.sign(_));const w=new R().crossVectors(e,y);let T,b;if(Math.abs(w.x)>.5)T="x",b=w.x>0?1:-1;else if(Math.abs(w.y)>.5)T="y",b=w.y>0?1:-1;else if(Math.abs(w.z)>.5)T="z",b=w.z>0?1:-1;else return null;const C=l[T],L=this.getWCANotation(T,C,b,i);return{axis:T,layerIndices:[C],direction:b,name:L}}getWCANotation(t,e,n,i){if(t==="x"){if(e===i-1)return n===-1?"R":"R'";if(e===0)return n===1?"L":"L'";if(i===4){if(e===2)return n===-1?"2R":"2R'";if(e===1)return n===1?"2L":"2L'"}else if(i===3&&e===1)return n===-1?"M'":"M"}else if(t==="y"){if(e===i-1)return n===-1?"U":"U'";if(e===0)return n===1?"D":"D'";if(i===4){if(e===2)return n===-1?"2U":"2U'";if(e===1)return n===1?"2D":"2D'"}else if(i===3&&e===1)return n===1?"E":"E'"}else if(t==="z"){if(e===i-1)return n===-1?"F":"F'";if(e===0)return n===1?"B":"B'";if(i===4){if(e===2)return n===-1?"2F":"2F'";if(e===1)return n===1?"2B":"2B'"}else if(i===3&&e===1)return n===-1?"S":"S'"}return`Move_${t}_${e}_${n}`}}var fc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function dc(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var pc={exports:{}};(function(r,t){(function(n,i){r.exports=i()})(fc,function(){return function(e){var n={};function i(s){if(n[s])return n[s].exports;var a=n[s]={i:s,l:!1,exports:{}};return e[s].call(a.exports,a,a.exports,i),a.l=!0,a.exports}return i.m=e,i.c=n,i.i=function(s){return s},i.d=function(s,a,o){i.o(s,a)||Object.defineProperty(s,a,{configurable:!1,enumerable:!0,get:o})},i.n=function(s){var a=s&&s.__esModule?function(){return s.default}:function(){return s};return i.d(a,"a",a),a},i.o=function(s,a){return Object.prototype.hasOwnProperty.call(s,a)},i.p="",i(i.s=33)}([function(e,n,i){var s=i(12),a=i.n(s),o=i(14),l=i(4);const u={f:"s",r:"mprime",u:"eprime",d:"e",l:"m",b:"sprime"},f=L=>{if(typeof L!="string")throw new TypeError("move must be a string");let M=L[0].toLowerCase();if(M==="f")return"front";if(M==="r")return"right";if(M==="u")return"up";if(M==="d")return"down";if(M==="l")return"left";if(M==="b")return"back"};n.a=f;const h=L=>{if(typeof L!="string")throw new TypeError("face must be a string");if(L=L.toLowerCase(),!["front","right","up","down","left","back"].includes(L))throw new Error(`${L} is not valid face`);return L[0]};n.f=h;const c=L=>(L=L.toLowerCase()[0],u[L]);n.g=c;const d=L=>{L=L.toLowerCase();for(let M of Object.keys(u)){let E=u[M];if(L===E)return M}},p=(L,M={})=>{let E=v(L);return M.upperCase&&(E=E.map(D=>D[0].toUpperCase()+D.slice(1))),M.orientation&&(E=_(E,M.orientation)),M.reverse&&(E=C(E)),typeof L=="string"?E.join(" "):E};n.d=p;const v=L=>(typeof L=="string"&&(L=L.split(" ")),L=L.filter(M=>M!==""),L.map(M=>{let E=M.toLowerCase().includes("prime"),D=M.includes("2");return M=M[0],D?M=M[0]+"2":E&&(M=M+"prime"),M}));n.h=v;const m=(L,M,E)=>{E=y(E),E=w(E,L);let D=new o.a(L),B=new o.a(M),V=T(E);b([D,B],V);let $=new l.a(a()([],D.normal(),B.normal())).getAxis(),W=l.a.getAngle(D.normal(),B.normal());if($==="x"&&W>0)return"down";if($==="x"&&W<0)return"up";if($==="y"&&W>0)return"right";if($==="y"&&W<0)return"left";if(W===0)return"front";if(W===Math.PI)return"back"};n.c=m;const g=(L,M,E)=>{E=y(E),E=w(E,L);let D=new o.a(L),B=T(E);b([D],B);let V=new o.a(M),{axis:$,angle:W}=l.a.getRotationFromNormals(D.normal(),V.normal());D.rotate($,W);let tt=B.map(j=>l.a.reverseRotation(j)).reverse();return b([D],tt),D.toString()};n.e=g;const x=(L,M,E)=>{const D=new o.a(L),B=new o.a(M),V=new o.a(E);let $=D.vector.getAxis(),[W,tt]=[B.vector.getAxis(),V.vector.getAxis()];if([W.toLowerCase(),tt.toLowerCase()].includes($.toLowerCase()))throw new Error(`moving ${D} from ${B} to ${V} is not possible.`);let j=h(L).toUpperCase(),ot=l.a.getAngle(B.normal(),V.normal());if(D.vector.getMagnitude()<0&&(ot*=-1),ot===0)return"";if(Math.abs(ot)===Math.PI)return`${j} ${j}`;if(ot<0)return`${j}`;if(ot>0)return`${j}Prime`};n.b=x;const _=(L,M)=>{M=y(M);let E=T(M);return E.reverse().map(D=>l.a.reverseRotation(D)),L.map(D=>{let B=D.toLowerCase().includes("prime"),V=D.includes("2"),$=D[0]===D[0].toLowerCase(),W=["m","e","s"].includes(D[0].toLowerCase());V&&(D=D.replace("2",""));let tt;if(W){let ot=f(d(D));tt=new o.a(ot)}else{let ot=f(D[0]);tt=new o.a(ot)}b([tt],E);let j;return W?j=c(tt.toString()):j=tt.toString()[0],$||(j=j.toUpperCase()),V&&(j=j+"2"),B&&!W&&(j+="prime"),j})};function y(L){let M={};return Object.keys(L).forEach(E=>{M[E.toLowerCase()]=L[E].toLowerCase()}),M}function w(L,M){let E=Object.keys(L);if(E.length<=1&&["front","back"].includes(E[0]))throw new Error(`Orientation object "${L}" is ambiguous. Please specify one of these faces: "up", "right", "down", "left"`);let D=L;return L={},E.forEach(B=>{["front","back"].includes(B)||(L[B]=D[B])}),L.front=M.toLowerCase(),L}function T(L){if(Object.keys(L)<=1)throw new Error(`Orientation object "${L}" is ambiguous. Please specify 2 faces.`);let M=Object.keys(L),E=M.map($=>new o.a(L[$])),D=M.map($=>new o.a($)),B=l.a.getRotationFromNormals(E[0].normal(),E[0].orientTo(D[0]).normal());E[1].rotate(B.axis,B.angle);let V=l.a.getRotationFromNormals(E[1].normal(),E[1].orientTo(D[1]).normal());if(Math.abs(V.angle)===Math.PI){let $=new o.a(M[0]).vector.getAxis();V.axis=$}return[B,V]}function b(L,M){for(let E of L)for(let D of M)E.rotate(D.axis,D.angle)}function C(L){const M=[];for(let E of L)E=E.includes("prime")?E[0]:E[0]+"prime",M.push(E);return typeof moves=="string"?M.join(" "):M}},function(e,n,i){i.d(n,"a",function(){return u});var s=i(6),a=i(2),o=i(0);const l="fffffffffrrrrrrrrruuuuuuuuudddddddddlllllllllbbbbbbbbb";class u{static Solved(){return new u(l)}static FromMoves(h){const c=u.Solved();return c.move(h),c}static Scrambled(){let h=u.Solved(),c=u.getRandomMoves(25);return h.move(c),h}static reverseMoves(h){return u.transformMoves(h,{reverse:!0})}static transformMoves(h,c={}){return i.i(o.d)(h,c)}static getRandomMoves(h=25){let c=[],d=["F","Fprime","R","Rprime","U","Uprime","D","Dprime","L","Lprime","B","Bprime"];for(;c.length<h;){for(let p=0;p<h-c.length;p++){let v=~~(Math.random()*d.length);c.push(d[v])}c=i.i(a.a)(c).split(" ")}return c.join(" ")}constructor(h){if(h.length!==9*6)throw new Error("Wrong number of colors provided");this._notationToRotation={f:{axis:"z",mag:-1},r:{axis:"x",mag:-1},u:{axis:"y",mag:-1},d:{axis:"y",mag:1},l:{axis:"x",mag:1},b:{axis:"z",mag:1},m:{axis:"x",mag:1},e:{axis:"y",mag:1},s:{axis:"z",mag:-1}},this._build(h)}getFace(h){if(typeof h!="string")throw new Error(`"face" must be a string (received: ${h})`);h=h.toLowerCase()[0];let c,d,p,v,m;if(h==="f")[c,d,p,v]=["Y","X",-1,1],m=this._cubies.filter(g=>g.getZ()===1);else if(h==="r")[c,d,p,v]=["Y","Z",-1,-1],m=this._cubies.filter(g=>g.getX()===1);else if(h==="u")[c,d,p,v]=["Z","X",1,1],m=this._cubies.filter(g=>g.getY()===1);else if(h==="d")[c,d,p,v]=["Z","X",-1,1],m=this._cubies.filter(g=>g.getY()===-1);else if(h==="l")[c,d,p,v]=["Y","Z",-1,1],m=this._cubies.filter(g=>g.getX()===-1);else if(h==="b")[c,d,p,v]=["Y","X",-1,-1],m=this._cubies.filter(g=>g.getZ()===-1);else if(["m","e","s"].includes(h))return this._getMiddleCubiesForMove(h);return m.sort((g,x)=>{let _=g[`get${c}`]()*p,y=g[`get${d}`]()*v,w=x[`get${c}`]()*p,T=x[`get${d}`]()*v;return _<w?-1:_>w?1:y<T?-1:1})}getCubie(h){return this._cubies.find(c=>{if(h.length!=c.faces().length)return!1;for(let d of h)if(!c.faces().includes(d))return!1;return!0})}corners(){return this._cubies.filter(h=>h.isCorner())}edges(){return this._cubies.filter(h=>h.isEdge())}middles(){return this._cubies.filter(h=>h.isMiddle())}move(h,c={}){typeof h=="string"&&(h=h.split(" ")),h=i.i(o.d)(h,c);for(let d of h){let p=d[0];if(!p)continue;let v=d.toLowerCase().includes("prime"),m=p===p.toLowerCase(),g=d.includes("2"),{axis:x,mag:_}=this._getRotationForFace(p),y=this.getFace(p);if(v&&(_*=-1),g&&(_*=2),m){let w=i.i(o.g)(p),T=this._getMiddleCubiesForMove(w);y=[...y,...T]}for(let w of y)w.rotate(x,_)}}isSolved(){return this.toString()===l}toString(){let h="",c=["front","right","up","down","left","back"];for(let d of c){let p=this.getFace(d);for(let v of p)h+=v.getColorOfFace(d)}return h}clone(){return new u(this.toString())}_build(h){this._cubies=[],this._populateCube();let c=this._parseColors(h);for(let d of Object.keys(c)){let p=c[d];this._colorFace(d,p)}}_populateCube(){for(let h=-1;h<=1;h++)for(let c=-1;c<=1;c++)for(let d=-1;d<=1;d++){if(h===0&&c===0&&d===0)continue;let p=new s.a({position:[h,c,d]});this._cubies.push(p)}}_parseColors(h){let c={front:[],right:[],up:[],down:[],left:[],back:[]},d;for(let p=0;p<h.length;p++){let v=h[p];p<9?d="front":p<9*2?d="right":p<9*3?d="up":p<9*4?d="down":p<9*5?d="left":d="back",c[d].push(v)}return c}_colorFace(h,c){let d=this.getFace(h);for(let p=0;p<c.length;p++)d[p].colorFace(h,c[p])}_getRotationForFace(h){if(typeof h!="string")throw new Error(`"face" must be a string (received: ${h})`);return h=h.toLowerCase(),{axis:this._notationToRotation[h].axis,mag:this._notationToRotation[h].mag*Math.PI/2}}_getMiddleCubiesForMove(h){h=h[0].toLowerCase();let c;return h==="m"?c=["left","right"]:h==="e"?c=["up","down"]:h==="s"&&(c=["front","back"]),this._cubies.filter(d=>!d.hasFace(c[0])&&!d.hasFace(c[1]))}}},function(e,n,i){i.d(n,"a",function(){return l});var s=i(19),a=i.n(s);const o={F:"B",R:"L",U:"D"},l=u=>{typeof u=="string"&&(u=u.split(" "));const f={compare(h,c){return h[0]===c[0]},combine(h,c){const d=h.includes("2")?2:h.includes("prime")?-1:1,p=c.includes("2")?2:c.includes("prime")?-1:1;let v=d+p;if(v===4&&(v=0),v===-2&&(v=2),v===3&&(v=-1),v===0)return"";let m=v===2?"2":v===-1?"prime":"";return`${h[0]}${m}`},cancel(h){return h===""},ignore(h,c){return o[h[0]]===c[0]||o[c[0]]===h[0]}};return a()(u,f).join(" ")}},function(e,n,i){i.d(n,"a",function(){return o});var s=i(1),a=i(0);class o{constructor(u,f={}){this.cube=typeof u=="string"?new s.a(u):u,this.options=f,this.partition={},this.partitions=[],this.totalMoves=[],this._afterEachCallbacks=[]}move(u,f){typeof u=="string"&&(u=u.split(" ")),this.cube.move(u,f),u=i.i(a.d)(u,f);for(let h of u)this.totalMoves.push(h)}afterEach(u){this._afterEachCallbacks.push(u)}_triggerAfterEach(...u){this._afterEachCallbacks.forEach(f=>f(...u))}_solve(u={}){this.partition={},this.partition.cubies=u;let{corner:f,edge:h}=u;return this.partition.caseNumber=this._getCaseNumber({corner:f,edge:h}),this._solveCase(this.partition.caseNumber,{corner:f,edge:h}),this.partition.moves=this.totalMoves,this.totalMoves=[],this._overrideAfterEach||this._triggerAfterEach(this.partition,this.phase),this.partition}_solveCase(u,f={}){let{corner:h,edge:c}=f;this[`_solveCase${u}`]({corner:h,edge:c})}}},function(e,n,i){i.d(n,"a",function(){return m});var s=i(22),a=i.n(s),o=i(12),l=i.n(o),u=i(26),f=i.n(u),h=i(27),c=i.n(h),d=i(28),p=i.n(d);const v={x:f.a,y:c.a,z:p.a};class m{static FromString(x){return new m(x.split(" ").map(_=>parseInt(_)))}static areEqual(x,_){return x[0]===_[0]&&x[1]===_[1]&&x[2]===_[2]}static getAngle(x,_){let y=a()(x,_),w=l()([],x,_),T=new m(w).getMagnitude();return T?y*T:y}static getRotationFromNormals(x,_){let y=new m(l()([],x,_)).getAxis(),w=m.getAngle(x,_);if(!y){let T=["x","y","z"];T.splice(T.indexOf(new m(x).getAxis()),1),y=T[0]}return{axis:y,angle:w}}static reverseRotation(x){return x.angle*=-1,x}constructor(x){this.set(x)}toArray(){return this.vector}set(x){typeof x>"u"||(this.vector=x.map(_=>Math.round(_)))}setX(x){this.vector[0]=x}setY(x){this.vector[1]=x}setZ(x){this.vector[2]=x}getX(){return this.toArray()[0]}getY(){return this.toArray()[1]}getZ(){return this.toArray()[2]}isAxis(){let x=0;for(let _ of this.vector)_===0&&(x+=1);return x===2}getAxis(){if(this.isAxis()){if(this.vector[0]!==0)return"x";if(this.vector[1]!==0)return"y";if(this.vector[2]!==0)return"z"}}getMagnitude(){if(this.isAxis())return this[`get${this.getAxis().toUpperCase()}`]()}rotate(x,_){return x=x.toLowerCase(),this.set(v[x]([],this.vector,[0,0,0],_)),this}}},function(e,n,i){i.d(n,"a",function(){return a});var s=i(15);class a extends s.a{solve({corner:l,edge:u}){return this._solve({corner:l,edge:u})}}},function(e,n,i){i.d(n,"a",function(){return o});var s=i(4),a=i(14);class o{static FromFaces(u){let f=new s.a([0,0,0]),h={};for(let c of u){if(!c)continue;let d=new a.a(c),p=d.vector.getAxis().toUpperCase();f[`set${p}`](d.vector.getMagnitude()),h[c.toLowerCase()]=d.toString()[0].toLowerCase()}return new o({position:f.toArray(),colorMap:h})}constructor({position:u,colorMap:f={}}){this.position(u),this.colorMap={},Object.keys(f).forEach(h=>{let c=f[h];this.colorFace(h,c)})}clone(){return new o({position:this.position(),colorMap:this.colorMap})}position(u){if(typeof u>"u")return this.vector?this.vector.toArray():this.vector;this.vector=new s.a(u)}getX(){return this.vector.getX()}getY(){return this.vector.getY()}getZ(){return this.vector.getZ()}isCorner(){return Object.keys(this.colorMap).length===3}isEdge(){return Object.keys(this.colorMap).length===2}isMiddle(){return Object.keys(this.colorMap).length===1}colors(){return Object.keys(this.colorMap).map(u=>this.colorMap[u])}hasColor(u){u=u.toLowerCase();for(let f of Object.keys(this.colorMap))if(this.colorMap[f]===u)return!0;return!1}hasFace(u){return u=u.toLowerCase(),Object.keys(this.colorMap).includes(u)}colorFace(u,f){return u=u.toLowerCase(),f=f.toLowerCase(),this.colorMap[u]=f,this}getColorOfFace(u){return u=u.toLowerCase(),this.colorMap[u]}getFaceOfColor(u){return u=u.toLowerCase(),Object.keys(this.colorMap).find(f=>this.colorMap[f]===u)}faces(){return Object.keys(this.colorMap)}rotate(u,f){this.vector.rotate(u,f);let h={};for(let c of Object.keys(this.colorMap)){let d=this.colorMap[c],v=new a.a(c).rotate(u,f).normal().join(" "),m=a.a.FromNormal(v).toString().toLowerCase();h[m]=d}this.colorMap={},Object.keys(h).forEach(c=>this.colorFace(c,h[c]))}}},function(e,n,i){i.d(n,"a",function(){return f});var s=i(3),a=i(1),o=i(0);const l="u",u=h=>a.a.reverseMoves(h);class f extends s.a{constructor(...c){super(...c),this.phase="cross"}solve(){let c=this._getCrossEdges();for(let d of c){let p=this._solve({edge:d});this.partitions.push(p)}return this.partitions}isSolved(){let c=this._getCrossEdges();for(let d of c)if(!this.isEdgeSolved(d))return!1;return!0}isEdgeSolved(c){let d=c.colors().find(g=>g!=="u");const v=c.faces().find(g=>g!=="up")[0]===d;return c.getColorOfFace("up")==="u"&&v}_getCrossEdges(){return this.cube.edges().filter(c=>c.hasColor(l))}_getCaseNumber({edge:c}){if(c.getColorOfFace("up")===l)return 1;if(c.getColorOfFace("down")===l)return 2;if(c.faces().includes("up"))return 3;if(c.faces().includes("down"))return 4;let d=c.getFaceOfColor(l),p=c.getFaceOfColor(c.colors().find(m=>m!==l)),v=i.i(o.c)(d,p,{up:"up"});if(v==="right")return 5;if(v==="left")return 6}_solveCase1({edge:c}){if(this.isEdgeSolved(c))return;let d=c.faces().find(p=>p!=="up");this.move(`${d} ${d}`,{upperCase:!0}),this._solveCase2({edge:c})}_solveCase2({edge:c}){let d=this._case1And2Helper({edge:c},2);this.move(d,{upperCase:!0})}_solveCase3({edge:c}){let d=this._case3And4Helper({edge:c},3);this.move(d,{upperCase:!0}),this._solveCase5({edge:c})}_solveCase4({edge:c}){let d=i.i(o.b)("down",c.getFaceOfColor("u"),i.i(o.a)(c.getColorOfFace("down")));this.move(d,{upperCase:!0});let p=u(c.getFaceOfColor("u"));this.move(p,{upperCase:!0}),this._solveCase5({edge:c})}_solveCase5({edge:c}){let d=this._case5And6Helper({edge:c},5);this.move(d,{upperCase:!0})}_solveCase6({edge:c}){let d=this._case5And6Helper({edge:c},6);this.move(d,{upperCase:!0})}_case1And2Helper({edge:c},d){let p=d===1?"up":"down",v=c.faces().find(x=>x!==p),m=i.i(o.a)(c.getColorOfFace(v)),g=i.i(o.b)(p,v,m);if(d===2){let x=i.i(o.f)(m);g+=` ${x} ${x}`}return g}_case3And4Helper({edge:c},d){let p=c.faces().find(v=>!["up","down"].includes(v));return d===4&&(p=u(p)),p}_case5And6Helper({edge:c},d){let p=c.colors().find(_=>_!=="u"),v=c.getFaceOfColor(p),m=i.i(o.a)(p),g=i.i(o.b)("up",v,m),x=i.i(o.f)(v);return d===6&&(x=u(x)),`${u(g)} ${x} ${g}`}_getPartitionBefore({edge:c}){return{edge:c.clone()}}_getPartitionAfter({edge:c}){return{edge:c}}}},function(e,n,i){i.d(n,"a",function(){return c});var s=i(1),a=i(15),o=i(34),l=i(35),u=i(36),f=i(0);const h=d=>s.a.reverseMoves(d);class c extends a.a{constructor(...p){super(...p),this.subCaseOptions=Object.assign(this.options,{_overrideAfterEach:!0})}solve(){return this.partitions=[],this.getAllPairs().forEach(({corner:v,edge:m})=>{let g=this._solve({corner:v,edge:m});this.partitions.push(g)}),this.partitions}isSolved(){let p=this.getAllPairs();for(let v of p)if(!this.isPairSolved(v))return!1;return!0}getAllPairs(){let p=this.cube.corners().filter(g=>g.hasColor("u")),v=this.cube.edges().filter(g=>!g.hasColor("u")&&!g.hasColor("d")),m=[];for(let g of v){let x=p.find(_=>{let y=g.colors();return _.hasColor(y[0])&&_.hasColor(y[1])});m.push({edge:g,corner:x})}return m}_getCaseNumber({corner:p,edge:v}){if(p.faces().includes("down")){if(v.faces().includes("down"))return 1;if(!v.faces().includes("down")&&!v.faces().includes("up"))return 2}if(p.faces().includes("up")){if(v.faces().includes("down"))return 3;if(!v.faces().includes("down")&&!v.faces().includes("up"))return 4}throw new Error("Could not find a top level F2L case")}_solveCase1({corner:p,edge:v}){let g=new o.a(this.cube,this.subCaseOptions).solve({corner:p,edge:v});this.totalMoves=g.moves,this.partition.caseNumber=[this.partition.caseNumber,g.caseNumber]}_solveCase2({corner:p,edge:v}){let g=new l.a(this.cube,this.subCaseOptions).solve({corner:p,edge:v});this.totalMoves=g.moves,this.partition.caseNumber=[this.partition.caseNumber,g.caseNumber]}_solveCase3({corner:p,edge:v}){let g=new u.a(this.cube,this.subCaseOptions).solve({corner:p,edge:v});this.totalMoves=g.moves,this.partition.caseNumber=[this.partition.caseNumber,g.caseNumber]}_solveCase4({corner:p,edge:v}){if(this.isPairSolved({corner:p,edge:v}))return;let m;p.faces().includes(v.faces()[0])&&p.faces().includes(v.faces()[1])?m=new o.a(this.cube,this.subCaseOptions):m=new l.a(this.cube,this.subCaseOptions);let g=p.faces().filter(w=>w!=="up"),_=i.i(f.c)(g[0],g[1],{up:"down"})==="right"?g[1]:g[0];this.move(`${_} D ${h(_)}`,{upperCase:!0});let y=m.solve({corner:p,edge:v});this.partition.caseNumber=[this.partition.caseNumber,y.caseNumber],this.totalMoves=[...this.totalMoves,...y.moves]}}},function(e,n,i){i.d(n,"a",function(){return l}),i(1);var s=i(3),a=i(0);const o="00000000";class l extends s.a{constructor(...f){super(...f),this.phase="oll",this.algorithms={[o]:"",21000110:"F R U RPrime UPrime FPrime",21211010:"F R U RPrime UPrime FPrime F R U RPrime UPrime FPrime",10201020:"R U2 RPrime UPrime R U RPrime UPrime R UPrime RPrime","01112000":"F U R UPrime RPrime FPrime",11102120:"F U R UPrime RPrime U R UPrime RPrime FPrime",1121e4:"RPrime UPrime FPrime U F R",11102021:"FPrime LPrime UPrime L U LPrime UPrime L U F",10011110:"R L2 BPrime L BPrime LPrime B2 L BPrime L RPrime","00202121":"LPrime R2 B RPrime B R B2 RPrime B RPrime L","01111111":"F U R UPrime RPrime FPrime L F U FPrime UPrime LPrime",21212101:"F U R UPrime RPrime FPrime R B U BPrime UPrime RPrime",21211111:"F R U RPrime UPrime FPrime B U L UPrime LPrime BPrime",20201010:"R U2 R2 UPrime R2 UPrime R2 U2 R","01101110":"R B RPrime L U LPrime UPrime R BPrime RPrime",21002120:"LPrime BPrime L RPrime UPrime R U LPrime B L",21001100:"RPrime F R U RPrime UPrime FPrime U R","01000100":"R U RPrime UPrime MPrime U R UPrime rPrime","01010101":"M U R U RPrime UPrime M2 U R UPrime rPrime",10211021:"F R U RPrime UPrime R U RPrime UPrime FPrime B U L UPrime LPrime BPrime",11000120:"R U RPrime UPrime RPrime F R FPrime",10000020:"LPrime BPrime R B L BPrime RPrime B",20001e3:"B LPrime BPrime R B L BPrime RPrime","00112001":"RPrime UPrime RPrime F R FPrime U R",21112111:"R U2 RPrime RPrime F R FPrime U2 RPrime F R FPrime",10002101:"R U2 RPrime RPrime F R FPrime R U2 RPrime",21110101:"M U R U RPrime UPrime MPrime RPrime F R FPrime",11212010:"F LPrime U2 L U2 L F2 LPrime F","01110020":"R U RPrime U R UPrime RPrime UPrime RPrime F R FPrime",10012100:"RPrime UPrime R UPrime RPrime U R U R BPrime RPrime B",10112021:"RPrime UPrime R UPrime RPrime U FPrime U F R","01110121":"F U R UPrime RPrime FPrime F U FPrime UPrime FPrime L F LPrime","01112101":"F U R UPrime RPrime FPrime B U BPrime UPrime SPrime U B UPrime bPrime",21212e3:"lPrime U2 L U LPrime U l","01212020":"r U RPrime U R U2 rPrime","00202020":"R U RPrime U R U2 RPrime",10101e3:"RPrime UPrime R URprime RPrime U2 R","01001021":"RPrime U R U2 RPrime UPrime FPrime U F U R",10200101:"R UPrime RPrime U2 R U B UPrime BPrime UPrime RPrime",21102011:"r U RPrime U R UPrime RPrime U R U2 rPrime",21112010:"lPrime UPrime L UPrime LPrime U L UPrime LPrime U2 l",11100011:"r U2 RPrime UPrime R UPrime rPrime",11012e3:"F R UPrime RPrime UPrime R U RPrime FPrime",11001011:"lPrime UPrime L UPrime LPrime U2 l","01010000":"r U RPrime UPrime M U R UPrime RPrime","01002110":"R U RPrime UPrime BPrime RPrime F R FPrime B","01202120":"L FPrime LPrime UPrime L F LPrime FPrime U F",11001110:"RPrime F R U RPrime FPrime R F UPrime FPrime",102e5:"R2 D RPrime U2 R DPrime RPrime U2 RPrime",20112011:"RPrime U2 R2 U RPrime U R U2 BPrime RPrime B",10000121:"R U BPrime UPrime RPrime U R B RPrime",11000021:"RPrime UPrime F U R UPrime RPrime FPrime R","01100120":"L FPrime LPrime UPrime L U F UPrime LPrime",11112020:"RPrime F R2 FPrime U2 FPrime U2 F RPrime",20110100:"BPrime RPrime B LPrime BPrime R R BPrime RPrime B2 L",20100101:"B L BPrime R B L2 B L B2 RPrime","01101011":"FPrime UPrime F L FPrime LPrime U L F LPrime",21012020:"F U FPrime RPrime F R UPrime RPrime FPrime R"}}isSolved(){return this.getOllString()===o}solve(){return this._solve()}_getCaseNumber(){return this.getOllString()}_solveCase(f){let h=this.findPattern(f),c=this.getAlgorithm(h),d=this._getFrontFace(f,h);this.move(c,{orientation:{up:"down",front:d}})}getOllString(){let f=[];return this._getOllCubies().forEach(c=>{let d=this._getCubieOrientation(c);f.push(d)}),f.join("")}findPattern(f){typeof f>"u"&&(f=this.getOllString());for(let h=0;h<4;h++){if(typeof this.algorithms[f]=="string")return f;f=this._rotateOllStringLeft(f)}throw new Error(`No pattern found for oll string "${f}"`)}getAlgorithm(f){if(typeof f>"u"&&(f=this.getPattern(f)),typeof this.algorithms[f]>"u")throw new Error(`No algorithm found for pattern "${f}"`);return this.algorithms[f]}_getOllCubies(){return[["front","down","right"],["front","down"],["front","down","left"],["left","down"],["left","down","back"],["back","down"],["back","down","right"],["right","down"]].map(h=>this.cube.getCubie(h))}_getCubieOrientation(f){if(f.getColorOfFace("down")==="d")return 0;if(f.isEdge())return 1;let[h,c]=f.faces().filter(v=>v!=="down"),p=i.i(a.c)(h,c,{up:"down"})==="right"?c:h;return f.getColorOfFace(p)==="d"?1:2}_getFrontFace(f,h){let c=["front","left","back","right"];for(let d=0;d<4;d++){if(f===h)return c[d];f=this._rotateOllStringLeft(f)}throw new Error(`OLL string "${f}" does not resolve to the pattern "${h}"`)}_rotateOllStringLeft(f){return f.slice(2)+f.slice(0,2)}_getPartitionBefore(){return this.getOllString()}_getPartitionAfter(){return null}}},function(e,n,i){i.d(n,"a",function(){return l});var s=i(3),a=i(0);const o="0 0 0 0 0 0 0 0";class l extends s.a{constructor(...f){super(...f),this.phase="pll",this.algorithms={[o]:"","2 -1 1 -1 1 0 0 2":"R2 F2 RPrime BPrime R F2 RPrime B RPrime","-1 1 -1 2 2 0 0 1":"R BPrime R F2 RPrime B R F2 R2","1 -1 2 2 0 0 1 -1":"R UPrime R U R U R UPrime RPrime UPrime R2","-1 1 -1 1 0 0 2 2":"R2 U R U RPrime UPrime RPrime UPrime RPrime U RPrime","2 2 2 2 2 2 2 2":"M M U M M U2 M M U M M","0 1 1 1 1 0 2 2":"R U RPrime UPrime RPrime F R2 UPrime RPrime UPrime R U RPrime FPrime","1 0 2 0 1 0 0 0":"R U2 RPrime UPrime R U2 LPrime U RPrime UPrime L","0 2 2 0 1 1 1 1":"F R UPrime RPrime UPrime R U RPrime FPrime R U RPrime UPrime RPrime F R FPrime","1 -1 -1 2 -1 -1 1 0":"RPrime U2 R U2 RPrime F R U RPrime UPrime RPrime FPrime R2","0 1 -1 -1 2 -1 -1 1":"R UPrime RPrime UPrime R U R D RPrime UPrime R DPrime RPrime U2 RPrime","0 2 -1 -1 -1 -1 2 0":"RPrime U RPrime UPrime BPrime D BPrime DPrime B2 RPrime BPrime R B R","2 -1 -1 -1 -1 2 0 0":"RPrime UPrime FPrime R U RPrime UPrime RPrime F R2 UPrime RPrime UPrime R U RPrime U R","-1 2 2 2 -1 2 0 2":"L U LPrime B2 uPrime B UPrime BPrime U BPrime u B2","2 -1 2 0 2 -1 2 2":"RPrime UPrime R B2 u BPrime U B UPrime B uPrime B2","2 -1 1 1 0 1 1 -1":"R2 uPrime R UPrime R U RPrime u R2 B UPrime BPrime","1 0 1 1 -1 2 -1 1":"R2 u RPrime U RPrime UPrime R uPrime R2 FPrime U F","1 -1 -1 1 1 -1 -1 1":"U RPrime UPrime R UPrime R U R UPrime RPrime U R U R2 UPrime RPrime","0 1 0 0 0 1 0 2":"LPrime U2 L U LPrime U2 R UPrime L U RPrime","1 1 -1 -1 1 1 -1 -1":"R BPrime RPrime F R B RPrime FPrime R B RPrime F R BPrime RPrime FPrime","2 0 2 0 2 0 2 0":"R U RPrime U R U RPrime FPrime R U RPrime UPrime RPrime F R2 UPrime RPrime U2 R UPrime RPrime","0 2 0 2 0 2 0 2":"RPrime U R UPrime RPrime FPrime UPrime F R U RPrime F RPrime FPrime R UPrime R"}}solve(){return this._solve()}_getCaseNumber(){return this.getPllString()}_solveCase(f){let h=this.findPattern(f),c=this.getAlgorithm(h),d=this._getFrontFace(f,h);this.move(c,{orientation:{up:"down",front:d}});let p=this.cube.getCubie(["down","front"]),v="front",m=i.i(a.a)(p.getColorOfFace(v)),g=i.i(a.b)("down",v,m);this.move(g)}isSolved(){return this.cube.isSolved()}getPllString(){let f=[],h=this._getPllCubies(),c=["front","left","back","right"];for(let d=0;d<h.length;d++){let p=h[d],v=h[d+1],m=c[~~(d/2)],g=p.getColorOfFace(m);v||(v=h[0]);let x=v.getColorOfFace(m),_=i.i(a.a)(g),y=i.i(a.a)(x),w=i.i(a.c)(_,y,{up:"down"});w==="front"&&(w=0),w==="right"&&(w=1),w==="left"&&(w=-1),w==="back"&&(w=2),f.push(w)}return f.join(" ")}findPattern(f){let h=f;typeof f>"u"&&(f=this.getPllString());for(let c=0;c<4;c++){if(typeof this.algorithms[f]=="string")return f;f=this._rotatePllStringLeft(f)}throw new Error(`No pattern found for pll string "${h}"`)}getAlgorithm(f){if(typeof f>"u"&&(f=this.findPattern(f)),typeof this.algorithms[f]>"u")throw new Error(`No algorithm found for pattern "${f}"`);return this.algorithms[f]}_getPllCubies(){return[["front","down","right"],["front","down"],["front","down","left"],["left","down"],["left","down","back"],["back","down"],["back","down","right"],["right","down"]].map(h=>this.cube.getCubie(h))}_getCubiePermutation(f){let h=f.faces().find(v=>v!=="down"),c=i.i(a.a)(f.getColorOfFace(h)),d=i.i(a.b)("down",h,c);d=d.toLowerCase();let p;return d===""?p=0:d.includes("prime")?p=1:d.split(" ").length>1?p=2:p=-1,p}_rotatePllStringLeft(f){let h=f.split(" ").map(c=>parseInt(c));return[...h.slice(2),...h.slice(0,2)].join(" ")}_getFrontFace(f,h){let c=["front","left","back","right"];for(let d=0;d<4;d++){if(f===h)return c[d];f=this._rotatePllStringLeft(f)}throw new Error(`OLL string "${f}" does not resolve to the pattern "${h}"`)}}},function(e,n,i){e.exports=function(){return/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-PRZcf-nqry=><]/g}},function(e,n){e.exports=i;function i(s,a,o){var l=a[0],u=a[1],f=a[2],h=o[0],c=o[1],d=o[2];return s[0]=u*d-f*c,s[1]=f*h-l*d,s[2]=l*c-u*h,s}},function(e,n){var i=e.exports={},s,a;function o(){throw new Error("setTimeout has not been defined")}function l(){throw new Error("clearTimeout has not been defined")}(function(){try{typeof setTimeout=="function"?s=setTimeout:s=o}catch{s=o}try{typeof clearTimeout=="function"?a=clearTimeout:a=l}catch{a=l}})();function u(_){if(s===setTimeout)return setTimeout(_,0);if((s===o||!s)&&setTimeout)return s=setTimeout,setTimeout(_,0);try{return s(_,0)}catch{try{return s.call(null,_,0)}catch{return s.call(this,_,0)}}}function f(_){if(a===clearTimeout)return clearTimeout(_);if((a===l||!a)&&clearTimeout)return a=clearTimeout,clearTimeout(_);try{return a(_)}catch{try{return a.call(null,_)}catch{return a.call(this,_)}}}var h=[],c=!1,d,p=-1;function v(){!c||!d||(c=!1,d.length?h=d.concat(h):p=-1,h.length&&m())}function m(){if(!c){var _=u(v);c=!0;for(var y=h.length;y;){for(d=h,h=[];++p<y;)d&&d[p].run();p=-1,y=h.length}d=null,c=!1,f(_)}}i.nextTick=function(_){var y=new Array(arguments.length-1);if(arguments.length>1)for(var w=1;w<arguments.length;w++)y[w-1]=arguments[w];h.push(new g(_,y)),h.length===1&&!c&&u(m)};function g(_,y){this.fun=_,this.array=y}g.prototype.run=function(){this.fun.apply(null,this.array)},i.title="browser",i.browser=!0,i.env={},i.argv=[],i.version="",i.versions={};function x(){}i.on=x,i.addListener=x,i.once=x,i.off=x,i.removeListener=x,i.removeAllListeners=x,i.emit=x,i.prependListener=x,i.prependOnceListener=x,i.listeners=function(_){return[]},i.binding=function(_){throw new Error("process.binding is not supported")},i.cwd=function(){return"/"},i.chdir=function(_){throw new Error("process.chdir is not supported")},i.umask=function(){return 0}},function(e,n,i){i.d(n,"a",function(){return o});var s=i(4);const a={front:"0 0 1",right:"1 0 0",up:"0 1 0",down:"0 -1 0",left:"-1 0 0",back:"0 0 -1"};class o{static FromNormal(u){return typeof u=="string"&&(u=s.a.FromString(u).toArray()),new o(o.getFace(u))}static getNormal(u){return s.a.FromString(a[u]).toArray()}static getFace(u){typeof u=="string"&&(u=s.a.FromString(u).toArray());for(let f of Object.keys(a))if(u.join(" ")===a[f])return f}constructor(u){if(typeof u!="string")throw new Error(`"face" must be a string (received: ${u})`);u=u.toLowerCase(),this.vector=s.a.FromString(a[u])}normal(){return this.vector.toArray()}toString(){return o.getFace(this.normal())}orientTo(u){typeof u=="string"&&(u=new o(u));let{axis:f,angle:h}=s.a.getRotationFromNormals(this.normal(),u.normal());return this.vector.rotate(f,h),this}rotate(u,f){return this.vector.rotate(u,f),this}}o.FRONT=new o("FRONT"),o.RIGHT=new o("RIGHT"),o.UP=new o("UP"),o.DOWN=new o("DOWN"),o.LEFT=new o("LEFT"),o.BACK=new o("BACK")},function(e,n,i){i.d(n,"a",function(){return u});var s=i(3),a=i(1),o=i(0);const l=f=>a.a.reverseMoves(f);class u extends s.a{constructor(...h){super(...h),this.phase="f2l"}colorsMatch({corner:h,edge:c}){let d=c.colors();return!!(h.colors().includes(d[0])&&h.colors().includes(d[1]))}isPairSolved({corner:h,edge:c}){if(!this.isPairMatched({corner:h,edge:c})||h.getFaceOfColor("u")!=="up")return!1;for(let d of c.colors())if(c.getFaceOfColor(d)!==i.i(o.a)(d))return!1;return!0}isPairMatched({corner:h,edge:c}){if(!this.colorsMatch({corner:h,edge:c}))return!1;for(let d of c.colors())if(h.getFaceOfColor(d)!==c.getFaceOfColor(d))return!1;return!0}isPairSeparated({corner:h,edge:c}){if(!this.colorsMatch({corner:h,edge:c})||["up","down"].includes(h.getFaceOfColor("u"))||!c.faces().includes("down"))return!1;let d=h.colors().find(v=>v!=="u"&&h.getFaceOfColor(v)!=="down");return c.getFaceOfColor(d)!=="down"?!1:i.i(o.c)(h.getFaceOfColor(d),c.getFaceOfColor(h.getColorOfFace("down")),{up:"up"})==="back"}solveMatchedPair({corner:h,edge:c}){if(!this.isPairMatched({corner:h,edge:c}))throw new Error("Pair is not matched");let d=c.colors().find(T=>c.getFaceOfColor(T)!=="down"),p=i.i(o.c)(c.getFaceOfColor(d),h.getFaceOfColor("u"),{up:"down"})==="left",v=i.i(o.a)(d),m=h.getFaceOfColor(d),g=i.i(o.e)(v,p?"left":"right",{up:"down"}),x=i.i(o.b)("down",m,g),_=p?v:l(v),w=[x,_,p?"DPrime":"D",l(_)].join(" ");return this.move(w,{upperCase:!0}),w}solveSeparatedPair({corner:h,edge:c}){if(!this.isPairSeparated({corner:h,edge:c}))throw new Error("Pair is not separated");let d=c.colors().find(w=>c.getFaceOfColor(w)!=="down"),p=i.i(o.c)(h.getFaceOfColor("u"),c.getFaceOfColor(d),{up:"down"}).toUpperCase()==="LEFT",v=h.getFaceOfColor("u"),m=i.i(o.a)(d),g=i.i(o.b)("down",v,m),x=i.i(o.f)(m);x=p?l(x):x;let y=[g,x,p?"DPrime":"D",l(x)].join(" ");return this.move(y,{upperCase:!0}),y}_getPartitionBefore({corner:h,edge:c}){return{corner:h.clone(),edge:c.clone()}}_getPartitionAfter({corner:h,edge:c}){return{corner:h,edge:c}}}},function(e,n,i){i.d(n,"a",function(){return c});var s=i(1),a=i(7),o=i(8),l=i(9),u=i(10),f=i(0),h=i(2);class c{constructor(p,v){if(p instanceof s.a)this.cube=p;else if(typeof p=="string")p.split(" ").length>1||p.length<=6?(this.cube=s.a.Solved(),this.cube.move(p)):this.cube=new s.a(p);else throw new Error('"cubeState" is not a valid cubeState. Please provide a list of scramble moves or a string representing a cube state');this.options=v,this.phases=["cross","f2l","oll","pll"],this.progress={},this.phases.forEach(g=>this.progress[g]=[]);const m=(g,x)=>{this._updateProgress(g,x)};this.currentPhase=null,this.currentSolver=null,this.crossSolver=new a.a(this.cube,this.options),this.f2lSolver=new o.a(this.cube,this.options),this.ollSolver=new l.a(this.cube,this.options),this.pllSolver=new u.a(this.cube,this.options),this.afterEach("all",m)}afterEach(p,v){if(typeof p=="function"?(v=p,p="all"):typeof p=="string"&&(p==="all"?p=this.phases.slice():p=[p]),typeof v!="function")throw new Error('"afterEach" callback is not a function.');for(let m of p)if(!this.phases.includes(m))throw new Error(`Phase "${m}" isn't recognized. Please specify "cross", "f2l", "oll", "pll", or "all".`);for(let m of p)this[`${m}Solver`].afterEach(v)}solve(){this.currentPhase="cross",this.currentSolver=this.crossSolver,this.crossSolver.solve(),this.currentPhase="f2l",this.currentSolver=this.f2lSolver,this.f2lSolver.solve(),this.currentPhase="oll",this.currentSolver=this.ollSolver,this.ollSolver.solve(),this.currentPhase="pll",this.currentSolver=this.pllSolver,this.pllSolver.solve()}getMoves(){let p=[];return Object.keys(this.progress).forEach(v=>{this.progress[v].forEach(g=>p.push(...g.moves))}),p=i.i(f.h)(p),p.join(" ")}getPartitions(){let p={};return Object.keys(this.progress).forEach(m=>{let g=this.progress[m];if(g.length===1)p[m]=i.i(h.a)(g[0].moves);else{let x=[];this.progress[m].forEach(_=>{x.push(i.i(h.a)(_.moves))}),p[m]=x}}),p}isCrossEdgeSolved(p){return this.crossSolver.isEdgeSolved(p)}isF2LPairSolved({corner:p,edge:v}){return this.f2lSolver.isPairSolved({corner:p,edge:v})}isOLLSolved(){return this.ollSolver.isSolved()}isPLLSolved(){return this.pllSolver.isSolved()}_updateProgress(p,v){this.progress[v].push(p)}}},function(e,n,i){(function(s){function a(){var o={modifiers:{reset:[0,0],bold:[1,22],dim:[2,22],italic:[3,23],underline:[4,24],inverse:[7,27],hidden:[8,28],strikethrough:[9,29]},colors:{black:[30,39],red:[31,39],green:[32,39],yellow:[33,39],blue:[34,39],magenta:[35,39],cyan:[36,39],white:[37,39],gray:[90,39]},bgColors:{bgBlack:[40,49],bgRed:[41,49],bgGreen:[42,49],bgYellow:[43,49],bgBlue:[44,49],bgMagenta:[45,49],bgCyan:[46,49],bgWhite:[47,49]}};return o.colors.grey=o.colors.gray,Object.keys(o).forEach(function(l){var u=o[l];Object.keys(u).forEach(function(f){var h=u[f];o[f]=u[f]={open:"\x1B["+h[0]+"m",close:"\x1B["+h[1]+"m"}}),Object.defineProperty(o,l,{value:u,enumerable:!1})}),o}Object.defineProperty(s,"exports",{enumerable:!0,get:a})}).call(n,i(32)(e))},function(e,n,i){let s,a;const o={cancel(){return!1},ignore(){return!1}};class l{constructor(h,c){this.options=Object.assign({},o,c),this.options.DEBUG&&(s=i(20),a=c.DEBUG),this.input=h.slice(),this.output=[]}run(){if(this.input.length<=1)return this.input;this.temp=[this.input.shift()];let h,c,d;for(;this.temp.length>0;){u(()=>{console.log(s.bold("========= START =========")),this._logInfo(),console.log()});let p,v;if(this.temp.length===1){for(p=0,v=this.input[p];p<this.input.length&&this.options.ignore(this.temp[0],v);)v=this.input[++p];p<this.input.length&&this.temp.push(v)}if(u(()=>d=this.temp.slice()),this.temp.length===0){u(()=>{console.log(s.green("breaking")),console.log(s.bold("========= END =========")),console.log()});break}if(this.temp.length===1){this.output.push(this.temp.pop()),this.populateTempForward(),u(()=>{console.log(s.green("continuing")),this._logInfo(),console.log(s.bold("========= END =========")),console.log()});continue}if(this.options.compare(this.temp[0],this.temp[1])){p!==void 0&&this.input.splice(p,1);const m=this.options.combine(this.temp[0],this.temp[1]);u(()=>{h="Combining:",c=m}),this.temp=this.options.cancel(m)?[]:[m],this.populateTempBackward(),this.temp.length===0&&this.populateTempForward()}else this.output.push(this.temp.shift()),p!==void 0&&(p>0?this.temp=this.input.splice(0,1):this.input.splice(p,1)),u(()=>h="Skipping:");u(()=>{console.log(s.green(h),d),console.log(s.green("value:"),c),console.log(),this._logInfo(),console.log(s.bold("========= END =========")),console.log(),h=null,c=null,d=null})}return u(()=>{console.log(s.bold.green("========= FINAL =========")),this._logInfo(),console.log(s.bold.green("========= FINAL =========")),console.log()}),this.output}populateTempBackward(){this.output.length>0&&this.temp.unshift(this.output.pop())}populateTempForward(){this.input.length>0&&this.temp.push(this.input.shift())}_logInfo(){console.log(s.bold("output"),this.output),console.log(s.bold("temp"),this.temp),console.log(s.bold("input"),this.input)}}e.exports=l;function u(f){a&&f&&f()}},function(e,n,i){const s=i(18);e.exports=(o,l={})=>(a(o,l),new s(o,l).run());function a(o,l){if(!o)throw new Error("Why are you even importing this.");if(!l.compare)throw new Error("options.compare callback must be present");if(!l.combine)throw new Error("options.combine callback must be present")}},function(e,n,i){(function(s){var a=i(21),o=i(17),l=i(30),u=i(29),f=i(31),h=Object.defineProperties,c=s.platform==="win32"&&!/^xterm/i.test(s.env.TERM);function d(_){this.enabled=!_||_.enabled===void 0?f:_.enabled}c&&(o.blue.open="\x1B[94m");var p=function(){var _={};return Object.keys(o).forEach(function(y){o[y].closeRe=new RegExp(a(o[y].close),"g"),_[y]={get:function(){return m.call(this,this._styles.concat(y))}}}),_}(),v=h(function(){},p);function m(_){var y=function(){return g.apply(y,arguments)};return y._styles=_,y.enabled=this.enabled,y.__proto__=v,y}function g(){var _=arguments,y=_.length,w=y!==0&&String(arguments[0]);if(y>1)for(var T=1;T<y;T++)w+=" "+_[T];if(!this.enabled||!w)return w;var b=this._styles,C=b.length,L=o.dim.open;for(c&&(b.indexOf("gray")!==-1||b.indexOf("grey")!==-1)&&(o.dim.open="");C--;){var M=o[b[C]];w=M.open+w.replace(M.closeRe,M.open)+M.close}return o.dim.open=L,w}function x(){var _={};return Object.keys(p).forEach(function(y){_[y]={get:function(){return m.call(this,[y])}}}),_}h(d.prototype,x()),e.exports=new d,e.exports.styles=o,e.exports.hasColor=u,e.exports.stripColor=l,e.exports.supportsColor=f}).call(n,i(13))},function(e,n,i){var s=/[|\\{}()[\]^$+*?.]/g;e.exports=function(a){if(typeof a!="string")throw new TypeError("Expected a string");return a.replace(s,"\\$&")}},function(e,n,i){e.exports=l;var s=i(24),a=i(25),o=i(23);function l(u,f){var h=s(u[0],u[1],u[2]),c=s(f[0],f[1],f[2]);a(h,h),a(c,c);var d=o(h,c);return d>1?0:Math.acos(d)}},function(e,n){e.exports=i;function i(s,a){return s[0]*a[0]+s[1]*a[1]+s[2]*a[2]}},function(e,n){e.exports=i;function i(s,a,o){var l=new Float32Array(3);return l[0]=s,l[1]=a,l[2]=o,l}},function(e,n){e.exports=i;function i(s,a){var o=a[0],l=a[1],u=a[2],f=o*o+l*l+u*u;return f>0&&(f=1/Math.sqrt(f),s[0]=a[0]*f,s[1]=a[1]*f,s[2]=a[2]*f),s}},function(e,n){e.exports=i;function i(s,a,o,l){var u=o[1],f=o[2],h=a[1]-u,c=a[2]-f,d=Math.sin(l),p=Math.cos(l);return s[0]=a[0],s[1]=u+h*p-c*d,s[2]=f+h*d+c*p,s}},function(e,n){e.exports=i;function i(s,a,o,l){var u=o[0],f=o[2],h=a[0]-u,c=a[2]-f,d=Math.sin(l),p=Math.cos(l);return s[0]=u+c*d+h*p,s[1]=a[1],s[2]=f+c*p-h*d,s}},function(e,n){e.exports=i;function i(s,a,o,l){var u=o[0],f=o[1],h=a[0]-u,c=a[1]-f,d=Math.sin(l),p=Math.cos(l);return s[0]=u+h*p-c*d,s[1]=f+h*d+c*p,s[2]=a[2],s}},function(e,n,i){var s=i(11),a=new RegExp(s().source);e.exports=a.test.bind(a)},function(e,n,i){var s=i(11)();e.exports=function(a){return typeof a=="string"?a.replace(s,""):a}},function(e,n,i){(function(s){var a=s.argv,o=a.indexOf("--"),l=function(u){u="--"+u;var f=a.indexOf(u);return f!==-1&&(o!==-1?f<o:!0)};e.exports=function(){return"FORCE_COLOR"in s.env?!0:l("no-color")||l("no-colors")||l("color=false")?!1:l("color")||l("colors")||l("color=true")||l("color=always")?!0:s.stdout&&!s.stdout.isTTY?!1:s.platform==="win32"||"COLORTERM"in s.env?!0:s.env.TERM==="dumb"?!1:!!/^screen|^xterm|^vt100|color|ansi|cygwin|linux/i.test(s.env.TERM)}()}).call(n,i(13))},function(e,n){e.exports=function(i){return i.webpackPolyfill||(i.deprecate=function(){},i.paths=[],i.children||(i.children=[]),Object.defineProperty(i,"loaded",{enumerable:!0,get:function(){return i.l}}),Object.defineProperty(i,"id",{enumerable:!0,get:function(){return i.i}}),i.webpackPolyfill=1),i}},function(e,n,i){Object.defineProperty(n,"__esModule",{value:!0});var s=i(16),a=i(2);i.d(n,"Solver",function(){return s.a});var o=i(6);i.d(n,"Cubie",function(){return o.a});var l=i(1);i.d(n,"RubiksCube",function(){return l.a});var u=i(7);i.d(n,"CrossSolver",function(){return u.a});var f=i(8);i.d(n,"F2LSolver",function(){return f.a});var h=i(9);i.d(n,"OLLSolver",function(){return h.a});var c=i(10);i.d(n,"PLLSolver",function(){return c.a}),i.d(n,"algorithmShortener",function(){return a.a}),n.default=(d,p={})=>{let v=new s.a(d,p);return v.solve(),p.partitioned?v.getPartitions():i.i(a.a)(v.getMoves())}},function(e,n,i){i.d(n,"a",function(){return u});var s=i(1),a=i(5),o=i(0);const l=f=>s.a.reverseMoves(f);class u extends a.a{_getCaseNumber({corner:h,edge:c}){if(this.isPairMatched({corner:h,edge:c}))return 1;if(this.isPairSeparated({corner:h,edge:c}))return 2;let d;c.faces().forEach(m=>{h.faces().includes(m)&&m!=="down"&&(d=m)});let p=h.colors().find(m=>m!=="u"&&m!==h.getColorOfFace("down")),v=c.colors().find(m=>c.getFaceOfColor(m)!=="down");return h.getFaceOfColor("u")==="down"?d?h.getColorOfFace(d)===c.getColorOfFace(d)?3:4:5:p===v?d?6:7:d?d===h.getFaceOfColor("u")?8:9:10}_solveCase1({corner:h,edge:c}){return this.solveMatchedPair({corner:h,edge:c})}_solveCase2({corner:h,edge:c}){return this.solveSeparatedPair({corner:h,edge:c})}_solveCase3({corner:h,edge:c}){let d=c.faces().find(T=>T!=="down"),p=i.i(o.a)(c.getColorOfFace("down")),v=i.i(o.e)(p,"back",{up:"down"}),m=h.getFaceOfColor(c.getColorOfFace("down")),g=i.i(o.e)(d,m,{up:"down"})==="left",x=i.i(o.b)("down",d,v),_=i.i(o.a)(c.getColorOfFace(d)),y=g?"D":"DPrime";_=g?_:l(_);let w=`${x} ${_} ${_} D D `;w+=`${_} ${y} ${l(_)} ${y} ${_} ${_}`,this.move(w,{upperCase:!0})}_solveCase4({corner:h,edge:c}){let d=c.faces().find(_=>_!=="down"),p=i.i(o.a)(c.getColorOfFace(d)),v=h.faces().find(_=>!c.faces().includes(_)),m=i.i(o.e)(v,d,{up:"down"})==="left",g=i.i(o.b)("down",d,p),x=i.i(o.f)(p);x=m?l(x):x,this.move(`${g} ${x} D D ${l(x)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:c})}_solveCase5({corner:h,edge:c}){let d=c.colors().find(b=>c.getFaceOfColor(b)!=="down"),p=c.colors().find(b=>c.getFaceOfColor(b)==="down"),v=i.i(o.e)(i.i(o.a)(d),i.i(o.a)(p),{up:"down"})==="right",m=c.getFaceOfColor(d),g=i.i(o.a)(d),x=i.i(o.b)("down",m,g);this.move(x,{upperCase:!0});let _=h.getFaceOfColor(d),y=g,w=i.i(o.b)("down",_,y),T=v?l(g):g;this.move(`${T} ${w} ${l(T)}`,{upperCase:!0}),this.solveMatchedPair({corner:h,edge:c})}_solveCase6({corner:h,edge:c}){let d=c.colors().find(y=>c.getFaceOfColor(y)!=="down"),p=c.getFaceOfColor(d),v=i.i(o.a)(c.getColorOfFace("down")),m=i.i(o.c)(p,h.getFaceOfColor(d),{up:"down"})==="left",g=i.i(o.b)("down",p,v),x=m?v:l(v),_=m?"DPrime":"D";this.move(`${g} ${x} ${_} ${l(x)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:c})}_solveCase7({corner:h,edge:c}){let d=c.colors().find(T=>c.getFaceOfColor(T)!=="down"),p=h.getFaceOfColor("u"),v=i.i(o.a)(d),m=i.i(o.c)(h.getFaceOfColor(d),h.getFaceOfColor("u"),{up:"down"})==="left",g=i.i(o.b)("down",p,v);this.move(g,{upperCase:!0});let x=c.getFaceOfColor(d),_=h.getFaceOfColor(d),y=m?h.getFaceOfColor("u"):l(h.getFaceOfColor("u")),w=i.i(o.b)("down",x,_);this.move(`${y} ${w} ${l(y)}`,{upperCase:!0}),this.solveMatchedPair({corner:h,edge:c})}_solveCase8({corner:h,edge:c}){let d=c.colors().find(w=>c.getFaceOfColor(w)!=="down"),p=c.colors().find(w=>c.getFaceOfColor(w)==="down"),v=h.getFaceOfColor(p),m=i.i(o.a)(d),g=i.i(o.c)(v,h.getFaceOfColor("u"),{up:"down"})==="left",x=i.i(o.b)("down",v,m),_=g?l(m):m,y=g?"D":"DPrime";this.move(`${x} ${_} ${y} ${l(_)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:c})}_solveCase9({corner:h,edge:c}){let d=c.colors().find(_=>c.getFaceOfColor(_)==="down"),p=h.getFaceOfColor("u"),v=i.i(o.a)(d),m=i.i(o.c)(h.getFaceOfColor(d),p,{up:"down"})==="left",g=i.i(o.b)("down",p,v),x=m?v:l(v);this.move(`${g} ${x} D D ${l(x)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:c})}_solveCase10({corner:h,edge:c}){let d=c.colors().find(b=>c.getFaceOfColor(b)!=="down"),p=c.colors().find(b=>c.getFaceOfColor(b)==="down"),v=h.getFaceOfColor("u"),m=i.i(o.a)(p),g=i.i(o.c)(h.getFaceOfColor(p),h.getFaceOfColor("u"),{up:"down"})==="left",x=i.i(o.b)("down",v,m);this.move(x,{upperCase:!0});let _=c.getFaceOfColor(d),y=i.i(o.a)(d),w=g?m:l(m),T=i.i(o.b)("down",_,y);this.move(`${w} ${T} ${l(w)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:c})}}},function(e,n,i){i.d(n,"a",function(){return u});var s=i(1),a=i(5),o=i(0);const l=f=>s.a.reverseMoves(f);class u extends a.a{_getCaseNumber({corner:h,edge:c}){let d=h.faces().filter(T=>T!=="down"),p=c.faces(),v=i.i(o.c)(d[0],d[1],{up:"down"}),m=i.i(o.c)(p[0],p[1],{up:"down"}),g=v==="right"?d[1]:d[0],x=m==="right"?p[1]:p[0];if(h.getFaceOfColor("u")==="down")return h.getColorOfFace(g)===c.getColorOfFace(x)?1:2;let _=h.colors().find(T=>T!=="u"&&T!==h.getColorOfFace("down")),w=i.i(o.c)(h.getFaceOfColor(_),h.getFaceOfColor("u"),{up:"down"})==="left"?c.getColorOfFace(x):c.colors().find(T=>c.getFaceOfColor(T)!==x);return _===w?3:4}_solveCase1({corner:h,edge:c}){let d=c.colors()[0],p=h.getFaceOfColor(d),v=c.getFaceOfColor(d),m=i.i(o.b)("down",p,v);this.move(m,{upperCase:!0});let[g,x]=c.faces(),y=i.i(o.c)(g,x,{up:"down"})==="right"?x:g;this.move(`${y} DPrime ${l(y)}`,{upperCase:!0}),this.solveMatchedPair({corner:h,edge:c})}_solveCase2({corner:h,edge:c}){let d=h.getFaceOfColor(c.colors()[0]),p=c.getFaceOfColor(c.colors()[1]),v=i.i(o.b)("down",d,p);this.move(v,{upperCase:!0});let m=i.i(o.c)(c.faces()[0],c.faces()[1],{up:"down"}),g=c.faces()[m==="right"?1:0];this.move(`${g} D ${l(g)} DPrime`,{upperCase:!0}),this.move(`${g} D ${l(g)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:c})}_solveCase3({corner:h,edge:c}){this._case3And4Helper({corner:h,edge:c},3)}_solveCase4({corner:h,edge:c}){this._case3And4Helper({corner:h,edge:c},4)}_case3And4Helper({corner:h,edge:c},d){let p=h.getColorOfFace("down"),v=h.colors().find(C=>![p,"u"].includes(C)),m=d===3?v:p,g=i.i(o.c)(h.getFaceOfColor(v),h.getFaceOfColor("u"),{up:"down"})==="left",x=h.getFaceOfColor("u"),_=c.getFaceOfColor(m),y=i.i(o.b)("down",x,_),w=g?_:l(_),T=g?"DPrime":"D";T=d===4?l(T):T,this.move(`${y} ${w} ${T} ${l(w)}`,{upperCase:!0}),this[`solve${d===3?"Matched":"Separated"}Pair`]({corner:h,edge:c})}}},function(e,n,i){i.d(n,"a",function(){return u});var s=i(1),a=i(5),o=i(0);const l=f=>s.a.reverseMoves(f);class u extends a.a{_getCaseNumber({corner:h,edge:c}){return h.getColorOfFace("up")==="u"?1:2}_solveCase1({corner:h,edge:c}){let d=h.faces().filter(C=>C!=="up"),p=i.i(o.c)(d[0],d[1],{up:"down"}),[v,m]=p==="right"?d:d.reverse(),g=c.faces().find(C=>C!=="down"),x=c.getColorOfFace(g),_=i.i(o.e)(h.getFaceOfColor(x),x===h.getColorOfFace(m)?"right":"left",{up:"down"}),y=x===h.getColorOfFace(v),w=i.i(o.b)("down",g,_),T=y?m:l(v),b=y?"DPrime":"D";this.move(`${w} ${T} ${b} ${l(T)}`,{upperCase:!0}),this.solveMatchedPair({corner:h,edge:c})}_solveCase2({corner:h,edge:c}){let d=h.colors().find(b=>b!=="u"&&h.getFaceOfColor(b)!=="up"),p=c.faces().find(b=>b!=="down"),v=c.getColorOfFace(p),m=d!==v,g=h.getFaceOfColor(m?d:"u"),x=i.i(o.b)("down",p,g),_=i.i(o.c)(h.getFaceOfColor(d),h.getFaceOfColor("u"),{up:"down"})==="left",y=_?"DPrime":"D",w=h.getFaceOfColor("u");w=_?l(w):w,this.move(`${x} ${w} ${y} ${l(w)}`,{upperCase:!0}),this[`solve${m?"Matched":"Separated"}Pair`]({corner:h,edge:c})}}}])})})(pc);var Tg=pc.exports;const mc=dc(Tg);var gc={exports:{}};(function(r,t){(function(e,n){r.exports=n()})(fc,function(){function e(k,O){var H,S=Object.keys(k);return Object.getOwnPropertySymbols&&(H=Object.getOwnPropertySymbols(k),O&&(H=H.filter(function(P){return Object.getOwnPropertyDescriptor(k,P).enumerable})),S.push.apply(S,H)),S}function n(k){for(var O=1;O<arguments.length;O++){var H=arguments[O]!=null?arguments[O]:{};O%2?e(Object(H),!0).forEach(function(S){var P,F;P=k,S=H[F=S],F in P?Object.defineProperty(P,F,{value:S,enumerable:!0,configurable:!0,writable:!0}):P[F]=S}):Object.getOwnPropertyDescriptors?Object.defineProperties(k,Object.getOwnPropertyDescriptors(H)):e(Object(H)).forEach(function(S){Object.defineProperty(k,S,Object.getOwnPropertyDescriptor(H,S))})}return k}function i(k,O){if(!(k instanceof O))throw new TypeError("Cannot call a class as a function")}function s(k,O){for(var H=0;H<O.length;H++){var S=O[H];S.enumerable=S.enumerable||!1,S.configurable=!0,"value"in S&&(S.writable=!0),Object.defineProperty(k,S.key,S)}}function a(k,O,H){return O&&s(k.prototype,O),k}function o(k){return(o=Object.setPrototypeOf?Object.getPrototypeOf:function(O){return O.__proto__||Object.getPrototypeOf(O)})(k)}function l(k,O){return(l=Object.setPrototypeOf||function(H,S){return H.__proto__=S,H})(k,O)}function u(k,O){return!O||typeof O!="object"&&typeof O!="function"?function(H){if(H===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return H}(k):O}function f(k){var O=function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}();return function(){var H,S=o(k);return u(this,O?(H=o(this).constructor,Reflect.construct(S,arguments,H)):S.apply(this,arguments))}}function h(k,O){return function(H){if(Array.isArray(H))return H}(k)||function(H,S){var P=H==null?null:typeof Symbol<"u"&&H[Symbol.iterator]||H["@@iterator"];if(P!=null){var F,N,I=[],q=!0,nt=!1;try{for(P=P.call(H);!(q=(F=P.next()).done)&&(I.push(F.value),!S||I.length!==S);q=!0);}catch(ct){nt=!0,N=ct}finally{try{q||P.return==null||P.return()}finally{if(nt)throw N}}return I}}(k,O)||function(H,S){if(H){if(typeof H=="string")return c(H,S);var P=Object.prototype.toString.call(H).slice(8,-1);return(P=P==="Object"&&H.constructor?H.constructor.name:P)==="Map"||P==="Set"?Array.from(H):P==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(P)?c(H,S):void 0}}(k,O)||function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function c(k,O){(O==null||O>k.length)&&(O=k.length);for(var H=0,S=new Array(O);H<O;H++)S[H]=k[H];return S}function d(k,O){return Math.floor(Math.random()*(O-k+1))+k}function p(k,O){var H=k.slice(0);H[O[0]]=k[O[O.length-1]];for(var S=1;S<O.length;S+=1)H[O[S]]=k[O[S-1]];return H}function v(k,O,H){for(var S=3<arguments.length&&arguments[3]!==void 0&&arguments[3],P=Vt(O.length),F=Math.floor(k/P),N=k%P,I=[],q=0;q<H;q+=1)I.push(-1);for(var nt=1;nt<O.length;nt+=1)for(var ct=N%(nt+1),N=Math.floor(N/(nt+1));0<ct;)Wt(O,0,nt),--ct;var at=O.length-1;if(S)for(var xt=0;xt<H;xt+=1){var At=z(H-1-xt,at+1);0<=F-At&&(I[xt]=O[O.length-1-at],F-=At,--at)}else for(var lt=H-1;0<=lt;--lt){var Nt=z(lt,at+1);0<=F-Nt&&(I[lt]=O[at],F-=Nt,--at)}return I}function m(k){return/^([FRUBLDfrubldxyzMSE][2']?\s*)+$/.test(k)}function g(k){k=k.reduce(function(P,F){var N=F.charAt(0),I=U[F.charAt(1)];if(A[N]){for(var q=0;q<=I;q+=1)P=P.concat(A[N]);return P}return P.concat(F)},[]);for(var O=[],H=[],S=k.length-1;0<=S;--S)(function(P){var F=k[P].charAt(0),N=U[k[P].charAt(1)];if("xyz".includes(F)){H.unshift(k[P]);for(var I=0;I<=N;I+=1)O=O.map(function(q){return X[F]["FRUBLD".indexOf(q[0])]+q.charAt(1)})}else O.unshift(k[P])})(S);return[O,H]}function x(S){var O=1<arguments.length&&arguments[1]!==void 0&&arguments[1];if(!m(S))throw new Error("Invalid algorithm provided to algorithm parser");var H=[],S=(P=h(g(S.match(/[FRUBLDfrubldxyzMSE][2']?/g)),2))[0],P=P[1];return S.forEach(function(I){var N="FRUBLD".indexOf(I.charAt(0)),I=U[I.charAt(1)];H.push(3*N+I)}),O?[H,P]:H}function _(k){var O="";return k.forEach(function(H){switch(O+=" ",O+="FRUBLD".charAt(Math.floor(H/3)),H%3){case 1:O+="2";break;case 2:O+="'"}}),O.trim()}function y(k,O){var H=Math.floor(O/3),S=Gt[H],P=O%3,F=G(k,O);if((H===0||H===3)&&P%2==0)for(var N=0;N<4;N+=1)F[S[N]]=(F[S[N]]+1)%2;return F}function w(k,O){var H=Math.floor(O/3),S=Ft[H],P=O%3,F=mt(k,O);if(H!==2&&H!==5&&P%2==0)for(var N=0;N<4;N+=1)F[S[N]]=(F[S[N]]+(N+1)%2+1)%3;return F}function T(k){return new et({name:k.name,moves:k.moves,defaultIndex:Rt([0,1,2,3,4,5,6,7],k.affected,k.reversed),size:k.size||Vt(8)/Vt(8-k.affected.length),getVector:function(O){return v(O,k.affected.slice(),8,k.reversed)},cubieMove:mt,getIndex:function(O){return Rt(O,k.affected,k.reversed)}})}function b(k){return new et({name:k.name,moves:k.moves,defaultIndex:Rt([0,1,2,3,4,5,6,7,8,9,10,11],k.affected,k.reversed),size:k.size||Vt(12)/Vt(12-k.affected.length),getVector:function(O){return v(O,k.affected.slice(),12,k.reversed)},cubieMove:G,getIndex:function(O){return Rt(O,k.affected,k.reversed)}})}function C(k,O,H){for(var S=[],P=Math.pow(H,O-1),F=Math.pow(H,O-k.length-1),N=0;N<P&&S.length<F;N+=1)(function(I){var q=Ct(I,O,H);k.every(function(nt){return q[nt]===0})&&S.push(I)})(N);return S}function L(k){return new et({name:k.name,size:2048,solvedIndexes:C(k.affected,12,2),getVector:function(O){return Ct(O,12,2)},cubieMove:y,getIndex:function(O){return kt(O,2)}})}function M(k){return new et({name:k.name,size:2187,solvedIndexes:C(k.affected,8,3),getVector:function(O){return Ct(O,8,3)},cubieMove:w,getIndex:function(O){return kt(O,3)}})}function E(k){return Xt.solve({scramble:k})}function D(k){return ae.solve({scramble:k})}function B(k){return _e.solve({scramble:k})}function V(k){return tn.solve({scramble:k})}function $(k,O){for(var H,S,P,F,N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:k,I=3<arguments.length&&arguments[3]!==void 0?arguments[3]:O,q=4<arguments.length&&arguments[4]!==void 0&&arguments[4],nt=5<arguments.length&&arguments[5]!==void 0&&arguments[5];H=ki(N,2,12),S=Gi(k,12),q&&(S=Fn(S)),P=ki(I,3,8),F=Gi(O,8),nt&&(F=Fn(F)),Jt(S)!==Jt(F););return Bi(H,S,P,F)}function W(){return $([J,it,Z,Et],[],[],[st,pt,Pt,Lt],!1,!0)}function tt(){for(var k,O,H,S;k=Ct(d(0,2048),12,2),H=Ct(d(0,2187),8,3),O=v(d(0,479001600),[0,1,2,3,4,5,6,7,8,9,10,11],12),S=v(d(0,40320),[0,1,2,3,4,5,6,7],8),Jt(O)!==Jt(S););return Bi(k,O,H,S)}function j(){return $([J,it,Z,Et,ut,Mt],[st,pt,Pt,Lt])}function ot(){return $([],[0,1,2,3,4,5,6,7])}function gt(){return $([0,1,2,3,4,5,6,7,8,9,10,11],[])}function wt(){return $(Hi,[],Hi,[],!1,!0)}function Ht(){return $([J,it,Z,Et,Yt],[st,pt,Pt,Lt,yt])}function jt(){return $([J,it,Z,Et],[st,pt,Pt,Lt],[],[])}function Q(){return $(Qn,Vi,[],Vi)}function rt(){return $([J,it,Z,Et,Yt],Wi,[],Wi)}var vt,_t,Dt,Ut,zt=[],Vt=function k(O){return O===0||O===1?1:(0<zt[O]||(zt[O]=k(O-1)*O),zt[O])},Ot=[],z=function(k,O){if(k<O)return 0;for(;k>=Ot.length;){for(var H=Ot.length,S=[],P=S[0]=1,F=H-1;P<H;P+=1)S[P]=Ot[F][P-1]+Ot[F][P];S[H]=1,Ot.push(S)}return Ot[k][O]},Ae=function(k,O,H){for(var S=k[O],P=O;P<H;P+=1)k[P]=k[P+1];k[H]=S},Wt=function(k,O,H){for(var S=k[H],P=H;O<P;--P)k[P]=k[P-1];k[O]=S},kt=function(k,O){for(var H=0,S=0;S<k.length-1;S+=1)H=O*H+k[S];return H},Ct=function(k,O,H){for(var S=[],P=0,F=O-2;0<=F;--F){var N=k%H;k=Math.floor(k/H),P+=S[F]=N}return S[O-1]=(H-P%H)%H,S},Jt=function(k){for(var O=0,H=k.length-1;0<H;--H)for(var S=H-1;0<=S;--S)k[S]>k[H]&&(O+=1);return O%2},Rt=function(k,O){var H=k.length-1,S=0,P=1,F=[];if(2<arguments.length&&arguments[2]!==void 0&&arguments[2])for(var N=k.length-1;0<=N;--N)0<=O.indexOf(k[N])&&(H=Math.min(H,k[N]),S+=z(k.length-1-N,P),F.unshift(k[N]),P+=1);else for(var I=0;I<k.length;I+=1)0<=O.indexOf(k[I])&&(H=Math.min(H,k[I]),S+=z(I,P),F.push(k[I]),P+=1);for(var q=0,nt=F.length-1;0<nt;--nt){for(var ct=0;F[nt]!==O[nt];)Ae(F,0,nt),ct+=1;q=(nt+1)*q+ct}return Vt(O.length)*S+q},U={"":0,2:1,"'":2},A={f:["z","B"],r:["x","L"],u:["y","D"],b:["z'","F"],l:["x'","R"],d:["y'","U"],M:["x'","R","L'"],S:["z","F'","B"],E:["y'","U","D'"]},X={x:"DRFULB",y:"RBULFD",z:"FULBDR"},J=0,it=1,Z=2,Et=3,ut=5,Mt=7,Yt=8,st=0,pt=1,Pt=2,Lt=3,yt=4,Gt=[[1,8,5,9],[0,11,4,8],[1,2,3,0],[3,10,7,11],[2,9,6,10],[5,4,7,6]],Ft=[[1,0,4,5],[0,3,7,4],[0,1,2,3],[3,2,6,7],[2,1,5,6],[5,4,7,6]],ee=function(k,O,H){for(var S=k,P=H[Math.floor(O/3)],F=O%3,N=0;N<=F;N+=1)S=p(S,P);return S},G=function(k,O){return ee(k,O,Gt)},mt=function(k,O){return ee(k,O,Ft)},Y=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],et=function(){function k(O){var H,S,P,F,N=this;i(this,k),this.name=O.name,this.size=O.size,this.defaultIndex=O.defaultIndex||0,this.solvedIndexes=O.solvedIndexes||[this.defaultIndex],O.doMove&&(this.doMove=function(I,q){return O.doMove(N.table,I,q)}),O.table?this.table=O.table:(S=O.getVector,P=O.cubieMove,F=O.getIndex,H=function(I,q){return I=S(I),I=P(I,q),F(I)},this.createMoveTable(O.size,H,O.moves))}return a(k,[{key:"doMove",value:function(O,H){return this.table[O][H]}},{key:"createMoveTable",value:function(O,H){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:Y;this.table=[];for(var P=0;P<O;P+=1)this.table.push([]);for(var F=0;F<O;F+=1)for(var N=0;N<S.length;N+=1){var I,q,nt=S[N];this.table[F][nt]||(I=H(F,nt),q=nt-nt%3*2+2,this.table[F][nt]=I,this.table[I][q]=F)}}}]),k}(),dt=function(){function k(O,H){i(this,k),this.computePruningTable(O,H)}return a(k,[{key:"setPruningValue",value:function(O,H){this.table[O>>3]^=(15^H)<<((7&O)<<2)}},{key:"getPruningValue",value:function(O){return this.table[O>>3]>>((7&O)<<2)&15}},{key:"computePruningTable",value:function(O,H){var S=O.reduce(function(he,In){return he*In.size},1);this.table=[];for(var P=0;P<S+7>>3;P+=1)this.table.push(-1);for(var F=0,N=0,I=[1],q=1;q<O.length;q+=1)I.push(O[q-1].size*I[q-1]);for(var nt,ct,at,xt=(nt=O.map(function(he){return he.solvedIndexes}),ct=[],at=nt.length-1,function he(In,re){for(var ke=0;ke<nt[re].length;ke+=1){var On=In.slice(0);On.push(nt[re][ke]),re===at?ct.push(On):he(On,re+1)}}([],0),ct),At=0;At<xt.length;At+=1){for(var lt=0,Nt=0;Nt<xt[At].length;Nt+=1)lt+=I[Nt]*xt[At][Nt];this.setPruningValue(lt,0),N+=1}for(;N!==S;){var ne=S/2<N,oe=ne?15:F,Te=ne?F:15;F+=1;for(var $t=0;$t<S;$t+=1)if(this.getPruningValue($t)===oe)for(var Tt=0;Tt<H.length;Tt+=1){for(var ue=H[Tt],Zt=$t,Re=0,Ie=I.length-1;0<=Ie;--Ie)Re+=I[Ie]*O[Ie].doMove(Math.floor(Zt/I[Ie]),ue),Zt%=I[Ie];if(this.getPruningValue(Re)===Te){if(N+=1,ne){this.setPruningValue($t,F);break}this.setPruningValue(Re,F)}}}}}]),k}(),ft=function(){function k(O){var H=1<arguments.length&&arguments[1]!==void 0?arguments[1]:Y;i(this,k),this.createTables=O,this.moves=H}return a(k,[{key:"initialize",value:function(){var O,H,S=this;this.initialized||(this.initialized=!0,O=(H=this.createTables()).moveTables,H=H.pruningTables,this.moveTables=O,this.pruningTables=[],H.forEach(function(P){var F=P.map(function(I){return S.moveTables.map(function(q){return q.name}).indexOf(I)});F.sort(function(I,q){return S.moveTables[I].size-S.moveTables[q].size});var N=[];F.forEach(function(I){return N.push(S.moveTables[I])}),P=new dt(N,S.moves),S.pruningTables.push({pruningTable:P,moveTableIndexes:F})}))}},{key:"handleSolution",value:function(O,H){return{solution:O,indexes:H}}},{key:"search",value:function(O,H,S,P){for(var F=0,N=0;N<this.pruningTables.length;N+=1){for(var I=O[this.pruningTables[N].moveTableIndexes[0]],q=1,nt=1;nt<this.pruningTables[N].moveTableIndexes.length;nt+=1)q*=this.moveTables[this.pruningTables[N].moveTableIndexes[nt-1]].size,I+=O[this.pruningTables[N].moveTableIndexes[nt]]*q;var ct=this.pruningTables[N].pruningTable.getPruningValue(I);if(H<ct)return!1;F<ct&&(F=ct)}if(F===0)return this.handleSolution(P,O);if(0<H)for(var at=0;at<this.moves.length;at+=1){var xt=this.moves[at];if(Math.floor(xt/3)!==Math.floor(S/3)&&Math.floor(xt/3)!==Math.floor(S/3)-3){for(var At=[],lt=0;lt<O.length;lt+=1)At.push(this.moveTables[lt].doMove(O[lt],xt));var Nt=this.search(At,H-1,xt,P.concat([xt]));if(Nt)return Nt}}return!1}},{key:"solve",value:function(O){var H=this;this.initialize(),this.settings=n({maxDepth:22,lastMove:null,format:!0},O);var S,P=this.settings.indexes||[];if(this.settings.scramble){var F=h(x(this.settings.scramble,!0),2),O=F[0],F=F[1];0<F.length&&(S=function(at){if(!m(at))throw new Error("Invalid algorithm provided to algorithm parser");return at.match(/[FRUBLDfrubldxyzMSE][2']?/g).reverse().map(function(lt){var At=lt.charAt(0),lt=U[lt.charAt(1)],lt=lt-lt%3*2+2;return lt==1?"".concat(At,"2"):lt==2?"".concat(At,"'"):At}).join(" ")}(F.join(" ")));for(var N=0;N<this.moveTables.length;N+=1)P.push(this.moveTables[N].defaultIndex);O.forEach(function(at){for(var xt=0;xt<P.length;xt+=1)P[xt]=H.moveTables[xt].doMove(P[xt],at)})}for(var I=0;I<=this.settings.maxDepth;I+=1){var q=this.search(P,I,this.settings.lastMove,[]);if(q){if(this.settings.format){var nt=_(q.solution);return S?_(x("".concat(S," ").concat(nt))):nt}return q}}return!1}}]),k}(),Xt=new ft(function(){return{moveTables:[b({name:"EdgePermutation",affected:[4,5,6,7]}),L({name:"EdgeOrientation",affected:[4,5,6,7]})],pruningTables:[["EdgePermutation"],["EdgeOrientation"]]}}),ae=new ft(function(){return{moveTables:[L({name:"EdgeOrientation",affected:[0,1,2,3,4,5,6,7,8,9,10,11]}),b({name:"EdgePermutation",affected:[5,7]})],pruningTables:[["EdgeOrientation"],["EdgePermutation"]]}}),_e=new ft(function(){return{moveTables:[L({name:"EdgeOrientation",affected:[6,9,10]}),M({name:"CornerOrientation",affected:[5,6]}),b({name:"EdgePermutation",affected:[6,9,10]}),T({name:"CornerPermutation",affected:[5,6]})],pruningTables:[["EdgeOrientation","CornerPermutation"],["CornerOrientation","CornerPermutation"],["EdgePermutation","CornerPermutation"]]}}),Kt=[1,10,4,13,6,7,8,15,16,17],me=new ft(function(){Ut=[];for(var k=0;k<336;k+=1){Ut.push([]);for(var O=0;O<336;O+=1)Ut[k][O]=function(H,S){for(var P=v(H,[0,1,2],12),F=v(S,[3,4,5],12),N=0;N<8;N+=1)if(P[N]!==-1){if(F[N]!==-1)return-1;F[N]=P[N]}return Rt(F,[0,1,2,3,4,5])}(k,O)}return{moveTables:[new et({name:"slicePermutation",size:24,table:Dt.table}),vt,_t,b({name:"URToDF",size:20160,moves:Kt,affected:[0,1,2,3,4,5]})],pruningTables:[["slicePermutation","parity","URFToDLF"],["slicePermutation","parity","URToDF"]]}},Kt),Fe=new(function(){(function(H,S){if(typeof S!="function"&&S!==null)throw new TypeError("Super expression must either be null or a function");H.prototype=Object.create(S&&S.prototype,{constructor:{value:H,writable:!0,configurable:!0}}),S&&l(H,S)})(O,ft);var k=f(O);function O(){var H;i(this,O);for(var S=arguments.length,P=new Array(S),F=0;F<S;F++)P[F]=arguments[F];return(H=k.call.apply(k,[this].concat(P))).maxDepth=22,H.solution=null,H}return a(O,[{key:"handleSolution",value:function(H,S){var P=H.slice(-1)[0];if(P%2==0&&Math.floor(P/3)===6&&Math.floor(P/3)===15)return!1;if(P=me.solve({indexes:[S[3],S[4],S[5],Ut[S[6]][S[7]]],maxDepth:this.maxDepth-H.length,lastMove:P,format:!1}),P){if(this.solution=H.concat(P.solution),this.maxDepth<=this.settings.maxDepth)return{solution:this.solution,indexes:S};this.maxDepth=this.solution.length-1}return!1}}]),O}())(function(){return vt=new et({name:"parity",size:2,table:[[1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1],[0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]]}),_t=T({name:"URFToDLF",affected:[0,1,2,3,4,5]}),Dt=b({name:"slice",affected:[8,9,10,11],reversed:!0}),me.initialize(),{moveTables:[new et({name:"slicePosition",size:495,table:Dt.table,doMove:function(k,O,H){return Math.floor(k[24*O][H]/24)}}),M({name:"twist",affected:[0,1,2,3,4,5,6,7]}),L({name:"flip",affected:[0,1,2,3,4,5,6,7,8,9,10,11]}),Dt,vt,_t,b({name:"URToUL",affected:[0,1,2]}),b({name:"UBToDF",affected:[3,4,5]})],pruningTables:[["slicePosition","flip"],["slicePosition","twist"]]}}),Ni=function(k){var O=1<arguments.length&&arguments[1]!==void 0?arguments[1]:22;return Array.isArray(k)?Fe.solve({indexes:k,maxDepth:O}):Fe.solve({scramble:k,maxDepth:O})},Bi=function(k,O,H,S){return Ni([Math.floor(Rt(O,[8,9,10,11],!0)/24),kt(H,3),kt(k,2),Rt(O,[8,9,10,11],!0),Jt(S),Rt(S,[0,1,2,3,4,5]),Rt(O,[0,1,2]),Rt(O,[3,4,5])])},tn=new ft(function(){return{moveTables:[b({name:"EdgePermutation",affected:[4,5,6,7,9]}),L({name:"EdgeOrientation",affected:[4,5,6,7,9]}),T({name:"CornerPermutation",affected:[5]}),M({name:"CornerOrientation",affected:[5]})],pruningTables:[["EdgePermutation","CornerPermutation"],["EdgeOrientation","CornerOrientation"]]}}),zi=[0,1,2,3],ki=function(k,O,H){var S=Ct(d(0,Math.pow(O,k.length-1)),k.length,O),P=Array(H).fill(0);return k.forEach(function(F,N){P[F]=S[N]}),P},Gi=function(k,O){var H=v(d(0,Vt(k.length)),k.slice(0),k.length),S=[0,1,2,3,4,5,6,7,8,9,10,11].slice(0,O);return k.forEach(function(P,F){S[P]=H[F]}),S},Fn=function(k,O){O=O||d(0,4);for(var H=0;H<O;H+=1)k=p(k,zi);return k},Hi=[J,it,Z,Et,ut,Mt],Qn=[J,it,Z,Et],Vi=[st,pt,Pt,Lt],Wi=[st,pt,Pt,Lt,yt];return{solve:function(k){var O=1<arguments.length&&arguments[1]!==void 0?arguments[1]:"kociemba",H={kociemba:Ni,cross:E,eoline:D,fb:B,xcross:V};if(H[O])return H[O](k);throw new Error("Specified solver does not exist.")},scramble:function(){var k=0<arguments.length&&arguments[0]!==void 0?arguments[0]:"3x3",O={"3x3":tt,"2gll":W,cmll:j,corners:ot,edges:gt,lse:wt,lsll:Ht,pll:jt,zbll:Q,zzls:rt};if(O[k])return O[k]();throw new Error("Specified scrambler does not exist.")},initialize:function(k){var O={cross:Xt,eoline:ae,fb:_e,xcross:tn};if(k==="kociemba")Fe.initialize(),me.initialize();else{if(!O[k])throw new Error("Specified solver does not exist.");O[k].initialize()}}}})})(gc);var Rg=gc.exports;const $o=dc(Rg);class ze{constructor(t){K(this,"cube");this.cube=t}scan3x3State(){var a;const t=this.cube.size;if(t!==3)throw new Error("自動解法ソルバーは現在 3×3×3 スタンダードに対応しています");const e={U:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},D:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},F:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},B:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},R:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},L:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))}},n=this.cube.cubieSize+this.cube.gap,i=(t-1)/2,s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)];for(const o of this.cube.cubies){const l=Math.round(o.position.x/n+i),u=Math.round(o.position.y/n+i),f=Math.round(o.position.z/n+i);if(Array.isArray(o.material))for(let h=0;h<o.material.length;h++){const d=(a=o.material[h].userData)==null?void 0:a.originalColor;if(!d||d===St.INTERNAL)continue;const p=s[h].clone().applyQuaternion(o.quaternion).normalize();p.x=Math.round(p.x),p.y=Math.round(p.y),p.z=Math.round(p.z);const v=this.getColorChar(d);p.y>.5?e.U.stickers[f][l]=v:p.y<-.5?e.D.stickers[2-f][l]=v:p.z>.5?e.F.stickers[2-u][l]=v:p.z<-.5?e.B.stickers[2-u][2-l]=v:p.x>.5?e.R.stickers[2-u][2-f]=v:p.x<-.5&&(e.L.stickers[2-u][f]=v)}}return e}getColorChar(t){switch(t){case St.UP:return"Y";case St.DOWN:return"W";case St.FRONT:return"G";case St.BACK:return"B";case St.RIGHT:return"R";case St.LEFT:return"O";default:return"?"}}isSolved(){var n;const t=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],e={};for(const i of this.cube.cubies)if(Array.isArray(i.material))for(let s=0;s<i.material.length;s++){const o=(n=i.material[s].userData)==null?void 0:n.originalColor;if(!o||o===St.INTERNAL)continue;const l=t[s].clone().applyQuaternion(i.quaternion).normalize();let u=null;if(l.y>.5?u="U":l.y<-.5?u="D":l.z>.5?u="F":l.z<-.5?u="B":l.x>.5?u="R":l.x<-.5&&(u="L"),!!u){if(e[u]===void 0)e[u]=o;else if(e[u]!==o)return!1}}return!0}scan4x4TPRString(t){var c;const e=this.cube.size;if(e!==4)return"";const n=this.cube.cubieSize+this.cube.gap,i=(e-1)/2,s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],a={U:Array.from({length:4},()=>new Array(4).fill("")),R:Array.from({length:4},()=>new Array(4).fill("")),F:Array.from({length:4},()=>new Array(4).fill("")),D:Array.from({length:4},()=>new Array(4).fill("")),L:Array.from({length:4},()=>new Array(4).fill("")),B:Array.from({length:4},()=>new Array(4).fill(""))},o={[St.UP]:"U",[St.DOWN]:"D",[St.FRONT]:"F",[St.BACK]:"B",[St.RIGHT]:"R",[St.LEFT]:"L"},l={U:new R(0,1,0),D:new R(0,-1,0),R:new R(1,0,0),L:new R(-1,0,0),F:new R(0,0,1),B:new R(0,0,-1)},u={};for(const[d,p]of Object.entries(o)){const v=Number(d),m=l[p].clone();t&&m.applyMatrix4(t).round();let g="U";m.y>.5?g="U":m.y<-.5?g="D":m.x>.5?g="R":m.x<-.5?g="L":m.z>.5?g="F":m.z<-.5&&(g="B"),u[v]=g}for(const d of this.cube.cubies){const p=d.position.clone();t&&p.applyMatrix4(t);const v=Math.round(p.x/n+i),m=Math.round(p.y/n+i),g=Math.round(p.z/n+i);if(Array.isArray(d.material))for(let x=0;x<d.material.length;x++){const y=(c=d.material[x].userData)==null?void 0:c.originalColor;if(!y||y===St.INTERNAL)continue;const w=s[x].clone().applyQuaternion(d.quaternion);t&&w.applyMatrix4(t),w.normalize(),w.x=Math.round(w.x),w.y=Math.round(w.y),w.z=Math.round(w.z);const T=u[y]||"U";w.y>.5?a.U[g][v]=T:w.y<-.5?a.D[3-g][v]=T:w.z>.5?a.F[3-m][v]=T:w.z<-.5?a.B[3-m][3-v]=T:w.x>.5?a.R[3-m][3-g]=T:w.x<-.5&&(a.L[3-m][g]=T)}}const f=["U","R","F","D","L","B"];let h="";for(const d of f)for(let p=0;p<4;p++)for(let v=0;v<4;v++)h+=a[d][p][v];return h}getSolverInputString(){const t=this.scan3x3State(),e={[t.F.stickers[1][1]]:"f",[t.R.stickers[1][1]]:"r",[t.U.stickers[1][1]]:"u",[t.D.stickers[1][1]]:"d",[t.L.stickers[1][1]]:"l",[t.B.stickers[1][1]]:"b"},n=i=>{let s="";for(let a=0;a<3;a++)for(let o=0;o<3;o++){const l=t[i].stickers[a][o];s+=e[l]||"f"}return s};return[n("F"),n("R"),n("U"),n("D"),n("L"),n("B")].join("")}diagnoseDaisy(){const t=this.scan3x3State(),n=[{name:"奥 (UB)",char:t.U.stickers[0][1]},{name:"手前 (UF)",char:t.U.stickers[2][1]},{name:"左 (UL)",char:t.U.stickers[1][0]},{name:"右 (UR)",char:t.U.stickers[1][2]}].filter(i=>i.char==="W").length;if(n===4)return{isCompleted:!0,completedCount:4,hintTitle:"🎉 デイジー完成！お見事です！",hintDescription:"上面に4枚の白エッジが集まりました！次は Step 2（白クロス）へ進みましょう！"};if(t.F.stickers[1][2]==="W")return t.U.stickers[1][2]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 手前右の2階にある白ブロックに注目！",hintDescription:"白が前を向いていますが、右上にすでに白があります。まず上面を回して（U）空席を作ってから、右を上へ（R）上げましょう！",recommendedMove:"U",targetStickers:[{x:2,y:1,z:2,face:"F",role:"source",label:"動かす白"},{x:2,y:2,z:1,face:"U",role:"destination",label:"空き席を作るターゲット"}]}:{isCompleted:!1,completedCount:n,hintTitle:"👀 手前右の2階にある白ブロックに注目！",hintDescription:"白が前を向いています！右の面を上へ（R）回すだけで、1手で黄色センターの横に入ります！",recommendedMove:"R",targetStickers:[{x:2,y:1,z:2,face:"F",role:"source",label:"動かす白"},{x:2,y:2,z:1,face:"U",role:"destination",label:"合流先スロット"}]};if(t.R.stickers[1][0]==="W")return t.U.stickers[2][1]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 右手前の2階にある白ブロックに注目！",hintDescription:"白が右を向いていますが、手前上がすでに白です。上面を回して（U）空席を作ってから、前面（F）を回しましょう！",recommendedMove:"U",targetStickers:[{x:2,y:1,z:2,face:"R",role:"source",label:"動かす白"},{x:1,y:2,z:2,face:"U",role:"destination",label:"空き席を作るターゲット"}]}:{isCompleted:!1,completedCount:n,hintTitle:"👀 右手前の2階にある白ブロックに注目！",hintDescription:"白が右を向いています！前面を時計回り（F）に回すと、上面に入ります！",recommendedMove:"F",targetStickers:[{x:2,y:1,z:2,face:"R",role:"source",label:"動かす白"},{x:1,y:2,z:2,face:"U",role:"destination",label:"合流先スロット"}]};if(t.F.stickers[1][0]==="W"){const i=t.U.stickers[1][0]==="W";return{isCompleted:!1,completedCount:n,hintTitle:"👀 手前左の2階にある白ブロックに注目！",hintDescription:i?"左上にすでに白があります。上面（U）を回して空席を作ってから左面を上へ回しましょう！":"左面を上へ（L'）回すと1手で上面に入ります！",recommendedMove:i?"U":"L'",targetStickers:[{x:0,y:1,z:2,face:"F",role:"source",label:"動かす白"},{x:0,y:2,z:1,face:"U",role:"destination",label:"合流先"}]}}if(t.D.stickers[0][1]==="W"){const i=t.U.stickers[2][1]==="W";return{isCompleted:!1,completedCount:n,hintTitle:"👀 底面（一番下）の手前にある白ブロックに注目！",hintDescription:i?"白が真下を向いていますが真上が埋まっています。上面を回して（U）空席を手前に持ってきてから、前面を180度（F2）回しましょう！":"白が真下を向いています！前面を180度（F2）クルッと回すだけで真上の黄色面へ飛び乗ります！",recommendedMove:i?"U":"F2"}}if(t.D.stickers[1][2]==="W"){const i=t.U.stickers[1][2]==="W";return{isCompleted:!1,completedCount:n,hintTitle:"👀 底面（一番下）の右にある白ブロックに注目！",hintDescription:i?"右面真上を上面回転（U）で空けてから、右面を180度（R2）回しましょう！":"右面を180度（R2）回すだけで、真上の黄色面へ飛び乗ります！",recommendedMove:i?"U":"R2"}}return t.F.stickers[2][1]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 1階の手前にある白ブロックに注目！",hintDescription:"白が前（横）を向いています。まず前面（F）を回してブロックを「2階」へ引き上げましょう！そのあと上面の空席へ合流させます。",recommendedMove:"F"}:t.F.stickers[0][1]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 上面の手前にある裏返った白ブロックに注目！",hintDescription:"白が黄色側ではなく前を向いてしまっています。前面を90度倒して（F）一度2階へ落とし、上面をよけて入れ直しましょう！",recommendedMove:"F"}:{isCompleted:!1,completedCount:n,hintTitle:"👀 白エッジを探しましょう！",hintDescription:`現在上面には ${n} / 4 個の白があります。キューブを回して白エッジを探し、2階に持ち上げてから上面へ合流させましょう！`,recommendedMove:"U"}}scanAllWhiteEdges(){var a;if(this.cube.size!==3)return[];const e=this.cube.cubieSize+this.cube.gap,n=1,i=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],s=[];for(const o of this.cube.cubies){const l=Math.round(o.position.x/e+n),u=Math.round(o.position.y/e+n),f=Math.round(o.position.z/e+n);if((l!==1?1:0)+(u!==1?1:0)+(f!==1?1:0)!==2||!Array.isArray(o.material))continue;let c=!1,d="",p="",v=!1;for(let m=0;m<o.material.length;m++){const x=(a=o.material[m].userData)==null?void 0:a.originalColor;if(!x||x===St.INTERNAL)continue;const _=i[m].clone().applyQuaternion(o.quaternion).normalize(),y=Math.round(_.x),w=Math.round(_.y),T=Math.round(_.z);x===St.DOWN?(c=!0,w===1?(d="上向き (黄色面)",v=!0):w===-1?d="下向き (白面)":T===1?d="手前向き (緑面)":T===-1?d="奥向き (青面)":y===1?d="右向き (赤面)":y===-1&&(d="左向き (橙面)")):x===St.FRONT?p="緑":x===St.BACK?p="青":x===St.RIGHT?p="赤":x===St.LEFT?p="橙":x===St.UP&&(p="黄")}if(c){const m=u===2&&v;let g=u===2?"上層 (3階)":u===1?"中層 (2階)":"底層 (1階)",x="";f===2&&l===1?x="手前":f===0&&l===1?x="奥":l===0&&f===1?x="左":l===2&&f===1?x="右":f===2&&l===2?x="手前右":f===2&&l===0?x="手前左":f===0&&l===2?x="奥右":f===0&&l===0&&(x="奥左");let _="";m?_="✅ デイジーに正しく入っています！":u===1?_="⭐【一番簡単】真上の席を空けてから、横の面を上に回すだけで入ります！":u===0?d.includes("下向き")?_="⭐【180度】真上の席を空けてから、その面をクルッと2回（180度）回すと真上に飛び乗ります！":_="⭐【横向き】まずその面を回して「2階」へ引き上げましょう！":u===2&&!v&&(_="⚠️【裏返り】一度手前を90度倒して「2階」へ落としてから入れ直しましょう！"),s.push({name:`白/${p}`,location:`${g} の ${x}`,whiteDirection:d,isSolved:m,actionAdvice:_,cubieGrid:{x:l,y:u,z:f}})}}return s}getUAlignmentToEmptySlot(t){const e=this.scan3x3State(),n={UB:e.U.stickers[0][1]==="W",UF:e.U.stickers[2][1]==="W",UL:e.U.stickers[1][0]==="W",UR:e.U.stickers[1][2]==="W"};if(!n[t])return"";const s={UR:{UB:"U",UF:"U'",UL:"U2"},UF:{UR:"U",UL:"U'",UB:"U2"},UL:{UF:"U",UB:"U'",UR:"U2"},UB:{UL:"U",UR:"U'",UF:"U2"}}[t];for(const[a,o]of Object.entries(s))if(!n[a])return o;return"U"}getInsertPlanForEdge(t){if(t.isSolved)return{moves:"",description:"この白ブロックはすでに上面に入っています！"};if(t.location.includes("中層 (2階)")){if(t.location.includes("手前右"))if(t.whiteDirection.includes("手前")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R`:"R",description:e?"上面を回して空席を手前右にセットし、右面を上へ回して合流！":"右面を上へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F`:"F",description:e?"上面を回して空席を手前にセットし、前面を回して合流！":"前面を時計回りに回して合流！"}}if(t.location.includes("手前左"))if(t.whiteDirection.includes("手前")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L'`:"L'",description:e?"上面を回して空席を手前左にセットし、左面を上へ回して合流！":"左面を上へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F'`:"F'",description:e?"上面を回して空席を手前にセットし、前面を反時計回りに回して合流！":"前面を反時計回りに回して合流！"}}if(t.location.includes("奥右"))if(t.whiteDirection.includes("奥")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R'`:"R'",description:e?"上面を回して空席を右にセットし、右面を奥へ回して合流！":"右面を奥へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B'`:"B'",description:e?"上面を回して空席を奥にセットし、後面を回して合流！":"後面を回して合流！"}}if(t.location.includes("奥左"))if(t.whiteDirection.includes("奥")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L`:"L",description:e?"上面を回して空席を左にセットし、左面を奥へ回して合流！":"左面を奥へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B`:"B",description:e?"上面を回して空席を奥にセットし、後面を回して合流！":"後面を回して合流！"}}}if(t.location.includes("底層 (1階)")&&t.whiteDirection.includes("下向き")){if(t.location.includes("手前")){const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F2`:"F2",description:e?"上面を回して空席を手前にセットし、180度回して真上へジャンプ！":"手前を180度回して真上へジャンプ！"}}if(t.location.includes("右")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R2`:"R2",description:e?"上面を回して空席を右にセットし、180度回して真上へジャンプ！":"右面を180度回して真上へジャンプ！"}}if(t.location.includes("奥")){const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B2`:"B2",description:e?"上面を回して空席を奥にセットし、180度回して真上へジャンプ！":"後面を180度回して真上へジャンプ！"}}if(t.location.includes("左")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L2`:"L2",description:e?"上面を回して空席を左にセットし、180度回して真上へジャンプ！":"左面を180度回して真上へジャンプ！"}}}if(t.location.includes("底層 (1階)")){if(t.location.includes("手前")){const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F U' R`:"F U' R",description:"前面を回して2階へ引き上げ、上面をよけて合流！"}}if(t.location.includes("右")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R U' B`:"R U' B",description:"右面を回して2階へ引き上げ、上面をよけて合流！"}}if(t.location.includes("奥")){const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B U' L`:"B U' L",description:"後面を回して2階へ引き上げ、上面をよけて合流！"}}if(t.location.includes("左")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L U' F`:"L U' F",description:"左面を回して2階へ引き上げ、上面をよけて合流！"}}}if(t.location.includes("上層 (3階)")){if(t.location.includes("手前"))return{moves:"F U' R",description:"前面を倒して2階へ落とし、上面をよけて右から入れ直す！"};if(t.location.includes("右"))return{moves:"R U' B",description:"右面を倒して2階へ落とし、上面をよけて奥から入れ直す！"};if(t.location.includes("奥"))return{moves:"B U' L",description:"後面を倒して2階へ落とし、上面をよけて左から入れ直す！"};if(t.location.includes("左"))return{moves:"L U' F",description:"左面を倒して2階へ落とし、上面をよけて手前から入れ直す！"}}return{moves:"U",description:"上面を回して位置調整"}}getFaceColorDetails(){var n;const t=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],e={U:{},D:{},F:{},B:{},R:{},L:{}};for(const i of this.cube.cubies)if(Array.isArray(i.material))for(let s=0;s<i.material.length;s++){const o=(n=i.material[s].userData)==null?void 0:n.originalColor;if(!o||o===St.INTERNAL)continue;const l=t[s].clone().applyQuaternion(i.quaternion).normalize(),u=Math.round(l.x),f=Math.round(l.y),h=Math.round(l.z);let c=null;if(f>.5?c="U":f<-.5?c="D":h>.5?c="F":h<-.5?c="B":u>.5?c="R":u<-.5&&(c="L"),c){const d=this.getColorChar(o);e[c][d]=(e[c][d]||0)+1}}return e}diagnoseDaisyStep(){return this.diagnoseDaisy()}scan4x4Edges(){var a;const t=this.cube.size;if(t!==4)return[];const e=this.cube.cubieSize+this.cube.gap,n=(t-1)/2,i=[],s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)];for(const o of this.cube.cubies){const l=Math.round(o.position.x/e+n),u=Math.round(o.position.y/e+n),f=Math.round(o.position.z/e+n);if((l===0||l===3?1:0)+(u===0||u===3?1:0)+(f===0||f===3?1:0)!==2)continue;let c="",d=0,p="";u===3&&f===3?(c="UF",d=l===1?0:1,p=`上面・手前の${l===1?"左":"右"} (UF)`):u===3&&f===0?(c="UB",d=l===1?0:1,p=`上面・奥の${l===1?"左":"右"} (UB)`):u===3&&l===0?(c="UL",d=f===1?0:1,p=`上面・左の${f===1?"奥":"手前"} (UL)`):u===3&&l===3?(c="UR",d=f===1?0:1,p=`上面・右の${f===1?"奥":"手前"} (UR)`):u===0&&f===3?(c="DF",d=l===1?0:1,p=`底面・手前の${l===1?"左":"右"} (DF)`):u===0&&f===0?(c="DB",d=l===1?0:1,p=`底面・奥の${l===1?"左":"右"} (DB)`):u===0&&l===0?(c="DL",d=f===1?0:1,p=`底面・左の${f===1?"奥":"手前"} (DL)`):u===0&&l===3?(c="DR",d=f===1?0:1,p=`底面・右の${f===1?"奥":"手前"} (DR)`):f===3&&l===0?(c="FL",d=u===1?0:1,p=`手前・左の${u===2?"上段":"下段"} (FL)`):f===3&&l===3?(c="FR",d=u===1?0:1,p=`手前・右の${u===2?"上段":"下段"} (FR)`):f===0&&l===0?(c="BL",d=u===1?0:1,p=`奥・左の${u===2?"上段":"下段"} (BL)`):f===0&&l===3&&(c="BR",d=u===1?0:1,p=`奥・右の${u===2?"上段":"下段"} (BR)`);const v=[];if(Array.isArray(o.material))for(let g=0;g<o.material.length;g++){const _=(a=o.material[g].userData)==null?void 0:a.originalColor;if(!_||_===St.INTERNAL)continue;const y=s[g].clone().applyQuaternion(o.quaternion).normalize(),w=Math.round(y.x),T=Math.round(y.y),b=Math.round(y.z);let C=null;if(T>.5?C="U":T<-.5?C="D":b>.5?C="F":b<-.5?C="B":w>.5?C="R":w<-.5&&(C="L"),C){const L=this.getColorChar(_),M={W:"白",Y:"黄",G:"緑",B:"青",R:"赤",O:"橙"};v.push({face:C,color:L,colorName:M[L]||L})}}const m=v.map(g=>g.color).sort().join("-");i.push({grid:{x:l,y:u,z:f},slotName:c,slotIndex:d,locationLabel:p,colors:v,colorKey:m,cubie:o})}return i}diagnose4x4Edges(){const t=this.scan4x4Edges();if(t.length===0)return{isAllPaired:!0,pairedCount:12};const e=["UF","UB","UL","UR","DF","DB","DL","DR","FL","FR","BL","BR"];let n=0;const i=[];for(const w of e){const T=t.filter(b=>b.slotName===w);if(T.length===2){const b=T[0],C=T[1],L=b.colorKey===C.colorKey,M=b.colors.every(E=>C.colors.some(D=>D.face===E.face&&D.color===E.color));L&&M?n++:i.push(w)}}if(n===12)return{isAllPaired:!0,pairedCount:12};let s=null;const a=["FL","FR","UF","DF","UL","UR","UB","DL","DR","DB","BL","BR"];for(const w of a){const T=t.filter(b=>b.slotName===w);for(const b of T){const C=t.find(L=>L!==b&&L.colorKey===b.colorKey);if(C){const L=!i.includes(b.slotName),M=!i.includes(C.slotName);if(!L||!M){s={p1:b,p2:C};break}}}if(s)break}if(!s)return{isAllPaired:!0,pairedCount:n};const{p1:o,p2:l}=s,u=o.colors.map(w=>w.colorName).join(" / ");let f="",h="",c="Uw' R U R' F R' F' R Uw",d="",p="";const v=o.slotName==="FL",m=l.slotName==="FR",g=o.slotName==="FR",x=l.slotName==="FL";if(v&&m||g&&x){const w=v?o:l,T=g?o:l;w.grid.y!==T.grid.y?(f="たすき掛け配置（対角・準備完了）",h="",c="Uw' R U R' F R' F' R Uw",d=`手前左(${w.locationLabel})と手前右(${T.locationLabel})に対角に配置されています！このまま基本合体手順を回せば一瞬で合体します。`,p="「Uw'」で左のピースを右へスライス合流させ、右面フリップ「R U R' F R' F' R」でエッジを反転後、「Uw」で元に戻して完成です！"):(f="同色平行配置（同じ高さに整列）",h="R U R' F R' F' R",c="Uw' R U R' F R' F' R Uw",d="手前左と手前右が同じ高さに並んでいます。このままスライスすると同じ向きで重なってしまうため、まず右面を反転（フリップ）させてたすき掛けにします。",p="セットアップ手順「R U R' F R' F' R」で右側の向きを裏返してから、スライス合体を行ってください。")}else{f="他面からのセットアップ（どの位置からでもOK）",d=`【${u}】のペアを作ります。ピース1は「${o.locationLabel}」、ピース2は「${l.locationLabel}」にあります。`;const w=[];o.slotName!=="FL"&&(o.slotName==="UF"?w.push("F'"):o.slotName==="DF"?w.push("F"):o.slotName==="UL"?w.push("L"):o.slotName==="DL"?w.push("L'"):w.push("U L")),l.slotName!=="FR"&&(l.slotName==="UF"?w.push("F"):l.slotName==="DF"?w.push("F'"):l.slotName==="UR"?w.push("R'"):l.slotName==="DR"?w.push("R"):w.push("U' R'")),h=w.join(" "),p="ピースを手前左(FL)と手前右(FR)のスロットに移動させてから、スライス合体手順「Uw' R U R' F R' F' R Uw」を実行します。"}const _=h?`${h} ${c}`.trim():c,y=[];return o.colors.forEach(w=>{y.push({x:o.grid.x,y:o.grid.y,z:o.grid.z,face:w.face,role:"source",label:`${o.colorKey} (P1)`})}),l.colors.forEach(w=>{y.push({x:l.grid.x,y:l.grid.y,z:l.grid.z,face:w.face,role:"destination",label:`${l.colorKey} (P2)`})}),{isAllPaired:!1,pairedCount:n,targetPair:{colorKey:o.colorKey,colorDisplayName:u,piece1:o,piece2:l,patternName:f,setupMoves:h,solveMoves:c,fullAlgorithm:_,description:d,advice:p,targetStickers:y}}}scan4x4CenterPieces(){var l;const t=this.cube.size;if(t!==4)return[];const e=[],n=this.cube.cubieSize+this.cube.gap,i=(t-1)/2,s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],a={U:"上面(U)",D:"底面(D)",F:"手前面(F)",B:"後面(B)",R:"右面(R)",L:"左面(L)"},o={W:"白",Y:"黄",G:"緑",B:"青",R:"赤",O:"橙"};for(const u of this.cube.cubies){const f=Math.round(u.position.x/n+i),h=Math.round(u.position.y/n+i),c=Math.round(u.position.z/n+i);if((f===0||f===3?1:0)+(h===0||h===3?1:0)+(c===0||c===3?1:0)!==1)continue;let p=null,v=0,m=0;if(h===3?(p="U",v=c===1?0:1,m=f===1?0:1):h===0?(p="D",v=c===2?0:1,m=f===1?0:1):c===3?(p="F",v=h===2?0:1,m=f===1?0:1):c===0?(p="B",v=h===2?0:1,m=f===2?0:1):f===3?(p="R",v=h===2?0:1,m=c===1?0:1):f===0&&(p="L",v=h===2?0:1,m=c===2?0:1),!p||!Array.isArray(u.material))continue;let g="";for(let x=0;x<u.material.length;x++){const y=(l=u.material[x].userData)==null?void 0:l.originalColor;if(!y||y===St.INTERNAL)continue;const w=s[x].clone().applyQuaternion(u.quaternion).normalize(),T=Math.round(w.x),b=Math.round(w.y),C=Math.round(w.z);let L=null;if(b>.5?L="U":b<-.5?L="D":C>.5?L="F":C<-.5?L="B":T>.5?L="R":T<-.5&&(L="L"),L===p){g=this.getColorChar(y);break}}if(g){const x=v===0?"上段":"下段",_=m===0?"左側":"右側",y=`${a[p]} の 中央${x}${_}`;e.push({grid:{x:f,y:h,z:c},face:p,row:v,col:m,color:g,colorName:o[g]||g,locationLabel:y,cubie:u})}}return e}diagnose4x4Centers(){const t=this.scan4x4CenterPieces(),e=t.filter(l=>l.color==="W"),n={U:[],D:[],F:[],B:[],R:[],L:[]};e.forEach(l=>n[l.face].push(l));for(const[l,u]of Object.entries(n))if(u.length===4){const f=l;return{isWhiteCompleted:!0,whiteCount:4,barsCount:2,completedFace:f,stageTitle:"🎉 最初の白センター4マスが完成しています！",stageSubtitle:"中央の2×2ブロックが美しく揃いました",description:`${f}面に白の中央4マスが完成しています！次のステップは「反対側の黄色センターを作る」に進みましょう！`,advice:"白センターを下（底面）に向けて持つと、次の黄色センターが作りやすくなります。",targetStickers:u.map(h=>({x:h.grid.x,y:h.grid.y,z:h.grid.z,face:h.face,role:"anchor",label:"白センター完成"}))}}const i=[];for(const[l,u]of Object.entries(n)){const f=l;if(u.length>=2){const h=u[0],c=u[1];h.row===c.row?i.push({face:f,orientation:"horizontal",pieces:[h,c]}):h.col===c.col&&i.push({face:f,orientation:"vertical",pieces:[h,c]})}}if(i.length>=2){const l=i[0],u=i[1],f=[...l.pieces.map(h=>({x:h.grid.x,y:h.grid.y,z:h.grid.z,face:h.face,role:"source",label:"白バー1"})),...u.pieces.map(h=>({x:h.grid.x,y:h.grid.y,z:h.grid.z,face:h.face,role:"destination",label:"白バー2"}))];return{isWhiteCompleted:!1,whiteCount:4,barsCount:2,stageTitle:"⚡ 最終ステップ: 2本の白バーを並べて合体！",stageSubtitle:"1×2のバーが2本揃いました。あとは同じ面に並べるだけ！",description:`1本目のバーが【${l.face}面】、2本目のバーが【${u.face}面】にあります（光っている4枚）。
向きを合わせて内層回転（Rwなど）でスライド合流させると、白センター4マスが完成します！`,advice:"バーの向き（縦・横）を揃えてから合体させましょう。",targetStickers:f,algorithm:"Rw U2 Rw'"}}if(i.length===1){const l=i[0],u=l.pieces,f=e.filter(c=>!u.includes(c)),h=f.map((c,d)=>({x:c.grid.x,y:c.grid.y,z:c.grid.z,face:c.face,role:d===0?"source":"destination",label:`白ピース${d+1}`}));return{isWhiteCompleted:!1,whiteCount:4,barsCount:1,stageTitle:"🎯 ステップ2: 2本目の白バー（1×2）を作る",stageSubtitle:"1本目のバーが完成！残りの2枚を隣同士に合体させます",description:`1本目のバー（${l.face}面）ができました！
残りの白パーツは【${f.map(c=>c.locationLabel).join("】と【")}】にあります（光っている2枚）。
この2枚を同じ面の隣同士に合流させて「2本目のバー」を作りましょう！`,advice:"すでにできている1本目のバーを壊さないように、邪魔にならない面へ置いてから回しましょう。",targetStickers:h,algorithm:"F Rw U Rw'"}}const s=e[0]||t[0],a=e[1]||t[1],o=[];return s&&o.push({x:s.grid.x,y:s.grid.y,z:s.grid.z,face:s.face,role:"source",label:"白ピース1"}),a&&o.push({x:a.grid.x,y:a.grid.y,z:a.grid.z,face:a.face,role:"destination",label:"白ピース2"}),{isWhiteCompleted:!1,whiteCount:e.length,barsCount:0,stageTitle:"🔰 ステップ1: まず最初の白バー（1×2）を作る",stageSubtitle:"4×4攻略の第一歩！バラバラの白パーツから2枚を合体させます",description:`白の中央パーツは全部で4枚あります。
まず、光っている2つのピース【${(s==null?void 0:s.locationLabel)||""}】と【${(a==null?void 0:a.locationLabel)||""}】に注目してください！
最初の白センターを作るときは、他の面を壊す心配がないのでどこを回しても大丈夫です！外層や内層を回して、この2枚を隣同士（1×2の棒状）に合体させましょう！`,advice:"「同じ列に並べて内層回転(Rw)で寄せる」のが合体の基本テクニックです。",targetStickers:o,algorithm:"Rw U Rw'"}}}const be=class be{static extractCubeState(t){var o;const e=t.cubieSize+t.gap,n=.5,i=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],s={U:["","","",""],D:["","","",""],F:["","","",""],B:["","","",""],R:["","","",""],L:["","","",""]},a=l=>{switch(l){case 16777215:return"W";case 16766208:return"Y";case 39752:return"G";case 18093:return"B";case 11997748:return"R";case 16734208:return"O";default:return"?"}};for(const l of t.cubies){const u=Math.round(l.position.x/e+n),f=Math.round(l.position.y/e+n),h=Math.round(l.position.z/e+n);if(Array.isArray(l.material))for(let c=0;c<l.material.length;c++){const p=(o=l.material[c].userData)==null?void 0:o.originalColor;if(!p||p===1579552)continue;const v=i[c].clone().applyQuaternion(l.quaternion).normalize(),m=Math.round(v.x),g=Math.round(v.y),x=Math.round(v.z),_=a(p);g>.5?s.U[h*2+u]=_:g<-.5?s.D[(1-h)*2+u]=_:x>.5?s.F[(1-f)*2+u]=_:x<-.5?s.B[(1-f)*2+(1-u)]=_:m>.5?s.R[(1-f)*2+(1-h)]=_:m<-.5&&(s.L[(1-f)*2+h]=_)}}return["U","D","F","B","R","L"].map(l=>s[l].join("")).join("")}static applyPermutation(t,e){let n="";for(let i=0;i<24;i++)n+=t[e[i]];return n}static isStateSolved(t){if(t.length!==24)return!1;for(let e=0;e<6;e++){const n=t[e*4];if(t[e*4+1]!==n||t[e*4+2]!==n||t[e*4+3]!==n)return!1}return!0}static getTargetSolvedState(t){const e=t[6],n=t[15],i=t[22],s=this.OPPOSITE_COLORS[e]||"W",a=this.OPPOSITE_COLORS[n]||"G",o=this.OPPOSITE_COLORS[i]||"R";return s.repeat(4)+e.repeat(4)+a.repeat(4)+n.repeat(4)+o.repeat(4)+i.repeat(4)}static isValidStickerCount(t){if(!t||t.length!==24)return!1;const e={W:0,Y:0,G:0,B:0,R:0,O:0};for(const n of t){if(e[n]===void 0)return!1;e[n]++}return Object.values(e).every(n=>n===4)}static solve(t,e=11){if(!this.isValidStickerCount(t))return null;if(this.isStateSolved(t))return[];const n=15e4,i=performance.now(),s=this.getTargetSolvedState(t),a=["U","U'","U2","R","R'","R2","F","F'","F2"],o=new Map,l=[t];o.set(t,{path:[],lastFace:""});const u=new Map,f=[s];u.set(s,{path:[],lastFace:""});for(let h=0;h<=6;h++){if(o.size+u.size>n)return console.warn("[PocketCubeSolver] Node limit exceeded, aborting search"),null;const c=l.length;for(let p=0;p<c;p++){if(o.size+u.size>n)return null;const v=l.shift(),m=o.get(v);for(const g of a){if(g[0]===m.lastFace)continue;const x=this.applyPermutation(v,this.ALL_MOVES[g]);if(this.isStateSolved(x)){const _=[...m.path,g];return console.log(`[PocketCubeSolver] 2×2 BFS直接ゴール発見: 全${_.length}手 (${Math.round(performance.now()-i)}ms)`),_}if(u.has(x)){const _=u.get(x),y=[...m.path,g,..._.path.reverse().map(w=>this.INVERSE_MOVE[w])];return console.log(`[PocketCubeSolver] 2×2 双方向BFS交差発見: 全${y.length}手 (${Math.round(performance.now()-i)}ms)`),y}o.has(x)||(o.set(x,{path:[...m.path,g],lastFace:g[0]}),l.push(x))}}const d=f.length;for(let p=0;p<d;p++){if(o.size+u.size>n)return null;const v=f.shift(),m=u.get(v);for(const g of a){if(g[0]===m.lastFace)continue;const x=this.applyPermutation(v,this.ALL_MOVES[g]);if(o.has(x)){const y=[...o.get(x).path,...[...m.path,g].reverse().map(w=>this.INVERSE_MOVE[w])];return console.log(`[PocketCubeSolver] 2×2 双方向BFS交差発見: 全${y.length}手 (${Math.round(performance.now()-i)}ms)`),y}u.has(x)||(u.set(x,{path:[...m.path,g],lastFace:g[0]}),f.push(x))}}}return null}};K(be,"MOVES_90",{U:[2,0,3,1,4,5,6,7,16,17,10,11,20,21,14,15,12,13,18,19,8,9,22,23],"U'":[1,3,0,2,4,5,6,7,20,21,10,11,16,17,14,15,8,9,18,19,12,13,22,23],R:[0,9,2,11,4,14,6,12,8,5,10,7,3,13,1,15,18,16,19,17,20,21,22,23],"R'":[0,14,2,12,4,9,6,11,8,1,10,3,7,13,5,15,17,19,16,18,20,21,22,23],F:[0,1,23,21,18,16,6,7,10,8,11,9,12,13,14,15,2,17,3,19,20,4,22,5],"F'":[0,1,16,18,21,23,6,7,9,11,8,10,12,13,14,15,5,17,4,19,20,3,22,2]}),K(be,"ALL_MOVES",{...be.MOVES_90,U2:be.MOVES_90.U.map((t,e)=>be.MOVES_90.U[be.MOVES_90.U[e]]),R2:be.MOVES_90.R.map((t,e)=>be.MOVES_90.R[be.MOVES_90.R[e]]),F2:be.MOVES_90.F.map((t,e)=>be.MOVES_90.F[be.MOVES_90.F[e]])}),K(be,"INVERSE_MOVE",{U:"U'","U'":"U",U2:"U2",R:"R'","R'":"R",R2:"R2",F:"F'","F'":"F",F2:"F2"}),K(be,"OPPOSITE_COLORS",{W:"Y",Y:"W",G:"B",B:"G",R:"O",O:"R"});let nr=be;const xi=["U","D","F","B","L","R"],El=["U","U'","U2","D","D'","D2","F","F'","F2","B","B'","B2","L","L'","L2","R","R'","R2","Uw","Uw'","Uw2","Dw","Dw'","Dw2","Fw","Fw'","Fw2","Bw","Bw'","Bw2","Lw","Lw'","Lw2","Rw","Rw'","Rw2"];class Zr{static getPermutations(){if(this.permutations)return this.permutations;const t=new or(4),e=new dn(t),n=()=>{var u;const o=new ze(t).scan4x4CenterPieces(),l=new Array(24).fill(-1);for(const f of o){const c=xi.indexOf(f.face)*4+(f.row*2+f.col),d=(u=f.cubie.userData)==null?void 0:u.initialCenterIndex;d!==void 0&&(l[c]=d)}return l},i=()=>{const o=new ze(t).scan4x4CenterPieces();for(const l of o){const f=xi.indexOf(l.face)*4+(l.row*2+l.col);l.cubie.userData.initialCenterIndex=f}},s={};for(const a of El){t.group.children.length=0,t.cubies.length=0;const o=new or(4);t.group.add(...o.group.children),t.cubies=o.cubies,i();const l=ar.parseAlgorithm(a,4);for(const h of l)e.applyMoveInstant(h);const u=n(),f=new Array(24).fill(0);for(let h=0;h<24;h++){const c=u[h];f[c]=h}s[a]=f}return this.permutations=s,s}static getWhiteBitmask(t){const n=new ze(t).scan4x4CenterPieces();let i=0;for(const s of n)if(s.color==="W"){const o=xi.indexOf(s.face)*4+(s.row*2+s.col);i|=1<<o}return i}static applyMove(t,e){let n=0;for(let i=0;i<24;i++)t&1<<i&&(n|=1<<e[i]);return n}static solve(t,e=["D","U"]){const n=this.getWhiteBitmask(t),i=this.getPermutations(),s=new Map;for(const c of e){const d=xi.indexOf(c);s.set(15<<d*4,c)}for(const[c,d]of s.entries())if((n&c)===c)return{algorithm:[],targetFace:d};const a=[n],o=new Map;o.set(n,{move:"",parent:-1});let l=-1,u=e[0];for(;a.length>0;){const c=a.shift();let d=!1;for(const[p,v]of s.entries())if((c&p)===p){l=c,u=v,d=!0;break}if(d)break;for(const p of El){const v=this.applyMove(c,i[p]);o.has(v)||(o.set(v,{move:p,parent:c}),a.push(v))}}if(l===-1)return{algorithm:[],targetFace:e[0]};const f=[];let h=l;for(;h!==n;){const c=o.get(h);f.unshift(c.move),h=c.parent}return{algorithm:f,targetFace:u}}static explainCurrentState(t,e,n=0){const a=new ze(t).scan4x4CenterPieces().filter(v=>v.color==="W"),o={U:[],D:[],F:[],B:[],R:[],L:[]};a.forEach(v=>o[v.face].push(v));for(const[v,m]of Object.entries(o))if(m.length===4)return{title:"🎉 白センター4マス（2×2）が完成しました！",subtitle:`【${v}面】に中央4マスが綺麗に揃いました！`,description:`白の中央ブロック（2×2）の作成に成功しました！
4×4リダクション解法の最重要ステップ「最初のセンター」のクリアです！
次は、この白の真裏（反対側）にある「黄色センター」を作っていきましょう！`,advice:"白センターを下（底面）に向けて持つと、上面に黄色センターが作りやすくなります。",targets:m.map(x=>({x:x.grid.x,y:x.grid.y,z:x.grid.z,face:x.face,role:"anchor",label:"完成"}))};const l=[];for(const[v,m]of Object.entries(o)){const g=v;if(m.length>=2){const x=m[0],_=m[1];(x.row===_.row||x.col===_.col)&&l.push({face:g,pieces:[x,_]})}}const u={U:"上面(黄)",D:"底面(白)",F:"前面(緑)",B:"後面(青)",L:"左面(橙)",R:"右面(赤)"};if(l.length>=2){const v=l[0],m=l[1],g=[...v.pieces.map(x=>({x:x.grid.x,y:x.grid.y,z:x.grid.z,face:x.face,role:"source",label:"白バー1"})),...m.pieces.map(x=>({x:x.grid.x,y:x.grid.y,z:x.grid.z,face:x.face,role:"destination",label:"白バー2"}))];return{title:"⚡ 最終合体: 2本の白バー（1×2）を並べる！",subtitle:`白バーが2本完成！あとは並べて合体させるだけ（残り ${n} 手）`,description:`1本目の白バーが【${u[v.face]}】、2本目が【${u[m.face]}】にあります。
向きを揃えて内層回転（スライス）で合流させると、白センター4枚が一気に完成します！${e?`

▶ 次の手: 【 ${e} 】を回しましょう！`:""}`,advice:"バー同士を同じ面で横並びにするイメージです。",targets:g}}if(l.length===1){const v=l[0],m=a.filter(_=>!v.pieces.includes(_)),g=[...v.pieces.map(_=>({x:_.grid.x,y:_.grid.y,z:_.grid.z,face:_.face,role:"anchor",label:"1本目バー"})),...m.map((_,y)=>({x:_.grid.x,y:_.grid.y,z:_.grid.z,face:_.face,role:y===0?"source":"destination",label:`白パーツ${y+1}`}))],x=m.map(_=>_.locationLabel).join(" と ");return{title:"🎯 ステップ2: 2本目の白バー（1×2）を作る",subtitle:`1本目のバーが完成！残りの2枚を隣同士に合体（残り ${n} 手）`,description:`1本目のバーが【${u[v.face]}】に完成しています！
残りの白パーツ2枚は【${x}】にあります。
この2枚を隣同士に合わせて「2本目のバー」を作りましょう！${e?`

▶ 次の手: 【 ${e} 】を回しましょう！`:""}`,advice:"すでにできている1本目のバーを壊さない角度に逃がしながら回します。",targets:g}}const f=a[0],h=a[1],c=a.map((v,m)=>({x:v.grid.x,y:v.grid.y,z:v.grid.z,face:v.face,role:m<2?"source":"destination",label:`白ピース${m+1}`})),d=f?f.locationLabel:"中央",p=h?h.locationLabel:"中央";return{title:"🔰 ステップ1: まず最初の白バー（1×2）を作る",subtitle:`4×4攻略の第一歩！バラバラの白パーツから2枚を合体（残り ${n} 手）`,description:`白の中央パーツ4枚がバラバラの位置に散らばっています。
まずは、光っている【${d}】と【${p}】の2枚を隣同士（1×2の棒状）に合体させて「1本目のバー」を作りましょう！
最初の白センターを作るときは、他の面を壊す心配がないので自由に回せます！${e?`

▶ 次の手: 【 ${e} 】を回しましょう！`:""}`,advice:"「同じ列に並べて内層回転(Rwなど)で寄せる」のが合体の基本テクニックです。",targets:c}}}K(Zr,"permutations",null);class An{static optimize(t){if(!t||!t.trim())return"";let e=t.trim().split(/\s+/).filter(i=>i.length>0),n=!0;for(;n;){n=!1;const i=e.map(a=>this.parseToken(a)).filter(a=>a!==null),s=[];for(let a=0;a<i.length;a++){const o=i[a],l=this.LAYER_MAP[o.base];if(!l){s.push(o);continue}let u=!1;for(let f=s.length-1;f>=0;f--){const h=s[f],c=this.LAYER_MAP[h.base];if(!c||c.axis!==l.axis)break;if(h.base===o.base){const d=(h.amount+o.amount)%4;d===0?s.splice(f,1):h.amount=d,u=!0,n=!0;break}if(c.mask&l.mask)break}u||s.push(o)}e=s.map(a=>this.formatToken(a)).filter(Boolean)}return e.join(" ")}static parseToken(t){if(!t)return null;let e=t,n=1;return t.endsWith("2'")||t.endsWith("2")?(n=2,e=t.replace(/2'?$/,"")):t.endsWith("'")&&(n=3,e=t.replace(/'$/,"")),{base:e,amount:n}}static formatToken(t){const e=(t.amount%4+4)%4;return e===0?"":e===1?t.base:e===2?`${t.base}2`:e===3?`${t.base}'`:t.base}}K(An,"LAYER_MAP",{U:{axis:"Y",mask:1,sign:1},Uw:{axis:"Y",mask:3,sign:1},"2U":{axis:"Y",mask:2,sign:1},D:{axis:"Y",mask:8,sign:-1},Dw:{axis:"Y",mask:12,sign:-1},"2D":{axis:"Y",mask:4,sign:-1},R:{axis:"X",mask:1,sign:1},Rw:{axis:"X",mask:3,sign:1},"2R":{axis:"X",mask:2,sign:1},L:{axis:"X",mask:8,sign:-1},Lw:{axis:"X",mask:12,sign:-1},"2L":{axis:"X",mask:4,sign:-1},F:{axis:"Z",mask:1,sign:1},Fw:{axis:"Z",mask:3,sign:1},"2F":{axis:"Z",mask:2,sign:1},B:{axis:"Z",mask:8,sign:-1},Bw:{axis:"Z",mask:12,sign:-1},"2B":{axis:"Z",mask:4,sign:-1}});const Qs="Rw2 B2 U2 Lw U2 Rw' U2 Rw U2 F2 Rw F2 Lw' B2 Rw2",bl="2R2 U2 2R2 Uw2 2R2 Uw2",wn="R U R' F R' F' R",Cg=["UF","UB","UL","UR","DF","DB","DL","DR","FL","FR","BL","BR"],mi={FR:"",UF:"F",UR:"R'",DF:"F'",DR:"R",BR:"R2",FL:"F2",UL:"U' F",UB:"U2 F",DL:"D F'",DB:"D2 F'",BL:"B' U2 F"},gi={FL:"",UL:"L",DL:"L'",BL:"L2",UF:"U L",UR:"U2 L",UB:"U' L",DF:"D' L'",DR:"D2 L'",DB:"D L'",BR:"B U' L"},Vr={UF:"",UR:"U",UB:"U2",UL:"U'",BR:"B U2",BL:"B' U2",DB:"B2 U2",DF:"D2 B2 U2",DR:"D B2 U2",DL:"D' B2 U2"};class wl{static cloneCube(t){return t.cloneWithStickers()}static executeInstant(t,e,n){if(!n||!n.trim())return;const i=ar.parseAlgorithm(n,4);for(const s of i)e.applyMoveInstant(s)}static solveCenterMaskBFS(t,e,n,i){const s=Zr.getPermutations(),a=(x,_)=>{const y=_.split(" ");let w=x;for(const T of y){const b=s[T];if(!b)continue;let C=0;for(let L=0;L<24;L++)w&1<<L&&(C|=1<<b[L]);w=C}return w},l=15<<xi.indexOf(n)*4,f=new ze(t).scan4x4CenterPieces();let h=0;for(const x of f)if(x.color===e){const y=xi.indexOf(x.face)*4+(x.row*2+x.col);h|=1<<y}if((h&l)===l)return[];const c=[h],d=new Map;d.set(h,{macro:"",parent:-1});let p=-1,v=0;for(;v<c.length;){const x=c[v++];if((x&l)===l){p=x;break}for(const _ of i){const y=a(x,_);d.has(y)||(d.set(y,{macro:_,parent:x}),c.push(y))}}if(p===-1)return[];const m=[];let g=p;for(;g!==h;){const x=d.get(g);m.unshift(...x.macro.split(" ")),g=x.parent}return m}static solveYellowCenter(t){const e=["U","U'","U2","Rw U Rw'","Rw U' Rw'","Rw U2 Rw'","Rw' U Rw","Rw' U' Rw","Rw' U2 Rw","Lw U Lw'","Lw U' Lw'","Lw U2 Lw'","Lw' U Lw","Lw' U' Lw","Lw' U2 Lw","Fw U Fw'","Fw U' Fw'","Fw U2 Fw'","Fw' U Fw","Fw' U' Fw","Fw' U2 Fw","Bw U Bw'","Bw U' Bw'","Bw U2 Bw'","Bw' U Bw","Bw' U' Bw","Bw' U2 Bw","F","F'","F2","B","B'","B2","R","R'","R2","L","L'","L2"];return this.solveCenterMaskBFS(t,"Y","U",e)}static solveSideCenters(t,e){const n=[],i=["F","F'","F2","R","R'","R2","B","B'","B2","L","L'","L2","Uw F Uw'","Uw F' Uw'","Uw F2 Uw'","Uw' F Uw","Uw' F' Uw","Uw' F2 Uw","Uw2 F Uw2","Uw2 F' Uw2","Uw2 F2 Uw2","Dw F Dw'","Dw F' Dw'","Dw F2 Dw'","Dw' F Dw","Dw' F' Dw","Dw' F2 Dw","Dw2 F Dw2","Dw2 F' Dw2","Dw2 F2 Dw2"],s=this.solveCenterMaskBFS(t,"G","F",i);s.length>0&&(this.executeInstant(t,e,s.join(" ")),n.push(...s));const a=["R","R'","R2","B","B'","B2","L","L'","L2","Uw R Uw'","Uw R' Uw'","Uw R2 Uw'","Uw' R Uw","Uw' R' Uw","Uw' R2 Uw","Uw2 R Uw2","Uw2 R' Uw2","Uw2 R2 Uw2","Dw R Dw'","Dw R' Dw'","Dw R2 Dw'","Dw' R Dw","Dw' R' Dw","Dw' R2 Dw","Dw2 R Dw2","Dw2 R' Dw2","Dw2 R2 Dw2"],o=this.solveCenterMaskBFS(t,"R","R",a);o.length>0&&(this.executeInstant(t,e,o.join(" ")),n.push(...o));const l=["B","B'","B2","L","L'","L2","Uw B Uw'","Uw B' Uw'","Uw B2 Uw'","Uw' L Uw","Uw' L' Uw","Uw' L2 Uw","Dw' B Dw","Dw' B' Dw","Dw' B2 Dw","Dw L Dw'","Dw L' Dw'","Dw L2 Dw'"],u=this.solveCenterMaskBFS(t,"B","B",l);return u.length>0&&(this.executeInstant(t,e,u.join(" ")),n.push(...u)),n}static analyzeEdges(t){const n=new ze(t).scan4x4Edges(),i=new Map;for(const o of n)i.has(o.slotName)||i.set(o.slotName,[]),i.get(o.slotName).push(o);const s=new Set,a=[];for(const o of Cg){const l=i.get(o)||[];if(l.length===2&&l[0].colorKey===l[1].colorKey){const u=l[0].colors[0],f=l[1].colors.find(h=>h.face===u.face);if(f&&f.color===u.color){s.add(o);continue}}a.push(o)}return{pieces:n,pairedSlots:s,unpairedSlots:a}}static solveAllEdges(t,e){const n=[],i=s=>{const a=s.trim();a&&(this.executeInstant(t,e,a),n.push(...a.split(/\s+/)))};for(let s=0;s<30;s++){const a=this.analyzeEdges(t);if(a.unpairedSlots.length===0)break;if(a.unpairedSlots.length===1){const x=a.unpairedSlots[0],y={UF:"",UR:"U",UB:"U2",UL:"U'",FR:"F'",FL:"F",DF:"F2",DR:"R2 U",DL:"L2 U'",DB:"B2 U2",BR:"R U",BL:"L' U'"}[x]||"";i(y),i(Qs);break}if(a.unpairedSlots.length===2){const[x]=a.unpairedSlots;mi[x]&&i(mi[x]);const y=this.analyzeEdges(t).unpairedSlots.find(b=>b!=="FR");y&&gi[y]&&i(gi[y]);const w=[`2U' ${wn} 2U`,`${wn} 2U' ${wn} 2U`,`2D ${wn} 2D'`,`${wn} 2D ${wn} 2D'`];let T=!1;for(const b of w){const C=this.cloneCube(t),L=new dn(C);if(L.isTracking=!1,this.executeInstant(C,L,b),this.analyzeEdges(C).unpairedSlots.length===0){i(b),T=!0;break}}if(T)break;i(`2U' ${wn} 2U`);continue}const o=new Set(a.unpairedSlots),l=a.pieces.filter(x=>o.has(x.slotName));let u=null,f=null;for(let x=0;x<l.length&&!u;x++)for(let _=x+1;_<l.length;_++)if(l[x].colorKey===l[_].colorKey&&l[x].slotName!==l[_].slotName){u=l[x],f=l[_];break}if(!u||!f){const[x]=a.unpairedSlots;mi[x]&&i(mi[x]);const y=this.analyzeEdges(t).unpairedSlots.find(b=>b!=="FR");y&&gi[y]&&i(gi[y]);const T=this.analyzeEdges(t).unpairedSlots.find(b=>b!=="FR"&&b!=="FL");T&&Vr[T]&&i(Vr[T]),i("2U' R U' R' 2U");continue}const h=u.colorKey;mi[u.slotName]&&i(mi[u.slotName]);const c=this.analyzeEdges(t),d=c.pieces.find(x=>x.colorKey===h&&x.slotName!=="FR"&&!c.pairedSlots.has(x.slotName));if(!d)continue;gi[d.slotName]&&i(gi[d.slotName]);const p=x=>{for(const[_,y]of[["uw_prime","2U'"],["dw","2D"]]){const w=this.cloneCube(x),T=new dn(w);if(T.isTracking=!1,this.executeInstant(w,T,y),this.analyzeEdges(w).pairedSlots.has("FR"))return _}return null};let v=p(t);v||(i(wn),v=p(t));const g=this.analyzeEdges(t).unpairedSlots.find(x=>x!=="FR"&&x!=="FL");g&&Vr[g]&&i(Vr[g]),i(v==="dw"?"2D R U' R' 2D'":"2U' R U' R' 2U")}return n}static extract3x3FaceletFrom4x4(t){const e=t.cubieSize+t.gap,n=1.5,i={[St.FRONT]:"f",[St.RIGHT]:"r",[St.UP]:"u",[St.DOWN]:"d",[St.LEFT]:"l",[St.BACK]:"b"},s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],a=(v,m,g,x)=>{var _;for(const y of t.cubies){const w=Math.round(y.position.x/e+n),T=Math.round(y.position.y/e+n),b=Math.round(y.position.z/e+n);if(!(w!==v||T!==m||b!==g)&&Array.isArray(y.material))for(let C=0;C<y.material.length;C++){const M=(_=y.material[C].userData)==null?void 0:_.originalColor;if(!M||M===St.INTERNAL)continue;if(s[C].clone().applyQuaternion(y.quaternion).normalize().dot(x)>.8)return i[M]||"f"}}return"f"},o=[0,1,3];let l="";const u=new R(0,0,1);for(const v of[3,1,0])for(const m of o)l+=a(m,v,3,u);const f=new R(1,0,0);for(const v of[3,1,0])for(const m of[3,1,0])l+=a(3,v,m,f);const h=new R(0,1,0);for(const v of o)for(const m of o)l+=a(m,3,v,h);const c=new R(0,-1,0);for(const v of[3,1,0])for(const m of o)l+=a(m,0,v,c);const d=new R(-1,0,0);for(const v of[3,1,0])for(const m of o)l+=a(0,v,m,d);const p=new R(0,0,-1);for(const v of[3,1,0])for(const m of[3,1,0])l+=a(m,v,0,p);return l}static convert3x3ToOuterOnly(t){const e=t.replace(/prime/gi,"'").replace(/[()[\]]/g," ").trim().split(/\s+/).filter(Boolean);let n={U:"U",D:"D",F:"F",B:"B",R:"R",L:"L"};const i=()=>{const c={...n};n={U:c.U,D:c.D,F:c.R,R:c.B,B:c.L,L:c.F}},s=()=>{i(),i(),i()},a=()=>{const c={...n};n={R:c.R,L:c.L,U:c.F,F:c.D,D:c.B,B:c.U}},o=()=>{a(),a(),a()},l=()=>{const c={...n};n={F:c.F,B:c.B,R:c.U,D:c.R,L:c.D,U:c.L}},u=()=>{l(),l(),l()},f=[],h=(c,d)=>{f.push(`${n[c]}${d}`)};for(const c of e){const d=c.endsWith("2"),p=c.endsWith("'"),v=c.replace(/[2']$/,""),m=d?2:1;if(/^[URFDLB]$/.test(v))h(v,d?"2":p?"'":"");else if(/^[urfdlb]$/.test(v))for(let g=0;g<m;g++)v==="d"?(h("U",p?"'":""),p?i():s()):v==="u"?(h("D",p?"'":""),p?s():i()):v==="r"?(h("L",p?"'":""),p?o():a()):v==="l"?(h("R",p?"'":""),p?a():o()):v==="f"?(h("B",p?"'":""),p?u():l()):v==="b"&&(h("F",p?"'":""),p?l():u());else if(v==="M")for(let g=0;g<m;g++)p?(h("R","'"),h("L",""),a()):(h("R",""),h("L","'"),o());else if(v==="E")for(let g=0;g<m;g++)p?(h("U","'"),h("D",""),i()):(h("U",""),h("D","'"),s());else if(v==="S")for(let g=0;g<m;g++)p?(h("F",""),h("B","'"),u()):(h("F","'"),h("B",""),l())}return An.optimize(f.join(" ")).split(/\s+/).filter(Boolean)}static solve3x3StageWithParity(t,e){const n=[{name:"none",prefix:""},{name:"pll",prefix:bl},{name:"oll",prefix:Qs},{name:"oll+pll",prefix:`${Qs} ${bl}`}],i="fffffffffrrrrrrrrruuuuuuuuudddddddddlllllllllbbbbbbbbb";for(const s of n){const a=this.cloneCube(t),o=new dn(a);o.isTracking=!1,s.prefix&&this.executeInstant(a,o,s.prefix);const l=this.extract3x3FaceletFrom4x4(a);if(l===i)return s.prefix?(this.executeInstant(t,e,s.prefix),s.prefix.split(/\s+/).filter(Boolean)):[];try{const u=mc(l);if(typeof u!="string"||!u.trim())continue;const f=this.convert3x3ToOuterOnly(u);if(f.length===0)continue;const h=this.cloneCube(a),c=new dn(h);if(c.isTracking=!1,this.executeInstant(h,c,f.join(" ")),!new ze(h).isSolved())continue;let d=f;try{const v=f.slice().reverse().map(g=>lr.invertMove(g)).join(" "),m=$o.solve(v,"kociemba");if(typeof m=="string"&&m.trim().length>0){const g=this.convert3x3ToOuterOnly(m);if(g.length>0&&g.length<d.length){const x=this.cloneCube(a),_=new dn(x);_.isTracking=!1,this.executeInstant(x,_,g.join(" ")),new ze(x).isSolved()&&(d=g)}}}catch{}const p=[...s.prefix?s.prefix.split(/\s+/).filter(Boolean):[],...d];return this.executeInstant(t,e,p.join(" ")),p}catch{}}return null}static solve(t){const e=this.cloneCube(t),n=new dn(e);n.isTracking=!1;const i=[],s=Zr.solve(e,["D"]);if(s.algorithm.length>0){const h=An.optimize(s.algorithm.join(" ")),c=h.split(/\s+/).filter(Boolean);if(c.length>0){const d=Zr.explainCurrentState(e,c[0],c.length);i.push({id:"dyn-4x4-p1-white",title:`Step 1: 白センター（${c.length}手）`,subtitle:"底面に白の中央2×2ブロックを揃えます",phaseName:`1/5 白センター（${c.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"centers",targetBlockHint:d.advice,targetStickers:d.targets,goal:"白センター4マスを底面(D面)に揃える",explanation:"白センターを底面に揃えます。",steps:c.map(p=>({moveNotation:p,explanation:p.includes("w")?"2層同時回転で白センターを合体":"外層で位置合わせ"}))}),this.executeInstant(e,n,h)}}const a=this.solveYellowCenter(e);if(a.length>0){const h=An.optimize(a.join(" ")),c=h.split(/\s+/).filter(Boolean);if(c.length>0){const p=new ze(e).scan4x4CenterPieces().filter(v=>v.color==="Y").map(v=>({x:v.grid.x,y:v.grid.y,z:v.grid.z,face:v.face,role:"source",label:"黄センター"}));i.push({id:"dyn-4x4-p2-yellow",title:`Step 2: 黄センター（${c.length}手）`,subtitle:"白を崩さずに上面へ黄色センターを集めます",phaseName:`2/5 黄センター（${c.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"centers",targetStickers:p,goal:"上面(U面)に黄色センター4マスを揃える",explanation:"白センターを保ったまま上面に黄色センターを揃えます。",steps:c.map(v=>({moveNotation:v,explanation:v.includes("w")?"上げて逃がして戻す定石スライス":"上面で黄色の位置調整"}))}),this.executeInstant(e,n,h)}}const o=this.solveSideCenters(e,n);if(o.length>0){const h=An.optimize(o.join(" ")),c=h.split(/\s+/).filter(Boolean);c.length>0&&i.push({id:"dyn-4x4-p3-sides",title:`Step 3: 側面4面センター（${c.length}手）`,subtitle:"緑・赤・青・橙のセンターを順に完成させます",phaseName:`3/5 側面センター（${c.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"centers",goal:"残り4面のセンターをすべて揃える",explanation:"白・黄を壊さずに側面4面のセンターを完成させます。",steps:c.map(d=>({moveNotation:d,explanation:d.includes("w")?"横スライスで側面センターを合体":"側面を回してバーを揃える"}))})}const l=this.solveAllEdges(e,n);if(l.length>0){const h=An.optimize(l.join(" ")),c=h.split(/\s+/).filter(Boolean);c.length>0&&i.push({id:"dyn-4x4-p4-edges",title:`Step 4: エッジペアリング（${c.length}手）`,subtitle:"12組のエッジをすべて合体させて3×3化します",phaseName:`4/5 エッジ合体（${c.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"edges",goal:"12組のエッジをすべてペアリングする",explanation:"センターを保ちながら12組のエッジを合体させます。",steps:c.map(d=>({moveNotation:d,explanation:d.includes("w")?"スライス回転でエッジ合体＆センター復帰":"外層でエッジをセット＆退避"}))})}const u=this.solve3x3StageWithParity(e,n);if(u===null)return null;if(u.length>0){const h=An.optimize(u.join(" ")),c=h.split(/\s+/).filter(Boolean);c.length>0&&i.push({id:"dyn-4x4-p5-3x3",title:`Step 5: 3×3仕上げ＆パリティ解消（${c.length}手）`,subtitle:"Kociemba最短探索で6面完全完成へ！",phaseName:`5/5 3×3仕上げ（${c.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"all",goal:"6面すべてを完全に揃える",explanation:"3×3として最短手順で6面完成へ導きます（必要に応じてパリティも自動解消）。",steps:c.map(d=>({moveNotation:d,explanation:d.includes("w")||d.startsWith("2")?"4×4パリティ解消アルゴリズム":"3×3最短仕上げ回転"}))})}const f=i.reduce((h,c)=>h+c.steps.length,0);return f===0?null:{totalMoves:f,items:i}}}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Li;(function(r){r.Unimplemented="UNIMPLEMENTED",r.Unavailable="UNAVAILABLE"})(Li||(Li={}));class to extends Error{constructor(t,e,n){super(t),this.message=t,this.code=e,this.data=n}}const Pg=r=>{var t,e;return r!=null&&r.androidBridge?"android":!((e=(t=r==null?void 0:r.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||e===void 0)&&e.bridge?"ios":"web"},Lg=r=>{const t=r.CapacitorCustomPlatform||null,e=r.Capacitor||{},n=e.Plugins=e.Plugins||{},i=()=>t!==null?t.name:Pg(r),s=()=>i()!=="web",a=h=>{const c=u.get(h);return!!(c!=null&&c.platforms.has(i())||o(h))},o=h=>{var c;return(c=e.PluginHeaders)===null||c===void 0?void 0:c.find(d=>d.name===h)},l=h=>r.console.error(h),u=new Map,f=(h,c={})=>{const d=u.get(h);if(d)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),d.proxy;const p=i(),v=o(h);let m;const g=async()=>(!m&&p in c?m=typeof c[p]=="function"?m=await c[p]():m=c[p]:t!==null&&!m&&"web"in c&&(m=typeof c.web=="function"?m=await c.web():m=c.web),m),x=(C,L)=>{var M,E;if(v){const D=v==null?void 0:v.methods.find(B=>L===B.name);if(D)return D.rtype==="promise"?B=>e.nativePromise(h,L.toString(),B):(B,V)=>e.nativeCallback(h,L.toString(),B,V);if(C)return(M=C[L])===null||M===void 0?void 0:M.bind(C)}else{if(C)return(E=C[L])===null||E===void 0?void 0:E.bind(C);throw new to(`"${h}" plugin is not implemented on ${p}`,Li.Unimplemented)}},_=C=>{let L;const M=(...E)=>{const D=g().then(B=>{const V=x(B,C);if(V){const $=V(...E);return L=$==null?void 0:$.remove,$}else throw new to(`"${h}.${C}()" is not implemented on ${p}`,Li.Unimplemented)});return C==="addListener"&&(D.remove=async()=>L()),D};return M.toString=()=>`${C.toString()}() { [capacitor code] }`,Object.defineProperty(M,"name",{value:C,writable:!1,configurable:!1}),M},y=_("addListener"),w=_("removeListener"),T=(C,L)=>{const M=y({eventName:C},L).then(B=>B),E=async()=>{const B=await M;await w({eventName:C,callbackId:B})},D=new Promise(B=>M.then(()=>B({remove:E})));return D.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await E()},D},b=new Proxy({},{get(C,L){switch(L){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return v?T:y;case"removeListener":return w;default:return _(L)}}});return n[h]=b,u.set(h,{name:h,proxy:b,platforms:new Set([...Object.keys(c),...v?[p]:[]])}),b};return e.convertFileSrc||(e.convertFileSrc=h=>h),e.getPlatform=i,e.handleError=l,e.isNativePlatform=s,e.isPluginAvailable=a,e.registerPlugin=f,e.Exception=to,e.DEBUG=!!e.DEBUG,e.isLoggingEnabled=!!e.isLoggingEnabled,e},Ug=r=>r.Capacitor=Lg(r),cr=Ug(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),fs=cr.registerPlugin;class fa{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,e){let n=!1;this.listeners[t]||(this.listeners[t]=[],n=!0),this.listeners[t].push(e);const s=this.windowListeners[t];s&&!s.registered&&this.addWindowListener(s),n&&this.sendRetainedArgumentsForEvent(t);const a=async()=>this.removeListener(t,e);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,e,n){const i=this.listeners[t];if(!i){if(n){let s=this.retainedEventArguments[t];s||(s=[]),s.push(e),this.retainedEventArguments[t]=s}return}i.forEach(s=>s(e))}hasListeners(t){var e;return!!(!((e=this.listeners[t])===null||e===void 0)&&e.length)}registerWindowListener(t,e){this.windowListeners[e]={registered:!1,windowEventName:t,pluginEventName:e,handler:n=>{this.notifyListeners(e,n)}}}unimplemented(t="not implemented"){return new cr.Exception(t,Li.Unimplemented)}unavailable(t="not available"){return new cr.Exception(t,Li.Unavailable)}async removeListener(t,e){const n=this.listeners[t];if(!n)return;const i=n.indexOf(e);i!==-1&&this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const e=this.retainedEventArguments[t];e&&(delete this.retainedEventArguments[t],e.forEach(n=>{this.notifyListeners(t,n)}))}}const Al=r=>encodeURIComponent(r).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Tl=r=>r.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Dg extends fa{async getCookies(){const t=document.cookie,e={};return t.split(";").forEach(n=>{if(n.length<=0)return;let[i,s]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Tl(i).trim(),s=Tl(s).trim(),e[i]=s}),e}async setCookie(t){try{const e=Al(t.key),n=Al(t.value),i=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",s=(t.path||"/").replace("path=",""),a=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${e}=${n||""}${i}; path=${s}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const e of t)document.cookie=e.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}fs("CapacitorCookies",{web:()=>new Dg});const Fg=async r=>new Promise((t,e)=>{const n=new FileReader;n.onload=()=>{const i=n.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>e(i),n.readAsDataURL(r)}),Ig=(r={})=>{const t=Object.keys(r);return Object.keys(r).map(i=>i.toLocaleLowerCase()).reduce((i,s,a)=>(i[s]=r[t[a]],i),{})},Og=(r,t=!0)=>r?Object.entries(r).reduce((n,i)=>{const[s,a]=i;let o,l;return Array.isArray(a)?(l="",a.forEach(u=>{o=t?encodeURIComponent(u):u,l+=`${s}=${o}&`}),l.slice(0,-1)):(o=t?encodeURIComponent(a):a,l=`${s}=${o}`),`${n}&${l}`},"").substr(1):null,Ng=(r,t={})=>{const e=Object.assign({method:r.method||"GET",headers:r.headers},t),i=Ig(r.headers)["content-type"]||"";if(typeof r.data=="string")e.body=r.data;else if(i.includes("application/x-www-form-urlencoded")){const s=new URLSearchParams;for(const[a,o]of Object.entries(r.data||{}))s.set(a,o);e.body=s.toString()}else if(i.includes("multipart/form-data")||r.data instanceof FormData){const s=new FormData;if(r.data instanceof FormData)r.data.forEach((o,l)=>{s.append(l,o)});else for(const o of Object.keys(r.data))s.append(o,r.data[o]);e.body=s;const a=new Headers(e.headers);a.delete("content-type"),e.headers=a}else(i.includes("application/json")||typeof r.data=="object")&&(e.body=JSON.stringify(r.data));return e};class Bg extends fa{async request(t){const e=Ng(t,t.webFetchExtra),n=Og(t.params,t.shouldEncodeUrlParams),i=n?`${t.url}?${n}`:t.url,s=await fetch(i,e),a=s.headers.get("content-type")||"";let{responseType:o="text"}=s.ok?t:{};a.includes("application/json")&&(o="json");let l,u;switch(o){case"arraybuffer":case"blob":u=await s.blob(),l=await Fg(u);break;case"json":l=await s.json();break;case"document":case"text":default:l=await s.text()}const f={};return s.headers.forEach((h,c)=>{f[c]=h}),{data:l,headers:f,status:s.status,url:s.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}fs("CapacitorHttp",{web:()=>new Bg});var Rl;(function(r){r.Dark="DARK",r.Light="LIGHT",r.Default="DEFAULT"})(Rl||(Rl={}));var Cl;(function(r){r.StatusBar="StatusBar",r.NavigationBar="NavigationBar"})(Cl||(Cl={}));class zg extends fa{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}fs("SystemBars",{web:()=>new zg});const eo=fs("Solver4x4");class Kn{static isAvailable(){return cr.isNativePlatform()&&cr.isPluginAvailable("Solver4x4")}static async isReady(){if(!this.isAvailable())return!1;try{return!!(await eo.isReady()).ready}catch{return!1}}static warmup(){!this.isAvailable()||this.warmupStarted||(this.warmupStarted=!0,eo.warmup().catch(t=>{console.warn("[NativeSolver4x4] warmup warning:",t),this.warmupStarted=!1}))}static async solve(t,e="god"){return!this.isAvailable()||!t||t.length!==96?null:await eo.solve({facelet:t,mode:e})}}K(Kn,"warmupStarted",!1);class kg{constructor(t,e){K(this,"cube");K(this,"rotator");K(this,"scanner");K(this,"solveMethod","optimal");this.cube=t,this.rotator=e,this.scanner=new ze(t)}async solveCurrentCubeAsync(t,e="god"){return this.scanner.isSolved()?{totalMoves:0,items:[]}:this.cube.size===3?this.solve3x3():this.cube.size===2?this.solve2x2():this.cube.size===4?this.solve4x4Async(t,e):null}solveCurrentCube(){return this.scanner.isSolved()?{totalMoves:0,items:[]}:this.cube.size===3?this.solve3x3():this.cube.size===2?this.solve2x2():this.cube.size===4?this.solve4x4():null}async solve4x4Async(t,e="god"){const n=performance.now();if(t&&t({current:0,total:1,percent:20,bestMovesCount:null,elapsedMs:0}),await new Promise(s=>setTimeout(s,25)),Kn.isAvailable())try{const s=this.scanner.scan4x4TPRString();if(s&&s.length===96){const a=await Kn.solve(s,e);if(a&&a.solution){const o=a.solution.trim().split(/\s+/).filter(f=>/^[1-4]?[URFDLB]w?[2']?$/i.test(f)),u=An.optimize(o.join(" ")).split(/\s+/).filter(Boolean);if(u.length>0){t&&t({current:1,total:1,percent:100,bestMovesCount:u.length,elapsedMs:Math.round(performance.now()-n)});const f=this.createLectureItem({id:"dyn-4x4-native-tpr",title:`4×4 最短解法（全${u.length}手）`,subtitle:"Three-Phase ネイティブ解析による最短6面完成手順",phaseName:`4×4 最短解法（全${u.length}手）`,category:"roadmap",cubeSize:4,algorithm:u.join(" "),focusMode:"all",goal:"4×4キューブを最短手数で一気に6面完全完成させる",explanation:`Android ネイティブの Three-Phase ソルバーにより導出された最短解法（全${u.length}手）です。`});return{totalMoves:u.length,items:[f]}}}}}catch(s){const a=String((s==null?void 0:s.message)||s||"");if(a.includes("Solver returned error"))return console.warn("[CubeSolver] Native 4x4 solver rejected invalid cube state:",a),null;console.warn("[CubeSolver] Native 4x4 solver failed, falling back to ReductionSolver4x4:",s)}const i=wl.solve(this.cube);return i&&i.items.length>0?(t&&t({current:1,total:1,percent:100,bestMovesCount:i.totalMoves,elapsedMs:Math.round(performance.now()-n)}),{totalMoves:i.totalMoves,items:i.items}):null}solve2x2(){let t=[];try{const n=nr.extractCubeState(this.cube);if(nr.isStateSolved(n))return{totalMoves:0,items:[]};const i=nr.solve(n,11);i&&i.length>0&&(t=i,console.log(`[CubeSolver] 2×2 BFSステッカー直接解析で神の手発見: ${t.join(" ")}`))}catch(n){console.warn("[CubeSolver] 2×2 BFS solve warning:",n)}if(t.length===0&&this.rotator&&(t=this.rotator.tracker.getOptimizedSolution()),t.length===0)return console.warn("[CubeSolver] 2x2 solution not found for current cube state."),null;const e=[];return e.push(this.createLectureItem({id:"dyn-2x2-full",title:`🚀 2×2 完全ソルブ（全${t.length}手・神の手で6面完成！）`,subtitle:"どんな崩れ方からでも、全自動で最短ルート完成へナビゲート",phaseName:"【全自動ナビ】2×2完全完成一括ソルブ",category:"roadmap",cubeSize:2,algorithm:t.join(" "),focusMode:"all",goal:"2×2キューブを6面完全完成させる",explanation:`現在のキューブの配置から計算された全${t.length}手の最短手順です。「▶ 自動再生」を押せば一気に完成まで進みます！`,fingerTrickTips:"「1手進む」で指の動きをじっくり追うこともできます！"})),{totalMoves:t.length,items:e}}solve4x4(){const t=wl.solve(this.cube);return!t||t.items.length===0?(console.warn("[CubeSolver] 4x4 ReductionSolver could not find a solution."),null):{totalMoves:t.totalMoves,items:t.items}}verifyMovesSolveCube(t){const e=this.cube.cloneWithStickers(),n=new dn(e),i=new ze(e);for(const s of t){const a=n.parseNotation(s);if(!a)return!1;n.applyMoveInstant(a)}return i.isSolved()}invertBasicMove(t){return t.endsWith("2")?t:t.endsWith("'")?t.slice(0,-1):`${t}'`}solve3x3(){const e=(this.rotator?this.rotator.tracker.getHistory():[]).join(" ");if(this.solveMethod==="optimal"&&e.trim().length>0)try{console.log("Solving 3x3 with Kociemba Two-Phase Algorithm for scramble:",e);const n=$o.solve(e,"kociemba");if(n&&typeof n=="string"){const i=this.normalizeMoves(n);if(i.length>0&&this.verifyMovesSolveCube(i)){const s=[this.createLectureItem({id:"dyn-optimal-3x3",title:`👑 神の手・最短ソルブ（わずか全${i.length}手で6面完成！）`,subtitle:"Kociemba二段階探索アルゴリズムで、極限の最短ルートを一瞬で計算",phaseName:"【神の手・最少手数】Kociemba二段階探索",category:"roadmap",cubeSize:3,algorithm:i.join(" "),focusMode:"all",goal:"最小手数（神の数字＝20手前後）で一気に6面完成させる",explanation:`Herbert Kociembaの二段階探索アルゴリズムにより計算された極限の最短解法（全${i.length}手）です！「▶ 自動再生」でお楽しみください！`,fingerTrickTips:"再生速度を2.0xや4.0xにすると、あっという間に完成する爽快感を味わえます！"})];return{totalMoves:i.length,items:s}}else console.warn("Kociemba verification failed, falling back to CFOP sticker solver")}}catch(n){console.warn("Kociemba solve error, fallback to CFOP/Scanner:",n)}try{const n=this.scanner.getSolverInputString(),i=mc(n,{partitioned:!0}),s=[];if(i.cross&&s.push(...this.normalizeMoves(i.cross.join(" "))),i.f2l&&i.f2l.forEach(l=>s.push(...this.normalizeMoves(l))),i.oll&&s.push(...this.normalizeMoves(i.oll)),i.pll&&s.push(...this.normalizeMoves(i.pll)),s.length===0||!this.verifyMovesSolveCube(s))return console.warn("[CubeSolver] 3x3 CFOP solution verification failed (possibly invalid sticker state)."),null;if(this.solveMethod==="optimal"&&s.every(l=>/^[UDLRFB][2']?$/.test(l)))try{const l=[...s].reverse().map(f=>this.invertBasicMove(f)).join(" "),u=$o.solve(l,"kociemba");if(u&&typeof u=="string"){const f=this.normalizeMoves(u);if(f.length>0&&this.verifyMovesSolveCube(f)){const h=[this.createLectureItem({id:"dyn-optimal-3x3",title:`👑 神の手・最短ソルブ（わずか全${f.length}手で6面完成！）`,subtitle:"Kociemba二段階探索アルゴリズムで、極限の最短ルートを一瞬で計算",phaseName:"【神の手・最少手数】Kociemba二段階探索",category:"roadmap",cubeSize:3,algorithm:f.join(" "),focusMode:"all",goal:"最小手数（神の数字＝20手前後）で一気に6面完成させる",explanation:`現在の盤面から Kociemba アルゴリズムで算出した最短解法（全${f.length}手）です！`})];return{totalMoves:f.length,items:h}}}}catch(l){console.warn("[CubeSolver] Derived Kociemba optimization failed, using verified CFOP:",l)}const a=[];let o=0;if(a.push(this.createLectureItem({id:"dyn-cfop-full",title:`🚀 3×3 完全ソルブ（全${s.length}手で6面完全完成！）`,subtitle:"現在の崩れ状態から、全自動で一気に6面完成へナビゲート",phaseName:"【全自動ナビ】6面完全完成一括ソルブ",category:"roadmap",cubeSize:3,algorithm:s.join(" "),focusMode:"all",goal:"3×3キューブを6面完全完成させる",explanation:`現在のキューブの配置を解析し、CFOP法（クロス・F2L・OLL・PLL）の全${s.length}手で確実に6面完成まで導きます。「▶ 自動再生」を押せば一気に完成まで進みます！`,fingerTrickTips:"速度選択ボタン（2.0x, 4.0x）でお好みのスピードに切り替えてお楽しみください！"})),i.cross&&i.cross.length>0){const l=this.normalizeMoves(i.cross.join(" "));l.length>0&&(o+=l.length,a.push(this.createLectureItem({id:"dyn-cross",title:"🧩 ソルブ Step 1: 白の十字（クロス）",subtitle:"底面の白センターと側面の色を揃える",phaseName:"【フェーズ 1/4】白クロス完成",category:"roadmap",cubeSize:3,algorithm:l.join(" "),focusMode:"cross",goal:"底面に側面センターと一致した白の十字架を作る",explanation:"現在の崩れ状態から、白のエッジを底面へ集めて完璧な白クロスを作ります。",fingerTrickTips:"矢印やガイドの手順通りに1手ずつ確実に回しましょう。"})))}if(i.f2l&&i.f2l.length>0&&i.f2l.forEach((l,u)=>{const f=this.normalizeMoves(l);f.length>0&&(o+=f.length,a.push(this.createLectureItem({id:`dyn-f2l-${u+1}`,title:`🧩 ソルブ Step 2-${u+1}: F2L スロット (${u+1}/4)`,subtitle:"コーナーとエッジを合体させて下2層を埋める",phaseName:`【フェーズ 2/4】F2Lスロット ${u+1}/4`,category:"roadmap",cubeSize:3,algorithm:f.join(" "),focusMode:"second_layer",goal:`下2層のコーナーとエッジ（スロット ${u+1}）を揃える`,explanation:"上面でコーナーとエッジをペアにし、目的のスロットへ流し込みます。",fingerTrickTips:"右手・左手のリズムを意識してスムーズに流し込みましょう。"})))}),i.oll&&i.oll.trim().length>0){const l=this.normalizeMoves(i.oll);l.length>0&&(o+=l.length,a.push(this.createLectureItem({id:"dyn-oll",title:"🧩 ソルブ Step 3: 上面を黄色一色にする (OLL)",subtitle:"上面の角と辺の向きを一撃で揃える",phaseName:"【フェーズ 3/4】OLL上面一色",category:"roadmap",cubeSize:3,algorithm:l.join(" "),focusMode:"oll",goal:"上面の9マスすべてを黄色にする",explanation:"下2層を壊さずに上面の黄色を一気に揃えるアルゴリズムです。",fingerTrickTips:"流れるような一連の手順として一気に回すのがコツです。"})))}if(i.pll&&i.pll.trim().length>0){const l=this.normalizeMoves(i.pll);l.length>0&&(o+=l.length,a.push(this.createLectureItem({id:"dyn-pll",title:"🧩 ソルブ Step 4: 6面完全完成へ導く (PLL)",subtitle:"最後のパーツ位置を合わせ、感動のゴールへ！",phaseName:"【フェーズ 4/4】PLL完全完成",category:"roadmap",cubeSize:3,algorithm:l.join(" "),focusMode:"pll",goal:"すべての面の色を正しく一致させ、キューブを完成させる",explanation:"最後の仕上げです！このアルゴリズムを回し終えると、6面すべてが完全に揃います！",fingerTrickTips:"最後まで崩さず正確に回し切りましょう！"})))}return{totalMoves:o,items:a}}catch(n){console.error("CFOP solver error:",n);const i=this.rotator?this.rotator.tracker.getOptimizedSolution():[];return i.length>0?{totalMoves:i.length,items:[this.createLectureItem({id:"dyn-fallback",title:`🧩 完全完成ソルブ（全${i.length}手）`,subtitle:"操作履歴からの最短逆手順ナビゲーション",phaseName:"【全自動ナビ】完全完成",category:"roadmap",cubeSize:3,algorithm:i.join(" "),focusMode:"all",goal:"6面を完全完成させる",explanation:"崩れ状態から最短ルートで6面完成までナビゲートします。"})]}:(console.warn("[CubeSolver] 3x3 solver failed with no fallback available."),null)}}normalizeMoves(t){return t.replace(/MPRIME2/gi,"M2").replace(/MPRIME/gi,"M'").replace(/prime/gi,"'").replace(/[()[\]]/g," ").trim().split(/\s+/).filter(e=>e.length>0)}createLectureItem(t){const n=this.normalizeMoves(t.algorithm).map(i=>({moveNotation:i,explanation:`${i} を回転させます`}));return{...t,steps:n}}are4x4CentersSolved(t){var a;const e=t.cubieSize+t.gap,n=3/2,i=[{normal:new R(0,1,0),name:"U"},{normal:new R(0,-1,0),name:"D"},{normal:new R(0,0,1),name:"F"},{normal:new R(0,0,-1),name:"B"},{normal:new R(1,0,0),name:"R"},{normal:new R(-1,0,0),name:"L"}],s=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)];for(const o of i){const l=[];for(const u of t.cubies){const f=Math.round(u.position.x/e+n),h=Math.round(u.position.y/e+n),c=Math.round(u.position.z/e+n);let d=!1;if((o.name==="U"&&h===3&&(f===1||f===2)&&(c===1||c===2)||o.name==="D"&&h===0&&(f===1||f===2)&&(c===1||c===2)||o.name==="F"&&c===3&&(f===1||f===2)&&(h===1||h===2)||o.name==="B"&&c===0&&(f===1||f===2)&&(h===1||h===2)||o.name==="R"&&f===3&&(h===1||h===2)&&(c===1||c===2)||o.name==="L"&&f===0&&(h===1||h===2)&&(c===1||c===2))&&(d=!0),!(!d||!Array.isArray(u.material)))for(let p=0;p<u.material.length;p++){const m=(a=u.material[p].userData)==null?void 0:a.originalColor;if(!m||m===St.INTERNAL)continue;s[p].clone().applyQuaternion(u.quaternion).normalize().dot(o.normal)>.8&&l.push(m)}}if(l.length!==4||!l.every(u=>u===l[0]))return!1}return!0}}const xe=["D","U","F","B","R","L"],da=[{face:"D",name:"白",hex:"#f8fafc",darkText:!0},{face:"U",name:"黄",hex:"#ffd500",darkText:!0},{face:"F",name:"緑",hex:"#009b48"},{face:"B",name:"青",hex:"#0046ad"},{face:"R",name:"赤",hex:"#b71234"},{face:"L",name:"橙",hex:"#ff5800"}],Ji={D:[95,0,0],U:[90,-10,85],F:[60,-60,45],B:[35,10,-55],R:[45,65,45],L:[65,45,75]};function no(r){const t=da.find(e=>e.face===r);return t?t.hex:"#64748b"}function ir(r){const t=da.find(e=>e.face===r);return t?t.name:r}function vc(r,t,e){let n=r/255,i=t/255,s=e/255;n=n>.04045?Math.pow((n+.055)/1.055,2.4):n/12.92,i=i>.04045?Math.pow((i+.055)/1.055,2.4):i/12.92,s=s>.04045?Math.pow((s+.055)/1.055,2.4):s/12.92;const a=(n*.4124564+i*.3575761+s*.1804375)/.95047,o=(n*.2126729+i*.7151522+s*.072175)/1,l=(n*.0193339+i*.119192+s*.9503041)/1.08883,u=m=>m>.008856?Math.cbrt(m):7.787*m+16/116,f=u(a),h=u(o),c=u(l),d=116*h-16,p=500*(f-h),v=200*(h-c);return[d,p,v]}function Jr(r,t){const e=r[0]-t[0],n=r[1]-t[1],i=r[2]-t[2];return Math.sqrt(e*e+n*n+i*i)}function Gg(r,t,e){const n=r/255,i=t/255,s=e/255,a=Math.max(n,i,s),o=Math.min(n,i,s),l=a-o;let u=0;l!==0&&(a===n?u=(i-s)/l%6:a===i?u=(s-n)/l+2:u=(n-i)/l+4,u=Math.round(u*60),u<0&&(u+=360));const f=a===0?0:l/a,h=a;if(f<.28&&(h>.4||r>100&&t>100&&e>100&&a-o<.18))return"D";if(u>=175&&u<=265&&f>.22)return"B";if(u>=72&&u<175&&f>.22)return"F";if(u>=38&&u<72&&f>.24)return"U";if((u>=15&&u<38||u<15&&t>75&&r>140)&&f>.28)return"L";if((u<15||u>=335)&&f>.26)return"R";const c=vc(r,t,e);let d="F",p=1/0;for(const v of xe){const m=Jr(c,Ji[v]);m<p&&(p=m,d=v)}return d}function Hg(r,t){var m,g;const n=t*t,i=[];for(const x of xe)for(let _=0;_<t;_++)for(let y=0;y<t;y++){const w=((g=(m=r[x])==null?void 0:m[_])==null?void 0:g[y])??Ji[x],T=t===3&&_===1&&y===1;i.push({face:x,r:_,c:y,lab:w,isPinnedCenter:T})}const s=i.length;if(t===3){const x=xe.map(T=>{var C,L;const b=(L=(C=r[T])==null?void 0:C[1])==null?void 0:L[1];return b?[...b]:[...Ji[T]]}),_=new Array(s).fill(-1),y=[];for(let T=0;T<s;T++)i[T].isPinnedCenter?_[T]=xe.indexOf(i[T].face):y.push(T);const w=n-1;for(let T=0;T<15;T++){const b=[];for(const D of y)for(let B=0;B<6;B++)b.push({idx:D,cIdx:B,dist:Jr(i[D].lab,x[B])});b.sort((D,B)=>D.dist-B.dist);const C=new Array(6).fill(0),L=new Set;for(const D of b)if(!L.has(D.idx)&&(C[D.cIdx]<w&&(_[D.idx]=D.cIdx,L.add(D.idx),C[D.cIdx]++),L.size===y.length))break;for(const D of y)if(!L.has(D)){let B=0;for(let V=1;V<6;V++)C[V]<C[B]&&(B=V);_[D]=B,C[B]++}const M=Array.from({length:6},()=>[0,0,0]),E=new Array(6).fill(0);for(let D=0;D<s;D++){const B=_[D],V=i[D].isPinnedCenter?2:1;M[B][0]+=i[D].lab[0]*V,M[B][1]+=i[D].lab[1]*V,M[B][2]+=i[D].lab[2]*V,E[B]+=V}for(let D=0;D<6;D++)E[D]>0&&(x[D]=[M[D][0]/E[D],M[D][1]/E[D],M[D][2]/E[D]])}return Pl(i,_,xe,t)}let a=xe.map(x=>[...Ji[x]]),o=new Array(s).fill(0);for(let x=0;x<15;x++){const _=[];for(let C=0;C<s;C++)for(let L=0;L<6;L++)_.push({idx:C,cIdx:L,dist:Jr(i[C].lab,a[L])});_.sort((C,L)=>C.dist-L.dist);const y=new Array(6).fill(0),w=new Set,T=new Array(s).fill(-1);for(const C of _)if(!w.has(C.idx)&&(y[C.cIdx]<n&&(T[C.idx]=C.cIdx,w.add(C.idx),y[C.cIdx]++),w.size===s))break;for(let C=0;C<s;C++)if(T[C]===-1){let L=0;for(let M=1;M<6;M++)y[M]<y[L]&&(L=M);T[C]=L,y[L]++}o=T;const b=Array.from({length:6},()=>[0,0,0]);for(let C=0;C<s;C++){const L=o[C];b[L][0]+=i[C].lab[0],b[L][1]+=i[C].lab[1],b[L][2]+=i[C].lab[2]}for(let C=0;C<6;C++)y[C]>0&&(b[C][0]/=y[C],b[C][1]/=y[C],b[C][2]/=y[C]);a=b}const l=xe.map(x=>Ji[x]),u=Array.from({length:6},(x,_)=>Array.from({length:6},(y,w)=>Jr(a[_],l[w]))),f=new Array(6).fill(!1),h=new Array(6).fill(0);let c=[0,1,2,3,4,5],d=1/0;const p=(x,_)=>{if(!(_>=d)){if(x===6){d=_,c=[...h];return}for(let y=0;y<6;y++)f[y]||(f[y]=!0,h[x]=y,p(x+1,_+u[x][y]),f[y]=!1)}};p(0,0);const v=c.map(x=>xe[x]);return Pl(i,o,v,t)}function Pl(r,t,e,n){const i={U:Array.from({length:n},()=>new Array(n).fill("U")),D:Array.from({length:n},()=>new Array(n).fill("D")),F:Array.from({length:n},()=>new Array(n).fill("F")),B:Array.from({length:n},()=>new Array(n).fill("B")),R:Array.from({length:n},()=>new Array(n).fill("R")),L:Array.from({length:n},()=>new Array(n).fill("L"))};for(let s=0;s<r.length;s++){const{face:a,r:o,c:l}=r[s];i[a][o][l]=e[t[s]]}return i}function Ll(r,t){const e=t*t,n={D:0,U:0,F:0,B:0,R:0,L:0};for(const a of xe){const o=r[a];if(!o||o.length!==t)return{counts:n,expected:e,isValid:!1,errorMessage:`${a}面のデータが不足しています`};for(let l=0;l<t;l++){if(!o[l]||o[l].length!==t)return{counts:n,expected:e,isValid:!1,errorMessage:`${a}面の行データが不足しています`};for(let u=0;u<t;u++){const f=o[l][u];if(n[f]===void 0)return{counts:n,expected:e,isValid:!1,errorMessage:"未確定のマスがあります"};n[f]++}}}const i=[],s=[];for(const a of xe){const o=n[a]-e;o>0?i.push(`${ir(a)}(${n[a]}/${e})`):o<0&&s.push(`${ir(a)}(${n[a]}/${e})`)}if(i.length>0||s.length>0){const a=[];return i.length>0&&a.push(`多い: ${i.join("・")}`),s.length>0&&a.push(`不足: ${s.join("・")}`),{counts:n,expected:e,isValid:!1,errorMessage:`各色ちょうど${e}マス必要です（${a.join(" / ")}）`}}if(t===3){const a=[];for(const o of xe)r[o][1][1]!==o&&a.push(`${o}面中央は${ir(o)}`);if(a.length>0)return{counts:n,expected:e,isValid:!1,errorMessage:`3×3は各面の中央色を基準色に揃えてください（${a[0]}）`}}return{counts:n,expected:e,isValid:!0,errorMessage:null}}const qe=[{face:"F",shortJa:"F 前",nameJa:"前面 (F)",centerColorJa:"緑",colorHex:"#009b48",guide3x3:"緑センターを手前に（上が黄・下が白）",guideOther:"好きな面を手前にして撮影（基準の前面）",edges3x3:{top:"上: 黄(U)",bottom:"下: 白(D)",left:"左: 橙(L)",right:"右: 赤(R)"},edgesOther:{top:"上: 上面",bottom:"下: 下面",left:"左: 左面",right:"右: 右面"}},{face:"R",shortJa:"R 右",nameJa:"右面 (R)",centerColorJa:"赤",colorHex:"#b71234",guide3x3:"左へ90°回し、赤センターを手前に",guideOther:"そのまま左へ90°回して右側面を手前に",edges3x3:{top:"上: 黄(U)",bottom:"下: 白(D)",left:"左: 緑(F)",right:"右: 青(B)"},edgesOther:{top:"上: 上面",bottom:"下: 下面",left:"左: 前面",right:"右: 後面"}},{face:"B",shortJa:"B 後",nameJa:"後面 (B)",centerColorJa:"青",colorHex:"#0046ad",guide3x3:"さらに左へ90°回し、青センターを手前に",guideOther:"さらに左へ90°回して後面を手前に",edges3x3:{top:"上: 黄(U)",bottom:"下: 白(D)",left:"左: 赤(R)",right:"右: 橙(L)"},edgesOther:{top:"上: 上面",bottom:"下: 下面",left:"左: 右面",right:"右: 左面"}},{face:"L",shortJa:"L 左",nameJa:"左面 (L)",centerColorJa:"橙",colorHex:"#ff5800",guide3x3:"さらに左へ90°回し、橙センターを手前に",guideOther:"さらに左へ90°回して左側面を手前に",edges3x3:{top:"上: 黄(U)",bottom:"下: 白(D)",left:"左: 青(B)",right:"右: 緑(F)"},edgesOther:{top:"上: 上面",bottom:"下: 下面",left:"左: 後面",right:"右: 前面"}},{face:"U",shortJa:"U 上",nameJa:"上面 (U)",centerColorJa:"黄",colorHex:"#ffd500",guide3x3:"緑面を手前に戻してから、手前へ90°倒す（黄）",guideOther:"最初の前面(F)に戻し、手前へ90°倒して上面を手前に",edges3x3:{top:"上: 青(B)",bottom:"下: 緑(F)",left:"左: 橙(L)",right:"右: 赤(R)"},edgesOther:{top:"上: 後面",bottom:"下: 前面",left:"左: 左面",right:"右: 右面"}},{face:"D",shortJa:"D 下",nameJa:"下面 (D)",centerColorJa:"白",colorHex:"#f8fafc",guide3x3:"緑面を手前にして奥へ90°起こす（白）",guideOther:"最初の前面(F)から奥へ90°起こして下面を手前に",edges3x3:{top:"上: 緑(F)",bottom:"下: 青(B)",left:"左: 橙(L)",right:"右: 赤(R)"},edgesOther:{top:"上: 前面",bottom:"下: 後面",left:"左: 左面",right:"右: 右面"}}];class Vg{constructor(t=3){K(this,"cubeSize",3);K(this,"initializedForSize",null);K(this,"activeTab","camera");K(this,"currentStepIndex",0);K(this,"activeBrushColor","F");K(this,"scannedFaces");K(this,"isFaceCaptured");K(this,"capturedLabs");K(this,"manualOverrides",new Set);K(this,"modalEl",null);K(this,"videoEl",null);K(this,"displayCanvas",null);K(this,"sampleCanvas",null);K(this,"mediaStream",null);K(this,"animFrameId",null);K(this,"videoDevices",[]);K(this,"currentDeviceId");K(this,"torchSupported",!1);K(this,"torchEnabled",!1);K(this,"cameraErrorMessage",null);K(this,"onApplyFaces",null);this.cubeSize=t,this.resetFacesState(t)}resetFacesState(t){this.cubeSize=t,this.initializedForSize=t,this.scannedFaces={U:Array.from({length:t},()=>new Array(t).fill("U")),D:Array.from({length:t},()=>new Array(t).fill("D")),F:Array.from({length:t},()=>new Array(t).fill("F")),B:Array.from({length:t},()=>new Array(t).fill("B")),R:Array.from({length:t},()=>new Array(t).fill("R")),L:Array.from({length:t},()=>new Array(t).fill("L"))},this.isFaceCaptured={F:!1,R:!1,B:!1,L:!1,U:!1,D:!1},this.capturedLabs={F:null,R:null,B:null,L:null,U:null,D:null},this.manualOverrides.clear(),this.currentStepIndex=0}async open(t){this.initializedForSize!==t&&this.resetFacesState(t),this.cameraErrorMessage=null,this.activeTab="camera",this.createDOM(),this.switchTab("camera"),this.renderStepUI(),this.renderEditView(),await this.startCamera(this.currentDeviceId),this.modalEl&&(this.cameraErrorMessage?this.switchTab("edit"):this.startDetectionLoop())}close(){this.stopDetectionLoop(),this.stopCamera(),this.modalEl&&this.modalEl.parentElement&&this.modalEl.parentElement.removeChild(this.modalEl),this.modalEl=null,this.videoEl=null,this.displayCanvas=null,this.sampleCanvas=null}createDOM(){var e,n,i,s,a,o,l,u,f,h,c,d;this.modalEl&&this.close();const t=document.createElement("div");t.className="cam-modal",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","カメラ読み取り・色入力"),t.innerHTML=`
      <div class="cam-shell">
        <header class="cam-header">
          <div class="cam-title-group">
            <span class="cam-title">カメラ読取・色入力</span>
            <span class="cam-size-badge">${this.cubeSize}×${this.cubeSize}</span>
          </div>
          <div class="cam-header-actions">
            <button type="button" id="cam-torch-btn" class="cam-icon-btn" title="ライト切替" style="display: none;">💡</button>
            <button type="button" id="cam-switch-btn" class="cam-icon-btn" title="カメラ切替" style="display: none;">🔄</button>
            <button type="button" id="cam-close-btn" class="cam-icon-btn" title="閉じる" aria-label="閉じる">✕</button>
          </div>
        </header>

        <div class="cam-tabs" role="tablist">
          <button type="button" id="cam-tab-camera" class="cam-tab active" role="tab" aria-selected="true">📷 カメラ読取</button>
          <button type="button" id="cam-tab-edit" class="cam-tab" role="tab" aria-selected="false">🎨 確認・手動修正</button>
        </div>

        <div class="cam-step-strip" id="cam-step-strip">
          ${qe.map((p,v)=>`
            <button type="button" class="cam-step-pill ${v===0?"active":""}" data-step="${v}">
              <span class="cam-step-dot" style="background-color: ${p.colorHex};"></span>
              <span class="cam-step-name">${p.shortJa}</span>
              <span class="cam-step-check" id="cam-check-${p.face}"></span>
            </button>
          `).join("")}
        </div>

        <!-- 隠しビデオ（モバイルSafari/WebViewでデコード継続させるため display:none を使わない） -->
        <video class="cam-hidden-video" playsinline muted autoplay></video>

        <!-- タブ1: カメラ読取ビュー -->
        <section id="cam-view-camera" class="cam-view">
          <div class="cam-guide-banner">
            <div class="cam-guide-title" id="cam-guide-title"></div>
            <div class="cam-guide-sub" id="cam-guide-sub"></div>
          </div>

          <div class="cam-stage-wrap">
            <div class="cam-canvas-box">
              <canvas id="cam-display-canvas" class="cam-display-canvas" width="480" height="480"></canvas>
              <div id="cam-flash" class="cam-flash"></div>
            </div>
          </div>

          <div class="cam-camera-controls">
            <button type="button" id="cam-prev-btn" class="cam-nav-btn">◀ 前</button>
            <button type="button" id="cam-capture-btn" class="cam-capture-btn">📸 この面を撮影</button>
            <button type="button" id="cam-next-btn" class="cam-nav-btn">次 ▶</button>
          </div>
        </section>

        <!-- タブ2: 確認・手動修正ビュー -->
        <section id="cam-view-edit" class="cam-view" style="display: none;">
          <div id="cam-fallback-banner" class="cam-fallback-banner" style="display: none;"></div>

          <div class="cam-edit-top">
            <div class="cam-net-wrap" id="cam-net-wrap"></div>
            <div class="cam-zoom-wrap">
              <div class="cam-zoom-header">
                <span id="cam-zoom-label" class="cam-zoom-label">前面 (F) を編集中</span>
                <button type="button" id="cam-retake-btn" class="cam-mini-btn">📷 撮り直す</button>
              </div>
              <div id="cam-zoom-grid" class="cam-zoom-grid"></div>
            </div>
          </div>

          <div class="cam-palette-section">
            <div class="cam-palette-hint">塗りたい色を選んで上のマスをタップ</div>
            <div class="cam-palette-row" id="cam-palette-row">
              ${da.map(p=>`
                <button
                  type="button"
                  class="cam-swatch ${p.face===this.activeBrushColor?"active":""} ${p.darkText?"dark-text":""}"
                  data-color="${p.face}"
                  style="background-color: ${p.hex};"
                >
                  <span class="cam-swatch-name">${p.name}</span>
                  <span class="cam-swatch-count" id="cam-count-${p.face}">0/${this.cubeSize*this.cubeSize}</span>
                </button>
              `).join("")}
            </div>
          </div>

          <div class="cam-utility-row">
            <button type="button" id="cam-recluster-btn" class="cam-mini-btn" style="display: none;">✨ 色を再最適化</button>
            <button type="button" id="cam-reset-faces-btn" class="cam-mini-btn">↺ 揃った色に戻す</button>
          </div>
        </section>

        <footer class="cam-footer">
          <div id="cam-validation-msg" class="cam-validation-msg"></div>
          <button type="button" id="cam-apply-btn" class="cam-apply-btn" disabled>▶ 3Dキューブに反映して解く</button>
        </footer>
      </div>
    `,document.body.appendChild(t),this.modalEl=t,this.videoEl=t.querySelector(".cam-hidden-video"),this.displayCanvas=t.querySelector("#cam-display-canvas"),this.sampleCanvas=document.createElement("canvas"),this.sampleCanvas.width=480,this.sampleCanvas.height=480,(e=t.querySelector("#cam-close-btn"))==null||e.addEventListener("click",()=>this.close()),(n=t.querySelector("#cam-tab-camera"))==null||n.addEventListener("click",()=>this.switchTab("camera")),(i=t.querySelector("#cam-tab-edit"))==null||i.addEventListener("click",()=>this.switchTab("edit")),(s=t.querySelector("#cam-torch-btn"))==null||s.addEventListener("click",()=>this.toggleTorch()),(a=t.querySelector("#cam-switch-btn"))==null||a.addEventListener("click",()=>this.switchNextCamera()),(o=t.querySelector("#cam-prev-btn"))==null||o.addEventListener("click",()=>this.goToStep(this.currentStepIndex-1)),(l=t.querySelector("#cam-next-btn"))==null||l.addEventListener("click",()=>this.goToStep(this.currentStepIndex+1)),(u=t.querySelector("#cam-capture-btn"))==null||u.addEventListener("click",()=>this.captureCurrentFace()),(f=t.querySelector("#cam-retake-btn"))==null||f.addEventListener("click",()=>{this.switchTab("camera")}),(h=t.querySelector("#cam-recluster-btn"))==null||h.addEventListener("click",()=>{this.runAutoClustering(!0)}),(c=t.querySelector("#cam-reset-faces-btn"))==null||c.addEventListener("click",()=>{this.resetFacesState(this.cubeSize),this.renderStepUI(),this.renderEditView()}),(d=t.querySelector("#cam-apply-btn"))==null||d.addEventListener("click",()=>this.applyAndSolve()),t.querySelectorAll(".cam-step-pill").forEach(p=>{p.addEventListener("click",()=>{const v=Number(p.dataset.step||0);this.goToStep(v)})}),t.querySelectorAll(".cam-swatch").forEach(p=>{p.addEventListener("click",()=>{const v=p.dataset.color;this.activeBrushColor=v,t.querySelectorAll(".cam-swatch").forEach(m=>m.classList.toggle("active",m===p))})})}switchTab(t){if(this.activeTab=t,!this.modalEl)return;const e=this.modalEl.querySelector("#cam-tab-camera"),n=this.modalEl.querySelector("#cam-tab-edit"),i=this.modalEl.querySelector("#cam-view-camera"),s=this.modalEl.querySelector("#cam-view-edit");e==null||e.classList.toggle("active",t==="camera"),e==null||e.setAttribute("aria-selected",String(t==="camera")),n==null||n.classList.toggle("active",t==="edit"),n==null||n.setAttribute("aria-selected",String(t==="edit")),i&&(i.style.display=t==="camera"?"flex":"none"),s&&(s.style.display=t==="edit"?"flex":"none");const a=this.modalEl.querySelector("#cam-fallback-banner");a&&(this.cameraErrorMessage&&t==="edit"?(a.textContent=this.cameraErrorMessage,a.style.display="block"):a.style.display="none"),t==="edit"?this.renderEditView():!this.cameraErrorMessage&&!this.animFrameId&&this.startDetectionLoop()}goToStep(t){t<0||t>=qe.length||(this.currentStepIndex=t,this.renderStepUI(),this.activeTab==="edit"&&this.renderEditView())}renderStepUI(){if(!this.modalEl)return;const t=qe[this.currentStepIndex],e=this.modalEl.querySelector("#cam-guide-title"),n=this.modalEl.querySelector("#cam-guide-sub");e&&(e.innerHTML=`<span class="cam-guide-dot" style="background:${t.colorHex}"></span> ${this.currentStepIndex+1}/6 ${t.nameJa}`),n&&(n.textContent=this.cubeSize===3?t.guide3x3:t.guideOther),this.modalEl.querySelectorAll(".cam-step-pill").forEach((a,o)=>{a.classList.toggle("active",o===this.currentStepIndex);const l=qe[o].face;a.classList.toggle("done",this.isFaceCaptured[l]);const u=a.querySelector(".cam-step-check");u&&(u.textContent=this.isFaceCaptured[l]?"✓":"")});const i=this.modalEl.querySelector("#cam-prev-btn"),s=this.modalEl.querySelector("#cam-next-btn");i&&(i.disabled=this.currentStepIndex===0),s&&(s.disabled=this.currentStepIndex===qe.length-1),this.updateValidationUI()}async startCamera(t){if(this.stopCamera(),typeof navigator>"u"||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){this.cameraErrorMessage="この環境ではカメラを利用できません。下の展開図から手動で色を入力してください。";return}const e={video:t?{deviceId:{exact:t},width:{ideal:1080},height:{ideal:1080}}:{facingMode:{ideal:"environment"},width:{ideal:1080},height:{ideal:1080}},audio:!1};try{this.mediaStream=await navigator.mediaDevices.getUserMedia(e),this.videoEl&&(this.videoEl.srcObject=this.mediaStream,await this.videoEl.play()),this.cameraErrorMessage=null,await this.refreshCameraCapabilities()}catch(n){console.warn("[MobileCameraScanner] getUserMedia failed:",n),this.cameraErrorMessage="カメラへのアクセスが許可されていないか利用できません。下の展開図とパレットで手動入力できます。"}}stopCamera(){this.torchEnabled=!1,this.torchSupported=!1,this.mediaStream&&(this.mediaStream.getTracks().forEach(t=>t.stop()),this.mediaStream=null)}async refreshCameraCapabilities(){var t,e,n;if(this.modalEl)try{const i=await navigator.mediaDevices.enumerateDevices();this.videoDevices=i.filter(f=>f.kind==="videoinput");const s=(t=this.mediaStream)==null?void 0:t.getVideoTracks()[0],a=(e=s==null?void 0:s.getSettings)==null?void 0:e.call(s);this.currentDeviceId=a==null?void 0:a.deviceId;const o=this.modalEl.querySelector("#cam-switch-btn");o&&(o.style.display=this.videoDevices.length>1?"inline-flex":"none");const l=((n=s==null?void 0:s.getCapabilities)==null?void 0:n.call(s))||{};this.torchSupported=!!l.torch;const u=this.modalEl.querySelector("#cam-torch-btn");u&&(u.style.display=this.torchSupported?"inline-flex":"none",u.classList.toggle("active",this.torchEnabled))}catch{}}async switchNextCamera(){if(this.videoDevices.length<=1)return;const e=(this.videoDevices.findIndex(n=>n.deviceId===this.currentDeviceId)+1)%this.videoDevices.length;await this.startCamera(this.videoDevices[e].deviceId)}async toggleTorch(){var e,n,i;if(!this.torchSupported||!this.mediaStream)return;const t=this.mediaStream.getVideoTracks()[0];if(t)try{const s=!this.torchEnabled;await t.applyConstraints({advanced:[{torch:s}]}),this.torchEnabled=s,(n=(e=this.modalEl)==null?void 0:e.querySelector("#cam-torch-btn"))==null||n.classList.toggle("active",s)}catch{this.torchSupported=!1;const s=(i=this.modalEl)==null?void 0:i.querySelector("#cam-torch-btn");s&&(s.style.display="none")}}startDetectionLoop(){this.stopDetectionLoop();const t=()=>{this.modalEl&&(this.activeTab==="camera"&&this.drawCameraFrameAndOverlay(),this.animFrameId=requestAnimationFrame(t))};this.animFrameId=requestAnimationFrame(t)}stopDetectionLoop(){this.animFrameId!==null&&(cancelAnimationFrame(this.animFrameId),this.animFrameId=null)}drawCameraFrameAndOverlay(){if(!this.videoEl||!this.displayCanvas||!this.sampleCanvas)return null;const t=this.displayCanvas.getContext("2d"),e=this.sampleCanvas.getContext("2d",{willReadFrequently:!0});if(!t||!e)return null;const n=480;this.displayCanvas.width!==n&&(this.displayCanvas.width=n),this.displayCanvas.height!==n&&(this.displayCanvas.height=n),this.sampleCanvas.width!==n&&(this.sampleCanvas.width=n),this.sampleCanvas.height!==n&&(this.sampleCanvas.height=n);const i=this.videoEl.videoWidth,s=this.videoEl.videoHeight;t.fillStyle="#0b111b",t.fillRect(0,0,n,n);const a=this.videoEl.readyState>=2&&i>0&&s>0;if(a){const x=Math.min(i,s),_=(i-x)/2,y=(s-x)/2;e.drawImage(this.videoEl,_,y,x,x,0,0,n,n),t.drawImage(this.sampleCanvas,0,0)}const o=Math.round(n*.72),l=Math.round((n-o)/2),u=Math.round((n-o)/2),f=o/this.cubeSize;t.fillStyle="rgba(8, 12, 20, 0.56)",t.fillRect(0,0,n,u),t.fillRect(0,u+o,n,n-(u+o)),t.fillRect(0,u,l,o),t.fillRect(l+o,u,n-(l+o),o),t.strokeStyle="#38bdf8",t.lineWidth=3,t.strokeRect(l,u,o,o),t.lineWidth=1.5,t.strokeStyle="rgba(56, 189, 248, 0.8)";for(let x=1;x<this.cubeSize;x++){const _=Math.round(x*f);t.beginPath(),t.moveTo(l+_,u),t.lineTo(l+_,u+o),t.stroke(),t.beginPath(),t.moveTo(l,u+_),t.lineTo(l+o,u+_),t.stroke()}const h=qe[this.currentStepIndex],c=this.cubeSize===3?h.edges3x3:h.edgesOther;if(t.font='bold 15px "Noto Sans JP", sans-serif',t.fillStyle="#e2e8f0",t.textAlign="center",t.textBaseline="middle",t.fillText(c.top,n/2,u/2),t.fillText(c.bottom,n/2,u+o+(n-(u+o))/2),t.save(),t.translate(l/2,n/2),t.rotate(-Math.PI/2),t.fillText(c.left,0,0),t.restore(),t.save(),t.translate(l+o+(n-(l+o))/2,n/2),t.rotate(Math.PI/2),t.fillText(c.right,0,0),t.restore(),!a)return t.font='600 16px "Noto Sans JP", sans-serif',t.fillStyle="#94a3b8",t.fillText("カメラ映像を待機中...",n/2,n/2),null;const p=e.getImageData(l,u,o,o).data,v=Math.max(4,Math.floor(f*.18)),m=[],g=[];for(let x=0;x<this.cubeSize;x++){const _=[],y=[];for(let w=0;w<this.cubeSize;w++){const T=Math.floor(w*f+f/2),b=Math.floor(x*f+f/2),C=Math.max(0,T-v),L=Math.min(o-1,T+v),M=Math.max(0,b-v),E=Math.min(o-1,b+v);let D=0,B=0,V=0,$=0;for(let jt=M;jt<=E;jt++){const Q=jt*o;for(let rt=C;rt<=L;rt++){const vt=(Q+rt)*4;D+=p[vt],B+=p[vt+1],V+=p[vt+2],$++}}const W=$>0?D/$:128,tt=$>0?B/$:128,j=$>0?V/$:128,ot=this.cubeSize===3&&x===1&&w===1?h.face:Gg(W,tt,j);_.push(ot),y.push(vc(W,tt,j));const gt=l+T,wt=u+b,Ht=Math.max(12,f*.2);t.beginPath(),t.arc(gt,wt,Ht,0,Math.PI*2),t.fillStyle=no(ot),t.fill(),t.lineWidth=2,t.strokeStyle=ot==="D"?"#0f172a":"#ffffff",t.stroke(),t.font=`bold ${Math.max(11,Math.floor(Ht*.95))}px "Noto Sans JP", sans-serif`,t.fillStyle=ot==="D"||ot==="U"?"#0f172a":"#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(ir(ot),gt,wt)}m.push(_),g.push(y)}return{faces:m,labs:g}}captureCurrentFace(){var l;const t=this.drawCameraFrameAndOverlay();if(!t)return;const n=qe[this.currentStepIndex].face;for(let u=0;u<this.cubeSize;u++)for(let f=0;f<this.cubeSize;f++)this.manualOverrides.has(`${n}:${u}:${f}`)||(this.scannedFaces[n][u][f]=t.faces[u][f]);this.capturedLabs[n]=t.labs,this.isFaceCaptured[n]=!0;try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(14)}catch{}const i=(l=this.modalEl)==null?void 0:l.querySelector("#cam-flash");if(i&&(i.classList.remove("active"),i.offsetWidth,i.classList.add("active")),this.renderStepUI(),this.renderEditView(),xe.every(u=>this.capturedLabs[u]!==null)){this.runAutoClustering(!1),setTimeout(()=>{this.modalEl&&this.switchTab("edit")},260);return}const a=qe.findIndex((u,f)=>f>this.currentStepIndex&&!this.isFaceCaptured[u.face]),o=a!==-1?a:qe.findIndex(u=>!this.isFaceCaptured[u.face]);o!==-1&&o!==this.currentStepIndex&&setTimeout(()=>{this.modalEl&&this.goToStep(o)},260)}runAutoClustering(t){const e={};for(const i of xe){const s=this.capturedLabs[i];if(!s)return;e[i]=s}t&&this.manualOverrides.clear();const n=Hg(e,this.cubeSize);for(const i of xe)for(let s=0;s<this.cubeSize;s++)for(let a=0;a<this.cubeSize;a++)this.manualOverrides.has(`${i}:${s}:${a}`)||(this.scannedFaces[i][s][a]=n[i][s][a]);this.renderStepUI(),this.renderEditView()}renderEditView(){if(!this.modalEl)return;const t=this.modalEl.querySelector("#cam-net-wrap"),e=this.modalEl.querySelector("#cam-zoom-grid"),n=this.modalEl.querySelector("#cam-zoom-label"),i=this.modalEl.querySelector("#cam-recluster-btn"),s=qe[this.currentStepIndex],a=s.face;if(i){const o=xe.every(l=>this.capturedLabs[l]!==null);i.style.display=o?"inline-flex":"none"}if(n&&(n.textContent=`${s.nameJa} を編集中`),t){const o=[[null,"U",null,null],["L","F","R","B"],[null,"D",null,null]];let l='<div class="cam-net-grid">';for(let u=0;u<3;u++){l+='<div class="cam-net-row">';for(let f=0;f<4;f++){const h=o[u][f];if(!h)l+='<div class="cam-net-cell empty"></div>';else{const c=h===a,d=this.scannedFaces[h];l+=`
              <button type="button" class="cam-net-cell ${c?"active":""}" data-face="${h}" aria-label="${h}面を選択">
                <span class="cam-net-tag">${h}</span>
                <div class="cam-net-mini" style="grid-template-columns: repeat(${this.cubeSize}, 1fr);">
                  ${d.map(p=>p.map(v=>`<span class="cam-net-sticker" style="background:${no(v)}"></span>`).join("")).join("")}
                </div>
              </button>
            `}}l+="</div>"}l+="</div>",t.innerHTML=l,t.querySelectorAll(".cam-net-cell:not(.empty)").forEach(u=>{u.addEventListener("click",()=>{const f=u.dataset.face,h=qe.findIndex(c=>c.face===f);h!==-1&&this.goToStep(h)})})}if(e){const o=this.scannedFaces[a];e.style.gridTemplateColumns=`repeat(${this.cubeSize}, 1fr)`;let l="";for(let u=0;u<this.cubeSize;u++)for(let f=0;f<this.cubeSize;f++){const h=o[u][f],c=this.cubeSize===3&&u===1&&f===1;l+=`
            <button
              type="button"
              class="cam-zoom-cell ${c?"locked":""} ${h==="D"||h==="U"?"dark-text":""}"
              data-r="${u}"
              data-c="${f}"
              style="background-color: ${no(h)};"
              ${c?'title="3×3の中央色は固定です"':""}
            >
              <span>${c?"🔒":ir(h)}</span>
            </button>
          `}e.innerHTML=l,e.querySelectorAll(".cam-zoom-cell:not(.locked)").forEach(u=>{u.addEventListener("click",()=>{const f=Number(u.dataset.r||0),h=Number(u.dataset.c||0);this.paintSticker(a,f,h,this.activeBrushColor)})})}this.updateValidationUI()}paintSticker(t,e,n,i){this.cubeSize===3&&e===1&&n===1||(this.scannedFaces[t][e][n]=i,this.isFaceCaptured[t]=!0,this.manualOverrides.add(`${t}:${e}:${n}`),this.renderStepUI(),this.renderEditView())}updateValidationUI(){if(!this.modalEl)return;const t=Ll(this.scannedFaces,this.cubeSize);for(const i of xe){const s=this.modalEl.querySelector(`#cam-count-${i}`);if(s){const a=t.counts[i];s.textContent=`${a}/${t.expected}`,s.classList.toggle("ok",a===t.expected),s.classList.toggle("warn",a!==t.expected)}}const e=this.modalEl.querySelector("#cam-validation-msg"),n=this.modalEl.querySelector("#cam-apply-btn");t.isValid?(e&&(e.textContent="✓ 全6面の配色数が揃っています",e.className="cam-validation-msg ok"),n&&(n.disabled=!1)):(e&&(e.textContent=t.errorMessage||"配色を確認してください",e.className="cam-validation-msg warn"),n&&(n.disabled=!0))}applyAndSolve(){if(!Ll(this.scannedFaces,this.cubeSize).isValid){this.switchTab("edit");return}const e={};for(const n of xe)e[n]=this.scannedFaces[n].map(i=>[...i]);this.close(),this.onApplyFaces&&this.onApplyFaces(e)}}function Ee(r=10){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(r)}catch{}}function Wg(r){const t=/2'?$/.test(r),e=r.endsWith("'"),n=r.replace(/2?'?$/,""),i=n.startsWith("2"),s=!i&&(n.endsWith("w")||/^[rludfb]$/.test(n)),a=n.replace(/^2/,"").replace(/w$/i,"").toUpperCase(),o={R:"右面",L:"左面",U:"上面",D:"下面",F:"手前面",B:"奥面",M:"中央縦列",E:"中央横列",S:"中央前列"},l=i?"（内層のみ）":s?"（2層同時）":"",u=(o[a]||a)+l;return t?`${u}を180°回転`:e?`${u}を反時計回りに90°`:`${u}を時計回りに90°`}class Xg{constructor(){K(this,"container");K(this,"scene");K(this,"camera");K(this,"renderer");K(this,"controls");K(this,"cube");K(this,"rotator");K(this,"interaction");K(this,"solver");K(this,"cameraScanner");K(this,"hasScannedFaces",!1);K(this,"currentSize",3);K(this,"scrambleCount",25);K(this,"solveMethod3x3","optimal");K(this,"playbackSpeed",1);K(this,"guideActive",!1);K(this,"guideSteps",[]);K(this,"guideIndex",0);K(this,"isAutoPlaying",!1);K(this,"guideStartTime",0);K(this,"isBusy",!1);K(this,"toastEl",document.getElementById("toast"));K(this,"toastTimer",null);K(this,"guideHudEl",document.getElementById("guide-hud"));K(this,"stageHintEl",document.getElementById("stage-hint"));K(this,"solvingOverlayEl",document.getElementById("solving-overlay"));K(this,"freeDockEl",document.getElementById("free-dock"));K(this,"guideDockEl",document.getElementById("guide-dock"));K(this,"movesRibbonEl",document.getElementById("moves-ribbon"));K(this,"progressFillEl",document.getElementById("progress-fill"));K(this,"hudPhaseEl",document.getElementById("hud-phase-label"));K(this,"hudCounterEl",document.getElementById("hud-step-counter"));K(this,"hudNotationEl",document.getElementById("hud-next-notation"));K(this,"hudDescEl",document.getElementById("hud-next-desc"));K(this,"playBtnEl",document.getElementById("guide-play-btn"));K(this,"prevBtnEl",document.getElementById("guide-prev-btn"));K(this,"nextBtnEl",document.getElementById("guide-next-btn"));K(this,"restartBtnEl",document.getElementById("guide-restart-btn"));K(this,"completeSheetEl",document.getElementById("complete-sheet"));K(this,"method3x3GroupEl",document.getElementById("method-3x3-group"));const t=document.getElementById("canvas-container");if(!t)throw new Error("canvas-container not found");this.container=t,this.scene=new zm;const e=Math.max(this.container.clientWidth,1),n=Math.max(this.container.clientHeight,1);this.camera=new Ve(42,e/n,.1,100),this.updateCameraDistance(this.currentSize),this.renderer=new Bm({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setSize(e,n),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));const i=this.renderer.domElement;i.style.touchAction="none",this.container.appendChild(i),this.controls=new ug(this.camera,i),this.controls.rotateSpeed=2.2,this.controls.zoomSpeed=1,this.controls.noPan=!0,this.controls.staticMoving=!1,this.controls.dynamicDampingFactor=.14,this.controls.minDistance=4.5,this.controls.maxDistance=18,this.setupLights(),this.cube=new or(this.currentSize),this.scene.add(this.cube.group),this.rotator=new dn(this.cube),this.rotator.animationDuration=280,this.interaction=new Ag(i,this.camera,this.cube,this.rotator,this.controls),this.interaction.allowFaceRotation=!0,this.solver=new kg(this.cube,this.rotator),this.solver.solveMethod=this.solveMethod3x3,this.cameraScanner=new Vg(this.currentSize),this.cameraScanner.onApplyFaces=s=>{this.exitGuide(),this.cube.applyStickerFaces(s),this.rotator.tracker.clear(),this.hasScannedFaces=!0,this.resetView(),this.startSolveGuide()},this.bindUI(),window.addEventListener("resize",()=>this.onResize()),this.animate()}setupLights(){const t=new og(16777215,.9);this.scene.add(t);const e=new _l(16777215,1.05);e.position.set(6,10,8),this.scene.add(e);const n=new _l(14412542,.45);n.position.set(-7,-4,-6),this.scene.add(n)}updateCameraDistance(t){const e=t===2?6.2:t===3?7.8:9.6;this.camera.position.set(e*.68,e*.56,e*.78),this.camera.up.set(0,1,0),this.camera.lookAt(0,0,0)}resetView(){Ee(8),this.updateCameraDistance(this.currentSize),this.controls.target.set(0,0,0),this.controls.update()}onResize(){const t=Math.max(this.container.clientWidth,1),e=Math.max(this.container.clientHeight,1);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.controls.handleResize()}showToast(t,e=2200){this.toastEl.textContent=t,this.toastEl.classList.add("show"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("show"),this.toastTimer=null},e)}bindUI(){var s,a,o,l,u,f,h,c,d;document.querySelectorAll(".size-btn").forEach(p=>{p.addEventListener("click",()=>{if(this.isBusy||this.rotator.isRotating)return;const v=Number(p.dataset.size);v!==this.currentSize&&(Ee(10),this.switchCubeSize(v))})}),(s=document.getElementById("reset-view-btn"))==null||s.addEventListener("click",()=>this.resetView());const t=document.getElementById("sound-toggle-btn"),e=document.getElementById("sound-icon-on"),n=document.getElementById("sound-icon-off");t==null||t.addEventListener("click",()=>{Ee(8),this.rotator.sound.enabled=!this.rotator.sound.enabled,t.classList.toggle("active",this.rotator.sound.enabled),e&&(e.style.display=this.rotator.sound.enabled?"":"none"),n&&(n.style.display=this.rotator.sound.enabled?"none":""),this.showToast(this.rotator.sound.enabled?"効果音 ON":"効果音 OFF",1400)}),document.querySelectorAll("[data-scramble]").forEach(p=>{p.addEventListener("click",()=>{Ee(6),this.scrambleCount=Number(p.dataset.scramble)||25,document.querySelectorAll("[data-scramble]").forEach(v=>v.classList.toggle("active",v===p))})}),document.querySelectorAll("[data-method]").forEach(p=>{p.addEventListener("click",()=>{Ee(6),this.solveMethod3x3=p.dataset.method||"optimal",this.solver.solveMethod=this.solveMethod3x3,document.querySelectorAll("[data-method]").forEach(v=>v.classList.toggle("active",v===p))})});const i=()=>{this.isBusy||this.rotator.isRotating||(Ee(10),this.exitGuide(),this.cameraScanner.open(this.currentSize))};(a=document.getElementById("camera-btn"))==null||a.addEventListener("click",i),(o=document.getElementById("camera-top-btn"))==null||o.addEventListener("click",i),(l=document.getElementById("scramble-btn"))==null||l.addEventListener("click",()=>this.scrambleCube()),(u=document.getElementById("reset-btn"))==null||u.addEventListener("click",()=>{this.isBusy||this.rotator.isRotating||(Ee(12),this.exitGuide(),this.cube.buildCube(),this.rotator.tracker.clear(),this.hasScannedFaces=!1,this.showToast("揃った状態にリセットしました",1500))}),(f=document.getElementById("solve-btn"))==null||f.addEventListener("click",()=>this.startSolveGuide()),this.restartBtnEl.addEventListener("click",()=>this.restartGuide()),this.prevBtnEl.addEventListener("click",()=>this.stepPrev()),this.nextBtnEl.addEventListener("click",()=>this.stepNext()),this.playBtnEl.addEventListener("click",()=>this.toggleAutoPlay()),document.querySelectorAll(".speed-btn").forEach(p=>{p.addEventListener("click",()=>{Ee(6),this.playbackSpeed=Number(p.dataset.speed)||1,document.querySelectorAll(".speed-btn").forEach(v=>v.classList.toggle("active",v===p)),this.updateRotatorDuration()})}),(h=document.getElementById("guide-exit-btn"))==null||h.addEventListener("click",()=>{Ee(10),this.exitGuide()}),(c=document.getElementById("sheet-close-btn"))==null||c.addEventListener("click",()=>{this.completeSheetEl.style.display="none"}),(d=document.getElementById("sheet-scramble-btn"))==null||d.addEventListener("click",()=>{this.completeSheetEl.style.display="none",this.exitGuide(),this.scrambleCube()})}switchCubeSize(t){this.exitGuide(),this.currentSize=t,this.hasScannedFaces=!1,t===4&&Kn.isAvailable()&&Kn.warmup(),this.cube.setSize(t),this.rotator.tracker.clear(),this.updateCameraDistance(t),this.controls.target.set(0,0,0),this.controls.update(),document.querySelectorAll(".size-btn").forEach(e=>{const n=Number(e.dataset.size)===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),this.method3x3GroupEl.style.display=t===3?"flex":"none",this.showToast(`${t}×${t} に切り替えました`,1400)}async scrambleCube(){if(this.isBusy||this.rotator.isRotating)return;this.isBusy=!0,Ee(14),this.exitGuide(),this.hasScannedFaces=!1;const t=this.rotator.generateScramble(this.scrambleCount),e=this.rotator.animationDuration;this.rotator.animationDuration=this.scrambleCount>=40?55:75;try{for(const n of t)await this.rotator.applyMove(n);this.showToast(`${t.length}手でスクランブルしました`,1600)}finally{this.rotator.animationDuration=e,this.isBusy=!1}}async startSolveGuide(){if(this.isBusy||this.rotator.isRotating)return;if(new ze(this.cube).isSolved()){this.showToast("すでに6面すべて揃っています！");return}this.isBusy=!0,Ee(14),this.solvingOverlayEl.style.display="flex";const e=document.getElementById("solving-title"),n=document.getElementById("solving-sub");e&&(e.textContent=`${this.currentSize}×${this.currentSize} 解法を解析中...`);const i=this.currentSize===4&&Kn.isAvailable();if(n)if(i){const s=await Kn.isReady();n.textContent=s?"ネイティブ最短ソルバーで探索しています（約2秒）":"初回のみ4×4最短解析テーブルを準備中..."}else n.textContent="オフラインソルバーで手順を生成しています";await new Promise(s=>setTimeout(s,40));try{this.solver.solveMethod=this.solveMethod3x3;const s=await this.solver.solveCurrentCubeAsync(void 0,i?"god":"fast");if(!s||s.items.length===0){this.showToast(this.hasScannedFaces?"色の読み取りに誤りがある可能性があります。カメラ画面で修正してください":"解法が見つかりませんでした。リセットして再試行してください",3400);return}const a=s.items.length>1&&(s.items[0].id==="dyn-cfop-full"||s.items[0].id==="dyn-4x4-instant-full")?s.items.slice(1):s.items,o=[];for(const l of a){const u=l.phaseName||l.title||"解法ガイド";for(const f of l.steps){const h=this.rotator.parseNotation(f.moveNotation);h&&o.push({notation:f.moveNotation,move:h,phase:u,desc:f.explanation||Wg(f.moveNotation)})}}if(o.length===0){this.showToast("すでに完成状態です！");return}this.guideSteps=o,this.guideIndex=0,this.guideActive=!0,this.isAutoPlaying=!1,this.guideStartTime=performance.now(),this.interaction.allowFaceRotation=!1,this.updateRotatorDuration(),this.freeDockEl.style.display="none",this.guideDockEl.style.display="flex",this.guideHudEl.style.display="block",this.stageHintEl.style.display="none",this.renderMovesRibbon(),this.updateGuideUI(),this.showToast(`全 ${o.length} 手の解法ガイドを生成しました`,1800)}catch(s){console.error("Solve failed:",s),this.showToast("解析中にエラーが発生しました")}finally{this.solvingOverlayEl.style.display="none",this.isBusy=!1}}renderMovesRibbon(){this.movesRibbonEl.innerHTML="",this.guideSteps.forEach((t,e)=>{const n=document.createElement("span");n.className="move-pill",n.dataset.index=String(e),n.textContent=t.notation,this.movesRibbonEl.appendChild(n)})}updateRotatorDuration(){this.rotator.animationDuration=Math.max(70,Math.round(340/this.playbackSpeed))}updateGuideUI(){const t=this.guideSteps.length,e=this.guideIndex,n=t>0?Math.round(e/t*100):0;if(this.progressFillEl.style.width=`${n}%`,this.hudCounterEl.textContent=`${e} / ${t}`,e<t){const s=this.guideSteps[e];this.hudPhaseEl.textContent=s.phase,this.hudNotationEl.textContent=s.notation,this.hudDescEl.textContent=s.desc}else this.hudPhaseEl.textContent="完了",this.hudNotationEl.textContent="🎉",this.hudDescEl.textContent="6面すべて揃いました！";this.movesRibbonEl.querySelectorAll(".move-pill").forEach((s,a)=>{s.classList.toggle("done",a<e),s.classList.toggle("current",a===e),a===e&&s.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}),this.prevBtnEl.disabled=e<=0||this.isAutoPlaying,this.restartBtnEl.disabled=e<=0||this.isAutoPlaying,this.nextBtnEl.disabled=e>=t||this.isAutoPlaying,this.playBtnEl.classList.toggle("playing",this.isAutoPlaying),this.playBtnEl.textContent=this.isAutoPlaying?"⏸ 一時停止":e>=t?"✓ 完了":"▶ 自動再生"}async stepNext(){if(!this.guideActive||this.rotator.isRotating||this.guideIndex>=this.guideSteps.length)return;Ee(8);const t=this.guideSteps[this.guideIndex];this.guideIndex++,this.updateGuideUI(),await this.rotator.applyMove(t.move),this.guideIndex>=this.guideSteps.length&&this.onGuideCompleted()}async stepPrev(){if(!this.guideActive||this.rotator.isRotating||this.guideIndex<=0)return;Ee(8),this.guideIndex--;const t=this.guideSteps[this.guideIndex],e=ar.getInverseMove(t.move);this.updateGuideUI(),await this.rotator.applyMove(e)}async restartGuide(){if(!(!this.guideActive||this.rotator.isRotating||this.guideIndex<=0)){for(Ee(12),this.isAutoPlaying=!1;this.guideIndex>0;){this.guideIndex--;const t=this.guideSteps[this.guideIndex],e=ar.getInverseMove(t.move);this.rotator.applyMoveInstant(e),this.rotator.tracker.recordMove(e.name)}this.updateGuideUI(),this.showToast("ガイドの最初に戻しました",1300)}}async toggleAutoPlay(){if(this.guideActive){if(Ee(10),this.isAutoPlaying){this.isAutoPlaying=!1,this.updateGuideUI();return}for(this.guideIndex>=this.guideSteps.length&&await this.restartGuide(),this.isAutoPlaying=!0,this.updateGuideUI();this.isAutoPlaying&&this.guideActive&&this.guideIndex<this.guideSteps.length;){const t=this.guideSteps[this.guideIndex];if(this.guideIndex++,this.updateGuideUI(),await this.rotator.applyMove(t.move),!this.isAutoPlaying||!this.guideActive)break;const e=Math.max(40,Math.round(140/this.playbackSpeed));await new Promise(n=>setTimeout(n,e))}this.isAutoPlaying=!1,this.updateGuideUI(),this.guideActive&&this.guideIndex>=this.guideSteps.length&&this.onGuideCompleted()}}onGuideCompleted(){Ee(25),new ze(this.cube).isSolved()&&this.rotator.tracker.clear(),this.rotator.sound.playCompleteFanfare();const t=Math.max(.1,(performance.now()-this.guideStartTime)/1e3),e=document.getElementById("stat-moves"),n=document.getElementById("stat-size"),i=document.getElementById("stat-time");e&&(e.textContent=`${this.guideSteps.length} 手`),n&&(n.textContent=`${this.currentSize}×${this.currentSize}`),i&&(i.textContent=`${t.toFixed(1)} 秒`),this.completeSheetEl.style.display="flex"}exitGuide(){this.isAutoPlaying=!1,this.guideActive=!1,this.guideSteps=[],this.guideIndex=0,this.interaction.allowFaceRotation=!0,this.rotator.animationDuration=280,this.guideHudEl.style.display="none",this.guideDockEl.style.display="none",this.freeDockEl.style.display="flex",this.stageHintEl.style.display="inline-flex"}animate(){requestAnimationFrame(()=>this.animate()),this.controls.update(),this.renderer.render(this.scene,this.camera)}}window.addEventListener("DOMContentLoaded",()=>{new Xg});
