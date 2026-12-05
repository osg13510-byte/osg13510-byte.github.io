var Cc=Object.defineProperty;var Pc=(s,t,e)=>t in s?Cc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Y=(s,t,e)=>Pc(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jo="169",wi={ROTATE:0,DOLLY:1,PAN:2},Lc=0,ya=1,Uc=2,Bl=1,Dc=2,fn=3,Un=0,Ue=1,on=2,Pn=0,Ti=1,Sa=2,Ea=3,ba=4,Fc=5,jn=100,Ic=101,Oc=102,Nc=103,Bc=104,zc=200,kc=201,Gc=202,Hc=203,ao=204,lo=205,Vc=206,Wc=207,Xc=208,$c=209,jc=210,Yc=211,Kc=212,qc=213,Zc=214,co=0,uo=1,ho=2,Ci=3,fo=4,po=5,mo=6,go=7,zl=0,Jc=1,Qc=2,Ln=0,tu=1,eu=2,nu=3,kl=4,iu=5,su=6,ru=7,Gl=300,Pi=301,Li=302,vo=303,_o=304,hr=306,xo=1e3,Kn=1001,Mo=1002,$e=1003,ou=1004,_s=1005,Je=1006,xr=1007,qn=1008,vn=1009,Hl=1010,Vl=1011,us=1012,Qo=1013,Jn=1014,mn=1015,gs=1016,ta=1017,ea=1018,Ui=1020,Wl=35902,Xl=1021,$l=1022,tn=1023,jl=1024,Yl=1025,Ri=1026,Di=1027,Kl=1028,na=1029,ql=1030,ia=1031,sa=1033,Ys=33776,Ks=33777,qs=33778,Zs=33779,yo=35840,So=35841,Eo=35842,bo=35843,wo=36196,To=37492,Ro=37496,Ao=37808,Co=37809,Po=37810,Lo=37811,Uo=37812,Do=37813,Fo=37814,Io=37815,Oo=37816,No=37817,Bo=37818,zo=37819,ko=37820,Go=37821,Js=36492,Ho=36494,Vo=36495,Zl=36283,Wo=36284,Xo=36285,$o=36286,au=3200,lu=3201,Jl=0,cu=1,An="",Ze="srgb",Fn="srgb-linear",ra="display-p3",fr="display-p3-linear",ir="linear",ae="srgb",sr="rec709",rr="p3",ii=7680,wa=519,uu=512,hu=513,fu=514,Ql=515,du=516,pu=517,mu=518,gu=519,Ta=35044,Ra="300 es",gn=2e3,or=2001;class ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Aa=1234567;const is=Math.PI/180,hs=180/Math.PI;function Oi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[s&255]+Se[s>>8&255]+Se[s>>16&255]+Se[s>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function oa(s,t){return(s%t+t)%t}function vu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function _u(s,t,e){return s!==t?(e-s)/(t-s):0}function ss(s,t,e){return(1-e)*s+e*t}function xu(s,t,e,n){return ss(s,t,1-Math.exp(-e*n))}function Mu(s,t=1){return t-Math.abs(oa(s,t*2)-t)}function yu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Su(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Eu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function bu(s,t){return s+Math.random()*(t-s)}function wu(s){return s*(.5-Math.random())}function Tu(s){s!==void 0&&(Aa=s);let t=Aa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ru(s){return s*is}function Au(s){return s*hs}function Cu(s){return(s&s-1)===0&&s!==0}function Pu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Lu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Uu(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),f=a((t+n)/2),h=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*f,l*h,l*u,o*c);break;case"YZY":s.set(l*u,o*f,l*h,o*c);break;case"ZXZ":s.set(l*h,l*u,o*f,o*c);break;case"XZX":s.set(o*f,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*f,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Si(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const rs={DEG2RAD:is,RAD2DEG:hs,generateUUID:Oi,clamp:_e,euclideanModulo:oa,mapLinear:vu,inverseLerp:_u,lerp:ss,damp:xu,pingpong:Mu,smoothstep:yu,smootherstep:Su,randInt:Eu,randFloat:bu,randFloatSpread:wu,seededRandom:Tu,degToRad:Ru,radToDeg:Au,isPowerOfTwo:Cu,ceilPowerOfTwo:Pu,floorPowerOfTwo:Lu,setQuaternionFromProperEuler:Uu,normalize:Pe,denormalize:Si};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(t,e,n,i,r,a,o,l,c){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const f=this.elements;return f[0]=t,f[1]=i,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],v=i[0],m=i[3],g=i[6],x=i[1],_=i[4],M=i[7],b=i[2],R=i[5],w=i[8];return r[0]=a*v+o*x+l*b,r[3]=a*m+o*_+l*R,r[6]=a*g+o*M+l*w,r[1]=c*v+f*x+h*b,r[4]=c*m+f*_+h*R,r[7]=c*g+f*M+h*w,r[2]=u*v+d*x+p*b,r[5]=u*m+d*_+p*R,r[8]=u*g+d*M+p*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,p=e*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(i*c-f*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(f*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Mr.makeScale(t,e)),this}rotate(t){return this.premultiply(Mr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Mr=new It;function tc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Du(){const s=ar("canvas");return s.style.display="block",s}const Ca={};function Qs(s){s in Ca||(Ca[s]=!0,console.warn(s))}function Fu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Iu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ou(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Pa=new It().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),La=new It().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Yi={[Fn]:{transfer:ir,primaries:sr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Ze]:{transfer:ae,primaries:sr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[fr]:{transfer:ir,primaries:rr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(La),fromReference:s=>s.applyMatrix3(Pa)},[ra]:{transfer:ae,primaries:rr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(La),fromReference:s=>s.applyMatrix3(Pa).convertLinearToSRGB()}},Nu=new Set([Fn,fr]),te={enabled:!0,_workingColorSpace:Fn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Nu.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Yi[t].toReference,i=Yi[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Yi[s].primaries},getTransfer:function(s){return s===An?ir:Yi[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(Yi[t].luminanceCoefficients)}};function Ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let si;class Bu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{si===void 0&&(si=ar("canvas")),si.width=t.width,si.height=t.height;const n=si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zu=0;class ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sr(i[a].image)):r.push(Sr(i[a]))}else r=Sr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Sr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ku=0;class De extends ti{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=Kn,i=Kn,r=Je,a=qn,o=tn,l=vn,c=De.DEFAULT_ANISOTROPY,f=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Oi(),this.name="",this.source=new ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Gl;De.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,i=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,M=(d+1)/2,b=(g+1)/2,R=(f+u)/4,w=(h+v)/4,C=(p+m)/4;return _>M&&_>b?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=R/n,r=w/n):M>b?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=R/i,r=C/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=w/r,i=C/r),this.set(n,i,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(h-v)/x,this.z=(u-f)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gu extends ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new De(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ec(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Gu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nc extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hu extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ni{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],f=n[i+2],h=n[i+3];const u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||l!==u||c!==d||f!==p){let m=1-o;const g=l*u+c*d+f*p+h*v,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const b=Math.sqrt(_),R=Math.atan2(b,g*x);m=Math.sin(m*R)/b,o=Math.sin(o*R)/b}const M=o*x;if(l=l*m+u*M,c=c*m+d*M,f=f*m+p*M,h=h*m+v*M,m===1-o){const b=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=b,c*=b,f*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],f=n[i+3],h=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*h+l*d-c*u,t[e+1]=l*p+f*u+c*h-o*d,t[e+2]=c*p+f*d+o*u-l*h,t[e+3]=f*p-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(i/2),h=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+i*c-r*l,this._y=i*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-i*o,this._w=a*f-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ua.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ua.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),f=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=i+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Er.copy(this).projectOnVector(t),this.sub(Er)}reflect(t){return this.sub(Er.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Er=new A,Ua=new Ni;class vs{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ye.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ye.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ye.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ye):Ye.fromBufferAttribute(r,a),Ye.applyMatrix4(t.matrixWorld),this.expandByPoint(Ye);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)),xs.applyMatrix4(t.matrixWorld),this.union(xs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ye),Ye.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ki),Ms.subVectors(this.max,Ki),ri.subVectors(t.a,Ki),oi.subVectors(t.b,Ki),ai.subVectors(t.c,Ki),xn.subVectors(oi,ri),Mn.subVectors(ai,oi),Bn.subVectors(ri,ai);let e=[0,-xn.z,xn.y,0,-Mn.z,Mn.y,0,-Bn.z,Bn.y,xn.z,0,-xn.x,Mn.z,0,-Mn.x,Bn.z,0,-Bn.x,-xn.y,xn.x,0,-Mn.y,Mn.x,0,-Bn.y,Bn.x,0];return!br(e,ri,oi,ai,Ms)||(e=[1,0,0,0,1,0,0,0,1],!br(e,ri,oi,ai,Ms))?!1:(ys.crossVectors(xn,Mn),e=[ys.x,ys.y,ys.z],br(e,ri,oi,ai,Ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ye).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ye).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const an=[new A,new A,new A,new A,new A,new A,new A,new A],Ye=new A,xs=new vs,ri=new A,oi=new A,ai=new A,xn=new A,Mn=new A,Bn=new A,Ki=new A,Ms=new A,ys=new A,zn=new A;function br(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){zn.fromArray(s,r);const o=i.x*Math.abs(zn.x)+i.y*Math.abs(zn.y)+i.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),f=n.dot(zn);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Vu=new vs,qi=new A,wr=new A;class dr{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);const e=qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(wr)),this.expandByPoint(qi.copy(t.center).sub(wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ln=new A,Tr=new A,Ss=new A,yn=new A,Rr=new A,Es=new A,Ar=new A;class aa{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Tr.copy(t).add(e).multiplyScalar(.5),Ss.copy(e).sub(t).normalize(),yn.copy(this.origin).sub(Tr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ss),o=yn.dot(this.direction),l=-yn.dot(Ss),c=yn.lengthSq(),f=Math.abs(1-a*a);let h,u,d,p;if(f>0)if(h=a*l-o,u=a*o-l,p=r*f,h>=0)if(u>=-p)if(u<=p){const v=1/f;h*=v,u*=v,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Tr).addScaledVector(Ss,u),d}intersectSphere(t,e){ln.subVectors(t.center,this.origin);const n=ln.dot(this.direction),i=ln.dot(ln)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,n,i,r){Rr.subVectors(e,t),Es.subVectors(n,t),Ar.crossVectors(Rr,Es);let a=this.direction.dot(Ar),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yn.subVectors(this.origin,t);const l=o*this.direction.dot(Es.crossVectors(yn,Es));if(l<0)return null;const c=o*this.direction.dot(Rr.cross(yn));if(c<0||l+c>a)return null;const f=-o*yn.dot(Ar);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,i,r,a,o,l,c,f,h,u,d,p,v,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,f,h,u,d,p,v,m)}set(t,e,n,i,r,a,o,l,c,f,h,u,d,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/li.setFromMatrixColumn(t,0).length(),r=1/li.setFromMatrixColumn(t,1).length(),a=1/li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=a*f,d=a*h,p=o*f,v=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*f,d=a*h,p=o*f,v=o*h;e[0]=l*f,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=v-u*h,e[8]=p*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+p,e[10]=u-v*h}else if(t.order==="XZY"){const u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=a*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wu,t,Xu)}lookAt(t,e,n){const i=this.elements;return Ne.subVectors(t,e),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),Sn.crossVectors(n,Ne),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),Sn.crossVectors(n,Ne)),Sn.normalize(),bs.crossVectors(Ne,Sn),i[0]=Sn.x,i[4]=bs.x,i[8]=Ne.x,i[1]=Sn.y,i[5]=bs.y,i[9]=Ne.y,i[2]=Sn.z,i[6]=bs.z,i[10]=Ne.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],_=n[7],M=n[11],b=n[15],R=i[0],w=i[4],C=i[8],L=i[12],y=i[1],E=i[5],D=i[9],B=i[13],V=i[2],$=i[6],W=i[10],tt=i[14],j=i[3],ot=i[7],vt=i[11],wt=i[15];return r[0]=a*R+o*y+l*V+c*j,r[4]=a*w+o*E+l*$+c*ot,r[8]=a*C+o*D+l*W+c*vt,r[12]=a*L+o*B+l*tt+c*wt,r[1]=f*R+h*y+u*V+d*j,r[5]=f*w+h*E+u*$+d*ot,r[9]=f*C+h*D+u*W+d*vt,r[13]=f*L+h*B+u*tt+d*wt,r[2]=p*R+v*y+m*V+g*j,r[6]=p*w+v*E+m*$+g*ot,r[10]=p*C+v*D+m*W+g*vt,r[14]=p*L+v*B+m*tt+g*wt,r[3]=x*R+_*y+M*V+b*j,r[7]=x*w+_*E+M*$+b*ot,r[11]=x*C+_*D+M*W+b*vt,r[15]=x*L+_*B+M*tt+b*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15];return p*(+r*l*h-i*c*h-r*o*u+n*c*u+i*o*d-n*l*d)+v*(+e*l*d-e*c*u+r*a*u-i*a*d+i*c*f-r*l*f)+m*(+e*c*h-e*o*d-r*a*h+n*a*d+r*o*f-n*c*f)+g*(-i*o*f-e*l*h+e*o*u+i*a*h-n*a*u+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=h*m*c-v*u*c+v*l*d-o*m*d-h*l*g+o*u*g,_=p*u*c-f*m*c-p*l*d+a*m*d+f*l*g-a*u*g,M=f*v*c-p*h*c+p*o*d-a*v*d-f*o*g+a*h*g,b=p*h*l-f*v*l-p*o*u+a*v*u+f*o*m-a*h*m,R=e*x+n*_+i*M+r*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/R;return t[0]=x*w,t[1]=(v*u*r-h*m*r-v*i*d+n*m*d+h*i*g-n*u*g)*w,t[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*g+n*l*g)*w,t[3]=(h*l*r-o*u*r-h*i*c+n*u*c+o*i*d-n*l*d)*w,t[4]=_*w,t[5]=(f*m*r-p*u*r+p*i*d-e*m*d-f*i*g+e*u*g)*w,t[6]=(p*l*r-a*m*r-p*i*c+e*m*c+a*i*g-e*l*g)*w,t[7]=(a*u*r-f*l*r+f*i*c-e*u*c-a*i*d+e*l*d)*w,t[8]=M*w,t[9]=(p*h*r-f*v*r-p*n*d+e*v*d+f*n*g-e*h*g)*w,t[10]=(a*v*r-p*o*r+p*n*c-e*v*c-a*n*g+e*o*g)*w,t[11]=(f*o*r-a*h*r-f*n*c+e*h*c+a*n*d-e*o*d)*w,t[12]=b*w,t[13]=(f*v*i-p*h*i+p*n*u-e*v*u-f*n*m+e*h*m)*w,t[14]=(p*o*i-a*v*i-p*n*l+e*v*l+a*n*m-e*o*m)*w,t[15]=(a*h*i-f*o*i+f*n*l-e*h*l-a*n*u+e*o*u)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,f*o+n,f*l-i*a,0,c*l-i*o,f*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,p=r*h,v=a*f,m=a*h,g=o*h,x=l*c,_=l*f,M=l*h,b=n.x,R=n.y,w=n.z;return i[0]=(1-(v+g))*b,i[1]=(d+M)*b,i[2]=(p-_)*b,i[3]=0,i[4]=(d-M)*R,i[5]=(1-(u+g))*R,i[6]=(m+x)*R,i[7]=0,i[8]=(p+_)*w,i[9]=(m-x)*w,i[10]=(1-(u+v))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=li.set(i[0],i[1],i[2]).length();const a=li.set(i[4],i[5],i[6]).length(),o=li.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ke.copy(this);const c=1/r,f=1/a,h=1/o;return Ke.elements[0]*=c,Ke.elements[1]*=c,Ke.elements[2]*=c,Ke.elements[4]*=f,Ke.elements[5]*=f,Ke.elements[6]*=f,Ke.elements[8]*=h,Ke.elements[9]*=h,Ke.elements[10]*=h,e.setFromRotationMatrix(Ke),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=gn){const l=this.elements,c=2*r/(e-t),f=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let d,p;if(o===gn)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===or)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=gn){const l=this.elements,c=1/(e-t),f=1/(n-i),h=1/(a-r),u=(e+t)*c,d=(n+i)*f;let p,v;if(o===gn)p=(a+r)*h,v=-2*h;else if(o===or)p=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const li=new A,Ke=new re,Wu=new A(0,0,0),Xu=new A(1,1,1),Sn=new A,bs=new A,Ne=new A,Da=new re,Fa=new Ni;class en{constructor(t=0,e=0,n=0,i=en.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],f=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Da.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Da,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fa.setFromEuler(this),this.setFromQuaternion(Fa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class la{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $u=0;const Ia=new A,ci=new Ni,cn=new re,ws=new A,Zi=new A,ju=new A,Yu=new Ni,Oa=new A(1,0,0),Na=new A(0,1,0),Ba=new A(0,0,1),za={type:"added"},Ku={type:"removed"},ui={type:"childadded",child:null},Cr={type:"childremoved",child:null};class xe extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new A,e=new en,n=new Ni,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new It}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.multiply(ci),this}rotateOnWorldAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.premultiply(ci),this}rotateX(t){return this.rotateOnAxis(Oa,t)}rotateY(t){return this.rotateOnAxis(Na,t)}rotateZ(t){return this.rotateOnAxis(Ba,t)}translateOnAxis(t,e){return Ia.copy(t).applyQuaternion(this.quaternion),this.position.add(Ia.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oa,t)}translateY(t){return this.translateOnAxis(Na,t)}translateZ(t){return this.translateOnAxis(Ba,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ws.copy(t):ws.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(Zi,ws,this.up):cn.lookAt(ws,Zi,this.up),this.quaternion.setFromRotationMatrix(cn),i&&(cn.extractRotation(i.matrixWorld),ci.setFromRotationMatrix(cn),this.quaternion.premultiply(ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(za),ui.child=t,this.dispatchEvent(ui),ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ku),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(za),ui.child=t,this.dispatchEvent(ui),ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,t,ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,Yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}xe.DEFAULT_UP=new A(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qe=new A,un=new A,Pr=new A,hn=new A,hi=new A,fi=new A,ka=new A,Lr=new A,Ur=new A,Dr=new A,Fr=new se,Ir=new se,Or=new se;class Qe{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qe.subVectors(t,e),i.cross(qe);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qe.subVectors(i,e),un.subVectors(n,e),Pr.subVectors(t,e);const a=qe.dot(qe),o=qe.dot(un),l=qe.dot(Pr),c=un.dot(un),f=un.dot(Pr),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(c*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(a,hn.y),l.addScaledVector(o,hn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Fr.setScalar(0),Ir.setScalar(0),Or.setScalar(0),Fr.fromBufferAttribute(t,e),Ir.fromBufferAttribute(t,n),Or.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Fr,r.x),a.addScaledVector(Ir,r.y),a.addScaledVector(Or,r.z),a}static isFrontFacing(t,e,n,i){return qe.subVectors(n,e),un.subVectors(t,e),qe.cross(un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),un.subVectors(this.a,this.b),qe.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;hi.subVectors(i,n),fi.subVectors(r,n),Lr.subVectors(t,n);const l=hi.dot(Lr),c=fi.dot(Lr);if(l<=0&&c<=0)return e.copy(n);Ur.subVectors(t,i);const f=hi.dot(Ur),h=fi.dot(Ur);if(f>=0&&h<=f)return e.copy(i);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(hi,a);Dr.subVectors(t,r);const d=hi.dot(Dr),p=fi.dot(Dr);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(fi,o);const m=f*p-d*h;if(m<=0&&h-f>=0&&d-p>=0)return ka.subVectors(r,i),o=(h-f)/(h-f+(d-p)),e.copy(i).addScaledVector(ka,o);const g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(hi,a).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function Nr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=oa(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nr(a,r,t+1/3),this.g=Nr(a,r,t),this.b=Nr(a,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const n=ic[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return te.fromWorkingColorSpace(Ee.copy(this),t),Math.round(_e(Ee.r*255,0,255))*65536+Math.round(_e(Ee.g*255,0,255))*256+Math.round(_e(Ee.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ee.copy(this),e);const n=Ee.r,i=Ee.g,r=Ee.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Ze){te.fromWorkingColorSpace(Ee.copy(this),t);const e=Ee.r,n=Ee.g,i=Ee.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(Ts);const n=ss(En.h,Ts.h,e),i=ss(En.s,Ts.s,e),r=ss(En.l,Ts.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ee=new zt;zt.NAMES=ic;let qu=0;class Bi extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Ti,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=lo,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ao&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sn extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const he=new A,Rs=new Et;class je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ta,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rs.fromBufferAttribute(this,e),Rs.applyMatrix3(t),this.setXY(e,Rs.x,Rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix3(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix4(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyNormalMatrix(t),this.setXYZ(e,he.x,he.y,he.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.transformDirection(t),this.setXYZ(e,he.x,he.y,he.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Si(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Si(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Si(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ta&&(t.usage=this.usage),t}}class sc extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rc extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Me extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zu=0;const Ve=new re,Br=new xe,di=new A,Be=new vs,Ji=new vs,ve=new A;class Fe extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tc(t)?rc:sc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ve.makeRotationFromQuaternion(t),this.applyMatrix4(Ve),this}rotateX(t){return Ve.makeRotationX(t),this.applyMatrix4(Ve),this}rotateY(t){return Ve.makeRotationY(t),this.applyMatrix4(Ve),this}rotateZ(t){return Ve.makeRotationZ(t),this.applyMatrix4(Ve),this}translate(t,e,n){return Ve.makeTranslation(t,e,n),this.applyMatrix4(Ve),this}scale(t,e,n){return Ve.makeScale(t,e,n),this.applyMatrix4(Ve),this}lookAt(t){return Br.lookAt(t),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Me(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ji.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(Be.min,Ji.min),Be.expandByPoint(ve),ve.addVectors(Be.max,Ji.max),Be.expandByPoint(ve)):(Be.expandByPoint(Ji.min),Be.expandByPoint(Ji.max))}Be.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ve.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ve.fromBufferAttribute(o,c),l&&(di.fromBufferAttribute(t,c),ve.add(di)),i=Math.max(i,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new A,l[C]=new A;const c=new A,f=new A,h=new A,u=new Et,d=new Et,p=new Et,v=new A,m=new A;function g(C,L,y){c.fromBufferAttribute(n,C),f.fromBufferAttribute(n,L),h.fromBufferAttribute(n,y),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,y),f.sub(c),h.sub(c),d.sub(u),p.sub(u);const E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(E),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(E),o[C].add(v),o[L].add(v),o[y].add(v),l[C].add(m),l[L].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,L=x.length;C<L;++C){const y=x[C],E=y.start,D=y.count;for(let B=E,V=E+D;B<V;B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const _=new A,M=new A,b=new A,R=new A;function w(C){b.fromBufferAttribute(i,C),R.copy(b);const L=o[C];_.copy(L),_.sub(b.multiplyScalar(b.dot(L))).normalize(),M.crossVectors(R,L);const E=M.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,E)}for(let C=0,L=x.length;C<L;++C){const y=x[C],E=y.start,D=y.count;for(let B=E,V=E+D;B<V;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new A,r=new A,a=new A,o=new A,l=new A,c=new A,f=new A,h=new A;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(o,l){const c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let g=0;g<f;g++)u[p++]=c[d++]}return new je(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){const u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const f=i[c];this.setAttribute(c,f.clone(e))}const r=t.morphAttributes;for(const c in r){const f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,f=a.length;c<f;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ga=new re,kn=new aa,As=new dr,Ha=new A,Cs=new A,Ps=new A,Ls=new A,zr=new A,Us=new A,Va=new A,Ds=new A;class ie extends xe{constructor(t=new Fe,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Us.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=o[l],h=r[l];f!==0&&(zr.fromBufferAttribute(h,t),a?Us.addScaledVector(zr,f):Us.addScaledVector(zr.sub(e),f))}e.add(Us)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(r),kn.copy(t.ray).recast(t.near),!(As.containsPoint(kn.origin)===!1&&(kn.intersectSphere(As,Ha)===null||kn.origin.distanceToSquared(Ha)>(t.far-t.near)**2))&&(Ga.copy(r).invert(),kn.copy(t.ray).applyMatrix4(Ga),!(n.boundingBox!==null&&kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,kn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,b=_;M<b;M+=3){const R=o.getX(M),w=o.getX(M+1),C=o.getX(M+2);i=Fs(this,g,t,n,c,f,h,R,w,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const x=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);i=Fs(this,a,t,n,c,f,h,x,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,b=_;M<b;M+=3){const R=M,w=M+1,C=M+2;i=Fs(this,g,t,n,c,f,h,R,w,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const x=m,_=m+1,M=m+2;i=Fs(this,a,t,n,c,f,h,x,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Ju(s,t,e,n,i,r,a,o){let l;if(t.side===Ue?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Un,o),l===null)return null;Ds.copy(o),Ds.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ds);return c<e.near||c>e.far?null:{distance:c,point:Ds.clone(),object:s}}function Fs(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Cs),s.getVertexPosition(l,Ps),s.getVertexPosition(c,Ls);const f=Ju(s,t,e,n,Cs,Ps,Ls,Va);if(f){const h=new A;Qe.getBarycoord(Va,Cs,Ps,Ls,h),i&&(f.uv=Qe.getInterpolatedAttribute(i,o,l,c,h,new Et)),r&&(f.uv1=Qe.getInterpolatedAttribute(r,o,l,c,h,new Et)),a&&(f.normal=Qe.getInterpolatedAttribute(a,o,l,c,h,new A),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new A,materialIndex:0};Qe.getNormal(Cs,Ps,Ls,u.normal),f.face=u,f.barycoord=h}return f}class ei extends Fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],f=[],h=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(h,2));function p(v,m,g,x,_,M,b,R,w,C,L){const y=M/w,E=b/C,D=M/2,B=b/2,V=R/2,$=w+1,W=C+1;let tt=0,j=0;const ot=new A;for(let vt=0;vt<W;vt++){const wt=vt*E-B;for(let Vt=0;Vt<$;Vt++){const Yt=Vt*y-D;ot[v]=Yt*x,ot[m]=wt*_,ot[g]=V,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[g]=R>0?1:-1,f.push(ot.x,ot.y,ot.z),h.push(Vt/w),h.push(1-vt/C),tt+=1}}for(let vt=0;vt<C;vt++)for(let wt=0;wt<w;wt++){const Vt=u+wt+$*vt,Yt=u+wt+$*(vt+1),Q=u+(wt+1)+$*(vt+1),st=u+(wt+1)+$*vt;l.push(Vt,Yt,st),l.push(Yt,Q,st),j+=6}o.addGroup(d,j,L),d+=j,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Le(s){const t={};for(let e=0;e<s.length;e++){const n=Fi(s[e]);for(const i in n)t[i]=n[i]}return t}function Qu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function oc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const th={clone:Fi,merge:Le};var eh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eh,this.fragmentShader=nh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fi(t.uniforms),this.uniformsGroups=Qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ac extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bn=new A,Wa=new Et,Xa=new Et;class ze extends ac{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,Wa,Xa),e.subVectors(Xa,Wa)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(is*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class ih extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ze(pi,mi,t,e);i.layers=this.layers,this.add(i);const r=new ze(pi,mi,t,e);r.layers=this.layers,this.add(r);const a=new ze(pi,mi,t,e);a.layers=this.layers,this.add(a);const o=new ze(pi,mi,t,e);o.layers=this.layers,this.add(o);const l=new ze(pi,mi,t,e);l.layers=this.layers,this.add(l);const c=new ze(pi,mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class lc extends De{constructor(t,e,n,i,r,a,o,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,i,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sh extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new lc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ei(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Pn});r.uniforms.tEquirect.value=e;const a=new ie(i,r),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=Je),new ih(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const kr=new A,rh=new A,oh=new It;class Xn{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=kr.subVectors(n,e).cross(rh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(kr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||oh.getNormalMatrix(t),i=this.coplanarPoint(kr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gn=new dr,Is=new A;class ca{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],f=i[5],h=i[6],u=i[7],d=i[8],p=i[9],v=i[10],m=i[11],g=i[12],x=i[13],_=i[14],M=i[15];if(n[0].setComponents(l-r,u-c,m-d,M-g).normalize(),n[1].setComponents(l+r,u+c,m+d,M+g).normalize(),n[2].setComponents(l+a,u+f,m+p,M+x).normalize(),n[3].setComponents(l-a,u-f,m-p,M-x).normalize(),n[4].setComponents(l-o,u-h,m-v,M-_).normalize(),e===gn)n[5].setComponents(l+o,u+h,m+v,M+_).normalize();else if(e===or)n[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){return Gn.center.set(0,0,0),Gn.radius=.7071067811865476,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Is.x=i.normal.x>0?t.max.x:t.min.x,Is.y=i.normal.y>0?t.max.y:t.min.y,Is.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Is)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ah(s){const t=new WeakMap;function e(o,l){const c=o.array,f=o.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const f=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){const p=h[u],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];s.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class pr extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,f=l+1,h=t/o,u=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<f;g++){const x=g*u-a;for(let _=0;_<c;_++){const M=_*h-r;p.push(M,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const _=x+c*g,M=x+c*(g+1),b=x+1+c*(g+1),R=x+1+c*g;d.push(_,M,R),d.push(M,b,R)}this.setIndex(d),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.width,t.height,t.widthSegments,t.heightSegments)}}var lh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ch=`#ifdef USE_ALPHAHASH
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
#endif`,uh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ph=`#ifdef USE_AOMAP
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
#endif`,mh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gh=`#ifdef USE_BATCHING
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
#endif`,vh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_h=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yh=`#ifdef USE_IRIDESCENCE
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
#endif`,Sh=`#ifdef USE_BUMPMAP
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
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ah=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ch=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lh=`#define PI 3.141592653589793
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
} // validated`,Uh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dh=`vec3 transformedNormal = objectNormal;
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
#endif`,Fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ih=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Oh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bh="gl_FragColor = linearToOutputTexel( gl_FragColor );",zh=`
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
}`,kh=`#ifdef USE_ENVMAP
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
#endif`,Gh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Vh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wh=`#ifdef USE_ENVMAP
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
#endif`,Xh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$h=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kh=`#ifdef USE_GRADIENTMAP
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
}`,qh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qh=`uniform bool receiveShadow;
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
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,of=`PhysicalMaterial material;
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
#endif`,af=`struct PhysicalMaterial {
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
}`,lf=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_f=`#if defined( USE_POINTS_UV )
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
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,Uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,If=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,td=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ed=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nd=`#ifdef USE_TRANSMISSION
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
#endif`,id=`#ifdef USE_TRANSMISSION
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
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ad=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ld=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cd=`uniform sampler2D t2D;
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
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pd=`#include <common>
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
}`,md=`#if DEPTH_PACKING == 3200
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
}`,gd=`#define DISTANCE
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
}`,vd=`#define DISTANCE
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
}`,_d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Md=`uniform float scale;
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
}`,yd=`uniform vec3 diffuse;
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
}`,Sd=`#include <common>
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
}`,Ed=`uniform vec3 diffuse;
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
}`,bd=`#define LAMBERT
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
}`,wd=`#define LAMBERT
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
}`,Td=`#define MATCAP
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
}`,Rd=`#define MATCAP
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
}`,Ad=`#define NORMAL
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
}`,Cd=`#define NORMAL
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
}`,Pd=`#define PHONG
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
}`,Ld=`#define PHONG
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
}`,Ud=`#define STANDARD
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
}`,Dd=`#define STANDARD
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
}`,Fd=`#define TOON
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
}`,Id=`#define TOON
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
}`,Od=`uniform float size;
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
}`,Nd=`uniform vec3 diffuse;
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
}`,Bd=`#include <common>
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
}`,zd=`uniform vec3 color;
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
}`,kd=`uniform float rotation;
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
}`,Gd=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:lh,alphahash_pars_fragment:ch,alphamap_fragment:uh,alphamap_pars_fragment:hh,alphatest_fragment:fh,alphatest_pars_fragment:dh,aomap_fragment:ph,aomap_pars_fragment:mh,batching_pars_vertex:gh,batching_vertex:vh,begin_vertex:_h,beginnormal_vertex:xh,bsdfs:Mh,iridescence_fragment:yh,bumpmap_pars_fragment:Sh,clipping_planes_fragment:Eh,clipping_planes_pars_fragment:bh,clipping_planes_pars_vertex:wh,clipping_planes_vertex:Th,color_fragment:Rh,color_pars_fragment:Ah,color_pars_vertex:Ch,color_vertex:Ph,common:Lh,cube_uv_reflection_fragment:Uh,defaultnormal_vertex:Dh,displacementmap_pars_vertex:Fh,displacementmap_vertex:Ih,emissivemap_fragment:Oh,emissivemap_pars_fragment:Nh,colorspace_fragment:Bh,colorspace_pars_fragment:zh,envmap_fragment:kh,envmap_common_pars_fragment:Gh,envmap_pars_fragment:Hh,envmap_pars_vertex:Vh,envmap_physical_pars_fragment:tf,envmap_vertex:Wh,fog_vertex:Xh,fog_pars_vertex:$h,fog_fragment:jh,fog_pars_fragment:Yh,gradientmap_pars_fragment:Kh,lightmap_pars_fragment:qh,lights_lambert_fragment:Zh,lights_lambert_pars_fragment:Jh,lights_pars_begin:Qh,lights_toon_fragment:ef,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:of,lights_physical_pars_fragment:af,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:uf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:pf,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:vf,map_particle_pars_fragment:_f,metalnessmap_fragment:xf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:yf,morphcolor_vertex:Sf,morphnormal_vertex:Ef,morphtarget_pars_vertex:bf,morphtarget_vertex:wf,normal_fragment_begin:Tf,normal_fragment_maps:Rf,normal_pars_fragment:Af,normal_pars_vertex:Cf,normal_vertex:Pf,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:Uf,clearcoat_normal_fragment_maps:Df,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:If,opaque_fragment:Of,packing:Nf,premultiplied_alpha_fragment:Bf,project_vertex:zf,dithering_fragment:kf,dithering_pars_fragment:Gf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:Xf,shadowmap_vertex:$f,shadowmask_pars_fragment:jf,skinbase_vertex:Yf,skinning_pars_vertex:Kf,skinning_vertex:qf,skinnormal_vertex:Zf,specularmap_fragment:Jf,specularmap_pars_fragment:Qf,tonemapping_fragment:td,tonemapping_pars_fragment:ed,transmission_fragment:nd,transmission_pars_fragment:id,uv_pars_fragment:sd,uv_pars_vertex:rd,uv_vertex:od,worldpos_vertex:ad,background_vert:ld,background_frag:cd,backgroundCube_vert:ud,backgroundCube_frag:hd,cube_vert:fd,cube_frag:dd,depth_vert:pd,depth_frag:md,distanceRGBA_vert:gd,distanceRGBA_frag:vd,equirect_vert:_d,equirect_frag:xd,linedashed_vert:Md,linedashed_frag:yd,meshbasic_vert:Sd,meshbasic_frag:Ed,meshlambert_vert:bd,meshlambert_frag:wd,meshmatcap_vert:Td,meshmatcap_frag:Rd,meshnormal_vert:Ad,meshnormal_frag:Cd,meshphong_vert:Pd,meshphong_frag:Ld,meshphysical_vert:Ud,meshphysical_frag:Dd,meshtoon_vert:Fd,meshtoon_frag:Id,points_vert:Od,points_frag:Nd,shadow_vert:Bd,shadow_frag:zd,sprite_vert:kd,sprite_frag:Gd},ht={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},rn={basic:{uniforms:Le([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Le([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new zt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Le([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Le([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Le([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new zt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Le([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Le([ht.points,ht.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Le([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Le([ht.common,ht.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Le([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Le([ht.sprite,ht.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Le([ht.common,ht.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Le([ht.lights,ht.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};rn.physical={uniforms:Le([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const Os={r:0,b:0,g:0},Hn=new en,Hd=new re;function Vd(s,t,e,n,i,r,a){const o=new zt(0);let l=r===!0?0:1,c,f,h=null,u=0,d=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const M=p(x);M===null?g(o,l):M&&M.isColor&&(g(M,1),_=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,_){const M=p(_);M&&(M.isCubeTexture||M.mapping===hr)?(f===void 0&&(f=new ie(new ei(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Fi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Hn.copy(_.backgroundRotation),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Hd.makeRotationFromEuler(Hn)),f.material.toneMapped=te.getTransfer(M.colorSpace)!==ae,(h!==M||u!==M.version||d!==s.toneMapping)&&(f.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ie(new pr(2,2),new Dn({name:"BackgroundMaterial",uniforms:Fi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=te.getTransfer(M.colorSpace)!==ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,_){x.getRGB(Os,oc(s)),n.buffers.color.setClear(Os.r,Os.g,Os.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(o,l)},render:v,addToRenderList:m}}function Wd(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(y,E,D,B,V){let $=!1;const W=h(B,D,E);r!==W&&(r=W,c(r.object)),$=d(y,B,D,V),$&&p(y,B,D,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(y,E,D,B),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function f(y){return s.deleteVertexArray(y)}function h(y,E,D){const B=D.wireframe===!0;let V=n[y.id];V===void 0&&(V={},n[y.id]=V);let $=V[E.id];$===void 0&&($={},V[E.id]=$);let W=$[B];return W===void 0&&(W=u(l()),$[B]=W),W}function u(y){const E=[],D=[],B=[];for(let V=0;V<e;V++)E[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,E,D,B){const V=r.attributes,$=E.attributes;let W=0;const tt=D.getAttributes();for(const j in tt)if(tt[j].location>=0){const vt=V[j];let wt=$[j];if(wt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(wt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(wt=y.instanceColor)),vt===void 0||vt.attribute!==wt||wt&&vt.data!==wt.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function p(y,E,D,B){const V={},$=E.attributes;let W=0;const tt=D.getAttributes();for(const j in tt)if(tt[j].location>=0){let vt=$[j];vt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor));const wt={};wt.attribute=vt,vt&&vt.data&&(wt.data=vt.data),V[j]=wt,W++}r.attributes=V,r.attributesNum=W,r.index=B}function v(){const y=r.newAttributes;for(let E=0,D=y.length;E<D;E++)y[E]=0}function m(y){g(y,0)}function g(y,E){const D=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;D[y]=1,B[y]===0&&(s.enableVertexAttribArray(y),B[y]=1),V[y]!==E&&(s.vertexAttribDivisor(y,E),V[y]=E)}function x(){const y=r.newAttributes,E=r.enabledAttributes;for(let D=0,B=E.length;D<B;D++)E[D]!==y[D]&&(s.disableVertexAttribArray(D),E[D]=0)}function _(y,E,D,B,V,$,W){W===!0?s.vertexAttribIPointer(y,E,D,V,$):s.vertexAttribPointer(y,E,D,B,V,$)}function M(y,E,D,B){v();const V=B.attributes,$=D.getAttributes(),W=E.defaultAttributeValues;for(const tt in $){const j=$[tt];if(j.location>=0){let ot=V[tt];if(ot===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),ot!==void 0){const vt=ot.normalized,wt=ot.itemSize,Vt=t.get(ot);if(Vt===void 0)continue;const Yt=Vt.buffer,Q=Vt.type,st=Vt.bytesPerElement,_t=Q===s.INT||Q===s.UNSIGNED_INT||ot.gpuType===Qo;if(ot.isInterleavedBufferAttribute){const xt=ot.data,Dt=xt.stride,Ut=ot.offset;if(xt.isInstancedInterleavedBuffer){for(let kt=0;kt<j.locationSize;kt++)g(j.location+kt,xt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let kt=0;kt<j.locationSize;kt++)m(j.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let kt=0;kt<j.locationSize;kt++)_(j.location+kt,wt/j.locationSize,Q,vt,Dt*st,(Ut+wt/j.locationSize*kt)*st,_t)}else{if(ot.isInstancedBufferAttribute){for(let xt=0;xt<j.locationSize;xt++)g(j.location+xt,ot.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let xt=0;xt<j.locationSize;xt++)m(j.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let xt=0;xt<j.locationSize;xt++)_(j.location+xt,wt/j.locationSize,Q,vt,wt*st,wt/j.locationSize*xt*st,_t)}}else if(W!==void 0){const vt=W[tt];if(vt!==void 0)switch(vt.length){case 2:s.vertexAttrib2fv(j.location,vt);break;case 3:s.vertexAttrib3fv(j.location,vt);break;case 4:s.vertexAttrib4fv(j.location,vt);break;default:s.vertexAttrib1fv(j.location,vt)}}}}x()}function b(){C();for(const y in n){const E=n[y];for(const D in E){const B=E[D];for(const V in B)f(B[V].object),delete B[V];delete E[D]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const E=n[y.id];for(const D in E){const B=E[D];for(const V in B)f(B[V].object),delete B[V];delete E[D]}delete n[y.id]}function w(y){for(const E in n){const D=n[E];if(D[y.id]===void 0)continue;const B=D[y.id];for(const V in B)f(B[V].object),delete B[V];delete D[y.id]}}function C(){L(),a=!0,r!==i&&(r=i,c(r.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:L,dispose:b,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Xd(s,t,e){let n;function i(c){n=c}function r(c,f){s.drawArrays(n,c,f),e.update(f,n,1)}function a(c,f,h){h!==0&&(s.drawArraysInstanced(n,c,f,h),e.update(f,n,h))}function o(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];e.update(d,n,1)}function l(c,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=f[v];for(let v=0;v<u.length;v++)e.update(p,n,u[v])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $d(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==tn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const C=w===gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==vn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==mn&&!C)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:b,maxSamples:R}}function jd(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Xn,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||r&&!m)r?f(null):c();else{const x=r?0:n,_=x*4;let M=g.clippingState||null;l.value=M,M=f(p,u,_,d);for(let b=0;b!==_;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=d;_!==v;++_,M+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Yd(s){let t=new WeakMap;function e(a,o){return o===vo?a.mapping=Pi:o===_o&&(a.mapping=Li),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===vo||o===_o)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new sh(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class uc extends ac{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ei=4,$a=[.125,.215,.35,.446,.526,.582],Yn=20,Gr=new uc,ja=new zt;let Hr=null,Vr=0,Wr=0,Xr=!1;const $n=(1+Math.sqrt(5))/2,gi=1/$n,Ya=[new A(-$n,gi,0),new A($n,gi,0),new A(-gi,0,$n),new A(gi,0,$n),new A(0,$n,-gi),new A(0,$n,gi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class jo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Hr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Za(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hr,Vr,Wr),this._renderer.xr.enabled=Xr,t.scissorTest=!1,Ns(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Li?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:gs,format:tn,colorSpace:Fn,depthBuffer:!1},i=Ka(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ka(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kd(r)),this._blurMaterial=qd(r,t,e)}return i}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Gr)}_sceneToCubeUV(t,e,n,i){const o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(ja),f.toneMapping=Ln,f.autoClear=!1;const d=new sn({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),p=new ie(new ei,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(ja),v=!0);for(let g=0;g<6;g++){const x=g%3;x===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):x===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));const _=this._cubeSize;Ns(i,x*_,g>2?_:0,_,_),f.setRenderTarget(i),v&&f.render(p,o),f.render(t,o)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Pi||t.mapping===Li;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Za()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qa());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ns(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Gr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ya[(i-r-1)%Ya.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new ie(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Yn-1),v=r/p,m=isFinite(r)?1+Math.floor(f*v):Yn;m>Yn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yn}`);const g=[];let x=0;for(let w=0;w<Yn;++w){const C=w/v,L=Math.exp(-C*C/2);g.push(L),w===0?x+=L:w<m&&(x+=2*L)}for(let w=0;w<g.length;w++)g[w]=g[w]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;const M=this._sizeLods[i],b=3*M*(i>_-Ei?i-_+Ei:0),R=4*(this._cubeSize-M);Ns(e,b,R,3*M,2*M),l.setRenderTarget(e),l.render(h,Gr)}}function Kd(s){const t=[],e=[],n=[];let i=s;const r=s-Ei+1+$a.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ei?l=$a[a-s+Ei-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,v=3,m=2,g=1,x=new Float32Array(v*p*d),_=new Float32Array(m*p*d),M=new Float32Array(g*p*d);for(let R=0;R<d;R++){const w=R%3*2/3-1,C=R>2?0:-1,L=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];x.set(L,v*p*R),_.set(u,m*p*R);const y=[R,R,R,R,R,R];M.set(y,g*p*R)}const b=new Fe;b.setAttribute("position",new je(x,v)),b.setAttribute("uv",new je(_,m)),b.setAttribute("faceIndex",new je(M,g)),t.push(b),i>Ei&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ka(s,t,e){const n=new Qn(s,t,e);return n.texture.mapping=hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ns(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function qd(s,t,e){const n=new Float32Array(Yn),i=new A(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Yn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ua(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function qa(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ua(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Za(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function ua(){return`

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
	`}function Zd(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===vo||l===_o,f=l===Pi||l===Li;if(c||f){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new jo(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||f&&d&&i(d)?(e===null&&(e=new jo(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Jd(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qd(s,t,e,n){const i={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);for(const p in u.morphAttributes){const v=u.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)t.remove(v[m])}u.removeEventListener("dispose",a),delete i[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)t.update(u[p],s.ARRAY_BUFFER);const d=h.morphAttributes;for(const p in d){const v=d[p];for(let m=0,g=v.length;m<g;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(h){const u=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let _=0,M=x.length;_<M;_+=3){const b=x[_+0],R=x[_+1],w=x[_+2];u.push(b,R,R,w,w,b)}}else if(p!==void 0){const x=p.array;v=p.version;for(let _=0,M=x.length/3-1;_<M;_+=3){const b=_+0,R=_+1,w=_+2;u.push(b,R,R,w,w,b)}}else return;const m=new(tc(u)?rc:sc)(u,1);m.version=v;const g=r.get(h);g&&t.remove(g),r.set(h,m)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function tp(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function f(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function h(u,d,p,v){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/a,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let g=0;for(let x=0;x<p;x++)g+=d[x];for(let x=0;x<v.length;x++)e.update(g,n,v[x])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function ep(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function np(s,t,e){const n=new WeakMap,i=new se;function r(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let b=o.attributes.position.count*M,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const w=new Float32Array(b*R*4*h),C=new nc(w,b,R,h);C.type=mn,C.needsUpdate=!0;const L=M*4;for(let E=0;E<h;E++){const D=g[E],B=x[E],V=_[E],$=b*R*4*E;for(let W=0;W<D.count;W++){const tt=W*L;p===!0&&(i.fromBufferAttribute(D,W),w[$+tt+0]=i.x,w[$+tt+1]=i.y,w[$+tt+2]=i.z,w[$+tt+3]=0),v===!0&&(i.fromBufferAttribute(B,W),w[$+tt+4]=i.x,w[$+tt+5]=i.y,w[$+tt+6]=i.z,w[$+tt+7]=0),m===!0&&(i.fromBufferAttribute(V,W),w[$+tt+8]=i.x,w[$+tt+9]=i.y,w[$+tt+10]=i.z,w[$+tt+11]=V.itemSize===4?i.w:1)}}u={count:h,texture:C,size:new Et(b,R)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function ip(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,f=l.geometry,h=t.get(l,f);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class hc extends De{constructor(t,e,n,i,r,a,o,l,c,f=Ri){if(f!==Ri&&f!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Ri&&(n=Jn),n===void 0&&f===Di&&(n=Ui),super(null,i,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const fc=new De,Ja=new hc(1,1),dc=new nc,pc=new Hu,mc=new lc,Qa=[],tl=[],el=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);function zi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Qa[i];if(r===void 0&&(r=new Float32Array(i),Qa[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function me(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function mr(s,t){let e=tl[t];e===void 0&&(e=new Int32Array(t),tl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function sp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;s.uniform2fv(this.addr,t),me(e,t)}}function op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;s.uniform3fv(this.addr,t),me(e,t)}}function ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;s.uniform4fv(this.addr,t),me(e,t)}}function lp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;il.set(n),s.uniformMatrix2fv(this.addr,!1,il),me(e,n)}}function cp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;nl.set(n),s.uniformMatrix3fv(this.addr,!1,nl),me(e,n)}}function up(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;el.set(n),s.uniformMatrix4fv(this.addr,!1,el),me(e,n)}}function hp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;s.uniform2iv(this.addr,t),me(e,t)}}function dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;s.uniform3iv(this.addr,t),me(e,t)}}function pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;s.uniform4iv(this.addr,t),me(e,t)}}function mp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;s.uniform2uiv(this.addr,t),me(e,t)}}function vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;s.uniform3uiv(this.addr,t),me(e,t)}}function _p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;s.uniform4uiv(this.addr,t),me(e,t)}}function xp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ja.compareFunction=Ql,r=Ja):r=fc,e.setTexture2D(t||r,i)}function Mp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||pc,i)}function yp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||mc,i)}function Sp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dc,i)}function Ep(s){switch(s){case 5126:return sp;case 35664:return rp;case 35665:return op;case 35666:return ap;case 35674:return lp;case 35675:return cp;case 35676:return up;case 5124:case 35670:return hp;case 35667:case 35671:return fp;case 35668:case 35672:return dp;case 35669:case 35673:return pp;case 5125:return mp;case 36294:return gp;case 36295:return vp;case 36296:return _p;case 35678:case 36198:case 36298:case 36306:case 35682:return xp;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return yp;case 36289:case 36303:case 36311:case 36292:return Sp}}function bp(s,t){s.uniform1fv(this.addr,t)}function wp(s,t){const e=zi(t,this.size,2);s.uniform2fv(this.addr,e)}function Tp(s,t){const e=zi(t,this.size,3);s.uniform3fv(this.addr,e)}function Rp(s,t){const e=zi(t,this.size,4);s.uniform4fv(this.addr,e)}function Ap(s,t){const e=zi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cp(s,t){const e=zi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pp(s,t){const e=zi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lp(s,t){s.uniform1iv(this.addr,t)}function Up(s,t){s.uniform2iv(this.addr,t)}function Dp(s,t){s.uniform3iv(this.addr,t)}function Fp(s,t){s.uniform4iv(this.addr,t)}function Ip(s,t){s.uniform1uiv(this.addr,t)}function Op(s,t){s.uniform2uiv(this.addr,t)}function Np(s,t){s.uniform3uiv(this.addr,t)}function Bp(s,t){s.uniform4uiv(this.addr,t)}function zp(s,t,e){const n=this.cache,i=t.length,r=mr(e,i);pe(n,r)||(s.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||fc,r[a])}function kp(s,t,e){const n=this.cache,i=t.length,r=mr(e,i);pe(n,r)||(s.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||pc,r[a])}function Gp(s,t,e){const n=this.cache,i=t.length,r=mr(e,i);pe(n,r)||(s.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||mc,r[a])}function Hp(s,t,e){const n=this.cache,i=t.length,r=mr(e,i);pe(n,r)||(s.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||dc,r[a])}function Vp(s){switch(s){case 5126:return bp;case 35664:return wp;case 35665:return Tp;case 35666:return Rp;case 35674:return Ap;case 35675:return Cp;case 35676:return Pp;case 5124:case 35670:return Lp;case 35667:case 35671:return Up;case 35668:case 35672:return Dp;case 35669:case 35673:return Fp;case 5125:return Ip;case 36294:return Op;case 36295:return Np;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Hp}}class Wp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ep(e.type)}}class Xp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vp(e.type)}}class $p{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const $r=/(\w+)(\])?(\[|\.)?/g;function sl(s,t){s.seq.push(t),s.map[t.id]=t}function jp(s,t,e){const n=s.name,i=n.length;for($r.lastIndex=0;;){const r=$r.exec(n),a=$r.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){sl(e,c===void 0?new Wp(o,s,t):new Xp(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new $p(o),sl(e,h)),e=h}}}class tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);jp(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function rl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Yp=37297;let Kp=0;function qp(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Zp(s){const t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(s);let n;switch(t===e?n="":t===rr&&e===sr?n="LinearDisplayP3ToLinearSRGB":t===sr&&e===rr&&(n="LinearSRGBToLinearDisplayP3"),s){case Fn:case fr:return[n,"LinearTransferOETF"];case Ze:case ra:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function ol(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+qp(s.getShaderSource(t),a)}else return i}function Jp(s,t){const e=Zp(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Qp(s,t){let e;switch(t){case tu:e="Linear";break;case eu:e="Reinhard";break;case nu:e="Cineon";break;case kl:e="ACESFilmic";break;case su:e="AgX";break;case ru:e="Neutral";break;case iu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Bs=new A;function tm(){te.getLuminanceCoefficients(Bs);const s=Bs.x.toFixed(4),t=Bs.y.toFixed(4),e=Bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function em(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function nm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function im(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function es(s){return s!==""}function al(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ll(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(s){return s.replace(sm,om)}const rm=new Map;function om(s,t){let e=Bt[t];if(e===void 0){const n=rm.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}const am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(s){return s.replace(am,lm)}function lm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ul(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function cm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function um(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Pi:case Li:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Li:t="ENVMAP_MODE_REFRACTION";break}return t}function fm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zl:t="ENVMAP_BLENDING_MULTIPLY";break;case Jc:t="ENVMAP_BLENDING_MIX";break;case Qc:t="ENVMAP_BLENDING_ADD";break}return t}function dm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function pm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=cm(e),c=um(e),f=hm(e),h=fm(e),u=dm(e),d=em(e),p=nm(r),v=i.createProgram();let m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(es).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(es).join(`
`),g.length>0&&(g+=`
`)):(m=[ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),g=[ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?Qp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Jp("linearToOutputTexel",e.outputColorSpace),tm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),a=Yo(a),a=al(a,e),a=ll(a,e),o=Yo(o),o=al(o,e),o=ll(o,e),a=cl(a),o=cl(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Ra?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ra?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=x+m+a,M=x+g+o,b=rl(i,i.VERTEX_SHADER,_),R=rl(i,i.FRAGMENT_SHADER,M);i.attachShader(v,b),i.attachShader(v,R),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function w(E){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(v).trim(),B=i.getShaderInfoLog(b).trim(),V=i.getShaderInfoLog(R).trim();let $=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,R);else{const tt=ol(i,b,"vertex"),j=ol(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+tt+`
`+j)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||V==="")&&(W=!1);W&&(E.diagnostics={runnable:$,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:g}})}i.deleteShader(b),i.deleteShader(R),C=new tr(i,v),L=im(i,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let L;this.getAttributes=function(){return L===void 0&&w(this),L};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Yp)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=R,this}let mm=0;class gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new vm(t),e.set(t,n)),n}}class vm{constructor(t){this.id=mm++,this.code=t,this.usedTimes=0}}function _m(s,t,e,n,i,r,a){const o=new la,l=new gm,c=new Set,f=[],h=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,d=i.vertexTextures;let p=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,E,D,B,V){const $=B.fog,W=V.geometry,tt=y.isMeshStandardMaterial?B.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||tt),ot=j&&j.mapping===hr?j.image.height:null,vt=v[y.type];y.precision!==null&&(p=i.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Vt=wt!==void 0?wt.length:0;let Yt=0;W.morphAttributes.position!==void 0&&(Yt=1),W.morphAttributes.normal!==void 0&&(Yt=2),W.morphAttributes.color!==void 0&&(Yt=3);let Q,st,_t,xt;if(vt){const ge=rn[vt];Q=ge.vertexShader,st=ge.fragmentShader}else Q=y.vertexShader,st=y.fragmentShader,l.update(y),_t=l.getVertexShaderID(y),xt=l.getFragmentShaderID(y);const Dt=s.getRenderTarget(),Ut=V.isInstancedMesh===!0,kt=V.isBatchedMesh===!0,Wt=!!y.map,Ot=!!y.matcap,z=!!j,Re=!!y.aoMap,Xt=!!y.lightMap,Gt=!!y.bumpMap,Ct=!!y.normalMap,Jt=!!y.displacementMap,At=!!y.emissiveMap,U=!!y.metalnessMap,T=!!y.roughnessMap,X=y.anisotropy>0,J=y.clearcoat>0,it=y.dispersion>0,Z=y.iridescence>0,bt=y.sheen>0,ut=y.transmission>0,yt=X&&!!y.anisotropyMap,Kt=J&&!!y.clearcoatMap,rt=J&&!!y.clearcoatNormalMap,mt=J&&!!y.clearcoatRoughnessMap,Pt=Z&&!!y.iridescenceMap,Lt=Z&&!!y.iridescenceThicknessMap,St=bt&&!!y.sheenColorMap,Ht=bt&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,ee=!!y.specularColorMap,G=!!y.specularIntensityMap,gt=ut&&!!y.transmissionMap,K=ut&&!!y.thicknessMap,et=!!y.gradientMap,pt=!!y.alphaMap,ft=y.alphaTest>0,$t=!!y.alphaHash,ce=!!y.extensions;let ye=Ln;y.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ye=s.toneMapping);const qt={shaderID:vt,shaderType:y.type,shaderName:y.name,vertexShader:Q,fragmentShader:st,defines:y.defines,customVertexShaderID:_t,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:kt,batchingColor:kt&&V._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&V.instanceColor!==null,instancingMorph:Ut&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Dt===null?s.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Fn,alphaToCoverage:!!y.alphaToCoverage,map:Wt,matcap:Ot,envMap:z,envMapMode:z&&j.mapping,envMapCubeUVHeight:ot,aoMap:Re,lightMap:Xt,bumpMap:Gt,normalMap:Ct,displacementMap:d&&Jt,emissiveMap:At,normalMapObjectSpace:Ct&&y.normalMapType===cu,normalMapTangentSpace:Ct&&y.normalMapType===Jl,metalnessMap:U,roughnessMap:T,anisotropy:X,anisotropyMap:yt,clearcoat:J,clearcoatMap:Kt,clearcoatNormalMap:rt,clearcoatRoughnessMap:mt,dispersion:it,iridescence:Z,iridescenceMap:Pt,iridescenceThicknessMap:Lt,sheen:bt,sheenColorMap:St,sheenRoughnessMap:Ht,specularMap:Ft,specularColorMap:ee,specularIntensityMap:G,transmission:ut,transmissionMap:gt,thicknessMap:K,gradientMap:et,opaque:y.transparent===!1&&y.blending===Ti&&y.alphaToCoverage===!1,alphaMap:pt,alphaTest:ft,alphaHash:$t,combine:y.combine,mapUv:Wt&&m(y.map.channel),aoMapUv:Re&&m(y.aoMap.channel),lightMapUv:Xt&&m(y.lightMap.channel),bumpMapUv:Gt&&m(y.bumpMap.channel),normalMapUv:Ct&&m(y.normalMap.channel),displacementMapUv:Jt&&m(y.displacementMap.channel),emissiveMapUv:At&&m(y.emissiveMap.channel),metalnessMapUv:U&&m(y.metalnessMap.channel),roughnessMapUv:T&&m(y.roughnessMap.channel),anisotropyMapUv:yt&&m(y.anisotropyMap.channel),clearcoatMapUv:Kt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&m(y.sheenRoughnessMap.channel),specularMapUv:Ft&&m(y.specularMap.channel),specularColorMapUv:ee&&m(y.specularColorMap.channel),specularIntensityMapUv:G&&m(y.specularIntensityMap.channel),transmissionMapUv:gt&&m(y.transmissionMap.channel),thicknessMapUv:K&&m(y.thicknessMap.channel),alphaMapUv:pt&&m(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ct||X),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(Wt||pt),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:Yt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:Wt&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===ae,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===on,flipSided:y.side===Ue,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ce&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&y.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function x(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)E.push(D),E.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(_(E,y),M(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function _(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function M(y,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.alphaToCoverage&&o.enable(20),y.push(o.mask)}function b(y){const E=v[y.type];let D;if(E){const B=rn[E];D=th.clone(B.uniforms)}else D=y.uniforms;return D}function R(y,E){let D;for(let B=0,V=f.length;B<V;B++){const $=f[B];if($.cacheKey===E){D=$,++D.usedTimes;break}}return D===void 0&&(D=new pm(s,E,y,r),f.push(D)),D}function w(y){if(--y.usedTimes===0){const E=f.indexOf(y);f[E]=f[f.length-1],f.pop(),y.destroy()}}function C(y){l.remove(y)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:f,dispose:L}}function xm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Mm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function hl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h,u,d,p,v,m){let g=s[t];return g===void 0?(g={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:m},s[t]=g):(g.id=h.id,g.object=h,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=h.renderOrder,g.z=v,g.group=m),t++,g}function o(h,u,d,p,v,m){const g=a(h,u,d,p,v,m);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):e.push(g)}function l(h,u,d,p,v,m){const g=a(h,u,d,p,v,m);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):e.unshift(g)}function c(h,u){e.length>1&&e.sort(h||Mm),n.length>1&&n.sort(u||hl),i.length>1&&i.sort(u||hl)}function f(){for(let h=t,u=s.length;h<u;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:f,sort:c}}function ym(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new fl,s.set(n,[a])):i>=r.length?(a=new fl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Sm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new zt};break;case"SpotLight":e={position:new A,direction:new A,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function Em(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let bm=0;function wm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Tm(s){const t=new Sm,e=Em(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const i=new A,r=new re,a=new re;function o(c){let f=0,h=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,x=0,_=0,M=0,b=0,R=0,w=0;c.sort(wm);for(let L=0,y=c.length;L<y;L++){const E=c[L],D=E.color,B=E.intensity,V=E.distance,$=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=D.r*B,h+=D.g*B,u+=D.b*B;else if(E.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(E.sh.coefficients[W],B);w++}else if(E.isDirectionalLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const tt=E.shadow,j=e.get(E);j.shadowIntensity=tt.intensity,j.shadowBias=tt.bias,j.shadowNormalBias=tt.normalBias,j.shadowRadius=tt.radius,j.shadowMapSize=tt.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=E.shadow.matrix,x++}n.directional[d]=W,d++}else if(E.isSpotLight){const W=t.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(D).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[v]=W;const tt=E.shadow;if(E.map&&(n.spotLightMap[b]=E.map,b++,tt.updateMatrices(E),E.castShadow&&R++),n.spotLightMatrix[v]=tt.matrix,E.castShadow){const j=e.get(E);j.shadowIntensity=tt.intensity,j.shadowBias=tt.bias,j.shadowNormalBias=tt.normalBias,j.shadowRadius=tt.radius,j.shadowMapSize=tt.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=$,M++}v++}else if(E.isRectAreaLight){const W=t.get(E);W.color.copy(D).multiplyScalar(B),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=W,m++}else if(E.isPointLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){const tt=E.shadow,j=e.get(E);j.shadowIntensity=tt.intensity,j.shadowBias=tt.bias,j.shadowNormalBias=tt.normalBias,j.shadowRadius=tt.radius,j.shadowMapSize=tt.mapSize,j.shadowCameraNear=tt.camera.near,j.shadowCameraFar=tt.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=E.shadow.matrix,_++}n.point[p]=W,p++}else if(E.isHemisphereLight){const W=t.get(E);W.skyColor.copy(E.color).multiplyScalar(B),W.groundColor.copy(E.groundColor).multiplyScalar(B),n.hemi[g]=W,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==x||C.numPointShadows!==_||C.numSpotShadows!==M||C.numSpotMaps!==b||C.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=x,C.numPointShadows=_,C.numSpotShadows=M,C.numSpotMaps=b,C.numLightProbes=w,n.version=bm++)}function l(c,f){let h=0,u=0,d=0,p=0,v=0;const m=f.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const _=c[g];if(_.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),h++}else if(_.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const M=n.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function dl(s){const t=new Tm(s),e=[],n=[];function i(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Rm(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new dl(s),t.set(i,[o])):r>=a.length?(o=new dl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Am extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cm extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lm=`uniform sampler2D shadow_pass;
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
}`;function Um(s,t,e){let n=new ca;const i=new Et,r=new Et,a=new se,o=new Am({depthPacking:lu}),l=new Cm,c={},f=e.maxTextureSize,h={[Un]:Ue,[Ue]:Un,[on]:on},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Pm,fragmentShader:Lm}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Fe;p.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let g=this.type;this.render=function(R,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const L=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Pn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=g!==fn&&this.type===fn,V=g===fn&&this.type!==fn;for(let $=0,W=R.length;$<W;$++){const tt=R[$],j=tt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const ot=j.getFrameExtents();if(i.multiply(ot),r.copy(j.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/ot.x),i.x=r.x*ot.x,j.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/ot.y),i.y=r.y*ot.y,j.mapSize.y=r.y)),j.map===null||B===!0||V===!0){const wt=this.type!==fn?{minFilter:$e,magFilter:$e}:{};j.map!==null&&j.map.dispose(),j.map=new Qn(i.x,i.y,wt),j.map.texture.name=tt.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const vt=j.getViewportCount();for(let wt=0;wt<vt;wt++){const Vt=j.getViewport(wt);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),D.viewport(a),j.updateMatrices(tt,wt),n=j.getFrustum(),M(w,C,j.camera,tt,this.type)}j.isPointLightShadow!==!0&&this.type===fn&&x(j,C),j.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,y,E)};function x(R,w){const C=t.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Qn(i.x,i.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(w,null,C,u,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(w,null,C,d,v,null)}function _(R,w,C,L){let y=null;const E=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)y=E;else if(y=C.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const D=y.uuid,B=w.uuid;let V=c[D];V===void 0&&(V={},c[D]=V);let $=V[B];$===void 0&&($=y.clone(),V[B]=$,w.addEventListener("dispose",b)),y=$}if(y.visible=w.visible,y.wireframe=w.wireframe,L===fn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:h[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=s.properties.get(y);D.light=C}return y}function M(R,w,C,L,y){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===fn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);const B=t.update(R),V=R.material;if(Array.isArray(V)){const $=B.groups;for(let W=0,tt=$.length;W<tt;W++){const j=$[W],ot=V[j.materialIndex];if(ot&&ot.visible){const vt=_(R,ot,L,y);R.onBeforeShadow(s,R,w,C,B,vt,j),s.renderBufferDirect(C,null,B,vt,R,j),R.onAfterShadow(s,R,w,C,B,vt,j)}}}else if(V.visible){const $=_(R,V,L,y);R.onBeforeShadow(s,R,w,C,B,$,null),s.renderBufferDirect(C,null,B,$,R,null),R.onAfterShadow(s,R,w,C,B,$,null)}}const D=R.children;for(let B=0,V=D.length;B<V;B++)M(D[B],w,C,L,y)}function b(R){R.target.removeEventListener("dispose",b);for(const C in c){const L=c[C],y=R.target.uuid;y in L&&(L[y].dispose(),delete L[y])}}}const Dm={[co]:uo,[ho]:mo,[fo]:go,[Ci]:po,[uo]:co,[mo]:ho,[go]:fo,[po]:Ci};function Fm(s){function t(){let G=!1;const gt=new se;let K=null;const et=new se(0,0,0,0);return{setMask:function(pt){K!==pt&&!G&&(s.colorMask(pt,pt,pt,pt),K=pt)},setLocked:function(pt){G=pt},setClear:function(pt,ft,$t,ce,ye){ye===!0&&(pt*=ce,ft*=ce,$t*=ce),gt.set(pt,ft,$t,ce),et.equals(gt)===!1&&(s.clearColor(pt,ft,$t,ce),et.copy(gt))},reset:function(){G=!1,K=null,et.set(-1,0,0,0)}}}function e(){let G=!1,gt=!1,K=null,et=null,pt=null;return{setReversed:function(ft){gt=ft},setTest:function(ft){ft?_t(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(ft){K!==ft&&!G&&(s.depthMask(ft),K=ft)},setFunc:function(ft){if(gt&&(ft=Dm[ft]),et!==ft){switch(ft){case co:s.depthFunc(s.NEVER);break;case uo:s.depthFunc(s.ALWAYS);break;case ho:s.depthFunc(s.LESS);break;case Ci:s.depthFunc(s.LEQUAL);break;case fo:s.depthFunc(s.EQUAL);break;case po:s.depthFunc(s.GEQUAL);break;case mo:s.depthFunc(s.GREATER);break;case go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=ft}},setLocked:function(ft){G=ft},setClear:function(ft){pt!==ft&&(s.clearDepth(ft),pt=ft)},reset:function(){G=!1,K=null,et=null,pt=null}}}function n(){let G=!1,gt=null,K=null,et=null,pt=null,ft=null,$t=null,ce=null,ye=null;return{setTest:function(qt){G||(qt?_t(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(qt){gt!==qt&&!G&&(s.stencilMask(qt),gt=qt)},setFunc:function(qt,ge,Ie){(K!==qt||et!==ge||pt!==Ie)&&(s.stencilFunc(qt,ge,Ie),K=qt,et=ge,pt=Ie)},setOp:function(qt,ge,Ie){(ft!==qt||$t!==ge||ce!==Ie)&&(s.stencilOp(qt,ge,Ie),ft=qt,$t=ge,ce=Ie)},setLocked:function(qt){G=qt},setClear:function(qt){ye!==qt&&(s.clearStencil(qt),ye=qt)},reset:function(){G=!1,gt=null,K=null,et=null,pt=null,ft=null,$t=null,ce=null,ye=null}}}const i=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap;let c={},f={},h=new WeakMap,u=[],d=null,p=!1,v=null,m=null,g=null,x=null,_=null,M=null,b=null,R=new zt(0,0,0),w=0,C=!1,L=null,y=null,E=null,D=null,B=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,W=0;const tt=s.getParameter(s.VERSION);tt.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(tt)[1]),$=W>=1):tt.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),$=W>=2);let j=null,ot={};const vt=s.getParameter(s.SCISSOR_BOX),wt=s.getParameter(s.VIEWPORT),Vt=new se().fromArray(vt),Yt=new se().fromArray(wt);function Q(G,gt,K,et){const pt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(G,ft),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<K;$t++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(gt+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return ft}const st={};st[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_t(s.DEPTH_TEST),r.setFunc(Ci),Xt(!1),Gt(ya),_t(s.CULL_FACE),z(Pn);function _t(G){c[G]!==!0&&(s.enable(G),c[G]=!0)}function xt(G){c[G]!==!1&&(s.disable(G),c[G]=!1)}function Dt(G,gt){return f[G]!==gt?(s.bindFramebuffer(G,gt),f[G]=gt,G===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=gt),G===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ut(G,gt){let K=u,et=!1;if(G){K=h.get(gt),K===void 0&&(K=[],h.set(gt,K));const pt=G.textures;if(K.length!==pt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,$t=pt.length;ft<$t;ft++)K[ft]=s.COLOR_ATTACHMENT0+ft;K.length=pt.length,et=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,et=!0);et&&s.drawBuffers(K)}function kt(G){return d!==G?(s.useProgram(G),d=G,!0):!1}const Wt={[jn]:s.FUNC_ADD,[Ic]:s.FUNC_SUBTRACT,[Oc]:s.FUNC_REVERSE_SUBTRACT};Wt[Nc]=s.MIN,Wt[Bc]=s.MAX;const Ot={[zc]:s.ZERO,[kc]:s.ONE,[Gc]:s.SRC_COLOR,[ao]:s.SRC_ALPHA,[jc]:s.SRC_ALPHA_SATURATE,[Xc]:s.DST_COLOR,[Vc]:s.DST_ALPHA,[Hc]:s.ONE_MINUS_SRC_COLOR,[lo]:s.ONE_MINUS_SRC_ALPHA,[$c]:s.ONE_MINUS_DST_COLOR,[Wc]:s.ONE_MINUS_DST_ALPHA,[Yc]:s.CONSTANT_COLOR,[Kc]:s.ONE_MINUS_CONSTANT_COLOR,[qc]:s.CONSTANT_ALPHA,[Zc]:s.ONE_MINUS_CONSTANT_ALPHA};function z(G,gt,K,et,pt,ft,$t,ce,ye,qt){if(G===Pn){p===!0&&(xt(s.BLEND),p=!1);return}if(p===!1&&(_t(s.BLEND),p=!0),G!==Fc){if(G!==v||qt!==C){if((m!==jn||_!==jn)&&(s.blendEquation(s.FUNC_ADD),m=jn,_=jn),qt)switch(G){case Ti:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sa:s.blendFunc(s.ONE,s.ONE);break;case Ea:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ba:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ti:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ea:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ba:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}g=null,x=null,M=null,b=null,R.set(0,0,0),w=0,v=G,C=qt}return}pt=pt||gt,ft=ft||K,$t=$t||et,(gt!==m||pt!==_)&&(s.blendEquationSeparate(Wt[gt],Wt[pt]),m=gt,_=pt),(K!==g||et!==x||ft!==M||$t!==b)&&(s.blendFuncSeparate(Ot[K],Ot[et],Ot[ft],Ot[$t]),g=K,x=et,M=ft,b=$t),(ce.equals(R)===!1||ye!==w)&&(s.blendColor(ce.r,ce.g,ce.b,ye),R.copy(ce),w=ye),v=G,C=!1}function Re(G,gt){G.side===on?xt(s.CULL_FACE):_t(s.CULL_FACE);let K=G.side===Ue;gt&&(K=!K),Xt(K),G.blending===Ti&&G.transparent===!1?z(Pn):z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),i.setMask(G.colorWrite);const et=G.stencilWrite;a.setTest(et),et&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Jt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(G){L!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),L=G)}function Gt(G){G!==Lc?(_t(s.CULL_FACE),G!==y&&(G===ya?s.cullFace(s.BACK):G===Uc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),y=G}function Ct(G){G!==E&&($&&s.lineWidth(G),E=G)}function Jt(G,gt,K){G?(_t(s.POLYGON_OFFSET_FILL),(D!==gt||B!==K)&&(s.polygonOffset(gt,K),D=gt,B=K)):xt(s.POLYGON_OFFSET_FILL)}function At(G){G?_t(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function U(G){G===void 0&&(G=s.TEXTURE0+V-1),j!==G&&(s.activeTexture(G),j=G)}function T(G,gt,K){K===void 0&&(j===null?K=s.TEXTURE0+V-1:K=j);let et=ot[K];et===void 0&&(et={type:void 0,texture:void 0},ot[K]=et),(et.type!==G||et.texture!==gt)&&(j!==K&&(s.activeTexture(K),j=K),s.bindTexture(G,gt||st[G]),et.type=G,et.texture=gt)}function X(){const G=ot[j];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(G){Vt.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Vt.copy(G))}function St(G){Yt.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),Yt.copy(G))}function Ht(G,gt){let K=l.get(gt);K===void 0&&(K=new WeakMap,l.set(gt,K));let et=K.get(G);et===void 0&&(et=s.getUniformBlockIndex(gt,G.name),K.set(G,et))}function Ft(G,gt){const et=l.get(gt).get(G);o.get(gt)!==et&&(s.uniformBlockBinding(gt,et,G.__bindingPointIndex),o.set(gt,et))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},j=null,ot={},f={},h=new WeakMap,u=[],d=null,p=!1,v=null,m=null,g=null,x=null,_=null,M=null,b=null,R=new zt(0,0,0),w=0,C=!1,L=null,y=null,E=null,D=null,B=null,Vt.set(0,0,s.canvas.width,s.canvas.height),Yt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:_t,disable:xt,bindFramebuffer:Dt,drawBuffers:Ut,useProgram:kt,setBlending:z,setMaterial:Re,setFlipSided:Xt,setCullFace:Gt,setLineWidth:Ct,setPolygonOffset:Jt,setScissorTest:At,activeTexture:U,bindTexture:T,unbindTexture:X,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:mt,texImage3D:Pt,updateUBOMapping:Ht,uniformBlockBinding:Ft,texStorage2D:Kt,texStorage3D:rt,texSubImage2D:Z,texSubImage3D:bt,compressedTexSubImage2D:ut,compressedTexSubImage3D:yt,scissor:Lt,viewport:St,reset:ee}}function pl(s,t,e,n){const i=Im(n);switch(e){case Xl:return s*t;case jl:return s*t;case Yl:return s*t*2;case Kl:return s*t/i.components*i.byteLength;case na:return s*t/i.components*i.byteLength;case ql:return s*t*2/i.components*i.byteLength;case ia:return s*t*2/i.components*i.byteLength;case $l:return s*t*3/i.components*i.byteLength;case tn:return s*t*4/i.components*i.byteLength;case sa:return s*t*4/i.components*i.byteLength;case Ys:case Ks:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qs:case Zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case So:case bo:return Math.max(s,16)*Math.max(t,8)/4;case yo:case Eo:return Math.max(s,8)*Math.max(t,8)/2;case wo:case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Io:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Js:case Ho:case Vo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zl:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xo:case $o:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Im(s){switch(s){case vn:case Hl:return{byteLength:1,components:1};case us:case Vl:case gs:return{byteLength:2,components:1};case ta:case ea:return{byteLength:2,components:4};case Jn:case Qo:case mn:return{byteLength:4,components:1};case Wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Om(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,T){return d?new OffscreenCanvas(U,T):ar("canvas")}function v(U,T,X){let J=1;const it=At(U);if((it.width>X||it.height>X)&&(J=X/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Z=Math.floor(J*it.width),bt=Math.floor(J*it.height);h===void 0&&(h=p(Z,bt));const ut=T?p(Z,bt):h;return ut.width=Z,ut.height=bt,ut.getContext("2d").drawImage(U,0,0,Z,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+bt+")."),ut}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),U;return U}function m(U){return U.generateMipmaps&&U.minFilter!==$e&&U.minFilter!==Je}function g(U){s.generateMipmap(U)}function x(U,T,X,J,it=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Z=T;if(T===s.RED&&(X===s.FLOAT&&(Z=s.R32F),X===s.HALF_FLOAT&&(Z=s.R16F),X===s.UNSIGNED_BYTE&&(Z=s.R8)),T===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.R8UI),X===s.UNSIGNED_SHORT&&(Z=s.R16UI),X===s.UNSIGNED_INT&&(Z=s.R32UI),X===s.BYTE&&(Z=s.R8I),X===s.SHORT&&(Z=s.R16I),X===s.INT&&(Z=s.R32I)),T===s.RG&&(X===s.FLOAT&&(Z=s.RG32F),X===s.HALF_FLOAT&&(Z=s.RG16F),X===s.UNSIGNED_BYTE&&(Z=s.RG8)),T===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RG8UI),X===s.UNSIGNED_SHORT&&(Z=s.RG16UI),X===s.UNSIGNED_INT&&(Z=s.RG32UI),X===s.BYTE&&(Z=s.RG8I),X===s.SHORT&&(Z=s.RG16I),X===s.INT&&(Z=s.RG32I)),T===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),X===s.UNSIGNED_INT&&(Z=s.RGB32UI),X===s.BYTE&&(Z=s.RGB8I),X===s.SHORT&&(Z=s.RGB16I),X===s.INT&&(Z=s.RGB32I)),T===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),X===s.UNSIGNED_INT&&(Z=s.RGBA32UI),X===s.BYTE&&(Z=s.RGBA8I),X===s.SHORT&&(Z=s.RGBA16I),X===s.INT&&(Z=s.RGBA32I)),T===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),T===s.RGBA){const bt=it?ir:te.getTransfer(J);X===s.FLOAT&&(Z=s.RGBA32F),X===s.HALF_FLOAT&&(Z=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Z=bt===ae?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(U,T){let X;return U?T===null||T===Jn||T===Ui?X=s.DEPTH24_STENCIL8:T===mn?X=s.DEPTH32F_STENCIL8:T===us&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Jn||T===Ui?X=s.DEPTH_COMPONENT24:T===mn?X=s.DEPTH_COMPONENT32F:T===us&&(X=s.DEPTH_COMPONENT16),X}function M(U,T){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==$e&&U.minFilter!==Je?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function b(U){const T=U.target;T.removeEventListener("dispose",b),w(T),T.isVideoTexture&&f.delete(T)}function R(U){const T=U.target;T.removeEventListener("dispose",R),L(T)}function w(U){const T=n.get(U);if(T.__webglInit===void 0)return;const X=U.source,J=u.get(X);if(J){const it=J[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&C(U),Object.keys(J).length===0&&u.delete(X)}n.remove(U)}function C(U){const T=n.get(U);s.deleteTexture(T.__webglTexture);const X=U.source,J=u.get(X);delete J[T.__cacheKey],a.memory.textures--}function L(U){const T=n.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let it=0;it<T.__webglFramebuffer[J].length;it++)s.deleteFramebuffer(T.__webglFramebuffer[J][it]);else s.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)s.deleteFramebuffer(T.__webglFramebuffer[J]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const X=U.textures;for(let J=0,it=X.length;J<it;J++){const Z=n.get(X[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(X[J])}n.remove(U)}let y=0;function E(){y=0}function D(){const U=y;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),y+=1,U}function B(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function V(U,T){const X=n.get(U);if(U.isVideoTexture&&Ct(U),U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){const J=U.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(X,U,T);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+T)}function $(U,T){const X=n.get(U);if(U.version>0&&X.__version!==U.version){Yt(X,U,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+T)}function W(U,T){const X=n.get(U);if(U.version>0&&X.__version!==U.version){Yt(X,U,T);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+T)}function tt(U,T){const X=n.get(U);if(U.version>0&&X.__version!==U.version){Q(X,U,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+T)}const j={[xo]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[Mo]:s.MIRRORED_REPEAT},ot={[$e]:s.NEAREST,[ou]:s.NEAREST_MIPMAP_NEAREST,[_s]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[xr]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},vt={[uu]:s.NEVER,[gu]:s.ALWAYS,[hu]:s.LESS,[Ql]:s.LEQUAL,[fu]:s.EQUAL,[mu]:s.GEQUAL,[du]:s.GREATER,[pu]:s.NOTEQUAL};function wt(U,T){if(T.type===mn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Je||T.magFilter===xr||T.magFilter===_s||T.magFilter===qn||T.minFilter===Je||T.minFilter===xr||T.minFilter===_s||T.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,j[T.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,j[T.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,j[T.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ot[T.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ot[T.minFilter]),T.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$e||T.minFilter!==_s&&T.minFilter!==qn||T.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Vt(U,T){let X=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",b));const J=T.source;let it=u.get(J);it===void 0&&(it={},u.set(J,it));const Z=B(T);if(Z!==U.__cacheKey){it[Z]===void 0&&(it[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[Z].usedTimes++;const bt=it[U.__cacheKey];bt!==void 0&&(it[U.__cacheKey].usedTimes--,bt.usedTimes===0&&C(T)),U.__cacheKey=Z,U.__webglTexture=it[Z].texture}return X}function Yt(U,T,X){let J=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=s.TEXTURE_3D);const it=Vt(U,T),Z=T.source;e.bindTexture(J,U.__webglTexture,s.TEXTURE0+X);const bt=n.get(Z);if(Z.version!==bt.__version||it===!0){e.activeTexture(s.TEXTURE0+X);const ut=te.getPrimaries(te.workingColorSpace),yt=T.colorSpace===An?null:te.getPrimaries(T.colorSpace),Kt=T.colorSpace===An||ut===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let rt=v(T.image,!1,i.maxTextureSize);rt=Jt(T,rt);const mt=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type);let Lt=x(T.internalFormat,mt,Pt,T.colorSpace,T.isVideoTexture);wt(J,T);let St;const Ht=T.mipmaps,Ft=T.isVideoTexture!==!0,ee=bt.__version===void 0||it===!0,G=Z.dataReady,gt=M(T,rt);if(T.isDepthTexture)Lt=_(T.format===Di,T.type),ee&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Lt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Lt,rt.width,rt.height,0,mt,Pt,null));else if(T.isDataTexture)if(Ht.length>0){Ft&&ee&&e.texStorage2D(s.TEXTURE_2D,gt,Lt,Ht[0].width,Ht[0].height);for(let K=0,et=Ht.length;K<et;K++)St=Ht[K],Ft?G&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,St.width,St.height,mt,Pt,St.data):e.texImage2D(s.TEXTURE_2D,K,Lt,St.width,St.height,0,mt,Pt,St.data);T.generateMipmaps=!1}else Ft?(ee&&e.texStorage2D(s.TEXTURE_2D,gt,Lt,rt.width,rt.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,mt,Pt,rt.data)):e.texImage2D(s.TEXTURE_2D,0,Lt,rt.width,rt.height,0,mt,Pt,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ft&&ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Lt,Ht[0].width,Ht[0].height,rt.depth);for(let K=0,et=Ht.length;K<et;K++)if(St=Ht[K],T.format!==tn)if(mt!==null)if(Ft){if(G)if(T.layerUpdates.size>0){const pt=pl(St.width,St.height,T.format,T.type);for(const ft of T.layerUpdates){const $t=St.data.subarray(ft*pt/St.data.BYTES_PER_ELEMENT,(ft+1)*pt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,ft,St.width,St.height,1,mt,$t,0,0)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,rt.depth,mt,St.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Lt,St.width,St.height,rt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,rt.depth,mt,Pt,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Lt,St.width,St.height,rt.depth,0,mt,Pt,St.data)}else{Ft&&ee&&e.texStorage2D(s.TEXTURE_2D,gt,Lt,Ht[0].width,Ht[0].height);for(let K=0,et=Ht.length;K<et;K++)St=Ht[K],T.format!==tn?mt!==null?Ft?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,St.width,St.height,mt,St.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Lt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?G&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,St.width,St.height,mt,Pt,St.data):e.texImage2D(s.TEXTURE_2D,K,Lt,St.width,St.height,0,mt,Pt,St.data)}else if(T.isDataArrayTexture)if(Ft){if(ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Lt,rt.width,rt.height,rt.depth),G)if(T.layerUpdates.size>0){const K=pl(rt.width,rt.height,T.format,T.type);for(const et of T.layerUpdates){const pt=rt.data.subarray(et*K/rt.data.BYTES_PER_ELEMENT,(et+1)*K/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,rt.width,rt.height,1,mt,Pt,pt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,mt,Pt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Lt,rt.width,rt.height,rt.depth,0,mt,Pt,rt.data);else if(T.isData3DTexture)Ft?(ee&&e.texStorage3D(s.TEXTURE_3D,gt,Lt,rt.width,rt.height,rt.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,mt,Pt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Lt,rt.width,rt.height,rt.depth,0,mt,Pt,rt.data);else if(T.isFramebufferTexture){if(ee)if(Ft)e.texStorage2D(s.TEXTURE_2D,gt,Lt,rt.width,rt.height);else{let K=rt.width,et=rt.height;for(let pt=0;pt<gt;pt++)e.texImage2D(s.TEXTURE_2D,pt,Lt,K,et,0,mt,Pt,null),K>>=1,et>>=1}}else if(Ht.length>0){if(Ft&&ee){const K=At(Ht[0]);e.texStorage2D(s.TEXTURE_2D,gt,Lt,K.width,K.height)}for(let K=0,et=Ht.length;K<et;K++)St=Ht[K],Ft?G&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,mt,Pt,St):e.texImage2D(s.TEXTURE_2D,K,Lt,mt,Pt,St);T.generateMipmaps=!1}else if(Ft){if(ee){const K=At(rt);e.texStorage2D(s.TEXTURE_2D,gt,Lt,K.width,K.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Pt,rt)}else e.texImage2D(s.TEXTURE_2D,0,Lt,mt,Pt,rt);m(T)&&g(J),bt.__version=Z.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Q(U,T,X){if(T.image.length!==6)return;const J=Vt(U,T),it=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+X);const Z=n.get(it);if(it.version!==Z.__version||J===!0){e.activeTexture(s.TEXTURE0+X);const bt=te.getPrimaries(te.workingColorSpace),ut=T.colorSpace===An?null:te.getPrimaries(T.colorSpace),yt=T.colorSpace===An||bt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Kt=T.isCompressedTexture||T.image[0].isCompressedTexture,rt=T.image[0]&&T.image[0].isDataTexture,mt=[];for(let et=0;et<6;et++)!Kt&&!rt?mt[et]=v(T.image[et],!0,i.maxCubemapSize):mt[et]=rt?T.image[et].image:T.image[et],mt[et]=Jt(T,mt[et]);const Pt=mt[0],Lt=r.convert(T.format,T.colorSpace),St=r.convert(T.type),Ht=x(T.internalFormat,Lt,St,T.colorSpace),Ft=T.isVideoTexture!==!0,ee=Z.__version===void 0||J===!0,G=it.dataReady;let gt=M(T,Pt);wt(s.TEXTURE_CUBE_MAP,T);let K;if(Kt){Ft&&ee&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Ht,Pt.width,Pt.height);for(let et=0;et<6;et++){K=mt[et].mipmaps;for(let pt=0;pt<K.length;pt++){const ft=K[pt];T.format!==tn?Lt!==null?Ft?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,0,0,ft.width,ft.height,Lt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,Ht,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,0,0,ft.width,ft.height,Lt,St,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,Ht,ft.width,ft.height,0,Lt,St,ft.data)}}}else{if(K=T.mipmaps,Ft&&ee){K.length>0&&gt++;const et=At(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Ht,et.width,et.height)}for(let et=0;et<6;et++)if(rt){Ft?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,mt[et].width,mt[et].height,Lt,St,mt[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ht,mt[et].width,mt[et].height,0,Lt,St,mt[et].data);for(let pt=0;pt<K.length;pt++){const $t=K[pt].image[et].image;Ft?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,0,0,$t.width,$t.height,Lt,St,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,Ht,$t.width,$t.height,0,Lt,St,$t.data)}}else{Ft?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Lt,St,mt[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ht,Lt,St,mt[et]);for(let pt=0;pt<K.length;pt++){const ft=K[pt];Ft?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,0,0,Lt,St,ft.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,Ht,Lt,St,ft.image[et])}}}m(T)&&g(s.TEXTURE_CUBE_MAP),Z.__version=it.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function st(U,T,X,J,it,Z){const bt=r.convert(X.format,X.colorSpace),ut=r.convert(X.type),yt=x(X.internalFormat,bt,ut,X.colorSpace);if(!n.get(T).__hasExternalTextures){const rt=Math.max(1,T.width>>Z),mt=Math.max(1,T.height>>Z);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,yt,rt,mt,T.depth,0,bt,ut,null):e.texImage2D(it,Z,yt,rt,mt,0,bt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),Gt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,it,n.get(X).__webglTexture,0,Xt(T)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,it,n.get(X).__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(U,T,X){if(s.bindRenderbuffer(s.RENDERBUFFER,U),T.depthBuffer){const J=T.depthTexture,it=J&&J.isDepthTexture?J.type:null,Z=_(T.stencilBuffer,it),bt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=Xt(T);Gt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Z,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Z,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Z,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,U)}else{const J=T.textures;for(let it=0;it<J.length;it++){const Z=J[it],bt=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),yt=x(Z.internalFormat,bt,ut,Z.colorSpace),Kt=Xt(T);X&&Gt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,yt,T.width,T.height):Gt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,yt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,yt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);const J=n.get(T.depthTexture).__webglTexture,it=Xt(T);if(T.depthTexture.format===Ri)Gt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(T.depthTexture.format===Di)Gt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Dt(U){const T=n.get(U),X=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const J=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=J}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");xt(T.__webglFramebuffer,U)}else if(X){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=s.createRenderbuffer(),_t(T.__webglDepthbuffer[J],U,!1);else{const it=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),_t(T.__webglDepthbuffer,U,!1);else{const J=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(U,T,X){const J=n.get(U);T!==void 0&&st(J.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Dt(U)}function kt(U){const T=U.texture,X=n.get(U),J=n.get(T);U.addEventListener("dispose",R);const it=U.textures,Z=U.isWebGLCubeRenderTarget===!0,bt=it.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=T.version,a.memory.textures++),Z){X.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[ut]=[];for(let yt=0;yt<T.mipmaps.length;yt++)X.__webglFramebuffer[ut][yt]=s.createFramebuffer()}else X.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ut=0;ut<T.mipmaps.length;ut++)X.__webglFramebuffer[ut]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(bt)for(let ut=0,yt=it.length;ut<yt;ut++){const Kt=n.get(it[ut]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),a.memory.textures++)}if(U.samples>0&&Gt(U)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const yt=it[ut];X.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ut]);const Kt=r.convert(yt.format,yt.colorSpace),rt=r.convert(yt.type),mt=x(yt.internalFormat,Kt,rt,yt.colorSpace,U.isXRRenderTarget===!0),Pt=Xt(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,mt,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,X.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),_t(X.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),wt(s.TEXTURE_CUBE_MAP,T);for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)st(X.__webglFramebuffer[ut][yt],U,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,yt);else st(X.__webglFramebuffer[ut],U,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(T)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ut=0,yt=it.length;ut<yt;ut++){const Kt=it[ut],rt=n.get(Kt);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),wt(s.TEXTURE_2D,Kt),st(X.__webglFramebuffer,U,Kt,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,0),m(Kt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ut=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),wt(ut,T),T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)st(X.__webglFramebuffer[yt],U,T,s.COLOR_ATTACHMENT0,ut,yt);else st(X.__webglFramebuffer,U,T,s.COLOR_ATTACHMENT0,ut,0);m(T)&&g(ut),e.unbindTexture()}U.depthBuffer&&Dt(U)}function Wt(U){const T=U.textures;for(let X=0,J=T.length;X<J;X++){const it=T[X];if(m(it)){const Z=U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,bt=n.get(it).__webglTexture;e.bindTexture(Z,bt),g(Z),e.unbindTexture()}}}const Ot=[],z=[];function Re(U){if(U.samples>0){if(Gt(U)===!1){const T=U.textures,X=U.width,J=U.height;let it=s.COLOR_BUFFER_BIT;const Z=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(U),ut=T.length>1;if(ut)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);const Kt=n.get(T[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,X,J,0,0,X,J,it,s.NEAREST),l===!0&&(Ot.length=0,z.length=0,Ot.push(s.COLOR_ATTACHMENT0+yt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ot.push(Z),z.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);const Kt=n.get(T[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const T=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Xt(U){return Math.min(i.maxSamples,U.samples)}function Gt(U){const T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(U){const T=a.render.frame;f.get(U)!==T&&(f.set(U,T),U.update())}function Jt(U,T){const X=U.colorSpace,J=U.format,it=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||X!==Fn&&X!==An&&(te.getTransfer(X)===ae?(J!==tn||it!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function At(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=E,this.setTexture2D=V,this.setTexture2DArray=$,this.setTexture3D=W,this.setTextureCube=tt,this.rebindTextures=Ut,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Gt}function Nm(s,t){function e(n,i=An){let r;const a=te.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===ta)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ea)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return s.BYTE;if(n===Vl)return s.SHORT;if(n===us)return s.UNSIGNED_SHORT;if(n===Qo)return s.INT;if(n===Jn)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===gs)return s.HALF_FLOAT;if(n===Xl)return s.ALPHA;if(n===$l)return s.RGB;if(n===tn)return s.RGBA;if(n===jl)return s.LUMINANCE;if(n===Yl)return s.LUMINANCE_ALPHA;if(n===Ri)return s.DEPTH_COMPONENT;if(n===Di)return s.DEPTH_STENCIL;if(n===Kl)return s.RED;if(n===na)return s.RED_INTEGER;if(n===ql)return s.RG;if(n===ia)return s.RG_INTEGER;if(n===sa)return s.RGBA_INTEGER;if(n===Ys||n===Ks||n===qs||n===Zs)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===So||n===Eo||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===To||n===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===To)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ao||n===Co||n===Po||n===Lo||n===Uo||n===Do||n===Fo||n===Io||n===Oo||n===No||n===Bo||n===zo||n===ko||n===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Js||n===Ho||n===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Js)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Wo||n===Xo||n===$o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Js)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Bm extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Cn extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zm={type:"move"};class jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gm=`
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

}`;class Hm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new De,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Dn({vertexShader:km,fragmentShader:Gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vm extends ti{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null;const v=new Hm,m=e.getContextAttributes();let g=null,x=null;const _=[],M=[],b=new Et;let R=null;const w=new ze;w.layers.enable(1),w.viewport=new se;const C=new ze;C.layers.enable(2),C.viewport=new se;const L=[w,C],y=new Bm;y.layers.enable(1),y.layers.enable(2);let E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let st=_[Q];return st===void 0&&(st=new jr,_[Q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Q){let st=_[Q];return st===void 0&&(st=new jr,_[Q]=st),st.getGripSpace()},this.getHand=function(Q){let st=_[Q];return st===void 0&&(st=new jr,_[Q]=st),st.getHandSpace()};function B(Q){const st=M.indexOf(Q.inputSource);if(st===-1)return;const _t=_[st];_t!==void 0&&(_t.update(Q.inputSource,Q.frame,c||a),_t.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",$);for(let Q=0;Q<_.length;Q++){const st=M[Q];st!==null&&(M[Q]=null,_[Q].disconnect(st))}E=null,D=null,v.reset(),t.setRenderTarget(g),d=null,u=null,h=null,i=null,x=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Qn(d.framebufferWidth,d.framebufferHeight,{format:tn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,_t=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Di:Ri,_t=m.stencil?Ui:Jn);const Dt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(Dt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Qn(u.textureWidth,u.textureHeight,{format:tn,type:vn,depthTexture:new hc(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Q){for(let st=0;st<Q.removed.length;st++){const _t=Q.removed[st],xt=M.indexOf(_t);xt>=0&&(M[xt]=null,_[xt].disconnect(_t))}for(let st=0;st<Q.added.length;st++){const _t=Q.added[st];let xt=M.indexOf(_t);if(xt===-1){for(let Ut=0;Ut<_.length;Ut++)if(Ut>=M.length){M.push(_t),xt=Ut;break}else if(M[Ut]===null){M[Ut]=_t,xt=Ut;break}if(xt===-1)break}const Dt=_[xt];Dt&&Dt.connect(_t)}}const W=new A,tt=new A;function j(Q,st,_t){W.setFromMatrixPosition(st.matrixWorld),tt.setFromMatrixPosition(_t.matrixWorld);const xt=W.distanceTo(tt),Dt=st.projectionMatrix.elements,Ut=_t.projectionMatrix.elements,kt=Dt[14]/(Dt[10]-1),Wt=Dt[14]/(Dt[10]+1),Ot=(Dt[9]+1)/Dt[5],z=(Dt[9]-1)/Dt[5],Re=(Dt[8]-1)/Dt[0],Xt=(Ut[8]+1)/Ut[0],Gt=kt*Re,Ct=kt*Xt,Jt=xt/(-Re+Xt),At=Jt*-Re;if(st.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(At),Q.translateZ(Jt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Dt[10]===-1)Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const U=kt+Jt,T=Wt+Jt,X=Gt-At,J=Ct+(xt-At),it=Ot*Wt/T*U,Z=z*Wt/T*U;Q.projectionMatrix.makePerspective(X,J,it,Z,U,T),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ot(Q,st){st===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(st.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let st=Q.near,_t=Q.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(_t=v.depthFar)),y.near=C.near=w.near=st,y.far=C.far=w.far=_t,(E!==y.near||D!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,D=y.far);const xt=Q.parent,Dt=y.cameras;ot(y,xt);for(let Ut=0;Ut<Dt.length;Ut++)ot(Dt[Ut],xt);Dt.length===2?j(y,w,C):y.projectionMatrix.copy(w.projectionMatrix),vt(Q,y,xt)};function vt(Q,st,_t){_t===null?Q.matrix.copy(st.matrixWorld):(Q.matrix.copy(_t.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(st.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=hs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let wt=null;function Vt(Q,st){if(f=st.getViewerPose(c||a),p=st,f!==null){const _t=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let xt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,xt=!0);for(let Ut=0;Ut<_t.length;Ut++){const kt=_t[Ut];let Wt=null;if(d!==null)Wt=d.getViewport(kt);else{const z=h.getViewSubImage(u,kt);Wt=z.viewport,Ut===0&&(t.setRenderTargetTextures(x,z.colorTexture,u.ignoreDepthValues?void 0:z.depthStencilTexture),t.setRenderTarget(x))}let Ot=L[Ut];Ot===void 0&&(Ot=new ze,Ot.layers.enable(Ut),Ot.viewport=new se,L[Ut]=Ot),Ot.matrix.fromArray(kt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(kt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Ut===0&&(y.matrix.copy(Ot.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),xt===!0&&y.cameras.push(Ot)}const Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Ut=h.getDepthInformation(_t[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,i.renderState)}}for(let _t=0;_t<_.length;_t++){const xt=M[_t],Dt=_[_t];xt!==null&&Dt!==void 0&&Dt.update(xt,st,c||a)}wt&&wt(Q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}const Yt=new cc;Yt.setAnimationLoop(Vt),this.setAnimationLoop=function(Q){wt=Q},this.dispose=function(){}}}const Vn=new en,Wm=new re;function Xm(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,oc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,x,_,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ue&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ue&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),_=x.envMap,M=x.envMapRotation;_&&(m.envMap.value=_,Vn.copy(M),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),m.envMapRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Vn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ue&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $m(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){const M=_.program;n.uniformBlockBinding(x,M)}function c(x,_){let M=i[x.id];M===void 0&&(p(x),M=f(x),i[x.id]=M,x.addEventListener("dispose",m));const b=_.program;n.updateUBOMapping(x,b);const R=t.render.frame;r[x.id]!==R&&(u(x),r[x.id]=R)}function f(x){const _=h();x.__bindingPointIndex=_;const M=s.createBuffer(),b=x.__size,R=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const _=i[x.id],M=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let R=0,w=M.length;R<w;R++){const C=Array.isArray(M[R])?M[R]:[M[R]];for(let L=0,y=C.length;L<y;L++){const E=C[L];if(d(E,R,L,b)===!0){const D=E.__offset,B=Array.isArray(E.value)?E.value:[E.value];let V=0;for(let $=0;$<B.length;$++){const W=B[$],tt=v(W);typeof W=="number"||typeof W=="boolean"?(E.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,D+V,E.__data)):W.isMatrix3?(E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0):(W.toArray(E.__data,V),V+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,_,M,b){const R=x.value,w=_+"_"+M;if(b[w]===void 0)return typeof R=="number"||typeof R=="boolean"?b[w]=R:b[w]=R.clone(),!0;{const C=b[w];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return b[w]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function p(x){const _=x.uniforms;let M=0;const b=16;for(let w=0,C=_.length;w<C;w++){const L=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,E=L.length;y<E;y++){const D=L[y],B=Array.isArray(D.value)?D.value:[D.value];for(let V=0,$=B.length;V<$;V++){const W=B[V],tt=v(W),j=M%b,ot=j%tt.boundary,vt=j+ot;M+=ot,vt!==0&&b-vt<tt.storage&&(M+=b-vt),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=tt.storage}}}const R=M%b;return R>0&&(M+=b-R),x.__size=M,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){const _=x.target;_.removeEventListener("dispose",m);const M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}class jm{constructor(t={}){const{canvas:e=Du(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const d=new Uint32Array(4),p=new Int32Array(4);let v=null,m=null;const g=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=Ln,this.toneMappingExposure=1;const _=this;let M=!1,b=0,R=0,w=null,C=-1,L=null;const y=new se,E=new se;let D=null;const B=new zt(0);let V=0,$=e.width,W=e.height,tt=1,j=null,ot=null;const vt=new se(0,0,$,W),wt=new se(0,0,$,W);let Vt=!1;const Yt=new ca;let Q=!1,st=!1;const _t=new re,xt=new re,Dt=new A,Ut=new se,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function Ot(){return w===null?tt:1}let z=n;function Re(S,P){return e.getContext(S,P)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jo}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),z===null){const P="webgl2";if(z=Re(P,S),z===null)throw Re(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Xt,Gt,Ct,Jt,At,U,T,X,J,it,Z,bt,ut,yt,Kt,rt,mt,Pt,Lt,St,Ht,Ft,ee,G;function gt(){Xt=new Jd(z),Xt.init(),Ft=new Nm(z,Xt),Gt=new $d(z,Xt,t,Ft),Ct=new Fm(z),Gt.reverseDepthBuffer&&Ct.buffers.depth.setReversed(!0),Jt=new ep(z),At=new xm,U=new Om(z,Xt,Ct,At,Gt,Ft,Jt),T=new Yd(_),X=new Zd(_),J=new ah(z),ee=new Wd(z,J),it=new Qd(z,J,Jt,ee),Z=new ip(z,it,J,Jt),Lt=new np(z,Gt,U),rt=new jd(At),bt=new _m(_,T,X,Xt,Gt,ee,rt),ut=new Xm(_,At),yt=new ym,Kt=new Rm(Xt),Pt=new Vd(_,T,X,Ct,Z,u,l),mt=new Um(_,Z,Gt),G=new $m(z,Jt,Gt,Ct),St=new Xd(z,Xt,Jt),Ht=new tp(z,Xt,Jt),Jt.programs=bt.programs,_.capabilities=Gt,_.extensions=Xt,_.properties=At,_.renderLists=yt,_.shadowMap=mt,_.state=Ct,_.info=Jt}gt();const K=new Vm(_,z);this.xr=K,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const S=Xt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Xt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(S){S!==void 0&&(tt=S,this.setSize($,W,!1))},this.getSize=function(S){return S.set($,W)},this.setSize=function(S,P,F=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,W=P,e.width=Math.floor(S*tt),e.height=Math.floor(P*tt),F===!0&&(e.style.width=S+"px",e.style.height=P+"px"),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set($*tt,W*tt).floor()},this.setDrawingBufferSize=function(S,P,F){$=S,W=P,tt=F,e.width=Math.floor(S*F),e.height=Math.floor(P*F),this.setViewport(0,0,S,P)},this.getCurrentViewport=function(S){return S.copy(y)},this.getViewport=function(S){return S.copy(vt)},this.setViewport=function(S,P,F,N){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,P,F,N),Ct.viewport(y.copy(vt).multiplyScalar(tt).round())},this.getScissor=function(S){return S.copy(wt)},this.setScissor=function(S,P,F,N){S.isVector4?wt.set(S.x,S.y,S.z,S.w):wt.set(S,P,F,N),Ct.scissor(E.copy(wt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(S){Ct.setScissorTest(Vt=S)},this.setOpaqueSort=function(S){j=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(S=!0,P=!0,F=!0){let N=0;if(S){let I=!1;if(w!==null){const q=w.texture.format;I=q===sa||q===ia||q===na}if(I){const q=w.texture.type,nt=q===vn||q===Jn||q===us||q===Ui||q===ta||q===ea,ct=Pt.getClearColor(),at=Pt.getClearAlpha(),Mt=ct.r,Tt=ct.g,lt=ct.b;nt?(d[0]=Mt,d[1]=Tt,d[2]=lt,d[3]=at,z.clearBufferuiv(z.COLOR,0,d)):(p[0]=Mt,p[1]=Tt,p[2]=lt,p[3]=at,z.clearBufferiv(z.COLOR,0,p))}else N|=z.COLOR_BUFFER_BIT}P&&(N|=z.DEPTH_BUFFER_BIT,z.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),F&&(N|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),yt.dispose(),Kt.dispose(),At.dispose(),T.dispose(),X.dispose(),Z.dispose(),ee.dispose(),G.dispose(),bt.dispose(),K.dispose(),K.removeEventListener("sessionstart",ki),K.removeEventListener("sessionend",Gi),nn.stop()};function et(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const S=Jt.autoReset,P=mt.enabled,F=mt.autoUpdate,N=mt.needsUpdate,I=mt.type;gt(),Jt.autoReset=S,mt.enabled=P,mt.autoUpdate=F,mt.needsUpdate=N,mt.type=I}function ft(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $t(S){const P=S.target;P.removeEventListener("dispose",$t),ce(P)}function ce(S){ye(S),At.remove(S)}function ye(S){const P=At.get(S).programs;P!==void 0&&(P.forEach(function(F){bt.releaseProgram(F)}),S.isShaderMaterial&&bt.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,F,N,I,q){P===null&&(P=kt);const nt=I.isMesh&&I.matrixWorld.determinant()<0,ct=k(S,P,F,N,I);Ct.setMaterial(N,nt);let at=F.index,Mt=1;if(N.wireframe===!0){if(at=it.getWireframeAttribute(F),at===void 0)return;Mt=2}const Tt=F.drawRange,lt=F.attributes.position;let Nt=Tt.start*Mt,ne=(Tt.start+Tt.count)*Mt;q!==null&&(Nt=Math.max(Nt,q.start*Mt),ne=Math.min(ne,(q.start+q.count)*Mt)),at!==null?(Nt=Math.max(Nt,0),ne=Math.min(ne,at.count)):lt!=null&&(Nt=Math.max(Nt,0),ne=Math.min(ne,lt.count));const le=ne-Nt;if(le<0||le===1/0)return;ee.setup(I,N,ct,F,at);let Ae,jt=St;if(at!==null&&(Ae=J.get(at),jt=Ht,jt.setIndex(Ae)),I.isMesh)N.wireframe===!0?(Ct.setLineWidth(N.wireframeLinewidth*Ot()),jt.setMode(z.LINES)):jt.setMode(z.TRIANGLES);else if(I.isLine){let Rt=N.linewidth;Rt===void 0&&(Rt=1),Ct.setLineWidth(Rt*Ot()),I.isLineSegments?jt.setMode(z.LINES):I.isLineLoop?jt.setMode(z.LINE_LOOP):jt.setMode(z.LINE_STRIP)}else I.isPoints?jt.setMode(z.POINTS):I.isSprite&&jt.setMode(z.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)jt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))jt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Rt=I._multiDrawStarts,fe=I._multiDrawCounts,Zt=I._multiDrawCount,Ce=at?J.get(at).bytesPerElement:1,Oe=At.get(N).currentProgram.getUniforms();for(let de=0;de<Zt;de++)Oe.setValue(z,"_gl_DrawID",de),jt.render(Rt[de]/Ce,fe[de])}else if(I.isInstancedMesh)jt.renderInstances(Nt,le,I.count);else if(F.isInstancedBufferGeometry){const Rt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,fe=Math.min(F.instanceCount,Rt);jt.renderInstances(Nt,le,fe)}else jt.render(Nt,le)};function qt(S,P,F){S.transparent===!0&&S.side===on&&S.forceSinglePass===!1?(S.side=Ue,S.needsUpdate=!0,ni(S,P,F),S.side=Un,S.needsUpdate=!0,ni(S,P,F),S.side=on):ni(S,P,F)}this.compile=function(S,P,F=null){F===null&&(F=S),m=Kt.get(F),m.init(P),x.push(m),F.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(m.pushLight(I),I.castShadow&&m.pushShadow(I))}),S!==F&&S.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(m.pushLight(I),I.castShadow&&m.pushShadow(I))}),m.setupLights();const N=new Set;return S.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const q=I.material;if(q)if(Array.isArray(q))for(let nt=0;nt<q.length;nt++){const ct=q[nt];qt(ct,F,I),N.add(ct)}else qt(q,F,I),N.add(q)}),x.pop(),m=null,N},this.compileAsync=function(S,P,F=null){const N=this.compile(S,P,F);return new Promise(I=>{function q(){if(N.forEach(function(nt){At.get(nt).currentProgram.isReady()&&N.delete(nt)}),N.size===0){I(S);return}setTimeout(q,10)}Xt.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let ge=null;function Ie(S){ge&&ge(S)}function ki(){nn.stop()}function Gi(){nn.start()}const nn=new cc;nn.setAnimationLoop(Ie),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(S){ge=S,K.setAnimationLoop(S),S===null?nn.stop():nn.start()},K.addEventListener("sessionstart",ki),K.addEventListener("sessionend",Gi),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(P),P=K.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,P,w),m=Kt.get(S,x.length),m.init(P),x.push(m),xt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Yt.setFromProjectionMatrix(xt),st=this.localClippingEnabled,Q=rt.init(this.clippingPlanes,st),v=yt.get(S,g.length),v.init(),g.push(v),K.enabled===!0&&K.isPresenting===!0){const q=_.xr.getDepthSensingMesh();q!==null&&Hi(q,P,-1/0,_.sortObjects)}Hi(S,P,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(j,ot),Wt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Wt&&Pt.addToRenderList(v,S),this.info.render.frame++,Q===!0&&rt.beginShadows();const F=m.state.shadowsArray;mt.render(F,S,P),Q===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const N=v.opaque,I=v.transmissive;if(m.setupLights(),P.isArrayCamera){const q=P.cameras;if(I.length>0)for(let nt=0,ct=q.length;nt<ct;nt++){const at=q[nt];Wi(N,I,S,at)}Wt&&Pt.render(S);for(let nt=0,ct=q.length;nt<ct;nt++){const at=q[nt];Vi(v,S,at,at.viewport)}}else I.length>0&&Wi(N,I,S,P),Wt&&Pt.render(S),Vi(v,S,P);w!==null&&(U.updateMultisampleRenderTarget(w),U.updateRenderTargetMipmap(w)),S.isScene===!0&&S.onAfterRender(_,S,P),ee.resetDefaultState(),C=-1,L=null,x.pop(),x.length>0?(m=x[x.length-1],Q===!0&&rt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function Hi(S,P,F,N){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)F=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Yt.intersectsSprite(S)){N&&Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(xt);const nt=Z.update(S),ct=S.material;ct.visible&&v.push(S,nt,ct,F,Ut.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Yt.intersectsObject(S))){const nt=Z.update(S),ct=S.material;if(N&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ut.copy(S.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),Ut.copy(nt.boundingSphere.center)),Ut.applyMatrix4(S.matrixWorld).applyMatrix4(xt)),Array.isArray(ct)){const at=nt.groups;for(let Mt=0,Tt=at.length;Mt<Tt;Mt++){const lt=at[Mt],Nt=ct[lt.materialIndex];Nt&&Nt.visible&&v.push(S,nt,Nt,F,Ut.z,lt)}}else ct.visible&&v.push(S,nt,ct,F,Ut.z,null)}}const q=S.children;for(let nt=0,ct=q.length;nt<ct;nt++)Hi(q[nt],P,F,N)}function Vi(S,P,F,N){const I=S.opaque,q=S.transmissive,nt=S.transparent;m.setupLightsView(F),Q===!0&&rt.setGlobalState(_.clippingPlanes,F),N&&Ct.viewport(y.copy(N)),I.length>0&&In(I,P,F),q.length>0&&In(q,P,F),nt.length>0&&In(nt,P,F),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Wi(S,P,F,N){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[N.id]===void 0&&(m.state.transmissionRenderTarget[N.id]=new Qn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?gs:vn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const q=m.state.transmissionRenderTarget[N.id],nt=N.viewport||y;q.setSize(nt.z,nt.w);const ct=_.getRenderTarget();_.setRenderTarget(q),_.getClearColor(B),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Wt&&Pt.render(F);const at=_.toneMapping;_.toneMapping=Ln;const Mt=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),m.setupLightsView(N),Q===!0&&rt.setGlobalState(_.clippingPlanes,N),In(S,F,N),U.updateMultisampleRenderTarget(q),U.updateRenderTargetMipmap(q),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let lt=0,Nt=P.length;lt<Nt;lt++){const ne=P[lt],le=ne.object,Ae=ne.geometry,jt=ne.material,Rt=ne.group;if(jt.side===on&&le.layers.test(N.layers)){const fe=jt.side;jt.side=Ue,jt.needsUpdate=!0,Xi(le,F,N,Ae,jt,Rt),jt.side=fe,jt.needsUpdate=!0,Tt=!0}}Tt===!0&&(U.updateMultisampleRenderTarget(q),U.updateRenderTargetMipmap(q))}_.setRenderTarget(ct),_.setClearColor(B,V),Mt!==void 0&&(N.viewport=Mt),_.toneMapping=at}function In(S,P,F){const N=P.isScene===!0?P.overrideMaterial:null;for(let I=0,q=S.length;I<q;I++){const nt=S[I],ct=nt.object,at=nt.geometry,Mt=N===null?nt.material:N,Tt=nt.group;ct.layers.test(F.layers)&&Xi(ct,P,F,at,Mt,Tt)}}function Xi(S,P,F,N,I,q){S.onBeforeRender(_,P,F,N,I,q),S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),I.onBeforeRender(_,P,F,N,S,q),I.transparent===!0&&I.side===on&&I.forceSinglePass===!1?(I.side=Ue,I.needsUpdate=!0,_.renderBufferDirect(F,P,N,I,S,q),I.side=Un,I.needsUpdate=!0,_.renderBufferDirect(F,P,N,I,S,q),I.side=on):_.renderBufferDirect(F,P,N,I,S,q),S.onAfterRender(_,P,F,N,I,q)}function ni(S,P,F){P.isScene!==!0&&(P=kt);const N=At.get(S),I=m.state.lights,q=m.state.shadowsArray,nt=I.state.version,ct=bt.getParameters(S,I.state,q,P,F),at=bt.getProgramCacheKey(ct);let Mt=N.programs;N.environment=S.isMeshStandardMaterial?P.environment:null,N.fog=P.fog,N.envMap=(S.isMeshStandardMaterial?X:T).get(S.envMap||N.environment),N.envMapRotation=N.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,Mt===void 0&&(S.addEventListener("dispose",$t),Mt=new Map,N.programs=Mt);let Tt=Mt.get(at);if(Tt!==void 0){if(N.currentProgram===Tt&&N.lightsStateVersion===nt)return ji(S,ct),Tt}else ct.uniforms=bt.getUniforms(S),S.onBeforeCompile(ct,_),Tt=bt.acquireProgram(ct,at),Mt.set(at,Tt),N.uniforms=ct.uniforms;const lt=N.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(lt.clippingPlanes=rt.uniform),ji(S,ct),N.needsLights=H(S),N.lightsStateVersion=nt,N.needsLights&&(lt.ambientLightColor.value=I.state.ambient,lt.lightProbe.value=I.state.probe,lt.directionalLights.value=I.state.directional,lt.directionalLightShadows.value=I.state.directionalShadow,lt.spotLights.value=I.state.spot,lt.spotLightShadows.value=I.state.spotShadow,lt.rectAreaLights.value=I.state.rectArea,lt.ltc_1.value=I.state.rectAreaLTC1,lt.ltc_2.value=I.state.rectAreaLTC2,lt.pointLights.value=I.state.point,lt.pointLightShadows.value=I.state.pointShadow,lt.hemisphereLights.value=I.state.hemi,lt.directionalShadowMap.value=I.state.directionalShadowMap,lt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,lt.spotShadowMap.value=I.state.spotShadowMap,lt.spotLightMatrix.value=I.state.spotLightMatrix,lt.spotLightMap.value=I.state.spotLightMap,lt.pointShadowMap.value=I.state.pointShadowMap,lt.pointShadowMatrix.value=I.state.pointShadowMatrix),N.currentProgram=Tt,N.uniformsList=null,Tt}function $i(S){if(S.uniformsList===null){const P=S.currentProgram.getUniforms();S.uniformsList=tr.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function ji(S,P){const F=At.get(S);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function k(S,P,F,N,I){P.isScene!==!0&&(P=kt),U.resetTextureUnits();const q=P.fog,nt=N.isMeshStandardMaterial?P.environment:null,ct=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Fn,at=(N.isMeshStandardMaterial?X:T).get(N.envMap||nt),Mt=N.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Tt=!!F.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),lt=!!F.morphAttributes.position,Nt=!!F.morphAttributes.normal,ne=!!F.morphAttributes.color;let le=Ln;N.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(le=_.toneMapping);const Ae=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,jt=Ae!==void 0?Ae.length:0,Rt=At.get(N),fe=m.state.lights;if(Q===!0&&(st===!0||S!==L)){const He=S===L&&N.id===C;rt.setState(N,S,He)}let Zt=!1;N.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==fe.state.version||Rt.outputColorSpace!==ct||I.isBatchedMesh&&Rt.batching===!1||!I.isBatchedMesh&&Rt.batching===!0||I.isBatchedMesh&&Rt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Rt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Rt.instancing===!1||!I.isInstancedMesh&&Rt.instancing===!0||I.isSkinnedMesh&&Rt.skinning===!1||!I.isSkinnedMesh&&Rt.skinning===!0||I.isInstancedMesh&&Rt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Rt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Rt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Rt.instancingMorph===!1&&I.morphTexture!==null||Rt.envMap!==at||N.fog===!0&&Rt.fog!==q||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==rt.numPlanes||Rt.numIntersection!==rt.numIntersection)||Rt.vertexAlphas!==Mt||Rt.vertexTangents!==Tt||Rt.morphTargets!==lt||Rt.morphNormals!==Nt||Rt.morphColors!==ne||Rt.toneMapping!==le||Rt.morphTargetsCount!==jt)&&(Zt=!0):(Zt=!0,Rt.__version=N.version);let Ce=Rt.currentProgram;Zt===!0&&(Ce=ni(N,P,I));let Oe=!1,de=!1,On=!1;const oe=Ce.getUniforms(),Ge=Rt.uniforms;if(Ct.useProgram(Ce.program)&&(Oe=!0,de=!0,On=!0),N.id!==C&&(C=N.id,de=!0),Oe||L!==S){Gt.reverseDepthBuffer?(_t.copy(S.projectionMatrix),Iu(_t),Ou(_t),oe.setValue(z,"projectionMatrix",_t)):oe.setValue(z,"projectionMatrix",S.projectionMatrix),oe.setValue(z,"viewMatrix",S.matrixWorldInverse);const He=oe.map.cameraPosition;He!==void 0&&He.setValue(z,Dt.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&oe.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&oe.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),L!==S&&(L=S,de=!0,On=!0)}if(I.isSkinnedMesh){oe.setOptional(z,I,"bindMatrix"),oe.setOptional(z,I,"bindMatrixInverse");const He=I.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),oe.setValue(z,"boneTexture",He.boneTexture,U))}I.isBatchedMesh&&(oe.setOptional(z,I,"batchingTexture"),oe.setValue(z,"batchingTexture",I._matricesTexture,U),oe.setOptional(z,I,"batchingIdTexture"),oe.setValue(z,"batchingIdTexture",I._indirectTexture,U),oe.setOptional(z,I,"batchingColorTexture"),I._colorsTexture!==null&&oe.setValue(z,"batchingColorTexture",I._colorsTexture,U));const Nn=F.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&Lt.update(I,F,Ce),(de||Rt.receiveShadow!==I.receiveShadow)&&(Rt.receiveShadow=I.receiveShadow,oe.setValue(z,"receiveShadow",I.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(Ge.envMap.value=at,Ge.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&P.environment!==null&&(Ge.envMapIntensity.value=P.environmentIntensity),de&&(oe.setValue(z,"toneMappingExposure",_.toneMappingExposure),Rt.needsLights&&O(Ge,On),q&&N.fog===!0&&ut.refreshFogUniforms(Ge,q),ut.refreshMaterialUniforms(Ge,N,tt,W,m.state.transmissionRenderTarget[S.id]),tr.upload(z,$i(Rt),Ge,U)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(tr.upload(z,$i(Rt),Ge,U),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&oe.setValue(z,"center",I.center),oe.setValue(z,"modelViewMatrix",I.modelViewMatrix),oe.setValue(z,"normalMatrix",I.normalMatrix),oe.setValue(z,"modelMatrix",I.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const He=N.uniformsGroups;for(let _r=0,Ac=He.length;_r<Ac;_r++){const Ma=He[_r];G.update(Ma,Ce),G.bind(Ma,Ce)}}return Ce}function O(S,P){S.ambientLightColor.needsUpdate=P,S.lightProbe.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function H(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(S,P,F){At.get(S.texture).__webglTexture=P,At.get(S.depthTexture).__webglTexture=F;const N=At.get(S);N.__hasExternalTextures=!0,N.__autoAllocateDepthBuffer=F===void 0,N.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,P){const F=At.get(S);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,F=0){w=S,b=P,R=F;let N=!0,I=null,q=!1,nt=!1;if(S){const at=At.get(S);if(at.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(z.FRAMEBUFFER,null),N=!1;else if(at.__webglFramebuffer===void 0)U.setupRenderTarget(S);else if(at.__hasExternalTextures)U.rebindTextures(S,At.get(S.texture).__webglTexture,At.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const lt=S.depthTexture;if(at.__boundDepthTexture!==lt){if(lt!==null&&At.has(lt)&&(S.width!==lt.image.width||S.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(S)}}const Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(nt=!0);const Tt=At.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Tt[P])?I=Tt[P][F]:I=Tt[P],q=!0):S.samples>0&&U.useMultisampledRTT(S)===!1?I=At.get(S).__webglMultisampledFramebuffer:Array.isArray(Tt)?I=Tt[F]:I=Tt,y.copy(S.viewport),E.copy(S.scissor),D=S.scissorTest}else y.copy(vt).multiplyScalar(tt).floor(),E.copy(wt).multiplyScalar(tt).floor(),D=Vt;if(Ct.bindFramebuffer(z.FRAMEBUFFER,I)&&N&&Ct.drawBuffers(S,I),Ct.viewport(y),Ct.scissor(E),Ct.setScissorTest(D),q){const at=At.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+P,at.__webglTexture,F)}else if(nt){const at=At.get(S.texture),Mt=P||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,at.__webglTexture,F||0,Mt)}C=-1},this.readRenderTargetPixels=function(S,P,F,N,I,q,nt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&nt!==void 0&&(ct=ct[nt]),ct){Ct.bindFramebuffer(z.FRAMEBUFFER,ct);try{const at=S.texture,Mt=at.format,Tt=at.type;if(!Gt.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-N&&F>=0&&F<=S.height-I&&z.readPixels(P,F,N,I,Ft.convert(Mt),Ft.convert(Tt),q)}finally{const at=w!==null?At.get(w).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(S,P,F,N,I,q,nt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&nt!==void 0&&(ct=ct[nt]),ct){const at=S.texture,Mt=at.format,Tt=at.type;if(!Gt.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=S.width-N&&F>=0&&F<=S.height-I){Ct.bindFramebuffer(z.FRAMEBUFFER,ct);const lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.bufferData(z.PIXEL_PACK_BUFFER,q.byteLength,z.STREAM_READ),z.readPixels(P,F,N,I,Ft.convert(Mt),Ft.convert(Tt),0);const Nt=w!==null?At.get(w).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,Nt);const ne=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Fu(z,ne,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,q),z.deleteBuffer(lt),z.deleteSync(ne),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,P=null,F=0){S.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,S=arguments[1]);const N=Math.pow(2,-F),I=Math.floor(S.image.width*N),q=Math.floor(S.image.height*N),nt=P!==null?P.x:0,ct=P!==null?P.y:0;U.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,F,0,0,nt,ct,I,q),Ct.unbindTexture()},this.copyTextureToTexture=function(S,P,F=null,N=null,I=0){S.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1],P=arguments[2],I=arguments[3]||0,F=null);let q,nt,ct,at,Mt,Tt;F!==null?(q=F.max.x-F.min.x,nt=F.max.y-F.min.y,ct=F.min.x,at=F.min.y):(q=S.image.width,nt=S.image.height,ct=0,at=0),N!==null?(Mt=N.x,Tt=N.y):(Mt=0,Tt=0);const lt=Ft.convert(P.format),Nt=Ft.convert(P.type);U.setTexture2D(P,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,P.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,P.unpackAlignment);const ne=z.getParameter(z.UNPACK_ROW_LENGTH),le=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ae=z.getParameter(z.UNPACK_SKIP_PIXELS),jt=z.getParameter(z.UNPACK_SKIP_ROWS),Rt=z.getParameter(z.UNPACK_SKIP_IMAGES),fe=S.isCompressedTexture?S.mipmaps[I]:S.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,fe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ct),z.pixelStorei(z.UNPACK_SKIP_ROWS,at),S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,I,Mt,Tt,q,nt,lt,Nt,fe.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,I,Mt,Tt,fe.width,fe.height,lt,fe.data):z.texSubImage2D(z.TEXTURE_2D,I,Mt,Tt,q,nt,lt,Nt,fe),z.pixelStorei(z.UNPACK_ROW_LENGTH,ne),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,le),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ae),z.pixelStorei(z.UNPACK_SKIP_ROWS,jt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Rt),I===0&&P.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Ct.unbindTexture()},this.copyTextureToTexture3D=function(S,P,F=null,N=null,I=0){S.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,N=arguments[1]||null,S=arguments[2],P=arguments[3],I=arguments[4]||0);let q,nt,ct,at,Mt,Tt,lt,Nt,ne;const le=S.isCompressedTexture?S.mipmaps[I]:S.image;F!==null?(q=F.max.x-F.min.x,nt=F.max.y-F.min.y,ct=F.max.z-F.min.z,at=F.min.x,Mt=F.min.y,Tt=F.min.z):(q=le.width,nt=le.height,ct=le.depth,at=0,Mt=0,Tt=0),N!==null?(lt=N.x,Nt=N.y,ne=N.z):(lt=0,Nt=0,ne=0);const Ae=Ft.convert(P.format),jt=Ft.convert(P.type);let Rt;if(P.isData3DTexture)U.setTexture3D(P,0),Rt=z.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)U.setTexture2DArray(P,0),Rt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,P.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,P.unpackAlignment);const fe=z.getParameter(z.UNPACK_ROW_LENGTH),Zt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ce=z.getParameter(z.UNPACK_SKIP_PIXELS),Oe=z.getParameter(z.UNPACK_SKIP_ROWS),de=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,le.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,le.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,at),z.pixelStorei(z.UNPACK_SKIP_ROWS,Mt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Tt),S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Rt,I,lt,Nt,ne,q,nt,ct,Ae,jt,le.data):P.isCompressedArrayTexture?z.compressedTexSubImage3D(Rt,I,lt,Nt,ne,q,nt,ct,Ae,le.data):z.texSubImage3D(Rt,I,lt,Nt,ne,q,nt,ct,Ae,jt,le),z.pixelStorei(z.UNPACK_ROW_LENGTH,fe),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Zt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ce),z.pixelStorei(z.UNPACK_SKIP_ROWS,Oe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,de),I===0&&P.generateMipmaps&&z.generateMipmap(Rt),Ct.unbindTexture()},this.initRenderTarget=function(S){At.get(S).__webglFramebuffer===void 0&&U.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?U.setTextureCube(S,0):S.isData3DTexture?U.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?U.setTexture2DArray(S,0):U.setTexture2D(S,0),Ct.unbindTexture()},this.resetState=function(){b=0,R=0,w=null,Ct.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ra?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===fr?"display-p3":"srgb"}}class gc extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xe extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const lr=new A,cr=new A,ml=new re,Qi=new aa,zs=new dr,Yr=new A,gl=new A;class Ym extends xe{constructor(t=new Fe,e=new Xe){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)lr.fromBufferAttribute(e,i-1),cr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=lr.distanceTo(cr);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(i),zs.radius+=r,t.ray.intersectsSphere(zs)===!1)return;ml.copy(i).invert(),Qi.copy(t.ray).applyMatrix4(ml);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){const g=f.getX(v),x=f.getX(v+1),_=ks(this,t,Qi,l,g,x);_&&e.push(_)}if(this.isLineLoop){const v=f.getX(p-1),m=f.getX(d),g=ks(this,t,Qi,l,v,m);g&&e.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){const g=ks(this,t,Qi,l,v,v+1);g&&e.push(g)}if(this.isLineLoop){const v=ks(this,t,Qi,l,p-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ks(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(lr.fromBufferAttribute(a,i),cr.fromBufferAttribute(a,r),e.distanceSqToSegment(lr,cr,Yr,gl)>n)return;Yr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Yr);if(!(l<t.near||l>t.far))return{distance:l,point:gl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const vl=new A,_l=new A;class xl extends Ym{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)vl.fromBufferAttribute(e,i),_l.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vl.distanceTo(_l);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Km extends De{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const f=n[i],u=n[i+1]-f,d=(a-f)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Et:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,i=[],r=[],a=[],o=new A,l=new re;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE;const f=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(_e(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vc extends _n{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class qm extends vc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ha(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,d*=f,i(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Gs=new A,Kr=new ha,qr=new ha,Zr=new ha;class Ko extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=i[(o-1)%r]:(Gs.subVectors(i[0],i[1]).add(i[0]),c=Gs);const h=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?f=i[(o+2)%r]:(Gs.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Kr.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,v,m),qr.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,v,m),Zr.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,v,m)}else this.curveType==="catmullrom"&&(Kr.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),qr.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),Zr.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return n.set(Kr.calc(l),qr.calc(l),Zr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ml(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Zm(s,t){const e=1-s;return e*e*t}function Jm(s,t){return 2*(1-s)*s*t}function Qm(s,t){return s*s*t}function os(s,t,e,n){return Zm(s,t)+Jm(s,e)+Qm(s,n)}function tg(s,t){const e=1-s;return e*e*e*t}function eg(s,t){const e=1-s;return 3*e*e*s*t}function ng(s,t){return 3*(1-s)*s*s*t}function ig(s,t){return s*s*s*t}function as(s,t,e,n,i){return tg(s,t)+eg(s,e)+ng(s,n)+ig(s,i)}class sg extends _n{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(as(t,i.x,r.x,a.x,o.x),as(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rg extends _n{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(as(t,i.x,r.x,a.x,o.x),as(t,i.y,r.y,a.y,o.y),as(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class og extends _n{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ag extends _n{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lg extends _n{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(os(t,i.x,r.x,a.x),os(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _c extends _n{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(os(t,i.x,r.x,a.x),os(t,i.y,r.y,a.y),os(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cg extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],f=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Ml(o,l.x,c.x,f.x,h.x),Ml(o,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Et().fromArray(i))}return this}}var ug=Object.freeze({__proto__:null,ArcCurve:qm,CatmullRomCurve3:Ko,CubicBezierCurve:sg,CubicBezierCurve3:rg,EllipseCurve:vc,LineCurve:og,LineCurve3:ag,QuadraticBezierCurve:lg,QuadraticBezierCurve3:_c,SplineCurve:cg});class gr extends Fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const f=[],h=[],u=[],d=[];let p=0;const v=[],m=n/2;let g=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(d,2));function x(){const M=new A,b=new A;let R=0;const w=(e-t)/n;for(let C=0;C<=r;C++){const L=[],y=C/r,E=y*(e-t)+t;for(let D=0;D<=i;D++){const B=D/i,V=B*l+o,$=Math.sin(V),W=Math.cos(V);b.x=E*$,b.y=-y*n+m,b.z=E*W,h.push(b.x,b.y,b.z),M.set($,w,W).normalize(),u.push(M.x,M.y,M.z),d.push(B,1-y),L.push(p++)}v.push(L)}for(let C=0;C<i;C++)for(let L=0;L<r;L++){const y=v[L][C],E=v[L+1][C],D=v[L+1][C+1],B=v[L][C+1];t>0&&(f.push(y,E,B),R+=3),e>0&&(f.push(E,D,B),R+=3)}c.addGroup(g,R,0),g+=R}function _(M){const b=p,R=new Et,w=new A;let C=0;const L=M===!0?t:e,y=M===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,m*y,0),u.push(0,y,0),d.push(.5,.5),p++;const E=p;for(let D=0;D<=i;D++){const V=D/i*l+o,$=Math.cos(V),W=Math.sin(V);w.x=L*W,w.y=m*y,w.z=L*$,h.push(w.x,w.y,w.z),u.push(0,y,0),R.x=$*.5+.5,R.y=W*.5*y+.5,d.push(R.x,R.y),p++}for(let D=0;D<i;D++){const B=b+D,V=E+D;M===!0?f.push(V,V+1,B):f.push(V+1,V,B),C+=3}c.addGroup(g,C,M===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fa extends gr{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new fa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class da extends Fe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],f=[];let h=t;const u=(e-t)/i,d=new A,p=new Et;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const g=r+m/n*a;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,f.push(p.x,p.y)}h+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,_=x,M=x+n+1,b=x+n+2,R=x+1;o.push(_,M,R),o.push(M,b,R)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pa extends Fe{constructor(t=new _c(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new A,l=new A,c=new Et;let f=new A;const h=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(d,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),x(),g()}function m(_){f=t.getPointAt(_/e,f);const M=a.normals[_],b=a.binormals[_];for(let R=0;R<=i;R++){const w=R/i*Math.PI*2,C=Math.sin(w),L=-Math.cos(w);l.x=L*M.x+C*b.x,l.y=L*M.y+C*b.y,l.z=L*M.z+C*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let M=1;M<=i;M++){const b=(i+1)*(_-1)+(M-1),R=(i+1)*_+(M-1),w=(i+1)*_+M,C=(i+1)*(_-1)+M;p.push(b,R,C),p.push(R,w,C)}}function x(){for(let _=0;_<=e;_++)for(let M=0;M<=i;M++)c.x=_/e,c.y=M/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new pa(new ug[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ur extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hg extends ur{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ma extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Jr=new re,yl=new A,Sl=new A;class xc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(yl),Sl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sl),e.updateMatrixWorld(),Jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const El=new re,ts=new A,Qr=new A;class fg extends xc{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(ts),Qr.copy(n.position),Qr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qr),n.updateMatrixWorld(),i.makeTranslation(-ts.x,-ts.y,-ts.z),El.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El)}}class dg extends ma{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class pg extends xc{constructor(){super(new uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class to extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new pg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class mg extends ma{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const bl=new re;class gg{constructor(t,e,n=0,i=1/0){this.ray=new aa(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bl),this}intersectObject(t,e=!0,n=[]){return qo(t,this,n,e),n.sort(wl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)qo(t[i],this,n,e);return n.sort(wl),n}}function wl(s,t){return s.distance-t.distance}function qo(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)qo(r[a],t,e,!0)}}class vg extends ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jo);const eo={type:"change"},ga={type:"start"},va={type:"end"},Tl=1e-6,Qt={NONE:-1,ROTATE:0,ZOOM:1,PAN:2,TOUCH_ROTATE:3,TOUCH_ZOOM_PAN:4},Hs=new Et,wn=new Et,_g=new A,Vs=new A,no=new A,vi=new Ni,Rl=new A,Ws=new A,io=new A,Xs=new A;class xg extends vg{constructor(t,e=null){super(t,e),this.enabled=!0,this.screen={left:0,top:0,width:0,height:0},this.rotateSpeed=1,this.zoomSpeed=1.2,this.panSpeed=.3,this.noRotate=!1,this.noZoom=!1,this.noPan=!1,this.staticMoving=!1,this.dynamicDampingFactor=.2,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.keys=["KeyA","KeyS","KeyD"],this.mouseButtons={LEFT:wi.ROTATE,MIDDLE:wi.DOLLY,RIGHT:wi.PAN},this.state=Qt.NONE,this.keyState=Qt.NONE,this.target=new A,this._lastPosition=new A,this._lastZoom=1,this._touchZoomDistanceStart=0,this._touchZoomDistanceEnd=0,this._lastAngle=0,this._eye=new A,this._movePrev=new Et,this._moveCurr=new Et,this._lastAxis=new A,this._zoomStart=new Et,this._zoomEnd=new Et,this._panStart=new Et,this._panEnd=new Et,this._pointers=[],this._pointerPositions={},this._onPointerMove=yg.bind(this),this._onPointerDown=Mg.bind(this),this._onPointerUp=Sg.bind(this),this._onPointerCancel=Eg.bind(this),this._onContextMenu=Pg.bind(this),this._onMouseWheel=Cg.bind(this),this._onKeyDown=wg.bind(this),this._onKeyUp=bg.bind(this),this._onTouchStart=Lg.bind(this),this._onTouchMove=Ug.bind(this),this._onTouchEnd=Dg.bind(this),this._onMouseDown=Tg.bind(this),this._onMouseMove=Rg.bind(this),this._onMouseUp=Ag.bind(this),this._target0=this.target.clone(),this._position0=this.object.position.clone(),this._up0=this.object.up.clone(),this._zoom0=this.object.zoom,e!==null&&(this.connect(),this.handleResize()),this.update()}connect(){window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerCancel),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="none"}disconnect(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerCancel),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}handleResize(){const t=this.domElement.getBoundingClientRect(),e=this.domElement.ownerDocument.documentElement;this.screen.left=t.left+window.pageXOffset-e.clientLeft,this.screen.top=t.top+window.pageYOffset-e.clientTop,this.screen.width=t.width,this.screen.height=t.height}update(){this._eye.subVectors(this.object.position,this.target),this.noRotate||this._rotateCamera(),this.noZoom||this._zoomCamera(),this.noPan||this._panCamera(),this.object.position.addVectors(this.target,this._eye),this.object.isPerspectiveCamera?(this._checkDistances(),this.object.lookAt(this.target),this._lastPosition.distanceToSquared(this.object.position)>Tl&&(this.dispatchEvent(eo),this._lastPosition.copy(this.object.position))):this.object.isOrthographicCamera?(this.object.lookAt(this.target),(this._lastPosition.distanceToSquared(this.object.position)>Tl||this._lastZoom!==this.object.zoom)&&(this.dispatchEvent(eo),this._lastPosition.copy(this.object.position),this._lastZoom=this.object.zoom)):console.warn("THREE.TrackballControls: Unsupported camera type.")}reset(){this.state=Qt.NONE,this.keyState=Qt.NONE,this.target.copy(this._target0),this.object.position.copy(this._position0),this.object.up.copy(this._up0),this.object.zoom=this._zoom0,this.object.updateProjectionMatrix(),this._eye.subVectors(this.object.position,this.target),this.object.lookAt(this.target),this.dispatchEvent(eo),this._lastPosition.copy(this.object.position),this._lastZoom=this.object.zoom}_panCamera(){if(wn.copy(this._panEnd).sub(this._panStart),wn.lengthSq()){if(this.object.isOrthographicCamera){const t=(this.object.right-this.object.left)/this.object.zoom/this.domElement.clientWidth,e=(this.object.top-this.object.bottom)/this.object.zoom/this.domElement.clientWidth;wn.x*=t,wn.y*=e}wn.multiplyScalar(this._eye.length()*this.panSpeed),Vs.copy(this._eye).cross(this.object.up).setLength(wn.x),Vs.add(_g.copy(this.object.up).setLength(wn.y)),this.object.position.add(Vs),this.target.add(Vs),this.staticMoving?this._panStart.copy(this._panEnd):this._panStart.add(wn.subVectors(this._panEnd,this._panStart).multiplyScalar(this.dynamicDampingFactor))}}_rotateCamera(){Xs.set(this._moveCurr.x-this._movePrev.x,this._moveCurr.y-this._movePrev.y,0);let t=Xs.length();t?(this._eye.copy(this.object.position).sub(this.target),Rl.copy(this._eye).normalize(),Ws.copy(this.object.up).normalize(),io.crossVectors(Ws,Rl).normalize(),Ws.setLength(this._moveCurr.y-this._movePrev.y),io.setLength(this._moveCurr.x-this._movePrev.x),Xs.copy(Ws.add(io)),no.crossVectors(Xs,this._eye).normalize(),t*=this.rotateSpeed,vi.setFromAxisAngle(no,t),this._eye.applyQuaternion(vi),this.object.up.applyQuaternion(vi),this._lastAxis.copy(no),this._lastAngle=t):!this.staticMoving&&this._lastAngle&&(this._lastAngle*=Math.sqrt(1-this.dynamicDampingFactor),this._eye.copy(this.object.position).sub(this.target),vi.setFromAxisAngle(this._lastAxis,this._lastAngle),this._eye.applyQuaternion(vi),this.object.up.applyQuaternion(vi)),this._movePrev.copy(this._moveCurr)}_zoomCamera(){let t;this.state===Qt.TOUCH_ZOOM_PAN?(t=this._touchZoomDistanceStart/this._touchZoomDistanceEnd,this._touchZoomDistanceStart=this._touchZoomDistanceEnd,this.object.isPerspectiveCamera?this._eye.multiplyScalar(t):this.object.isOrthographicCamera?(this.object.zoom=rs.clamp(this.object.zoom/t,this.minZoom,this.maxZoom),this._lastZoom!==this.object.zoom&&this.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")):(t=1+(this._zoomEnd.y-this._zoomStart.y)*this.zoomSpeed,t!==1&&t>0&&(this.object.isPerspectiveCamera?this._eye.multiplyScalar(t):this.object.isOrthographicCamera?(this.object.zoom=rs.clamp(this.object.zoom/t,this.minZoom,this.maxZoom),this._lastZoom!==this.object.zoom&&this.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")),this.staticMoving?this._zoomStart.copy(this._zoomEnd):this._zoomStart.y+=(this._zoomEnd.y-this._zoomStart.y)*this.dynamicDampingFactor)}_getMouseOnScreen(t,e){return Hs.set((t-this.screen.left)/this.screen.width,(e-this.screen.top)/this.screen.height),Hs}_getMouseOnCircle(t,e){return Hs.set((t-this.screen.width*.5-this.screen.left)/(this.screen.width*.5),(this.screen.height+2*(this.screen.top-e))/this.screen.width),Hs}_addPointer(t){this._pointers.push(t)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e].pointerId==t.pointerId){this._pointers.splice(e,1);return}}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0].pointerId?this._pointers[1]:this._pointers[0];return this._pointerPositions[e.pointerId]}_checkDistances(){(!this.noZoom||!this.noPan)&&(this._eye.lengthSq()>this.maxDistance*this.maxDistance&&(this.object.position.addVectors(this.target,this._eye.setLength(this.maxDistance)),this._zoomStart.copy(this._zoomEnd)),this._eye.lengthSq()<this.minDistance*this.minDistance&&(this.object.position.addVectors(this.target,this._eye.setLength(this.minDistance)),this._zoomStart.copy(this._zoomEnd)))}}function Mg(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s))}function yg(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Sg(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchEnd(s):this._onMouseUp(),this._removePointer(s),this._pointers.length===0&&(this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp)))}function Eg(s){this._removePointer(s)}function bg(){this.enabled!==!1&&(this.keyState=Qt.NONE,window.addEventListener("keydown",this._onKeyDown))}function wg(s){this.enabled!==!1&&(window.removeEventListener("keydown",this._onKeyDown),this.keyState===Qt.NONE&&(s.code===this.keys[Qt.ROTATE]&&!this.noRotate?this.keyState=Qt.ROTATE:s.code===this.keys[Qt.ZOOM]&&!this.noZoom?this.keyState=Qt.ZOOM:s.code===this.keys[Qt.PAN]&&!this.noPan&&(this.keyState=Qt.PAN)))}function Tg(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case wi.DOLLY:this.state=Qt.ZOOM;break;case wi.ROTATE:this.state=Qt.ROTATE;break;case wi.PAN:this.state=Qt.PAN;break;default:this.state=Qt.NONE}const e=this.keyState!==Qt.NONE?this.keyState:this.state;e===Qt.ROTATE&&!this.noRotate?(this._moveCurr.copy(this._getMouseOnCircle(s.pageX,s.pageY)),this._movePrev.copy(this._moveCurr)):e===Qt.ZOOM&&!this.noZoom?(this._zoomStart.copy(this._getMouseOnScreen(s.pageX,s.pageY)),this._zoomEnd.copy(this._zoomStart)):e===Qt.PAN&&!this.noPan&&(this._panStart.copy(this._getMouseOnScreen(s.pageX,s.pageY)),this._panEnd.copy(this._panStart)),this.dispatchEvent(ga)}function Rg(s){const t=this.keyState!==Qt.NONE?this.keyState:this.state;t===Qt.ROTATE&&!this.noRotate?(this._movePrev.copy(this._moveCurr),this._moveCurr.copy(this._getMouseOnCircle(s.pageX,s.pageY))):t===Qt.ZOOM&&!this.noZoom?this._zoomEnd.copy(this._getMouseOnScreen(s.pageX,s.pageY)):t===Qt.PAN&&!this.noPan&&this._panEnd.copy(this._getMouseOnScreen(s.pageX,s.pageY))}function Ag(){this.state=Qt.NONE,this.dispatchEvent(va)}function Cg(s){if(this.enabled!==!1&&this.noZoom!==!0){switch(s.preventDefault(),s.deltaMode){case 2:this._zoomStart.y-=s.deltaY*.025;break;case 1:this._zoomStart.y-=s.deltaY*.01;break;default:this._zoomStart.y-=s.deltaY*25e-5;break}this.dispatchEvent(ga),this.dispatchEvent(va)}}function Pg(s){this.enabled!==!1&&s.preventDefault()}function Lg(s){switch(this._trackPointer(s),this._pointers.length){case 1:this.state=Qt.TOUCH_ROTATE,this._moveCurr.copy(this._getMouseOnCircle(this._pointers[0].pageX,this._pointers[0].pageY)),this._movePrev.copy(this._moveCurr);break;default:this.state=Qt.TOUCH_ZOOM_PAN;const t=this._pointers[0].pageX-this._pointers[1].pageX,e=this._pointers[0].pageY-this._pointers[1].pageY;this._touchZoomDistanceEnd=this._touchZoomDistanceStart=Math.sqrt(t*t+e*e);const n=(this._pointers[0].pageX+this._pointers[1].pageX)/2,i=(this._pointers[0].pageY+this._pointers[1].pageY)/2;this._panStart.copy(this._getMouseOnScreen(n,i)),this._panEnd.copy(this._panStart);break}this.dispatchEvent(ga)}function Ug(s){switch(this._trackPointer(s),this._pointers.length){case 1:this._movePrev.copy(this._moveCurr),this._moveCurr.copy(this._getMouseOnCircle(s.pageX,s.pageY));break;default:const t=this._getSecondPointerPosition(s),e=s.pageX-t.x,n=s.pageY-t.y;this._touchZoomDistanceEnd=Math.sqrt(e*e+n*n);const i=(s.pageX+t.x)/2,r=(s.pageY+t.y)/2;this._panEnd.copy(this._getMouseOnScreen(i,r));break}}function Dg(s){switch(this._pointers.length){case 0:this.state=Qt.NONE;break;case 1:this.state=Qt.TOUCH_ROTATE,this._moveCurr.copy(this._getMouseOnCircle(s.pageX,s.pageY)),this._movePrev.copy(this._moveCurr);break;case 2:this.state=Qt.TOUCH_ZOOM_PAN;for(let t=0;t<this._pointers.length;t++)if(this._pointers[t].pointerId!==s.pointerId){const e=this._pointerPositions[this._pointers[t].pointerId];this._moveCurr.copy(this._getMouseOnCircle(e.x,e.y)),this._movePrev.copy(this._moveCurr);break}break}this.dispatchEvent(va)}class Fg extends gc{constructor(){super();const t=new ei;t.deleteAttribute("uv");const e=new ur({side:Ue}),n=new ur,i=new dg(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new ie(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new ie(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new ie(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new ie(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new ie(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const f=new ie(t,n);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);const h=new ie(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const u=new ie(t,_i(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new ie(t,_i(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const p=new ie(t,_i(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const v=new ie(t,_i(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new ie(t,_i(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const g=new ie(t,_i(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function _i(s){const t=new sn;return t.color.setScalar(s),t}const dt={UP:16777215,DOWN:16766208,FRONT:39752,BACK:18093,RIGHT:11997748,LEFT:16734208,INTERNAL:1579552},we=class we{constructor(t=3){Y(this,"size");Y(this,"group");Y(this,"cubies",[]);Y(this,"cubieSize",1);Y(this,"gap",.02);Y(this,"currentFocusMode","all");Y(this,"isFreePlayMode",!1);Y(this,"hideTrajectory",!1);Y(this,"activeTargets",[]);Y(this,"activeMoveFace",null);Y(this,"isTargetCompleted",!1);Y(this,"isRotating",!1);Y(this,"lockedSourceCubie",null);Y(this,"lockedSourceMatIndex",-1);Y(this,"lockedAnchorItems",[]);Y(this,"startPosInfo",null);Y(this,"startGhostGroup");Y(this,"startGhostFrame");Y(this,"trajectoryLine");Y(this,"targetIndicatorGroup");Y(this,"pointerArrow");Y(this,"pointerFrame");Y(this,"highlightedCubies",[]);Y(this,"hoveredCubie",null);Y(this,"hoveredMaterialIndex",-1);this.size=t,this.group=new Cn,this.group.name="RubiksCubeGroup",this.targetIndicatorGroup=new Cn,this.targetIndicatorGroup.name="TargetIndicatorGroup",this.targetIndicatorGroup.visible=!1,this.pointerArrow=new Cn,this.pointerArrow.name="PointerArrow";const e=new fa(.22,.42,20);e.translate(0,.21,0);const n=new sn({color:16498468,transparent:!0,opacity:1}),i=new ie(e,n),r=new gr(.085,.085,.46,16);r.translate(0,-.23,0);const a=new sn({color:16096779,transparent:!0,opacity:1}),o=new ie(r,a);this.pointerArrow.add(i),this.pointerArrow.add(o),this.targetIndicatorGroup.add(this.pointerArrow);const l=.48,c=new Float32Array([-l,-l,0,l,-l,0,l,-l,0,l,l,0,l,l,0,-l,l,0,-l,l,0,-l,-l,0]),f=new Fe;f.setAttribute("position",new je(c,3));const h=new Xe({color:16498468,linewidth:3});this.pointerFrame=new xl(f,h),this.targetIndicatorGroup.add(this.pointerFrame),this.startGhostGroup=new Cn,this.startGhostGroup.name="StartGhostGroup",this.startGhostGroup.visible=!1;const u=.49,d=new Float32Array([-u,-u,0,u,-u,0,u,-u,0,u,u,0,u,u,0,-u,u,0,-u,u,0,-u,-u,0,-u,-u,0,-u+.16,-u+.16,0,u,-u,0,u-.16,-u+.16,0,u,u,0,u-.16,u-.16,0,-u,u,0,-u+.16,u-.16,0]),p=new Fe;p.setAttribute("position",new je(d,3));const v=new Xe({color:61695,transparent:!0,opacity:.95,linewidth:3});this.startGhostFrame=new xl(p,v),this.startGhostGroup.add(this.startGhostFrame);const m=new da(.08,.2,24),g=new sn({color:61695,transparent:!0,opacity:.95,side:on}),x=new ie(m,g);this.startGhostGroup.add(x),this.group.add(this.startGhostGroup);const _=new Fe,M=new sn({color:61695,transparent:!0,opacity:1});this.trajectoryLine=new ie(_,M),this.trajectoryLine.name="TrajectoryTube",this.trajectoryLine.visible=!1,this.group.add(this.trajectoryLine),this.buildCube()}static toDisplayHex(t){switch(t){case dt.UP:return 16054008;case dt.DOWN:return 16766464;case dt.FRONT:return 43070;case dt.BACK:return 18370;case dt.RIGHT:return 13898276;case dt.LEFT:return 16734464;case dt.INTERNAL:return 592914;default:return t}}createRoundedCubieGeometry(t,e=.085,n=4){const i=new ei(t,t,t,n,n,n),r=i.attributes.position,a=t/2,o=Math.max(.01,a-e),l=new A,c=new A,f=new A;for(let h=0;h<r.count;h++){l.fromBufferAttribute(r,h),c.set(rs.clamp(l.x,-o,o),rs.clamp(l.y,-o,o),rs.clamp(l.z,-o,o)),f.subVectors(l,c);const u=f.length();u>1e-6&&(f.divideScalar(u).multiplyScalar(e),l.copy(c).add(f),r.setXYZ(h,l.x,l.y,l.z))}return r.needsUpdate=!0,i.computeVertexNormals(),i}static getSurfaceTexture(t){if(typeof document>"u")return null;if(!t&&this.tileTexture)return this.tileTexture;if(t&&this.centerCapTexture)return this.centerCapTexture;const e=256,n=document.createElement("canvas");n.width=e,n.height=e;const i=n.getContext("2d");if(!i)return null;i.fillStyle="#090c12",i.fillRect(0,0,e,e);const r=(o,l,c,f,h)=>{i.beginPath(),i.moveTo(o+h,l),i.lineTo(o+c-h,l),i.quadraticCurveTo(o+c,l,o+c,l+h),i.lineTo(o+c,l+f-h),i.quadraticCurveTo(o+c,l+f,o+c-h,l+f),i.lineTo(o+h,l+f),i.quadraticCurveTo(o,l+f,o,l+f-h),i.lineTo(o,l+h),i.quadraticCurveTo(o,l,o+h,l),i.closePath()};if(t){i.fillStyle="#ffffff",i.beginPath(),i.arc(e/2,e/2,e*.455,0,Math.PI*2),i.fill();const o=i.createRadialGradient(e/2,e/2,e*.2,e/2,e/2,e*.46);o.addColorStop(0,"rgba(255, 255, 255, 0)"),o.addColorStop(.85,"rgba(0, 0, 0, 0.04)"),o.addColorStop(1,"rgba(0, 0, 0, 0.16)"),i.fillStyle=o,i.beginPath(),i.arc(e/2,e/2,e*.455,0,Math.PI*2),i.fill()}else{i.fillStyle="#ffffff",r(7,7,e-7*2,e-7*2,38),i.fill();const c=i.createRadialGradient(e/2,e/2,48,e/2,e/2,165);c.addColorStop(0,"rgba(255, 255, 255, 0)"),c.addColorStop(.84,"rgba(0, 0, 0, 0.03)"),c.addColorStop(1,"rgba(0, 0, 0, 0.14)"),i.fillStyle=c,r(7,7,e-7*2,e-7*2,38),i.fill()}const a=new Km(n);return a.colorSpace=Ze,a.anisotropy=4,t?this.centerCapTexture=a:this.tileTexture=a,a}buildCube(){this.dispose();const t=this.size,e=(t-1)/2,n=this.cubieSize+this.gap,i=t===4?.075:.09,r=this.createRoundedCubieGeometry(this.cubieSize,i,4),a=Math.floor(t/2);for(let o=0;o<t;o++)for(let l=0;l<t;l++)for(let c=0;c<t;c++){const f=o===0||o===t-1,h=l===0||l===t-1,u=c===0||c===t-1;if(!f&&!h&&!u)continue;const d=t===3,p=[this.createStickerMaterial(o===t-1?dt.RIGHT:dt.INTERNAL,d&&o===t-1&&l===a&&c===a),this.createStickerMaterial(o===0?dt.LEFT:dt.INTERNAL,d&&o===0&&l===a&&c===a),this.createStickerMaterial(l===t-1?dt.UP:dt.INTERNAL,d&&l===t-1&&o===a&&c===a),this.createStickerMaterial(l===0?dt.DOWN:dt.INTERNAL,d&&l===0&&o===a&&c===a),this.createStickerMaterial(c===t-1?dt.FRONT:dt.INTERNAL,d&&c===t-1&&o===a&&l===a),this.createStickerMaterial(c===0?dt.BACK:dt.INTERNAL,d&&c===0&&o===a&&l===a)],v=new ie(r,p);v.castShadow=!0,v.receiveShadow=!0;const m=(o-e)*n,g=(l-e)*n,x=(c-e)*n;v.position.set(m,g,x),v.userData={gridX:o,gridY:l,gridZ:c,isCubie:!0},this.cubies.push(v),this.group.add(v)}this.applyFocusMode(this.currentFocusMode)}createStickerMaterial(t,e=!1){const n=t===dt.INTERNAL,i=we.toDisplayHex(t);if(n){const a=new ur({color:i,roughness:.78,metalness:0,envMapIntensity:.15,emissive:new zt(0),emissiveIntensity:0});return a.userData={originalColor:t},a}const r=new hg({color:i,map:we.getSurfaceTexture(e),roughness:.24,metalness:0,clearcoat:.55,clearcoatRoughness:.14,envMapIntensity:.35,emissive:new zt(0),emissiveIntensity:0});return r.userData={originalColor:t},r}applyFocusMode(t){var r,a;this.currentFocusMode=t;const e=this.size,n=(e-1)/2,i=this.cubieSize+this.gap;for(const o of this.cubies){const l=Math.round(o.position.x/i+n),c=Math.round(o.position.y/i+n),f=Math.round(o.position.z/i+n);let h=!0;switch(t){case"all":h=!0;break;case"daisy":const p=c===e-1&&l===1&&f===1,v=c===e-1&&(l===1&&f!==1||f===1&&l!==1);h=p||v;break;case"cross":const m=c===0&&(l===1&&f!==1||f===1&&l!==1||l===1&&f===1),g=c===e-1&&(l===1&&f!==1||f===1&&l!==1||l===1&&f===1);h=m||g;break;case"first_layer":h=c===0;break;case"second_layer":h=c===0||c===1;break;case"oll":h=c===e-1;break;case"pll":h=e===2?!0:c===e-1;break;case"centers":if(e===4){const x=l===1||l===2,_=c===1||c===2,M=f===1||f===2;h=x&&_||_&&M||x&&M}else h=!0;break;case"edges":e===4?h=(l===0||l===3?1:0)+(c===0||c===3?1:0)+(f===0||f===3?1:0)===2:h=!0;break;case"parity":h=c===e-1&&(f===e-1||f===0);break}const u=h&&t!=="all";if(Array.isArray(o.material))for(const p of o.material){const v=((r=p.userData)==null?void 0:r.originalColor)??p.color.getHex();if(v!==dt.INTERNAL)if(p.color.setHex(v),u){const m=v===16777215?14742270:v;p.emissive.setHex(m),p.emissiveIntensity=.65,p.userData.isFocused=!0}else p.emissive.setHex(0),p.emissiveIntensity=0,p.userData.isFocused=!1}const d=(a=o.userData)==null?void 0:a.edgeLine;d&&d.material instanceof Xe&&(u?d.material.color.setHex(3718648):d.material.color.setHex(1120295))}}setTargetStickers(t,e=null,n=!1,i=!1){if(this.activeTargets=t,this.activeMoveFace=e,this.isTargetCompleted=n,t.length===0&&!e&&!n){this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1,this.lockedAnchorItems=[],this.startPosInfo=null,this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1),this.targetIndicatorGroup&&(this.targetIndicatorGroup.parent&&this.targetIndicatorGroup.parent.remove(this.targetIndicatorGroup),this.targetIndicatorGroup.visible=!1),this.restoreOriginalColors(),this.applyFocusMode(this.currentFocusMode);return}t.length>0&&(i||!this.lockedSourceCubie||!this.cubies.includes(this.lockedSourceCubie)||this.lockedSourceMatIndex===-1)&&this.lockSourceTarget(t)}findCubieAndMatIndex(t){var r,a;const e=this.size,n=this.cubieSize+this.gap,i=(e-1)/2;for(const o of this.cubies){const l=Math.round(o.position.x/n+i),c=Math.round(o.position.y/n+i),f=Math.round(o.position.z/n+i);if(l===t.x&&c===t.y&&f===t.z){let h=-1;if(Array.isArray(o.material)){if(t.face)for(let u=0;u<o.material.length;u++){const p=(r=o.material[u].userData)==null?void 0:r.originalColor;if(!p||p===dt.INTERNAL)continue;const v=we.LOCAL_NORMALS[u].clone().applyQuaternion(o.quaternion).normalize();if(this.getFaceFromNormal(v)===t.face){h=u;break}}if(h===-1){let u=-1;for(let d=0;d<o.material.length;d++){const v=(a=o.material[d].userData)==null?void 0:a.originalColor;if(!(!v||v===dt.INTERNAL)&&(u===-1&&(u=d),v===dt.DOWN)){h=d;break}}h===-1&&(h=u)}}return{cubie:o,matIndex:h}}}return null}lockSourceTarget(t){const e=t.find(r=>(r.role||"source")==="source")||t[0];if(!e){this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1,this.lockedAnchorItems=[];return}const n=this.findCubieAndMatIndex(e);if(n){if(this.lockedSourceCubie=n.cubie,this.lockedSourceMatIndex=n.matIndex,this.lockedSourceMatIndex>=0){const r=we.LOCAL_NORMALS[this.lockedSourceMatIndex],a=r.clone().applyQuaternion(n.cubie.quaternion).normalize(),l=r.clone().multiplyScalar(this.cubieSize*.5).clone().applyQuaternion(n.cubie.quaternion).add(n.cubie.position);this.startPosInfo={worldPos:l,worldNormal:a}}}else this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1;this.lockedAnchorItems=[];const i=t.filter(r=>r.role==="anchor");for(const r of i){const a=this.findCubieAndMatIndex(r);a&&a.matIndex>=0&&this.lockedAnchorItems.push(a)}}getFaceFromNormal(t){return t.y>.5?"U":t.y<-.5?"D":t.z>.5?"F":t.z<-.5?"B":t.x>.5?"R":t.x<-.5?"L":null}setArrowPointingAtFace(t){const e=t.clone().negate().normalize();e.y<-.999?this.pointerArrow.quaternion.setFromAxisAngle(new A(0,0,1),Math.PI):e.y>.999?this.pointerArrow.quaternion.identity():this.pointerArrow.quaternion.setFromUnitVectors(new A(0,1,0),e)}getMoveTangentDirection(t,e,n){const i=t.includes("'"),r=t.replace(/[^A-Za-z]/g,"").replace(/w$/i,"").toUpperCase(),a=new A;switch(r){case"R":a.set(i?1:-1,0,0);break;case"L":a.set(i?-1:1,0,0);break;case"U":a.set(0,i?1:-1,0);break;case"D":a.set(0,i?-1:1,0);break;case"F":a.set(0,0,i?1:-1);break;case"B":a.set(0,0,i?-1:1);break;default:return new A(0,1,0)}const o=n?e.clone().add(n.clone().multiplyScalar(.5)):e,l=new A().crossVectors(a,o);if(n&&l.projectOnPlane(n),l.lengthSq()<.001){const c=new A().crossVectors(a,new A(0,0,1));return n&&c.projectOnPlane(n),c.lengthSq()>.001?c.normalize():new A(0,1,0)}return l.normalize()}isCubieInActiveMoveLayer(t,e,n){if(!this.activeMoveFace||this.isTargetCompleted)return!1;const i=this.size,r=this.activeMoveFace.replace(/2'?$/,"").replace(/'$/,"");if(r.startsWith("2")&&i===4){const l=r.slice(1,2).toUpperCase();if(l==="R")return t===i-2;if(l==="L")return t===1;if(l==="U")return e===i-2;if(l==="D")return e===1;if(l==="F")return n===i-2;if(l==="B")return n===1}const a=r.endsWith("w")||/^[rludfb]$/.test(r),o=r.replace(/w$/i,"").toUpperCase();if(a&&i>=3){if(o==="R")return t===i-1||t===i-2;if(o==="L")return t===0||t===1;if(o==="U")return e===i-1||e===i-2;if(o==="D")return e===0||e===1;if(o==="F")return n===i-1||n===i-2;if(o==="B")return n===0||n===1}return o==="R"?t===i-1:o==="L"?t===0:o==="U"?e===i-1:o==="D"?e===0:o==="F"?n===i-1:o==="B"?n===0:!1}getCameraVisibleMatIndex(t,e){var o;if(!Array.isArray(t.material)||e<0)return e;const i=we.LOCAL_NORMALS[e].clone().applyQuaternion(t.quaternion).normalize(),r=this.getFaceFromNormal(i);if(r==="U"||r==="F"||r==="R")return e;const a=["F","U","R"];for(const l of a)for(let c=0;c<t.material.length;c++){const h=(o=t.material[c].userData)==null?void 0:o.originalColor;if(!h||h===dt.INTERNAL)continue;const u=we.LOCAL_NORMALS[c].clone().applyQuaternion(t.quaternion).normalize();if(this.getFaceFromNormal(u)===l)return c}return e}clearAllTargetEffects(){this.activeTargets=[],this.activeMoveFace=null,this.isTargetCompleted=!1,this.lockedSourceCubie=null,this.lockedSourceMatIndex=-1,this.lockedAnchorItems=[],this.startPosInfo=null,this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1),this.targetIndicatorGroup&&(this.targetIndicatorGroup.parent&&this.targetIndicatorGroup.parent.remove(this.targetIndicatorGroup),this.targetIndicatorGroup.visible=!1),this.restoreOriginalColors(),this.applyFocusMode("all")}clearTrajectory(){this.trajectoryLine&&(this.trajectoryLine.visible=!1)}updatePulseAnimation(t){var c,f,h,u,d,p;if(this.isFreePlayMode){((c=this.targetIndicatorGroup)!=null&&c.visible||this.lockedSourceCubie)&&this.clearAllTargetEffects();return}if(this.isRotating){this.trajectoryLine&&(this.trajectoryLine.visible=!1);return}if(this.activeTargets.length===0&&!this.activeMoveFace&&!this.isTargetCompleted){this.targetIndicatorGroup.visible&&(this.targetIndicatorGroup.visible=!1,this.restoreOriginalColors());return}const e=this.size,n=this.cubieSize+this.gap,i=(e-1)/2,r=.5+.5*Math.sin(t*.007),a=.5+.5*Math.sin(t*.015);let o=null;const l=this.isTargetCompleted?[]:this.activeTargets.filter(v=>v.role==="destination");for(const v of this.cubies){const m=Math.round(v.position.x/n+i),g=Math.round(v.position.y/n+i),x=Math.round(v.position.z/n+i),_=v===this.lockedSourceCubie,M=this.lockedAnchorItems.filter(C=>C.cubie===v),b=l.find(C=>C.x===m&&C.y===g&&C.z===x),R=this.isCubieInActiveMoveLayer(m,g,x),w=(f=v.userData)==null?void 0:f.edgeLine;if(_){const L=this.isTargetCompleted||!this.activeMoveFace||!R?this.getCameraVisibleMatIndex(v,this.lockedSourceMatIndex):this.lockedSourceMatIndex;if(w&&w.material instanceof Xe&&w.material.color.setHex(this.isTargetCompleted?65437:r>.5?16498468:16096779),Array.isArray(v.material))for(let y=0;y<v.material.length;y++){const E=v.material[y],D=(h=E.userData)==null?void 0:h.originalColor;if(!(!D||D===dt.INTERNAL))if(y===this.lockedSourceMatIndex||y===L){if(E.color.setHex(D),E.emissive.setHex(16777215),E.emissiveIntensity=1.2+.8*r+.2*a,y===L){const B=we.LOCAL_NORMALS[y],V=B.clone().applyQuaternion(v.quaternion).normalize();o={cubie:v,worldNormal:V,localNormal:B,inMoveLayer:R}}}else E.color.setHex(D).multiplyScalar(.6),E.emissive.setHex(0),E.emissiveIntensity=0}}else if(M.length>0){if(w&&w.material instanceof Xe&&w.material.color.setHex(this.isTargetCompleted?65437:3718648),Array.isArray(v.material))for(let C=0;C<v.material.length;C++){const L=v.material[C],y=(u=L.userData)==null?void 0:u.originalColor;if(!y||y===dt.INTERNAL)continue;if(M.some(D=>D.matIndex===C)){L.color.setHex(y);const D=y===16777215?14742270:y;L.emissive.setHex(D),L.emissiveIntensity=this.isTargetCompleted?.8+.3*r:.55+.25*r}else L.color.setHex(y).multiplyScalar(.5),L.emissive.setHex(0),L.emissiveIntensity=0}}else if(b){if(w&&w.material instanceof Xe&&w.material.color.setHex(3718648),Array.isArray(v.material))for(let C=0;C<v.material.length;C++){const L=v.material[C],y=(d=L.userData)==null?void 0:d.originalColor;if(!y||y===dt.INTERNAL)continue;const D=we.LOCAL_NORMALS[C].clone().applyQuaternion(v.quaternion).normalize(),B=this.getFaceFromNormal(D);!b.face||b.face===B?(L.color.setHex(y),L.emissive.setHex(959977),L.emissiveIntensity=.5+.4*r):(L.color.setHex(y).multiplyScalar(.35),L.emissive.setHex(0),L.emissiveIntensity=0)}}else if(w&&w.material instanceof Xe&&w.material.color.setHex(R?165063:1976635),Array.isArray(v.material))for(const C of v.material){const L=(p=C.userData)==null?void 0:p.originalColor;!L||L===dt.INTERNAL||(C.color.setHex(L).multiplyScalar(R?.42:.28),C.emissive.setHex(0),C.emissiveIntensity=0)}}if(o){this.targetIndicatorGroup.visible=!0;const{cubie:v,worldNormal:m,localNormal:g,inMoveLayer:x}=o;this.targetIndicatorGroup.parent!==v&&v.add(this.targetIndicatorGroup);const _=g.clone().multiplyScalar(this.cubieSize*.5),M=_.clone().add(g.clone().multiplyScalar(.015));this.pointerFrame.position.copy(M),g.z<-.999?this.pointerFrame.quaternion.setFromAxisAngle(new A(0,1,0),Math.PI):this.pointerFrame.quaternion.setFromUnitVectors(new A(0,0,1),g);const b=1+.08*r;if(this.pointerFrame.scale.set(b,b,1),this.isTargetCompleted||!this.activeMoveFace||!x){const L=.54+.2*Math.abs(Math.sin(t*.01)),y=_.clone().add(g.clone().multiplyScalar(L));this.pointerArrow.position.copy(y),this.pointerArrow.scale.set(1.18,1.18,1.18),this.setArrowPointingAtFace(g);const E=this.isTargetCompleted?65437:3718648;this.pointerArrow.traverse(D=>{D instanceof ie&&D.material instanceof sn&&(D.material.opacity=1,D.material.color.setHex(E))}),this.pointerFrame.material instanceof Xe&&this.pointerFrame.material.color.setHex(E)}else{this.pointerArrow.scale.set(1,1,1);let C=new A(0,1,0);this.activeMoveFace&&(C=this.getMoveTangentDirection(this.activeMoveFace,v.position,m));const L=C.clone().applyQuaternion(v.quaternion.clone().invert()).normalize(),y=850,E=t%y/y,B=(1-Math.pow(1-E,2.5)-.35)*.42;let V=1;E>.8?V=1-(E-.8)/.2:E<.15&&(V=E/.15),this.pointerArrow.traverse(W=>{W instanceof ie&&W.material instanceof sn&&(W.material.opacity=V,W.material.color.setHex(16498468))}),this.pointerFrame.material instanceof Xe&&this.pointerFrame.material.color.setHex(16498468);const $=_.clone().add(g.clone().multiplyScalar(.32)).add(L.clone().multiplyScalar(B));this.pointerArrow.position.copy($),L.y<-.999?this.pointerArrow.quaternion.setFromAxisAngle(new A(0,0,1),Math.PI):L.y>.999?this.pointerArrow.quaternion.identity():this.pointerArrow.quaternion.setFromUnitVectors(new A(0,1,0),L)}const w=_.clone().applyQuaternion(v.quaternion).add(v.position);if(this.startPosInfo&&!this.hideTrajectory)if(this.startPosInfo.worldPos.distanceTo(w)>.15){this.startGhostGroup.visible=!0,this.startGhostGroup.position.copy(this.startPosInfo.worldPos.clone().add(this.startPosInfo.worldNormal.clone().multiplyScalar(.02))),this.startPosInfo.worldNormal.z<-.999?this.startGhostGroup.quaternion.setFromAxisAngle(new A(0,1,0),Math.PI):this.startGhostGroup.quaternion.setFromUnitVectors(new A(0,0,1),this.startPosInfo.worldNormal),this.startGhostFrame.material instanceof Xe&&(this.startGhostFrame.material.opacity=.85+.15*r,this.startGhostFrame.material.color.setHex(this.isTargetCompleted?65437:61695));const L=this.createSafeTrajectoryCurve(this.startPosInfo.worldPos,this.startPosInfo.worldNormal,w,m);this.trajectoryLine.geometry.dispose(),this.trajectoryLine.geometry=new pa(L,56,.068,12,!1),this.trajectoryLine.visible=!0,this.trajectoryLine.material instanceof sn&&(this.trajectoryLine.material.color.setHex(this.isTargetCompleted?65437:61695),this.trajectoryLine.material.opacity=1)}else this.startGhostGroup.visible=!1,this.trajectoryLine.visible=!1;else this.startGhostGroup.visible=!1,this.trajectoryLine.visible=!1}else this.targetIndicatorGroup.parent&&this.targetIndicatorGroup.parent.remove(this.targetIndicatorGroup),this.targetIndicatorGroup.visible=!1,this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1)}createSafeTrajectoryCurve(t,e,n,i){const r=this.size*(this.cubieSize+this.gap)*.5,a=r+.95,o=t.clone().add(e.clone().multiplyScalar(.06)),l=n.clone().add(i.clone().multiplyScalar(.06)),c=t.clone().add(e.clone().multiplyScalar(.68)),f=n.clone().add(i.clone().multiplyScalar(.68)),h=o.distanceTo(l),u=e.dot(i),d=(_,M,b)=>{Math.abs(M.x)>.5&&(_.x=Math.sign(M.x)*b),Math.abs(M.y)>.5&&(_.y=Math.sign(M.y)*b),Math.abs(M.z)>.5&&(_.z=Math.sign(M.z)*b)};let p;if(u>.75){const _=o.clone().add(l).multiplyScalar(.5),M=Math.max(.95,h*.62),b=o.clone().lerp(_,.5).add(e.clone().multiplyScalar(M*.78)),R=_.clone().add(e.clone().multiplyScalar(M)),w=_.clone().lerp(l,.5).add(i.clone().multiplyScalar(M*.78));p=[o,b,R,w,l]}else if(u<-.5){const M=o.clone().add(l).multiplyScalar(.5).clone();Math.abs(e.x)>.5&&(M.x=0),Math.abs(e.y)>.5&&(M.y=0),Math.abs(e.z)>.5&&(M.z=0);const b=new A;if(M.lengthSq()>.05){const L=Math.abs(M.x),y=Math.abs(M.y),E=Math.abs(M.z);y>=L&&y>=E?b.set(0,Math.sign(M.y)||1,0):E>=L&&E>=y?b.set(0,0,Math.sign(M.z)||1):b.set(Math.sign(M.x)||1,0,0)}else Math.abs(e.y)<.5?b.set(0,1,0):b.set(0,0,1);const R=o.clone().lerp(l,.25);d(R,e,a+.1),d(R,b,a+.1);const w=o.clone().lerp(l,.5);d(w,b,a+.28);const C=o.clone().lerp(l,.75);d(C,i,a+.1),d(C,b,a+.1),p=[o,c,R,w,C,f,l]}else{const _=o.clone().lerp(l,.5);d(_,e,a+.15),d(_,i,a+.15);const M=c.clone().lerp(_,.5);d(M,e,a);const b=_.clone().lerp(f,.5);d(b,i,a),p=[o,c,M,_,b,f,l]}const m=new Ko(p,!1,"centripetal",.5).getPoints(32),g=r+.58,x=e.clone().add(i);for(let _=3;_<m.length-3;_++){const M=m[_];if(Math.abs(M.x)<g&&Math.abs(M.y)<g&&Math.abs(M.z)<g){const b=Math.abs(M.x)+Math.abs(x.x)*.6,R=Math.abs(M.y)+Math.abs(x.y)*.6,w=Math.abs(M.z)+Math.abs(x.z)*.6;R>=b&&R>=w?M.y=(Math.sign(x.y)||Math.sign(M.y)||1)*g:w>=b&&w>=R?M.z=(Math.sign(x.z)||Math.sign(M.z)||1)*g:M.x=(Math.sign(x.x)||Math.sign(M.x)||1)*g}}return new Ko(m,!1,"centripetal",.5)}restoreOriginalColors(){var t,e;for(const n of this.cubies){if(Array.isArray(n.material))for(const r of n.material){const a=(t=r.userData)==null?void 0:t.originalColor;!a||a===dt.INTERNAL||(r.color.setHex(a),r.emissive.setHex(0),r.emissiveIntensity=0)}const i=(e=n.userData)==null?void 0:e.edgeLine;i&&i.material instanceof Xe&&i.material.color.setHex(1120295)}}highlightSticker(t,e){var n;if(!(this.hoveredCubie===t&&this.hoveredMaterialIndex===e)&&(this.clearStickerHighlight(),Array.isArray(t.material)&&t.material[e])){const i=t.material[e];if(((n=i.userData)==null?void 0:n.originalColor)===dt.INTERNAL||i.color.getHex()===dt.INTERNAL)return;i.emissive.copy(i.color).lerp(new zt(16777215),.3),i.emissiveIntensity=.85,this.hoveredCubie=t,this.hoveredMaterialIndex=e}}clearStickerHighlight(){var t,e;if(this.hoveredCubie&&this.hoveredMaterialIndex>=0){if(Array.isArray(this.hoveredCubie.material)){const n=this.hoveredCubie.material[this.hoveredMaterialIndex];if(n){const i=((t=n.userData)==null?void 0:t.originalColor)??n.color.getHex();if((e=n.userData)!=null&&e.isFocused){const r=i===16777215?14742270:i;n.emissive.setHex(r),n.emissiveIntensity=.65}else n.emissive.setHex(0),n.emissiveIntensity=0}}this.hoveredCubie=null,this.hoveredMaterialIndex=-1}}highlightLayer(t,e){this.clearHighlight();const i=(this.size-1)/2,r=this.cubieSize+this.gap,a=e.map(l=>(l-i)*r),o=r*.45;for(const l of this.cubies){const c=l.position[t];if(a.some(h=>Math.abs(c-h)<o)&&(this.highlightedCubies.push(l),Array.isArray(l.material)))for(const h of l.material)h.emissive.setHex(3718648),h.emissiveIntensity=.65}}clearHighlight(){var t,e;for(const n of this.highlightedCubies)if(Array.isArray(n.material))for(const i of n.material){const r=((t=i.userData)==null?void 0:t.originalColor)??i.color.getHex();if((e=i.userData)!=null&&e.isFocused){const a=r===16777215?14742270:r;i.emissive.setHex(a),i.emissiveIntensity=.65}else i.emissive.setHex(0),i.emissiveIntensity=0}this.highlightedCubies=[]}setSize(t){this.size!==t&&(this.size=t,this.buildCube())}applyStickerFaces(t){var o;this.buildCube();const e=this.size,n=this.cubieSize+this.gap,i=(e-1)/2,r=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],a=l=>{switch(l){case"U":return dt.UP;case"D":return dt.DOWN;case"F":return dt.FRONT;case"B":return dt.BACK;case"R":return dt.RIGHT;case"L":return dt.LEFT;default:return dt.UP}};for(const l of this.cubies){const c=Math.round(l.position.x/n+i),f=Math.round(l.position.y/n+i),h=Math.round(l.position.z/n+i);if(Array.isArray(l.material))for(let u=0;u<l.material.length;u++){const d=l.material[u],p=(o=d.userData)==null?void 0:o.originalColor;if(!p||p===dt.INTERNAL)continue;const v=r[u].clone().applyQuaternion(l.quaternion).normalize();v.x=Math.round(v.x),v.y=Math.round(v.y),v.z=Math.round(v.z);let m=null,g=0,x=0;if(v.y>.5?(m="U",g=h,x=c):v.y<-.5?(m="D",g=e-1-h,x=c):v.z>.5?(m="F",g=e-1-f,x=c):v.z<-.5?(m="B",g=e-1-f,x=e-1-c):v.x>.5?(m="R",g=e-1-f,x=e-1-h):v.x<-.5&&(m="L",g=e-1-f,x=h),m&&t[m]&&t[m][g]&&t[m][g][x]){const _=t[m][g][x],M=a(_);d.color.setHex(we.toDisplayHex(M)),d.userData.originalColor=M}}}}cloneWithStickers(){var e;const t=new we(this.size);for(let n=0;n<this.cubies.length&&n<t.cubies.length;n++){const i=this.cubies[n],r=t.cubies[n];if(r.position.copy(i.position),r.quaternion.copy(i.quaternion),r.updateMatrixWorld(!0),Array.isArray(i.material)&&Array.isArray(r.material))for(let a=0;a<i.material.length&&a<r.material.length;a++){const o=i.material[a],l=r.material[a],c=(e=o.userData)==null?void 0:e.originalColor;c!==void 0&&(l.color.setHex(we.toDisplayHex(c)),l.userData.originalColor=c)}}return t}dispose(){this.clearStickerHighlight(),this.clearHighlight(),this.startGhostGroup&&(this.startGhostGroup.visible=!1),this.trajectoryLine&&(this.trajectoryLine.visible=!1);for(const t of this.cubies)Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose(),t.geometry.dispose(),this.group.remove(t);this.cubies=[]}};Y(we,"LOCAL_NORMALS",[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)]),Y(we,"tileTexture",null),Y(we,"centerCapTexture",null);let fs=we;class Ig{constructor(){Y(this,"ctx",null);Y(this,"enabled",!0)}initContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t}this.ctx.state==="suspended"&&this.ctx.resume()}playTurnStart(){if(this.enabled&&(this.initContext(),!!this.ctx))try{const t=this.ctx.currentTime,e=this.ctx.sampleRate*.08,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let l=0;l<e;l++)i[l]=Math.random()*2-1;const r=this.ctx.createBufferSource();r.buffer=n;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400,t),a.Q.setValueAtTime(3,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.08,t),o.gain.exponentialRampToValueAtTime(.001,t+.08),r.connect(a),a.connect(o),o.connect(this.ctx.destination),r.start(t),r.stop(t+.08)}catch{}}playSnap(){if(this.enabled&&(this.initContext(),!!this.ctx))try{const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(650,t),e.frequency.exponentialRampToValueAtTime(160,t+.04),n.gain.setValueAtTime(.25,t),n.gain.exponentialRampToValueAtTime(.001,t+.04),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.04);const i=this.ctx.sampleRate*.03,r=this.ctx.createBuffer(1,i,this.ctx.sampleRate),a=r.getChannelData(0);for(let f=0;f<i;f++)a[f]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=r;const l=this.ctx.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(2500,t);const c=this.ctx.createGain();c.gain.setValueAtTime(.12,t),c.gain.exponentialRampToValueAtTime(.001,t+.03),o.connect(l),l.connect(c),c.connect(this.ctx.destination),o.start(t),o.stop(t+.03)}catch{}}playCompleteFanfare(){if(this.enabled&&(this.initContext(),!!this.ctx))try{const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,i)=>{const r=t+i*.12,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(n,r),o.gain.setValueAtTime(.2,r),o.gain.exponentialRampToValueAtTime(.001,r+.35),a.connect(o),o.connect(this.ctx.destination),a.start(r),a.stop(r+.35)})}catch{}}}class ds{static parseAlgorithm(t,e){const n=t.replace(/[()[\]]/g," ").trim().split(/\s+/).filter(r=>r.length>0),i=[];for(const r of n){const a=this.parseToken(r,e);i.push(...a)}return i}static parseToken(t,e){if(/^[xyz][2']?$/i.test(t))return[];const n=/2'?$/.test(t),i=t.endsWith("'"),r=t.replace(/2?'?$/,""),a=this.createSingleMove(r,i,e,t);return a?(n&&(a.turns=2),[a]):[]}static createSingleMove(t,e,n,i){const r=n;if(r===3){if(t==="M")return{axis:"x",layerIndices:[1],direction:e?-1:1,name:i};if(t==="E")return{axis:"y",layerIndices:[1],direction:e?-1:1,name:i};if(t==="S")return{axis:"z",layerIndices:[1],direction:e?1:-1,name:i}}const a=t.endsWith("w")||/^[rludfb]$/.test(t),o=t.replace("w","").toUpperCase();if(a&&r>=3)switch(o){case"U":return{axis:"y",layerIndices:[r-1,r-2],direction:e?1:-1,name:i};case"D":return{axis:"y",layerIndices:[0,1],direction:e?-1:1,name:i};case"R":return{axis:"x",layerIndices:[r-1,r-2],direction:e?1:-1,name:i};case"L":return{axis:"x",layerIndices:[0,1],direction:e?-1:1,name:i};case"F":return{axis:"z",layerIndices:[r-1,r-2],direction:e?1:-1,name:i};case"B":return{axis:"z",layerIndices:[0,1],direction:e?-1:1,name:i}}if(t.startsWith("2")&&r===4)switch(t.slice(1,2).toUpperCase()){case"U":return{axis:"y",layerIndices:[r-2],direction:e?1:-1,name:i};case"D":return{axis:"y",layerIndices:[1],direction:e?-1:1,name:i};case"R":return{axis:"x",layerIndices:[r-2],direction:e?1:-1,name:i};case"L":return{axis:"x",layerIndices:[1],direction:e?-1:1,name:i};case"F":return{axis:"z",layerIndices:[r-2],direction:e?1:-1,name:i};case"B":return{axis:"z",layerIndices:[1],direction:e?-1:1,name:i}}switch(t.toUpperCase()){case"U":return{axis:"y",layerIndices:[r-1],direction:e?1:-1,name:i};case"D":return{axis:"y",layerIndices:[0],direction:e?-1:1,name:i};case"R":return{axis:"x",layerIndices:[r-1],direction:e?1:-1,name:i};case"L":return{axis:"x",layerIndices:[0],direction:e?-1:1,name:i};case"F":return{axis:"z",layerIndices:[r-1],direction:e?1:-1,name:i};case"B":return{axis:"z",layerIndices:[0],direction:e?-1:1,name:i};default:return null}}static getInverseMove(t){let e=t.name;return t.name.endsWith("'")?e=t.name.slice(0,-1):t.name.endsWith("2")?e=t.name:e=`${t.name}'`,{axis:t.axis,layerIndices:[...t.layerIndices],direction:t.direction===1?-1:1,name:e,turns:t.turns||1}}}class ps{constructor(){Y(this,"history",[])}recordMove(t){t&&this.history.push(t)}clear(){this.history=[]}getHistory(){return[...this.history]}static invertMove(t){return t.endsWith("'")?t.slice(0,-1):t.endsWith("2")?t:t+"'"}static parseMove(t){let e=t,n=1;return t.endsWith("'")?(e=t.slice(0,-1),n=3):t.endsWith("2")&&(e=t.slice(0,-1),n=2),{base:e,amount:n}}static formatMove(t,e){const n=e%4;return n===0?null:n===1?t:n===2?t+"2":n===3?t+"'":null}static optimizeMoves(t){if(t.length===0)return[];let e=[...t],n=!0;for(;n;){n=!1;const i=[];for(let r=0;r<e.length;r++){if(r<e.length-1){const a=this.parseMove(e[r]),o=this.parseMove(e[r+1]);if(a.base===o.base){const l=this.formatMove(a.base,a.amount+o.amount);l&&i.push(l),r++,n=!0;continue}}i.push(e[r])}e=i}return e}getOptimizedSolution(){if(this.history.length===0)return[];const t=this.history.slice().reverse().map(e=>ps.invertMove(e));return ps.optimizeMoves(t)}}class pn{constructor(t){Y(this,"cube");Y(this,"pivot");Y(this,"sound");Y(this,"tracker",new ps);Y(this,"isTracking",!0);Y(this,"isRotating",!1);Y(this,"queue",[]);Y(this,"animationDuration",420);Y(this,"recoilAngle",.045);Y(this,"originalGroupRotation",new en);Y(this,"onMoveStart");Y(this,"onMoveComplete");this.cube=t,this.pivot=new xe,this.pivot.name="RotationPivot",this.cube.group.add(this.pivot),this.sound=new Ig}applyMove(t){return new Promise(e=>{if(this.isRotating){this.queue.push({move:t,resolve:e});return}this.executeMove(t,e)})}applyMoveInstant(t){const n=(this.cube.size-1)/2,i=this.cube.cubieSize+this.cube.gap,r=t.layerIndices.map(f=>(f-n)*i),a=[],o=i*.45;for(const f of this.cube.cubies){const h=f.position[t.axis];r.some(u=>Math.abs(h-u)<o)&&a.push(f)}this.pivot.rotation.set(0,0,0),this.pivot.position.set(0,0,0),this.pivot.quaternion.identity();for(const f of a)this.pivot.attach(f);const l=t.turns||1,c=Math.PI/2*t.direction*l;this.pivot.rotation[t.axis]=c,this.pivot.updateMatrixWorld(!0),this.finishMove(a)}executeMove(t,e){this.isRotating=!0,this.onMoveStart&&this.onMoveStart(t),this.sound.playTurnStart();const i=(this.cube.size-1)/2,r=this.cube.cubieSize+this.cube.gap,a=t.layerIndices.map(v=>(v-i)*r),o=[],l=r*.45;for(const v of this.cube.cubies){const m=v.position[t.axis];a.some(x=>Math.abs(m-x)<l)&&o.push(v)}this.pivot.rotation.set(0,0,0),this.pivot.position.set(0,0,0),this.pivot.quaternion.identity();for(const v of o)this.pivot.attach(v);this.cube.isRotating=!0;const c=t.turns||1,f=Math.PI/2*t.direction*c,h=this.animationDuration*(c===2?1.35:1),u=performance.now();this.originalGroupRotation.copy(this.cube.group.rotation);const d=-t.direction*this.recoilAngle,p=v=>{const m=v-u,g=Math.min(m/h,1),x=1-Math.pow(1-g,3),_=f*x;t.axis==="x"?this.pivot.rotation.x=_:t.axis==="y"?this.pivot.rotation.y=_:t.axis==="z"&&(this.pivot.rotation.z=_);const M=Math.sin(g*Math.PI)*Math.pow(1-g,.7),b=d*M;if(t.axis==="x"?this.cube.group.rotation.x=this.originalGroupRotation.x+b:t.axis==="y"?this.cube.group.rotation.y=this.originalGroupRotation.y+b:t.axis==="z"&&(this.cube.group.rotation.z=this.originalGroupRotation.z+b),g<1)requestAnimationFrame(p);else if(t.axis==="x"?this.pivot.rotation.x=f:t.axis==="y"?this.pivot.rotation.y=f:t.axis==="z"&&(this.pivot.rotation.z=f),this.pivot.updateMatrixWorld(!0),this.cube.group.rotation.copy(this.originalGroupRotation),this.cube.group.updateMatrixWorld(!0),this.finishMove(o),this.isRotating=!1,this.sound.playSnap(),this.isTracking&&this.tracker.recordMove(t.name),this.onMoveComplete&&this.onMoveComplete(t),e&&e(),this.queue.length>0){const R=this.queue.shift();this.executeMove(R.move,R.resolve)}};requestAnimationFrame(p)}finishMove(t){const n=(this.cube.size-1)/2,i=this.cube.cubieSize+this.cube.gap;for(const r of t)this.cube.group.attach(r),r.position.x=(Math.round(r.position.x/i+n)-n)*i,r.position.y=(Math.round(r.position.y/i+n)-n)*i,r.position.z=(Math.round(r.position.z/i+n)-n)*i,this.snapQuaternion(r),r.updateMatrixWorld(!0);this.cube.group.updateMatrixWorld(!0),this.cube.isRotating=!1,this.cube.applyFocusMode(this.cube.currentFocusMode)}snapQuaternion(t){const n=new re().makeRotationFromQuaternion(t.quaternion).elements,i=new A(n[0],n[1],n[2]),r=new A(n[4],n[5],n[6]),a=new A(n[8],n[9],n[10]),o=c=>{c.x=Math.round(c.x),c.y=Math.round(c.y),c.z=Math.round(c.z),c.normalize()};o(i),o(r),o(a);const l=new re().makeBasis(i,r,a);t.quaternion.setFromRotationMatrix(l)}parseNotation(t){const e=ds.parseToken(t,this.cube.size);return e.length>0?e[0]:null}generateScramble(t=20){if(this.cube.size===4){const r=["U","U'","U2","D","D'","D2","R","R'","R2","L","L'","L2","F","F'","F2","B","B'","B2","Rw","Rw'","Rw2","Lw","Lw'","Lw2","Uw","Uw'","Uw2","Dw","Dw'","Dw2","Fw","Fw'","Fw2","Bw","Bw'","Bw2"],a=[];let o="";for(let l=0;l<t;l++){let c=null,f="";do f=r[Math.floor(Math.random()*r.length)],c=this.parseNotation(f);while(!c||c.axis===o);o=c.axis,a.push(f)}return a.map(l=>this.parseNotation(l)).filter(Boolean)}const e=["U","U'","D","D'","R","R'","L","L'","F","F'","B","B'"],n=[];let i="";for(let r=0;r<t;r++){let a="",o=null;do a=e[Math.floor(Math.random()*e.length)],o=this.parseNotation(a);while(!o||o.axis===i);i=o.axis,n.push(o)}return n}}class Og{constructor(t,e,n,i,r){Y(this,"domElement");Y(this,"camera");Y(this,"cube");Y(this,"rotator");Y(this,"controls");Y(this,"raycaster");Y(this,"mouse");Y(this,"allowFaceRotation",!1);Y(this,"onTargetInteracted");Y(this,"isPointerDown",!1);Y(this,"startPointerPos",new Et);Y(this,"selectedCubie",null);Y(this,"hitNormal",null);Y(this,"dragThreshold",12);this.domElement=t,this.camera=e,this.cube=n,this.rotator=i,this.controls=r,this.raycaster=new gg,this.mouse=new Et,this.bindEvents()}bindEvents(){this.domElement.addEventListener("pointerdown",this.onPointerDown.bind(this),{capture:!0}),window.addEventListener("pointermove",this.onPointerMove.bind(this),{capture:!0}),window.addEventListener("pointerup",this.onPointerUp.bind(this),{capture:!0}),window.addEventListener("pointercancel",this.onPointerUp.bind(this),{capture:!0})}updateMousePos(t){const e=this.domElement.getBoundingClientRect();this.mouse.x=(t.clientX-e.left)/e.width*2-1,this.mouse.y=-((t.clientY-e.top)/e.height)*2+1,this.raycaster.setFromCamera(this.mouse,this.camera)}onPointerDown(t){if(this.rotator.isRotating){t.stopPropagation();return}if(this.updateMousePos(t),!this.allowFaceRotation){if(this.cube.targetIndicatorGroup.visible&&this.onTargetInteracted){const n=this.raycaster.intersectObjects(this.cube.targetIndicatorGroup.children,!0),i=this.raycaster.intersectObjects(this.cube.cubies,!1);let r=n.length>0;if(!r&&i.length>0){const a=i[0].object,o=this.cube.cubieSize+this.cube.gap,l=(this.cube.size-1)/2,c=Math.round(a.position.x/o+l),f=Math.round(a.position.y/o+l),h=Math.round(a.position.z/o+l);r=this.cube.activeTargets.some(u=>u.x===c&&u.y===f&&u.z===h)}if(r){this.onTargetInteracted(),this.controls.enabled=!1,t.stopPropagation(),t.stopImmediatePropagation();return}}this.controls.enabled=!0,this.isPointerDown=!1,this.selectedCubie=null;return}const e=this.raycaster.intersectObjects(this.cube.cubies,!1);if(e.length>0){const n=e[0];if(!n.face)return;this.selectedCubie=n.object;const i=new It().getNormalMatrix(this.selectedCubie.matrixWorld);this.hitNormal=n.face.normal.clone().applyMatrix3(i).normalize(),this.hitNormal.x=Math.round(this.hitNormal.x),this.hitNormal.y=Math.round(this.hitNormal.y),this.hitNormal.z=Math.round(this.hitNormal.z),this.startPointerPos.set(t.clientX,t.clientY),this.isPointerDown=!0,this.controls.enabled=!1,t.stopPropagation(),t.stopImmediatePropagation()}else this.cube.clearStickerHighlight(),this.controls.enabled=!0,this.isPointerDown=!1,this.selectedCubie=null}onPointerMove(t){if(this.updateMousePos(t),!this.allowFaceRotation){if(this.cube.targetIndicatorGroup.visible&&this.raycaster.intersectObjects(this.cube.targetIndicatorGroup.children,!0).length>0){this.domElement.style.cursor="pointer";return}this.domElement.style.cursor="grab";return}if(!this.isPointerDown){const r=this.raycaster.intersectObjects(this.cube.cubies,!1);if(r.length>0&&r[0].face){const a=r[0],o=a.face.materialIndex;this.cube.highlightSticker(a.object,o),this.domElement.style.cursor="pointer"}else this.cube.clearStickerHighlight(),this.domElement.style.cursor="grab";return}if(!this.selectedCubie||!this.hitNormal||(t.stopPropagation(),this.rotator.isRotating))return;const e=t.clientX-this.startPointerPos.x,n=t.clientY-this.startPointerPos.y;if(Math.hypot(e,n)>this.dragThreshold){this.cube.clearStickerHighlight();const r=new Et(e,n),a=this.determineAccurateMove(this.selectedCubie,this.hitNormal,r);a&&this.rotator.applyMove(a),this.resetPointerState()}}onPointerUp(t){this.isPointerDown&&t&&t.stopPropagation(),this.resetPointerState()}resetPointerState(){this.isPointerDown=!1,this.selectedCubie=null,this.hitNormal=null,this.cube.clearStickerHighlight(),this.controls.enabled=!0}determineAccurateMove(t,e,n){const i=this.cube.size,r=(i-1)/2,a=this.cube.cubieSize+this.cube.gap,o=y=>Math.max(0,Math.min(i-1,Math.round(y/a+r))),l={x:o(t.position.x),y:o(t.position.y),z:o(t.position.z)};let c,f;Math.abs(e.x)>.5?(c=new A(0,1,0),f=new A(0,0,1)):Math.abs(e.y)>.5?(c=new A(1,0,0),f=new A(0,0,1)):(c=new A(1,0,0),f=new A(0,1,0));const h=new A;t.getWorldPosition(h);const u=h.clone().project(this.camera),d=h.clone().add(c).project(this.camera),p=h.clone().add(f).project(this.camera),v=new Et(d.x-u.x,-(d.y-u.y)).normalize(),m=new Et(p.x-u.x,-(p.y-u.y)).normalize(),g=n.clone().normalize(),x=g.dot(v),_=g.dot(m);let M;Math.abs(x)>=Math.abs(_)?M=c.clone().multiplyScalar(Math.sign(x)):M=f.clone().multiplyScalar(Math.sign(_));const b=new A().crossVectors(e,M);let R,w;if(Math.abs(b.x)>.5)R="x",w=b.x>0?1:-1;else if(Math.abs(b.y)>.5)R="y",w=b.y>0?1:-1;else if(Math.abs(b.z)>.5)R="z",w=b.z>0?1:-1;else return null;const C=l[R],L=this.getWCANotation(R,C,w,i);return{axis:R,layerIndices:[C],direction:w,name:L}}getWCANotation(t,e,n,i){if(t==="x"){if(e===i-1)return n===-1?"R":"R'";if(e===0)return n===1?"L":"L'";if(i===4){if(e===2)return n===-1?"2R":"2R'";if(e===1)return n===1?"2L":"2L'"}else if(i===3&&e===1)return n===-1?"M'":"M"}else if(t==="y"){if(e===i-1)return n===-1?"U":"U'";if(e===0)return n===1?"D":"D'";if(i===4){if(e===2)return n===-1?"2U":"2U'";if(e===1)return n===1?"2D":"2D'"}else if(i===3&&e===1)return n===1?"E":"E'"}else if(t==="z"){if(e===i-1)return n===-1?"F":"F'";if(e===0)return n===1?"B":"B'";if(i===4){if(e===2)return n===-1?"2F":"2F'";if(e===1)return n===1?"2B":"2B'"}else if(i===3&&e===1)return n===-1?"S":"S'"}return`Move_${t}_${e}_${n}`}}var Mc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function yc(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Sc={exports:{}};(function(s,t){(function(n,i){s.exports=i()})(Mc,function(){return function(e){var n={};function i(r){if(n[r])return n[r].exports;var a=n[r]={i:r,l:!1,exports:{}};return e[r].call(a.exports,a,a.exports,i),a.l=!0,a.exports}return i.m=e,i.c=n,i.i=function(r){return r},i.d=function(r,a,o){i.o(r,a)||Object.defineProperty(r,a,{configurable:!1,enumerable:!0,get:o})},i.n=function(r){var a=r&&r.__esModule?function(){return r.default}:function(){return r};return i.d(a,"a",a),a},i.o=function(r,a){return Object.prototype.hasOwnProperty.call(r,a)},i.p="",i(i.s=33)}([function(e,n,i){var r=i(12),a=i.n(r),o=i(14),l=i(4);const c={f:"s",r:"mprime",u:"eprime",d:"e",l:"m",b:"sprime"},f=L=>{if(typeof L!="string")throw new TypeError("move must be a string");let y=L[0].toLowerCase();if(y==="f")return"front";if(y==="r")return"right";if(y==="u")return"up";if(y==="d")return"down";if(y==="l")return"left";if(y==="b")return"back"};n.a=f;const h=L=>{if(typeof L!="string")throw new TypeError("face must be a string");if(L=L.toLowerCase(),!["front","right","up","down","left","back"].includes(L))throw new Error(`${L} is not valid face`);return L[0]};n.f=h;const u=L=>(L=L.toLowerCase()[0],c[L]);n.g=u;const d=L=>{L=L.toLowerCase();for(let y of Object.keys(c)){let E=c[y];if(L===E)return y}},p=(L,y={})=>{let E=v(L);return y.upperCase&&(E=E.map(D=>D[0].toUpperCase()+D.slice(1))),y.orientation&&(E=_(E,y.orientation)),y.reverse&&(E=C(E)),typeof L=="string"?E.join(" "):E};n.d=p;const v=L=>(typeof L=="string"&&(L=L.split(" ")),L=L.filter(y=>y!==""),L.map(y=>{let E=y.toLowerCase().includes("prime"),D=y.includes("2");return y=y[0],D?y=y[0]+"2":E&&(y=y+"prime"),y}));n.h=v;const m=(L,y,E)=>{E=M(E),E=b(E,L);let D=new o.a(L),B=new o.a(y),V=R(E);w([D,B],V);let $=new l.a(a()([],D.normal(),B.normal())).getAxis(),W=l.a.getAngle(D.normal(),B.normal());if($==="x"&&W>0)return"down";if($==="x"&&W<0)return"up";if($==="y"&&W>0)return"right";if($==="y"&&W<0)return"left";if(W===0)return"front";if(W===Math.PI)return"back"};n.c=m;const g=(L,y,E)=>{E=M(E),E=b(E,L);let D=new o.a(L),B=R(E);w([D],B);let V=new o.a(y),{axis:$,angle:W}=l.a.getRotationFromNormals(D.normal(),V.normal());D.rotate($,W);let tt=B.map(j=>l.a.reverseRotation(j)).reverse();return w([D],tt),D.toString()};n.e=g;const x=(L,y,E)=>{const D=new o.a(L),B=new o.a(y),V=new o.a(E);let $=D.vector.getAxis(),[W,tt]=[B.vector.getAxis(),V.vector.getAxis()];if([W.toLowerCase(),tt.toLowerCase()].includes($.toLowerCase()))throw new Error(`moving ${D} from ${B} to ${V} is not possible.`);let j=h(L).toUpperCase(),ot=l.a.getAngle(B.normal(),V.normal());if(D.vector.getMagnitude()<0&&(ot*=-1),ot===0)return"";if(Math.abs(ot)===Math.PI)return`${j} ${j}`;if(ot<0)return`${j}`;if(ot>0)return`${j}Prime`};n.b=x;const _=(L,y)=>{y=M(y);let E=R(y);return E.reverse().map(D=>l.a.reverseRotation(D)),L.map(D=>{let B=D.toLowerCase().includes("prime"),V=D.includes("2"),$=D[0]===D[0].toLowerCase(),W=["m","e","s"].includes(D[0].toLowerCase());V&&(D=D.replace("2",""));let tt;if(W){let ot=f(d(D));tt=new o.a(ot)}else{let ot=f(D[0]);tt=new o.a(ot)}w([tt],E);let j;return W?j=u(tt.toString()):j=tt.toString()[0],$||(j=j.toUpperCase()),V&&(j=j+"2"),B&&!W&&(j+="prime"),j})};function M(L){let y={};return Object.keys(L).forEach(E=>{y[E.toLowerCase()]=L[E].toLowerCase()}),y}function b(L,y){let E=Object.keys(L);if(E.length<=1&&["front","back"].includes(E[0]))throw new Error(`Orientation object "${L}" is ambiguous. Please specify one of these faces: "up", "right", "down", "left"`);let D=L;return L={},E.forEach(B=>{["front","back"].includes(B)||(L[B]=D[B])}),L.front=y.toLowerCase(),L}function R(L){if(Object.keys(L)<=1)throw new Error(`Orientation object "${L}" is ambiguous. Please specify 2 faces.`);let y=Object.keys(L),E=y.map($=>new o.a(L[$])),D=y.map($=>new o.a($)),B=l.a.getRotationFromNormals(E[0].normal(),E[0].orientTo(D[0]).normal());E[1].rotate(B.axis,B.angle);let V=l.a.getRotationFromNormals(E[1].normal(),E[1].orientTo(D[1]).normal());if(Math.abs(V.angle)===Math.PI){let $=new o.a(y[0]).vector.getAxis();V.axis=$}return[B,V]}function w(L,y){for(let E of L)for(let D of y)E.rotate(D.axis,D.angle)}function C(L){const y=[];for(let E of L)E=E.includes("prime")?E[0]:E[0]+"prime",y.push(E);return typeof moves=="string"?y.join(" "):y}},function(e,n,i){i.d(n,"a",function(){return c});var r=i(6),a=i(2),o=i(0);const l="fffffffffrrrrrrrrruuuuuuuuudddddddddlllllllllbbbbbbbbb";class c{static Solved(){return new c(l)}static FromMoves(h){const u=c.Solved();return u.move(h),u}static Scrambled(){let h=c.Solved(),u=c.getRandomMoves(25);return h.move(u),h}static reverseMoves(h){return c.transformMoves(h,{reverse:!0})}static transformMoves(h,u={}){return i.i(o.d)(h,u)}static getRandomMoves(h=25){let u=[],d=["F","Fprime","R","Rprime","U","Uprime","D","Dprime","L","Lprime","B","Bprime"];for(;u.length<h;){for(let p=0;p<h-u.length;p++){let v=~~(Math.random()*d.length);u.push(d[v])}u=i.i(a.a)(u).split(" ")}return u.join(" ")}constructor(h){if(h.length!==9*6)throw new Error("Wrong number of colors provided");this._notationToRotation={f:{axis:"z",mag:-1},r:{axis:"x",mag:-1},u:{axis:"y",mag:-1},d:{axis:"y",mag:1},l:{axis:"x",mag:1},b:{axis:"z",mag:1},m:{axis:"x",mag:1},e:{axis:"y",mag:1},s:{axis:"z",mag:-1}},this._build(h)}getFace(h){if(typeof h!="string")throw new Error(`"face" must be a string (received: ${h})`);h=h.toLowerCase()[0];let u,d,p,v,m;if(h==="f")[u,d,p,v]=["Y","X",-1,1],m=this._cubies.filter(g=>g.getZ()===1);else if(h==="r")[u,d,p,v]=["Y","Z",-1,-1],m=this._cubies.filter(g=>g.getX()===1);else if(h==="u")[u,d,p,v]=["Z","X",1,1],m=this._cubies.filter(g=>g.getY()===1);else if(h==="d")[u,d,p,v]=["Z","X",-1,1],m=this._cubies.filter(g=>g.getY()===-1);else if(h==="l")[u,d,p,v]=["Y","Z",-1,1],m=this._cubies.filter(g=>g.getX()===-1);else if(h==="b")[u,d,p,v]=["Y","X",-1,-1],m=this._cubies.filter(g=>g.getZ()===-1);else if(["m","e","s"].includes(h))return this._getMiddleCubiesForMove(h);return m.sort((g,x)=>{let _=g[`get${u}`]()*p,M=g[`get${d}`]()*v,b=x[`get${u}`]()*p,R=x[`get${d}`]()*v;return _<b?-1:_>b?1:M<R?-1:1})}getCubie(h){return this._cubies.find(u=>{if(h.length!=u.faces().length)return!1;for(let d of h)if(!u.faces().includes(d))return!1;return!0})}corners(){return this._cubies.filter(h=>h.isCorner())}edges(){return this._cubies.filter(h=>h.isEdge())}middles(){return this._cubies.filter(h=>h.isMiddle())}move(h,u={}){typeof h=="string"&&(h=h.split(" ")),h=i.i(o.d)(h,u);for(let d of h){let p=d[0];if(!p)continue;let v=d.toLowerCase().includes("prime"),m=p===p.toLowerCase(),g=d.includes("2"),{axis:x,mag:_}=this._getRotationForFace(p),M=this.getFace(p);if(v&&(_*=-1),g&&(_*=2),m){let b=i.i(o.g)(p),R=this._getMiddleCubiesForMove(b);M=[...M,...R]}for(let b of M)b.rotate(x,_)}}isSolved(){return this.toString()===l}toString(){let h="",u=["front","right","up","down","left","back"];for(let d of u){let p=this.getFace(d);for(let v of p)h+=v.getColorOfFace(d)}return h}clone(){return new c(this.toString())}_build(h){this._cubies=[],this._populateCube();let u=this._parseColors(h);for(let d of Object.keys(u)){let p=u[d];this._colorFace(d,p)}}_populateCube(){for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){if(h===0&&u===0&&d===0)continue;let p=new r.a({position:[h,u,d]});this._cubies.push(p)}}_parseColors(h){let u={front:[],right:[],up:[],down:[],left:[],back:[]},d;for(let p=0;p<h.length;p++){let v=h[p];p<9?d="front":p<9*2?d="right":p<9*3?d="up":p<9*4?d="down":p<9*5?d="left":d="back",u[d].push(v)}return u}_colorFace(h,u){let d=this.getFace(h);for(let p=0;p<u.length;p++)d[p].colorFace(h,u[p])}_getRotationForFace(h){if(typeof h!="string")throw new Error(`"face" must be a string (received: ${h})`);return h=h.toLowerCase(),{axis:this._notationToRotation[h].axis,mag:this._notationToRotation[h].mag*Math.PI/2}}_getMiddleCubiesForMove(h){h=h[0].toLowerCase();let u;return h==="m"?u=["left","right"]:h==="e"?u=["up","down"]:h==="s"&&(u=["front","back"]),this._cubies.filter(d=>!d.hasFace(u[0])&&!d.hasFace(u[1]))}}},function(e,n,i){i.d(n,"a",function(){return l});var r=i(19),a=i.n(r);const o={F:"B",R:"L",U:"D"},l=c=>{typeof c=="string"&&(c=c.split(" "));const f={compare(h,u){return h[0]===u[0]},combine(h,u){const d=h.includes("2")?2:h.includes("prime")?-1:1,p=u.includes("2")?2:u.includes("prime")?-1:1;let v=d+p;if(v===4&&(v=0),v===-2&&(v=2),v===3&&(v=-1),v===0)return"";let m=v===2?"2":v===-1?"prime":"";return`${h[0]}${m}`},cancel(h){return h===""},ignore(h,u){return o[h[0]]===u[0]||o[u[0]]===h[0]}};return a()(c,f).join(" ")}},function(e,n,i){i.d(n,"a",function(){return o});var r=i(1),a=i(0);class o{constructor(c,f={}){this.cube=typeof c=="string"?new r.a(c):c,this.options=f,this.partition={},this.partitions=[],this.totalMoves=[],this._afterEachCallbacks=[]}move(c,f){typeof c=="string"&&(c=c.split(" ")),this.cube.move(c,f),c=i.i(a.d)(c,f);for(let h of c)this.totalMoves.push(h)}afterEach(c){this._afterEachCallbacks.push(c)}_triggerAfterEach(...c){this._afterEachCallbacks.forEach(f=>f(...c))}_solve(c={}){this.partition={},this.partition.cubies=c;let{corner:f,edge:h}=c;return this.partition.caseNumber=this._getCaseNumber({corner:f,edge:h}),this._solveCase(this.partition.caseNumber,{corner:f,edge:h}),this.partition.moves=this.totalMoves,this.totalMoves=[],this._overrideAfterEach||this._triggerAfterEach(this.partition,this.phase),this.partition}_solveCase(c,f={}){let{corner:h,edge:u}=f;this[`_solveCase${c}`]({corner:h,edge:u})}}},function(e,n,i){i.d(n,"a",function(){return m});var r=i(22),a=i.n(r),o=i(12),l=i.n(o),c=i(26),f=i.n(c),h=i(27),u=i.n(h),d=i(28),p=i.n(d);const v={x:f.a,y:u.a,z:p.a};class m{static FromString(x){return new m(x.split(" ").map(_=>parseInt(_)))}static areEqual(x,_){return x[0]===_[0]&&x[1]===_[1]&&x[2]===_[2]}static getAngle(x,_){let M=a()(x,_),b=l()([],x,_),R=new m(b).getMagnitude();return R?M*R:M}static getRotationFromNormals(x,_){let M=new m(l()([],x,_)).getAxis(),b=m.getAngle(x,_);if(!M){let R=["x","y","z"];R.splice(R.indexOf(new m(x).getAxis()),1),M=R[0]}return{axis:M,angle:b}}static reverseRotation(x){return x.angle*=-1,x}constructor(x){this.set(x)}toArray(){return this.vector}set(x){typeof x>"u"||(this.vector=x.map(_=>Math.round(_)))}setX(x){this.vector[0]=x}setY(x){this.vector[1]=x}setZ(x){this.vector[2]=x}getX(){return this.toArray()[0]}getY(){return this.toArray()[1]}getZ(){return this.toArray()[2]}isAxis(){let x=0;for(let _ of this.vector)_===0&&(x+=1);return x===2}getAxis(){if(this.isAxis()){if(this.vector[0]!==0)return"x";if(this.vector[1]!==0)return"y";if(this.vector[2]!==0)return"z"}}getMagnitude(){if(this.isAxis())return this[`get${this.getAxis().toUpperCase()}`]()}rotate(x,_){return x=x.toLowerCase(),this.set(v[x]([],this.vector,[0,0,0],_)),this}}},function(e,n,i){i.d(n,"a",function(){return a});var r=i(15);class a extends r.a{solve({corner:l,edge:c}){return this._solve({corner:l,edge:c})}}},function(e,n,i){i.d(n,"a",function(){return o});var r=i(4),a=i(14);class o{static FromFaces(c){let f=new r.a([0,0,0]),h={};for(let u of c){if(!u)continue;let d=new a.a(u),p=d.vector.getAxis().toUpperCase();f[`set${p}`](d.vector.getMagnitude()),h[u.toLowerCase()]=d.toString()[0].toLowerCase()}return new o({position:f.toArray(),colorMap:h})}constructor({position:c,colorMap:f={}}){this.position(c),this.colorMap={},Object.keys(f).forEach(h=>{let u=f[h];this.colorFace(h,u)})}clone(){return new o({position:this.position(),colorMap:this.colorMap})}position(c){if(typeof c>"u")return this.vector?this.vector.toArray():this.vector;this.vector=new r.a(c)}getX(){return this.vector.getX()}getY(){return this.vector.getY()}getZ(){return this.vector.getZ()}isCorner(){return Object.keys(this.colorMap).length===3}isEdge(){return Object.keys(this.colorMap).length===2}isMiddle(){return Object.keys(this.colorMap).length===1}colors(){return Object.keys(this.colorMap).map(c=>this.colorMap[c])}hasColor(c){c=c.toLowerCase();for(let f of Object.keys(this.colorMap))if(this.colorMap[f]===c)return!0;return!1}hasFace(c){return c=c.toLowerCase(),Object.keys(this.colorMap).includes(c)}colorFace(c,f){return c=c.toLowerCase(),f=f.toLowerCase(),this.colorMap[c]=f,this}getColorOfFace(c){return c=c.toLowerCase(),this.colorMap[c]}getFaceOfColor(c){return c=c.toLowerCase(),Object.keys(this.colorMap).find(f=>this.colorMap[f]===c)}faces(){return Object.keys(this.colorMap)}rotate(c,f){this.vector.rotate(c,f);let h={};for(let u of Object.keys(this.colorMap)){let d=this.colorMap[u],v=new a.a(u).rotate(c,f).normal().join(" "),m=a.a.FromNormal(v).toString().toLowerCase();h[m]=d}this.colorMap={},Object.keys(h).forEach(u=>this.colorFace(u,h[u]))}}},function(e,n,i){i.d(n,"a",function(){return f});var r=i(3),a=i(1),o=i(0);const l="u",c=h=>a.a.reverseMoves(h);class f extends r.a{constructor(...u){super(...u),this.phase="cross"}solve(){let u=this._getCrossEdges();for(let d of u){let p=this._solve({edge:d});this.partitions.push(p)}return this.partitions}isSolved(){let u=this._getCrossEdges();for(let d of u)if(!this.isEdgeSolved(d))return!1;return!0}isEdgeSolved(u){let d=u.colors().find(g=>g!=="u");const v=u.faces().find(g=>g!=="up")[0]===d;return u.getColorOfFace("up")==="u"&&v}_getCrossEdges(){return this.cube.edges().filter(u=>u.hasColor(l))}_getCaseNumber({edge:u}){if(u.getColorOfFace("up")===l)return 1;if(u.getColorOfFace("down")===l)return 2;if(u.faces().includes("up"))return 3;if(u.faces().includes("down"))return 4;let d=u.getFaceOfColor(l),p=u.getFaceOfColor(u.colors().find(m=>m!==l)),v=i.i(o.c)(d,p,{up:"up"});if(v==="right")return 5;if(v==="left")return 6}_solveCase1({edge:u}){if(this.isEdgeSolved(u))return;let d=u.faces().find(p=>p!=="up");this.move(`${d} ${d}`,{upperCase:!0}),this._solveCase2({edge:u})}_solveCase2({edge:u}){let d=this._case1And2Helper({edge:u},2);this.move(d,{upperCase:!0})}_solveCase3({edge:u}){let d=this._case3And4Helper({edge:u},3);this.move(d,{upperCase:!0}),this._solveCase5({edge:u})}_solveCase4({edge:u}){let d=i.i(o.b)("down",u.getFaceOfColor("u"),i.i(o.a)(u.getColorOfFace("down")));this.move(d,{upperCase:!0});let p=c(u.getFaceOfColor("u"));this.move(p,{upperCase:!0}),this._solveCase5({edge:u})}_solveCase5({edge:u}){let d=this._case5And6Helper({edge:u},5);this.move(d,{upperCase:!0})}_solveCase6({edge:u}){let d=this._case5And6Helper({edge:u},6);this.move(d,{upperCase:!0})}_case1And2Helper({edge:u},d){let p=d===1?"up":"down",v=u.faces().find(x=>x!==p),m=i.i(o.a)(u.getColorOfFace(v)),g=i.i(o.b)(p,v,m);if(d===2){let x=i.i(o.f)(m);g+=` ${x} ${x}`}return g}_case3And4Helper({edge:u},d){let p=u.faces().find(v=>!["up","down"].includes(v));return d===4&&(p=c(p)),p}_case5And6Helper({edge:u},d){let p=u.colors().find(_=>_!=="u"),v=u.getFaceOfColor(p),m=i.i(o.a)(p),g=i.i(o.b)("up",v,m),x=i.i(o.f)(v);return d===6&&(x=c(x)),`${c(g)} ${x} ${g}`}_getPartitionBefore({edge:u}){return{edge:u.clone()}}_getPartitionAfter({edge:u}){return{edge:u}}}},function(e,n,i){i.d(n,"a",function(){return u});var r=i(1),a=i(15),o=i(34),l=i(35),c=i(36),f=i(0);const h=d=>r.a.reverseMoves(d);class u extends a.a{constructor(...p){super(...p),this.subCaseOptions=Object.assign(this.options,{_overrideAfterEach:!0})}solve(){return this.partitions=[],this.getAllPairs().forEach(({corner:v,edge:m})=>{let g=this._solve({corner:v,edge:m});this.partitions.push(g)}),this.partitions}isSolved(){let p=this.getAllPairs();for(let v of p)if(!this.isPairSolved(v))return!1;return!0}getAllPairs(){let p=this.cube.corners().filter(g=>g.hasColor("u")),v=this.cube.edges().filter(g=>!g.hasColor("u")&&!g.hasColor("d")),m=[];for(let g of v){let x=p.find(_=>{let M=g.colors();return _.hasColor(M[0])&&_.hasColor(M[1])});m.push({edge:g,corner:x})}return m}_getCaseNumber({corner:p,edge:v}){if(p.faces().includes("down")){if(v.faces().includes("down"))return 1;if(!v.faces().includes("down")&&!v.faces().includes("up"))return 2}if(p.faces().includes("up")){if(v.faces().includes("down"))return 3;if(!v.faces().includes("down")&&!v.faces().includes("up"))return 4}throw new Error("Could not find a top level F2L case")}_solveCase1({corner:p,edge:v}){let g=new o.a(this.cube,this.subCaseOptions).solve({corner:p,edge:v});this.totalMoves=g.moves,this.partition.caseNumber=[this.partition.caseNumber,g.caseNumber]}_solveCase2({corner:p,edge:v}){let g=new l.a(this.cube,this.subCaseOptions).solve({corner:p,edge:v});this.totalMoves=g.moves,this.partition.caseNumber=[this.partition.caseNumber,g.caseNumber]}_solveCase3({corner:p,edge:v}){let g=new c.a(this.cube,this.subCaseOptions).solve({corner:p,edge:v});this.totalMoves=g.moves,this.partition.caseNumber=[this.partition.caseNumber,g.caseNumber]}_solveCase4({corner:p,edge:v}){if(this.isPairSolved({corner:p,edge:v}))return;let m;p.faces().includes(v.faces()[0])&&p.faces().includes(v.faces()[1])?m=new o.a(this.cube,this.subCaseOptions):m=new l.a(this.cube,this.subCaseOptions);let g=p.faces().filter(b=>b!=="up"),_=i.i(f.c)(g[0],g[1],{up:"down"})==="right"?g[1]:g[0];this.move(`${_} D ${h(_)}`,{upperCase:!0});let M=m.solve({corner:p,edge:v});this.partition.caseNumber=[this.partition.caseNumber,M.caseNumber],this.totalMoves=[...this.totalMoves,...M.moves]}}},function(e,n,i){i.d(n,"a",function(){return l}),i(1);var r=i(3),a=i(0);const o="00000000";class l extends r.a{constructor(...f){super(...f),this.phase="oll",this.algorithms={[o]:"",21000110:"F R U RPrime UPrime FPrime",21211010:"F R U RPrime UPrime FPrime F R U RPrime UPrime FPrime",10201020:"R U2 RPrime UPrime R U RPrime UPrime R UPrime RPrime","01112000":"F U R UPrime RPrime FPrime",11102120:"F U R UPrime RPrime U R UPrime RPrime FPrime",1121e4:"RPrime UPrime FPrime U F R",11102021:"FPrime LPrime UPrime L U LPrime UPrime L U F",10011110:"R L2 BPrime L BPrime LPrime B2 L BPrime L RPrime","00202121":"LPrime R2 B RPrime B R B2 RPrime B RPrime L","01111111":"F U R UPrime RPrime FPrime L F U FPrime UPrime LPrime",21212101:"F U R UPrime RPrime FPrime R B U BPrime UPrime RPrime",21211111:"F R U RPrime UPrime FPrime B U L UPrime LPrime BPrime",20201010:"R U2 R2 UPrime R2 UPrime R2 U2 R","01101110":"R B RPrime L U LPrime UPrime R BPrime RPrime",21002120:"LPrime BPrime L RPrime UPrime R U LPrime B L",21001100:"RPrime F R U RPrime UPrime FPrime U R","01000100":"R U RPrime UPrime MPrime U R UPrime rPrime","01010101":"M U R U RPrime UPrime M2 U R UPrime rPrime",10211021:"F R U RPrime UPrime R U RPrime UPrime FPrime B U L UPrime LPrime BPrime",11000120:"R U RPrime UPrime RPrime F R FPrime",10000020:"LPrime BPrime R B L BPrime RPrime B",20001e3:"B LPrime BPrime R B L BPrime RPrime","00112001":"RPrime UPrime RPrime F R FPrime U R",21112111:"R U2 RPrime RPrime F R FPrime U2 RPrime F R FPrime",10002101:"R U2 RPrime RPrime F R FPrime R U2 RPrime",21110101:"M U R U RPrime UPrime MPrime RPrime F R FPrime",11212010:"F LPrime U2 L U2 L F2 LPrime F","01110020":"R U RPrime U R UPrime RPrime UPrime RPrime F R FPrime",10012100:"RPrime UPrime R UPrime RPrime U R U R BPrime RPrime B",10112021:"RPrime UPrime R UPrime RPrime U FPrime U F R","01110121":"F U R UPrime RPrime FPrime F U FPrime UPrime FPrime L F LPrime","01112101":"F U R UPrime RPrime FPrime B U BPrime UPrime SPrime U B UPrime bPrime",21212e3:"lPrime U2 L U LPrime U l","01212020":"r U RPrime U R U2 rPrime","00202020":"R U RPrime U R U2 RPrime",10101e3:"RPrime UPrime R URprime RPrime U2 R","01001021":"RPrime U R U2 RPrime UPrime FPrime U F U R",10200101:"R UPrime RPrime U2 R U B UPrime BPrime UPrime RPrime",21102011:"r U RPrime U R UPrime RPrime U R U2 rPrime",21112010:"lPrime UPrime L UPrime LPrime U L UPrime LPrime U2 l",11100011:"r U2 RPrime UPrime R UPrime rPrime",11012e3:"F R UPrime RPrime UPrime R U RPrime FPrime",11001011:"lPrime UPrime L UPrime LPrime U2 l","01010000":"r U RPrime UPrime M U R UPrime RPrime","01002110":"R U RPrime UPrime BPrime RPrime F R FPrime B","01202120":"L FPrime LPrime UPrime L F LPrime FPrime U F",11001110:"RPrime F R U RPrime FPrime R F UPrime FPrime",102e5:"R2 D RPrime U2 R DPrime RPrime U2 RPrime",20112011:"RPrime U2 R2 U RPrime U R U2 BPrime RPrime B",10000121:"R U BPrime UPrime RPrime U R B RPrime",11000021:"RPrime UPrime F U R UPrime RPrime FPrime R","01100120":"L FPrime LPrime UPrime L U F UPrime LPrime",11112020:"RPrime F R2 FPrime U2 FPrime U2 F RPrime",20110100:"BPrime RPrime B LPrime BPrime R R BPrime RPrime B2 L",20100101:"B L BPrime R B L2 B L B2 RPrime","01101011":"FPrime UPrime F L FPrime LPrime U L F LPrime",21012020:"F U FPrime RPrime F R UPrime RPrime FPrime R"}}isSolved(){return this.getOllString()===o}solve(){return this._solve()}_getCaseNumber(){return this.getOllString()}_solveCase(f){let h=this.findPattern(f),u=this.getAlgorithm(h),d=this._getFrontFace(f,h);this.move(u,{orientation:{up:"down",front:d}})}getOllString(){let f=[];return this._getOllCubies().forEach(u=>{let d=this._getCubieOrientation(u);f.push(d)}),f.join("")}findPattern(f){typeof f>"u"&&(f=this.getOllString());for(let h=0;h<4;h++){if(typeof this.algorithms[f]=="string")return f;f=this._rotateOllStringLeft(f)}throw new Error(`No pattern found for oll string "${f}"`)}getAlgorithm(f){if(typeof f>"u"&&(f=this.getPattern(f)),typeof this.algorithms[f]>"u")throw new Error(`No algorithm found for pattern "${f}"`);return this.algorithms[f]}_getOllCubies(){return[["front","down","right"],["front","down"],["front","down","left"],["left","down"],["left","down","back"],["back","down"],["back","down","right"],["right","down"]].map(h=>this.cube.getCubie(h))}_getCubieOrientation(f){if(f.getColorOfFace("down")==="d")return 0;if(f.isEdge())return 1;let[h,u]=f.faces().filter(v=>v!=="down"),p=i.i(a.c)(h,u,{up:"down"})==="right"?u:h;return f.getColorOfFace(p)==="d"?1:2}_getFrontFace(f,h){let u=["front","left","back","right"];for(let d=0;d<4;d++){if(f===h)return u[d];f=this._rotateOllStringLeft(f)}throw new Error(`OLL string "${f}" does not resolve to the pattern "${h}"`)}_rotateOllStringLeft(f){return f.slice(2)+f.slice(0,2)}_getPartitionBefore(){return this.getOllString()}_getPartitionAfter(){return null}}},function(e,n,i){i.d(n,"a",function(){return l});var r=i(3),a=i(0);const o="0 0 0 0 0 0 0 0";class l extends r.a{constructor(...f){super(...f),this.phase="pll",this.algorithms={[o]:"","2 -1 1 -1 1 0 0 2":"R2 F2 RPrime BPrime R F2 RPrime B RPrime","-1 1 -1 2 2 0 0 1":"R BPrime R F2 RPrime B R F2 R2","1 -1 2 2 0 0 1 -1":"R UPrime R U R U R UPrime RPrime UPrime R2","-1 1 -1 1 0 0 2 2":"R2 U R U RPrime UPrime RPrime UPrime RPrime U RPrime","2 2 2 2 2 2 2 2":"M M U M M U2 M M U M M","0 1 1 1 1 0 2 2":"R U RPrime UPrime RPrime F R2 UPrime RPrime UPrime R U RPrime FPrime","1 0 2 0 1 0 0 0":"R U2 RPrime UPrime R U2 LPrime U RPrime UPrime L","0 2 2 0 1 1 1 1":"F R UPrime RPrime UPrime R U RPrime FPrime R U RPrime UPrime RPrime F R FPrime","1 -1 -1 2 -1 -1 1 0":"RPrime U2 R U2 RPrime F R U RPrime UPrime RPrime FPrime R2","0 1 -1 -1 2 -1 -1 1":"R UPrime RPrime UPrime R U R D RPrime UPrime R DPrime RPrime U2 RPrime","0 2 -1 -1 -1 -1 2 0":"RPrime U RPrime UPrime BPrime D BPrime DPrime B2 RPrime BPrime R B R","2 -1 -1 -1 -1 2 0 0":"RPrime UPrime FPrime R U RPrime UPrime RPrime F R2 UPrime RPrime UPrime R U RPrime U R","-1 2 2 2 -1 2 0 2":"L U LPrime B2 uPrime B UPrime BPrime U BPrime u B2","2 -1 2 0 2 -1 2 2":"RPrime UPrime R B2 u BPrime U B UPrime B uPrime B2","2 -1 1 1 0 1 1 -1":"R2 uPrime R UPrime R U RPrime u R2 B UPrime BPrime","1 0 1 1 -1 2 -1 1":"R2 u RPrime U RPrime UPrime R uPrime R2 FPrime U F","1 -1 -1 1 1 -1 -1 1":"U RPrime UPrime R UPrime R U R UPrime RPrime U R U R2 UPrime RPrime","0 1 0 0 0 1 0 2":"LPrime U2 L U LPrime U2 R UPrime L U RPrime","1 1 -1 -1 1 1 -1 -1":"R BPrime RPrime F R B RPrime FPrime R B RPrime F R BPrime RPrime FPrime","2 0 2 0 2 0 2 0":"R U RPrime U R U RPrime FPrime R U RPrime UPrime RPrime F R2 UPrime RPrime U2 R UPrime RPrime","0 2 0 2 0 2 0 2":"RPrime U R UPrime RPrime FPrime UPrime F R U RPrime F RPrime FPrime R UPrime R"}}solve(){return this._solve()}_getCaseNumber(){return this.getPllString()}_solveCase(f){let h=this.findPattern(f),u=this.getAlgorithm(h),d=this._getFrontFace(f,h);this.move(u,{orientation:{up:"down",front:d}});let p=this.cube.getCubie(["down","front"]),v="front",m=i.i(a.a)(p.getColorOfFace(v)),g=i.i(a.b)("down",v,m);this.move(g)}isSolved(){return this.cube.isSolved()}getPllString(){let f=[],h=this._getPllCubies(),u=["front","left","back","right"];for(let d=0;d<h.length;d++){let p=h[d],v=h[d+1],m=u[~~(d/2)],g=p.getColorOfFace(m);v||(v=h[0]);let x=v.getColorOfFace(m),_=i.i(a.a)(g),M=i.i(a.a)(x),b=i.i(a.c)(_,M,{up:"down"});b==="front"&&(b=0),b==="right"&&(b=1),b==="left"&&(b=-1),b==="back"&&(b=2),f.push(b)}return f.join(" ")}findPattern(f){let h=f;typeof f>"u"&&(f=this.getPllString());for(let u=0;u<4;u++){if(typeof this.algorithms[f]=="string")return f;f=this._rotatePllStringLeft(f)}throw new Error(`No pattern found for pll string "${h}"`)}getAlgorithm(f){if(typeof f>"u"&&(f=this.findPattern(f)),typeof this.algorithms[f]>"u")throw new Error(`No algorithm found for pattern "${f}"`);return this.algorithms[f]}_getPllCubies(){return[["front","down","right"],["front","down"],["front","down","left"],["left","down"],["left","down","back"],["back","down"],["back","down","right"],["right","down"]].map(h=>this.cube.getCubie(h))}_getCubiePermutation(f){let h=f.faces().find(v=>v!=="down"),u=i.i(a.a)(f.getColorOfFace(h)),d=i.i(a.b)("down",h,u);d=d.toLowerCase();let p;return d===""?p=0:d.includes("prime")?p=1:d.split(" ").length>1?p=2:p=-1,p}_rotatePllStringLeft(f){let h=f.split(" ").map(u=>parseInt(u));return[...h.slice(2),...h.slice(0,2)].join(" ")}_getFrontFace(f,h){let u=["front","left","back","right"];for(let d=0;d<4;d++){if(f===h)return u[d];f=this._rotatePllStringLeft(f)}throw new Error(`OLL string "${f}" does not resolve to the pattern "${h}"`)}}},function(e,n,i){e.exports=function(){return/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-PRZcf-nqry=><]/g}},function(e,n){e.exports=i;function i(r,a,o){var l=a[0],c=a[1],f=a[2],h=o[0],u=o[1],d=o[2];return r[0]=c*d-f*u,r[1]=f*h-l*d,r[2]=l*u-c*h,r}},function(e,n){var i=e.exports={},r,a;function o(){throw new Error("setTimeout has not been defined")}function l(){throw new Error("clearTimeout has not been defined")}(function(){try{typeof setTimeout=="function"?r=setTimeout:r=o}catch{r=o}try{typeof clearTimeout=="function"?a=clearTimeout:a=l}catch{a=l}})();function c(_){if(r===setTimeout)return setTimeout(_,0);if((r===o||!r)&&setTimeout)return r=setTimeout,setTimeout(_,0);try{return r(_,0)}catch{try{return r.call(null,_,0)}catch{return r.call(this,_,0)}}}function f(_){if(a===clearTimeout)return clearTimeout(_);if((a===l||!a)&&clearTimeout)return a=clearTimeout,clearTimeout(_);try{return a(_)}catch{try{return a.call(null,_)}catch{return a.call(this,_)}}}var h=[],u=!1,d,p=-1;function v(){!u||!d||(u=!1,d.length?h=d.concat(h):p=-1,h.length&&m())}function m(){if(!u){var _=c(v);u=!0;for(var M=h.length;M;){for(d=h,h=[];++p<M;)d&&d[p].run();p=-1,M=h.length}d=null,u=!1,f(_)}}i.nextTick=function(_){var M=new Array(arguments.length-1);if(arguments.length>1)for(var b=1;b<arguments.length;b++)M[b-1]=arguments[b];h.push(new g(_,M)),h.length===1&&!u&&c(m)};function g(_,M){this.fun=_,this.array=M}g.prototype.run=function(){this.fun.apply(null,this.array)},i.title="browser",i.browser=!0,i.env={},i.argv=[],i.version="",i.versions={};function x(){}i.on=x,i.addListener=x,i.once=x,i.off=x,i.removeListener=x,i.removeAllListeners=x,i.emit=x,i.prependListener=x,i.prependOnceListener=x,i.listeners=function(_){return[]},i.binding=function(_){throw new Error("process.binding is not supported")},i.cwd=function(){return"/"},i.chdir=function(_){throw new Error("process.chdir is not supported")},i.umask=function(){return 0}},function(e,n,i){i.d(n,"a",function(){return o});var r=i(4);const a={front:"0 0 1",right:"1 0 0",up:"0 1 0",down:"0 -1 0",left:"-1 0 0",back:"0 0 -1"};class o{static FromNormal(c){return typeof c=="string"&&(c=r.a.FromString(c).toArray()),new o(o.getFace(c))}static getNormal(c){return r.a.FromString(a[c]).toArray()}static getFace(c){typeof c=="string"&&(c=r.a.FromString(c).toArray());for(let f of Object.keys(a))if(c.join(" ")===a[f])return f}constructor(c){if(typeof c!="string")throw new Error(`"face" must be a string (received: ${c})`);c=c.toLowerCase(),this.vector=r.a.FromString(a[c])}normal(){return this.vector.toArray()}toString(){return o.getFace(this.normal())}orientTo(c){typeof c=="string"&&(c=new o(c));let{axis:f,angle:h}=r.a.getRotationFromNormals(this.normal(),c.normal());return this.vector.rotate(f,h),this}rotate(c,f){return this.vector.rotate(c,f),this}}o.FRONT=new o("FRONT"),o.RIGHT=new o("RIGHT"),o.UP=new o("UP"),o.DOWN=new o("DOWN"),o.LEFT=new o("LEFT"),o.BACK=new o("BACK")},function(e,n,i){i.d(n,"a",function(){return c});var r=i(3),a=i(1),o=i(0);const l=f=>a.a.reverseMoves(f);class c extends r.a{constructor(...h){super(...h),this.phase="f2l"}colorsMatch({corner:h,edge:u}){let d=u.colors();return!!(h.colors().includes(d[0])&&h.colors().includes(d[1]))}isPairSolved({corner:h,edge:u}){if(!this.isPairMatched({corner:h,edge:u})||h.getFaceOfColor("u")!=="up")return!1;for(let d of u.colors())if(u.getFaceOfColor(d)!==i.i(o.a)(d))return!1;return!0}isPairMatched({corner:h,edge:u}){if(!this.colorsMatch({corner:h,edge:u}))return!1;for(let d of u.colors())if(h.getFaceOfColor(d)!==u.getFaceOfColor(d))return!1;return!0}isPairSeparated({corner:h,edge:u}){if(!this.colorsMatch({corner:h,edge:u})||["up","down"].includes(h.getFaceOfColor("u"))||!u.faces().includes("down"))return!1;let d=h.colors().find(v=>v!=="u"&&h.getFaceOfColor(v)!=="down");return u.getFaceOfColor(d)!=="down"?!1:i.i(o.c)(h.getFaceOfColor(d),u.getFaceOfColor(h.getColorOfFace("down")),{up:"up"})==="back"}solveMatchedPair({corner:h,edge:u}){if(!this.isPairMatched({corner:h,edge:u}))throw new Error("Pair is not matched");let d=u.colors().find(R=>u.getFaceOfColor(R)!=="down"),p=i.i(o.c)(u.getFaceOfColor(d),h.getFaceOfColor("u"),{up:"down"})==="left",v=i.i(o.a)(d),m=h.getFaceOfColor(d),g=i.i(o.e)(v,p?"left":"right",{up:"down"}),x=i.i(o.b)("down",m,g),_=p?v:l(v),b=[x,_,p?"DPrime":"D",l(_)].join(" ");return this.move(b,{upperCase:!0}),b}solveSeparatedPair({corner:h,edge:u}){if(!this.isPairSeparated({corner:h,edge:u}))throw new Error("Pair is not separated");let d=u.colors().find(b=>u.getFaceOfColor(b)!=="down"),p=i.i(o.c)(h.getFaceOfColor("u"),u.getFaceOfColor(d),{up:"down"}).toUpperCase()==="LEFT",v=h.getFaceOfColor("u"),m=i.i(o.a)(d),g=i.i(o.b)("down",v,m),x=i.i(o.f)(m);x=p?l(x):x;let M=[g,x,p?"DPrime":"D",l(x)].join(" ");return this.move(M,{upperCase:!0}),M}_getPartitionBefore({corner:h,edge:u}){return{corner:h.clone(),edge:u.clone()}}_getPartitionAfter({corner:h,edge:u}){return{corner:h,edge:u}}}},function(e,n,i){i.d(n,"a",function(){return u});var r=i(1),a=i(7),o=i(8),l=i(9),c=i(10),f=i(0),h=i(2);class u{constructor(p,v){if(p instanceof r.a)this.cube=p;else if(typeof p=="string")p.split(" ").length>1||p.length<=6?(this.cube=r.a.Solved(),this.cube.move(p)):this.cube=new r.a(p);else throw new Error('"cubeState" is not a valid cubeState. Please provide a list of scramble moves or a string representing a cube state');this.options=v,this.phases=["cross","f2l","oll","pll"],this.progress={},this.phases.forEach(g=>this.progress[g]=[]);const m=(g,x)=>{this._updateProgress(g,x)};this.currentPhase=null,this.currentSolver=null,this.crossSolver=new a.a(this.cube,this.options),this.f2lSolver=new o.a(this.cube,this.options),this.ollSolver=new l.a(this.cube,this.options),this.pllSolver=new c.a(this.cube,this.options),this.afterEach("all",m)}afterEach(p,v){if(typeof p=="function"?(v=p,p="all"):typeof p=="string"&&(p==="all"?p=this.phases.slice():p=[p]),typeof v!="function")throw new Error('"afterEach" callback is not a function.');for(let m of p)if(!this.phases.includes(m))throw new Error(`Phase "${m}" isn't recognized. Please specify "cross", "f2l", "oll", "pll", or "all".`);for(let m of p)this[`${m}Solver`].afterEach(v)}solve(){this.currentPhase="cross",this.currentSolver=this.crossSolver,this.crossSolver.solve(),this.currentPhase="f2l",this.currentSolver=this.f2lSolver,this.f2lSolver.solve(),this.currentPhase="oll",this.currentSolver=this.ollSolver,this.ollSolver.solve(),this.currentPhase="pll",this.currentSolver=this.pllSolver,this.pllSolver.solve()}getMoves(){let p=[];return Object.keys(this.progress).forEach(v=>{this.progress[v].forEach(g=>p.push(...g.moves))}),p=i.i(f.h)(p),p.join(" ")}getPartitions(){let p={};return Object.keys(this.progress).forEach(m=>{let g=this.progress[m];if(g.length===1)p[m]=i.i(h.a)(g[0].moves);else{let x=[];this.progress[m].forEach(_=>{x.push(i.i(h.a)(_.moves))}),p[m]=x}}),p}isCrossEdgeSolved(p){return this.crossSolver.isEdgeSolved(p)}isF2LPairSolved({corner:p,edge:v}){return this.f2lSolver.isPairSolved({corner:p,edge:v})}isOLLSolved(){return this.ollSolver.isSolved()}isPLLSolved(){return this.pllSolver.isSolved()}_updateProgress(p,v){this.progress[v].push(p)}}},function(e,n,i){(function(r){function a(){var o={modifiers:{reset:[0,0],bold:[1,22],dim:[2,22],italic:[3,23],underline:[4,24],inverse:[7,27],hidden:[8,28],strikethrough:[9,29]},colors:{black:[30,39],red:[31,39],green:[32,39],yellow:[33,39],blue:[34,39],magenta:[35,39],cyan:[36,39],white:[37,39],gray:[90,39]},bgColors:{bgBlack:[40,49],bgRed:[41,49],bgGreen:[42,49],bgYellow:[43,49],bgBlue:[44,49],bgMagenta:[45,49],bgCyan:[46,49],bgWhite:[47,49]}};return o.colors.grey=o.colors.gray,Object.keys(o).forEach(function(l){var c=o[l];Object.keys(c).forEach(function(f){var h=c[f];o[f]=c[f]={open:"\x1B["+h[0]+"m",close:"\x1B["+h[1]+"m"}}),Object.defineProperty(o,l,{value:c,enumerable:!1})}),o}Object.defineProperty(r,"exports",{enumerable:!0,get:a})}).call(n,i(32)(e))},function(e,n,i){let r,a;const o={cancel(){return!1},ignore(){return!1}};class l{constructor(h,u){this.options=Object.assign({},o,u),this.options.DEBUG&&(r=i(20),a=u.DEBUG),this.input=h.slice(),this.output=[]}run(){if(this.input.length<=1)return this.input;this.temp=[this.input.shift()];let h,u,d;for(;this.temp.length>0;){c(()=>{console.log(r.bold("========= START =========")),this._logInfo(),console.log()});let p,v;if(this.temp.length===1){for(p=0,v=this.input[p];p<this.input.length&&this.options.ignore(this.temp[0],v);)v=this.input[++p];p<this.input.length&&this.temp.push(v)}if(c(()=>d=this.temp.slice()),this.temp.length===0){c(()=>{console.log(r.green("breaking")),console.log(r.bold("========= END =========")),console.log()});break}if(this.temp.length===1){this.output.push(this.temp.pop()),this.populateTempForward(),c(()=>{console.log(r.green("continuing")),this._logInfo(),console.log(r.bold("========= END =========")),console.log()});continue}if(this.options.compare(this.temp[0],this.temp[1])){p!==void 0&&this.input.splice(p,1);const m=this.options.combine(this.temp[0],this.temp[1]);c(()=>{h="Combining:",u=m}),this.temp=this.options.cancel(m)?[]:[m],this.populateTempBackward(),this.temp.length===0&&this.populateTempForward()}else this.output.push(this.temp.shift()),p!==void 0&&(p>0?this.temp=this.input.splice(0,1):this.input.splice(p,1)),c(()=>h="Skipping:");c(()=>{console.log(r.green(h),d),console.log(r.green("value:"),u),console.log(),this._logInfo(),console.log(r.bold("========= END =========")),console.log(),h=null,u=null,d=null})}return c(()=>{console.log(r.bold.green("========= FINAL =========")),this._logInfo(),console.log(r.bold.green("========= FINAL =========")),console.log()}),this.output}populateTempBackward(){this.output.length>0&&this.temp.unshift(this.output.pop())}populateTempForward(){this.input.length>0&&this.temp.push(this.input.shift())}_logInfo(){console.log(r.bold("output"),this.output),console.log(r.bold("temp"),this.temp),console.log(r.bold("input"),this.input)}}e.exports=l;function c(f){a&&f&&f()}},function(e,n,i){const r=i(18);e.exports=(o,l={})=>(a(o,l),new r(o,l).run());function a(o,l){if(!o)throw new Error("Why are you even importing this.");if(!l.compare)throw new Error("options.compare callback must be present");if(!l.combine)throw new Error("options.combine callback must be present")}},function(e,n,i){(function(r){var a=i(21),o=i(17),l=i(30),c=i(29),f=i(31),h=Object.defineProperties,u=r.platform==="win32"&&!/^xterm/i.test(r.env.TERM);function d(_){this.enabled=!_||_.enabled===void 0?f:_.enabled}u&&(o.blue.open="\x1B[94m");var p=function(){var _={};return Object.keys(o).forEach(function(M){o[M].closeRe=new RegExp(a(o[M].close),"g"),_[M]={get:function(){return m.call(this,this._styles.concat(M))}}}),_}(),v=h(function(){},p);function m(_){var M=function(){return g.apply(M,arguments)};return M._styles=_,M.enabled=this.enabled,M.__proto__=v,M}function g(){var _=arguments,M=_.length,b=M!==0&&String(arguments[0]);if(M>1)for(var R=1;R<M;R++)b+=" "+_[R];if(!this.enabled||!b)return b;var w=this._styles,C=w.length,L=o.dim.open;for(u&&(w.indexOf("gray")!==-1||w.indexOf("grey")!==-1)&&(o.dim.open="");C--;){var y=o[w[C]];b=y.open+b.replace(y.closeRe,y.open)+y.close}return o.dim.open=L,b}function x(){var _={};return Object.keys(p).forEach(function(M){_[M]={get:function(){return m.call(this,[M])}}}),_}h(d.prototype,x()),e.exports=new d,e.exports.styles=o,e.exports.hasColor=c,e.exports.stripColor=l,e.exports.supportsColor=f}).call(n,i(13))},function(e,n,i){var r=/[|\\{}()[\]^$+*?.]/g;e.exports=function(a){if(typeof a!="string")throw new TypeError("Expected a string");return a.replace(r,"\\$&")}},function(e,n,i){e.exports=l;var r=i(24),a=i(25),o=i(23);function l(c,f){var h=r(c[0],c[1],c[2]),u=r(f[0],f[1],f[2]);a(h,h),a(u,u);var d=o(h,u);return d>1?0:Math.acos(d)}},function(e,n){e.exports=i;function i(r,a){return r[0]*a[0]+r[1]*a[1]+r[2]*a[2]}},function(e,n){e.exports=i;function i(r,a,o){var l=new Float32Array(3);return l[0]=r,l[1]=a,l[2]=o,l}},function(e,n){e.exports=i;function i(r,a){var o=a[0],l=a[1],c=a[2],f=o*o+l*l+c*c;return f>0&&(f=1/Math.sqrt(f),r[0]=a[0]*f,r[1]=a[1]*f,r[2]=a[2]*f),r}},function(e,n){e.exports=i;function i(r,a,o,l){var c=o[1],f=o[2],h=a[1]-c,u=a[2]-f,d=Math.sin(l),p=Math.cos(l);return r[0]=a[0],r[1]=c+h*p-u*d,r[2]=f+h*d+u*p,r}},function(e,n){e.exports=i;function i(r,a,o,l){var c=o[0],f=o[2],h=a[0]-c,u=a[2]-f,d=Math.sin(l),p=Math.cos(l);return r[0]=c+u*d+h*p,r[1]=a[1],r[2]=f+u*p-h*d,r}},function(e,n){e.exports=i;function i(r,a,o,l){var c=o[0],f=o[1],h=a[0]-c,u=a[1]-f,d=Math.sin(l),p=Math.cos(l);return r[0]=c+h*p-u*d,r[1]=f+h*d+u*p,r[2]=a[2],r}},function(e,n,i){var r=i(11),a=new RegExp(r().source);e.exports=a.test.bind(a)},function(e,n,i){var r=i(11)();e.exports=function(a){return typeof a=="string"?a.replace(r,""):a}},function(e,n,i){(function(r){var a=r.argv,o=a.indexOf("--"),l=function(c){c="--"+c;var f=a.indexOf(c);return f!==-1&&(o!==-1?f<o:!0)};e.exports=function(){return"FORCE_COLOR"in r.env?!0:l("no-color")||l("no-colors")||l("color=false")?!1:l("color")||l("colors")||l("color=true")||l("color=always")?!0:r.stdout&&!r.stdout.isTTY?!1:r.platform==="win32"||"COLORTERM"in r.env?!0:r.env.TERM==="dumb"?!1:!!/^screen|^xterm|^vt100|color|ansi|cygwin|linux/i.test(r.env.TERM)}()}).call(n,i(13))},function(e,n){e.exports=function(i){return i.webpackPolyfill||(i.deprecate=function(){},i.paths=[],i.children||(i.children=[]),Object.defineProperty(i,"loaded",{enumerable:!0,get:function(){return i.l}}),Object.defineProperty(i,"id",{enumerable:!0,get:function(){return i.i}}),i.webpackPolyfill=1),i}},function(e,n,i){Object.defineProperty(n,"__esModule",{value:!0});var r=i(16),a=i(2);i.d(n,"Solver",function(){return r.a});var o=i(6);i.d(n,"Cubie",function(){return o.a});var l=i(1);i.d(n,"RubiksCube",function(){return l.a});var c=i(7);i.d(n,"CrossSolver",function(){return c.a});var f=i(8);i.d(n,"F2LSolver",function(){return f.a});var h=i(9);i.d(n,"OLLSolver",function(){return h.a});var u=i(10);i.d(n,"PLLSolver",function(){return u.a}),i.d(n,"algorithmShortener",function(){return a.a}),n.default=(d,p={})=>{let v=new r.a(d,p);return v.solve(),p.partitioned?v.getPartitions():i.i(a.a)(v.getMoves())}},function(e,n,i){i.d(n,"a",function(){return c});var r=i(1),a=i(5),o=i(0);const l=f=>r.a.reverseMoves(f);class c extends a.a{_getCaseNumber({corner:h,edge:u}){if(this.isPairMatched({corner:h,edge:u}))return 1;if(this.isPairSeparated({corner:h,edge:u}))return 2;let d;u.faces().forEach(m=>{h.faces().includes(m)&&m!=="down"&&(d=m)});let p=h.colors().find(m=>m!=="u"&&m!==h.getColorOfFace("down")),v=u.colors().find(m=>u.getFaceOfColor(m)!=="down");return h.getFaceOfColor("u")==="down"?d?h.getColorOfFace(d)===u.getColorOfFace(d)?3:4:5:p===v?d?6:7:d?d===h.getFaceOfColor("u")?8:9:10}_solveCase1({corner:h,edge:u}){return this.solveMatchedPair({corner:h,edge:u})}_solveCase2({corner:h,edge:u}){return this.solveSeparatedPair({corner:h,edge:u})}_solveCase3({corner:h,edge:u}){let d=u.faces().find(R=>R!=="down"),p=i.i(o.a)(u.getColorOfFace("down")),v=i.i(o.e)(p,"back",{up:"down"}),m=h.getFaceOfColor(u.getColorOfFace("down")),g=i.i(o.e)(d,m,{up:"down"})==="left",x=i.i(o.b)("down",d,v),_=i.i(o.a)(u.getColorOfFace(d)),M=g?"D":"DPrime";_=g?_:l(_);let b=`${x} ${_} ${_} D D `;b+=`${_} ${M} ${l(_)} ${M} ${_} ${_}`,this.move(b,{upperCase:!0})}_solveCase4({corner:h,edge:u}){let d=u.faces().find(_=>_!=="down"),p=i.i(o.a)(u.getColorOfFace(d)),v=h.faces().find(_=>!u.faces().includes(_)),m=i.i(o.e)(v,d,{up:"down"})==="left",g=i.i(o.b)("down",d,p),x=i.i(o.f)(p);x=m?l(x):x,this.move(`${g} ${x} D D ${l(x)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:u})}_solveCase5({corner:h,edge:u}){let d=u.colors().find(w=>u.getFaceOfColor(w)!=="down"),p=u.colors().find(w=>u.getFaceOfColor(w)==="down"),v=i.i(o.e)(i.i(o.a)(d),i.i(o.a)(p),{up:"down"})==="right",m=u.getFaceOfColor(d),g=i.i(o.a)(d),x=i.i(o.b)("down",m,g);this.move(x,{upperCase:!0});let _=h.getFaceOfColor(d),M=g,b=i.i(o.b)("down",_,M),R=v?l(g):g;this.move(`${R} ${b} ${l(R)}`,{upperCase:!0}),this.solveMatchedPair({corner:h,edge:u})}_solveCase6({corner:h,edge:u}){let d=u.colors().find(M=>u.getFaceOfColor(M)!=="down"),p=u.getFaceOfColor(d),v=i.i(o.a)(u.getColorOfFace("down")),m=i.i(o.c)(p,h.getFaceOfColor(d),{up:"down"})==="left",g=i.i(o.b)("down",p,v),x=m?v:l(v),_=m?"DPrime":"D";this.move(`${g} ${x} ${_} ${l(x)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:u})}_solveCase7({corner:h,edge:u}){let d=u.colors().find(R=>u.getFaceOfColor(R)!=="down"),p=h.getFaceOfColor("u"),v=i.i(o.a)(d),m=i.i(o.c)(h.getFaceOfColor(d),h.getFaceOfColor("u"),{up:"down"})==="left",g=i.i(o.b)("down",p,v);this.move(g,{upperCase:!0});let x=u.getFaceOfColor(d),_=h.getFaceOfColor(d),M=m?h.getFaceOfColor("u"):l(h.getFaceOfColor("u")),b=i.i(o.b)("down",x,_);this.move(`${M} ${b} ${l(M)}`,{upperCase:!0}),this.solveMatchedPair({corner:h,edge:u})}_solveCase8({corner:h,edge:u}){let d=u.colors().find(b=>u.getFaceOfColor(b)!=="down"),p=u.colors().find(b=>u.getFaceOfColor(b)==="down"),v=h.getFaceOfColor(p),m=i.i(o.a)(d),g=i.i(o.c)(v,h.getFaceOfColor("u"),{up:"down"})==="left",x=i.i(o.b)("down",v,m),_=g?l(m):m,M=g?"D":"DPrime";this.move(`${x} ${_} ${M} ${l(_)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:u})}_solveCase9({corner:h,edge:u}){let d=u.colors().find(_=>u.getFaceOfColor(_)==="down"),p=h.getFaceOfColor("u"),v=i.i(o.a)(d),m=i.i(o.c)(h.getFaceOfColor(d),p,{up:"down"})==="left",g=i.i(o.b)("down",p,v),x=m?v:l(v);this.move(`${g} ${x} D D ${l(x)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:u})}_solveCase10({corner:h,edge:u}){let d=u.colors().find(w=>u.getFaceOfColor(w)!=="down"),p=u.colors().find(w=>u.getFaceOfColor(w)==="down"),v=h.getFaceOfColor("u"),m=i.i(o.a)(p),g=i.i(o.c)(h.getFaceOfColor(p),h.getFaceOfColor("u"),{up:"down"})==="left",x=i.i(o.b)("down",v,m);this.move(x,{upperCase:!0});let _=u.getFaceOfColor(d),M=i.i(o.a)(d),b=g?m:l(m),R=i.i(o.b)("down",_,M);this.move(`${b} ${R} ${l(b)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:u})}}},function(e,n,i){i.d(n,"a",function(){return c});var r=i(1),a=i(5),o=i(0);const l=f=>r.a.reverseMoves(f);class c extends a.a{_getCaseNumber({corner:h,edge:u}){let d=h.faces().filter(R=>R!=="down"),p=u.faces(),v=i.i(o.c)(d[0],d[1],{up:"down"}),m=i.i(o.c)(p[0],p[1],{up:"down"}),g=v==="right"?d[1]:d[0],x=m==="right"?p[1]:p[0];if(h.getFaceOfColor("u")==="down")return h.getColorOfFace(g)===u.getColorOfFace(x)?1:2;let _=h.colors().find(R=>R!=="u"&&R!==h.getColorOfFace("down")),b=i.i(o.c)(h.getFaceOfColor(_),h.getFaceOfColor("u"),{up:"down"})==="left"?u.getColorOfFace(x):u.colors().find(R=>u.getFaceOfColor(R)!==x);return _===b?3:4}_solveCase1({corner:h,edge:u}){let d=u.colors()[0],p=h.getFaceOfColor(d),v=u.getFaceOfColor(d),m=i.i(o.b)("down",p,v);this.move(m,{upperCase:!0});let[g,x]=u.faces(),M=i.i(o.c)(g,x,{up:"down"})==="right"?x:g;this.move(`${M} DPrime ${l(M)}`,{upperCase:!0}),this.solveMatchedPair({corner:h,edge:u})}_solveCase2({corner:h,edge:u}){let d=h.getFaceOfColor(u.colors()[0]),p=u.getFaceOfColor(u.colors()[1]),v=i.i(o.b)("down",d,p);this.move(v,{upperCase:!0});let m=i.i(o.c)(u.faces()[0],u.faces()[1],{up:"down"}),g=u.faces()[m==="right"?1:0];this.move(`${g} D ${l(g)} DPrime`,{upperCase:!0}),this.move(`${g} D ${l(g)}`,{upperCase:!0}),this.solveSeparatedPair({corner:h,edge:u})}_solveCase3({corner:h,edge:u}){this._case3And4Helper({corner:h,edge:u},3)}_solveCase4({corner:h,edge:u}){this._case3And4Helper({corner:h,edge:u},4)}_case3And4Helper({corner:h,edge:u},d){let p=h.getColorOfFace("down"),v=h.colors().find(C=>![p,"u"].includes(C)),m=d===3?v:p,g=i.i(o.c)(h.getFaceOfColor(v),h.getFaceOfColor("u"),{up:"down"})==="left",x=h.getFaceOfColor("u"),_=u.getFaceOfColor(m),M=i.i(o.b)("down",x,_),b=g?_:l(_),R=g?"DPrime":"D";R=d===4?l(R):R,this.move(`${M} ${b} ${R} ${l(b)}`,{upperCase:!0}),this[`solve${d===3?"Matched":"Separated"}Pair`]({corner:h,edge:u})}}},function(e,n,i){i.d(n,"a",function(){return c});var r=i(1),a=i(5),o=i(0);const l=f=>r.a.reverseMoves(f);class c extends a.a{_getCaseNumber({corner:h,edge:u}){return h.getColorOfFace("up")==="u"?1:2}_solveCase1({corner:h,edge:u}){let d=h.faces().filter(C=>C!=="up"),p=i.i(o.c)(d[0],d[1],{up:"down"}),[v,m]=p==="right"?d:d.reverse(),g=u.faces().find(C=>C!=="down"),x=u.getColorOfFace(g),_=i.i(o.e)(h.getFaceOfColor(x),x===h.getColorOfFace(m)?"right":"left",{up:"down"}),M=x===h.getColorOfFace(v),b=i.i(o.b)("down",g,_),R=M?m:l(v),w=M?"DPrime":"D";this.move(`${b} ${R} ${w} ${l(R)}`,{upperCase:!0}),this.solveMatchedPair({corner:h,edge:u})}_solveCase2({corner:h,edge:u}){let d=h.colors().find(w=>w!=="u"&&h.getFaceOfColor(w)!=="up"),p=u.faces().find(w=>w!=="down"),v=u.getColorOfFace(p),m=d!==v,g=h.getFaceOfColor(m?d:"u"),x=i.i(o.b)("down",p,g),_=i.i(o.c)(h.getFaceOfColor(d),h.getFaceOfColor("u"),{up:"down"})==="left",M=_?"DPrime":"D",b=h.getFaceOfColor("u");b=_?l(b):b,this.move(`${x} ${b} ${M} ${l(b)}`,{upperCase:!0}),this[`solve${m?"Matched":"Separated"}Pair`]({corner:h,edge:u})}}}])})})(Sc);var Ng=Sc.exports;const Ec=yc(Ng);var bc={exports:{}};(function(s,t){(function(e,n){s.exports=n()})(Mc,function(){function e(k,O){var H,S=Object.keys(k);return Object.getOwnPropertySymbols&&(H=Object.getOwnPropertySymbols(k),O&&(H=H.filter(function(P){return Object.getOwnPropertyDescriptor(k,P).enumerable})),S.push.apply(S,H)),S}function n(k){for(var O=1;O<arguments.length;O++){var H=arguments[O]!=null?arguments[O]:{};O%2?e(Object(H),!0).forEach(function(S){var P,F;P=k,S=H[F=S],F in P?Object.defineProperty(P,F,{value:S,enumerable:!0,configurable:!0,writable:!0}):P[F]=S}):Object.getOwnPropertyDescriptors?Object.defineProperties(k,Object.getOwnPropertyDescriptors(H)):e(Object(H)).forEach(function(S){Object.defineProperty(k,S,Object.getOwnPropertyDescriptor(H,S))})}return k}function i(k,O){if(!(k instanceof O))throw new TypeError("Cannot call a class as a function")}function r(k,O){for(var H=0;H<O.length;H++){var S=O[H];S.enumerable=S.enumerable||!1,S.configurable=!0,"value"in S&&(S.writable=!0),Object.defineProperty(k,S.key,S)}}function a(k,O,H){return O&&r(k.prototype,O),k}function o(k){return(o=Object.setPrototypeOf?Object.getPrototypeOf:function(O){return O.__proto__||Object.getPrototypeOf(O)})(k)}function l(k,O){return(l=Object.setPrototypeOf||function(H,S){return H.__proto__=S,H})(k,O)}function c(k,O){return!O||typeof O!="object"&&typeof O!="function"?function(H){if(H===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return H}(k):O}function f(k){var O=function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}();return function(){var H,S=o(k);return c(this,O?(H=o(this).constructor,Reflect.construct(S,arguments,H)):S.apply(this,arguments))}}function h(k,O){return function(H){if(Array.isArray(H))return H}(k)||function(H,S){var P=H==null?null:typeof Symbol<"u"&&H[Symbol.iterator]||H["@@iterator"];if(P!=null){var F,N,I=[],q=!0,nt=!1;try{for(P=P.call(H);!(q=(F=P.next()).done)&&(I.push(F.value),!S||I.length!==S);q=!0);}catch(ct){nt=!0,N=ct}finally{try{q||P.return==null||P.return()}finally{if(nt)throw N}}return I}}(k,O)||function(H,S){if(H){if(typeof H=="string")return u(H,S);var P=Object.prototype.toString.call(H).slice(8,-1);return(P=P==="Object"&&H.constructor?H.constructor.name:P)==="Map"||P==="Set"?Array.from(H):P==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(P)?u(H,S):void 0}}(k,O)||function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function u(k,O){(O==null||O>k.length)&&(O=k.length);for(var H=0,S=new Array(O);H<O;H++)S[H]=k[H];return S}function d(k,O){return Math.floor(Math.random()*(O-k+1))+k}function p(k,O){var H=k.slice(0);H[O[0]]=k[O[O.length-1]];for(var S=1;S<O.length;S+=1)H[O[S]]=k[O[S-1]];return H}function v(k,O,H){for(var S=3<arguments.length&&arguments[3]!==void 0&&arguments[3],P=Wt(O.length),F=Math.floor(k/P),N=k%P,I=[],q=0;q<H;q+=1)I.push(-1);for(var nt=1;nt<O.length;nt+=1)for(var ct=N%(nt+1),N=Math.floor(N/(nt+1));0<ct;)Xt(O,0,nt),--ct;var at=O.length-1;if(S)for(var Mt=0;Mt<H;Mt+=1){var Tt=z(H-1-Mt,at+1);0<=F-Tt&&(I[Mt]=O[O.length-1-at],F-=Tt,--at)}else for(var lt=H-1;0<=lt;--lt){var Nt=z(lt,at+1);0<=F-Nt&&(I[lt]=O[at],F-=Nt,--at)}return I}function m(k){return/^([FRUBLDfrubldxyzMSE][2']?\s*)+$/.test(k)}function g(k){k=k.reduce(function(P,F){var N=F.charAt(0),I=U[F.charAt(1)];if(T[N]){for(var q=0;q<=I;q+=1)P=P.concat(T[N]);return P}return P.concat(F)},[]);for(var O=[],H=[],S=k.length-1;0<=S;--S)(function(P){var F=k[P].charAt(0),N=U[k[P].charAt(1)];if("xyz".includes(F)){H.unshift(k[P]);for(var I=0;I<=N;I+=1)O=O.map(function(q){return X[F]["FRUBLD".indexOf(q[0])]+q.charAt(1)})}else O.unshift(k[P])})(S);return[O,H]}function x(S){var O=1<arguments.length&&arguments[1]!==void 0&&arguments[1];if(!m(S))throw new Error("Invalid algorithm provided to algorithm parser");var H=[],S=(P=h(g(S.match(/[FRUBLDfrubldxyzMSE][2']?/g)),2))[0],P=P[1];return S.forEach(function(I){var N="FRUBLD".indexOf(I.charAt(0)),I=U[I.charAt(1)];H.push(3*N+I)}),O?[H,P]:H}function _(k){var O="";return k.forEach(function(H){switch(O+=" ",O+="FRUBLD".charAt(Math.floor(H/3)),H%3){case 1:O+="2";break;case 2:O+="'"}}),O.trim()}function M(k,O){var H=Math.floor(O/3),S=Ht[H],P=O%3,F=G(k,O);if((H===0||H===3)&&P%2==0)for(var N=0;N<4;N+=1)F[S[N]]=(F[S[N]]+1)%2;return F}function b(k,O){var H=Math.floor(O/3),S=Ft[H],P=O%3,F=gt(k,O);if(H!==2&&H!==5&&P%2==0)for(var N=0;N<4;N+=1)F[S[N]]=(F[S[N]]+(N+1)%2+1)%3;return F}function R(k){return new et({name:k.name,moves:k.moves,defaultIndex:At([0,1,2,3,4,5,6,7],k.affected,k.reversed),size:k.size||Wt(8)/Wt(8-k.affected.length),getVector:function(O){return v(O,k.affected.slice(),8,k.reversed)},cubieMove:gt,getIndex:function(O){return At(O,k.affected,k.reversed)}})}function w(k){return new et({name:k.name,moves:k.moves,defaultIndex:At([0,1,2,3,4,5,6,7,8,9,10,11],k.affected,k.reversed),size:k.size||Wt(12)/Wt(12-k.affected.length),getVector:function(O){return v(O,k.affected.slice(),12,k.reversed)},cubieMove:G,getIndex:function(O){return At(O,k.affected,k.reversed)}})}function C(k,O,H){for(var S=[],P=Math.pow(H,O-1),F=Math.pow(H,O-k.length-1),N=0;N<P&&S.length<F;N+=1)(function(I){var q=Ct(I,O,H);k.every(function(nt){return q[nt]===0})&&S.push(I)})(N);return S}function L(k){return new et({name:k.name,size:2048,solvedIndexes:C(k.affected,12,2),getVector:function(O){return Ct(O,12,2)},cubieMove:M,getIndex:function(O){return Gt(O,2)}})}function y(k){return new et({name:k.name,size:2187,solvedIndexes:C(k.affected,8,3),getVector:function(O){return Ct(O,8,3)},cubieMove:b,getIndex:function(O){return Gt(O,3)}})}function E(k){return $t.solve({scramble:k})}function D(k){return ce.solve({scramble:k})}function B(k){return ye.solve({scramble:k})}function V(k){return nn.solve({scramble:k})}function $(k,O){for(var H,S,P,F,N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:k,I=3<arguments.length&&arguments[3]!==void 0?arguments[3]:O,q=4<arguments.length&&arguments[4]!==void 0&&arguments[4],nt=5<arguments.length&&arguments[5]!==void 0&&arguments[5];H=Vi(N,2,12),S=Wi(k,12),q&&(S=In(S)),P=Vi(I,3,8),F=Wi(O,8),nt&&(F=In(F)),Jt(S)!==Jt(F););return Gi(H,S,P,F)}function W(){return $([J,it,Z,bt],[],[],[rt,mt,Pt,Lt],!1,!0)}function tt(){for(var k,O,H,S;k=Ct(d(0,2048),12,2),H=Ct(d(0,2187),8,3),O=v(d(0,479001600),[0,1,2,3,4,5,6,7,8,9,10,11],12),S=v(d(0,40320),[0,1,2,3,4,5,6,7],8),Jt(O)!==Jt(S););return Gi(k,O,H,S)}function j(){return $([J,it,Z,bt,ut,yt],[rt,mt,Pt,Lt])}function ot(){return $([],[0,1,2,3,4,5,6,7])}function vt(){return $([0,1,2,3,4,5,6,7,8,9,10,11],[])}function wt(){return $(Xi,[],Xi,[],!1,!0)}function Vt(){return $([J,it,Z,bt,Kt],[rt,mt,Pt,Lt,St])}function Yt(){return $([J,it,Z,bt],[rt,mt,Pt,Lt],[],[])}function Q(){return $(ni,$i,[],$i)}function st(){return $([J,it,Z,bt,Kt],ji,[],ji)}var _t,xt,Dt,Ut,kt=[],Wt=function k(O){return O===0||O===1?1:(0<kt[O]||(kt[O]=k(O-1)*O),kt[O])},Ot=[],z=function(k,O){if(k<O)return 0;for(;k>=Ot.length;){for(var H=Ot.length,S=[],P=S[0]=1,F=H-1;P<H;P+=1)S[P]=Ot[F][P-1]+Ot[F][P];S[H]=1,Ot.push(S)}return Ot[k][O]},Re=function(k,O,H){for(var S=k[O],P=O;P<H;P+=1)k[P]=k[P+1];k[H]=S},Xt=function(k,O,H){for(var S=k[H],P=H;O<P;--P)k[P]=k[P-1];k[O]=S},Gt=function(k,O){for(var H=0,S=0;S<k.length-1;S+=1)H=O*H+k[S];return H},Ct=function(k,O,H){for(var S=[],P=0,F=O-2;0<=F;--F){var N=k%H;k=Math.floor(k/H),P+=S[F]=N}return S[O-1]=(H-P%H)%H,S},Jt=function(k){for(var O=0,H=k.length-1;0<H;--H)for(var S=H-1;0<=S;--S)k[S]>k[H]&&(O+=1);return O%2},At=function(k,O){var H=k.length-1,S=0,P=1,F=[];if(2<arguments.length&&arguments[2]!==void 0&&arguments[2])for(var N=k.length-1;0<=N;--N)0<=O.indexOf(k[N])&&(H=Math.min(H,k[N]),S+=z(k.length-1-N,P),F.unshift(k[N]),P+=1);else for(var I=0;I<k.length;I+=1)0<=O.indexOf(k[I])&&(H=Math.min(H,k[I]),S+=z(I,P),F.push(k[I]),P+=1);for(var q=0,nt=F.length-1;0<nt;--nt){for(var ct=0;F[nt]!==O[nt];)Re(F,0,nt),ct+=1;q=(nt+1)*q+ct}return Wt(O.length)*S+q},U={"":0,2:1,"'":2},T={f:["z","B"],r:["x","L"],u:["y","D"],b:["z'","F"],l:["x'","R"],d:["y'","U"],M:["x'","R","L'"],S:["z","F'","B"],E:["y'","U","D'"]},X={x:"DRFULB",y:"RBULFD",z:"FULBDR"},J=0,it=1,Z=2,bt=3,ut=5,yt=7,Kt=8,rt=0,mt=1,Pt=2,Lt=3,St=4,Ht=[[1,8,5,9],[0,11,4,8],[1,2,3,0],[3,10,7,11],[2,9,6,10],[5,4,7,6]],Ft=[[1,0,4,5],[0,3,7,4],[0,1,2,3],[3,2,6,7],[2,1,5,6],[5,4,7,6]],ee=function(k,O,H){for(var S=k,P=H[Math.floor(O/3)],F=O%3,N=0;N<=F;N+=1)S=p(S,P);return S},G=function(k,O){return ee(k,O,Ht)},gt=function(k,O){return ee(k,O,Ft)},K=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],et=function(){function k(O){var H,S,P,F,N=this;i(this,k),this.name=O.name,this.size=O.size,this.defaultIndex=O.defaultIndex||0,this.solvedIndexes=O.solvedIndexes||[this.defaultIndex],O.doMove&&(this.doMove=function(I,q){return O.doMove(N.table,I,q)}),O.table?this.table=O.table:(S=O.getVector,P=O.cubieMove,F=O.getIndex,H=function(I,q){return I=S(I),I=P(I,q),F(I)},this.createMoveTable(O.size,H,O.moves))}return a(k,[{key:"doMove",value:function(O,H){return this.table[O][H]}},{key:"createMoveTable",value:function(O,H){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:K;this.table=[];for(var P=0;P<O;P+=1)this.table.push([]);for(var F=0;F<O;F+=1)for(var N=0;N<S.length;N+=1){var I,q,nt=S[N];this.table[F][nt]||(I=H(F,nt),q=nt-nt%3*2+2,this.table[F][nt]=I,this.table[I][q]=F)}}}]),k}(),pt=function(){function k(O,H){i(this,k),this.computePruningTable(O,H)}return a(k,[{key:"setPruningValue",value:function(O,H){this.table[O>>3]^=(15^H)<<((7&O)<<2)}},{key:"getPruningValue",value:function(O){return this.table[O>>3]>>((7&O)<<2)&15}},{key:"computePruningTable",value:function(O,H){var S=O.reduce(function(de,On){return de*On.size},1);this.table=[];for(var P=0;P<S+7>>3;P+=1)this.table.push(-1);for(var F=0,N=0,I=[1],q=1;q<O.length;q+=1)I.push(O[q-1].size*I[q-1]);for(var nt,ct,at,Mt=(nt=O.map(function(de){return de.solvedIndexes}),ct=[],at=nt.length-1,function de(On,oe){for(var Ge=0;Ge<nt[oe].length;Ge+=1){var Nn=On.slice(0);Nn.push(nt[oe][Ge]),oe===at?ct.push(Nn):de(Nn,oe+1)}}([],0),ct),Tt=0;Tt<Mt.length;Tt+=1){for(var lt=0,Nt=0;Nt<Mt[Tt].length;Nt+=1)lt+=I[Nt]*Mt[Tt][Nt];this.setPruningValue(lt,0),N+=1}for(;N!==S;){var ne=S/2<N,le=ne?15:F,Ae=ne?F:15;F+=1;for(var jt=0;jt<S;jt+=1)if(this.getPruningValue(jt)===le)for(var Rt=0;Rt<H.length;Rt+=1){for(var fe=H[Rt],Zt=jt,Ce=0,Oe=I.length-1;0<=Oe;--Oe)Ce+=I[Oe]*O[Oe].doMove(Math.floor(Zt/I[Oe]),fe),Zt%=I[Oe];if(this.getPruningValue(Ce)===Ae){if(N+=1,ne){this.setPruningValue(jt,F);break}this.setPruningValue(Ce,F)}}}}}]),k}(),ft=function(){function k(O){var H=1<arguments.length&&arguments[1]!==void 0?arguments[1]:K;i(this,k),this.createTables=O,this.moves=H}return a(k,[{key:"initialize",value:function(){var O,H,S=this;this.initialized||(this.initialized=!0,O=(H=this.createTables()).moveTables,H=H.pruningTables,this.moveTables=O,this.pruningTables=[],H.forEach(function(P){var F=P.map(function(I){return S.moveTables.map(function(q){return q.name}).indexOf(I)});F.sort(function(I,q){return S.moveTables[I].size-S.moveTables[q].size});var N=[];F.forEach(function(I){return N.push(S.moveTables[I])}),P=new pt(N,S.moves),S.pruningTables.push({pruningTable:P,moveTableIndexes:F})}))}},{key:"handleSolution",value:function(O,H){return{solution:O,indexes:H}}},{key:"search",value:function(O,H,S,P){for(var F=0,N=0;N<this.pruningTables.length;N+=1){for(var I=O[this.pruningTables[N].moveTableIndexes[0]],q=1,nt=1;nt<this.pruningTables[N].moveTableIndexes.length;nt+=1)q*=this.moveTables[this.pruningTables[N].moveTableIndexes[nt-1]].size,I+=O[this.pruningTables[N].moveTableIndexes[nt]]*q;var ct=this.pruningTables[N].pruningTable.getPruningValue(I);if(H<ct)return!1;F<ct&&(F=ct)}if(F===0)return this.handleSolution(P,O);if(0<H)for(var at=0;at<this.moves.length;at+=1){var Mt=this.moves[at];if(Math.floor(Mt/3)!==Math.floor(S/3)&&Math.floor(Mt/3)!==Math.floor(S/3)-3){for(var Tt=[],lt=0;lt<O.length;lt+=1)Tt.push(this.moveTables[lt].doMove(O[lt],Mt));var Nt=this.search(Tt,H-1,Mt,P.concat([Mt]));if(Nt)return Nt}}return!1}},{key:"solve",value:function(O){var H=this;this.initialize(),this.settings=n({maxDepth:22,lastMove:null,format:!0},O);var S,P=this.settings.indexes||[];if(this.settings.scramble){var F=h(x(this.settings.scramble,!0),2),O=F[0],F=F[1];0<F.length&&(S=function(at){if(!m(at))throw new Error("Invalid algorithm provided to algorithm parser");return at.match(/[FRUBLDfrubldxyzMSE][2']?/g).reverse().map(function(lt){var Tt=lt.charAt(0),lt=U[lt.charAt(1)],lt=lt-lt%3*2+2;return lt==1?"".concat(Tt,"2"):lt==2?"".concat(Tt,"'"):Tt}).join(" ")}(F.join(" ")));for(var N=0;N<this.moveTables.length;N+=1)P.push(this.moveTables[N].defaultIndex);O.forEach(function(at){for(var Mt=0;Mt<P.length;Mt+=1)P[Mt]=H.moveTables[Mt].doMove(P[Mt],at)})}for(var I=0;I<=this.settings.maxDepth;I+=1){var q=this.search(P,I,this.settings.lastMove,[]);if(q){if(this.settings.format){var nt=_(q.solution);return S?_(x("".concat(S," ").concat(nt))):nt}return q}}return!1}}]),k}(),$t=new ft(function(){return{moveTables:[w({name:"EdgePermutation",affected:[4,5,6,7]}),L({name:"EdgeOrientation",affected:[4,5,6,7]})],pruningTables:[["EdgePermutation"],["EdgeOrientation"]]}}),ce=new ft(function(){return{moveTables:[L({name:"EdgeOrientation",affected:[0,1,2,3,4,5,6,7,8,9,10,11]}),w({name:"EdgePermutation",affected:[5,7]})],pruningTables:[["EdgeOrientation"],["EdgePermutation"]]}}),ye=new ft(function(){return{moveTables:[L({name:"EdgeOrientation",affected:[6,9,10]}),y({name:"CornerOrientation",affected:[5,6]}),w({name:"EdgePermutation",affected:[6,9,10]}),R({name:"CornerPermutation",affected:[5,6]})],pruningTables:[["EdgeOrientation","CornerPermutation"],["CornerOrientation","CornerPermutation"],["EdgePermutation","CornerPermutation"]]}}),qt=[1,10,4,13,6,7,8,15,16,17],ge=new ft(function(){Ut=[];for(var k=0;k<336;k+=1){Ut.push([]);for(var O=0;O<336;O+=1)Ut[k][O]=function(H,S){for(var P=v(H,[0,1,2],12),F=v(S,[3,4,5],12),N=0;N<8;N+=1)if(P[N]!==-1){if(F[N]!==-1)return-1;F[N]=P[N]}return At(F,[0,1,2,3,4,5])}(k,O)}return{moveTables:[new et({name:"slicePermutation",size:24,table:Dt.table}),_t,xt,w({name:"URToDF",size:20160,moves:qt,affected:[0,1,2,3,4,5]})],pruningTables:[["slicePermutation","parity","URFToDLF"],["slicePermutation","parity","URToDF"]]}},qt),Ie=new(function(){(function(H,S){if(typeof S!="function"&&S!==null)throw new TypeError("Super expression must either be null or a function");H.prototype=Object.create(S&&S.prototype,{constructor:{value:H,writable:!0,configurable:!0}}),S&&l(H,S)})(O,ft);var k=f(O);function O(){var H;i(this,O);for(var S=arguments.length,P=new Array(S),F=0;F<S;F++)P[F]=arguments[F];return(H=k.call.apply(k,[this].concat(P))).maxDepth=22,H.solution=null,H}return a(O,[{key:"handleSolution",value:function(H,S){var P=H.slice(-1)[0];if(P%2==0&&Math.floor(P/3)===6&&Math.floor(P/3)===15)return!1;if(P=ge.solve({indexes:[S[3],S[4],S[5],Ut[S[6]][S[7]]],maxDepth:this.maxDepth-H.length,lastMove:P,format:!1}),P){if(this.solution=H.concat(P.solution),this.maxDepth<=this.settings.maxDepth)return{solution:this.solution,indexes:S};this.maxDepth=this.solution.length-1}return!1}}]),O}())(function(){return _t=new et({name:"parity",size:2,table:[[1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1],[0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]]}),xt=R({name:"URFToDLF",affected:[0,1,2,3,4,5]}),Dt=w({name:"slice",affected:[8,9,10,11],reversed:!0}),ge.initialize(),{moveTables:[new et({name:"slicePosition",size:495,table:Dt.table,doMove:function(k,O,H){return Math.floor(k[24*O][H]/24)}}),y({name:"twist",affected:[0,1,2,3,4,5,6,7]}),L({name:"flip",affected:[0,1,2,3,4,5,6,7,8,9,10,11]}),Dt,_t,xt,w({name:"URToUL",affected:[0,1,2]}),w({name:"UBToDF",affected:[3,4,5]})],pruningTables:[["slicePosition","flip"],["slicePosition","twist"]]}}),ki=function(k){var O=1<arguments.length&&arguments[1]!==void 0?arguments[1]:22;return Array.isArray(k)?Ie.solve({indexes:k,maxDepth:O}):Ie.solve({scramble:k,maxDepth:O})},Gi=function(k,O,H,S){return ki([Math.floor(At(O,[8,9,10,11],!0)/24),Gt(H,3),Gt(k,2),At(O,[8,9,10,11],!0),Jt(S),At(S,[0,1,2,3,4,5]),At(O,[0,1,2]),At(O,[3,4,5])])},nn=new ft(function(){return{moveTables:[w({name:"EdgePermutation",affected:[4,5,6,7,9]}),L({name:"EdgeOrientation",affected:[4,5,6,7,9]}),R({name:"CornerPermutation",affected:[5]}),y({name:"CornerOrientation",affected:[5]})],pruningTables:[["EdgePermutation","CornerPermutation"],["EdgeOrientation","CornerOrientation"]]}}),Hi=[0,1,2,3],Vi=function(k,O,H){var S=Ct(d(0,Math.pow(O,k.length-1)),k.length,O),P=Array(H).fill(0);return k.forEach(function(F,N){P[F]=S[N]}),P},Wi=function(k,O){var H=v(d(0,Wt(k.length)),k.slice(0),k.length),S=[0,1,2,3,4,5,6,7,8,9,10,11].slice(0,O);return k.forEach(function(P,F){S[P]=H[F]}),S},In=function(k,O){O=O||d(0,4);for(var H=0;H<O;H+=1)k=p(k,Hi);return k},Xi=[J,it,Z,bt,ut,yt],ni=[J,it,Z,bt],$i=[rt,mt,Pt,Lt],ji=[rt,mt,Pt,Lt,St];return{solve:function(k){var O=1<arguments.length&&arguments[1]!==void 0?arguments[1]:"kociemba",H={kociemba:ki,cross:E,eoline:D,fb:B,xcross:V};if(H[O])return H[O](k);throw new Error("Specified solver does not exist.")},scramble:function(){var k=0<arguments.length&&arguments[0]!==void 0?arguments[0]:"3x3",O={"3x3":tt,"2gll":W,cmll:j,corners:ot,edges:vt,lse:wt,lsll:Vt,pll:Yt,zbll:Q,zzls:st};if(O[k])return O[k]();throw new Error("Specified scrambler does not exist.")},initialize:function(k){var O={cross:$t,eoline:ce,fb:ye,xcross:nn};if(k==="kociemba")Ie.initialize(),ge.initialize();else{if(!O[k])throw new Error("Specified solver does not exist.");O[k].initialize()}}}})})(bc);var Bg=bc.exports;const Zo=yc(Bg);class ke{constructor(t){Y(this,"cube");this.cube=t}scan3x3State(){var a;const t=this.cube.size;if(t!==3)throw new Error("自動解法ソルバーは現在 3×3×3 スタンダードに対応しています");const e={U:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},D:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},F:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},B:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},R:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))},L:{stickers:Array(3).fill(null).map(()=>Array(3).fill(""))}},n=this.cube.cubieSize+this.cube.gap,i=(t-1)/2,r=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)];for(const o of this.cube.cubies){const l=Math.round(o.position.x/n+i),c=Math.round(o.position.y/n+i),f=Math.round(o.position.z/n+i);if(Array.isArray(o.material))for(let h=0;h<o.material.length;h++){const d=(a=o.material[h].userData)==null?void 0:a.originalColor;if(!d||d===dt.INTERNAL)continue;const p=r[h].clone().applyQuaternion(o.quaternion).normalize();p.x=Math.round(p.x),p.y=Math.round(p.y),p.z=Math.round(p.z);const v=this.getColorChar(d);p.y>.5?e.U.stickers[f][l]=v:p.y<-.5?e.D.stickers[2-f][l]=v:p.z>.5?e.F.stickers[2-c][l]=v:p.z<-.5?e.B.stickers[2-c][2-l]=v:p.x>.5?e.R.stickers[2-c][2-f]=v:p.x<-.5&&(e.L.stickers[2-c][f]=v)}}return e}getColorChar(t){switch(t){case dt.UP:return"Y";case dt.DOWN:return"W";case dt.FRONT:return"G";case dt.BACK:return"B";case dt.RIGHT:return"R";case dt.LEFT:return"O";default:return"?"}}isSolved(){var n;const t=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],e={};for(const i of this.cube.cubies)if(Array.isArray(i.material))for(let r=0;r<i.material.length;r++){const o=(n=i.material[r].userData)==null?void 0:n.originalColor;if(!o||o===dt.INTERNAL)continue;const l=t[r].clone().applyQuaternion(i.quaternion).normalize();let c=null;if(l.y>.5?c="U":l.y<-.5?c="D":l.z>.5?c="F":l.z<-.5?c="B":l.x>.5?c="R":l.x<-.5&&(c="L"),!!c){if(e[c]===void 0)e[c]=o;else if(e[c]!==o)return!1}}return!0}scan4x4TPRString(t){var u;const e=this.cube.size;if(e!==4)return"";const n=this.cube.cubieSize+this.cube.gap,i=(e-1)/2,r=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],a={U:Array.from({length:4},()=>new Array(4).fill("")),R:Array.from({length:4},()=>new Array(4).fill("")),F:Array.from({length:4},()=>new Array(4).fill("")),D:Array.from({length:4},()=>new Array(4).fill("")),L:Array.from({length:4},()=>new Array(4).fill("")),B:Array.from({length:4},()=>new Array(4).fill(""))},o={[dt.UP]:"U",[dt.DOWN]:"D",[dt.FRONT]:"F",[dt.BACK]:"B",[dt.RIGHT]:"R",[dt.LEFT]:"L"},l={U:new A(0,1,0),D:new A(0,-1,0),R:new A(1,0,0),L:new A(-1,0,0),F:new A(0,0,1),B:new A(0,0,-1)},c={};for(const[d,p]of Object.entries(o)){const v=Number(d),m=l[p].clone();t&&m.applyMatrix4(t).round();let g="U";m.y>.5?g="U":m.y<-.5?g="D":m.x>.5?g="R":m.x<-.5?g="L":m.z>.5?g="F":m.z<-.5&&(g="B"),c[v]=g}for(const d of this.cube.cubies){const p=d.position.clone();t&&p.applyMatrix4(t);const v=Math.round(p.x/n+i),m=Math.round(p.y/n+i),g=Math.round(p.z/n+i);if(Array.isArray(d.material))for(let x=0;x<d.material.length;x++){const M=(u=d.material[x].userData)==null?void 0:u.originalColor;if(!M||M===dt.INTERNAL)continue;const b=r[x].clone().applyQuaternion(d.quaternion);t&&b.applyMatrix4(t),b.normalize(),b.x=Math.round(b.x),b.y=Math.round(b.y),b.z=Math.round(b.z);const R=c[M]||"U";b.y>.5?a.U[g][v]=R:b.y<-.5?a.D[3-g][v]=R:b.z>.5?a.F[3-m][v]=R:b.z<-.5?a.B[3-m][3-v]=R:b.x>.5?a.R[3-m][3-g]=R:b.x<-.5&&(a.L[3-m][g]=R)}}const f=["U","R","F","D","L","B"];let h="";for(const d of f)for(let p=0;p<4;p++)for(let v=0;v<4;v++)h+=a[d][p][v];return h}getSolverInputString(){const t=this.scan3x3State(),e={[t.F.stickers[1][1]]:"f",[t.R.stickers[1][1]]:"r",[t.U.stickers[1][1]]:"u",[t.D.stickers[1][1]]:"d",[t.L.stickers[1][1]]:"l",[t.B.stickers[1][1]]:"b"},n=i=>{let r="";for(let a=0;a<3;a++)for(let o=0;o<3;o++){const l=t[i].stickers[a][o];r+=e[l]||"f"}return r};return[n("F"),n("R"),n("U"),n("D"),n("L"),n("B")].join("")}diagnoseDaisy(){const t=this.scan3x3State(),n=[{name:"奥 (UB)",char:t.U.stickers[0][1]},{name:"手前 (UF)",char:t.U.stickers[2][1]},{name:"左 (UL)",char:t.U.stickers[1][0]},{name:"右 (UR)",char:t.U.stickers[1][2]}].filter(i=>i.char==="W").length;if(n===4)return{isCompleted:!0,completedCount:4,hintTitle:"🎉 デイジー完成！お見事です！",hintDescription:"上面に4枚の白エッジが集まりました！次は Step 2（白クロス）へ進みましょう！"};if(t.F.stickers[1][2]==="W")return t.U.stickers[1][2]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 手前右の2階にある白ブロックに注目！",hintDescription:"白が前を向いていますが、右上にすでに白があります。まず上面を回して（U）空席を作ってから、右を上へ（R）上げましょう！",recommendedMove:"U",targetStickers:[{x:2,y:1,z:2,face:"F",role:"source",label:"動かす白"},{x:2,y:2,z:1,face:"U",role:"destination",label:"空き席を作るターゲット"}]}:{isCompleted:!1,completedCount:n,hintTitle:"👀 手前右の2階にある白ブロックに注目！",hintDescription:"白が前を向いています！右の面を上へ（R）回すだけで、1手で黄色センターの横に入ります！",recommendedMove:"R",targetStickers:[{x:2,y:1,z:2,face:"F",role:"source",label:"動かす白"},{x:2,y:2,z:1,face:"U",role:"destination",label:"合流先スロット"}]};if(t.R.stickers[1][0]==="W")return t.U.stickers[2][1]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 右手前の2階にある白ブロックに注目！",hintDescription:"白が右を向いていますが、手前上がすでに白です。上面を回して（U）空席を作ってから、前面（F）を回しましょう！",recommendedMove:"U",targetStickers:[{x:2,y:1,z:2,face:"R",role:"source",label:"動かす白"},{x:1,y:2,z:2,face:"U",role:"destination",label:"空き席を作るターゲット"}]}:{isCompleted:!1,completedCount:n,hintTitle:"👀 右手前の2階にある白ブロックに注目！",hintDescription:"白が右を向いています！前面を時計回り（F）に回すと、上面に入ります！",recommendedMove:"F",targetStickers:[{x:2,y:1,z:2,face:"R",role:"source",label:"動かす白"},{x:1,y:2,z:2,face:"U",role:"destination",label:"合流先スロット"}]};if(t.F.stickers[1][0]==="W"){const i=t.U.stickers[1][0]==="W";return{isCompleted:!1,completedCount:n,hintTitle:"👀 手前左の2階にある白ブロックに注目！",hintDescription:i?"左上にすでに白があります。上面（U）を回して空席を作ってから左面を上へ回しましょう！":"左面を上へ（L'）回すと1手で上面に入ります！",recommendedMove:i?"U":"L'",targetStickers:[{x:0,y:1,z:2,face:"F",role:"source",label:"動かす白"},{x:0,y:2,z:1,face:"U",role:"destination",label:"合流先"}]}}if(t.D.stickers[0][1]==="W"){const i=t.U.stickers[2][1]==="W";return{isCompleted:!1,completedCount:n,hintTitle:"👀 底面（一番下）の手前にある白ブロックに注目！",hintDescription:i?"白が真下を向いていますが真上が埋まっています。上面を回して（U）空席を手前に持ってきてから、前面を180度（F2）回しましょう！":"白が真下を向いています！前面を180度（F2）クルッと回すだけで真上の黄色面へ飛び乗ります！",recommendedMove:i?"U":"F2"}}if(t.D.stickers[1][2]==="W"){const i=t.U.stickers[1][2]==="W";return{isCompleted:!1,completedCount:n,hintTitle:"👀 底面（一番下）の右にある白ブロックに注目！",hintDescription:i?"右面真上を上面回転（U）で空けてから、右面を180度（R2）回しましょう！":"右面を180度（R2）回すだけで、真上の黄色面へ飛び乗ります！",recommendedMove:i?"U":"R2"}}return t.F.stickers[2][1]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 1階の手前にある白ブロックに注目！",hintDescription:"白が前（横）を向いています。まず前面（F）を回してブロックを「2階」へ引き上げましょう！そのあと上面の空席へ合流させます。",recommendedMove:"F"}:t.F.stickers[0][1]==="W"?{isCompleted:!1,completedCount:n,hintTitle:"👀 上面の手前にある裏返った白ブロックに注目！",hintDescription:"白が黄色側ではなく前を向いてしまっています。前面を90度倒して（F）一度2階へ落とし、上面をよけて入れ直しましょう！",recommendedMove:"F"}:{isCompleted:!1,completedCount:n,hintTitle:"👀 白エッジを探しましょう！",hintDescription:`現在上面には ${n} / 4 個の白があります。キューブを回して白エッジを探し、2階に持ち上げてから上面へ合流させましょう！`,recommendedMove:"U"}}scanAllWhiteEdges(){var a;if(this.cube.size!==3)return[];const e=this.cube.cubieSize+this.cube.gap,n=1,i=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],r=[];for(const o of this.cube.cubies){const l=Math.round(o.position.x/e+n),c=Math.round(o.position.y/e+n),f=Math.round(o.position.z/e+n);if((l!==1?1:0)+(c!==1?1:0)+(f!==1?1:0)!==2||!Array.isArray(o.material))continue;let u=!1,d="",p="",v=!1;for(let m=0;m<o.material.length;m++){const x=(a=o.material[m].userData)==null?void 0:a.originalColor;if(!x||x===dt.INTERNAL)continue;const _=i[m].clone().applyQuaternion(o.quaternion).normalize(),M=Math.round(_.x),b=Math.round(_.y),R=Math.round(_.z);x===dt.DOWN?(u=!0,b===1?(d="上向き (黄色面)",v=!0):b===-1?d="下向き (白面)":R===1?d="手前向き (緑面)":R===-1?d="奥向き (青面)":M===1?d="右向き (赤面)":M===-1&&(d="左向き (橙面)")):x===dt.FRONT?p="緑":x===dt.BACK?p="青":x===dt.RIGHT?p="赤":x===dt.LEFT?p="橙":x===dt.UP&&(p="黄")}if(u){const m=c===2&&v;let g=c===2?"上層 (3階)":c===1?"中層 (2階)":"底層 (1階)",x="";f===2&&l===1?x="手前":f===0&&l===1?x="奥":l===0&&f===1?x="左":l===2&&f===1?x="右":f===2&&l===2?x="手前右":f===2&&l===0?x="手前左":f===0&&l===2?x="奥右":f===0&&l===0&&(x="奥左");let _="";m?_="✅ デイジーに正しく入っています！":c===1?_="⭐【一番簡単】真上の席を空けてから、横の面を上に回すだけで入ります！":c===0?d.includes("下向き")?_="⭐【180度】真上の席を空けてから、その面をクルッと2回（180度）回すと真上に飛び乗ります！":_="⭐【横向き】まずその面を回して「2階」へ引き上げましょう！":c===2&&!v&&(_="⚠️【裏返り】一度手前を90度倒して「2階」へ落としてから入れ直しましょう！"),r.push({name:`白/${p}`,location:`${g} の ${x}`,whiteDirection:d,isSolved:m,actionAdvice:_,cubieGrid:{x:l,y:c,z:f}})}}return r}getUAlignmentToEmptySlot(t){const e=this.scan3x3State(),n={UB:e.U.stickers[0][1]==="W",UF:e.U.stickers[2][1]==="W",UL:e.U.stickers[1][0]==="W",UR:e.U.stickers[1][2]==="W"};if(!n[t])return"";const r={UR:{UB:"U",UF:"U'",UL:"U2"},UF:{UR:"U",UL:"U'",UB:"U2"},UL:{UF:"U",UB:"U'",UR:"U2"},UB:{UL:"U",UR:"U'",UF:"U2"}}[t];for(const[a,o]of Object.entries(r))if(!n[a])return o;return"U"}getInsertPlanForEdge(t){if(t.isSolved)return{moves:"",description:"この白ブロックはすでに上面に入っています！"};if(t.location.includes("中層 (2階)")){if(t.location.includes("手前右"))if(t.whiteDirection.includes("手前")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R`:"R",description:e?"上面を回して空席を手前右にセットし、右面を上へ回して合流！":"右面を上へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F`:"F",description:e?"上面を回して空席を手前にセットし、前面を回して合流！":"前面を時計回りに回して合流！"}}if(t.location.includes("手前左"))if(t.whiteDirection.includes("手前")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L'`:"L'",description:e?"上面を回して空席を手前左にセットし、左面を上へ回して合流！":"左面を上へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F'`:"F'",description:e?"上面を回して空席を手前にセットし、前面を反時計回りに回して合流！":"前面を反時計回りに回して合流！"}}if(t.location.includes("奥右"))if(t.whiteDirection.includes("奥")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R'`:"R'",description:e?"上面を回して空席を右にセットし、右面を奥へ回して合流！":"右面を奥へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B'`:"B'",description:e?"上面を回して空席を奥にセットし、後面を回して合流！":"後面を回して合流！"}}if(t.location.includes("奥左"))if(t.whiteDirection.includes("奥")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L`:"L",description:e?"上面を回して空席を左にセットし、左面を奥へ回して合流！":"左面を奥へ回して合流！"}}else{const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B`:"B",description:e?"上面を回して空席を奥にセットし、後面を回して合流！":"後面を回して合流！"}}}if(t.location.includes("底層 (1階)")&&t.whiteDirection.includes("下向き")){if(t.location.includes("手前")){const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F2`:"F2",description:e?"上面を回して空席を手前にセットし、180度回して真上へジャンプ！":"手前を180度回して真上へジャンプ！"}}if(t.location.includes("右")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R2`:"R2",description:e?"上面を回して空席を右にセットし、180度回して真上へジャンプ！":"右面を180度回して真上へジャンプ！"}}if(t.location.includes("奥")){const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B2`:"B2",description:e?"上面を回して空席を奥にセットし、180度回して真上へジャンプ！":"後面を180度回して真上へジャンプ！"}}if(t.location.includes("左")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L2`:"L2",description:e?"上面を回して空席を左にセットし、180度回して真上へジャンプ！":"左面を180度回して真上へジャンプ！"}}}if(t.location.includes("底層 (1階)")){if(t.location.includes("手前")){const e=this.getUAlignmentToEmptySlot("UF");return{moves:e?`${e} F U' R`:"F U' R",description:"前面を回して2階へ引き上げ、上面をよけて合流！"}}if(t.location.includes("右")){const e=this.getUAlignmentToEmptySlot("UR");return{moves:e?`${e} R U' B`:"R U' B",description:"右面を回して2階へ引き上げ、上面をよけて合流！"}}if(t.location.includes("奥")){const e=this.getUAlignmentToEmptySlot("UB");return{moves:e?`${e} B U' L`:"B U' L",description:"後面を回して2階へ引き上げ、上面をよけて合流！"}}if(t.location.includes("左")){const e=this.getUAlignmentToEmptySlot("UL");return{moves:e?`${e} L U' F`:"L U' F",description:"左面を回して2階へ引き上げ、上面をよけて合流！"}}}if(t.location.includes("上層 (3階)")){if(t.location.includes("手前"))return{moves:"F U' R",description:"前面を倒して2階へ落とし、上面をよけて右から入れ直す！"};if(t.location.includes("右"))return{moves:"R U' B",description:"右面を倒して2階へ落とし、上面をよけて奥から入れ直す！"};if(t.location.includes("奥"))return{moves:"B U' L",description:"後面を倒して2階へ落とし、上面をよけて左から入れ直す！"};if(t.location.includes("左"))return{moves:"L U' F",description:"左面を倒して2階へ落とし、上面をよけて手前から入れ直す！"}}return{moves:"U",description:"上面を回して位置調整"}}getFaceColorDetails(){var n;const t=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],e={U:{},D:{},F:{},B:{},R:{},L:{}};for(const i of this.cube.cubies)if(Array.isArray(i.material))for(let r=0;r<i.material.length;r++){const o=(n=i.material[r].userData)==null?void 0:n.originalColor;if(!o||o===dt.INTERNAL)continue;const l=t[r].clone().applyQuaternion(i.quaternion).normalize(),c=Math.round(l.x),f=Math.round(l.y),h=Math.round(l.z);let u=null;if(f>.5?u="U":f<-.5?u="D":h>.5?u="F":h<-.5?u="B":c>.5?u="R":c<-.5&&(u="L"),u){const d=this.getColorChar(o);e[u][d]=(e[u][d]||0)+1}}return e}diagnoseDaisyStep(){return this.diagnoseDaisy()}scan4x4Edges(){var a;const t=this.cube.size;if(t!==4)return[];const e=this.cube.cubieSize+this.cube.gap,n=(t-1)/2,i=[],r=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)];for(const o of this.cube.cubies){const l=Math.round(o.position.x/e+n),c=Math.round(o.position.y/e+n),f=Math.round(o.position.z/e+n);if((l===0||l===3?1:0)+(c===0||c===3?1:0)+(f===0||f===3?1:0)!==2)continue;let u="",d=0,p="";c===3&&f===3?(u="UF",d=l===1?0:1,p=`上面・手前の${l===1?"左":"右"} (UF)`):c===3&&f===0?(u="UB",d=l===1?0:1,p=`上面・奥の${l===1?"左":"右"} (UB)`):c===3&&l===0?(u="UL",d=f===1?0:1,p=`上面・左の${f===1?"奥":"手前"} (UL)`):c===3&&l===3?(u="UR",d=f===1?0:1,p=`上面・右の${f===1?"奥":"手前"} (UR)`):c===0&&f===3?(u="DF",d=l===1?0:1,p=`底面・手前の${l===1?"左":"右"} (DF)`):c===0&&f===0?(u="DB",d=l===1?0:1,p=`底面・奥の${l===1?"左":"右"} (DB)`):c===0&&l===0?(u="DL",d=f===1?0:1,p=`底面・左の${f===1?"奥":"手前"} (DL)`):c===0&&l===3?(u="DR",d=f===1?0:1,p=`底面・右の${f===1?"奥":"手前"} (DR)`):f===3&&l===0?(u="FL",d=c===1?0:1,p=`手前・左の${c===2?"上段":"下段"} (FL)`):f===3&&l===3?(u="FR",d=c===1?0:1,p=`手前・右の${c===2?"上段":"下段"} (FR)`):f===0&&l===0?(u="BL",d=c===1?0:1,p=`奥・左の${c===2?"上段":"下段"} (BL)`):f===0&&l===3&&(u="BR",d=c===1?0:1,p=`奥・右の${c===2?"上段":"下段"} (BR)`);const v=[];if(Array.isArray(o.material))for(let g=0;g<o.material.length;g++){const _=(a=o.material[g].userData)==null?void 0:a.originalColor;if(!_||_===dt.INTERNAL)continue;const M=r[g].clone().applyQuaternion(o.quaternion).normalize(),b=Math.round(M.x),R=Math.round(M.y),w=Math.round(M.z);let C=null;if(R>.5?C="U":R<-.5?C="D":w>.5?C="F":w<-.5?C="B":b>.5?C="R":b<-.5&&(C="L"),C){const L=this.getColorChar(_),y={W:"白",Y:"黄",G:"緑",B:"青",R:"赤",O:"橙"};v.push({face:C,color:L,colorName:y[L]||L})}}const m=v.map(g=>g.color).sort().join("-");i.push({grid:{x:l,y:c,z:f},slotName:u,slotIndex:d,locationLabel:p,colors:v,colorKey:m,cubie:o})}return i}diagnose4x4Edges(){const t=this.scan4x4Edges();if(t.length===0)return{isAllPaired:!0,pairedCount:12};const e=["UF","UB","UL","UR","DF","DB","DL","DR","FL","FR","BL","BR"];let n=0;const i=[];for(const b of e){const R=t.filter(w=>w.slotName===b);if(R.length===2){const w=R[0],C=R[1],L=w.colorKey===C.colorKey,y=w.colors.every(E=>C.colors.some(D=>D.face===E.face&&D.color===E.color));L&&y?n++:i.push(b)}}if(n===12)return{isAllPaired:!0,pairedCount:12};let r=null;const a=["FL","FR","UF","DF","UL","UR","UB","DL","DR","DB","BL","BR"];for(const b of a){const R=t.filter(w=>w.slotName===b);for(const w of R){const C=t.find(L=>L!==w&&L.colorKey===w.colorKey);if(C){const L=!i.includes(w.slotName),y=!i.includes(C.slotName);if(!L||!y){r={p1:w,p2:C};break}}}if(r)break}if(!r)return{isAllPaired:!0,pairedCount:n};const{p1:o,p2:l}=r,c=o.colors.map(b=>b.colorName).join(" / ");let f="",h="",u="Uw' R U R' F R' F' R Uw",d="",p="";const v=o.slotName==="FL",m=l.slotName==="FR",g=o.slotName==="FR",x=l.slotName==="FL";if(v&&m||g&&x){const b=v?o:l,R=g?o:l;b.grid.y!==R.grid.y?(f="たすき掛け配置（対角・準備完了）",h="",u="Uw' R U R' F R' F' R Uw",d=`手前左(${b.locationLabel})と手前右(${R.locationLabel})に対角に配置されています！このまま基本合体手順を回せば一瞬で合体します。`,p="「Uw'」で左のピースを右へスライス合流させ、右面フリップ「R U R' F R' F' R」でエッジを反転後、「Uw」で元に戻して完成です！"):(f="同色平行配置（同じ高さに整列）",h="R U R' F R' F' R",u="Uw' R U R' F R' F' R Uw",d="手前左と手前右が同じ高さに並んでいます。このままスライスすると同じ向きで重なってしまうため、まず右面を反転（フリップ）させてたすき掛けにします。",p="セットアップ手順「R U R' F R' F' R」で右側の向きを裏返してから、スライス合体を行ってください。")}else{f="他面からのセットアップ（どの位置からでもOK）",d=`【${c}】のペアを作ります。ピース1は「${o.locationLabel}」、ピース2は「${l.locationLabel}」にあります。`;const b=[];o.slotName!=="FL"&&(o.slotName==="UF"?b.push("F'"):o.slotName==="DF"?b.push("F"):o.slotName==="UL"?b.push("L"):o.slotName==="DL"?b.push("L'"):b.push("U L")),l.slotName!=="FR"&&(l.slotName==="UF"?b.push("F"):l.slotName==="DF"?b.push("F'"):l.slotName==="UR"?b.push("R'"):l.slotName==="DR"?b.push("R"):b.push("U' R'")),h=b.join(" "),p="ピースを手前左(FL)と手前右(FR)のスロットに移動させてから、スライス合体手順「Uw' R U R' F R' F' R Uw」を実行します。"}const _=h?`${h} ${u}`.trim():u,M=[];return o.colors.forEach(b=>{M.push({x:o.grid.x,y:o.grid.y,z:o.grid.z,face:b.face,role:"source",label:`${o.colorKey} (P1)`})}),l.colors.forEach(b=>{M.push({x:l.grid.x,y:l.grid.y,z:l.grid.z,face:b.face,role:"destination",label:`${l.colorKey} (P2)`})}),{isAllPaired:!1,pairedCount:n,targetPair:{colorKey:o.colorKey,colorDisplayName:c,piece1:o,piece2:l,patternName:f,setupMoves:h,solveMoves:u,fullAlgorithm:_,description:d,advice:p,targetStickers:M}}}scan4x4CenterPieces(){var l;const t=this.cube.size;if(t!==4)return[];const e=[],n=this.cube.cubieSize+this.cube.gap,i=(t-1)/2,r=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],a={U:"上面(U)",D:"底面(D)",F:"手前面(F)",B:"後面(B)",R:"右面(R)",L:"左面(L)"},o={W:"白",Y:"黄",G:"緑",B:"青",R:"赤",O:"橙"};for(const c of this.cube.cubies){const f=Math.round(c.position.x/n+i),h=Math.round(c.position.y/n+i),u=Math.round(c.position.z/n+i);if((f===0||f===3?1:0)+(h===0||h===3?1:0)+(u===0||u===3?1:0)!==1)continue;let p=null,v=0,m=0;if(h===3?(p="U",v=u===1?0:1,m=f===1?0:1):h===0?(p="D",v=u===2?0:1,m=f===1?0:1):u===3?(p="F",v=h===2?0:1,m=f===1?0:1):u===0?(p="B",v=h===2?0:1,m=f===2?0:1):f===3?(p="R",v=h===2?0:1,m=u===1?0:1):f===0&&(p="L",v=h===2?0:1,m=u===2?0:1),!p||!Array.isArray(c.material))continue;let g="";for(let x=0;x<c.material.length;x++){const M=(l=c.material[x].userData)==null?void 0:l.originalColor;if(!M||M===dt.INTERNAL)continue;const b=r[x].clone().applyQuaternion(c.quaternion).normalize(),R=Math.round(b.x),w=Math.round(b.y),C=Math.round(b.z);let L=null;if(w>.5?L="U":w<-.5?L="D":C>.5?L="F":C<-.5?L="B":R>.5?L="R":R<-.5&&(L="L"),L===p){g=this.getColorChar(M);break}}if(g){const x=v===0?"上段":"下段",_=m===0?"左側":"右側",M=`${a[p]} の 中央${x}${_}`;e.push({grid:{x:f,y:h,z:u},face:p,row:v,col:m,color:g,colorName:o[g]||g,locationLabel:M,cubie:c})}}return e}diagnose4x4Centers(){const t=this.scan4x4CenterPieces(),e=t.filter(l=>l.color==="W"),n={U:[],D:[],F:[],B:[],R:[],L:[]};e.forEach(l=>n[l.face].push(l));for(const[l,c]of Object.entries(n))if(c.length===4){const f=l;return{isWhiteCompleted:!0,whiteCount:4,barsCount:2,completedFace:f,stageTitle:"🎉 最初の白センター4マスが完成しています！",stageSubtitle:"中央の2×2ブロックが美しく揃いました",description:`${f}面に白の中央4マスが完成しています！次のステップは「反対側の黄色センターを作る」に進みましょう！`,advice:"白センターを下（底面）に向けて持つと、次の黄色センターが作りやすくなります。",targetStickers:c.map(h=>({x:h.grid.x,y:h.grid.y,z:h.grid.z,face:h.face,role:"anchor",label:"白センター完成"}))}}const i=[];for(const[l,c]of Object.entries(n)){const f=l;if(c.length>=2){const h=c[0],u=c[1];h.row===u.row?i.push({face:f,orientation:"horizontal",pieces:[h,u]}):h.col===u.col&&i.push({face:f,orientation:"vertical",pieces:[h,u]})}}if(i.length>=2){const l=i[0],c=i[1],f=[...l.pieces.map(h=>({x:h.grid.x,y:h.grid.y,z:h.grid.z,face:h.face,role:"source",label:"白バー1"})),...c.pieces.map(h=>({x:h.grid.x,y:h.grid.y,z:h.grid.z,face:h.face,role:"destination",label:"白バー2"}))];return{isWhiteCompleted:!1,whiteCount:4,barsCount:2,stageTitle:"⚡ 最終ステップ: 2本の白バーを並べて合体！",stageSubtitle:"1×2のバーが2本揃いました。あとは同じ面に並べるだけ！",description:`1本目のバーが【${l.face}面】、2本目のバーが【${c.face}面】にあります（光っている4枚）。
向きを合わせて内層回転（Rwなど）でスライド合流させると、白センター4マスが完成します！`,advice:"バーの向き（縦・横）を揃えてから合体させましょう。",targetStickers:f,algorithm:"Rw U2 Rw'"}}if(i.length===1){const l=i[0],c=l.pieces,f=e.filter(u=>!c.includes(u)),h=f.map((u,d)=>({x:u.grid.x,y:u.grid.y,z:u.grid.z,face:u.face,role:d===0?"source":"destination",label:`白ピース${d+1}`}));return{isWhiteCompleted:!1,whiteCount:4,barsCount:1,stageTitle:"🎯 ステップ2: 2本目の白バー（1×2）を作る",stageSubtitle:"1本目のバーが完成！残りの2枚を隣同士に合体させます",description:`1本目のバー（${l.face}面）ができました！
残りの白パーツは【${f.map(u=>u.locationLabel).join("】と【")}】にあります（光っている2枚）。
この2枚を同じ面の隣同士に合流させて「2本目のバー」を作りましょう！`,advice:"すでにできている1本目のバーを壊さないように、邪魔にならない面へ置いてから回しましょう。",targetStickers:h,algorithm:"F Rw U Rw'"}}const r=e[0]||t[0],a=e[1]||t[1],o=[];return r&&o.push({x:r.grid.x,y:r.grid.y,z:r.grid.z,face:r.face,role:"source",label:"白ピース1"}),a&&o.push({x:a.grid.x,y:a.grid.y,z:a.grid.z,face:a.face,role:"destination",label:"白ピース2"}),{isWhiteCompleted:!1,whiteCount:e.length,barsCount:0,stageTitle:"🔰 ステップ1: まず最初の白バー（1×2）を作る",stageSubtitle:"4×4攻略の第一歩！バラバラの白パーツから2枚を合体させます",description:`白の中央パーツは全部で4枚あります。
まず、光っている2つのピース【${(r==null?void 0:r.locationLabel)||""}】と【${(a==null?void 0:a.locationLabel)||""}】に注目してください！
最初の白センターを作るときは、他の面を壊す心配がないのでどこを回しても大丈夫です！外層や内層を回して、この2枚を隣同士（1×2の棒状）に合体させましょう！`,advice:"「同じ列に並べて内層回転(Rw)で寄せる」のが合体の基本テクニックです。",targetStickers:o,algorithm:"Rw U Rw'"}}}const Te=class Te{static extractCubeState(t){var o;const e=t.cubieSize+t.gap,n=.5,i=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],r={U:["","","",""],D:["","","",""],F:["","","",""],B:["","","",""],R:["","","",""],L:["","","",""]},a=l=>{switch(l){case 16777215:return"W";case 16766208:return"Y";case 39752:return"G";case 18093:return"B";case 11997748:return"R";case 16734208:return"O";default:return"?"}};for(const l of t.cubies){const c=Math.round(l.position.x/e+n),f=Math.round(l.position.y/e+n),h=Math.round(l.position.z/e+n);if(Array.isArray(l.material))for(let u=0;u<l.material.length;u++){const p=(o=l.material[u].userData)==null?void 0:o.originalColor;if(!p||p===1579552)continue;const v=i[u].clone().applyQuaternion(l.quaternion).normalize(),m=Math.round(v.x),g=Math.round(v.y),x=Math.round(v.z),_=a(p);g>.5?r.U[h*2+c]=_:g<-.5?r.D[(1-h)*2+c]=_:x>.5?r.F[(1-f)*2+c]=_:x<-.5?r.B[(1-f)*2+(1-c)]=_:m>.5?r.R[(1-f)*2+(1-h)]=_:m<-.5&&(r.L[(1-f)*2+h]=_)}}return["U","D","F","B","R","L"].map(l=>r[l].join("")).join("")}static applyPermutation(t,e){let n="";for(let i=0;i<24;i++)n+=t[e[i]];return n}static isStateSolved(t){if(t.length!==24)return!1;for(let e=0;e<6;e++){const n=t[e*4];if(t[e*4+1]!==n||t[e*4+2]!==n||t[e*4+3]!==n)return!1}return!0}static getTargetSolvedState(t){const e=t[6],n=t[15],i=t[22],r=this.OPPOSITE_COLORS[e]||"W",a=this.OPPOSITE_COLORS[n]||"G",o=this.OPPOSITE_COLORS[i]||"R";return r.repeat(4)+e.repeat(4)+a.repeat(4)+n.repeat(4)+o.repeat(4)+i.repeat(4)}static isValidStickerCount(t){if(!t||t.length!==24)return!1;const e={W:0,Y:0,G:0,B:0,R:0,O:0};for(const n of t){if(e[n]===void 0)return!1;e[n]++}return Object.values(e).every(n=>n===4)}static solve(t,e=11){if(!this.isValidStickerCount(t))return null;if(this.isStateSolved(t))return[];const n=15e4,i=performance.now(),r=this.getTargetSolvedState(t),a=["U","U'","U2","R","R'","R2","F","F'","F2"],o=new Map,l=[t];o.set(t,{path:[],lastFace:""});const c=new Map,f=[r];c.set(r,{path:[],lastFace:""});for(let h=0;h<=6;h++){if(o.size+c.size>n)return console.warn("[PocketCubeSolver] Node limit exceeded, aborting search"),null;const u=l.length;for(let p=0;p<u;p++){if(o.size+c.size>n)return null;const v=l.shift(),m=o.get(v);for(const g of a){if(g[0]===m.lastFace)continue;const x=this.applyPermutation(v,this.ALL_MOVES[g]);if(this.isStateSolved(x)){const _=[...m.path,g];return console.log(`[PocketCubeSolver] 2×2 BFS直接ゴール発見: 全${_.length}手 (${Math.round(performance.now()-i)}ms)`),_}if(c.has(x)){const _=c.get(x),M=[...m.path,g,..._.path.reverse().map(b=>this.INVERSE_MOVE[b])];return console.log(`[PocketCubeSolver] 2×2 双方向BFS交差発見: 全${M.length}手 (${Math.round(performance.now()-i)}ms)`),M}o.has(x)||(o.set(x,{path:[...m.path,g],lastFace:g[0]}),l.push(x))}}const d=f.length;for(let p=0;p<d;p++){if(o.size+c.size>n)return null;const v=f.shift(),m=c.get(v);for(const g of a){if(g[0]===m.lastFace)continue;const x=this.applyPermutation(v,this.ALL_MOVES[g]);if(o.has(x)){const M=[...o.get(x).path,...[...m.path,g].reverse().map(b=>this.INVERSE_MOVE[b])];return console.log(`[PocketCubeSolver] 2×2 双方向BFS交差発見: 全${M.length}手 (${Math.round(performance.now()-i)}ms)`),M}c.has(x)||(c.set(x,{path:[...m.path,g],lastFace:g[0]}),f.push(x))}}}return null}};Y(Te,"MOVES_90",{U:[2,0,3,1,4,5,6,7,16,17,10,11,20,21,14,15,12,13,18,19,8,9,22,23],"U'":[1,3,0,2,4,5,6,7,20,21,10,11,16,17,14,15,8,9,18,19,12,13,22,23],R:[0,9,2,11,4,14,6,12,8,5,10,7,3,13,1,15,18,16,19,17,20,21,22,23],"R'":[0,14,2,12,4,9,6,11,8,1,10,3,7,13,5,15,17,19,16,18,20,21,22,23],F:[0,1,23,21,18,16,6,7,10,8,11,9,12,13,14,15,2,17,3,19,20,4,22,5],"F'":[0,1,16,18,21,23,6,7,9,11,8,10,12,13,14,15,5,17,4,19,20,3,22,2]}),Y(Te,"ALL_MOVES",{...Te.MOVES_90,U2:Te.MOVES_90.U.map((t,e)=>Te.MOVES_90.U[Te.MOVES_90.U[e]]),R2:Te.MOVES_90.R.map((t,e)=>Te.MOVES_90.R[Te.MOVES_90.R[e]]),F2:Te.MOVES_90.F.map((t,e)=>Te.MOVES_90.F[Te.MOVES_90.F[e]])}),Y(Te,"INVERSE_MOVE",{U:"U'","U'":"U",U2:"U2",R:"R'","R'":"R",R2:"R2",F:"F'","F'":"F",F2:"F2"}),Y(Te,"OPPOSITE_COLORS",{W:"Y",Y:"W",G:"B",B:"G",R:"O",O:"R"});let ls=Te;const bi=["U","D","F","B","L","R"],Al=["U","U'","U2","D","D'","D2","F","F'","F2","B","B'","B2","L","L'","L2","R","R'","R2","Uw","Uw'","Uw2","Dw","Dw'","Dw2","Fw","Fw'","Fw2","Bw","Bw'","Bw2","Lw","Lw'","Lw2","Rw","Rw'","Rw2"];class er{static getPermutations(){if(this.permutations)return this.permutations;const t=new fs(4),e=new pn(t),n=()=>{var c;const o=new ke(t).scan4x4CenterPieces(),l=new Array(24).fill(-1);for(const f of o){const u=bi.indexOf(f.face)*4+(f.row*2+f.col),d=(c=f.cubie.userData)==null?void 0:c.initialCenterIndex;d!==void 0&&(l[u]=d)}return l},i=()=>{const o=new ke(t).scan4x4CenterPieces();for(const l of o){const f=bi.indexOf(l.face)*4+(l.row*2+l.col);l.cubie.userData.initialCenterIndex=f}},r={};for(const a of Al){t.group.children.length=0,t.cubies.length=0;const o=new fs(4);t.group.add(...o.group.children),t.cubies=o.cubies,i();const l=ds.parseAlgorithm(a,4);for(const h of l)e.applyMoveInstant(h);const c=n(),f=new Array(24).fill(0);for(let h=0;h<24;h++){const u=c[h];f[u]=h}r[a]=f}return this.permutations=r,r}static getWhiteBitmask(t){const n=new ke(t).scan4x4CenterPieces();let i=0;for(const r of n)if(r.color==="W"){const o=bi.indexOf(r.face)*4+(r.row*2+r.col);i|=1<<o}return i}static applyMove(t,e){let n=0;for(let i=0;i<24;i++)t&1<<i&&(n|=1<<e[i]);return n}static solve(t,e=["D","U"]){const n=this.getWhiteBitmask(t),i=this.getPermutations(),r=new Map;for(const u of e){const d=bi.indexOf(u);r.set(15<<d*4,u)}for(const[u,d]of r.entries())if((n&u)===u)return{algorithm:[],targetFace:d};const a=[n],o=new Map;o.set(n,{move:"",parent:-1});let l=-1,c=e[0];for(;a.length>0;){const u=a.shift();let d=!1;for(const[p,v]of r.entries())if((u&p)===p){l=u,c=v,d=!0;break}if(d)break;for(const p of Al){const v=this.applyMove(u,i[p]);o.has(v)||(o.set(v,{move:p,parent:u}),a.push(v))}}if(l===-1)return{algorithm:[],targetFace:e[0]};const f=[];let h=l;for(;h!==n;){const u=o.get(h);f.unshift(u.move),h=u.parent}return{algorithm:f,targetFace:c}}static explainCurrentState(t,e,n=0){const a=new ke(t).scan4x4CenterPieces().filter(v=>v.color==="W"),o={U:[],D:[],F:[],B:[],R:[],L:[]};a.forEach(v=>o[v.face].push(v));for(const[v,m]of Object.entries(o))if(m.length===4)return{title:"🎉 白センター4マス（2×2）が完成しました！",subtitle:`【${v}面】に中央4マスが綺麗に揃いました！`,description:`白の中央ブロック（2×2）の作成に成功しました！
4×4リダクション解法の最重要ステップ「最初のセンター」のクリアです！
次は、この白の真裏（反対側）にある「黄色センター」を作っていきましょう！`,advice:"白センターを下（底面）に向けて持つと、上面に黄色センターが作りやすくなります。",targets:m.map(x=>({x:x.grid.x,y:x.grid.y,z:x.grid.z,face:x.face,role:"anchor",label:"完成"}))};const l=[];for(const[v,m]of Object.entries(o)){const g=v;if(m.length>=2){const x=m[0],_=m[1];(x.row===_.row||x.col===_.col)&&l.push({face:g,pieces:[x,_]})}}const c={U:"上面(黄)",D:"底面(白)",F:"前面(緑)",B:"後面(青)",L:"左面(橙)",R:"右面(赤)"};if(l.length>=2){const v=l[0],m=l[1],g=[...v.pieces.map(x=>({x:x.grid.x,y:x.grid.y,z:x.grid.z,face:x.face,role:"source",label:"白バー1"})),...m.pieces.map(x=>({x:x.grid.x,y:x.grid.y,z:x.grid.z,face:x.face,role:"destination",label:"白バー2"}))];return{title:"⚡ 最終合体: 2本の白バー（1×2）を並べる！",subtitle:`白バーが2本完成！あとは並べて合体させるだけ（残り ${n} 手）`,description:`1本目の白バーが【${c[v.face]}】、2本目が【${c[m.face]}】にあります。
向きを揃えて内層回転（スライス）で合流させると、白センター4枚が一気に完成します！${e?`

▶ 次の手: 【 ${e} 】を回しましょう！`:""}`,advice:"バー同士を同じ面で横並びにするイメージです。",targets:g}}if(l.length===1){const v=l[0],m=a.filter(_=>!v.pieces.includes(_)),g=[...v.pieces.map(_=>({x:_.grid.x,y:_.grid.y,z:_.grid.z,face:_.face,role:"anchor",label:"1本目バー"})),...m.map((_,M)=>({x:_.grid.x,y:_.grid.y,z:_.grid.z,face:_.face,role:M===0?"source":"destination",label:`白パーツ${M+1}`}))],x=m.map(_=>_.locationLabel).join(" と ");return{title:"🎯 ステップ2: 2本目の白バー（1×2）を作る",subtitle:`1本目のバーが完成！残りの2枚を隣同士に合体（残り ${n} 手）`,description:`1本目のバーが【${c[v.face]}】に完成しています！
残りの白パーツ2枚は【${x}】にあります。
この2枚を隣同士に合わせて「2本目のバー」を作りましょう！${e?`

▶ 次の手: 【 ${e} 】を回しましょう！`:""}`,advice:"すでにできている1本目のバーを壊さない角度に逃がしながら回します。",targets:g}}const f=a[0],h=a[1],u=a.map((v,m)=>({x:v.grid.x,y:v.grid.y,z:v.grid.z,face:v.face,role:m<2?"source":"destination",label:`白ピース${m+1}`})),d=f?f.locationLabel:"中央",p=h?h.locationLabel:"中央";return{title:"🔰 ステップ1: まず最初の白バー（1×2）を作る",subtitle:`4×4攻略の第一歩！バラバラの白パーツから2枚を合体（残り ${n} 手）`,description:`白の中央パーツ4枚がバラバラの位置に散らばっています。
まずは、光っている【${d}】と【${p}】の2枚を隣同士（1×2の棒状）に合体させて「1本目のバー」を作りましょう！
最初の白センターを作るときは、他の面を壊す心配がないので自由に回せます！${e?`

▶ 次の手: 【 ${e} 】を回しましょう！`:""}`,advice:"「同じ列に並べて内層回転(Rwなど)で寄せる」のが合体の基本テクニックです。",targets:u}}}Y(er,"permutations",null);class Rn{static optimize(t){if(!t||!t.trim())return"";let e=t.trim().split(/\s+/).filter(i=>i.length>0),n=!0;for(;n;){n=!1;const i=e.map(a=>this.parseToken(a)).filter(a=>a!==null),r=[];for(let a=0;a<i.length;a++){const o=i[a],l=this.LAYER_MAP[o.base];if(!l){r.push(o);continue}let c=!1;for(let f=r.length-1;f>=0;f--){const h=r[f],u=this.LAYER_MAP[h.base];if(!u||u.axis!==l.axis)break;if(h.base===o.base){const d=(h.amount+o.amount)%4;d===0?r.splice(f,1):h.amount=d,c=!0,n=!0;break}if(u.mask&l.mask)break}c||r.push(o)}e=r.map(a=>this.formatToken(a)).filter(Boolean)}return e.join(" ")}static parseToken(t){if(!t)return null;let e=t,n=1;return t.endsWith("2'")||t.endsWith("2")?(n=2,e=t.replace(/2'?$/,"")):t.endsWith("'")&&(n=3,e=t.replace(/'$/,"")),{base:e,amount:n}}static formatToken(t){const e=(t.amount%4+4)%4;return e===0?"":e===1?t.base:e===2?`${t.base}2`:e===3?`${t.base}'`:t.base}}Y(Rn,"LAYER_MAP",{U:{axis:"Y",mask:1,sign:1},Uw:{axis:"Y",mask:3,sign:1},"2U":{axis:"Y",mask:2,sign:1},D:{axis:"Y",mask:8,sign:-1},Dw:{axis:"Y",mask:12,sign:-1},"2D":{axis:"Y",mask:4,sign:-1},R:{axis:"X",mask:1,sign:1},Rw:{axis:"X",mask:3,sign:1},"2R":{axis:"X",mask:2,sign:1},L:{axis:"X",mask:8,sign:-1},Lw:{axis:"X",mask:12,sign:-1},"2L":{axis:"X",mask:4,sign:-1},F:{axis:"Z",mask:1,sign:1},Fw:{axis:"Z",mask:3,sign:1},"2F":{axis:"Z",mask:2,sign:1},B:{axis:"Z",mask:8,sign:-1},Bw:{axis:"Z",mask:12,sign:-1},"2B":{axis:"Z",mask:4,sign:-1}});const so="Rw2 B2 U2 Lw U2 Rw' U2 Rw U2 F2 Rw F2 Lw' B2 Rw2",Cl="2R2 U2 2R2 Uw2 2R2 Uw2",Tn="R U R' F R' F' R",zg=["UF","UB","UL","UR","DF","DB","DL","DR","FL","FR","BL","BR"],xi={FR:"",UF:"F",UR:"R'",DF:"F'",DR:"R",BR:"R2",FL:"F2",UL:"U' F",UB:"U2 F",DL:"D F'",DB:"D2 F'",BL:"B' U2 F"},Mi={FL:"",UL:"L",DL:"L'",BL:"L2",UF:"U L",UR:"U2 L",UB:"U' L",DF:"D' L'",DR:"D2 L'",DB:"D L'",BR:"B U' L"},$s={UF:"",UR:"U",UB:"U2",UL:"U'",BR:"B U2",BL:"B' U2",DB:"B2 U2",DF:"D2 B2 U2",DR:"D B2 U2",DL:"D' B2 U2"};class Pl{static cloneCube(t){return t.cloneWithStickers()}static executeInstant(t,e,n){if(!n||!n.trim())return;const i=ds.parseAlgorithm(n,4);for(const r of i)e.applyMoveInstant(r)}static solveCenterMaskBFS(t,e,n,i){const r=er.getPermutations(),a=(x,_)=>{const M=_.split(" ");let b=x;for(const R of M){const w=r[R];if(!w)continue;let C=0;for(let L=0;L<24;L++)b&1<<L&&(C|=1<<w[L]);b=C}return b},l=15<<bi.indexOf(n)*4,f=new ke(t).scan4x4CenterPieces();let h=0;for(const x of f)if(x.color===e){const M=bi.indexOf(x.face)*4+(x.row*2+x.col);h|=1<<M}if((h&l)===l)return[];const u=[h],d=new Map;d.set(h,{macro:"",parent:-1});let p=-1,v=0;for(;v<u.length;){const x=u[v++];if((x&l)===l){p=x;break}for(const _ of i){const M=a(x,_);d.has(M)||(d.set(M,{macro:_,parent:x}),u.push(M))}}if(p===-1)return[];const m=[];let g=p;for(;g!==h;){const x=d.get(g);m.unshift(...x.macro.split(" ")),g=x.parent}return m}static solveYellowCenter(t){const e=["U","U'","U2","Rw U Rw'","Rw U' Rw'","Rw U2 Rw'","Rw' U Rw","Rw' U' Rw","Rw' U2 Rw","Lw U Lw'","Lw U' Lw'","Lw U2 Lw'","Lw' U Lw","Lw' U' Lw","Lw' U2 Lw","Fw U Fw'","Fw U' Fw'","Fw U2 Fw'","Fw' U Fw","Fw' U' Fw","Fw' U2 Fw","Bw U Bw'","Bw U' Bw'","Bw U2 Bw'","Bw' U Bw","Bw' U' Bw","Bw' U2 Bw","F","F'","F2","B","B'","B2","R","R'","R2","L","L'","L2"];return this.solveCenterMaskBFS(t,"Y","U",e)}static solveSideCenters(t,e){const n=[],i=["F","F'","F2","R","R'","R2","B","B'","B2","L","L'","L2","Uw F Uw'","Uw F' Uw'","Uw F2 Uw'","Uw' F Uw","Uw' F' Uw","Uw' F2 Uw","Uw2 F Uw2","Uw2 F' Uw2","Uw2 F2 Uw2","Dw F Dw'","Dw F' Dw'","Dw F2 Dw'","Dw' F Dw","Dw' F' Dw","Dw' F2 Dw","Dw2 F Dw2","Dw2 F' Dw2","Dw2 F2 Dw2"],r=this.solveCenterMaskBFS(t,"G","F",i);r.length>0&&(this.executeInstant(t,e,r.join(" ")),n.push(...r));const a=["R","R'","R2","B","B'","B2","L","L'","L2","Uw R Uw'","Uw R' Uw'","Uw R2 Uw'","Uw' R Uw","Uw' R' Uw","Uw' R2 Uw","Uw2 R Uw2","Uw2 R' Uw2","Uw2 R2 Uw2","Dw R Dw'","Dw R' Dw'","Dw R2 Dw'","Dw' R Dw","Dw' R' Dw","Dw' R2 Dw","Dw2 R Dw2","Dw2 R' Dw2","Dw2 R2 Dw2"],o=this.solveCenterMaskBFS(t,"R","R",a);o.length>0&&(this.executeInstant(t,e,o.join(" ")),n.push(...o));const l=["B","B'","B2","L","L'","L2","Uw B Uw'","Uw B' Uw'","Uw B2 Uw'","Uw' L Uw","Uw' L' Uw","Uw' L2 Uw","Dw' B Dw","Dw' B' Dw","Dw' B2 Dw","Dw L Dw'","Dw L' Dw'","Dw L2 Dw'"],c=this.solveCenterMaskBFS(t,"B","B",l);return c.length>0&&(this.executeInstant(t,e,c.join(" ")),n.push(...c)),n}static analyzeEdges(t){const n=new ke(t).scan4x4Edges(),i=new Map;for(const o of n)i.has(o.slotName)||i.set(o.slotName,[]),i.get(o.slotName).push(o);const r=new Set,a=[];for(const o of zg){const l=i.get(o)||[];if(l.length===2&&l[0].colorKey===l[1].colorKey){const c=l[0].colors[0],f=l[1].colors.find(h=>h.face===c.face);if(f&&f.color===c.color){r.add(o);continue}}a.push(o)}return{pieces:n,pairedSlots:r,unpairedSlots:a}}static solveAllEdges(t,e){const n=[],i=r=>{const a=r.trim();a&&(this.executeInstant(t,e,a),n.push(...a.split(/\s+/)))};for(let r=0;r<30;r++){const a=this.analyzeEdges(t);if(a.unpairedSlots.length===0)break;if(a.unpairedSlots.length===1){const x=a.unpairedSlots[0],M={UF:"",UR:"U",UB:"U2",UL:"U'",FR:"F'",FL:"F",DF:"F2",DR:"R2 U",DL:"L2 U'",DB:"B2 U2",BR:"R U",BL:"L' U'"}[x]||"";i(M),i(so);break}if(a.unpairedSlots.length===2){const[x]=a.unpairedSlots;xi[x]&&i(xi[x]);const M=this.analyzeEdges(t).unpairedSlots.find(w=>w!=="FR");M&&Mi[M]&&i(Mi[M]);const b=[`2U' ${Tn} 2U`,`${Tn} 2U' ${Tn} 2U`,`2D ${Tn} 2D'`,`${Tn} 2D ${Tn} 2D'`];let R=!1;for(const w of b){const C=this.cloneCube(t),L=new pn(C);if(L.isTracking=!1,this.executeInstant(C,L,w),this.analyzeEdges(C).unpairedSlots.length===0){i(w),R=!0;break}}if(R)break;i(`2U' ${Tn} 2U`);continue}const o=new Set(a.unpairedSlots),l=a.pieces.filter(x=>o.has(x.slotName));let c=null,f=null;for(let x=0;x<l.length&&!c;x++)for(let _=x+1;_<l.length;_++)if(l[x].colorKey===l[_].colorKey&&l[x].slotName!==l[_].slotName){c=l[x],f=l[_];break}if(!c||!f){const[x]=a.unpairedSlots;xi[x]&&i(xi[x]);const M=this.analyzeEdges(t).unpairedSlots.find(w=>w!=="FR");M&&Mi[M]&&i(Mi[M]);const R=this.analyzeEdges(t).unpairedSlots.find(w=>w!=="FR"&&w!=="FL");R&&$s[R]&&i($s[R]),i("2U' R U' R' 2U");continue}const h=c.colorKey;xi[c.slotName]&&i(xi[c.slotName]);const u=this.analyzeEdges(t),d=u.pieces.find(x=>x.colorKey===h&&x.slotName!=="FR"&&!u.pairedSlots.has(x.slotName));if(!d)continue;Mi[d.slotName]&&i(Mi[d.slotName]);const p=x=>{for(const[_,M]of[["uw_prime","2U'"],["dw","2D"]]){const b=this.cloneCube(x),R=new pn(b);if(R.isTracking=!1,this.executeInstant(b,R,M),this.analyzeEdges(b).pairedSlots.has("FR"))return _}return null};let v=p(t);v||(i(Tn),v=p(t));const g=this.analyzeEdges(t).unpairedSlots.find(x=>x!=="FR"&&x!=="FL");g&&$s[g]&&i($s[g]),i(v==="dw"?"2D R U' R' 2D'":"2U' R U' R' 2U")}return n}static extract3x3FaceletFrom4x4(t){const e=t.cubieSize+t.gap,n=1.5,i={[dt.FRONT]:"f",[dt.RIGHT]:"r",[dt.UP]:"u",[dt.DOWN]:"d",[dt.LEFT]:"l",[dt.BACK]:"b"},r=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],a=(v,m,g,x)=>{var _;for(const M of t.cubies){const b=Math.round(M.position.x/e+n),R=Math.round(M.position.y/e+n),w=Math.round(M.position.z/e+n);if(!(b!==v||R!==m||w!==g)&&Array.isArray(M.material))for(let C=0;C<M.material.length;C++){const y=(_=M.material[C].userData)==null?void 0:_.originalColor;if(!y||y===dt.INTERNAL)continue;if(r[C].clone().applyQuaternion(M.quaternion).normalize().dot(x)>.8)return i[y]||"f"}}return"f"},o=[0,1,3];let l="";const c=new A(0,0,1);for(const v of[3,1,0])for(const m of o)l+=a(m,v,3,c);const f=new A(1,0,0);for(const v of[3,1,0])for(const m of[3,1,0])l+=a(3,v,m,f);const h=new A(0,1,0);for(const v of o)for(const m of o)l+=a(m,3,v,h);const u=new A(0,-1,0);for(const v of[3,1,0])for(const m of o)l+=a(m,0,v,u);const d=new A(-1,0,0);for(const v of[3,1,0])for(const m of o)l+=a(0,v,m,d);const p=new A(0,0,-1);for(const v of[3,1,0])for(const m of[3,1,0])l+=a(m,v,0,p);return l}static convert3x3ToOuterOnly(t){const e=t.replace(/prime/gi,"'").replace(/[()[\]]/g," ").trim().split(/\s+/).filter(Boolean);let n={U:"U",D:"D",F:"F",B:"B",R:"R",L:"L"};const i=()=>{const u={...n};n={U:u.U,D:u.D,F:u.R,R:u.B,B:u.L,L:u.F}},r=()=>{i(),i(),i()},a=()=>{const u={...n};n={R:u.R,L:u.L,U:u.F,F:u.D,D:u.B,B:u.U}},o=()=>{a(),a(),a()},l=()=>{const u={...n};n={F:u.F,B:u.B,R:u.U,D:u.R,L:u.D,U:u.L}},c=()=>{l(),l(),l()},f=[],h=(u,d)=>{f.push(`${n[u]}${d}`)};for(const u of e){const d=u.endsWith("2"),p=u.endsWith("'"),v=u.replace(/[2']$/,""),m=d?2:1;if(/^[URFDLB]$/.test(v))h(v,d?"2":p?"'":"");else if(/^[urfdlb]$/.test(v))for(let g=0;g<m;g++)v==="d"?(h("U",p?"'":""),p?i():r()):v==="u"?(h("D",p?"'":""),p?r():i()):v==="r"?(h("L",p?"'":""),p?o():a()):v==="l"?(h("R",p?"'":""),p?a():o()):v==="f"?(h("B",p?"'":""),p?c():l()):v==="b"&&(h("F",p?"'":""),p?l():c());else if(v==="M")for(let g=0;g<m;g++)p?(h("R","'"),h("L",""),a()):(h("R",""),h("L","'"),o());else if(v==="E")for(let g=0;g<m;g++)p?(h("U","'"),h("D",""),i()):(h("U",""),h("D","'"),r());else if(v==="S")for(let g=0;g<m;g++)p?(h("F",""),h("B","'"),c()):(h("F","'"),h("B",""),l())}return Rn.optimize(f.join(" ")).split(/\s+/).filter(Boolean)}static solve3x3StageWithParity(t,e){const n=[{name:"none",prefix:""},{name:"pll",prefix:Cl},{name:"oll",prefix:so},{name:"oll+pll",prefix:`${so} ${Cl}`}],i="fffffffffrrrrrrrrruuuuuuuuudddddddddlllllllllbbbbbbbbb";for(const r of n){const a=this.cloneCube(t),o=new pn(a);o.isTracking=!1,r.prefix&&this.executeInstant(a,o,r.prefix);const l=this.extract3x3FaceletFrom4x4(a);if(l===i)return r.prefix?(this.executeInstant(t,e,r.prefix),r.prefix.split(/\s+/).filter(Boolean)):[];try{const c=Ec(l);if(typeof c!="string"||!c.trim())continue;const f=this.convert3x3ToOuterOnly(c);if(f.length===0)continue;const h=this.cloneCube(a),u=new pn(h);if(u.isTracking=!1,this.executeInstant(h,u,f.join(" ")),!new ke(h).isSolved())continue;let d=f;try{const v=f.slice().reverse().map(g=>ps.invertMove(g)).join(" "),m=Zo.solve(v,"kociemba");if(typeof m=="string"&&m.trim().length>0){const g=this.convert3x3ToOuterOnly(m);if(g.length>0&&g.length<d.length){const x=this.cloneCube(a),_=new pn(x);_.isTracking=!1,this.executeInstant(x,_,g.join(" ")),new ke(x).isSolved()&&(d=g)}}}catch{}const p=[...r.prefix?r.prefix.split(/\s+/).filter(Boolean):[],...d];return this.executeInstant(t,e,p.join(" ")),p}catch{}}return null}static solve(t){const e=this.cloneCube(t),n=new pn(e);n.isTracking=!1;const i=[],r=er.solve(e,["D"]);if(r.algorithm.length>0){const h=Rn.optimize(r.algorithm.join(" ")),u=h.split(/\s+/).filter(Boolean);if(u.length>0){const d=er.explainCurrentState(e,u[0],u.length);i.push({id:"dyn-4x4-p1-white",title:`Step 1: 白センター（${u.length}手）`,subtitle:"底面に白の中央2×2ブロックを揃えます",phaseName:`1/5 白センター（${u.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"centers",targetBlockHint:d.advice,targetStickers:d.targets,goal:"白センター4マスを底面(D面)に揃える",explanation:"白センターを底面に揃えます。",steps:u.map(p=>({moveNotation:p,explanation:p.includes("w")?"2層同時回転で白センターを合体":"外層で位置合わせ"}))}),this.executeInstant(e,n,h)}}const a=this.solveYellowCenter(e);if(a.length>0){const h=Rn.optimize(a.join(" ")),u=h.split(/\s+/).filter(Boolean);if(u.length>0){const p=new ke(e).scan4x4CenterPieces().filter(v=>v.color==="Y").map(v=>({x:v.grid.x,y:v.grid.y,z:v.grid.z,face:v.face,role:"source",label:"黄センター"}));i.push({id:"dyn-4x4-p2-yellow",title:`Step 2: 黄センター（${u.length}手）`,subtitle:"白を崩さずに上面へ黄色センターを集めます",phaseName:`2/5 黄センター（${u.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"centers",targetStickers:p,goal:"上面(U面)に黄色センター4マスを揃える",explanation:"白センターを保ったまま上面に黄色センターを揃えます。",steps:u.map(v=>({moveNotation:v,explanation:v.includes("w")?"上げて逃がして戻す定石スライス":"上面で黄色の位置調整"}))}),this.executeInstant(e,n,h)}}const o=this.solveSideCenters(e,n);if(o.length>0){const h=Rn.optimize(o.join(" ")),u=h.split(/\s+/).filter(Boolean);u.length>0&&i.push({id:"dyn-4x4-p3-sides",title:`Step 3: 側面4面センター（${u.length}手）`,subtitle:"緑・赤・青・橙のセンターを順に完成させます",phaseName:`3/5 側面センター（${u.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"centers",goal:"残り4面のセンターをすべて揃える",explanation:"白・黄を壊さずに側面4面のセンターを完成させます。",steps:u.map(d=>({moveNotation:d,explanation:d.includes("w")?"横スライスで側面センターを合体":"側面を回してバーを揃える"}))})}const l=this.solveAllEdges(e,n);if(l.length>0){const h=Rn.optimize(l.join(" ")),u=h.split(/\s+/).filter(Boolean);u.length>0&&i.push({id:"dyn-4x4-p4-edges",title:`Step 4: エッジペアリング（${u.length}手）`,subtitle:"12組のエッジをすべて合体させて3×3化します",phaseName:`4/5 エッジ合体（${u.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"edges",goal:"12組のエッジをすべてペアリングする",explanation:"センターを保ちながら12組のエッジを合体させます。",steps:u.map(d=>({moveNotation:d,explanation:d.includes("w")?"スライス回転でエッジ合体＆センター復帰":"外層でエッジをセット＆退避"}))})}const c=this.solve3x3StageWithParity(e,n);if(c===null)return null;if(c.length>0){const h=Rn.optimize(c.join(" ")),u=h.split(/\s+/).filter(Boolean);u.length>0&&i.push({id:"dyn-4x4-p5-3x3",title:`Step 5: 3×3仕上げ＆パリティ解消（${u.length}手）`,subtitle:"Kociemba最短探索で6面完全完成へ！",phaseName:`5/5 3×3仕上げ（${u.length}手）`,category:"roadmap",cubeSize:4,algorithm:h,focusMode:"all",goal:"6面すべてを完全に揃える",explanation:"3×3として最短手順で6面完成へ導きます（必要に応じてパリティも自動解消）。",steps:u.map(d=>({moveNotation:d,explanation:d.includes("w")||d.startsWith("2")?"4×4パリティ解消アルゴリズム":"3×3最短仕上げ回転"}))})}const f=i.reduce((h,u)=>h+u.steps.length,0);return f===0?null:{totalMoves:f,items:i}}}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Ii;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(Ii||(Ii={}));class ro extends Error{constructor(t,e,n){super(t),this.message=t,this.code=e,this.data=n}}const kg=s=>{var t,e;return s!=null&&s.androidBridge?"android":!((e=(t=s==null?void 0:s.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||e===void 0)&&e.bridge?"ios":"web"},Gg=s=>{const t=s.CapacitorCustomPlatform||null,e=s.Capacitor||{},n=e.Plugins=e.Plugins||{},i=()=>t!==null?t.name:kg(s),r=()=>i()!=="web",a=h=>{const u=c.get(h);return!!(u!=null&&u.platforms.has(i())||o(h))},o=h=>{var u;return(u=e.PluginHeaders)===null||u===void 0?void 0:u.find(d=>d.name===h)},l=h=>s.console.error(h),c=new Map,f=(h,u={})=>{const d=c.get(h);if(d)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),d.proxy;const p=i(),v=o(h);let m;const g=async()=>(!m&&p in u?m=typeof u[p]=="function"?m=await u[p]():m=u[p]:t!==null&&!m&&"web"in u&&(m=typeof u.web=="function"?m=await u.web():m=u.web),m),x=(C,L)=>{var y,E;if(v){const D=v==null?void 0:v.methods.find(B=>L===B.name);if(D)return D.rtype==="promise"?B=>e.nativePromise(h,L.toString(),B):(B,V)=>e.nativeCallback(h,L.toString(),B,V);if(C)return(y=C[L])===null||y===void 0?void 0:y.bind(C)}else{if(C)return(E=C[L])===null||E===void 0?void 0:E.bind(C);throw new ro(`"${h}" plugin is not implemented on ${p}`,Ii.Unimplemented)}},_=C=>{let L;const y=(...E)=>{const D=g().then(B=>{const V=x(B,C);if(V){const $=V(...E);return L=$==null?void 0:$.remove,$}else throw new ro(`"${h}.${C}()" is not implemented on ${p}`,Ii.Unimplemented)});return C==="addListener"&&(D.remove=async()=>L()),D};return y.toString=()=>`${C.toString()}() { [capacitor code] }`,Object.defineProperty(y,"name",{value:C,writable:!1,configurable:!1}),y},M=_("addListener"),b=_("removeListener"),R=(C,L)=>{const y=M({eventName:C},L).then(B=>B),E=async()=>{const B=await y;await b({eventName:C,callbackId:B})},D=new Promise(B=>y.then(()=>B({remove:E})));return D.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await E()},D},w=new Proxy({},{get(C,L){switch(L){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return v?R:M;case"removeListener":return b;default:return _(L)}}});return n[h]=w,c.set(h,{name:h,proxy:w,platforms:new Set([...Object.keys(u),...v?[p]:[]])}),w};return e.convertFileSrc||(e.convertFileSrc=h=>h),e.getPlatform=i,e.handleError=l,e.isNativePlatform=r,e.isPluginAvailable=a,e.registerPlugin=f,e.Exception=ro,e.DEBUG=!!e.DEBUG,e.isLoggingEnabled=!!e.isLoggingEnabled,e},Hg=s=>s.Capacitor=Gg(s),ms=Hg(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),vr=ms.registerPlugin;class _a{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,e){let n=!1;this.listeners[t]||(this.listeners[t]=[],n=!0),this.listeners[t].push(e);const r=this.windowListeners[t];r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(t);const a=async()=>this.removeListener(t,e);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,e,n){const i=this.listeners[t];if(!i){if(n){let r=this.retainedEventArguments[t];r||(r=[]),r.push(e),this.retainedEventArguments[t]=r}return}i.forEach(r=>r(e))}hasListeners(t){var e;return!!(!((e=this.listeners[t])===null||e===void 0)&&e.length)}registerWindowListener(t,e){this.windowListeners[e]={registered:!1,windowEventName:t,pluginEventName:e,handler:n=>{this.notifyListeners(e,n)}}}unimplemented(t="not implemented"){return new ms.Exception(t,Ii.Unimplemented)}unavailable(t="not available"){return new ms.Exception(t,Ii.Unavailable)}async removeListener(t,e){const n=this.listeners[t];if(!n)return;const i=n.indexOf(e);i!==-1&&this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const e=this.retainedEventArguments[t];e&&(delete this.retainedEventArguments[t],e.forEach(n=>{this.notifyListeners(t,n)}))}}const Ll=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ul=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Vg extends _a{async getCookies(){const t=document.cookie,e={};return t.split(";").forEach(n=>{if(n.length<=0)return;let[i,r]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Ul(i).trim(),r=Ul(r).trim(),e[i]=r}),e}async setCookie(t){try{const e=Ll(t.key),n=Ll(t.value),i=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",r=(t.path||"/").replace("path=",""),a=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${e}=${n||""}${i}; path=${r}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const e of t)document.cookie=e.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}vr("CapacitorCookies",{web:()=>new Vg});const Wg=async s=>new Promise((t,e)=>{const n=new FileReader;n.onload=()=>{const i=n.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>e(i),n.readAsDataURL(s)}),Xg=(s={})=>{const t=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,r,a)=>(i[r]=s[t[a]],i),{})},$g=(s,t=!0)=>s?Object.entries(s).reduce((n,i)=>{const[r,a]=i;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=t?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=t?encodeURIComponent(a):a,l=`${r}=${o}`),`${n}&${l}`},"").substr(1):null,jg=(s,t={})=>{const e=Object.assign({method:s.method||"GET",headers:s.headers},t),i=Xg(s.headers)["content-type"]||"";if(typeof s.data=="string")e.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(s.data||{}))r.set(a,o);e.body=r.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const r=new FormData;if(s.data instanceof FormData)s.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(s.data))r.append(o,s.data[o]);e.body=r;const a=new Headers(e.headers);a.delete("content-type"),e.headers=a}else(i.includes("application/json")||typeof s.data=="object")&&(e.body=JSON.stringify(s.data));return e};class Yg extends _a{async request(t){const e=jg(t,t.webFetchExtra),n=$g(t.params,t.shouldEncodeUrlParams),i=n?`${t.url}?${n}`:t.url,r=await fetch(i,e),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?t:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await Wg(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const f={};return r.headers.forEach((h,u)=>{f[u]=h}),{data:l,headers:f,status:r.status,url:r.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}vr("CapacitorHttp",{web:()=>new Yg});var Dl;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(Dl||(Dl={}));var Fl;(function(s){s.StatusBar="StatusBar",s.NavigationBar="NavigationBar"})(Fl||(Fl={}));class Kg extends _a{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}vr("SystemBars",{web:()=>new Kg});const oo=vr("Solver4x4");class Zn{static isAvailable(){return ms.isNativePlatform()&&ms.isPluginAvailable("Solver4x4")}static async isReady(){if(!this.isAvailable())return!1;try{return!!(await oo.isReady()).ready}catch{return!1}}static warmup(){!this.isAvailable()||this.warmupStarted||(this.warmupStarted=!0,oo.warmup().catch(t=>{console.warn("[NativeSolver4x4] warmup warning:",t),this.warmupStarted=!1}))}static async solve(t,e="god"){return!this.isAvailable()||!t||t.length!==96?null:await oo.solve({facelet:t,mode:e})}}Y(Zn,"warmupStarted",!1);class qg{constructor(t,e){Y(this,"cube");Y(this,"rotator");Y(this,"scanner");Y(this,"solveMethod","optimal");this.cube=t,this.rotator=e,this.scanner=new ke(t)}async solveCurrentCubeAsync(t,e="god"){return this.scanner.isSolved()?{totalMoves:0,items:[]}:this.cube.size===3?this.solve3x3():this.cube.size===2?this.solve2x2():this.cube.size===4?this.solve4x4Async(t,e):null}solveCurrentCube(){return this.scanner.isSolved()?{totalMoves:0,items:[]}:this.cube.size===3?this.solve3x3():this.cube.size===2?this.solve2x2():this.cube.size===4?this.solve4x4():null}async solve4x4Async(t,e="god"){const n=performance.now();if(t&&t({current:0,total:1,percent:20,bestMovesCount:null,elapsedMs:0}),await new Promise(r=>setTimeout(r,25)),Zn.isAvailable())try{const r=this.scanner.scan4x4TPRString();if(r&&r.length===96){const a=await Zn.solve(r,e);if(a&&a.solution){const o=a.solution.trim().split(/\s+/).filter(f=>/^[1-4]?[URFDLB]w?[2']?$/i.test(f)),c=Rn.optimize(o.join(" ")).split(/\s+/).filter(Boolean);if(c.length>0){t&&t({current:1,total:1,percent:100,bestMovesCount:c.length,elapsedMs:Math.round(performance.now()-n)});const f=this.createLectureItem({id:"dyn-4x4-native-tpr",title:`4×4 最短解法（全${c.length}手）`,subtitle:"Three-Phase ネイティブ解析による最短6面完成手順",phaseName:`4×4 最短解法（全${c.length}手）`,category:"roadmap",cubeSize:4,algorithm:c.join(" "),focusMode:"all",goal:"4×4キューブを最短手数で一気に6面完全完成させる",explanation:`Android ネイティブの Three-Phase ソルバーにより導出された最短解法（全${c.length}手）です。`});return{totalMoves:c.length,items:[f]}}}}}catch(r){const a=String((r==null?void 0:r.message)||r||"");if(a.includes("Solver returned error"))return console.warn("[CubeSolver] Native 4x4 solver rejected invalid cube state:",a),null;console.warn("[CubeSolver] Native 4x4 solver failed, falling back to ReductionSolver4x4:",r)}const i=Pl.solve(this.cube);return i&&i.items.length>0?(t&&t({current:1,total:1,percent:100,bestMovesCount:i.totalMoves,elapsedMs:Math.round(performance.now()-n)}),{totalMoves:i.totalMoves,items:i.items}):null}solve2x2(){let t=[];try{const n=ls.extractCubeState(this.cube);if(ls.isStateSolved(n))return{totalMoves:0,items:[]};const i=ls.solve(n,11);i&&i.length>0&&(t=i,console.log(`[CubeSolver] 2×2 BFSステッカー直接解析で神の手発見: ${t.join(" ")}`))}catch(n){console.warn("[CubeSolver] 2×2 BFS solve warning:",n)}if(t.length===0&&this.rotator&&(t=this.rotator.tracker.getOptimizedSolution()),t.length===0)return console.warn("[CubeSolver] 2x2 solution not found for current cube state."),null;const e=[];return e.push(this.createLectureItem({id:"dyn-2x2-full",title:`🚀 2×2 完全ソルブ（全${t.length}手・神の手で6面完成！）`,subtitle:"どんな崩れ方からでも、全自動で最短ルート完成へナビゲート",phaseName:"【全自動ナビ】2×2完全完成一括ソルブ",category:"roadmap",cubeSize:2,algorithm:t.join(" "),focusMode:"all",goal:"2×2キューブを6面完全完成させる",explanation:`現在のキューブの配置から計算された全${t.length}手の最短手順です。「▶ 自動再生」を押せば一気に完成まで進みます！`,fingerTrickTips:"「1手進む」で指の動きをじっくり追うこともできます！"})),{totalMoves:t.length,items:e}}solve4x4(){const t=Pl.solve(this.cube);return!t||t.items.length===0?(console.warn("[CubeSolver] 4x4 ReductionSolver could not find a solution."),null):{totalMoves:t.totalMoves,items:t.items}}verifyMovesSolveCube(t){const e=this.cube.cloneWithStickers(),n=new pn(e),i=new ke(e);for(const r of t){const a=n.parseNotation(r);if(!a)return!1;n.applyMoveInstant(a)}return i.isSolved()}invertBasicMove(t){return t.endsWith("2")?t:t.endsWith("'")?t.slice(0,-1):`${t}'`}solve3x3(){const e=(this.rotator?this.rotator.tracker.getHistory():[]).join(" ");if(this.solveMethod==="optimal"&&e.trim().length>0)try{console.log("Solving 3x3 with Kociemba Two-Phase Algorithm for scramble:",e);const n=Zo.solve(e,"kociemba");if(n&&typeof n=="string"){const i=this.normalizeMoves(n);if(i.length>0&&this.verifyMovesSolveCube(i)){const r=[this.createLectureItem({id:"dyn-optimal-3x3",title:`👑 神の手・最短ソルブ（わずか全${i.length}手で6面完成！）`,subtitle:"Kociemba二段階探索アルゴリズムで、極限の最短ルートを一瞬で計算",phaseName:"【神の手・最少手数】Kociemba二段階探索",category:"roadmap",cubeSize:3,algorithm:i.join(" "),focusMode:"all",goal:"最小手数（神の数字＝20手前後）で一気に6面完成させる",explanation:`Herbert Kociembaの二段階探索アルゴリズムにより計算された極限の最短解法（全${i.length}手）です！「▶ 自動再生」でお楽しみください！`,fingerTrickTips:"再生速度を2.0xや4.0xにすると、あっという間に完成する爽快感を味わえます！"})];return{totalMoves:i.length,items:r}}else console.warn("Kociemba verification failed, falling back to CFOP sticker solver")}}catch(n){console.warn("Kociemba solve error, fallback to CFOP/Scanner:",n)}try{const n=this.scanner.getSolverInputString(),i=Ec(n,{partitioned:!0}),r=[];if(i.cross&&r.push(...this.normalizeMoves(i.cross.join(" "))),i.f2l&&i.f2l.forEach(l=>r.push(...this.normalizeMoves(l))),i.oll&&r.push(...this.normalizeMoves(i.oll)),i.pll&&r.push(...this.normalizeMoves(i.pll)),r.length===0||!this.verifyMovesSolveCube(r))return console.warn("[CubeSolver] 3x3 CFOP solution verification failed (possibly invalid sticker state)."),null;if(this.solveMethod==="optimal"&&r.every(l=>/^[UDLRFB][2']?$/.test(l)))try{const l=[...r].reverse().map(f=>this.invertBasicMove(f)).join(" "),c=Zo.solve(l,"kociemba");if(c&&typeof c=="string"){const f=this.normalizeMoves(c);if(f.length>0&&this.verifyMovesSolveCube(f)){const h=[this.createLectureItem({id:"dyn-optimal-3x3",title:`👑 神の手・最短ソルブ（わずか全${f.length}手で6面完成！）`,subtitle:"Kociemba二段階探索アルゴリズムで、極限の最短ルートを一瞬で計算",phaseName:"【神の手・最少手数】Kociemba二段階探索",category:"roadmap",cubeSize:3,algorithm:f.join(" "),focusMode:"all",goal:"最小手数（神の数字＝20手前後）で一気に6面完成させる",explanation:`現在の盤面から Kociemba アルゴリズムで算出した最短解法（全${f.length}手）です！`})];return{totalMoves:f.length,items:h}}}}catch(l){console.warn("[CubeSolver] Derived Kociemba optimization failed, using verified CFOP:",l)}const a=[];let o=0;if(a.push(this.createLectureItem({id:"dyn-cfop-full",title:`🚀 3×3 完全ソルブ（全${r.length}手で6面完全完成！）`,subtitle:"現在の崩れ状態から、全自動で一気に6面完成へナビゲート",phaseName:"【全自動ナビ】6面完全完成一括ソルブ",category:"roadmap",cubeSize:3,algorithm:r.join(" "),focusMode:"all",goal:"3×3キューブを6面完全完成させる",explanation:`現在のキューブの配置を解析し、CFOP法（クロス・F2L・OLL・PLL）の全${r.length}手で確実に6面完成まで導きます。「▶ 自動再生」を押せば一気に完成まで進みます！`,fingerTrickTips:"速度選択ボタン（2.0x, 4.0x）でお好みのスピードに切り替えてお楽しみください！"})),i.cross&&i.cross.length>0){const l=this.normalizeMoves(i.cross.join(" "));l.length>0&&(o+=l.length,a.push(this.createLectureItem({id:"dyn-cross",title:"🧩 ソルブ Step 1: 白の十字（クロス）",subtitle:"底面の白センターと側面の色を揃える",phaseName:"【フェーズ 1/4】白クロス完成",category:"roadmap",cubeSize:3,algorithm:l.join(" "),focusMode:"cross",goal:"底面に側面センターと一致した白の十字架を作る",explanation:"現在の崩れ状態から、白のエッジを底面へ集めて完璧な白クロスを作ります。",fingerTrickTips:"矢印やガイドの手順通りに1手ずつ確実に回しましょう。"})))}if(i.f2l&&i.f2l.length>0&&i.f2l.forEach((l,c)=>{const f=this.normalizeMoves(l);f.length>0&&(o+=f.length,a.push(this.createLectureItem({id:`dyn-f2l-${c+1}`,title:`🧩 ソルブ Step 2-${c+1}: F2L スロット (${c+1}/4)`,subtitle:"コーナーとエッジを合体させて下2層を埋める",phaseName:`【フェーズ 2/4】F2Lスロット ${c+1}/4`,category:"roadmap",cubeSize:3,algorithm:f.join(" "),focusMode:"second_layer",goal:`下2層のコーナーとエッジ（スロット ${c+1}）を揃える`,explanation:"上面でコーナーとエッジをペアにし、目的のスロットへ流し込みます。",fingerTrickTips:"右手・左手のリズムを意識してスムーズに流し込みましょう。"})))}),i.oll&&i.oll.trim().length>0){const l=this.normalizeMoves(i.oll);l.length>0&&(o+=l.length,a.push(this.createLectureItem({id:"dyn-oll",title:"🧩 ソルブ Step 3: 上面を黄色一色にする (OLL)",subtitle:"上面の角と辺の向きを一撃で揃える",phaseName:"【フェーズ 3/4】OLL上面一色",category:"roadmap",cubeSize:3,algorithm:l.join(" "),focusMode:"oll",goal:"上面の9マスすべてを黄色にする",explanation:"下2層を壊さずに上面の黄色を一気に揃えるアルゴリズムです。",fingerTrickTips:"流れるような一連の手順として一気に回すのがコツです。"})))}if(i.pll&&i.pll.trim().length>0){const l=this.normalizeMoves(i.pll);l.length>0&&(o+=l.length,a.push(this.createLectureItem({id:"dyn-pll",title:"🧩 ソルブ Step 4: 6面完全完成へ導く (PLL)",subtitle:"最後のパーツ位置を合わせ、感動のゴールへ！",phaseName:"【フェーズ 4/4】PLL完全完成",category:"roadmap",cubeSize:3,algorithm:l.join(" "),focusMode:"pll",goal:"すべての面の色を正しく一致させ、キューブを完成させる",explanation:"最後の仕上げです！このアルゴリズムを回し終えると、6面すべてが完全に揃います！",fingerTrickTips:"最後まで崩さず正確に回し切りましょう！"})))}return{totalMoves:o,items:a}}catch(n){console.error("CFOP solver error:",n);const i=this.rotator?this.rotator.tracker.getOptimizedSolution():[];return i.length>0?{totalMoves:i.length,items:[this.createLectureItem({id:"dyn-fallback",title:`🧩 完全完成ソルブ（全${i.length}手）`,subtitle:"操作履歴からの最短逆手順ナビゲーション",phaseName:"【全自動ナビ】完全完成",category:"roadmap",cubeSize:3,algorithm:i.join(" "),focusMode:"all",goal:"6面を完全完成させる",explanation:"崩れ状態から最短ルートで6面完成までナビゲートします。"})]}:(console.warn("[CubeSolver] 3x3 solver failed with no fallback available."),null)}}normalizeMoves(t){return t.replace(/MPRIME2/gi,"M2").replace(/MPRIME/gi,"M'").replace(/prime/gi,"'").replace(/[()[\]]/g," ").trim().split(/\s+/).filter(e=>e.length>0)}createLectureItem(t){const n=this.normalizeMoves(t.algorithm).map(i=>({moveNotation:i,explanation:`${i} を回転させます`}));return{...t,steps:n}}are4x4CentersSolved(t){var a;const e=t.cubieSize+t.gap,n=3/2,i=[{normal:new A(0,1,0),name:"U"},{normal:new A(0,-1,0),name:"D"},{normal:new A(0,0,1),name:"F"},{normal:new A(0,0,-1),name:"B"},{normal:new A(1,0,0),name:"R"},{normal:new A(-1,0,0),name:"L"}],r=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)];for(const o of i){const l=[];for(const c of t.cubies){const f=Math.round(c.position.x/e+n),h=Math.round(c.position.y/e+n),u=Math.round(c.position.z/e+n);let d=!1;if((o.name==="U"&&h===3&&(f===1||f===2)&&(u===1||u===2)||o.name==="D"&&h===0&&(f===1||f===2)&&(u===1||u===2)||o.name==="F"&&u===3&&(f===1||f===2)&&(h===1||h===2)||o.name==="B"&&u===0&&(f===1||f===2)&&(h===1||h===2)||o.name==="R"&&f===3&&(h===1||h===2)&&(u===1||u===2)||o.name==="L"&&f===0&&(h===1||h===2)&&(u===1||u===2))&&(d=!0),!(!d||!Array.isArray(c.material)))for(let p=0;p<c.material.length;p++){const m=(a=c.material[p].userData)==null?void 0:a.originalColor;if(!m||m===dt.INTERNAL)continue;r[p].clone().applyQuaternion(c.quaternion).normalize().dot(o.normal)>.8&&l.push(m)}}if(l.length!==4||!l.every(c=>c===l[0]))return!1}return!0}}const ue=["D","U","F","B","R","L"],xa=[{face:"D",name:"白",hex:"#f8fafc",darkText:!0},{face:"U",name:"黄",hex:"#ffd500",darkText:!0},{face:"F",name:"緑",hex:"#009b48"},{face:"B",name:"青",hex:"#0046ad"},{face:"R",name:"赤",hex:"#b71234"},{face:"L",name:"橙",hex:"#ff5800"}],ns={D:[95,0,0],U:[90,-10,85],F:[60,-60,45],B:[35,10,-55],R:[45,65,45],L:[65,45,75]};function Wn(s){const t=xa.find(e=>e.face===s);return t?t.hex:"#64748b"}function cs(s){const t=xa.find(e=>e.face===s);return t?t.name:s}function wc(s,t,e){let n=s/255,i=t/255,r=e/255;n=n>.04045?Math.pow((n+.055)/1.055,2.4):n/12.92,i=i>.04045?Math.pow((i+.055)/1.055,2.4):i/12.92,r=r>.04045?Math.pow((r+.055)/1.055,2.4):r/12.92;const a=(n*.4124564+i*.3575761+r*.1804375)/.95047,o=(n*.2126729+i*.7151522+r*.072175)/1,l=(n*.0193339+i*.119192+r*.9503041)/1.08883,c=m=>m>.008856?Math.cbrt(m):7.787*m+16/116,f=c(a),h=c(o),u=c(l),d=116*h-16,p=500*(f-h),v=200*(h-u);return[d,p,v]}function nr(s,t){const e=s[0]-t[0],n=s[1]-t[1],i=s[2]-t[2];return Math.sqrt(e*e+n*n+i*i)}function Zg(s,t,e){const n=s/255,i=t/255,r=e/255,a=Math.max(n,i,r),o=Math.min(n,i,r),l=a-o;let c=0;l!==0&&(a===n?c=(i-r)/l%6:a===i?c=(r-n)/l+2:c=(n-i)/l+4,c=Math.round(c*60),c<0&&(c+=360));const f=a===0?0:l/a,h=a;if(f<.28&&(h>.4||s>100&&t>100&&e>100&&a-o<.18))return"D";if(c>=175&&c<=265&&f>.22)return"B";if(c>=72&&c<175&&f>.22)return"F";if(c>=38&&c<72&&f>.24)return"U";if((c>=15&&c<38||c<15&&t>75&&s>140)&&f>.28)return"L";if((c<15||c>=335)&&f>.26)return"R";const u=wc(s,t,e);let d="F",p=1/0;for(const v of ue){const m=nr(u,ns[v]);m<p&&(p=m,d=v)}return d}function Jg(s,t){var m,g;const n=t*t,i=[];for(const x of ue)for(let _=0;_<t;_++)for(let M=0;M<t;M++){const b=((g=(m=s[x])==null?void 0:m[_])==null?void 0:g[M])??ns[x],R=t===3&&_===1&&M===1;i.push({face:x,r:_,c:M,lab:b,isPinnedCenter:R})}const r=i.length;if(t===3){const x=ue.map(R=>{var C,L;const w=(L=(C=s[R])==null?void 0:C[1])==null?void 0:L[1];return w?[...w]:[...ns[R]]}),_=new Array(r).fill(-1),M=[];for(let R=0;R<r;R++)i[R].isPinnedCenter?_[R]=ue.indexOf(i[R].face):M.push(R);const b=n-1;for(let R=0;R<15;R++){const w=[];for(const D of M)for(let B=0;B<6;B++)w.push({idx:D,cIdx:B,dist:nr(i[D].lab,x[B])});w.sort((D,B)=>D.dist-B.dist);const C=new Array(6).fill(0),L=new Set;for(const D of w)if(!L.has(D.idx)&&(C[D.cIdx]<b&&(_[D.idx]=D.cIdx,L.add(D.idx),C[D.cIdx]++),L.size===M.length))break;for(const D of M)if(!L.has(D)){let B=0;for(let V=1;V<6;V++)C[V]<C[B]&&(B=V);_[D]=B,C[B]++}const y=Array.from({length:6},()=>[0,0,0]),E=new Array(6).fill(0);for(let D=0;D<r;D++){const B=_[D],V=i[D].isPinnedCenter?2:1;y[B][0]+=i[D].lab[0]*V,y[B][1]+=i[D].lab[1]*V,y[B][2]+=i[D].lab[2]*V,E[B]+=V}for(let D=0;D<6;D++)E[D]>0&&(x[D]=[y[D][0]/E[D],y[D][1]/E[D],y[D][2]/E[D]])}return Il(i,_,ue,t)}let a=ue.map(x=>[...ns[x]]),o=new Array(r).fill(0);for(let x=0;x<15;x++){const _=[];for(let C=0;C<r;C++)for(let L=0;L<6;L++)_.push({idx:C,cIdx:L,dist:nr(i[C].lab,a[L])});_.sort((C,L)=>C.dist-L.dist);const M=new Array(6).fill(0),b=new Set,R=new Array(r).fill(-1);for(const C of _)if(!b.has(C.idx)&&(M[C.cIdx]<n&&(R[C.idx]=C.cIdx,b.add(C.idx),M[C.cIdx]++),b.size===r))break;for(let C=0;C<r;C++)if(R[C]===-1){let L=0;for(let y=1;y<6;y++)M[y]<M[L]&&(L=y);R[C]=L,M[L]++}o=R;const w=Array.from({length:6},()=>[0,0,0]);for(let C=0;C<r;C++){const L=o[C];w[L][0]+=i[C].lab[0],w[L][1]+=i[C].lab[1],w[L][2]+=i[C].lab[2]}for(let C=0;C<6;C++)M[C]>0&&(w[C][0]/=M[C],w[C][1]/=M[C],w[C][2]/=M[C]);a=w}const l=ue.map(x=>ns[x]),c=Array.from({length:6},(x,_)=>Array.from({length:6},(M,b)=>nr(a[_],l[b]))),f=new Array(6).fill(!1),h=new Array(6).fill(0);let u=[0,1,2,3,4,5],d=1/0;const p=(x,_)=>{if(!(_>=d)){if(x===6){d=_,u=[...h];return}for(let M=0;M<6;M++)f[M]||(f[M]=!0,h[x]=M,p(x+1,_+c[x][M]),f[M]=!1)}};p(0,0);const v=u.map(x=>ue[x]);return Il(i,o,v,t)}function Il(s,t,e,n){const i={U:Array.from({length:n},()=>new Array(n).fill("U")),D:Array.from({length:n},()=>new Array(n).fill("D")),F:Array.from({length:n},()=>new Array(n).fill("F")),B:Array.from({length:n},()=>new Array(n).fill("B")),R:Array.from({length:n},()=>new Array(n).fill("R")),L:Array.from({length:n},()=>new Array(n).fill("L"))};for(let r=0;r<s.length;r++){const{face:a,r:o,c:l}=s[r];i[a][o][l]=e[t[r]]}return i}function Ol(s,t){const e=t*t,n={D:0,U:0,F:0,B:0,R:0,L:0};for(const a of ue){const o=s[a];if(!o||o.length!==t)return{counts:n,expected:e,isValid:!1,errorMessage:`${a}面のデータが不足しています`};for(let l=0;l<t;l++){if(!o[l]||o[l].length!==t)return{counts:n,expected:e,isValid:!1,errorMessage:`${a}面の行データが不足しています`};for(let c=0;c<t;c++){const f=o[l][c];if(n[f]===void 0)return{counts:n,expected:e,isValid:!1,errorMessage:"未確定のマスがあります"};n[f]++}}}const i=[],r=[];for(const a of ue){const o=n[a]-e;o>0?i.push(`${cs(a)}(${n[a]}/${e})`):o<0&&r.push(`${cs(a)}(${n[a]}/${e})`)}if(i.length>0||r.length>0){const a=[];return i.length>0&&a.push(`多い: ${i.join("・")}`),r.length>0&&a.push(`不足: ${r.join("・")}`),{counts:n,expected:e,isValid:!1,errorMessage:`各色ちょうど${e}マス必要です（${a.join(" / ")}）`}}if(t===3){const a=[];for(const o of ue)s[o][1][1]!==o&&a.push(`${o}面中央は${cs(o)}`);if(a.length>0)return{counts:n,expected:e,isValid:!1,errorMessage:`3×3は各面の中央色を基準色に揃えてください（${a[0]}）`}}return{counts:n,expected:e,isValid:!0,errorMessage:null}}const Qg=[[["U",2,2],["R",0,0],["F",0,2]],[["U",2,0],["F",0,0],["L",0,2]],[["U",0,0],["L",0,0],["B",0,2]],[["U",0,2],["B",0,0],["R",0,2]],[["D",0,2],["F",2,2],["R",2,0]],[["D",0,0],["L",2,2],["F",2,0]],[["D",2,0],["B",2,2],["L",2,0]],[["D",2,2],["R",2,2],["B",2,0]]],t0=[["U","R","F"],["U","F","L"],["U","L","B"],["U","B","R"],["D","F","R"],["D","L","F"],["D","B","L"],["D","R","B"]],e0=[[["U",2,1],["F",0,1]],[["U",1,2],["R",0,1]],[["U",0,1],["B",0,1]],[["U",1,0],["L",0,1]],[["D",0,1],["F",2,1]],[["D",1,2],["R",2,1]],[["D",2,1],["B",2,1]],[["D",1,0],["L",2,1]],[["F",1,2],["R",1,0]],[["F",1,0],["L",1,2]],[["B",1,0],["R",1,2]],[["B",1,2],["L",1,0]]],n0=[["U","F"],["U","R"],["U","B"],["U","L"],["D","F"],["D","R"],["D","B"],["D","L"],["F","R"],["F","L"],["B","R"],["B","L"]];function dn(s,t=1){const e=(t%4+4)%4;let n=s.map(r=>[...r]);const i=n.length;for(let r=0;r<e;r++){const a=Array.from({length:i},()=>new Array(i));for(let o=0;o<i;o++)for(let l=0;l<i;l++)a[l][i-1-o]=n[o][l];n=a}return n}function Tc(s){return s.map(t=>[...t].reverse())}function Rc(s){return[...s].reverse().map(t=>[...t])}function yi(s){const t={};for(const e of ue)t[e]=s[e].map(n=>[...n]);return t}function Nl(s){const t=new Array(s.length).fill(!1);let e=0;for(let n=0;n<s.length;n++){if(t[n])continue;let i=0,r=n;for(;!t[r];)t[r]=!0,r=s[r],i++;i>1&&(e+=i-1)}return e%2}function js(s){var o,l;for(const c of ue)if(((l=(o=s[c])==null?void 0:o[1])==null?void 0:l[1])!==c)return!1;const t=[],e=new Set;let n=0;for(let c=0;c<8;c++){const[f,h,u]=Qg[c],d=s[f[0]][f[1]][f[2]],p=s[h[0]][h[1]][h[2]],v=s[u[0]][u[1]][u[2]];let m=-1,g=0;const x=[d,p,v];for(let _=0;_<3;_++){const M=x[_],b=x[(_+1)%3],R=x[(_+2)%3];for(let w=0;w<8;w++){const C=t0[w];if(C[0]===M&&C[1]===b&&C[2]===R){m=w,g=_;break}}if(m!==-1)break}if(m===-1||e.has(m))return!1;e.add(m),t.push(m),n+=g}if(n%3!==0)return!1;const i=[],r=new Set;let a=0;for(let c=0;c<12;c++){const[f,h]=e0[c],u=s[f[0]][f[1]][f[2]],d=s[h[0]][h[1]][h[2]];let p=-1,v=0;for(let m=0;m<12;m++){const g=n0[m];if(g[0]===u&&g[1]===d){p=m,v=0;break}if(g[0]===d&&g[1]===u){p=m,v=1;break}}if(p===-1||r.has(p))return!1;r.add(p),i.push(p),a+=v}return a%2!==0?!1:Nl(t)===Nl(i)}function i0(s){if(js(s))return{faces:yi(s),fixed:!1,description:null};for(let e=0;e<4;e++)for(let n=0;n<4;n++){if(e===0&&n===0)continue;const i=yi(s);if(e>0&&(i.U=dn(i.U,e)),n>0&&(i.D=dn(i.D,n)),js(i))return{faces:i,fixed:!0,description:"上面・下面の向きを自動補正しました"}}for(const e of ue)for(let n=1;n<4;n++){const i=yi(s);if(i[e]=dn(i[e],n),js(i))return{faces:i,fixed:!0,description:`${e}面の向きを自動補正しました`}}const t=[{name:"左右反転",fn:e=>Tc(e)},{name:"上下反転（さかさま）",fn:e=>Rc(e)},{name:"180°さかさま",fn:e=>dn(e,2)},{name:"90°回転",fn:e=>dn(e,1)},{name:"270°回転",fn:e=>dn(e,3)}];for(const e of t){const n=yi(s);for(const i of ue)n[i]=e.fn(n[i]);for(let i=0;i<4;i++)for(let r=0;r<4;r++){const a=yi(n);if(i>0&&(a.U=dn(a.U,i)),r>0&&(a.D=dn(a.D,r)),js(a))return{faces:a,fixed:!0,description:`カメラの${e.name}を自動補正しました`}}}return{faces:yi(s),fixed:!1,description:null}}const We=[{face:"F",shortJa:"F 前",nameJa:"前面 (F)",centerColorJa:"緑",colorHex:"#009b48",guide3x3:"緑センターを手前に（上が黄・下が白）",guideOther:"好きな面を手前にして撮影（基準の前面）",edges3x3:{top:"上: 黄(U)",bottom:"下: 白(D)",left:"左: 橙(L)",right:"右: 赤(R)"},edgesOther:{top:"上: 上面",bottom:"下: 下面",left:"左: 左面",right:"右: 右面"}},{face:"R",shortJa:"R 右",nameJa:"右面 (R)",centerColorJa:"赤",colorHex:"#b71234",guide3x3:"左へ90°回し、赤センターを手前に",guideOther:"そのまま左へ90°回して右側面を手前に",edges3x3:{top:"上: 黄(U)",bottom:"下: 白(D)",left:"左: 緑(F)",right:"右: 青(B)"},edgesOther:{top:"上: 上面",bottom:"下: 下面",left:"左: 前面",right:"右: 後面"}},{face:"B",shortJa:"B 後",nameJa:"後面 (B)",centerColorJa:"青",colorHex:"#0046ad",guide3x3:"さらに左へ90°回し、青センターを手前に",guideOther:"さらに左へ90°回して後面を手前に",edges3x3:{top:"上: 黄(U)",bottom:"下: 白(D)",left:"左: 赤(R)",right:"右: 橙(L)"},edgesOther:{top:"上: 上面",bottom:"下: 下面",left:"左: 右面",right:"右: 左面"}},{face:"L",shortJa:"L 左",nameJa:"左面 (L)",centerColorJa:"橙",colorHex:"#ff5800",guide3x3:"さらに左へ90°回し、橙センターを手前に",guideOther:"さらに左へ90°回して左側面を手前に",edges3x3:{top:"上: 黄(U)",bottom:"下: 白(D)",left:"左: 青(B)",right:"右: 緑(F)"},edgesOther:{top:"上: 上面",bottom:"下: 下面",left:"左: 後面",right:"右: 前面"}},{face:"U",shortJa:"U 上",nameJa:"上面 (U)",centerColorJa:"黄",colorHex:"#ffd500",guide3x3:"緑面を手前に戻してから、手前へ90°倒す（黄）",guideOther:"最初の前面(F)に戻し、手前へ90°倒して上面を手前に",edges3x3:{top:"上: 青(B)",bottom:"下: 緑(F)",left:"左: 橙(L)",right:"右: 赤(R)"},edgesOther:{top:"上: 後面",bottom:"下: 前面",left:"左: 左面",right:"右: 右面"}},{face:"D",shortJa:"D 下",nameJa:"下面 (D)",centerColorJa:"白",colorHex:"#f8fafc",guide3x3:"緑面を手前にして奥へ90°起こす（白）",guideOther:"最初の前面(F)から奥へ90°起こして下面を手前に",edges3x3:{top:"上: 緑(F)",bottom:"下: 青(B)",left:"左: 橙(L)",right:"右: 赤(R)"},edgesOther:{top:"上: 前面",bottom:"下: 後面",left:"左: 左面",right:"右: 右面"}}];class s0{constructor(t=3){Y(this,"cubeSize",3);Y(this,"initializedForSize",null);Y(this,"activeTab","camera");Y(this,"currentStepIndex",0);Y(this,"activeBrushColor","F");Y(this,"scannedFaces");Y(this,"isFaceCaptured");Y(this,"capturedLabs");Y(this,"manualOverrides",new Set);Y(this,"modalEl",null);Y(this,"videoEl",null);Y(this,"displayCanvas",null);Y(this,"sampleCanvas",null);Y(this,"mediaStream",null);Y(this,"animFrameId",null);Y(this,"videoDevices",[]);Y(this,"currentDeviceId");Y(this,"torchSupported",!1);Y(this,"torchEnabled",!1);Y(this,"mirrorVideo",!1);Y(this,"videoRotationDeg",0);Y(this,"cameraErrorMessage",null);Y(this,"onApplyFaces",null);this.cubeSize=t,this.resetFacesState(t)}resetFacesState(t){this.cubeSize=t,this.initializedForSize=t,this.scannedFaces={U:Array.from({length:t},()=>new Array(t).fill("U")),D:Array.from({length:t},()=>new Array(t).fill("D")),F:Array.from({length:t},()=>new Array(t).fill("F")),B:Array.from({length:t},()=>new Array(t).fill("B")),R:Array.from({length:t},()=>new Array(t).fill("R")),L:Array.from({length:t},()=>new Array(t).fill("L"))},this.isFaceCaptured={F:!1,R:!1,B:!1,L:!1,U:!1,D:!1},this.capturedLabs={F:null,R:null,B:null,L:null,U:null,D:null},this.manualOverrides.clear(),this.currentStepIndex=0}async open(t){this.initializedForSize!==t&&this.resetFacesState(t),this.cameraErrorMessage=null,this.activeTab="camera",this.createDOM(),this.switchTab("camera"),this.renderStepUI(),this.renderEditView(),await this.startCamera(this.currentDeviceId),this.modalEl&&(this.cameraErrorMessage?this.switchTab("edit"):this.startDetectionLoop())}close(){this.stopDetectionLoop(),this.stopCamera(),this.modalEl&&this.modalEl.parentElement&&this.modalEl.parentElement.removeChild(this.modalEl),this.modalEl=null,this.videoEl=null,this.displayCanvas=null,this.sampleCanvas=null}createDOM(){var e,n,i,r,a,o,l,c,f,h,u,d,p,v,m,g,x;this.modalEl&&this.close();const t=document.createElement("div");t.className="cam-modal",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","カメラ読み取り・色入力"),t.innerHTML=`
      <div class="cam-shell">
        <header class="cam-header">
          <div class="cam-title-group">
            <span class="cam-title">カメラ読取・色入力</span>
            <span class="cam-size-badge">${this.cubeSize}×${this.cubeSize}</span>
          </div>
          <div class="cam-header-actions">
            <button type="button" id="cam-mirror-btn" class="cam-icon-btn ${this.mirrorVideo?"active":""}" title="映像を左右反転">⇄</button>
            <button type="button" id="cam-rotate-btn" class="cam-icon-btn ${this.videoRotationDeg!==0?"active":""}" title="映像を90°回転">↻</button>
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
          ${We.map((_,M)=>`
            <button type="button" class="cam-step-pill ${M===0?"active":""}" data-step="${M}">
              <span class="cam-step-dot" style="background-color: ${_.colorHex};"></span>
              <span class="cam-step-name">${_.shortJa}</span>
              <span class="cam-step-check" id="cam-check-${_.face}"></span>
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
              ${xa.map(_=>`
                <button
                  type="button"
                  class="cam-swatch ${_.face===this.activeBrushColor?"active":""} ${_.darkText?"dark-text":""}"
                  data-color="${_.face}"
                  style="background-color: ${_.hex};"
                >
                  <span class="cam-swatch-name">${_.name}</span>
                  <span class="cam-swatch-count" id="cam-count-${_.face}">0/${this.cubeSize*this.cubeSize}</span>
                </button>
              `).join("")}
            </div>
          </div>

          <div class="cam-utility-row">
            <button type="button" id="cam-face-rot-btn" class="cam-mini-btn" title="選択中の面を時計回りに90°回転">↻ 90°</button>
            <button type="button" id="cam-face-fliph-btn" class="cam-mini-btn" title="選択中の面を左右反転">⇄ 左右</button>
            <button type="button" id="cam-face-flipv-btn" class="cam-mini-btn" title="選択中の面を上下反転">⇅ 上下</button>
            <button type="button" id="cam-recluster-btn" class="cam-mini-btn" style="display: none;">✨ 色最適化</button>
            <button type="button" id="cam-reset-faces-btn" class="cam-mini-btn">↺ リセット</button>
          </div>
        </section>

        <footer class="cam-footer">
          <div id="cam-validation-msg" class="cam-validation-msg"></div>
          <button type="button" id="cam-apply-btn" class="cam-apply-btn" disabled>▶ 3Dキューブに反映して解く</button>
        </footer>
      </div>
    `,document.body.appendChild(t),this.modalEl=t,this.videoEl=t.querySelector(".cam-hidden-video"),this.displayCanvas=t.querySelector("#cam-display-canvas"),this.sampleCanvas=document.createElement("canvas"),this.sampleCanvas.width=480,this.sampleCanvas.height=480,(e=t.querySelector("#cam-close-btn"))==null||e.addEventListener("click",()=>this.close()),(n=t.querySelector("#cam-tab-camera"))==null||n.addEventListener("click",()=>this.switchTab("camera")),(i=t.querySelector("#cam-tab-edit"))==null||i.addEventListener("click",()=>this.switchTab("edit")),(r=t.querySelector("#cam-mirror-btn"))==null||r.addEventListener("click",()=>{var _;this.mirrorVideo=!this.mirrorVideo,(_=t.querySelector("#cam-mirror-btn"))==null||_.classList.toggle("active",this.mirrorVideo)}),(a=t.querySelector("#cam-rotate-btn"))==null||a.addEventListener("click",()=>{var _;this.videoRotationDeg=(this.videoRotationDeg+90)%360,(_=t.querySelector("#cam-rotate-btn"))==null||_.classList.toggle("active",this.videoRotationDeg!==0)}),(o=t.querySelector("#cam-torch-btn"))==null||o.addEventListener("click",()=>this.toggleTorch()),(l=t.querySelector("#cam-switch-btn"))==null||l.addEventListener("click",()=>this.switchNextCamera()),(c=t.querySelector("#cam-prev-btn"))==null||c.addEventListener("click",()=>this.goToStep(this.currentStepIndex-1)),(f=t.querySelector("#cam-next-btn"))==null||f.addEventListener("click",()=>this.goToStep(this.currentStepIndex+1)),(h=t.querySelector("#cam-capture-btn"))==null||h.addEventListener("click",()=>this.captureCurrentFace()),(u=t.querySelector("#cam-retake-btn"))==null||u.addEventListener("click",()=>{this.switchTab("camera")}),(d=t.querySelector("#cam-face-rot-btn"))==null||d.addEventListener("click",()=>this.transformCurrentFace("rot90")),(p=t.querySelector("#cam-face-fliph-btn"))==null||p.addEventListener("click",()=>this.transformCurrentFace("flipH")),(v=t.querySelector("#cam-face-flipv-btn"))==null||v.addEventListener("click",()=>this.transformCurrentFace("flipV")),(m=t.querySelector("#cam-recluster-btn"))==null||m.addEventListener("click",()=>{this.runAutoClustering(!0)}),(g=t.querySelector("#cam-reset-faces-btn"))==null||g.addEventListener("click",()=>{this.resetFacesState(this.cubeSize),this.renderStepUI(),this.renderEditView()}),(x=t.querySelector("#cam-apply-btn"))==null||x.addEventListener("click",()=>this.applyAndSolve()),t.querySelectorAll(".cam-step-pill").forEach(_=>{_.addEventListener("click",()=>{const M=Number(_.dataset.step||0);this.goToStep(M)})}),t.querySelectorAll(".cam-swatch").forEach(_=>{_.addEventListener("click",()=>{const M=_.dataset.color;this.activeBrushColor=M,t.querySelectorAll(".cam-swatch").forEach(b=>b.classList.toggle("active",b===_))})})}switchTab(t){if(this.activeTab=t,!this.modalEl)return;const e=this.modalEl.querySelector("#cam-tab-camera"),n=this.modalEl.querySelector("#cam-tab-edit"),i=this.modalEl.querySelector("#cam-view-camera"),r=this.modalEl.querySelector("#cam-view-edit");e==null||e.classList.toggle("active",t==="camera"),e==null||e.setAttribute("aria-selected",String(t==="camera")),n==null||n.classList.toggle("active",t==="edit"),n==null||n.setAttribute("aria-selected",String(t==="edit")),i&&(i.style.display=t==="camera"?"flex":"none"),r&&(r.style.display=t==="edit"?"flex":"none");const a=this.modalEl.querySelector("#cam-fallback-banner");a&&(this.cameraErrorMessage&&t==="edit"?(a.textContent=this.cameraErrorMessage,a.style.display="block"):a.style.display="none"),t==="edit"?this.renderEditView():!this.cameraErrorMessage&&!this.animFrameId&&this.startDetectionLoop()}goToStep(t){t<0||t>=We.length||(this.currentStepIndex=t,this.renderStepUI(),this.activeTab==="edit"&&this.renderEditView())}renderStepUI(){if(!this.modalEl)return;const t=We[this.currentStepIndex],e=this.modalEl.querySelector("#cam-guide-title"),n=this.modalEl.querySelector("#cam-guide-sub");e&&(e.innerHTML=`<span class="cam-guide-dot" style="background:${t.colorHex}"></span> ${this.currentStepIndex+1}/6 ${t.nameJa}`),n&&(n.textContent=this.cubeSize===3?t.guide3x3:t.guideOther),this.modalEl.querySelectorAll(".cam-step-pill").forEach((a,o)=>{a.classList.toggle("active",o===this.currentStepIndex);const l=We[o].face;a.classList.toggle("done",this.isFaceCaptured[l]);const c=a.querySelector(".cam-step-check");c&&(c.textContent=this.isFaceCaptured[l]?"✓":"")});const i=this.modalEl.querySelector("#cam-prev-btn"),r=this.modalEl.querySelector("#cam-next-btn");i&&(i.disabled=this.currentStepIndex===0),r&&(r.disabled=this.currentStepIndex===We.length-1),this.updateValidationUI()}async startCamera(t){if(this.stopCamera(),typeof navigator>"u"||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){this.cameraErrorMessage="この環境ではカメラを利用できません。下の展開図から手動で色を入力してください。";return}const e={video:t?{deviceId:{exact:t},width:{ideal:1080},height:{ideal:1080}}:{facingMode:{ideal:"environment"},width:{ideal:1080},height:{ideal:1080}},audio:!1};try{this.mediaStream=await navigator.mediaDevices.getUserMedia(e),this.videoEl&&(this.videoEl.srcObject=this.mediaStream,await this.videoEl.play()),this.cameraErrorMessage=null,await this.refreshCameraCapabilities()}catch(n){console.warn("[MobileCameraScanner] getUserMedia failed:",n),this.cameraErrorMessage="カメラへのアクセスが許可されていないか利用できません。下の展開図とパレットで手動入力できます。"}}stopCamera(){this.torchEnabled=!1,this.torchSupported=!1,this.mediaStream&&(this.mediaStream.getTracks().forEach(t=>t.stop()),this.mediaStream=null)}async refreshCameraCapabilities(){var t,e,n;if(this.modalEl)try{const i=await navigator.mediaDevices.enumerateDevices();this.videoDevices=i.filter(f=>f.kind==="videoinput");const r=(t=this.mediaStream)==null?void 0:t.getVideoTracks()[0],a=(e=r==null?void 0:r.getSettings)==null?void 0:e.call(r);this.currentDeviceId=a==null?void 0:a.deviceId;const o=this.modalEl.querySelector("#cam-switch-btn");o&&(o.style.display=this.videoDevices.length>1?"inline-flex":"none");const l=((n=r==null?void 0:r.getCapabilities)==null?void 0:n.call(r))||{};this.torchSupported=!!l.torch;const c=this.modalEl.querySelector("#cam-torch-btn");c&&(c.style.display=this.torchSupported?"inline-flex":"none",c.classList.toggle("active",this.torchEnabled))}catch{}}async switchNextCamera(){if(this.videoDevices.length<=1)return;const e=(this.videoDevices.findIndex(n=>n.deviceId===this.currentDeviceId)+1)%this.videoDevices.length;await this.startCamera(this.videoDevices[e].deviceId)}async toggleTorch(){var e,n,i;if(!this.torchSupported||!this.mediaStream)return;const t=this.mediaStream.getVideoTracks()[0];if(t)try{const r=!this.torchEnabled;await t.applyConstraints({advanced:[{torch:r}]}),this.torchEnabled=r,(n=(e=this.modalEl)==null?void 0:e.querySelector("#cam-torch-btn"))==null||n.classList.toggle("active",r)}catch{this.torchSupported=!1;const r=(i=this.modalEl)==null?void 0:i.querySelector("#cam-torch-btn");r&&(r.style.display="none")}}startDetectionLoop(){this.stopDetectionLoop();const t=()=>{this.modalEl&&(this.activeTab==="camera"&&this.drawCameraFrameAndOverlay(),this.animFrameId=requestAnimationFrame(t))};this.animFrameId=requestAnimationFrame(t)}stopDetectionLoop(){this.animFrameId!==null&&(cancelAnimationFrame(this.animFrameId),this.animFrameId=null)}drawCameraFrameAndOverlay(){if(!this.videoEl||!this.displayCanvas||!this.sampleCanvas)return null;const t=this.displayCanvas.getContext("2d"),e=this.sampleCanvas.getContext("2d",{willReadFrequently:!0});if(!t||!e)return null;const n=480;this.displayCanvas.width!==n&&(this.displayCanvas.width=n),this.displayCanvas.height!==n&&(this.displayCanvas.height=n),this.sampleCanvas.width!==n&&(this.sampleCanvas.width=n),this.sampleCanvas.height!==n&&(this.sampleCanvas.height=n);const i=this.videoEl.videoWidth,r=this.videoEl.videoHeight;t.fillStyle="#0b111b",t.fillRect(0,0,n,n);const a=this.videoEl.readyState>=2&&i>0&&r>0;if(a){const x=Math.min(i,r),_=(i-x)/2,M=(r-x)/2;e.save(),e.clearRect(0,0,n,n),e.translate(n/2,n/2),this.videoRotationDeg!==0&&e.rotate(this.videoRotationDeg*Math.PI/180),this.mirrorVideo&&e.scale(-1,1),e.drawImage(this.videoEl,_,M,x,x,-n/2,-n/2,n,n),e.restore(),t.drawImage(this.sampleCanvas,0,0)}const o=Math.round(n*.72),l=Math.round((n-o)/2),c=Math.round((n-o)/2),f=o/this.cubeSize;t.fillStyle="rgba(8, 12, 20, 0.56)",t.fillRect(0,0,n,c),t.fillRect(0,c+o,n,n-(c+o)),t.fillRect(0,c,l,o),t.fillRect(l+o,c,n-(l+o),o),t.strokeStyle="#38bdf8",t.lineWidth=3,t.strokeRect(l,c,o,o),t.lineWidth=1.5,t.strokeStyle="rgba(56, 189, 248, 0.8)";for(let x=1;x<this.cubeSize;x++){const _=Math.round(x*f);t.beginPath(),t.moveTo(l+_,c),t.lineTo(l+_,c+o),t.stroke(),t.beginPath(),t.moveTo(l,c+_),t.lineTo(l+o,c+_),t.stroke()}const h=We[this.currentStepIndex];if(this.cubeSize===3){const _={F:{top:"U",bottom:"D",left:"L",right:"R"},R:{top:"U",bottom:"D",left:"F",right:"B"},B:{top:"U",bottom:"D",left:"R",right:"L"},L:{top:"U",bottom:"D",left:"B",right:"F"},U:{top:"B",bottom:"F",left:"L",right:"R"},D:{top:"F",bottom:"B",left:"L",right:"R"}}[h.face],M=8,b=24,R=o-b*2;t.fillStyle=Wn(_.top),t.fillRect(l+b,c-M-4,R,M),t.fillStyle=Wn(_.bottom),t.fillRect(l+b,c+o+4,R,M),t.fillStyle=Wn(_.left),t.fillRect(l-M-4,c+b,M,R),t.fillStyle=Wn(_.right),t.fillRect(l+o+4,c+b,M,R)}const u=this.cubeSize===3?h.edges3x3:h.edgesOther;if(t.font='bold 14px "Noto Sans JP", sans-serif',t.fillStyle="#e2e8f0",t.textAlign="center",t.textBaseline="middle",t.fillText(u.top,n/2,c/2-4),t.fillText(u.bottom,n/2,c+o+(n-(c+o))/2+4),t.save(),t.translate(l/2-4,n/2),t.rotate(-Math.PI/2),t.fillText(u.left,0,0),t.restore(),t.save(),t.translate(l+o+(n-(l+o))/2+4,n/2),t.rotate(Math.PI/2),t.fillText(u.right,0,0),t.restore(),!a)return t.font='600 16px "Noto Sans JP", sans-serif',t.fillStyle="#94a3b8",t.fillText("カメラ映像を待機中...",n/2,n/2),null;const p=e.getImageData(l,c,o,o).data,v=Math.max(4,Math.floor(f*.18)),m=[],g=[];for(let x=0;x<this.cubeSize;x++){const _=[],M=[];for(let b=0;b<this.cubeSize;b++){const R=Math.floor(b*f+f/2),w=Math.floor(x*f+f/2),C=Math.max(0,R-v),L=Math.min(o-1,R+v),y=Math.max(0,w-v),E=Math.min(o-1,w+v);let D=0,B=0,V=0,$=0;for(let Yt=y;Yt<=E;Yt++){const Q=Yt*o;for(let st=C;st<=L;st++){const _t=(Q+st)*4;D+=p[_t],B+=p[_t+1],V+=p[_t+2],$++}}const W=$>0?D/$:128,tt=$>0?B/$:128,j=$>0?V/$:128,ot=this.cubeSize===3&&x===1&&b===1?h.face:Zg(W,tt,j);_.push(ot),M.push(wc(W,tt,j));const vt=l+R,wt=c+w,Vt=Math.max(12,f*.2);t.beginPath(),t.arc(vt,wt,Vt,0,Math.PI*2),t.fillStyle=Wn(ot),t.fill(),t.lineWidth=2,t.strokeStyle=ot==="D"?"#0f172a":"#ffffff",t.stroke(),t.font=`bold ${Math.max(11,Math.floor(Vt*.95))}px "Noto Sans JP", sans-serif`,t.fillStyle=ot==="D"||ot==="U"?"#0f172a":"#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(cs(ot),vt,wt)}m.push(_),g.push(M)}return{faces:m,labs:g}}captureCurrentFace(){var l;const t=this.drawCameraFrameAndOverlay();if(!t)return;const n=We[this.currentStepIndex].face;for(let c=0;c<this.cubeSize;c++)for(let f=0;f<this.cubeSize;f++)this.manualOverrides.has(`${n}:${c}:${f}`)||(this.scannedFaces[n][c][f]=t.faces[c][f]);this.capturedLabs[n]=t.labs,this.isFaceCaptured[n]=!0;try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(14)}catch{}const i=(l=this.modalEl)==null?void 0:l.querySelector("#cam-flash");if(i&&(i.classList.remove("active"),i.offsetWidth,i.classList.add("active")),this.renderStepUI(),this.renderEditView(),ue.every(c=>this.capturedLabs[c]!==null)){this.runAutoClustering(!1),setTimeout(()=>{this.modalEl&&this.switchTab("edit")},260);return}const a=We.findIndex((c,f)=>f>this.currentStepIndex&&!this.isFaceCaptured[c.face]),o=a!==-1?a:We.findIndex(c=>!this.isFaceCaptured[c.face]);o!==-1&&o!==this.currentStepIndex&&setTimeout(()=>{this.modalEl&&this.goToStep(o)},260)}runAutoClustering(t){const e={};for(const i of ue){const r=this.capturedLabs[i];if(!r)return;e[i]=r}t&&this.manualOverrides.clear();const n=Jg(e,this.cubeSize);for(const i of ue)for(let r=0;r<this.cubeSize;r++)for(let a=0;a<this.cubeSize;a++)this.manualOverrides.has(`${i}:${r}:${a}`)||(this.scannedFaces[i][r][a]=n[i][r][a]);this.renderStepUI(),this.renderEditView()}renderEditView(){if(!this.modalEl)return;const t=this.modalEl.querySelector("#cam-net-wrap"),e=this.modalEl.querySelector("#cam-zoom-grid"),n=this.modalEl.querySelector("#cam-zoom-label"),i=this.modalEl.querySelector("#cam-recluster-btn"),r=We[this.currentStepIndex],a=r.face;if(i){const o=ue.every(l=>this.capturedLabs[l]!==null);i.style.display=o?"inline-flex":"none"}if(n&&(n.textContent=`${r.nameJa} を編集中`),t){const o=[[null,"U",null,null],["L","F","R","B"],[null,"D",null,null]];let l='<div class="cam-net-grid">';for(let c=0;c<3;c++){l+='<div class="cam-net-row">';for(let f=0;f<4;f++){const h=o[c][f];if(!h)l+='<div class="cam-net-cell empty"></div>';else{const u=h===a,d=this.scannedFaces[h];l+=`
              <button type="button" class="cam-net-cell ${u?"active":""}" data-face="${h}" aria-label="${h}面を選択">
                <span class="cam-net-tag">${h}</span>
                <div class="cam-net-mini" style="grid-template-columns: repeat(${this.cubeSize}, 1fr);">
                  ${d.map(p=>p.map(v=>`<span class="cam-net-sticker" style="background:${Wn(v)}"></span>`).join("")).join("")}
                </div>
              </button>
            `}}l+="</div>"}l+="</div>",t.innerHTML=l,t.querySelectorAll(".cam-net-cell:not(.empty)").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.face,h=We.findIndex(u=>u.face===f);h!==-1&&this.goToStep(h)})})}if(e){const o=this.scannedFaces[a];e.style.gridTemplateColumns=`repeat(${this.cubeSize}, 1fr)`;let l="";for(let c=0;c<this.cubeSize;c++)for(let f=0;f<this.cubeSize;f++){const h=o[c][f],u=this.cubeSize===3&&c===1&&f===1;l+=`
            <button
              type="button"
              class="cam-zoom-cell ${u?"locked":""} ${h==="D"||h==="U"?"dark-text":""}"
              data-r="${c}"
              data-c="${f}"
              style="background-color: ${Wn(h)};"
              ${u?'title="3×3の中央色は固定です"':""}
            >
              <span>${u?"🔒":cs(h)}</span>
            </button>
          `}e.innerHTML=l,e.querySelectorAll(".cam-zoom-cell:not(.locked)").forEach(c=>{c.addEventListener("click",()=>{const f=Number(c.dataset.r||0),h=Number(c.dataset.c||0);this.paintSticker(a,f,h,this.activeBrushColor)})})}this.updateValidationUI()}transformCurrentFace(t){const e=We[this.currentStepIndex].face,n=t==="rot90"?r=>dn(r,1):t==="flipH"?r=>Tc(r):r=>Rc(r);this.scannedFaces[e]=n(this.scannedFaces[e]);const i=this.capturedLabs[e];i&&(this.capturedLabs[e]=n(i)),this.isFaceCaptured[e]=!0;for(let r=0;r<this.cubeSize;r++)for(let a=0;a<this.cubeSize;a++)this.manualOverrides.add(`${e}:${r}:${a}`);this.renderStepUI(),this.renderEditView()}paintSticker(t,e,n,i){this.cubeSize===3&&e===1&&n===1||(this.scannedFaces[t][e][n]=i,this.isFaceCaptured[t]=!0,this.manualOverrides.add(`${t}:${e}:${n}`),this.renderStepUI(),this.renderEditView())}updateValidationUI(){if(!this.modalEl)return;const t=Ol(this.scannedFaces,this.cubeSize);for(const i of ue){const r=this.modalEl.querySelector(`#cam-count-${i}`);if(r){const a=t.counts[i];r.textContent=`${a}/${t.expected}`,r.classList.toggle("ok",a===t.expected),r.classList.toggle("warn",a!==t.expected)}}const e=this.modalEl.querySelector("#cam-validation-msg"),n=this.modalEl.querySelector("#cam-apply-btn");t.isValid?(e&&(e.textContent="✓ 全6面の配色数が揃っています",e.className="cam-validation-msg ok"),n&&(n.disabled=!1)):(e&&(e.textContent=t.errorMessage||"配色を確認してください",e.className="cam-validation-msg warn"),n&&(n.disabled=!0))}applyAndSolve(){if(!Ol(this.scannedFaces,this.cubeSize).isValid){this.switchTab("edit");return}const e={};for(const n of ue)e[n]=this.scannedFaces[n].map(i=>[...i]);this.close(),this.onApplyFaces&&this.onApplyFaces(e)}}function be(s=10){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(s)}catch{}}function r0(s){const t=/2'?$/.test(s),e=s.endsWith("'"),n=s.replace(/2?'?$/,""),i=n.startsWith("2"),r=!i&&(n.endsWith("w")||/^[rludfb]$/.test(n)),a=n.replace(/^2/,"").replace(/w$/i,"").toUpperCase(),o={R:"右面",L:"左面",U:"上面",D:"下面",F:"手前面",B:"奥面",M:"中央縦列",E:"中央横列",S:"中央前列"},l=i?"（内層のみ）":r?"（2層同時）":"",c=(o[a]||a)+l;return t?`${c}を180°回転`:e?`${c}を反時計回りに90°`:`${c}を時計回りに90°`}class o0{constructor(){Y(this,"container");Y(this,"scene");Y(this,"camera");Y(this,"renderer");Y(this,"controls");Y(this,"cube");Y(this,"rotator");Y(this,"interaction");Y(this,"solver");Y(this,"cameraScanner");Y(this,"hasScannedFaces",!1);Y(this,"currentSize",3);Y(this,"scrambleCount",25);Y(this,"solveMethod3x3","optimal");Y(this,"playbackSpeed",1);Y(this,"guideActive",!1);Y(this,"guideSteps",[]);Y(this,"guideIndex",0);Y(this,"isAutoPlaying",!1);Y(this,"guideStartTime",0);Y(this,"isBusy",!1);Y(this,"toastEl",document.getElementById("toast"));Y(this,"toastTimer",null);Y(this,"guideHudEl",document.getElementById("guide-hud"));Y(this,"stageHintEl",document.getElementById("stage-hint"));Y(this,"solvingOverlayEl",document.getElementById("solving-overlay"));Y(this,"freeDockEl",document.getElementById("free-dock"));Y(this,"guideDockEl",document.getElementById("guide-dock"));Y(this,"movesRibbonEl",document.getElementById("moves-ribbon"));Y(this,"progressFillEl",document.getElementById("progress-fill"));Y(this,"hudPhaseEl",document.getElementById("hud-phase-label"));Y(this,"hudCounterEl",document.getElementById("hud-step-counter"));Y(this,"hudNotationEl",document.getElementById("hud-next-notation"));Y(this,"hudDescEl",document.getElementById("hud-next-desc"));Y(this,"playBtnEl",document.getElementById("guide-play-btn"));Y(this,"prevBtnEl",document.getElementById("guide-prev-btn"));Y(this,"nextBtnEl",document.getElementById("guide-next-btn"));Y(this,"restartBtnEl",document.getElementById("guide-restart-btn"));Y(this,"completeSheetEl",document.getElementById("complete-sheet"));Y(this,"method3x3GroupEl",document.getElementById("method-3x3-group"));const t=document.getElementById("canvas-container");if(!t)throw new Error("canvas-container not found");this.container=t,this.scene=new gc;const e=Math.max(this.container.clientWidth,1),n=Math.max(this.container.clientHeight,1);this.camera=new ze(42,e/n,.1,100),this.updateCameraDistance(this.currentSize),this.renderer=new jm({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setSize(e,n),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=kl,this.renderer.toneMappingExposure=.96;const i=new jo(this.renderer);this.scene.environment=i.fromScene(new Fg,.04).texture,i.dispose();const r=this.renderer.domElement;r.style.touchAction="none",this.container.appendChild(r),this.controls=new xg(this.camera,r),this.controls.rotateSpeed=2.2,this.controls.zoomSpeed=1,this.controls.noPan=!0,this.controls.staticMoving=!1,this.controls.dynamicDampingFactor=.14,this.controls.minDistance=4.5,this.controls.maxDistance=18,this.setupLights(),this.cube=new fs(this.currentSize),this.scene.add(this.cube.group),this.rotator=new pn(this.cube),this.rotator.animationDuration=280,this.interaction=new Og(r,this.camera,this.cube,this.rotator,this.controls),this.interaction.allowFaceRotation=!0,this.solver=new qg(this.cube,this.rotator),this.solver.solveMethod=this.solveMethod3x3,this.cameraScanner=new s0(this.currentSize),this.cameraScanner.onApplyFaces=a=>{this.exitGuide();let o=a;if(this.currentSize===3){const l=i0(a);l.fixed&&(o=l.faces,l.description&&this.showToast(`✨ ${l.description}`,2600))}this.cube.applyStickerFaces(o),this.rotator.tracker.clear(),this.hasScannedFaces=!0,this.resetView(),this.startSolveGuide()},this.bindUI(),window.addEventListener("resize",()=>this.onResize()),this.animate()}setupLights(){const t=new mg(16777215,.45);this.scene.add(t);const e=new to(16777215,1);e.position.set(6,10,8),this.scene.add(e);const n=new to(14742270,.35);n.position.set(-7,4,-5),this.scene.add(n);const i=new to(16777215,.3);i.position.set(0,-8,-6),this.scene.add(i)}updateCameraDistance(t){const e=t===2?6.2:t===3?7.8:9.6;this.camera.position.set(e*.68,e*.56,e*.78),this.camera.up.set(0,1,0),this.camera.lookAt(0,0,0)}resetView(){be(8),this.updateCameraDistance(this.currentSize),this.controls.target.set(0,0,0),this.controls.update()}onResize(){const t=Math.max(this.container.clientWidth,1),e=Math.max(this.container.clientHeight,1);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.controls.handleResize()}showToast(t,e=2200){this.toastEl.textContent=t,this.toastEl.classList.add("show"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("show"),this.toastTimer=null},e)}bindUI(){var r,a,o,l,c,f,h,u,d;document.querySelectorAll(".size-btn").forEach(p=>{p.addEventListener("click",()=>{if(this.isBusy||this.rotator.isRotating)return;const v=Number(p.dataset.size);v!==this.currentSize&&(be(10),this.switchCubeSize(v))})}),(r=document.getElementById("reset-view-btn"))==null||r.addEventListener("click",()=>this.resetView());const t=document.getElementById("sound-toggle-btn"),e=document.getElementById("sound-icon-on"),n=document.getElementById("sound-icon-off");t==null||t.addEventListener("click",()=>{be(8),this.rotator.sound.enabled=!this.rotator.sound.enabled,t.classList.toggle("active",this.rotator.sound.enabled),e&&(e.style.display=this.rotator.sound.enabled?"":"none"),n&&(n.style.display=this.rotator.sound.enabled?"none":""),this.showToast(this.rotator.sound.enabled?"効果音 ON":"効果音 OFF",1400)}),document.querySelectorAll("[data-scramble]").forEach(p=>{p.addEventListener("click",()=>{be(6),this.scrambleCount=Number(p.dataset.scramble)||25,document.querySelectorAll("[data-scramble]").forEach(v=>v.classList.toggle("active",v===p))})}),document.querySelectorAll("[data-method]").forEach(p=>{p.addEventListener("click",()=>{be(6),this.solveMethod3x3=p.dataset.method||"optimal",this.solver.solveMethod=this.solveMethod3x3,document.querySelectorAll("[data-method]").forEach(v=>v.classList.toggle("active",v===p))})});const i=()=>{this.isBusy||this.rotator.isRotating||(be(10),this.exitGuide(),this.cameraScanner.open(this.currentSize))};(a=document.getElementById("camera-btn"))==null||a.addEventListener("click",i),(o=document.getElementById("camera-top-btn"))==null||o.addEventListener("click",i),(l=document.getElementById("scramble-btn"))==null||l.addEventListener("click",()=>this.scrambleCube()),(c=document.getElementById("reset-btn"))==null||c.addEventListener("click",()=>{this.isBusy||this.rotator.isRotating||(be(12),this.exitGuide(),this.cube.buildCube(),this.rotator.tracker.clear(),this.hasScannedFaces=!1,this.showToast("揃った状態にリセットしました",1500))}),(f=document.getElementById("solve-btn"))==null||f.addEventListener("click",()=>this.startSolveGuide()),this.restartBtnEl.addEventListener("click",()=>this.restartGuide()),this.prevBtnEl.addEventListener("click",()=>this.stepPrev()),this.nextBtnEl.addEventListener("click",()=>this.stepNext()),this.playBtnEl.addEventListener("click",()=>this.toggleAutoPlay()),document.querySelectorAll(".speed-btn").forEach(p=>{p.addEventListener("click",()=>{be(6),this.playbackSpeed=Number(p.dataset.speed)||1,document.querySelectorAll(".speed-btn").forEach(v=>v.classList.toggle("active",v===p)),this.updateRotatorDuration()})}),(h=document.getElementById("guide-exit-btn"))==null||h.addEventListener("click",()=>{be(10),this.exitGuide()}),(u=document.getElementById("sheet-close-btn"))==null||u.addEventListener("click",()=>{this.completeSheetEl.style.display="none"}),(d=document.getElementById("sheet-scramble-btn"))==null||d.addEventListener("click",()=>{this.completeSheetEl.style.display="none",this.exitGuide(),this.scrambleCube()})}switchCubeSize(t){this.exitGuide(),this.currentSize=t,this.hasScannedFaces=!1,t===4&&Zn.isAvailable()&&Zn.warmup(),this.cube.setSize(t),this.rotator.tracker.clear(),this.updateCameraDistance(t),this.controls.target.set(0,0,0),this.controls.update(),document.querySelectorAll(".size-btn").forEach(e=>{const n=Number(e.dataset.size)===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),this.method3x3GroupEl.style.display=t===3?"flex":"none",this.showToast(`${t}×${t} に切り替えました`,1400)}async scrambleCube(){if(this.isBusy||this.rotator.isRotating)return;this.isBusy=!0,be(14),this.exitGuide(),this.hasScannedFaces=!1;const t=this.rotator.generateScramble(this.scrambleCount),e=this.rotator.animationDuration;this.rotator.animationDuration=this.scrambleCount>=40?55:75;try{for(const n of t)await this.rotator.applyMove(n);this.showToast(`${t.length}手でスクランブルしました`,1600)}finally{this.rotator.animationDuration=e,this.isBusy=!1}}async startSolveGuide(){if(this.isBusy||this.rotator.isRotating)return;if(new ke(this.cube).isSolved()){this.showToast("すでに6面すべて揃っています！");return}this.isBusy=!0,be(14),this.solvingOverlayEl.style.display="flex";const e=document.getElementById("solving-title"),n=document.getElementById("solving-sub");e&&(e.textContent=`${this.currentSize}×${this.currentSize} 解法を解析中...`);const i=this.currentSize===4&&Zn.isAvailable();if(n)if(i){const r=await Zn.isReady();n.textContent=r?"ネイティブ最短ソルバーで探索しています（約2秒）":"初回のみ4×4最短解析テーブルを準備中..."}else n.textContent="オフラインソルバーで手順を生成しています";await new Promise(r=>setTimeout(r,40));try{this.solver.solveMethod=this.solveMethod3x3;const r=await this.solver.solveCurrentCubeAsync(void 0,i?"god":"fast");if(!r||r.items.length===0){this.showToast(this.hasScannedFaces?"色の読み取りに誤りがある可能性があります。カメラ画面で修正してください":"解法が見つかりませんでした。リセットして再試行してください",3400);return}const a=r.items.length>1&&(r.items[0].id==="dyn-cfop-full"||r.items[0].id==="dyn-4x4-instant-full")?r.items.slice(1):r.items,o=[];for(const l of a){const c=l.phaseName||l.title||"解法ガイド";for(const f of l.steps){const h=this.rotator.parseNotation(f.moveNotation);h&&o.push({notation:f.moveNotation,move:h,phase:c,desc:f.explanation||r0(f.moveNotation)})}}if(o.length===0){this.showToast("すでに完成状態です！");return}this.guideSteps=o,this.guideIndex=0,this.guideActive=!0,this.isAutoPlaying=!1,this.guideStartTime=performance.now(),this.interaction.allowFaceRotation=!1,this.updateRotatorDuration(),this.freeDockEl.style.display="none",this.guideDockEl.style.display="flex",this.guideHudEl.style.display="block",this.stageHintEl.style.display="none",this.renderMovesRibbon(),this.updateGuideUI(),this.showToast(`全 ${o.length} 手の解法ガイドを生成しました`,1800)}catch(r){console.error("Solve failed:",r),this.showToast("解析中にエラーが発生しました")}finally{this.solvingOverlayEl.style.display="none",this.isBusy=!1}}renderMovesRibbon(){this.movesRibbonEl.innerHTML="",this.guideSteps.forEach((t,e)=>{const n=document.createElement("span");n.className="move-pill",n.dataset.index=String(e),n.textContent=t.notation,this.movesRibbonEl.appendChild(n)})}updateRotatorDuration(){this.rotator.animationDuration=Math.max(70,Math.round(340/this.playbackSpeed))}updateGuideUI(){const t=this.guideSteps.length,e=this.guideIndex,n=t>0?Math.round(e/t*100):0;if(this.progressFillEl.style.width=`${n}%`,this.hudCounterEl.textContent=`${e} / ${t}`,e<t){const r=this.guideSteps[e];this.hudPhaseEl.textContent=r.phase,this.hudNotationEl.textContent=r.notation,this.hudDescEl.textContent=r.desc}else this.hudPhaseEl.textContent="完了",this.hudNotationEl.textContent="🎉",this.hudDescEl.textContent="6面すべて揃いました！";this.movesRibbonEl.querySelectorAll(".move-pill").forEach((r,a)=>{r.classList.toggle("done",a<e),r.classList.toggle("current",a===e),a===e&&r.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}),this.prevBtnEl.disabled=e<=0||this.isAutoPlaying,this.restartBtnEl.disabled=e<=0||this.isAutoPlaying,this.nextBtnEl.disabled=e>=t||this.isAutoPlaying,this.playBtnEl.classList.toggle("playing",this.isAutoPlaying),this.playBtnEl.textContent=this.isAutoPlaying?"⏸ 一時停止":e>=t?"✓ 完了":"▶ 自動再生"}async stepNext(){if(!this.guideActive||this.rotator.isRotating||this.guideIndex>=this.guideSteps.length)return;be(8);const t=this.guideSteps[this.guideIndex];this.guideIndex++,this.updateGuideUI(),await this.rotator.applyMove(t.move),this.guideIndex>=this.guideSteps.length&&this.onGuideCompleted()}async stepPrev(){if(!this.guideActive||this.rotator.isRotating||this.guideIndex<=0)return;be(8),this.guideIndex--;const t=this.guideSteps[this.guideIndex],e=ds.getInverseMove(t.move);this.updateGuideUI(),await this.rotator.applyMove(e)}async restartGuide(){if(!(!this.guideActive||this.rotator.isRotating||this.guideIndex<=0)){for(be(12),this.isAutoPlaying=!1;this.guideIndex>0;){this.guideIndex--;const t=this.guideSteps[this.guideIndex],e=ds.getInverseMove(t.move);this.rotator.applyMoveInstant(e),this.rotator.tracker.recordMove(e.name)}this.updateGuideUI(),this.showToast("ガイドの最初に戻しました",1300)}}async toggleAutoPlay(){if(this.guideActive){if(be(10),this.isAutoPlaying){this.isAutoPlaying=!1,this.updateGuideUI();return}for(this.guideIndex>=this.guideSteps.length&&await this.restartGuide(),this.isAutoPlaying=!0,this.updateGuideUI();this.isAutoPlaying&&this.guideActive&&this.guideIndex<this.guideSteps.length;){const t=this.guideSteps[this.guideIndex];if(this.guideIndex++,this.updateGuideUI(),await this.rotator.applyMove(t.move),!this.isAutoPlaying||!this.guideActive)break;const e=Math.max(40,Math.round(140/this.playbackSpeed));await new Promise(n=>setTimeout(n,e))}this.isAutoPlaying=!1,this.updateGuideUI(),this.guideActive&&this.guideIndex>=this.guideSteps.length&&this.onGuideCompleted()}}onGuideCompleted(){be(25),new ke(this.cube).isSolved()&&this.rotator.tracker.clear(),this.rotator.sound.playCompleteFanfare();const t=Math.max(.1,(performance.now()-this.guideStartTime)/1e3),e=document.getElementById("stat-moves"),n=document.getElementById("stat-size"),i=document.getElementById("stat-time");e&&(e.textContent=`${this.guideSteps.length} 手`),n&&(n.textContent=`${this.currentSize}×${this.currentSize}`),i&&(i.textContent=`${t.toFixed(1)} 秒`),this.completeSheetEl.style.display="flex"}exitGuide(){this.isAutoPlaying=!1,this.guideActive=!1,this.guideSteps=[],this.guideIndex=0,this.interaction.allowFaceRotation=!0,this.rotator.animationDuration=280,this.guideHudEl.style.display="none",this.guideDockEl.style.display="none",this.freeDockEl.style.display="flex",this.stageHintEl.style.display="inline-flex"}animate(){requestAnimationFrame(()=>this.animate()),this.controls.update(),this.renderer.render(this.scene,this.camera)}}window.addEventListener("DOMContentLoaded",()=>{new o0});
